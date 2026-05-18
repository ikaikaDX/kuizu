const CACHE_NAME = 'quiz-cache-v1';
// キャッシュ（保存）したいファイルをリストアップする
const ASSETS = [
  './',
  './index.html',
  './script.js',
  './manifest.json',
  './icon.png'
];

// インストール時にファイルを保存
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// オフライン時は保存したファイルから読み込む
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
