// Service worker : met l'application en cache pour qu'elle marche hors ligne.
// Changer VERSION à chaque mise à jour du contenu pour forcer le rafraîchissement.
const VERSION = 'masri-v4';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'data-ex1.js', 'data-ex2.js', 'data-ex1-ma.js', 'data-ex2-ma.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Réseau d'abord (pour avoir les mises à jour), cache si pas de réseau
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    (new URL(e.request.url).origin === location.origin ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
