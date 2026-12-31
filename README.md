# NewsNucléaire

Application web (installable sur téléphone) qui rassemble l'actualité du nucléaire, en France et dans le monde, avec un espace pour apprendre les bases.

- **News** : articles des 30 derniers jours, filtres France / Monde, repérage des nouveautés depuis la dernière visite.
- **Apprentissage** : 16 fiches courtes avec schémas, et un glossaire.

## Fonctionnement

`scripts/collecte.py` lit des flux RSS (RGN, SFEN, ASNR, Le Monde, World Nuclear News, NucNet, AIEA, ITER, ANS, DOE, Google Actualités) et écrit `data/news.json`. GitHub Actions le lance trois fois par jour et publie le site. Seuls le titre, un court extrait et le lien vers l'article d'origine sont repris.

| Pour modifier | Fichier |
|---|---|
| Les sources et les filtres | `scripts/collecte.py` |
| Les fiches et le glossaire | `cours.js` |
| L'apparence | `style.css` |

Essayer en local : `python -m http.server 8123`, puis ouvrir http://localhost:8123.
