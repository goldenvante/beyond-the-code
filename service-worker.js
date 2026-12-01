const CACHE_NAME = 'beyond-the-code-v1';
const ASSETS = [
  './',
  './index.html',
  './about.html',
  './404.html',
  './styles/main.css',
  './scripts/main.js',
  './assets/icons/favicon.svg',
  './assets/icons/github (1).png',
  './assets/icons/linkedin.png',
  './assets/icons/email.png',
  './assets/images/about-silhouette.png',
  './assets/images/battleship.png',
  './assets/images/weather-app.png',
  './assets/images/to-do-list.png',
  './assets/images/menu-restaurant.png',
  './assets/images/sign-page.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
