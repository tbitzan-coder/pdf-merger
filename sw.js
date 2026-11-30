const CACHE = "pdf-merger-v1";
const ASSETS = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.webmanifest", "./icon.svg"];
const PDF_ENGINE = "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    try {
      const response = await fetch(PDF_ENGINE, { mode: "cors" });
      if (response.ok) await cache.put(PDF_ENGINE, response);
    } catch (_) {
      // The app shell can still install; the PDF engine will be fetched on first online use.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  if (url.origin === self.location.origin || event.request.url === PDF_ENGINE) {
    event.respondWith((async () => {
      const cached = await caches.match(event.request);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (event.request.url === PDF_ENGINE && response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(PDF_ENGINE, response.clone());
      }
      return response;
    })());
  }
});
