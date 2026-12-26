// Raudhatul Ummah: simpanan luar talian. Tukar VERSI setiap kali index.html dikemas kini.
const VERSI = 'ru-9a505432f8';
const ASAS = ['./', 'index.html', 'manifest.webmanifest', 'ikon-192.png?v=2', 'ikon-512.png?v=2'];
const AWAL = ['https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js', 'https://fonts.googleapis.com/css2?family=Amiri&family=Baloo+2:wght@700&family=Baloo+Thambi+2:wght@700&family=Marcellus&family=Nunito+Sans:wght@400;700;800&display=swap']; // disimpan awal supaya grafik 3D dan fon ada tanpa internet
const LUAR = ['https://cdn.jsdelivr.net/npm/three@0.149.0/', 'https://fonts.googleapis.com/', 'https://fonts.gstatic.com/'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASAS).then(() => Promise.allSettled(AWAL.map(u => c.add(u))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ru-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (e.request.method !== 'GET') return; // data akaun (POST) tidak pernah disimpan
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put('index.html', s))); } return r; }).catch(() => caches.match('index.html')));
  if (!u.startsWith(self.registration.scope) && !LUAR.some(x => u.startsWith(x))) return;
  e.respondWith(caches.match(e.request).then(s => s || fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put(e.request, k))); } return r; })));
});
