const cacheName='sameway-offline-v1:'+self.registration.scope;
const fallback=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.add(fallback)).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Keep accounts, ride details, documents and payment records out of the offline cache.
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||r.mode!=='navigate'||!r.url.startsWith(self.registration.scope))return;
  event.respondWith(fetch(r).catch(async()=> (await caches.open(cacheName)).match(fallback)));
});
