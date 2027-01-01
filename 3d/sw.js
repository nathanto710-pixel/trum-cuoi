// keeps what was already downloaded so the game opens without a connection; online, the network always wins
const C='mdp1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keep=async(rq,rs)=>{const c=await caches.open(C),u=new URL(rq.url);await c.put(rq,rs);if(u.search)for(const k of await c.keys(rq,{ignoreSearch:true}))if(k.url!==rq.url)await c.delete(k)};
self.addEventListener('fetch',e=>{const rq=e.request,u=new URL(rq.url);
 if(rq.method!=='GET'||u.origin!==location.origin||rq.headers.has('range')||/version\.txt|sw\.js/.test(u.pathname))return;
 e.respondWith((async()=>{const stamped=u.searchParams.has('v');if(stamped){const h=await caches.match(rq);if(h)return h}
  try{const rs=await fetch(rq);if(rs.status===200){const k=rs.clone();e.waitUntil(keep(rq,k).catch(()=>{}))}return rs}catch(x){const h=await caches.match(rq,{ignoreSearch:!stamped});if(h)return h;throw x}})())});
