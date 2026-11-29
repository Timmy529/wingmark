const C='wingmark-v4',R='wingmark-ref';
const CORE=['./','index.html','manifest.webmanifest','leaflet.js','leaflet.css','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==R).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const REF=/(inaturalist-open-data\.s3\.amazonaws\.com|static\.inaturalist\.org|tile\.openstreetmap\.org|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin){e.respondWith(caches.match(q).then(hit=>{const net=fetch(q).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>hit);return hit||net}));return}
 if(REF.test(u.hostname)){e.respondWith(caches.open(R).then(c=>c.match(q).then(hit=>hit||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r}))));return}
});
