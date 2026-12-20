self.dashboardRevision = '6E42F0C22653B9E26D85';
self.dashboardFiles = ["alert-timing.js","app/audio-settings.js","app/core.js","app/daily.js","app/focus-extras.js","app/interface.js","app/lifecycle.js","app/migrations.js","app/prayer-weather.js","app/productivity.js","app/quran.js","audio-files.js","backup-utils.js","focus-engine.js","fonts/amiri-400-arabic.woff2","fonts/amiri-400-latin-ext.woff2","fonts/amiri-400-latin.woff2","fonts/amiri-700-arabic.woff2","fonts/amiri-700-latin-ext.woff2","fonts/amiri-700-latin.woff2","fonts/amiri-quran-400-arabic.woff2","fonts/amiri-quran-400-latin.woff2","fonts/cairo-variable-arabic.woff2","fonts/cairo-variable-latin-ext.woff2","fonts/cairo-variable-latin.woff2","fonts/tajawal-400-arabic.woff2","fonts/tajawal-400-latin.woff2","fonts/tajawal-500-arabic.woff2","fonts/tajawal-500-latin.woff2","fonts/tajawal-700-arabic.woff2","fonts/tajawal-700-latin.woff2","fonts/tajawal-800-arabic.woff2","fonts/tajawal-800-latin.woff2","fonts/tajawal-900-arabic.woff2","fonts/tajawal-900-latin.woff2","i18n.js","icons/icon-128.png","images/clock-courtyard.jpg","index.html","offline-icons.css","prayer-engine.js","shared-data.js","styles/components.css","styles/dashboard.css","styles/fit.css","styles/fonts.css","styles/layout.css","styles/tailwind-base.css","styles/tokens.css","tafsir-muyassar.js","web/app.webmanifest","web/icon-192.png","web/icon-512.png","web/install.css","web/install.js"];
// The release build supplies the complete static file list and a content-based revision.
// Serve only the dashboard assets. Never store searches, location requests or prayer records.
const root = new URL(self.registration.scope);
const prefix = 'new-tab-smart:' + root.pathname + ':';
const cacheName = prefix + self.dashboardRevision;
const files = new Set((self.dashboardFiles || []).map(path => new URL(path, root).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...files].map(url => new Request(url, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin) return;
  if (request.mode === 'navigate' && (url.pathname === root.pathname || url.pathname === root.pathname + 'index.html')) {
    url.pathname = root.pathname + 'index.html';
    url.search = '';
  }
  if (!files.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(url.href)) || fetch(request)));
});
