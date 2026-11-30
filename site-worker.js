const CACHE = 'daily-english-site-v1';
const files = [
  './','./index.html','./browser-profile.js','./browser-voice.js','./browser-kokoro.js',
  './web/src/app.js','./web/src/lessons.js','./web/src/reading-200.js',
  './web/src/phonics.js','./web/src/morphology.js','./web/src/styles.css',
  './web/src/reading.css','./web/shared/vocabulary.js'
];
const urls = new Set(files.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!urls.has(event.request.url))return;
  event.respondWith(fetch(event.request).catch(async()=>{
    const cache=await caches.open(CACHE);
    return await cache.match(event.request)||Response.error();
  }));
});
