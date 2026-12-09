/* Petal service worker: keeps Petal working with no internet. Nothing is sent anywhere. */
var SHELL='petal-shell-stage3-2026-12-09';
var OCR='petal-ocr-v1';
var FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(SHELL).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf('petal-')===0&&k!==SHELL&&k!==OCR}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var req=e.request;if(req.method!=='GET')return;
  var url=new URL(req.url);if(url.origin!==self.location.origin)return;
  if(url.pathname.indexOf('/ocr/')>=0){
    e.respondWith(caches.open(OCR).then(function(c){return c.match(req).then(function(hit){return hit||fetch(req).then(function(res){if(res&&res.ok)c.put(req,res.clone());return res})})}));return;
  }
  if(req.mode==='navigate'){
    e.respondWith(caches.open(SHELL).then(function(c){return c.match('./index.html').then(function(hit){var net=fetch(req).then(function(res){if(res&&res.ok)c.put('./index.html',res.clone());return res}).catch(function(){return hit});return hit||net})}));return;
  }
  e.respondWith(caches.open(SHELL).then(function(c){return c.match(req).then(function(hit){var net=fetch(req).then(function(res){if(res&&res.ok)c.put(req,res.clone());return res}).catch(function(){return hit});return hit||net})}));
});
