const CACHE_NAME='mellow-calendar-shell-v1';
self.addEventListener('install',event=>{self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{ /* Network-first: keep event data and app updates current. */ });
