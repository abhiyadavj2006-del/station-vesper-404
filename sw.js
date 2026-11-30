/* Station Vesper — offline cache.
   Only the real files are cached (home, 404 page, favicon).
   Navigation requests always go to the network FIRST, so GitHub Pages
   still answers a missing route with a real HTTP 404. Only when the
   network is gone does the cached 404 page answer — and it answers
   with status 404, exactly as it does when online. */
var CACHE = "vesper-v1";
var BASE = self.registration.scope;
var FILES = ["", "index.html", "404.html", "favicon.ico"].map(function (p) {
  return new URL(p, BASE).toString();
});

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(FILES); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(function () {
        return caches.match(new URL("404.html", BASE).toString()).then(function (hit) {
          if (!hit) { throw new Error("offline cache empty"); }
          return hit.text().then(function (html) {
            return new Response(html, {
              status: 404,
              statusText: "Not Found",
              headers: { "Content-Type": "text/html; charset=utf-8" }
            });
          });
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(function (hit) { return hit || fetch(event.request); })
  );
});
