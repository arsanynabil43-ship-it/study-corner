var C="sc-v1",A=["./","index.html","shim.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||r.url.indexOf("api.anthropic.com")>-1)return;
e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(n){if(n&&(n.ok||n.type==="opaque")){var c=n.clone();caches.open(C).then(function(x){x.put(r,c)})}return n}).catch(function(){return caches.match("index.html")})}))});
