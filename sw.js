// Service worker : met l'application en cache pour qu'elle marche hors ligne.
// Changer VERSION à chaque mise à jour pour forcer le rafraîchissement.
const VERSION = 'masri-v78';
const AUDIO = 'masri-audio', IMG = 'masri-img';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'sukun.js', 'avatars.js', 'avatars.css', 'fx.js', 'numbers.js', 'data-ex1.js', 'data-ex2.js', 'data-ex1-ma.js', 'data-ex2-ma.js', 'data-vocab.js', 'data-verbes.js', 'data-fr-conj.js', 'data-lore.js', 'data-blagues.js', 'data-blagues-phrases.js', 'data-blagues-mots.js', 'data-chansons.js', 'data-bases.js', 'data-conv.js', 'data-nego.js', 'translate.js', 'data-lexique.js', 'data-lexique-2.js',
  'audio/index.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  // cache: 'reload' : on prend la version du serveur, pas une vieille copie du navigateur
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => caches.open(IMG)).then(c => c.addAll(['img/caire.jpg', 'img/pyramides.jpg', 'img/louxor.jpg', 'img/felouque.jpg']).catch(() => {}))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== AUDIO && k !== IMG).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Fichiers audio : cache d'abord (ils ne changent jamais), puis réseau
  if (url.origin === location.origin && /\/audio\/[0-9a-f]{8}\.mp3$/.test(url.pathname)) {
    e.respondWith(caches.open(AUDIO).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  // Photos de l'accueil : cache d'abord
  if (url.origin === location.origin && /\/img\/[a-z-]+\.jpg$/.test(url.pathname)) {
    e.respondWith(caches.open(IMG).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  // Hors de l'app (serveur de scores…) : directement au réseau, jamais de page à la place
  if (url.origin !== location.origin) return;
  // Le reste : réseau d'abord (toujours la dernière version), cache si pas de réseau ou s'il traîne plus de 3,5 s
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  });
  const fromCache = () => caches.match(e.request).then(r => r || caches.match(e.request, { ignoreSearch: true }))
    .then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Promise.reject(new Error('absent'))));
  const slow = new Promise(res => setTimeout(res, 3500)).then(() => fromCache().catch(() => net));
  e.respondWith(Promise.race([net, slow]).catch(() => fromCache()).catch(() => net));
});
