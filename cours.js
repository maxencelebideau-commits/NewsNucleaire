"use strict";
/* Contenu de l'espace apprentissage.
   mots : expressions qui, dans un article, font apparaître le lien « Comprendre : … ».
   Les fiches sont testées dans l'ordre de la liste. Chiffres de contexte vérifiés fin décembre 2026. */

const FLECHES = `<defs>
<marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L10 5L0 10z" style="fill:var(--encre)"/></marker>
</defs>`;

const LECONS = [
/* ================= LA PHYSIQUE ================= */
{
  id: "atome", partie: "La physique, en bref", court: "l'atome", mots: /\bisotopes?\b/i,
  titre: "L'atome et l'uranium",
  resume: "Pourquoi on parle toujours d'uranium 235, et d'où vient l'énergie.",
  html: `
<p>Un atome a un noyau, fait de protons et de neutrons, entouré d'électrons. Brûler du gaz ou du charbon ne touche qu'aux électrons. Le nucléaire modifie le <b>noyau</b>, où l'énergie est environ un million de fois plus concentrée.</p>
<p>C'est pour cela qu'une pastille d'uranium de 7 grammes fournit à peu près autant d'énergie qu'une tonne de charbon.</p>
<h2>Les isotopes</h2>
<p>Deux isotopes sont deux versions du même élément avec un nombre de neutrons différent. Le nombre qui suit le nom compte les protons et les neutrons.</p>
<div class="tableau"><table>
<tr><th>Isotope</th><th>Dans l'uranium naturel</th><th>Son rôle</th></tr>
<tr><td>Uranium 235</td><td>0,7 %</td><td>Se casse facilement : c'est lui le combustible.</td></tr>
<tr><td>Uranium 238</td><td>99,3 %</td><td>Se casse mal, mais peut se transformer en plutonium 239, qui est un combustible.</td></tr>
</table></div>
<p>La plupart des réacteurs demandent 3 à 5 % d'uranium 235. Il faut donc <b>enrichir</b> l'uranium naturel.</p>
<h2>La radioactivité</h2>
<p>Certains noyaux sont instables et se transforment tout seuls en émettant un rayonnement. La <b>période</b> (ou demi-vie) est le temps au bout duquel la moitié des noyaux a disparu : 8 jours pour l'iode 131, 30 ans pour le césium 137, 24 000 ans pour le plutonium 239.</p>`,
},
{
  id: "fission", partie: "La physique, en bref", court: "fission et criticité",
  mots: /\bfission\b|criticalit|criticit|divergence|r[ée]action en cha[iî]ne|chain reaction|physical start-?up|d[ée]marrage physique/i,
  titre: "La fission et la réaction en chaîne",
  resume: "Casser un gros noyau : le principe de toutes les centrales actuelles.",
  html: `
<figure><svg viewBox="0 0 360 215" role="img" aria-label="Un neutron frappe un noyau d'uranium 235, qui se casse en deux fragments et libère deux ou trois neutrons">${FLECHES}
<circle class="fb" cx="22" cy="100" r="7"/><path class="l" d="M34 100H78" marker-end="url(#fl)"/><text class="tb" x="8" y="82">neutron</text>
<circle class="pc" cx="118" cy="100" r="34"/><text class="m" x="118" y="97">uranium</text><text class="m" x="118" y="112">235</text>
<path class="l" d="M158 88L206 58" marker-end="url(#fl)"/><path class="l" d="M158 112L200 146" marker-end="url(#fl)"/><path class="l" d="M160 100H290" marker-end="url(#fl)"/>
<circle class="pc" cx="230" cy="44" r="22"/><circle class="pc" cx="220" cy="166" r="24"/>
<text x="260" y="40">fragments</text><text class="p" x="260" y="54">très radioactifs</text>
<circle class="fb" cx="304" cy="100" r="7"/><circle class="fb" cx="322" cy="88" r="7"/><circle class="fb" cx="322" cy="112" r="7"/>
<text class="tb e" x="354" y="140">2 ou 3 neutrons</text><text class="p e" x="354" y="154">relancent la réaction</text>
<text class="tc m" x="118" y="190">+ beaucoup de chaleur</text></svg>
<figcaption>Un neutron casse un noyau d'uranium 235. Les morceaux partent très vite et chauffent la matière autour d'eux : c'est cette chaleur qu'on récupère.</figcaption></figure>
<h2>La réaction en chaîne</h2>
<p>Chaque fission libère des neutrons qui peuvent en provoquer d'autres. Ce qui compte est le nombre moyen de nouvelles fissions déclenchées par une fission, noté <b>k</b>.</p>
<div class="tableau"><table>
<tr><th>k</th><th>État</th><th>Ce qui se passe</th></tr>
<tr><td>&lt;&nbsp;1</td><td>sous-critique</td><td>La réaction s'éteint.</td></tr>
<tr><td>=&nbsp;1</td><td>critique</td><td>La puissance est stable : c'est le fonctionnement normal.</td></tr>
<tr><td>&gt;&nbsp;1</td><td>surcritique</td><td>La puissance monte. On s'en sert, très légèrement, pour démarrer.</td></tr>
</table></div>
<div class="actu"><h2>Dans les articles</h2><p>« Le réacteur a atteint sa première <b>criticité</b> » (ou sa première <b>divergence</b>) est une bonne nouvelle : la réaction en chaîne s'entretient toute seule pour la première fois. Le réacteur ne produit pas encore d'électricité ; le raccordement au réseau vient ensuite.</p></div>
<h2>Ralentir les neutrons</h2>
<p>Les neutrons sortent trop vite pour bien casser l'uranium 235. Un <b>modérateur</b>, le plus souvent de l'eau, les ralentit. Les réacteurs « à neutrons rapides » s'en passent, mais leur combustible est plus riche en matière fissile.</p>
<h2>Une centrale ne peut pas exploser comme une bombe</h2>
<p>Une bombe demande un uranium très enrichi, autour de 90 %. À 3 ou 5 %, une explosion nucléaire de ce type est impossible. Les vrais risques sont la surchauffe et la fuite de matières radioactives.</p>`,
},
{
  id: "fusion", partie: "La physique, en bref", court: "la fusion", mots: /\bfusion\b|tokamak|\bITER\b|stellarator|plasma/i,
  titre: "La fusion",
  resume: "Coller deux noyaux légers, comme dans le Soleil. Prometteur, mais encore expérimental.",
  html: `
<figure><svg viewBox="0 0 360 200" role="img" aria-label="Le deutérium et le tritium fusionnent en hélium et libèrent un neutron">${FLECHES}
<circle class="pb" cx="48" cy="48" r="22"/><text class="m" x="48" y="52">D</text><text x="78" y="44">deutérium</text><text class="p" x="78" y="58">extrait de l'eau</text>
<circle class="pb" cx="48" cy="148" r="26"/><text class="m" x="48" y="152">T</text><text x="80" y="146">tritium</text><text class="p" x="80" y="160">rare, à fabriquer</text>
<path class="l" d="M70 66L152 94" marker-end="url(#fl)"/><path class="l" d="M74 134L152 106" marker-end="url(#fl)"/>
<circle class="fc" cx="172" cy="100" r="13"/><text class="tc m" x="190" y="24">150 millions de °C</text>
<path class="l" d="M190 94L250 66" marker-end="url(#fl)"/><path class="l" d="M190 106L250 138" marker-end="url(#fl)"/>
<circle class="pc" cx="278" cy="56" r="24"/><text class="m" x="278" y="60">He</text><text class="m" x="318" y="98">hélium</text><text class="p m" x="318" y="112">20 % de l'énergie</text>
<circle class="fb" cx="264" cy="146" r="9"/><text x="282" y="150">neutron</text><text class="p e" x="356" y="174">80 % de l'énergie</text></svg>
<figcaption>Deux noyaux d'hydrogène lourd se collent et forment de l'hélium.</figcaption></figure>
<h2>Pourquoi c'est difficile</h2>
<p>Les noyaux sont chargés positivement et se repoussent. Il faut chauffer à environ 150 millions de degrés : la matière devient un <b>plasma</b>, qu'aucun matériau ne peut toucher. Deux méthodes dominent.</p>
<ul>
<li><b>Confinement magnétique</b> : des aimants tiennent le plasma dans un anneau (tokamak, stellarator).</li>
<li><b>Confinement inertiel</b> : des lasers écrasent une minuscule bille de combustible.</li>
</ul>
<h2>Fission ou fusion ?</h2>
<div class="tableau"><table>
<tr><th></th><th>Fission</th><th>Fusion</th></tr>
<tr><td>Principe</td><td>Casser un noyau lourd</td><td>Assembler deux noyaux légers</td></tr>
<tr><td>Aujourd'hui</td><td>Environ 9 % de l'électricité mondiale</td><td>Aucune centrale</td></tr>
<tr><td>Déchets</td><td>Certains actifs très longtemps</td><td>Surtout des structures activées, à vie plus courte</td></tr>
<tr><td>Emballement</td><td>À empêcher par la conception</td><td>Impossible : le plasma s'éteint au moindre défaut</td></tr>
</table></div>
<div class="actu"><h2>Où en est-on ?</h2>
<p><b>ITER</b>, à Cadarache (Bouches-du-Rhône), réunit 33 pays. Selon le calendrier de 2024, les premières opérations de recherche sont prévues en 2034 et les essais deutérium-tritium en 2039. ITER ne produira pas d'électricité.</p>
<p><b>WEST</b>, le tokamak du CEA, a tenu un plasma 1 337 secondes en février 2025. Aux États-Unis, le laser <b>NIF</b> a obtenu 8,6 MJ en avril 2025 pour 2,08 MJ de laser envoyés sur la cible.</p>
<p>Méfie-toi du mot « gain » : au NIF, il ne compte pas l'électricité consommée par les lasers, bien supérieure à l'énergie produite.</p></div>`,
},
/* ================= LA CENTRALE ================= */
{
  id: "centrale", partie: "La centrale", court: "la centrale",
  mots: /circuit primaire|primary (system|circuit)|g[ée]n[ée]rateurs? de vapeur|steam generator|turbine|pressuri[sz]ed water|arr[êe]t[ée]? automatiquement/i,
  titre: "Comment marche une centrale",
  resume: "Une grosse bouilloire à trois circuits d'eau qui ne se mélangent jamais.",
  html: `
<figure><svg viewBox="0 0 360 300" role="img" aria-label="Schéma d'une centrale à eau pressurisée avec ses trois circuits : primaire, secondaire et refroidissement">${FLECHES}
<path class="g" d="M8 282V92C8 28 200 28 200 92V282Z"/><text class="p" x="14" y="296">enceinte en béton</text>
<path class="lc" d="M66 142V118H128V148M128 208V232H84"/><path class="lc" d="M96 118V104"/>
<rect class="pc" x="86" y="74" width="20" height="32" rx="9"/><text class="p" x="40" y="72">pressuriseur</text>
<rect class="pc" x="34" y="142" width="52" height="106" rx="24"/><path class="l" d="M48 180v44M56 180v44M64 180v44M72 180v44"/><path class="l t" d="M52 142V122M60 142V122"/>
<text class="m" x="60" y="264">cuve</text><text class="p m" x="60" y="276">et cœur</text>
<path class="pb" style="fill:var(--carte);stroke:var(--encre)" d="M116 118c0-26 62-26 62 0v96c0 14-62 14-62 0z"/><path class="lc" d="M128 214V152c0-16 24-16 24 0v62"/><path class="lc" d="M128 214V232M152 214V232H84"/>
<text class="p m" x="152" y="256">générateur</text><text class="p m" x="152" y="268">de vapeur</text>
<path class="lv" d="M148 98V52H232V66"/><path class="lv" d="M250 112V152"/><path class="lv" d="M232 178H212V134H178"/>
<path class="g" d="M218 76L272 62V116L218 102Z"/><text class="m" x="246" y="93">turbine</text>
<path class="l" d="M272 89H294"/><circle class="g" cx="314" cy="89" r="20"/><path class="l" d="M303 89q5.5-11 11 0t11 0"/><text class="p m" x="314" y="60">alternateur</text>
<rect class="g" x="232" y="152" width="62" height="48" rx="6"/><path class="lb" d="M330 232V168H246V186H314V232"/><text class="p m" x="262" y="214">condenseur</text>
<path class="pb" d="M216 236q18-8 36 0t36 0t36 0t32 0V282H216Z"/><text class="tb m" x="286" y="264">mer ou rivière</text></svg>
<figcaption><span style="color:var(--chaud)">■</span> Primaire : eau radioactive, reste dans l'enceinte.<br><span style="color:var(--vert)">■</span> Secondaire : vapeur qui fait tourner la turbine.<br><span style="color:var(--bleu)">■</span> Refroidissement : eau de mer ou de rivière.</figcaption></figure>
<h2>Le trajet de l'énergie</h2>
<ol>
<li>Dans la <b>cuve</b>, la fission chauffe l'eau du circuit primaire à environ 320 °C. Le <b>pressuriseur</b> la maintient à 155 bar pour qu'elle ne bouille pas.</li>
<li>Dans le <b>générateur de vapeur</b>, cette eau cède sa chaleur à une deuxième eau, à travers des milliers de tubes. La deuxième eau bout.</li>
<li>La vapeur fait tourner la <b>turbine</b>, qui entraîne l'<b>alternateur</b>. L'électricité part sur le réseau.</li>
<li>Dans le <b>condenseur</b>, la vapeur redevient liquide grâce au troisième circuit, puis repart.</li>
</ol>
<p>C'est un <b>réacteur à eau pressurisée</b> (REP, en anglais PWR). Tous les réacteurs en service en France sont de ce type.</p>
<p>Le panache blanc au-dessus des grandes tours est de la vapeur d'eau. Il vient du troisième circuit, sans contact avec le réacteur.</p>
<h2>MW, MWh, TWh : ne pas les confondre</h2>
<ul>
<li>Le <b>mégawatt (MW)</b> est une puissance, comme un débit. Un réacteur français fait 900 à 1 650 MW.</li>
<li>Le <b>mégawattheure (MWh)</b> est une énergie produite. 1 000 MW pendant une heure donnent 1 000 MWh.</li>
<li>Le <b>térawattheure (TWh)</b> vaut un million de MWh. Le nucléaire français a produit 373 TWh en 2025.</li>
<li><b>MWe</b> désigne la puissance électrique, <b>MWth</b> la chaleur. Un réacteur ne transforme qu'environ un tiers de sa chaleur en électricité.</li>
</ul>`,
},
{
  id: "coeur", partie: "La centrale", court: "le cœur et le pilotage",
  mots: /barres? de (commande|contr[ôo]le)|control rods?|\bbore\b|rechargement|refuel|fuel load|chargement du combustible|suivi de charge|modulation/i,
  titre: "Le cœur et le pilotage",
  resume: "De la pastille d'uranium au réacteur, et comment on règle la puissance.",
  html: `
<figure><svg viewBox="0 0 360 170" role="img" aria-label="Une pastille, un crayon, un assemblage, puis le cœur du réacteur">${FLECHES}
<rect class="pc" x="24" y="76" width="24" height="26" rx="4"/><text class="m" x="36" y="136">pastille</text><text class="p m" x="36" y="150">1 cm, 7 g</text>
<path class="l" d="M60 89H82" marker-end="url(#fl)"/>
<rect class="pc" x="104" y="14" width="9" height="104" rx="4"/><text class="m" x="109" y="136">crayon</text><text class="p m" x="109" y="150">4 m de haut</text>
<path class="l" d="M132 89H156" marker-end="url(#fl)"/>
<rect class="pc" x="172" y="14" width="42" height="104"/><path class="l" d="M180 14v104M188 14v104M196 14v104M205 14v104M172 40h42M172 66h42M172 92h42"/><text class="m" x="193" y="136">assemblage</text><text class="p m" x="193" y="150">264 crayons</text>
<path class="l" d="M226 89H248" marker-end="url(#fl)"/>
<circle class="g" cx="306" cy="68" r="48"/><path class="pc" d="M288 32h36v12h12v12h6v24h-6v12h-12v12h-36v-12h-12v-12h-6v-24h6v-12h12z"/><text class="m" x="306" y="136">cœur</text><text class="p m" x="306" y="150">157 à 241</text><text class="p m" x="306" y="163">assemblages</text></svg>
<figcaption>Les crayons sont des tubes en alliage de zirconium remplis de pastilles.</figcaption></figure>
<h2>Régler la puissance</h2>
<p>Piloter un réacteur revient à absorber plus ou moins de neutrons.</p>
<ul>
<li><b>Les barres de commande</b> agissent vite. En cas de problème, elles tombent toutes par gravité et arrêtent la réaction en environ deux secondes : c'est l'<b>arrêt automatique</b>.</li>
<li><b>Le bore</b>, dissous dans l'eau primaire, règle lentement, sur des heures ou des jours.</li>
<li><b>La physique aide</b> : dans un réacteur à eau pressurisée, si l'eau chauffe, la réaction ralentit d'elle-même.</li>
</ul>
<h2>Arrêté ne veut pas dire froid</h2>
<p>Après l'arrêt, les produits de fission continuent de chauffer : 6 à 7 % de la puissance juste après, encore environ 1 % au bout de quelques heures. Il faut donc refroidir pendant très longtemps. Cette <b>puissance résiduelle</b> est à l'origine de l'accident de Fukushima.</p>
<div class="actu"><h2>Dans les articles</h2>
<p><b>Arrêt pour rechargement</b> : tous les 12 à 18 mois, on remplace un quart à un tiers du combustible. C'est un arrêt normal.</p>
<p><b>Modulation</b> ou <b>suivi de charge</b> : le réacteur baisse sa puissance quand le solaire et l'éolien produisent beaucoup. C'est une particularité du parc français, et un sujet de débat sur l'usure et les coûts.</p></div>`,
},
{
  id: "types", partie: "La centrale", court: "les types de réacteurs",
  mots: /\bEPR\b|\bAP1000\b|Hualong|\bVVER\b|\bCandu\b|\bABWR\b|neutrons rapides|fast (neutron )?reactor|\bRNR\b|sels fondus|molten salt|haute temp[ée]rature|high-temperature|generation IV/i,
  titre: "Les types de réacteurs",
  resume: "REP, REB, EPR, neutrons rapides… s'y retrouver dans les sigles.",
  html: `
<p>Un réacteur se définit par trois choix : son combustible, son <b>caloporteur</b> (ce qui transporte la chaleur) et son <b>modérateur</b> (ce qui ralentit les neutrons).</p>
<div class="tableau"><table>
<tr><th>Famille</th><th>L'idée</th><th>Exemples</th></tr>
<tr><td><b>Eau pressurisée</b> (REP, PWR)</td><td>L'eau reste liquide sous pression. La famille la plus répandue.</td><td>Parc français, EPR, AP1000 (États-Unis), Hualong One (Chine), VVER (Russie)</td></tr>
<tr><td><b>Eau bouillante</b> (REB, BWR)</td><td>L'eau bout dans la cuve et va droit à la turbine.</td><td>Fukushima Daiichi, BWRX-300</td></tr>
<tr><td><b>Eau lourde</b> (CANDU)</td><td>Fonctionne avec de l'uranium naturel, sans enrichissement.</td><td>Canada, Roumanie, Inde</td></tr>
<tr><td><b>Neutrons rapides</b> (RNR)</td><td>Pas de modérateur. Peut utiliser l'uranium 238 et le plutonium.</td><td>Superphénix (arrêté), BN-800 (Russie)</td></tr>
<tr><td><b>Haute température</b> (HTR)</td><td>Refroidi au gaz. Fournit de la chaleur à l'industrie.</td><td>HTR-PM (Chine), Xe-100</td></tr>
<tr><td><b>Sels fondus</b></td><td>Le combustible peut être dissous dans un sel liquide.</td><td>Surtout des projets</td></tr>
</table></div>
<h2>Les générations</h2>
<ul>
<li><b>I</b> : les prototypes des années 1950-1960.</li>
<li><b>II</b> : l'essentiel du parc mondial actuel, construit des années 1970 aux années 1990.</li>
<li><b>III et III+</b> : sûreté renforcée après Tchernobyl. C'est le cas de l'EPR et de l'AP1000.</li>
<li><b>IV</b> : des concepts qui visent une meilleure utilisation de l'uranium et moins de déchets, comme les neutrons rapides.</li>
</ul>
<h2>EPR et EPR2</h2>
<p>L'<b>EPR</b> fait environ 1 650 MW. Il a quatre systèmes de secours séparés, une double enceinte et un récupérateur de cœur fondu. Il tourne à Taishan (Chine), Olkiluoto (Finlande) et Flamanville. Deux sont en chantier à Hinkley Point au Royaume-Uni.</p>
<p>L'<b>EPR2</b> garde la même puissance avec une construction simplifiée : une seule enceinte plus épaisse et davantage de pièces fabriquées en série. Le but est d'éviter les dérives de Flamanville 3, qui a eu 12 ans de retard.</p>`,
},
{
  id: "smr", partie: "La centrale", court: "les petits réacteurs",
  mots: /\bSMRs?\b|\bAMR\b|micro-?r[ée]act|small modular|petits? r[ée]acteurs?|Nuward|BWRX|NuScale|Newcleo|X-energy|Xe-100|Natrium|Linglong|Holtec/i,
  titre: "SMR, AMR et microréacteurs",
  resume: "Des réacteurs plus petits, fabriqués en usine. Beaucoup de projets, peu de réalisations.",
  html: `
<figure><ul class="barres">
<li><div><span>Microréacteur</span><b>1 à 20 MW</b></div><i class="c" style="width:1.2%"></i></li>
<li><div><span>SMR (maximum usuel)</span><b>300 MW</b></div><i class="c" style="width:18%"></i></li>
<li><div><span>Réacteur français de 900</span><b>900 MW</b></div><i style="width:55%"></i></li>
<li><div><span>EPR</span><b>1 650 MW</b></div><i style="width:100%"></i></li>
</ul><figcaption>Puissance électrique d'un réacteur. Certains projets appelés SMR dépassent 300 MW.</figcaption></figure>
<h2>L'idée</h2>
<p><b>SMR</b> veut dire <i>small modular reactor</i>, petit réacteur modulaire. On fabrique des modules en série dans une usine et on les assemble sur place. Un <b>AMR</b> est un SMR qui utilise une technologie avancée : neutrons rapides, sels fondus ou haute température.</p>
<ul>
<li><b>Pour</b> : investissement plus faible par unité, chantiers plus courts, production de chaleur pour l'industrie, remplacement de centrales à charbon.</li>
<li><b>Contre</b> : on perd l'effet de taille, donc le MWh peut coûter plus cher. Il faut une vraie série pour que le modèle tienne, et chaque modèle doit être autorisé.</li>
</ul>
<div class="actu"><h2>Où en est-on ?</h2>
<p>Très peu fonctionnent : la centrale flottante russe <b>Akademik Lomonosov</b> et le <b>HTR-PM</b> chinois. Le <b>Linglong One</b> chinois (125 MW) était en essais à l'automne 2026. Un <b>BWRX-300</b> est en chantier à Darlington, au Canada.</p>
<p>En France, l'État a annoncé en décembre 2026 que le premier <b>Nuward</b> d'EDF serait construit au Tricastin, avec des travaux au début des années 2030.</p></div>
<p>Quand un article annonce un SMR, regarde le stade réel : simple accord, dépôt du dossier de sûreté, autorisation, premier béton ou raccordement au réseau.</p>`,
},
/* ================= COMBUSTIBLE ET DÉCHETS ================= */
{
  id: "cycle", partie: "Combustible et déchets", court: "le cycle du combustible",
  mots: /uranium|enrich|\bMOX\b|\bHALEU\b|combustible|\bfuel\b|La Hague|retraitement|reprocess|\bOrano\b|plutonium/i,
  titre: "Le cycle du combustible",
  resume: "De la mine au recyclage, avec les usines françaises à connaître.",
  html: `
<figure><svg viewBox="0 0 360 462" role="img" aria-label="Étapes du cycle : mine, conversion, enrichissement, fabrication, réacteur, piscine, recyclage, stockage">${FLECHES}
<g class="etapes">
<rect class="pb" x="8" y="8" width="140" height="38" rx="8"/><text class="m" x="78" y="32">Mine</text><text class="p" x="160" y="24">Kazakhstan, Canada,</text><text class="p" x="160" y="38">Namibie, Ouzbékistan…</text>
<rect class="pb" x="8" y="66" width="140" height="38" rx="8"/><text class="m" x="78" y="90">Conversion</text><text class="p" x="160" y="82">en gaz UF₆</text><text class="p" x="160" y="96">Malvési, Tricastin</text>
<rect class="pb" x="8" y="124" width="140" height="38" rx="8"/><text class="m" x="78" y="148">Enrichissement</text><text class="p" x="160" y="140">de 0,7 à 3-5 % d'U 235</text><text class="p" x="160" y="154">Tricastin</text>
<rect class="pb" x="8" y="182" width="140" height="38" rx="8"/><text class="m" x="78" y="206">Fabrication</text><text class="p" x="160" y="198">des assemblages</text><text class="p" x="160" y="212">Romans-sur-Isère</text>
<rect class="pc" x="8" y="240" width="140" height="38" rx="8"/><text class="m" x="78" y="264">Réacteur</text><text class="p" x="160" y="256">4 à 5 ans</text><text class="p" x="160" y="270">dans le cœur</text>
<rect class="pc" x="8" y="298" width="140" height="38" rx="8"/><text class="m" x="78" y="322">Piscine</text><text class="p" x="160" y="314">pour refroidir,</text><text class="p" x="160" y="328">plusieurs années</text>
<rect class="pc" x="8" y="356" width="140" height="38" rx="8"/><text class="m" x="78" y="380">Retraitement</text><text class="p" x="160" y="372">tri des matières</text><text class="p" x="160" y="386">La Hague</text>
<rect class="g" x="8" y="414" width="140" height="38" rx="8"/><text class="m" x="78" y="438">Déchets ultimes</text><text class="p" x="160" y="430">4 % : vitrifiés,</text><text class="p" x="160" y="444">puis projet Cigéo</text></g>
<path class="l" d="M78 46V64" marker-end="url(#fl)"/><path class="l" d="M78 104V122" marker-end="url(#fl)"/><path class="l" d="M78 162V180" marker-end="url(#fl)"/><path class="l" d="M78 220V238" marker-end="url(#fl)"/><path class="l" d="M78 278V296" marker-end="url(#fl)"/><path class="l" d="M78 336V354" marker-end="url(#fl)"/><path class="l" d="M78 394V412" marker-end="url(#fl)"/>
<path class="lv" style="stroke-width:2.5" d="M262 379H338V259H240" marker-end="url(#fl)"/><text class="fv" style="fill:var(--vert)" transform="translate(353 319) rotate(-90)" text-anchor="middle">MOX (Marcoule)</text></svg>
<figcaption>La flèche verte est le recyclage : le plutonium récupéré sert à fabriquer du MOX, un combustible réutilisé dans certains réacteurs.</figcaption></figure>
<h2>Ce que contient un combustible usé</h2>
<p>Environ 95 % d'uranium, 1 % de plutonium et 4 % de déchets ultimes. La France sépare ces matières. D'autres pays, comme les États-Unis, la Suède et la Finlande, gardent ou prévoient de stocker le combustible usé tel quel.</p>
<p>« 96 % recyclable » ne veut pas dire « 96 % recyclé » : le MOX réutilise le plutonium, mais une grande partie de l'uranium récupéré reste entreposée.</p>
<div class="actu"><h2>Contexte utile</h2>
<p>La France n'extrait plus d'uranium sur son sol depuis 2001. Le Niger, longtemps fournisseur, a nationalisé en 2025 la mine de la Somaïr, exploitée par <b>Orano</b>. La Russie pèse près de la moitié des capacités mondiales d'enrichissement, d'où les projets d'usines en Europe et aux États-Unis.</p>
<p><b>HALEU</b> : uranium enrichi entre 5 et 20 %, demandé par beaucoup de réacteurs avancés. Peu d'usines savent le produire.</p></div>`,
},
{
  id: "dechets", partie: "Combustible et déchets", court: "les déchets",
  mots: /d[ée]chets?|\bwaste\b|Cig[ée]o|\bAndra\b|repository|d[ée]mant[èe]l|decommission|Fessenheim/i,
  titre: "Les déchets et le démantèlement",
  resume: "Une petite part du volume concentre presque toute la radioactivité.",
  html: `
<figure><b>Part du volume</b><ul class="barres" style="margin-top:.5rem">
<li><div><span>TFA et FMA-VC (vie courte)</span><b>plus de 90 %</b></div><i style="width:91%"></i></li>
<li><div><span>HA (haute activité)</span><b>0,2 %</b></div><i class="c" style="width:.3%"></i></li></ul>
<b style="display:block;margin-top:1.2rem">Part de la radioactivité</b><ul class="barres" style="margin-top:.5rem">
<li><div><span>TFA et FMA-VC (vie courte)</span><b>environ 0,1 %</b></div><i style="width:.2%"></i></li>
<li><div><span>HA (haute activité)</span><b>environ 97 %</b></div><i class="c" style="width:97%"></i></li></ul>
<figcaption>Déchets radioactifs en France, d'après l'inventaire national (Andra, ASNR). Le reste est de moyenne activité à vie longue ou de faible activité à vie longue.</figcaption></figure>
<div class="tableau"><table>
<tr><th>Sigle</th><th>Exemple</th><th>Où ça va</th></tr>
<tr><td><b>TFA</b> très faible activité</td><td>Gravats de démantèlement</td><td>Surface, Aube</td></tr>
<tr><td><b>FMA-VC</b> faible et moyenne, vie courte</td><td>Gants, filtres, outils</td><td>Surface, Aube</td></tr>
<tr><td><b>FA-VL</b> faible, vie longue</td><td>Graphite des anciens réacteurs</td><td>Solution à l'étude</td></tr>
<tr><td><b>MA-VL</b> moyenne, vie longue</td><td>Structures métalliques du combustible</td><td>Projet Cigéo</td></tr>
<tr><td><b>HA</b> haute activité</td><td>Résidus vitrifiés du combustible usé</td><td>Projet Cigéo</td></tr>
</table></div>
<div class="actu"><h2>Cigéo</h2><p>Projet de stockage à environ 500 m de profondeur, dans l'argile, près de Bure (Meuse et Haute-Marne). L'ASNR a jugé la démonstration de sûreté satisfaisante fin 2025, puis l'enquête publique de 2026 a reçu un avis favorable avec deux réserves. Le décret d'autorisation est attendu fin 2027 ou début 2028. En attendant, les déchets HA sont entreposés, surtout à La Hague.</p>
<p><b>Entreposage</b> est provisoire. <b>Stockage</b> est définitif. La différence compte dans les articles.</p></div>
<h2>Le démantèlement</h2>
<p>Démonter un réacteur prend environ 15 à 20 ans : on retire le combustible, ce qui enlève plus de 99 % de la radioactivité, puis on découpe les équipements et on assainit les bâtiments. À <b>Fessenheim</b>, arrêtée en 2020, c'est l'étape en cours. L'exploitant met de l'argent de côté pour cela : ce sont les <b>provisions</b>.</p>`,
},
/* ================= SÛRETÉ ================= */
{
  id: "radioprotection", partie: "Sûreté et santé", court: "les doses",
  mots: /\bALARA\b|radioprotection|radiation (safety|protection|standards)|rayonnements? ionisants?|\bdoses?\b|radiologique|radiolog/i,
  titre: "Radioactivité et doses",
  resume: "Becquerel, sievert : comment juger si un chiffre est grave ou non.",
  html: `
<ul>
<li>Le <b>becquerel (Bq)</b> mesure l'activité : 1 Bq = 1 désintégration par seconde. L'unité est minuscule, donc les chiffres paraissent énormes. Le corps humain contient environ 8 000 Bq.</li>
<li>Le <b>sievert (Sv)</b> mesure l'effet sur le corps. On parle en millisieverts (mSv).</li>
</ul>
<p>Pour évaluer un danger, cherche les sieverts. Un nombre de becquerels seul ne dit presque rien.</p>
<div class="tableau"><table>
<tr><th>Situation</th><th>Dose</th></tr>
<tr><td>Vol Paris-New York</td><td>0,03 mSv</td></tr>
<tr><td>Radio du thorax</td><td>0,1 mSv</td></tr>
<tr><td>Limite annuelle du public pour les activités nucléaires</td><td>1 mSv</td></tr>
<tr><td>Moyenne annuelle par habitant en France</td><td>7,1 mSv</td></tr>
<tr><td>Scanner abdominal</td><td>environ 12 mSv</td></tr>
<tr><td>Limite annuelle d'un travailleur du nucléaire</td><td>20 mSv</td></tr>
<tr><td>Hausse du risque de cancer clairement établie</td><td>à partir d'environ 100 mSv</td></tr>
<tr><td>Dose mortelle une fois sur deux, sans soins</td><td>environ 4 000 mSv en une fois</td></tr>
</table></div>
<p>La moyenne française est passée de 4,5 à 7,1 mSv dans le bilan 2026 de l'ASNR. Le radon, un gaz naturel du sol, n'a pas augmenté : c'est son mode de calcul qui a été révisé. Il pèse 55 % du total, l'imagerie médicale 23 % et les usages industriels moins de 1 %.</p>
<h2>Irradiation et contamination</h2>
<p><b>Irradié</b> : on a été exposé à un rayonnement, qui s'arrête quand on s'éloigne. <b>Contaminé</b> : on porte des poussières radioactives sur soi ou en soi. Pour se protéger d'une source, trois moyens : la <b>distance</b>, le <b>temps</b> et les <b>écrans</b>.</p>
<div class="actu"><h2>ALARA</h2><p><i>As low as reasonably achievable</i> : garder les doses aussi basses que raisonnablement possible, même sous les limites. Ce principe est une base de la radioprotection en France (où l'on parle d'<b>optimisation</b>). En décembre 2026, le ministère américain de l'Énergie a proposé de le retirer de ses propres règles.</p></div>`,
},
{
  id: "surete", partie: "Sûreté et santé", court: "la sûreté",
  mots: /s[ûu]ret[ée]|\bsafety\b|\bincident|\bINES\b|niveau [1-7]\b|containment|enceinte de confinement|corrosion|anomalie/i,
  titre: "La sûreté",
  resume: "Trois barrières, plusieurs lignes de défense, et une échelle pour classer les événements.",
  html: `
<figure><svg viewBox="0 0 360 200" role="img" aria-label="Trois barrières emboîtées : gaine du combustible, circuit primaire, enceinte de confinement">
<path class="g" d="M12 190V84C12 -6 200 -6 200 84V190Z" style="stroke-width:7"/>
<rect class="pb" x="52" y="70" width="108" height="106" rx="26" style="stroke-width:5"/>
<path class="pc" d="M82 96h10v56h-10zM101 96h10v56h-10zM120 96h10v56h-10z" style="stroke-width:2.5"/>
<path class="l" d="M130 118H222M160 84L222 72M193 50L222 32"/>
<text x="228" y="30">3. L'enceinte</text><text class="p" x="228" y="44">en béton épais</text>
<text x="228" y="74">2. Le circuit</text><text x="228" y="88">primaire en acier</text>
<text x="228" y="120">1. La gaine</text><text class="p" x="228" y="134">qui enferme les</text><text class="p" x="228" y="148">pastilles</text></svg>
<figcaption>Pour qu'il y ait un rejet important, les trois barrières doivent céder.</figcaption></figure>
<h2>Trois fonctions à garantir</h2>
<ol><li>Maîtriser la réaction en chaîne.</li><li>Refroidir le combustible, même à l'arrêt.</li><li>Confiner les matières radioactives.</li></ol>
<h2>La défense en profondeur</h2>
<p>On suppose que chaque protection peut échouer, donc on en prévoit une autre derrière : bonne conception, détection des écarts, systèmes de secours, gestion d'un accident grave, puis protection de la population. Les équipements importants existent en plusieurs exemplaires séparés : c'est la <b>redondance</b>.</p>
<h2>L'échelle INES</h2>
<div class="tableau"><table>
<tr><th>Niveau</th><th>Nom</th><th>Exemple</th></tr>
<tr><td>7</td><td>Accident majeur</td><td>Tchernobyl, Fukushima</td></tr>
<tr><td>6</td><td>Accident grave</td><td>Kychtym (URSS, 1957)</td></tr>
<tr><td>5</td><td>Accident avec risque étendu</td><td>Three Mile Island</td></tr>
<tr><td>4</td><td>Accident local</td><td>Saint-Laurent (France, 1969 et 1980)</td></tr>
<tr><td>3</td><td>Incident grave</td><td></td></tr>
<tr><td>2</td><td>Incident</td><td></td></tr>
<tr><td>1</td><td>Anomalie</td><td>Plusieurs dizaines par an en France</td></tr>
<tr><td>0</td><td>Écart sans importance</td><td>Des centaines par an</td></tr>
</table></div>
<div class="actu"><h2>Dans les articles</h2><p>« Incident de <b>niveau 1</b> » sonne grave, mais désigne une anomalie sans conséquence pour la population. Les exploitants ont l'obligation de déclarer ces événements, et l'ASNR les publie.</p>
<p><b>Sûreté</b> : éviter les accidents. <b>Sécurité</b> : se protéger des actes malveillants. En anglais, <i>safety</i> et <i>security</i>.</p>
<p><b>Corrosion sous contrainte</b> : des fissures trouvées fin 2021 sur des tuyaux de secours. Les arrêts pour contrôle ont fait tomber la production française à 279 TWh en 2022.</p></div>
<h2>Qui contrôle ?</h2>
<p>L'exploitant, comme EDF, est le premier responsable. L'<b>ASNR</b>, autorité indépendante née le 1<sup>er</sup> janvier 2025 de la fusion de l'ASN et de l'IRSN, fixe des règles, inspecte et peut imposer un arrêt.</p>`,
},
{
  id: "accidents", partie: "Sûreté et santé", court: "les grands accidents",
  mots: /Tchernobyl|Chernobyl|Chornobyl|Fukushima|Three Mile Island|Tepco/i,
  titre: "Les trois grands accidents",
  resume: "Three Mile Island, Tchernobyl, Fukushima : ce qui s'est passé et ce qui a changé.",
  html: `
<h2>Three Mile Island, États-Unis, 1979 (niveau 5)</h2>
<p>Une vanne reste ouverte et les opérateurs, mal informés par leurs instruments, coupent le refroidissement de secours. Près de la moitié du cœur fond. L'enceinte joue son rôle et les rejets restent très faibles.</p>
<p><b>Leçon</b> : le facteur humain. Salles de commande, procédures et formation sont revues.</p>
<h2>Tchernobyl, URSS (Ukraine), 1986 (niveau 7)</h2>
<p>Pendant un essai mal préparé, avec des sécurités désactivées, la puissance s'emballe. Ce réacteur de type <b>RBMK</b> avait un défaut : dans certaines conditions, plus l'eau bouillait, plus la réaction accélérait. L'explosion et l'incendie du graphite dispersent la radioactivité sur l'Europe. Il n'y avait pas d'enceinte de confinement comparable à celles des réacteurs occidentaux.</p>
<p>Une trentaine de personnes meurent dans les premiers mois. Des milliers de cancers de la thyroïde ont été relevés, surtout chez des personnes exposées enfants. Le bilan total à long terme reste discuté : un rapport de l'ONU de 2005 avance jusqu'à 4 000 décès parmi les plus exposés, d'autres estimations sont plus élevées.</p>
<p><b>Leçon</b> : la « culture de sûreté » et la coopération internationale.</p>
<h2>Fukushima Daiichi, Japon, 2011 (niveau 7)</h2>
<p>Les réacteurs s'arrêtent correctement lors du séisme. Le tsunami noie ensuite les groupes électrogènes. Sans électricité, impossible d'évacuer la puissance résiduelle : trois cœurs fondent et de l'hydrogène explose. Environ 150 000 personnes quittent la zone. L'évacuation elle-même a causé plus de 2 000 décès, surtout des personnes âgées.</p>
<p><b>Leçon</b> : prévoir la perte totale d'électricité et de refroidissement. En France, EDF a ajouté des diesels d'ultime secours et créé la <b>FARN</b>, une force d'intervention rapide.</p>
<div class="actu"><h2>Encore dans l'actualité</h2><p>Le Japon relance ses réacteurs un par un après de longs contrôles. À Fukushima, le retrait du combustible fondu prendra des décennies, et l'eau traitée est rejetée en mer depuis 2023 sous le contrôle de l'AIEA.</p></div>`,
},
/* ================= CONTEXTE ================= */
{
  id: "france", partie: "Le contexte", court: "le nucléaire en France",
  mots: /\bEPR2\b|\bPPE\s?3?\b|\bEDF\b|Penly|Gravelines|Bugey|Tricastin|Flamanville|Blayais|Nogent|Creys|visite d[ée]cennale|Macron|Cattenom|Cruas|Marcoule/i,
  titre: "Le nucléaire en France",
  resume: "Le parc, son histoire et la relance avec les EPR2.",
  html: `
<div class="tableau"><table>
<tr><th>Réacteurs</th><th>Nombre</th><th>Raccordement</th></tr>
<tr><td>900 MW</td><td>32</td><td>1978 à 1987</td></tr>
<tr><td>1 300 MW</td><td>20</td><td>1984 à 1993</td></tr>
<tr><td>1 450 MW (palier N4)</td><td>4</td><td>1996 à 1999</td></tr>
<tr><td>EPR, Flamanville 3</td><td>1</td><td>décembre 2024</td></tr>
<tr><td><b>Total</b></td><td><b>57</b></td><td>sur 18 sites, tous exploités par EDF</td></tr>
</table></div>
<p>En 2025, ils ont produit 373 TWh, soit environ <b>68 % de l'électricité</b> du pays. C'est la part la plus élevée au monde.</p>
<h2>Les grandes dates</h2>
<ul>
<li><b>1974</b> : après le choc pétrolier, le plan Messmer lance une construction massive et standardisée.</li>
<li><b>2007</b> : début du chantier de Flamanville 3, qui finira avec 12 ans de retard et un coût de construction multiplié par quatre environ.</li>
<li><b>2015</b> : une loi veut ramener le nucléaire à 50 % de l'électricité. L'objectif est abandonné en 2023.</li>
<li><b>2020</b> : fermeture de Fessenheim.</li>
<li><b>2022</b> : discours de Belfort, Emmanuel Macron annonce la relance.</li>
<li><b>Décembre 2025</b> : Flamanville 3 atteint 100 % de sa puissance.</li>
</ul>
<div class="actu"><h2>La relance, fin 2026</h2>
<p><b>Six premiers EPR2</b>, par paires, à Penly, Gravelines et Bugey. EDF a pris la décision finale d'investissement le 10 décembre 2026, sous réserve de l'accord de la Commission européenne sur les aides publiques. Devis : 72,8 milliards d'euros (valeur 2020). Premier réacteur visé en 2038 à Penly.</p>
<p><b>Huit EPR2 de plus</b> sont à l'étude à Chinon, Nogent-sur-Seine, Creys-Mépieu et au Blayais, avec une décision visée en 2030.</p>
<p><b>PPE 3</b> : cette feuille de route de l'énergie pour 2026-2035 a été publiée en février 2026.</p></div>
<h2>Faire durer le parc</h2>
<p>En France, un réacteur n'a pas de date de fin fixe. Tous les dix ans, une <b>visite décennale</b> (VD) l'arrête plusieurs mois pour un contrôle complet, et l'ASNR se prononce sur la suite. La « VD4 » correspond aux 40 ans. EDF prépare désormais le passage au-delà de 60 ans. Le <b>Grand carénage</b> est le programme de travaux associé.</p>`,
},
{
  id: "monde", partie: "Le contexte", court: "le nucléaire dans le monde",
  mots: /Zaporij|Zaporizh|Ukrain|Rosatom|Akkuyu|Chin[ea]\b|Westinghouse|Ta[iï]wan|Belgi|Suisse|Germany|Allemagne|\bAIEA\b|\bIAEA\b|India\b|Poland|Pologne/i,
  titre: "Le nucléaire dans le monde",
  resume: "Qui construit, qui arrête, et les tensions à connaître.",
  html: `
<figure><b>Repères, novembre 2026</b><ul class="barres" style="margin-top:.5rem">
<li><div><span>Réacteurs en service</span><b>environ 419</b></div><i style="width:100%"></i></li>
<li><div><span>En construction</span><b>environ 76</b></div><i class="c" style="width:18%"></i></li>
<li><div><span>dont en Chine</span><b>environ 36</b></div><i class="c" style="width:8.6%"></i></li></ul>
<figcaption>D'après la base PRIS de l'AIEA. Les totaux varient un peu selon qu'on compte ou non les réacteurs suspendus, surtout japonais.</figcaption></figure>
<p>Le nucléaire a produit un record de 2 700 TWh environ en 2025, soit <b>9 % de l'électricité mondiale</b>. Cette part était de 17 % au milieu des années 1990 : la production n'a pas baissé, mais la consommation a beaucoup augmenté.</p>
<h2>Les pays à suivre</h2>
<ul>
<li><b>États-Unis</b> : premier parc du monde. Redémarrage de réacteurs arrêtés et contrats avec les géants du numérique pour alimenter les centres de données.</li>
<li><b>Chine</b> : construit à elle seule près de la moitié des nouveaux réacteurs, avec son modèle Hualong One.</li>
<li><b>Russie</b> : <b>Rosatom</b> est le premier exportateur. Il finance et construit par exemple à Akkuyu (Turquie), El-Dabaa (Égypte) et Rooppur (Bangladesh).</li>
<li><b>Royaume-Uni</b> : deux EPR en chantier à Hinkley Point C, puis le projet Sizewell C.</li>
<li><b>Allemagne</b> : sortie du nucléaire en avril 2023.</li>
<li><b>Belgique, Suisse, Taïwan</b> : des pays qui avaient prévu d'en sortir et qui rouvrent la question.</li>
<li><b>Pologne, Turquie, Égypte, Bangladesh</b> : premiers réacteurs en projet ou en construction.</li>
</ul>
<div class="actu"><h2>Zaporijjia</h2><p>La plus grande centrale d'Europe (six réacteurs), en Ukraine, est occupée par l'armée russe depuis mars 2022. Ses réacteurs sont à l'arrêt mais doivent rester refroidis, donc alimentés en électricité. L'<b>AIEA</b> y a des experts en permanence et publie des points réguliers.</p></div>
<h2>Le rôle de l'AIEA</h2>
<p>L'Agence internationale de l'énergie atomique, basée à Vienne et liée à l'ONU, vérifie que les matières civiles ne servent pas à fabriquer des armes. Elle conseille aussi les États sur la sûreté, mais elle ne peut pas fermer une centrale : chaque pays a sa propre autorité.</p>
<p>À la COP28, fin 2023, une vingtaine de pays se sont fixé l'objectif de tripler la capacité mondiale d'ici 2050. D'autres les ont rejoints depuis.</p>`,
},
{
  id: "debat", partie: "Le contexte", court: "le débat", mots: /opposants?|militants?|anti-?nucl[ée]aire|votation|co[ûu]t|\bcost|financement|\bCfD\b|state aid|d[ée]bat/i,
  titre: "Pourquoi le nucléaire fait débat",
  resume: "Les arguments des deux camps et le vocabulaire économique, pour lire un article avec recul.",
  html: `
<div class="tableau"><table>
<tr><th>Sujet</th><th>Arguments pour</th><th>Arguments contre</th></tr>
<tr><td><b>Climat</b></td><td>Environ 12 g de CO₂ par kWh selon le GIEC, comme l'éolien. Gaz : 490. Charbon : 820.</td><td>Les nouveaux réacteurs arriveront tard : 2038 au mieux pour l'EPR2.</td></tr>
<tr><td><b>Coût</b></td><td>Les réacteurs déjà construits produisent à un prix compétitif et stable.</td><td>Les chantiers récents ont dérapé. Solaire et éolien neufs sont souvent moins chers au MWh.</td></tr>
<tr><td><b>Réseau</b></td><td>Production pilotable, jour et nuit.</td><td>Des arrêts simultanés pèsent lourd, comme en 2022.</td></tr>
<tr><td><b>Indépendance</b></td><td>L'uranium se stocke pour des années.</td><td>Il est importé.</td></tr>
<tr><td><b>Risques</b></td><td>Très peu de morts par TWh, d'après les études comparatives.</td><td>Un accident grave est rare, mais ses effets durent des décennies.</td></tr>
<tr><td><b>Déchets</b></td><td>Volumes faibles et suivis.</td><td>Une charge léguée pour des milliers d'années.</td></tr>
</table></div>
<h2>Le vocabulaire économique</h2>
<ul>
<li><b>Décision finale d'investissement</b> (FID) : l'entreprise s'engage vraiment à construire.</li>
<li><b>Contrat pour différence</b> (CfD) : l'État garantit un prix de vente. Si le marché est plus bas, il complète ; s'il est plus haut, l'exploitant rembourse.</li>
<li><b>Aide d'État</b> : une aide publique que la Commission européenne doit autoriser.</li>
<li><b>Coût « overnight »</b> : coût sans les intérêts d'emprunt. Comme un chantier dure des années, les intérêts pèsent très lourd. Vérifie toujours si un chiffre les inclut.</li>
<li><b>Tête de série</b> : le premier exemplaire, toujours le plus cher et le plus lent.</li>
</ul>
<div class="actu"><h2>Un réflexe</h2><p>Regarde qui publie. World Nuclear News et la SFEN défendent la filière, une ONG antinucléaire la combat, l'ASNR et l'AIEA sont des institutions. Croiser deux sources suffit souvent à repérer ce qui manque.</p></div>`,
},
{
  id: "acteurs", partie: "Le contexte", court: "les acteurs", mots: /Framatome|Arabelle|TechnicAtome|Assystem|\bCEA\b|Eiffage|Bouygues|Vinci|\bASNR\b|recrut/i,
  titre: "Qui fait quoi dans la filière",
  resume: "Les entreprises et organismes à connaître avant de candidater.",
  html: `
<h2>Les grands groupes</h2>
<ul>
<li><b>EDF</b> : exploite les 57 réacteurs et pilote les EPR2. Détenu à 100 % par l'État depuis 2023.</li>
<li><b>Framatome</b> : conçoit et fabrique chaudières nucléaires, combustible et composants (cuves, générateurs de vapeur). Filiale d'EDF.</li>
<li><b>Orano</b> : mines, conversion, enrichissement, recyclage à La Hague, emballages de transport.</li>
<li><b>Arabelle Solutions</b> : turbines à vapeur, à Belfort. Filiale d'EDF depuis 2024.</li>
<li><b>TechnicAtome</b> et <b>Naval Group</b> : propulsion nucléaire des sous-marins et du porte-avions.</li>
</ul>
<h2>Recherche et organismes publics</h2>
<ul>
<li><b>CEA</b> : recherche, notamment à Saclay, Cadarache et Marcoule.</li>
<li><b>ASNR</b> : autorité de contrôle et expertise.</li>
<li><b>Andra</b> : gestion des déchets radioactifs, projet Cigéo.</li>
<li><b>ITER Organization</b> : le projet mondial de fusion, à Cadarache.</li>
</ul>
<h2>Ingénierie, chantier et maintenance</h2>
<p><b>Assystem</b>, <b>Edvance</b> (EDF, ingénierie des EPR), <b>Egis</b>, <b>Ekium</b>, <b>Onet Technologies</b>, <b>Bouygues</b>, <b>Vinci</b>, <b>Eiffage</b>, <b>SPIE</b>. La filière compte environ 2 000 entreprises, en majorité des PME, souvent moins visées par les étudiants que les grands groupes.</p>
<h2>Start-up et petits réacteurs</h2>
<p><b>Nuward</b> (EDF), <b>Newcleo</b>, <b>Jimmy</b>, <b>Stellaria</b>, <b>Calogena</b>, <b>Renaissance Fusion</b>. Leur situation évolue vite : vérifie leurs dernières levées de fonds avant un entretien.</p>
<h2>À l'étranger</h2>
<p><b>Westinghouse</b> et <b>GE Vernova Hitachi</b> (États-Unis), <b>Rosatom</b> (Russie), <b>CNNC</b> et <b>CGN</b> (Chine), <b>KHNP</b> (Corée du Sud).</p>
<div class="actu"><h2>Pour ton stage</h2><p>Le <b>GIFEN</b> regroupe les industriels du secteur, l'<b>Université des métiers du nucléaire</b> présente les métiers et les formations, et la <b>SFEN</b> a une section Jeune Génération qui organise des rencontres. Certains postes demandent une enquête administrative qui peut prendre plusieurs semaines : postule tôt.</p></div>`,
},
];

const GLOSSAIRE = [
["ABWR / BWR / REB", "Réacteur à eau bouillante : l'eau bout dans la cuve et va directement à la turbine."],
["AIEA (IAEA)", "Agence internationale de l'énergie atomique, à Vienne. Contrôle l'usage pacifique du nucléaire et conseille les États."],
["ALARA", "« Aussi bas que raisonnablement possible » : principe qui consiste à réduire les doses même sous les limites."],
["AMR", "Petit réacteur utilisant une technologie avancée (neutrons rapides, sels fondus, haute température)."],
["Andra", "Agence nationale pour la gestion des déchets radioactifs."],
["AP1000", "Réacteur à eau pressurisée de 1 100 MW environ, conçu par l'américain Westinghouse."],
["Arrêt automatique (scram)", "Chute de toutes les barres de commande, qui stoppe la réaction en chaîne en environ deux secondes."],
["ASNR", "Autorité de sûreté nucléaire et de radioprotection. Née en 2025 de la fusion de l'ASN et de l'IRSN."],
["Assemblage", "Faisceau de crayons de combustible. C'est l'unité que l'on charge dans le réacteur."],
["Barre de commande", "Barre qui absorbe les neutrons, utilisée pour régler ou arrêter la réaction."],
["Becquerel (Bq)", "Une désintégration par seconde. Mesure l'activité d'une source, pas son danger."],
["Caloporteur", "Fluide qui emporte la chaleur du cœur : eau, sodium, plomb, gaz, sel fondu."],
["CfD", "Contrat pour différence : l'État garantit un prix de vente de l'électricité."],
["Cigéo", "Projet français de stockage profond des déchets les plus radioactifs, à Bure."],
["Condenseur", "Échangeur où la vapeur sortie de la turbine redevient de l'eau."],
["Corium", "Mélange très chaud de combustible et de structures fondus lors d'un accident grave."],
["Corrosion sous contrainte", "Fissuration d'un métal soumis à la fois à un milieu corrosif et à des efforts."],
["Crayon", "Tube métallique étanche d'environ 4 m rempli de pastilles de combustible."],
["Criticité / divergence", "Moment où la réaction en chaîne s'entretient toute seule. État normal d'un réacteur en marche."],
["Cuve", "Récipient en acier épais qui contient le cœur. On ne la remplace pas : elle limite la durée de vie du réacteur."],
["DAC", "Décret (ou demande) d'autorisation de création d'une installation nucléaire."],
["Enceinte de confinement", "Bâtiment étanche en béton autour du réacteur. Troisième barrière de sûreté."],
["Enrichissement", "Augmentation de la part d'uranium 235, avec des centrifugeuses."],
["EPR / EPR2", "Réacteurs à eau pressurisée français d'environ 1 650 MW. L'EPR2 est la version simplifiée à construire."],
["Facteur de charge", "Production réelle divisée par la production maximale possible sur une période."],
["FID", "Décision finale d'investissement : l'engagement ferme de construire."],
["Fissile", "Se dit d'un noyau qu'un neutron, même lent, peut casser : uranium 235, plutonium 239."],
["Générateur de vapeur (GV)", "Échangeur où l'eau du primaire fait bouillir celle du secondaire."],
["Grand carénage", "Programme d'EDF pour rénover le parc et prolonger sa durée de fonctionnement."],
["HALEU", "Uranium enrichi entre 5 et 20 %, demandé par de nombreux réacteurs avancés."],
["INB", "Installation nucléaire de base : catégorie juridique des grandes installations nucléaires civiles."],
["INES", "Échelle internationale de gravité des événements nucléaires, de 0 à 7."],
["Îlot nucléaire / conventionnel", "Les deux moitiés d'une centrale : d'un côté le réacteur, de l'autre la turbine et l'alternateur."],
["ITER", "Réacteur expérimental de fusion en construction à Cadarache, avec 33 pays."],
["Modérateur", "Matière qui ralentit les neutrons : eau, eau lourde ou graphite."],
["MOX", "Combustible mêlant oxydes d'uranium et de plutonium, issu du recyclage."],
["MWe / MWth", "Mégawatt électrique, mégawatt thermique. L'électrique vaut environ un tiers du thermique."],
["Plasma", "Gaz si chaud que les électrons sont séparés des noyaux. État nécessaire à la fusion."],
["PPE", "Programmation pluriannuelle de l'énergie : la feuille de route de l'État."],
["Premier béton", "Coulage de la base du bâtiment réacteur. Début officiel d'une construction."],
["Produits de fission", "Fragments issus des noyaux cassés, très radioactifs."],
["Puissance résiduelle", "Chaleur encore produite par le combustible après l'arrêt du réacteur."],
["PWR / REP", "Réacteur à eau pressurisée. Le modèle le plus répandu au monde."],
["Radier", "Dalle de béton très épaisse sur laquelle repose le bâtiment réacteur."],
["Réexamen périodique", "Bilan de sûreté complet d'une installation, tous les dix ans."],
["RNR (fast reactor)", "Réacteur à neutrons rapides. Peut valoriser l'uranium 238 et le plutonium."],
["Sievert (Sv)", "Mesure l'effet des rayonnements sur le corps. On utilise surtout le millisievert."],
["SMR", "Petit réacteur modulaire, en général jusqu'à 300 MW, fabriqué en série."],
["Tokamak", "Machine de fusion en forme d'anneau, où des aimants retiennent le plasma."],
["Tritium", "Hydrogène radioactif, d'une période de 12 ans. Combustible de la fusion, et rejet réglementé des centrales."],
["UF₆", "Hexafluorure d'uranium, forme gazeuse utilisée pour l'enrichissement."],
["VD4", "Quatrième visite décennale : le grand contrôle des 40 ans."],
["Vitrification", "Incorporation des déchets de haute activité dans du verre pour les immobiliser."],
["VVER", "Famille russe de réacteurs à eau pressurisée."],
["Yellowcake", "Poudre jaune d'uranium concentré, produite près de la mine."],
];
