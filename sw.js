const prefix='dasi:'+self.registration.scope+':',cache=prefix+'92c870b96565',urls=['./msal.js','./','./index.html','./manifest.webmanifest','./180.png','./192.png','./512.png'];
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))};
