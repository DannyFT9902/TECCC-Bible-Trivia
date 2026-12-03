const CACHE_NAME = 'teccc-bible-trivia-shell-v1';
const APP_ROOT = new URL('./', self.registration.scope).href;
const SHELL_URLS = [
  APP_ROOT,
  new URL('index.html', APP_ROOT).href,
  new URL('bible-trivia-divine-edition.html', APP_ROOT).href,
  new URL('manifest.webmanifest', APP_ROOT).href,
  new URL('bible-trivia-icon.svg', APP_ROOT).href,
  new URL('bible-trivia-icon-192.png', APP_ROOT).href,
  new URL('bible-trivia-icon-512.png', APP_ROOT).href
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match(APP_ROOT)) || (await caches.match(new URL('index.html', APP_ROOT).href))));
    return;
  }

  event.respondWith(fetch(request).then((response) => {
    if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
    return response;
  }).catch(() => caches.match(request)));
});
