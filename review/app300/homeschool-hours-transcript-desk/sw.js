/* FiledAwayCo Homeschool Hours and Transcript Desk offline cache (app192, 2026-12-07). Page: network first, cache fallback. Assets: cache first. Nothing leaves your device. */
var C = 'faa192-homeschool-hours-transcript-desk-v192a';
var F = [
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
  e.waitUntil(
    caches.open(C).then(function (c) { return c.addAll(F); }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(
        ks.filter(function (x) { return /^faa\d+-homeschool-hours-transcript-desk-/.test(x) && x !== C; })
          .map(function (x) { return caches.delete(x); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r).then(function (res) {
        var cp = res.clone();
        caches.open(C).then(function (c) { c.put('index.html', cp); });
        return res;
      }).catch(function () { return caches.match('index.html'); })
    );
    return;
  }
  e.respondWith(caches.match(r).then(function (m) { return m || fetch(r); }));
});
