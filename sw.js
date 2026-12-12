/* Service Worker: офлайн-кэш для Your Identity v4.3 */
var CACHE = "your-identity-v43";
var ASSETS = [
  "./index.html",
  "./css/style.css",
  "./js/sounds.js",
  "./js/app.js",
  "./js/iq.js",
  "./js/tests-engine.js",
  "./js/eq.js",
  "./js/sq.js",
  "./js/aq.js",
  "./js/mbti-types.js",
  "./js/mbti.js",
  "./js/classification.js",
  "./js/assistant.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      if (k !== CACHE) return caches.delete(k);
    }));
  }));
});

self.addEventListener("fetch", function (e) {
  e.respondWith(
    caches.match(e.request).then(function (r) {
      return r || fetch(e.request).then(function (resp) {
        return caches.open(CACHE).then(function (c) {
          c.put(e.request, resp.clone());
          return resp;
        });
      });
    }).catch(function () { return caches.match("./index.html"); })
  );
});
