/* Felipe's Game — Service Worker (offline cache) */
const CACHE = 'felipes-game-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/pedro.jpg',
  './assets/tienda.jpg',
  './assets/felipe.png',
  './assets/felipe-walk1.png',
  './assets/felipe-walk2.png',
  './assets/felipe-walk3.png',
  './assets/felipe-walk4.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(hit =>
      hit || fetch(e.request).then(res => {
        // cachear en runtime (p. ej. la fuente de Google)
        if (e.request.method === 'GET' && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit)
    )
  );
});
