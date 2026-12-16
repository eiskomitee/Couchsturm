// Minimaler Service Worker (für 'App installieren'). Lädt immer frisch aus dem Netz.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
