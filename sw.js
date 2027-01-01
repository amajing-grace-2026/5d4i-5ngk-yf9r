// Dibuat otomatis oleh tools/buat-sw.mjs
const CACHE = 'sentracom-v3a5ae9c7dea4', BERKAS = ["./","assets/index-Bw_R_FLP.js","assets/index-CJFc5Sgt.css","brand/asus-hitam.svg","brand/asus-no1.jpg","brand/asus-putih.svg","brand/rog-putih.svg","brand/rog-vertikal.jpg","ikon-192.png","ikon-512.png","ikon-apple-180.png","ikon-penuh-512.png","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BERKAS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Cache Storage dipakai bersama aplikasi lain di alamat yang sama: hapus hanya milik game ini
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => /^sentracom-v[0-9a-f]+$/.test(k) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return; // papan skor selalu langsung ke internet
  const simpanan = (k) => caches.match(k, { cacheName: CACHE, ignoreSearch: true });
  if (q.mode === 'navigate') {
    if (!/^(index\.html)?$/.test(u.href.slice(self.registration.scope.length).split(/[?#]/)[0])) return; // halaman lain, misalnya versi uji di subfolder
    // halaman terbaru didahulukan; kalau internet mati atau lebih dari 4 detik, pakai yang tersimpan
    const ada = simpanan(new URL('./', self.registration.scope).href), jaringan = fetch(q);
    e.respondWith(Promise.race([jaringan.catch(() => null), new Promise((r) => setTimeout(r, 4000, null))]).then((r) => (r && r.ok ? r : ada.then((c) => c || jaringan))));
    return;
  }
  e.respondWith(simpanan(q).then((c) => c || fetch(q)));
});
