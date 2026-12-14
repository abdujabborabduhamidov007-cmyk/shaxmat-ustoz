// Shaxmat ustoz — offline kesh
const V = 'shaxmat-v2';
const FILES = [
  './', 'index.html', 'chess.js', 'peerjs.min.js', 'manifest.webmanifest',
  'stockfish-18-lite-single.js', 'stockfish-18-lite-single.wasm',
  'sound/move.mp3', 'sound/capture.mp3', 'sound/notify.mp3',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Avval keshdan (tez + offline), fonda yangilash
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error());
  }));
});
