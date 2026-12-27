// Only install after an explicit opt-in. Never cache remote URLs or arbitrary requests.
const slot='wanxiang-anatomy-courses-v1';
const root=new URL(self.registration.scope);
const home=new URL('index.html',root);
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 const path=u.pathname.slice(root.pathname.length);
 if(!path||path==='index.html'){
   event.respondWith(fetch(req).catch(async()=>await (await caches.open(slot)).match(home.href)||Response.error()));
 }else if(/^(lessons|practice)\/[A-Za-z0-9-]+\.html$/.test(path)&&/^\?v=[a-f0-9]{12}$/.test(u.search)){
   event.respondWith((async()=>await (await caches.open(slot)).match(req)||fetch(req))())
 }
});
