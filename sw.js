'use strict';
const CACHE='jeoBROdey-4.0-1';
const FILES=['./','./index.html','./style.css?v=4.0','./core.js?v=4.0','./audio.js?v=4.0','./themes.js?v=4.0','./game.js?v=4.0','./settings.js?v=4.0','./team-tools.js?v=4.0','./editor.js?v=4.0','./guide-images.js?v=4.0','./guide.js?v=4.0','./questions.json','./live.css?v=4.0','./live.js?v=4.0'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jeoBROdey-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}return r;}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});
