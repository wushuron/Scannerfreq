const CACHE='sf-v1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>{
    return r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res;});
  })));
});