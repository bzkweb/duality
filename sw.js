/* offline: stránka sa berie zo siete, bez nej z pamäte; ostatné súbory z pamäte */
const V='duality-15',F=["./", "index.html", "manifest.webmanifest", "ikona-180.png", "ikona-192.png", "ikona-512.png", "fonts/figtree-latin-500.woff2", "fonts/figtree-latin-700.woff2", "fonts/figtree-latin-ext-500.woff2", "fonts/figtree-latin-ext-700.woff2", "fonts/gloock.woff2"];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('duality-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('index.html',y))}return x}).catch(()=>caches.match('index.html')));
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
