// Burning Fruits: keeps the whole game on the device so it also opens offline
const CACHE='burning-fruits-8028f1d761-2',FILES=["./", "a0.webp", "a1.webp", "a2.webp", "a3.webp", "a4.webp", "a5.webp", "a6.webp", "a7.webp", "a8.webp", "apple-touch-icon.png", "elsie.woff2", "flame.webp", "glow1.webp", "glow2.webp", "ice.webp", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "logo.webp", "manifest.webmanifest", "outfit-500.woff2", "outfit-700.woff2", "s0.webp", "s1.webp", "s2.webp", "s3.webp", "s4.webp", "s5.webp", "s6.webp", "s7.webp", "s8.webp", "wall.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('burning-fruits-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
