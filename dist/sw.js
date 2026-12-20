const revision="65a25934327a8fcf9a4fc90f14682bc0386649d47c457c764dda88dfebaca6b4", files=["index.html","style.css","app.js","core.mjs","roadmap.json","app.webmanifest","180.png","192.png","512.png"];
const prefix='rynex:'+self.registration.scope+'|',cache=prefix+revision
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))))
self.onmessage=e=>{if(e.data==='activate')self.skipWaiting()}
self.onfetch=e=>{
 if(e.request.method==='GET')e.respondWith(caches.open(cache).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request)).then(r=>r||fetch(e.request)))
}
