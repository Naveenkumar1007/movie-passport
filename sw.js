const HOSTS=['www.gstatic.com','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com','image.tmdb.org'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||(u.origin!==location.origin&&!HOSTS.includes(u.hostname)))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open('mp2').then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r)));
});
