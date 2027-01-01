// Service worker enxuto: app abre rápido e funciona offline na tela;
// dados compartilhados vêm do banco online (nunca do cache).
const CACHE = "precificacao-wkve-v12";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./index.html", "./manifest.json", "./icone.svg"])));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
