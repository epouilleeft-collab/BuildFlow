/* ══════════════════════════════════════
   BUILDFLOW — Service Worker v2
   Cache désactivé pour développement
══════════════════════════════════════ */

/* Installation : ne rien mettre en cache */
self.addEventListener('install', function(event) {
  console.log('[SW] Installation BuildFlow v2');
  self.skipWaiting();
});

/* Activation : supprimer tous les anciens caches */
self.addEventListener('activate', function(event) {
  console.log('[SW] Activation - suppression des caches');
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(name) {
          console.log('[SW] Suppression cache:', name);
          return caches.delete(name);
        })
      );
    })
  );
  self.clients.claim();
});

/* Fetch : toujours aller sur le réseau */
self.addEventListener('fetch', function(event) {
  event.respondWith(fetch(event.request));
});
