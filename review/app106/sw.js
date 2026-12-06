/* FiledAwayCo showcase (app106): network-first, keeps the index page and its preview shots for offline. */
var C = 'fac-showcase-v106a';
self.addEventListener('install', function(e){ self.skipWaiting(); e.waitUntil(caches.open(C).then(function(c){ return c.addAll(['./', 'index.html']).catch(function(){}); })); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return /^fac-showcase-/.test(k) && k !== C; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch', function(e){ var u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var rel = u.pathname.slice(new URL(self.registration.scope).pathname.length);
  if (rel !== '' && rel !== 'index.html' && !/^_shots\//.test(rel)) return;
  e.respondWith(fetch(e.request).then(function(r){ var cp = r.clone(); caches.open(C).then(function(c){ c.put(e.request, cp); }); return r; }).catch(function(){ return caches.match(e.request).then(function(m){ return m || caches.match('index.html'); }); })); });
