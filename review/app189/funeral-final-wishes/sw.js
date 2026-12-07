/* FiledAwayCo funeral-final-wishes offline cache (app189 DPL-70 header tab flush, 2026-12-07). Page: network first, cache fallback. Assets: cache first. Same-origin only. Nothing leaves this device. */
var CACHE = 'faa-funeral-final-wishes-v189a';
var ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'favicon-32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (k) { return k.indexOf('faa-funeral-final-wishes-') === 0 && k !== CACHE; })
            .map(function (k) { return caches.delete(k); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(function (res) {
          var cp = res.clone();
          caches.open(CACHE).then(function (c) { c.put('index.html', cp); });
          return res;
        })
        .catch(function () { return caches.match('index.html'); })
    );
    return;
  }
  e.respondWith(caches.match(req).then(function (m) { return m || fetch(req); }));
});
