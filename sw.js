self.addEventListener('install',e=>e.waitUntil(caches.open('r1').then(c=>c.addAll(['./','icon.png']))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open('r1').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
