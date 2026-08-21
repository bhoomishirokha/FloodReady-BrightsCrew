// service-worker.js - caches app files so it works fully offline

const CACHE_NAME = 'floodready-cache-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './risk.html',
  './map.html',
  './help.html',
  './ngo.html',
  './emergency.html',
  './css/style.css',
  './js/app.js',
  './data.json'
];

// Install: cache everything
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch: try cache first, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => cached);
    })
  );
});
