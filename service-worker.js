// നെറ്റ്‌വർക്ക്-ഫസ്റ്റ്: സൈറ്റ് പുതുക്കിയാൽ ഉടൻ പുതിയ ഡിസൈൻ കാണും; ഓഫ്‌ലൈൻ ആണെങ്കിൽ മാത്രം കാഷ് ഉപയോഗിക്കും.
const CACHE = 'navayuga-v2';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/index.html', '/style.css', '/ui.js'])));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return; // Google Sheet ഡാറ്റ കാഷ് ചെയ്യില്ല
  e.respondWith(
    fetch(e.request)
      .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request))
  );
});
