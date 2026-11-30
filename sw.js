const CACHE_NAME = 'mr-invoice-pro-v22';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json?v=22',
  '/1795973163853.jpg',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) => {
          const req = url.startsWith('http')
            ? new Request(url, { mode: 'cors' })
            : new Request(url, { cache: 'reload' });
          return cache.add(req);
        })
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (
    url.pathname === '/widget.js' ||
    url.pathname.startsWith('/api/') ||
    url.hostname.includes('workers.dev') ||
    url.hostname.includes('goatcounter.com') ||
    url.hostname.includes('zgo.at') ||
    url.hostname.includes('stripe.com')
  ) {
    
