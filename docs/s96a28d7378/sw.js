const C='ms-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('ms-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.open(C).then(c=>new Promise(res=>{let done=false;const fb=()=>c.match(e.request).then(r=>{if(r&&!done){done=true;res(r)}});
const t=setTimeout(fb,4000);
fetch(e.request,{cache:'no-cache'}).then(n=>{clearTimeout(t);if(n.ok)c.put(e.request,n.clone());if(!done){done=true;res(n)}}).catch(()=>{clearTimeout(t);fb().then(()=>{if(!done)res(fetch(e.request))})})})))});