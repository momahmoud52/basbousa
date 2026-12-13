/* يحفظ صفحات الموقع على الجهاز. الإنترنت أولاً حتى تظهر تعديلاتك، والمحفوظ عند انقطاعه */
const CACHE = "basbousa-v1";
const SHELL = [
  "./", "index.html", "style.css", "pwa.css", "config.js", "script.js", "pwa.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "fonts/fonts.css",
  "fonts/alexandria-arabic-400-normal.woff2",
  "fonts/alexandria-arabic-500-normal.woff2",
  "fonts/alexandria-arabic-700-normal.woff2",
  "fonts/alexandria-latin-400-normal.woff2",
  "fonts/alexandria-latin-500-normal.woff2",
  "fonts/alexandria-latin-700-normal.woff2",
  "fonts/marhey-arabic-400-normal.woff2",
  "fonts/marhey-arabic-700-normal.woff2",
  "fonts/marhey-latin-400-normal.woff2",
  "fonts/marhey-latin-700-normal.woff2",
];

self.addEventListener("install", e => {
  // كل ملف وحده: ملف ناقص لا يوقف التثبيت
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(f => c.add(f)))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  // الصوت والفيديو يطلبان أجزاء (Range): نتركهما للمتصفح
  if (req.method !== "GET" || req.headers.has("range") || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.status === 200) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)));
      }
      return res;
    }).catch(async () => (await caches.match(req)) || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))
  );
});
