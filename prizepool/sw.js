const CACHE='prizepool-mobile-1';
const base=self.registration.scope;
const files=['./','./prize.svg','./manifest.webmanifest','../icon-192.png','../icon-512.png'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);url.search='';
 if(!files.includes(url.href)&&url.href!==base+'index.html')return;
 const key=e.request.mode==='navigate'?base:url.href;
 e.respondWith(caches.open(CACHE).then(async c=>{
 if(e.request.mode==='navigate'){
 try{const res=await fetch(e.request);if(res.ok){await c.put(base,res.clone());return res}}catch{}
 }
 return (await c.match(key))||fetch(e.request);
 }));
});