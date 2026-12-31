const CACHE='jogos-caseiros-v11';
const FILES=['./','./index.html','./style.css','./app.js','./library.js','./games.js','./pix.js','./manifest.json','./assets/icon.svg','./assets/img/logo.png',...Array.from({length:17},(_,i)=>i).filter(i=>i!==5).map(i=>`./assets/covers/${i}.svg`)];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jogos-caseiros-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)))}return response}).catch(()=>caches.match(event.request).then(cached=>cached||Response.error())))});








