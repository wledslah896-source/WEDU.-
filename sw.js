/* WEDU service worker: واجهة تعمل بدون إنترنت؛ بيانات Supabase لا تُخزَّن أبدًا */
const V='wedu-v1',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(h=>h.put('./',c))}return x}).catch(()=>caches.match('./').then(x=>x||caches.match('index.html'))));return}
  if(u.origin===location.origin||CDN.test(r.url)){
    e.respondWith(caches.match(r).then(h=>{
      const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>h);
      return h||n}))}
});
