const C="notes-bank-v2",F=["./","index.html","learn.html","quiz.html","game.html","notes.js","mcq1.js","mcq2.js","mcq3.js","manifest.webmanifest","icon-192.png","icon-512.png",
"https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css","https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first so updates show; cache as fallback for offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
