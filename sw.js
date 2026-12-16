// Service Worker — خزان سماد حلوان v13.6
const CACHE = 'scaffold-helwan-trial-v13.6-sanad-login-logo';
const ASSETS = [
  './',
  './index.html',
  './manufacturing.js',
  './fixed-assets-gieco.js',
  './icon.svg',
  './sanad-digital-logo.png',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap'
];

// Install: cache core assets + skip waiting immediately
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Activate: delete ALL old caches + claim all clients immediately
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => {
        console.log('[SW] Deleting old cache:', k);
        return caches.delete(k);
      }))
    ).then(() => self.clients.claim())
      .then(() => {
        // Force all open pages to reload
        self.clients.matchAll({type:'window'}).then(clients =>
          clients.forEach(c => c.navigate(c.url))
        );
      })
  );
});

// Fetch: network-first for API, cache-first for assets
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Always network for Supabase API calls
  if (url.hostname.includes('supabase.co') || url.hostname.includes('googleapis.com')) {
    e.respondWith(
      fetch(e.request).catch(() => new Response('{"error":"offline"}', {
        headers: {'Content-Type': 'application/json'}
      }))
    );
    return;
  }

  // Trial endpoint/key are public config but must not be served from stale cache.
  if (url.pathname.endsWith('/trial-config.js')) {
    e.respondWith(fetch(e.request, {cache:'no-store'}));
    return;
  }

  // Network-first for index.html to always get latest
  if (url.pathname.endsWith('index.html') || url.pathname.endsWith('/')) {
    e.respondWith(
      fetch(e.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Cache-first for other assets
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
