const CACHE='acl-prehab-v11-github-1';
const FILES=['./','./index.html','./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('acl-prehab-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!req.url.startsWith(self.registration.scope))return;
 if(url.pathname.endsWith('/version.json')){event.respondWith(fetch(req,{cache:'no-store'}));return;}
 if(req.mode==='navigate'){
  event.respondWith(fetch(req,{cache:'no-store'}).then(async r=>{if(r.ok){const copy=r.clone();await caches.open(CACHE).then(c=>c.put('./index.html',copy)).catch(()=>{});}return r;}).catch(()=>caches.match('./index.html')));return;
 }
 event.respondWith(caches.match(req).then(r=>r||fetch(req)));
});
