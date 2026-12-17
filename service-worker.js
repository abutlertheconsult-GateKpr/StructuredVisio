/* Drawspace service worker.
   RELEASE STEPS (all manual): when you publish an update, bump "version" in version.json
   AND bump CACHE_VERSION below. The browser only installs a new worker if this file changes. */
const CACHE_PREFIX = 'drawspace-';          // only caches with this prefix are ever touched
const CACHE_VERSION = 'v1';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];

// Install: pre-cache the app shell straight from the network (bypassing the HTTP cache).
// No skipWaiting here: the new worker waits until the user chooses Update Now.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(SHELL.map(async url => {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (!res.ok) throw new Error('Precache failed: ' + url);
        await cache.put(url, res);
      }))
    )
  );
});

// Activate: remove old Drawspace caches only. Never touches IndexedDB/localStorage or other apps' caches.
// No clients.claim(): the page reloads on controllerchange after Update Now.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // version.json must never come from a cache
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(() =>
        new Response(JSON.stringify({ error: 'offline' }),
          { status: 503, headers: { 'Content-Type': 'application/json' } }))
    );
    return;
  }

  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Network-first (revalidated), cache fallback for offline. Avoids serving stale HTML/JS/CSS.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const fresh = await fetch(new Request(event.request.url, { cache: 'no-cache' }));
      if (fresh && fresh.ok) cache.put(event.request, fresh.clone());
      return fresh;
    } catch (err) {
      const hit = await cache.match(event.request, { ignoreSearch: true });
      if (hit) return hit;
      if (event.request.mode === 'navigate') {
        const page = await cache.match('./index.html');
        if (page) return page;
      }
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    }
  })());
});
