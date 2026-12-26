const N='gagyebu-1.4.0',F=['./','index.html','manifest.json','icon-192.png','PretendardVariable.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gagyebu-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put('./',c)))}return r}).catch(()=>caches.open(N).then(c=>c.match('./'))));
 else e.respondWith(caches.open(N).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
