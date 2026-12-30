// v5 kill-switch: o jogo nao usa mais service worker (travava no celular).
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(_){}
  try{await self.registration.unregister()}catch(_){}
})())});
