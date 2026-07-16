/* ============================================================
   sw.js — Service Worker（离线缓存）
   ============================================================ */
var CACHE_NAME = 'tea-translator-v1';

var ASSETS = [
  '/tea-demo/',
  '/tea-demo/index.html',
  '/tea-demo/css/variables.css',
  '/tea-demo/css/reset.css',
  '/tea-demo/css/components.css',
  '/tea-demo/css/decorations.css',
  '/tea-demo/css/pages.css',
  '/tea-demo/js/router.js',
  '/tea-demo/js/store.js',
  '/tea-demo/js/i18n.js',
  '/tea-demo/js/utils.js',
  '/tea-demo/js/app.js',
  '/tea-demo/js/pages/home.js',
  '/tea-demo/js/pages/identify.js',
  '/tea-demo/js/pages/result.js',
  '/tea-demo/js/pages/flavor.js',
  '/tea-demo/js/pages/tasting-card.js',
  '/tea-demo/js/pages/knowledge.js',
  '/tea-demo/js/pages/studio.js',
  '/tea-demo/js/pages/settings.js',
  '/tea-demo/js/data/teas.json',
  '/tea-demo/manifest.json'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});

// 更新缓存
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(key) { return key !== CACHE_NAME; })
            .map(function(key) { return caches.delete(key); })
      );
    })
  );
});
