// Garde l'appli sur le téléphone pour qu'elle s'ouvre même sans réseau (salle de sport en sous-sol…).
// Réseau d'abord (pour avoir la dernière version), copie gardée sinon. Aucune donnée personnelle ici.
const CACHE = "coaching-v4";
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(
  ["./", "./index.html", "./aliments.js", "./exercices.js", "./manifest.json", "./icone-192.png", "./icone-180.png"]))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    const copie = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copie)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("./index.html"))));
});
