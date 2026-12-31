const CACHE='ngael-sport-shell-v1';
const SHELL=['./','./index.html','./manifest.json','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request; const url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  // Cache hanya aset aplikasi. Jangan cache request API, login, transaksi, pembayaran, atau data peserta.
  event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok&&['basic'].includes(res.type)){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res;})));
});
