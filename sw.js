/* Fichiers de base copiés à l'installation, schémas copiés par web.js. Réponse depuis la copie d'abord. */
var CORE='esa2a-base-244ec97e7a',IMG='esa2a-img-b2efa317c2',FILES=["./", "app.css", "app.js", "web.js", "gen.js", "fichiers.js", "manifest.webmanifest", "M201.js", "M202.js", "M209.js", "M210.js", "icone-180.png", "icone-192.png", "icone-512.png", "icone-masque-512.png"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CORE).then(function(c){return c.addAll(FILES.map(function(u){return new Request(u,{cache:'reload'});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('esa2a-')===0&&n!==CORE&&n!==IMG;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 e.respondWith(caches.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}).then(function(h){return h||fetch(r);}));});
