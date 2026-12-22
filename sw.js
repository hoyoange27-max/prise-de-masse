// Service worker : garde les fichiers en cache pour que l'appli marche hors ligne
const NOM = "masse-v26"; // à changer à chaque mise à jour de l'appli
const FICHIERS = ["./", "index.html", "style.css", "app.js", "zxing.min.js", ...Array.from({ length: 30 }, (_, i) => "homme/" + String(i).padStart(2, "0") + ".webp"), "manifest.json", "icon-192.png", "icon-512.png"];

// Installation : on télécharge les fichiers neufs (cache: "reload" = pas de vieille copie)
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(NOM)
      .then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

// Activation : on supprime les anciens caches pour ne plus servir l'ancienne version
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms.filter(n => n !== NOM).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// On répond avec le cache, sinon on va chercher sur internet
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
