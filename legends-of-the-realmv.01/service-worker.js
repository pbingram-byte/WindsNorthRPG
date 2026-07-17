const CACHE='legends-realm-release';
const FILES=['./','./index.html','./css/game.css','./js/pixel-art.js','./js/upgrades.js','./js/core.js','./js/advanced-art.js','./js/advanced-systems.js','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
