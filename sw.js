const CACHE='mqms-launcher-v1';
const SHELL=['./','./launcher.html','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/school-logo.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('mqms-launcher-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
// Cache only launcher assets. Never cache Apps Script pages, logins, marks, or student data.
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.origin!==self.location.origin||event.request.method!=='GET')return;if(SHELL.includes(url.pathname)||SHELL.includes(url.pathname.replace(/^.*\//,'./')))event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)));});
