const CACHE='yi-v1';
const ASSETS=['./','./index.html','./test.html','./result.html','./coeff.html','./soc.html','./ai.html',
'./styles.css','./app.js','./coeff.js','./soc.js','./ai.js','./sfx.js','./pwa.js','./manifest.json',
'./icons/logo-192.png','./icons/logo-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;
  }).catch(()=>caches.match('./index.html'))));
});