const CACHE = 'olympus-v11';
const ASSETS = ['./', 'index.html', 'style.css', 'data.js', 'gentle.js', 'sfx.js', 'quran.js', 'figures.js', 'poses.js', 'app.js', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png']
  .map(p => new URL(p, self.registration.scope).href);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

// Remove every older cache (including the previous app's).
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Network first, cache as offline fallback.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok && res.type === 'basic') { const c = res.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || (e.request.mode === 'navigate' ? caches.match(ASSETS[0]) : undefined)))
  );
});
