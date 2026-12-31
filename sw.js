// Réseau d'abord (pour toujours avoir les dernières news), copie locale si hors connexion.
const CACHE = "newsnucleaire-v1";
const FICHIERS = ["./", "index.html", "style.css", "cours.js", "app.js", "manifest.webmanifest", "data/news.json", "icons/icone-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  // Le domaine github.io est partagé par tous les projets du compte : on ne touche qu'à nos caches.
  e.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((c) => c.startsWith("newsnucleaire-") && c !== CACHE).map((c) => caches.delete(c))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const reponse = await fetch(e.request);
      if (reponse.ok) e.waitUntil(cache.put(e.request, reponse.clone()));
      return reponse;
    } catch (erreur) {
      const copie = await cache.match(e.request, { ignoreSearch: true });
      if (copie) return copie;
      throw erreur;
    }
  })());
});
