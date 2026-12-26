// LK Doubbering — Full Offline-Capable PWA Service Worker (v0.0.10)
// Precaches core studio shell so Website & PWA launch and run 100% Offline (No Internet)!
const CACHE_NAME = 'lk-doubbering-offline-v0.0.10';
const CORE_SHELL = [
  './',
  './index.html',
  './styles.css',
  './lk-studio.js',
  './manifest.json',
  './apk-version.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CORE_SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('lk-doubbering-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never intercept local API endpoints
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) {
    return;
  }

  // Same-origin studio assets: Network-First with automatic Cache update & Offline fallback
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const exact = await cache.match(req);
          if (exact) return exact;
          const noQuery = await cache.match(req, { ignoreSearch: true });
          if (noQuery) return noQuery;
          if (req.mode === 'navigate') {
            const fallbackHtml = await cache.match('./index.html');
            if (fallbackHtml) return fallbackHtml;
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
    );
    return;
  }

  // Cache-First with background refresh for external static CDNs (Fonts, Transformers.js, Whisper ONNX models)
  const isCacheableCdn =
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdn.jsdelivr.net') ||
    url.hostname.includes('huggingface.co');

  if (isCacheableCdn) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res && (res.ok || res.type === 'opaque')) {
            cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        } catch {
          return cached || new Response('', { status: 503 });
        }
      })
    );
  }
});
