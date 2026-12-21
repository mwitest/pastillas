const CACHE_NAME = 'pastillas-v3';
const ARCHIVOS = ['./', './index.html', './manifest.json', './icono.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((respuesta) => respuesta || fetch(e.request))
  );
});
