const CACHE_NAME = 'rome-v1';
const BASE = '/Ryan-and-Liz-to-Italy/';

const ASSETS = [
  BASE,
  BASE + 'index.html',
  BASE + 'manifest.json',
  BASE + 'icon-192.svg',
  BASE + 'icon-512.svg',
  BASE + 'calling-of-matthew.jpg',
  BASE + 'martyrdom-matthew.jpg',
  BASE + 'martyrdom-matthew-detail.jpg',
  BASE + 'saint-matthew-angel.jpg',
  BASE + 'crucifixion-peter.jpg',
  BASE + 'conversion-saul.jpg',
  BASE + 'madonna-loreto.jpg',
  BASE + 'death-virgin.jpg',
  BASE + 'apollo-daphne.jpg',
  BASE + 'rape-proserpina.jpg',
  BASE + 'rape-proserpina-detail.jpg',
  BASE + 'david-bernini.jpg',
  BASE + 'ecstasy-teresa.jpg',
  BASE + 'ecstasy-teresa-full view.jpg',
  BASE + 'four-rivers.jpg',
  BASE + 'ponte-santangelo.jpg',
  BASE + 'ponte-santangelo-detail.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => cached || fetch(event.request))
  );
});
