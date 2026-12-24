// Réseau d'abord pour récupérer les mises à jour, cache en secours hors ligne.
const CACHE = 'bingo-noel-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const FONTS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Lilita+One&display=swap';

// Les polices sont chargées avant que ce script contrôle la page : on les garde dès l'installation.
async function cacheFonts(c) {
  const css = await fetch(FONTS);
  await c.put(FONTS, css.clone());
  await c.addAll([...(await css.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]));
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    await cacheFonts(c).catch(() => {});
  }));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') {
      const copy = r.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
    }
    return r;
  }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
