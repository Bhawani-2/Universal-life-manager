const CACHE_NAME = 'ulm-offline-v3';
const ASSETS = [
  './',
  './UNIVERSAL_LIFE_MANAGER_FINAL_v3.html',
  './manifest.json',
  './49955.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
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
    caches.match(e.request).then((res) => res || fetch(e.request).catch(() => caches.match('./UNIVERSAL_LIFE_MANAGER_FINAL_v3.html')))
  );
});
