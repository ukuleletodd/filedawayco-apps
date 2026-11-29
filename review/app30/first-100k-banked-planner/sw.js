/* FiledAwayCo first-100k-banked-planner offline cache (v-app30) (2026-11-29: deadline planner, check-ins, 50 goals). Page: network first, cache fallback. Files: cache first. Nothing is sent anywhere. */
var C='faa25-first-100k-banked-planner-v30a', F=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-32.png", "photo.webp", "fonts/Fraunces.woff2", "fonts/Manrope.woff2"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('faa25-first-100k-banked-planner-')===0&&x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put('index.html',cp);});return res;}).catch(function(){return caches.match('index.html');}));return;}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r);}));});
