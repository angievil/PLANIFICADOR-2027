// Guarda la app en el equipo para que abra sin internet. Los datos de la persona no pasan por aquí.
const V='mi2027-4f5465a5f0',F=["./","manifest.webmanifest","fuentes/figtree.woff2","fuentes/quicksand.woff2","iconos/180.png","iconos/192.png","iconos/512.png","iconos/512-m.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi2027-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// La página: primero internet, para recibir cambios; si no responde en 3 segundos, la copia guardada.
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate')return e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(q,{signal:AbortSignal.timeout(3000)});if(r.ok)return r}catch{}return await c.match('./')||Response.error()})());
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)));
});
