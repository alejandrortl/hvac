// Service worker: la app funciona sin cobertura.
// Primero intenta la red (para tener siempre la última versión) y, si no hay, usa la copia guardada.
const V='instalador-v18';
const CORE=['./','index.html','manifest.webmanifest','icon.svg','protocolos.js','consulta.js','pasos-info.js','calc2.js','img/caldera-partes.jpg','img/caldera/p05.jpg','img/caldera/p09.jpg','img/caldera/p10.jpg','img/caldera/p30.jpg','img/caldera/p31.jpg','img/simb/s01.jpg','img/simb/s02.jpg','img/simb/s03.jpg','img/simb/s04.jpg','img/simb/s05.jpg','img/simb/s06.jpg','img/simb/s07.jpg','img/simb/s08.jpg','img/simb/s09.jpg','img/simb/s10.jpg','img/simb/s11.jpg','img/simb/s12.jpg','img/simb/s13.jpg','img/simb/s14.jpg','img/simb/s15.jpg','img/simb/s16.jpg','img/simb/s17.jpg','img/simb/s18.jpg','img/simb/s19.jpg','img/simb/s20.jpg','img/simb/s21.jpg','img/simb/s22.jpg','img/simb/s23.jpg','img/simb/s24.jpg','img/simb/s25.jpg','img/simb/s26.jpg','img/simb/s27.jpg','img/simb/s28.jpg','img/simb/s29.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin){ e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(req,cp));return r;}).catch(()=>h))); return; }
  e.respondWith(fetch(req).then(r=>{ if(r&&r.status===200){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp));} return r; }).catch(()=>caches.match(req,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
