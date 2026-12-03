// Scanner cuisine : service worker minimal (permet d'installer l'app sur l'écran d'accueil).
// Toujours le réseau d'abord, pour recevoir chaque nouvelle version de la page tout de suite;
// la copie gardée ne sert que si le cellulaire n'a pas de réseau. Les appels au script Google
// et les images d'autres sites ne passent jamais par ici.
const CACHE = 'scanner-cuisine';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(rep => {
      if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then(c => c.put(req, copie)); }
      return rep;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || Response.error()))
  );
});
