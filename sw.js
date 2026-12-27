var CACHE='reconoce-colores-v1';
var ARCHIVOS=['./','index.html','manifest.json','colores-192.png','colores-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARCHIVOS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(claves){return Promise.all(claves.map(function(clave){return clave===CACHE?null:caches.delete(clave)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(function(respuesta){var copia=respuesta.clone();caches.open(CACHE).then(function(c){c.put(e.request,copia)});return respuesta}).catch(function(){return caches.match(e.request)}))});
