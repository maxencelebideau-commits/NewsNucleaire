"""Collecte les actualités du nucléaire dans des flux RSS et écrit data/news.json.

Aucune dépendance : uniquement la bibliothèque standard de Python.
Si une source est en panne, ses anciens articles sont conservés.
"""
import hashlib
import html
import json
import re
import sys
import unicodedata
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

SORTIE = Path(__file__).resolve().parent.parent / "data" / "news.json"
JOURS_GARDES = 30
MAX_ARTICLES = 500
MAX_EXTRAIT = 220
MAINTENANT = datetime.now(timezone.utc)


def google(requete, langue):
    fin = "hl=fr&gl=FR&ceid=FR:fr" if langue == "fr" else "hl=en-US&gl=US&ceid=US:en"
    return f"https://news.google.com/rss/search?q={urllib.parse.quote(requete)}&{fin}"


# (nom, adresse, langue, région par défaut, filtrer sur le mot « nucléaire » ?)
# L'ordre compte : en cas de doublon, la première source est gardée.
SOURCES = [
    ("Revue Générale Nucléaire", "https://www.sfen.org/rgn/feed/", "fr", "france", False),
    ("SFEN", "https://www.sfen.org/feed/", "fr", "france", False),
    ("ASNR", "https://www.asnr.fr/rss.xml", "fr", "france", False),
    ("Le Monde", "https://www.lemonde.fr/nucleaire/rss_full.xml", "fr", "france", True),
    ("Connaissance des énergies", "https://www.connaissancedesenergies.org/rss.xml", "fr", "france", True),
    ("World Nuclear News", "https://www.world-nuclear-news.org/rss", "en", "monde", False),
    ("NucNet", "https://www.nucnet.org/feed.rss", "en", "monde", False),
    ("AIEA", "https://www.iaea.org/feeds/topnews", "en", "monde", True),
    ("ITER", "https://www.iter.org/rss.xml", "en", "monde", False),
    ("Nuclear Newswire (ANS)", "https://www.ans.org/news/feed/", "en", "monde", False),
    ("US Department of Energy", "https://www.energy.gov/ne/rss.xml", "en", "monde", False),
    ("Google Actualités", google("nucléaire (EDF OR EPR OR centrale OR réacteur OR Orano OR Framatome) when:7d", "fr"),
     "fr", "france", True),
    ("Google Actualités", google("nucléaire réacteur (Chine OR États-Unis OR Japon OR Belgique OR Suisse OR Inde OR "
                                 "Pologne OR Suède OR Canada OR AIEA) when:7d", "fr"), "fr", "monde", True),
]

# Google Actualités remonte beaucoup de sites peu fiables : seuls ces médias sont gardés.
MEDIAS = set("""
edf.fr cea.fr orano.group framatome.com andra.fr elysee.fr gouv.fr actu-environnement.com techniques-ingenieur.fr
usinenouvelle.com lesechos.fr latribune.fr lefigaro.fr liberation.fr la-croix.com lepoint.fr lexpress.fr challenges.fr
capital.fr bfmtv.com franceinfo.fr francetvinfo.fr france3-regions.franceinfo.fr ici.fr france24.com rfi.fr tf1info.fr
ouest-france.fr sudouest.fr ledauphine.com lalsace.fr dna.fr estrepublicain.fr republicain-lorrain.fr lavoixdunord.fr
paris-normandie.fr lamontagne.fr larep.fr lanouvellerepublique.fr ladepeche.fr midilibre.fr leprogres.fr actu.fr
lamanchelibre.fr tvsudmagazine.fr presseagence.fr 20minutes.fr publicsenat.fr lcp.fr contexte.com
revolution-energetique.com lenergeek.com energynews.pro sciencesetavenir.fr science-et-vie.com futura-sciences.com
techno-science.net euronews.com tv5monde.com euractiv.fr boursorama.com courrierinternational.com nouvelobs.com
letemps.ch rts.ch swissinfo.ch 24heures.ch tdg.ch rtbf.be lesoir.be lalibre.be lecho.be radio-canada.ca lapresse.ca
ledevoir.com
""".split())

NUCLEAIRE = re.compile(
    r"nucl[ée]aire|nuclear|r[ée]acteur|reactor|\bEPR2?\b|\bSMRs?\b|uranium|plutonium|radioacti|fission|"
    r"tokamak|\bITER\b|\bASNR\b|Cig[ée]o|\bAndra\b|\bOrano\b|Framatome|Situation in Ukraine", re.I)
# Hors sujet venant des recherches larges : armement pur et conseils boursiers.
HORS_SUJET = re.compile(
    r"arme nucl|armes nucl|bombe|dissuasion|missile|ogive|sous-marin|porte-avions|nuclear (war|weapon)|warhead|"
    r"\b(ETF|Nasdaq|NYSE)\b|actions? à acheter|en bourse|horoscope|m[ée]decine nucl[ée]aire", re.I)

FRANCE = re.compile(
    r"\bFrance\b|fran[çc]ais|\bFrench\b|\bEDF\b|\bOrano\b|Framatome|\bASNR?\b|\bCEA\b|\bAndra\b|Cig[ée]o|Flamanville|"
    r"Penly|Gravelines|Bugey|Tricastin|Cattenom|Golfech|Civaux|Chinon|Blayais|Cruas|Dampierre|Belleville|Nogent|"
    r"Paluel|Chooz|Fessenheim|Saint-Alban|Saint-Laurent|Creys|Superph[ée]nix|La Hague|Marcoule|Cadarache|Nuward|"
    r"\bEPR2\b|Macron|\bSfen\b|\bRTE\b|Arabelle|Bure\b", re.I)
MONDE = re.compile(
    r"\bAIEA\b|\bIAEA\b|Chin[ea]|[ÉE]tats-Unis|am[ée]ricain|\bUSA?\b|Trump|Russ[ie]|Rosatom|Poutine|Ukrain|"
    r"Zaporij|Tchernobyl|Chernobyl|Japon|Fukushima|Tepco|Cor[ée]e|Inde\b|Indien|Iran|Belg|Suisse|Allemagne|allemand|"
    r"Espagn|Ital[ie]|Pologne|polonais|Su[èe]d|Finland|Tch[èe]que|Slova|Hongr|Roumani|Bulgari|Turqu|[ÉE]gypte|"
    r"Kazakh|Ouzb|Niger\b|Afrique|Canad|Br[ée]sil|Argentin|Royaume-Uni|britanni|Hinkley|Sizewell|Pays-Bas|"
    r"Ta[iï]wan|T[üu]rkiye|Akkuyu|Arm[ée]nie|Isra[ëe]l|saoudi|Indon[ée]si|X-energy|Vietnam|Bangladesh|Pakistan|Westinghouse|dans le monde|mondial|Bruxelles|europ[ée]en", re.I)

THEMES = [
    ("Fusion", r"\bfusion\b|tokamak|\bITER\b|stellarator|plasma"),
    ("Petits réacteurs", r"\bSMRs?\b|\bAMR\b|micror[ée]act|microreact|small modular|petits? r[ée]acteurs?|Nuward|"
                         r"BWRX|NuScale|Newcleo|Holtec|X-energy|Xe-100|Natrium|Linglong"),
    ("Déchets et démantèlement", r"d[ée]chets?|\bwaste\b|Cig[ée]o|\bAndra\b|d[ée]mant[èe]l|decommission|repository|"
                                 r"spent fuel|used fuel|combustible us[ée]"),
    ("Combustible", r"uranium|combustible|\bfuel\b|enrich|\bMOX\b|\bHALEU\b|\bOrano\b"),
    ("Sûreté", r"s[ûu]ret[ée]|\bsafety\b|\bASNR\b|accident|incident|\bINES\b|radioprotection|radiation|corrosion|"
               r"Zaporij|Zaporizh|Situation in Ukraine|Tchernobyl|Chernobyl|Fukushima"),
    ("Nouveaux réacteurs", r"\bEPR2?\b|chantier|construction|first concrete|containment|mise en service|criticality|"
                           r"startup|new build|Hualong|\bAP1000\b|nouveaux? r[ée]acteurs?|new reactors?"),
]
THEMES = [(nom, re.compile(motif, re.I)) for nom, motif in THEMES]


def nettoyer(texte):
    texte = html.unescape(html.unescape(texte or ""))
    texte = re.sub(r"<(style|script)[^>]*>.*?</\1>", " ", texte, flags=re.S | re.I)
    texte = re.sub(r"<[^>]+>", " ", texte)
    texte = re.sub(r"[\w.#]+\s*\{[^}]*\}", " ", texte)  # restes de CSS
    return re.sub(r"\s+", " ", texte).strip()


def extrait(description, titre):
    t = nettoyer(description)
    if "appeared first on" in t:
        t = t.split("The post ")[0]
    # En-tête ajouté par certains sites : « titre auteur mer 23/12/2026 - 16:46 »
    t = re.sub(r"^.{0,400}?\d{2}/\d{2}/\d{4} - \d{2}:\d{2}\s*(Introduction\s)?", "", t).strip()
    if len(t) < 40 or normaliser(t).startswith(normaliser(titre)):
        return ""
    if len(t) > MAX_EXTRAIT:
        t = t[:MAX_EXTRAIT].rsplit(" ", 1)[0].rstrip(" ,;:.") + "…"
    return t


def normaliser(texte):
    t = unicodedata.normalize("NFKD", texte).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def mots(titre):
    return {m for m in normaliser(titre).split() if len(m) > 3 or m.isdigit()}


def regions(titre, resume, defaut):
    texte = f"{titre} {resume}"
    if defaut == "monde":
        return ["monde", "france"] if FRANCE.search(titre) else ["monde"]
    if MONDE.search(titre):
        return ["france", "monde"] if FRANCE.search(texte) else ["monde"]
    return ["france"]


def media_connu(adresse):
    hote = urllib.parse.urlparse(adresse).hostname or ""
    parties = hote.split(".")
    return any(".".join(parties[i:]) in MEDIAS for i in range(len(parties) - 1))


def theme(titre, resume):
    for texte in (titre, resume):
        for nom, motif in THEMES:
            if motif.search(texte):
                return nom
    return "Filière et politique"


def lire_source(source):
    nom, adresse, langue, defaut, filtrer = source
    requete = urllib.request.Request(adresse, headers={"User-Agent": "Mozilla/5.0 (compatible; NewsNucleaire/1.0)"})
    with urllib.request.urlopen(requete, timeout=30) as reponse:
        racine = ET.fromstring(reponse.read())
    articles = []
    for item in racine.iter():
        if item.tag.split("}")[-1] != "item":
            continue
        champs = {}
        for enfant in item:
            champs.setdefault(enfant.tag.split("}")[-1], (enfant.text or "").strip())
        titre, lien = nettoyer(champs.get("title")), champs.get("link", "")
        if not titre or titre.startswith("Soutenance de thèse") or not lien.startswith(("https://", "http://")):
            continue
        try:
            date = parsedate_to_datetime(champs.get("pubDate", ""))
        except (TypeError, ValueError):
            continue
        if date.tzinfo is None:
            date = date.replace(tzinfo=timezone.utc)
        date = min(date.astimezone(timezone.utc), MAINTENANT)
        if MAINTENANT - date > timedelta(days=JOURS_GARDES):
            continue
        media, resume, region = nom, "", defaut
        if nom == "Google Actualités":
            balise = item.find("source")
            site = balise.get("url", "") if balise is not None else ""
            if not media_connu(site):
                continue
            media = champs.get("source") or nom
            if re.search(r"\.(ch|be|ca)$|ledevoir", urllib.parse.urlparse(site).hostname or ""):
                region = "monde"
            titre = titre.removesuffix(f" - {media}")
            if HORS_SUJET.search(titre) or not NUCLEAIRE.search(titre):
                continue
        else:
            resume = extrait(champs.get("description"), titre)
            if filtrer and not NUCLEAIRE.search(f"{titre} {resume}"):
                continue
        articles.append({
            "id": hashlib.sha1(lien.encode()).hexdigest()[:12],
            "titre": titre, "extrait": resume, "lien": lien, "source": media, "langue": langue,
            "date": date.isoformat(timespec="seconds"),
            "regions": regions(titre, resume, region), "theme": theme(titre, resume),
        })
    return articles


def tenter(source):
    try:
        articles = lire_source(source)
        print(f"  ok     {source[0]} : {len(articles)} articles")
        return articles
    except Exception as erreur:  # une source en panne ne doit pas bloquer les autres
        print(f"  ÉCHEC  {source[0]} : {erreur}", file=sys.stderr)
        return None


def dedoublonner(articles):
    gardes, vus = [], []
    for a in articles:
        m = mots(a["titre"])
        double = any(
            a["id"] == b["id"] or (a["langue"] == b["langue"] and m and n and len(m & n) / len(m | n) >= 0.6)
            for b, n in vus)
        if not double:
            gardes.append(a)
            vus.append((a, m))
    return gardes


def main():
    try:
        anciens = json.loads(SORTIE.read_text(encoding="utf-8"))["articles"]
    except (FileNotFoundError, ValueError, KeyError):
        anciens = []
    with ThreadPoolExecutor(8) as groupe:
        resultats = list(groupe.map(tenter, SOURCES))
    if all(r is None for r in resultats):
        sys.exit("Aucune source n'a répondu : le fichier existant est conservé.")

    maintenant = MAINTENANT.isoformat(timespec="seconds")
    ajouts = {a["id"]: a["ajout"] for a in anciens}
    limite = (MAINTENANT - timedelta(days=JOURS_GARDES)).isoformat(timespec="seconds")
    # Les anciens d'abord : un article déjà affiché n'est pas remplacé par son doublon.
    # On reprend toutefois la version fraîche quand le même article est encore dans le flux.
    frais = [a for r in resultats for a in (r or [])]
    par_id = {a["id"]: a for a in reversed(frais)}
    tous = [par_id.get(a["id"], a) for a in anciens] + frais
    articles = dedoublonner([a for a in tous if a["date"] >= limite])
    for a in articles:
        a["ajout"] = ajouts.get(a["id"], maintenant)
    articles.sort(key=lambda a: a["date"], reverse=True)
    articles = articles[:MAX_ARTICLES]

    SORTIE.parent.mkdir(exist_ok=True)
    SORTIE.write_text(json.dumps({"maj": maintenant, "articles": articles}, ensure_ascii=False, indent=1) + "\n",
                      encoding="utf-8")
    print(f"{len(articles)} articles enregistrés, dont {sum(a['ajout'] == maintenant for a in articles)} nouveaux.")


if __name__ == "__main__":
    main()
