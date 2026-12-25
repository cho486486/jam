let C="jam"
oninstall=e=>skipWaiting()
onactivate=e=>e.waitUntil(clients.claim())
onfetch=e=>{let q=e.request
if(q.method=="GET"&&q.url.startsWith(location.origin))e.respondWith(fetch(q,{cache:"no-cache"}).then(async r=>{if(r.ok)(await caches.open(C)).put(q,r.clone())
return r}).catch(()=>caches.match(q)))}
