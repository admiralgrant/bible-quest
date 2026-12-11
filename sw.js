// Deeper service worker: network-first for HTML/JS (deploys reach phones immediately),
// cache-first for static assets.
const CACHE = "deeper-v19";
const SHELL = [
  ".",
  "index.html",
  "admin.html",
  "styles.css",
  "game.js",
  "bible-words.js",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // never touch the live backend
  if (url.origin !== location.origin || url.pathname.includes("/auth") || url.pathname.includes("/room")) return;
  // HTML, JS and navigations: network first, cache as backup
  if (e.request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith(".js")) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(e.request).then((hit) => hit || caches.match("index.html")))
    );
    return;
  }
  // static assets: cache first
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
      }
      return res;
    }))
  );
});
