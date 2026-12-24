// Keeps a copy of the site so repeat visits are instant and work offline.
// Pages: network first, falling back to the copy after 3 seconds of bad signal.
// Everything else: the copy straight away, refreshed in the background.
const CACHE = 'mo-1';
const CORE = ['/', '/js/hero.js', '/js/site.js', '/fonts/dela.woff2', '/fonts/recursive.woff2', '/favicon.svg', '/favicon-light.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const fresh = fetch(request).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(request, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  if (request.mode === 'navigate') {
    const patience = new Promise(done => setTimeout(done, 3000)).then(() => caches.match(request));
    e.respondWith(Promise.race([fresh, patience.then(hit => hit || fresh)])
      .catch(async () => (await caches.match(request)) || (await caches.match('/')) || Response.error()));
  } else {
    e.respondWith(caches.match(request).then(hit => hit || fresh));
  }
});
