// Guarda el juego para abrirlo sin internet. La versión nueva llega por detrás.
const C = 'alj-VERSION', F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
self.oninstall = e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting()));
self.onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('alj-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
self.onfetch = e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: C }).then(r => r || fetch(e.request))); };
