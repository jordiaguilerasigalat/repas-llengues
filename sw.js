const V="llengues-v202612132045";const CORE=["./","./index.html","./data.js","./teoria.js","./fitxes-data.js","./fitxes-cur.js","./fitxes-6e.js","./fitxes-2eso.js","./fitxes-3eso.js","./fitxes-4eso.js","./dictats.js","./premis.js","./calendari.js","./i18n.js","./i18n-eng.js","./fitxes.html","./examen.html","./visites.js","./seguiment.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
// Instal·la amb còpies acabades de baixar (no les de la memòria del navegador).
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Xarxa primer per a les pàgines i el codi (així les novetats arriben de seguida). Si la xarxa no contesta
// en 4 s (cobertura dolenta al mòbil) o no n'hi ha, es fa servir la còpia guardada.
const net=(r,key,nav)=>new Promise((ok,ko)=>{let fet=false;const t=setTimeout(()=>{if(!fet)caches.match(key).then(m=>{if(m&&!fet){fet=true;ok(m)}})},4000);
  fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(key,c))}clearTimeout(t);if(!fet){fet=true;ok(res)}})
  .catch(()=>caches.match(key).then(m=>m||(nav?caches.match("./index.html"):null)).then(m=>{clearTimeout(t);if(fet)return;fet=true;m?ok(m):ko(new Error("sense connexió"))}))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith(".html")||u.pathname.endsWith(".js")){
    // Cada pàgina es guarda amb el seu nom (sense el ?...), així sense connexió s'obri la pàgina correcta.
    const key=new Request(u.origin+(u.pathname.endsWith("/")?u.pathname+"index.html":u.pathname));
    e.respondWith(net(r,key,r.mode==="navigate"));return;}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c));}return res;})));});
