// Raudhatul Ummah: simpanan luar talian. Tukar VERSI setiap kali index.html dikemas kini.
const VERSI = 'ru-57ae660bdf';
const ASAS = ['./', 'index.html', 'manifest.webmanifest', 'ikon-192.png?v=2'];
const LUAR = ['https://cdn.jsdelivr.net/npm/three@0.149.0/', 'https://fonts.googleapis.com/', 'https://fonts.gstatic.com/'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASAS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ru-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (e.request.method !== 'GET') return; // data akaun (POST) tidak pernah disimpan
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put('index.html', s))); } return r; }).catch(() => caches.match('index.html')));
  if (!u.startsWith(self.registration.scope) && !LUAR.some(x => u.startsWith(x))) return;
  e.respondWith(caches.match(e.request).then(s => s || fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put(e.request, k))); } return r; })));
});
