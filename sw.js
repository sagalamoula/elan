const CACHE="elan-v6";
const SHELL=["./","./index.html","./manifest.webmanifest","./icons/icon-192-vert.png","./icons/icon-512-vert.png","./icons/apple-touch-icon-vert.png","./vendor/zxing-0.21.3.min.js","./ciqual.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:"no-store"}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 /* page : toujours la version la plus récente du réseau, sinon la copie hors connexion */
 if(r.mode==="navigate"||(u.origin===location.origin&&(u.pathname.endsWith("/")||u.pathname.endsWith(".html")))){
  e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put("./index.html",c))}return res}).catch(()=>caches.match("./index.html").then(m=>m||caches.match("./"))));return}
 if(u.origin===location.origin||u.host.endsWith("fonts.googleapis.com")||u.host.endsWith("fonts.gstatic.com")){
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))}});
