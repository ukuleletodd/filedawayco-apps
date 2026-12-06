/* FiledAwayCo freelancer-money-system offline cache (v163a) (2026-12-06). Page: network first, cache fallback. Vendor OCR/PDF: lazy cache-on-first-use. Share target: local Cache Storage handoff. Nothing is sent anywhere. */
var C = 'faa25-freelancer-money-system-v163a';
var V = 'fa-vendor-v1';
var SHARE_CACHE = 'fa-share-handoff-v1';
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

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(C).then(function(c) { return c.addAll(F); }).then(function() { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) {
          return k.indexOf('faa25-freelancer-money-system-') === 0 && k !== C && k !== V && k !== SHARE_CACHE;
        }).map(function(k) { return caches.delete(k); })
      );
    }).then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e) {
  var r = e.request;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;

  // M8 Web Share Target POST handoff (stays 100% on device inside Cache Storage)
  if (r.method === 'POST' && u.pathname.endsWith('/share-target')) {
    e.respondWith((async function() {
      try {
        var fd = await r.formData();
        var cache = await caches.open(SHARE_CACHE);
        var meta = {
          title: String(fd.get('title') || ''),
          text: String(fd.get('text') || ''),
          url: String(fd.get('url') || ''),
          fileName: '',
          fileType: '',
          at: Date.now()
        };
        var f = fd.get('file');
        if (f && typeof f.arrayBuffer === 'function' && f.size > 0) {
          meta.fileName = f.name || 'shared-file';
          meta.fileType = f.type || 'application/octet-stream';
          await cache.put('./__shared_file__', new Response(await f.arrayBuffer(), {
            headers: { 'Content-Type': meta.fileType }
          }));
        }
        await cache.put('./__shared_meta__', new Response(JSON.stringify(meta), {
          headers: { 'Content-Type': 'application/json' }
        }));
      } catch (err) {}
      return Response.redirect('./#import-shared', 303);
    })());
    return;
  }

  if (r.method !== 'GET') return;

  // Lazy cache-on-first-use for local vendor/ libraries (PDF.js + Tesseract.js); never precached at install
  if (u.pathname.indexOf('/vendor/') >= 0) {
    e.respondWith(
      caches.open(V).then(function(vc) {
        return vc.match(r).then(function(hit) {
          if (hit) return hit;
          return fetch(r).then(function(res) {
            if (res && res.ok) vc.put(r, res.clone());
            return res;
          });
        });
      })
    );
    return;
  }

  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r).then(function(res) {
        var cp = res.clone();
        caches.open(C).then(function(c) { c.put('index.html', cp); });
        return res;
      }).catch(function() { return caches.match('index.html'); })
    );
    return;
  }

  e.respondWith(
    caches.match(r).then(function(m) { return m || fetch(r); })
  );
});
