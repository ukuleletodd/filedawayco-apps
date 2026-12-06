/* FiledAwayCo Digital Life & Account Inventory offline cache (app167, 2026-12-06).
   Page: network first, cache fallback. Static assets: cache first. Same-origin only. Nothing leaves this device. */
var C = 'faa167-digital-life-account-inventory-v1',
    F = [
      './',
      'index.html',
      'manifest.webmanifest',
      'icon-192.png',
      'icon-512.png',
      'icon-maskable-192.png',
      'icon-maskable-512.png',
      'apple-touch-icon.png',
      'favicon-32.png'
    ];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) {
      return (k.indexOf('faa123-digital-life-account-inventory-') === 0 || k.indexOf('faa167-digital-life-account-inventory-') === 0) && k !== C;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (res) {
      var cp = res.clone();
      caches.open(C).then(function (c) { c.put('index.html', cp); });
      return res;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }
  e.respondWith(caches.match(r).then(function (m) { return m || fetch(r); }));
});
