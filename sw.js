const CACHE_NAME = 'camara-pwa-v1';
const urlsToCache = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './images/icons/192.png',
  './images/icons/512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('📦 Archivos en caché');
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.map(key => key !== CACHE_NAME && caches.delete(key)));
    })
  );
});
