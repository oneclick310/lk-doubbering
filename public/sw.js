// LK Doubbering — Online service worker (v0.0.11): no offline caching; clears old offline caches.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lk-doubbering-')).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
