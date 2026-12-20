const C = 'kohli-v4', F = ['./', 'index.html', 'icon.svg', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F))));
// data.js: network first so a new match shows up at once; cache when offline.
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request))));
