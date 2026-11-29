/* Offline cache. build.ps1 stamps the version; use a new -Version for every upload so phones fetch the update.
   GitHub Pages sites of one account share an origin, so only caches with this app's prefix are ever deleted. */
var VERSION = 'anushthan-setu-v11';
var CORE = ['./', 'index.html', 'style.css', 'core.js', 'text.js', 'data.js', 'pages.js', 'app.js','manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('anushthan-setu-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(r, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(r).catch(function () { return r.mode === 'navigate' ? c.match('index.html') : Response.error(); });
    });
  }));
});
