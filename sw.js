var V = "aiengm-v18";
var STATIC = ["./", "./index.html", "./style.css?v=18", "./app.js?v=14", "./motion.js?v=2", "./chat-widget.js?v=4", "./demo-chat.js?v=3", "./portrait-v3.jpg", "./portrait-original.jpg", "./project-shaghaf-motion.webp", "./project-quran.webp", "./project-quran-next.webp", "./project-bot.webp", "./instrument-serif.woff2", "./instrument-serif-italic.woff2", "./amiri-arabic.woff2", "./manifest.webmanifest"];
self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(STATIC); }).catch(function () {}));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.map(function (k) { if (k !== V && k.indexOf("aiengm-") === 0) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var copy = r.clone();
      caches.open(V).then(function (c) { c.put(e.request, copy); }).catch(function () {});
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (m) { return m || caches.match("./index.html"); });
    })
  );
});
