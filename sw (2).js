const CACHE_NAME = 'ulm-offline-v4';
const ASSETS = [
  './',
  './index.html',
  './UNIVERSAL_LIFE_MANAGER_FINAL_v4.html',
  './manifest.json',
  './49955.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(
      (res) =>
        res ||
        fetch(e.request).catch(() =>
          caches.match('./index.html').then((r) => r || caches.match('./UNIVERSAL_LIFE_MANAGER_FINAL_v4.html'))
        )
    )
  );
});
