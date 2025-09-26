const fs = require("fs");

// ----- Manifest.json -----
const manifest = {
  name: "Meu PWA",
  short_name: "PWA",
  start_url: ".",
  display: "standalone",
  background_color: "#ffffff",
  theme_color: "#000000",
  icons: [
    {
      src: "icons/icon-192.png",
      sizes: "192x192",
      type: "image/png"
    },
    {
      src: "icons/icon-512.png",
      sizes: "512x512",
      type: "image/png"
    }
  ]
};

// ----- Service Worker -----
const sw = `
self.addEventListener('install', event => {
  console.log('Service Worker instalado');
  event.waitUntil(
    caches.open('pwa-cache').then(cache => {
      return cache.addAll(['/', '/index.html']);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
`;

// ----- Criar arquivos -----
fs.writeFileSync("manifest.json", JSON.stringify(manifest, null, 2));
fs.writeFileSync("service-worker.js", sw);

console.log("✅ Manifest.json e service-worker.js criados com sucesso!");
