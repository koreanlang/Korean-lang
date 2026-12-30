/* Offline: bütün sayt ilk açılışda yaddaşa yazılır.
   Yeni versiya yükləyəndə VERSION-u dəyişin (məs. 2 → 3). */
const VERSION = 35, CACHE = 'dilcate-app-' + VERSION;
self.window = self; let langs = ['en'];
try { importScripts('config.js'); langs = self.DILCATE_CONFIG.languages.slice(1).map(l => l.id); } catch (e) {}
try { importScripts('lessons/index.js'); } catch (e) {}
const CORE = ['./', 'index.html', 'pms.html', 'admin.html', 'tms.html', 'gizlilik.html', 'config.js', 'manifest.json', 'css/style.css', 'content/stories.js', 'content/letters.js', 'content/topics.js', 'content/fransiz.js', 'content/yapon.js', 'content/rus.js', 'content/ispan.js', 'content/alman.js', 'content/ereb.js', 'content/fars.js', 'content/ivrit.js', 'content/cin.js', 'content/yapon-xett.js', 'lessons/index.js', 'vendor/firebase.js',
  ...['core', 'logo', 'backdrop', 'hangul', 'french', 'japanese', 'russian', 'latin', 'serq', 'elifba', 'audio', 'content', 'quiz', 'pages', 'adim', 'avatar', 'tutor', 'cloud', 'social', 'call', 'support', 'panel', 'school', 'qapi', 'main'].map(f => `js/${f}.js`),
  ...langs.map(l => `i18n/${l}.js`), ...(self.DILCATE_LESSON_FILES || []).map(f => `lessons/${f}.js`),
  'fonts/quicksand-latin.woff2', 'fonts/quicksand-ext.woff2', 'fonts/montserrat-cyrillic.woff', 'fonts/gowun-dodum.woff2', 'fonts/inspiration.woff2', 'img/logo-day.png', 'img/logo-night.png', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => console.warn('yaddaşa yazılmadı:', u)))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dilcate') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || /\/ses\/.*\.mp3$/.test(u.pathname)) return; // səs faylları birbaşa internetdən
  const cached = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()));
  // Şrift, şəkil və kitabxana əvvəl yaddaşdan; qalan hər şey əvvəl internetdən (yeniliklər dərhal görünsün)
  if (/\/(fonts|img|vendor)\//.test(u.pathname)) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => { const c = x.clone(); if (x.ok) caches.open(CACHE).then(k => k.put(e.request, c)); return x; }))); return; }
  e.respondWith((async () => { const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 5000); try { const r = await fetch(e.request.url, { cache: 'no-cache', signal: ctl.signal, redirect: 'manual' }); clearTimeout(tm); if (r.type === 'opaqueredirect') return fetch(e.request); if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; } catch (x) { clearTimeout(tm); return cached(); } })());
});
