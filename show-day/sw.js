/* Show Day Farrier — network-first shell so deploys land; cache fallback for offline. */
const VERSION = '10';
const CACHE = 'show-day-farrier-v' + VERSION;
const SHELL = [
  './',
  './index.html',
  './styles.css?v=10',
  './app.js?v=10',
  './manifest.webmanifest?v=10'
];
const ICONS = [
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-48.png'
];

async function precache() {
  const cache = await caches.open(CACHE);
  const paths = SHELL.concat(ICONS);
  await Promise.all(paths.map(async (path) => {
    const req = new Request(new URL(path, self.location.href), { cache: 'reload' });
    const res = await fetch(req);
    if (!res.ok) throw new Error('Failed to cache ' + path);
    await cache.put(req, res);
  }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

function isShellRequest(req, url) {
  if (req.mode === 'navigate') return true;
  const p = url.pathname;
  return p.endsWith('/') ||
    p.endsWith('/index.html') ||
    p.endsWith('/app.js') ||
    p.endsWith('/styles.css') ||
    p.endsWith('/manifest.webmanifest');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(handleFetch(req, url));
});

async function handleFetch(req, url) {
  const cache = await caches.open(CACHE);
  if (isShellRequest(req, url)) {
    try {
      const res = await fetch(req, { cache: 'reload' });
      if (res && res.ok) {
        await cache.put(req, res.clone());
        return res;
      }
    } catch (_) { /* offline — use cache */ }
    const cached = await cache.match(req, { ignoreSearch: true }) ||
      (req.mode === 'navigate' ? (await cache.match('./index.html') || await cache.match('./')) : null);
    if (cached) return cached;
    throw new Error('offline');
  }
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(req, { cache: 'reload' });
  if (res && res.ok) await cache.put(req, res.clone());
  return res;
}
