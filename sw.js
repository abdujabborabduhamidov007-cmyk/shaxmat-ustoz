// Shaxmat ustoz — offline kesh
const V = 'shaxmat-v38';
const FILES = [
  './', 'index.html', 'chess.js', 'supabase.js', 'qrcode.js', 'jsqr.js', 'three3d.js', 'pieces3d.json', 'pieces3d.bin', 'fonts/manrope-latin-wght-normal.woff2', 'fonts/manrope-latin-ext-wght-normal.woff2', 'fonts/cormorant-garamond-latin-700-normal.woff2', 'fonts/cormorant-garamond-latin-ext-700-normal.woff2', 'img/wood-l.jpg', 'img/wood-d.jpg', 'img/wood-f.jpg', 'puzzles.json', 'openings.json', 'attack.json', 'manifest.webmanifest',
  'stockfish-18-lite-single.js', 'stockfish-18-lite-single.wasm',
  'sound/move.mp3', 'sound/capture.mp3', 'sound/notify.mp3', 'sound/v_mauka.mp3', 'sound/v_ol.mp3', 'sound/v_yeding.mp3', 'sound/v_qoyil.mp3', 'sound/v_shoh.mp3', 'sound/e_qochqor.mp3', 'sound/e_golsan.mp3', 'sound/k_piyoda.mp3', 'sound/k_ot.mp3', 'sound/k_fil.mp3', 'sound/k_rux.mp3', 'sound/k_farzin.mp3', 'sound/k_shoh.mp3', 'sound/k_shohber.mp3', 'sound/k_mot.mp3', 'sound/k_taslim.mp3', 'sound/e_piyoda.mp3', 'sound/e_dedim.mp3', 'sound/e_gap2.mp3', 'sound/e_xato.mp3', 'sound/e_gapirma.mp3',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => {
  // brauzer keshini chetlab, har doim eng yangi fayllarni olamiz
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Sahifaning o'zi: internet bo'lsa yangisi, bo'lmasa keshdagisi
  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(V);
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 3000);
        const r = await fetch(e.request, {cache: 'no-cache', signal: ctl.signal});
        clearTimeout(t);
        if (r.ok) { c.put('index.html', r.clone()); return r; }
      } catch (err) {}
      return (await c.match('index.html')) || (await c.match('./')) || Response.error();
    })());
    return;
  }
  // Qolgan fayllar: avval keshdan (tez), fonda yangilash
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || Response.error();
  }));
});
