/* =====================================================================
   SERVICE WORKER: saves the whole site on the device so it works offline.

   >>> EVERY TIME YOU CHANGE ANYTHING, BUMP THE NUMBER BELOW <<<
   (caro-kann-v1 -> caro-kann-v2 ...) so devices download the new files.
   ===================================================================== */
const PREFIX = "caro-kann-";
const VERSION = PREFIX + "v1";

// Every file the site needs. If you add a file, add it here too.
const FILES = [
  "./",
  "index.html",
  "manifest.json",
  "css/style.css",
  "js/app.js",
  "js/lines.js",
  "js/chess.js",
  "fonts/young-serif.woff2",
  "fonts/figtree.woff2",
  "images/pieces.svg",
  "images/icon-192.png",
  "images/icon-512.png",
  "images/apple-touch-icon.png"
];

// Download the newest copy, not one the browser kept from before.
const fresh = url => new Request(url, { cache: "reload" });

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION).then(cache => cache.addAll(FILES.map(fresh))).then(() => self.skipWaiting())
  );
});

// Delete this site's old versions. Other sites on the same github.io
// address share this storage, so only touch names with our own prefix.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names
        .filter(name => name.startsWith(PREFIX) && name !== VERSION)
        .map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

// Use the saved copy first, and the internet only if there isn't one.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open(VERSION)
      .then(cache => cache.match(event.request, { ignoreSearch: true }))
      .then(copy => copy || fetch(event.request))
  );
});

// The page asks for this on every visit. If another site on the same
// address has cleared our saved files, download them again.
self.addEventListener("message", event => {
  if (event.data !== "check-files") return;
  event.waitUntil(
    caches.open(VERSION).then(cache => Promise.all(FILES.map(async file => {
      if (!await cache.match(file)) await cache.add(fresh(file));
    }))).catch(() => { /* offline: try again next visit */ })
  );
});
