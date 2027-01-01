const C='tracma-af50955bee',F=['./','style.css','app.js','ton.js','ctkm.js','calc.js','giam.js','hinh.js','manifest.webmanifest','lx-latin.woff2','lx-vietnamese.woff2','ns-latin.woff2','ns-vietnamese.woff2','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tracma-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Có mạng thì lấy bản mới nhất, mất mạng thì dùng bản đã lưu. Bộ đọc mã và phông chữ lấy từ bản lưu trước
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(/zxing\.(js|wasm)$/.test(u.pathname)){e.respondWith(caches.open('zx-3.1.9').then(c=>c.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok)c.put(r,y.clone());return y}))));return}
 const luu=()=>caches.open(C).then(c=>r.mode==='navigate'?c.match('./'):c.match(r));
 if(/\.(woff2|png)$/.test(u.pathname)){e.respondWith(luu().then(x=>x||fetch(r)));return}
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>x.ok?x:luu().then(y=>y||x)).catch(luu))});
