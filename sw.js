// نسخه کش را عوض کنید تا پس از به‌روزرسانی فایل‌ها، کش تازه شود
const CACHE_NAME = 'ai-student-archive-v1';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/main.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // استراتژی شبکه-با-بازگشت-به-کش
  event.respondWith((async () => {
    try {
      const fresh = await fetch(event.request);
      const cache = await caches.open(CACHE_NAME);
      cache.put(event.request, fresh.clone());
      return fresh;
    } catch (e) {
      const cached = await caches.match(event.request);
      return cached || caches.match('/index.html');
    }
  })());
});
