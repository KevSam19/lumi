const CACHE = 'lumi-v1.2.1';
const ASSETS = [
  "assets/fonts/fredoka-400-latin-ext.woff2",
  "assets/fonts/fredoka-400-latin.woff2",
  "assets/fonts/fredoka-500-latin-ext.woff2",
  "assets/fonts/fredoka-500-latin.woff2",
  "assets/fonts/fredoka-600-latin-ext.woff2",
  "assets/fonts/fredoka-600-latin.woff2",
  "assets/fonts/fredoka-700-latin-ext.woff2",
  "assets/fonts/fredoka-700-latin.woff2",
  "assets/fonts/poppins-300-latin-ext.woff2",
  "assets/fonts/poppins-300-latin.woff2",
  "assets/fonts/poppins-400-latin-ext.woff2",
  "assets/fonts/poppins-400-latin.woff2",
  "assets/fonts/poppins-500-latin-ext.woff2",
  "assets/fonts/poppins-500-latin.woff2",
  "assets/fonts/poppins-600-latin-ext.woff2",
  "assets/fonts/poppins-600-latin.woff2",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon.svg",
  "css/app.css",
  "index.html",
  "js/app.js",
  "js/art.js",
  "js/version.js",
  "js/data/academia.js",
  "js/data/calculadoras.js",
  "js/data/material.js",
  "js/data/medicamentos.js",
  "js/data/nom.js",
  "js/data/procedimientos.js",
  "js/data/referencias.js",
  "js/db.js",
  "js/favs.js",
  "js/icons.js",
  "js/lumi-bus.js",
  "js/lumi.js",
  "js/modules/academia.js",
  "js/modules/calculators.js",
  "js/modules/favorites.js",
  "js/modules/home.js",
  "js/modules/library.js",
  "js/modules/material.js",
  "js/modules/meds.js",
  "js/modules/nom.js",
  "js/modules/patients.js",
  "js/modules/procs.js",
  "js/modules/references.js",
  "js/modules/searchpage.js",
  "js/modules/space.js",
  "js/modules/tools.js",
  "js/nav.js",
  "js/search.js",
  "js/secure.js",
  "js/store.js",
  "js/tutorial.js",
  "js/ui.js",
  "manifest.webmanifest"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('index.html').then(hit => hit || fetch(req).catch(() => caches.match('index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
    })
  );
});
