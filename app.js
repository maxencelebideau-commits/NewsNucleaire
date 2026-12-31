"use strict";

const page = document.getElementById("page");
const menu = document.getElementById("menu");
const voile = document.getElementById("voile");
const boutonMenu = document.getElementById("ouvrir-menu");
const PAR_PAGE = 40;

let donnees = null;      // contenu de data/news.json
let enPanne = false;
let affiches = PAR_PAGE;

/* ---------- Mémoire du téléphone ---------- */
const memoire = {
  lire(cle, defaut) {
    try { return JSON.parse(localStorage.getItem("nn-" + cle)) ?? defaut; } catch { return defaut; }
  },
  ecrire(cle, valeur) {
    try { localStorage.setItem("nn-" + cle, JSON.stringify(valeur)); } catch { /* stockage indisponible */ }
  },
};

/* « Nouveau » = ajouté depuis la visite précédente. Deux ouvertures à moins de 30 min comptent pour une seule visite. */
function visitePrecedente() {
  const v = memoire.lire("visite", { avant: 0, derniere: 0 });
  const maintenant = Date.now();
  if (maintenant - v.derniere > 30 * 60e3) v.avant = v.derniere;
  v.derniere = maintenant;
  memoire.ecrire("visite", v);
  return v.avant;
}
let depuis = visitePrecedente();

/* ---------- Petits outils ---------- */
function el(balise, proprietes = {}, ...enfants) {
  const noeud = document.createElement(balise);
  for (const [cle, valeur] of Object.entries(proprietes)) {
    if (cle in noeud) noeud[cle] = valeur; else noeud.setAttribute(cle, valeur);
  }
  noeud.append(...enfants.filter(Boolean));
  return noeud;
}
const jourDe = (d) => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
function nomDuJour(d) {
  const hier = new Date(); hier.setDate(hier.getDate() - 1);
  if (d.toDateString() === new Date().toDateString()) return "Aujourd'hui";
  if (d.toDateString() === hier.toDateString()) return "Hier";
  return jourDe(d);
}
const sansAccent = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- News ---------- */
function leconPour(article) {
  // Le titre d'abord : il dit mieux de quoi parle l'article que l'extrait.
  return LECONS.find((l) => l.mots?.test(article.titre)) || LECONS.find((l) => l.mots?.test(article.extrait));
}

function carteArticle(a, lus) {
  const lecon = leconPour(a);
  const nouveau = depuis && Date.parse(a.ajout) > depuis;
  const li = el("li", { className: "article" + (lus.has(a.id) ? " lu" : "") });
  const titre = el("a", { href: a.lien, target: "_blank", rel: "noopener noreferrer", textContent: a.titre, lang: a.langue });
  titre.addEventListener("click", () => {
    memoire.ecrire("lus", [...new Set([...memoire.lire("lus", []), a.id])].slice(-600));
    li.classList.add("lu");
  });
  // La traduction ne marche pas sur les liens de redirection de Google Actualités.
  const traduisible = a.langue === "en" && !a.lien.includes("news.google.com");
  li.append(
    el("p", { className: "article-info" },
      nouveau && el("span", { className: "nouveau", textContent: "Nouveau" }),
      el("span", { textContent: a.source }),
      el("span", { textContent: a.theme }),
      a.langue === "en" && el("span", { textContent: "en anglais" })),
    el("h3", {}, titre));
  if (a.extrait) li.append(el("p", { className: "extrait", textContent: a.extrait, lang: a.langue }));
  if (traduisible || lecon) {
    li.append(el("div", { className: "liens" },
      traduisible && el("a", {
        href: "https://translate.google.com/translate?sl=en&tl=fr&u=" + encodeURIComponent(a.lien),
        target: "_blank", rel: "noopener noreferrer", textContent: "Lire en français",
      }),
      lecon && el("a", { href: "#cours/" + lecon.id, textContent: "Comprendre : " + lecon.court })));
  }
  return li;
}

function pageNews() {
  const region = memoire.lire("region", "tout");
  const francais = memoire.lire("francais", false);
  const lus = new Set(memoire.lire("lus", []));

  page.replaceChildren(el("h1", { textContent: "L'actualité du nucléaire" }));
  if (!donnees) {
    page.append(el("p", { className: "vide", textContent: enPanne
      ? "Impossible de charger les news. Vérifie ta connexion, puis rouvre l'appli." : "Chargement…" }));
    return;
  }
  const choisis = donnees.articles.filter((a) =>
    (region === "tout" || a.regions.includes(region)) && (!francais || a.langue === "fr"));
  const nouveaux = depuis ? choisis.filter((a) => Date.parse(a.ajout) > depuis).length : 0;

  const resume = el("p", { className: "resume" });
  if (nouveaux) resume.append(el("b", { textContent: nouveaux + (nouveaux > 1 ? " nouveaux articles" : " nouvel article") }), " depuis ta dernière visite.");
  else resume.textContent = depuis ? "Rien de nouveau depuis ta dernière visite." : "Les articles des 30 derniers jours, du plus récent au plus ancien.";
  page.append(resume);

  if (Date.now() - Date.parse(donnees.maj) > 48 * 3600e3) {
    page.append(el("p", { className: "alerte", textContent: "Ces news datent du " + jourDe(new Date(donnees.maj)) + ". La mise à jour automatique est peut-être arrêtée, ou tu es hors connexion." }));
  }

  const choix = el("div", { className: "choix", role: "group", "aria-label": "Zone" });
  for (const [cle, nom] of [["tout", "Tout"], ["france", "France"], ["monde", "Monde"]]) {
    const b = el("button", { type: "button", textContent: nom });
    b.setAttribute("aria-pressed", String(cle === region));
    b.addEventListener("click", () => {
      memoire.ecrire("region", cle); affiches = PAR_PAGE; pageNews();
      page.querySelector(".choix [aria-pressed=true]").focus({ preventScroll: true });
    });
    choix.append(b);
  }
  const case_ = el("input", { type: "checkbox", checked: francais });
  case_.addEventListener("change", () => {
    memoire.ecrire("francais", case_.checked); affiches = PAR_PAGE; pageNews();
    page.querySelector(".option input").focus({ preventScroll: true });
  });
  page.append(choix, el("label", { className: "option" }, case_, "Articles en français seulement"));

  if (!choisis.length) page.append(el("p", { className: "vide", textContent: "Aucun article avec ces choix." }));
  let jour = "", liste;
  for (const a of choisis.slice(0, affiches)) {
    const nom = nomDuJour(new Date(a.date));
    if (nom !== jour) {
      jour = nom;
      liste = el("ul", { className: "liste" });
      page.append(el("h2", { className: "jour", textContent: nom }), liste);
    }
    liste.append(carteArticle(a, lus));
  }
  if (choisis.length > affiches) {
    const plus = el("button", { type: "button", className: "plus", textContent: "Voir plus d'articles" });
    plus.addEventListener("click", () => {
      const debut = affiches; affiches += PAR_PAGE; pageNews();
      page.querySelectorAll(".article h3 a")[debut]?.focus({ preventScroll: true });
    });
    page.append(plus);
  }
}

/* ---------- Apprentissage ---------- */
function pageCours() {
  const lues = new Set(memoire.lire("lecons", []));
  page.replaceChildren(
    el("h1", { textContent: "Apprentissage" }),
    el("p", { className: "resume", textContent: "Les bases pour comprendre les articles, sans grosse théorie. À lire dans l'ordre ou à la carte." }));
  for (const partie of [...new Set(LECONS.map((l) => l.partie))]) {
    const ul = el("ul", { className: "sommaire" });
    for (const l of LECONS.filter((x) => x.partie === partie)) {
      ul.append(el("li", { className: lues.has(l.id) ? "fait" : "" },
        el("a", { href: "#cours/" + l.id }, el("b", { textContent: l.titre }), el("span", { textContent: l.resume }))));
    }
    page.append(el("h2", { textContent: partie }), ul);
  }
}

function pageLecon(id) {
  const i = LECONS.findIndex((l) => l.id === id);
  if (i < 0) { location.replace("#cours"); return; }
  const l = LECONS[i];
  memoire.ecrire("lecons", [...new Set([...memoire.lire("lecons", []), id])]);
  const corps = el("article", { className: "lecon" });
  corps.innerHTML = l.html; // contenu écrit dans cours.js, jamais issu des flux
  corps.prepend(el("h1", { textContent: l.titre }), el("p", { className: "chapo", textContent: l.resume }));
  const suite = el("nav", { className: "suite", "aria-label": "Autres fiches" },
    LECONS[i - 1] && el("a", { href: "#cours/" + LECONS[i - 1].id, textContent: "← " + LECONS[i - 1].court }),
    LECONS[i + 1] && el("a", { href: "#cours/" + LECONS[i + 1].id, textContent: LECONS[i + 1].court + " →" }));
  page.replaceChildren(el("a", { className: "retour", href: "#cours", textContent: "← Toutes les fiches" }), corps, suite);
}

function pageGlossaire() {
  const champ = el("input", { className: "recherche", type: "search", placeholder: "Chercher : EPR2, MOX, criticité…", "aria-label": "Chercher dans le glossaire" });
  const dl = el("dl", { className: "glossaire" });
  const remplir = () => {
    const q = sansAccent(champ.value.trim());
    const trouves = GLOSSAIRE.filter(([mot, sens]) => sansAccent(mot + " " + sens).includes(q))
      .sort((a, b) => sansAccent(b[0]).includes(q) - sansAccent(a[0]).includes(q) || a[0].localeCompare(b[0], "fr"));
    dl.replaceChildren(...trouves.flatMap(([mot, sens]) => [el("dt", { textContent: mot }), el("dd", { textContent: sens })]));
    if (!trouves.length) dl.append(el("dd", { textContent: "Aucun mot trouvé." }));
  };
  champ.addEventListener("input", remplir);
  page.replaceChildren(el("h1", { textContent: "Glossaire" }), champ, dl);
  remplir();
}

/* ---------- Navigation ---------- */
const positions = {};
let routeActuelle = null;
function afficher() {
  if (routeActuelle !== null) positions[routeActuelle] = dernierDefilement;
  const route = location.hash.slice(1) || "news";
  const [nom, detail] = route.split("/");
  if (nom === "cours") detail ? pageLecon(detail) : pageCours();
  else if (nom === "glossaire") pageGlossaire();
  else pageNews();
  for (const a of menu.querySelectorAll(".menu-lien")) {
    if (a.dataset.page === nom) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  }
  document.title = (page.querySelector("h1")?.textContent ?? "") + " · NewsNucléaire";
  if (routeActuelle !== route) {
    if (routeActuelle !== null) page.focus({ preventScroll: true });
    // Une fiche s'ouvre en haut ; les listes reprennent là où on les avait laissées.
    window.scrollTo(0, detail ? 0 : positions[route] ?? 0);
  }
  routeActuelle = route;
  dernierDefilement = window.scrollY;
}
let dernierDefilement = 0;
history.scrollRestoration = "manual";
window.addEventListener("scroll", () => {
  if ((location.hash.slice(1) || "news") === routeActuelle) dernierDefilement = window.scrollY;
}, { passive: true });

function basculerMenu(ouvert) {
  if (menu.classList.contains("ouvert") === ouvert) return;
  menu.classList.toggle("ouvert", ouvert);
  menu.inert = !ouvert;
  voile.hidden = !ouvert;
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
  (ouvert ? document.getElementById("fermer-menu") : boutonMenu).focus({ preventScroll: true });
}
boutonMenu.addEventListener("click", () => basculerMenu(true));
document.getElementById("fermer-menu").addEventListener("click", () => basculerMenu(false));
voile.addEventListener("click", () => basculerMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") basculerMenu(false); });
menu.addEventListener("click", (e) => { if (e.target.closest("a")) basculerMenu(false); });
window.addEventListener("hashchange", afficher);

/* ---------- Chargement ---------- */
let dernierChargement = 0;
async function charger() {
  dernierChargement = Date.now();
  try {
    const reponse = await fetch("data/news.json", { cache: "no-cache" });
    if (!reponse.ok) throw new Error(reponse.status);
    donnees = await reponse.json();
    enPanne = false;
    document.getElementById("maj").textContent = "Dernière mise à jour : " +
      new Date(donnees.maj).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" });
  } catch {
    enPanne = true;
  }
  if ((location.hash.slice(1) || "news") === "news") pageNews();
}
// Appli rouverte sans avoir été fermée : on recharge si elle dormait depuis plus de 30 minutes.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && Date.now() - dernierChargement > 30 * 60e3) {
    depuis = visitePrecedente();
    charger();
  } else if (document.visibilityState === "hidden") {
    memoire.ecrire("visite", { ...memoire.lire("visite", { avant: 0 }), derniere: Date.now() });
  }
});

afficher();
charger();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
