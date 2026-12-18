// Service worker: funciona offline e busca a versão nova quando há internet.
const CACHE = 'charllotte-v5.30';
const CORE = [
  './',
  'index.html',
  'css/style.css',
  'js/main.js',
  'js/art.js',
  'js/charllotte.js',
  'js/days.js',
  'js/audio.js',
  'js/store.js',
  'js/photo.js',
  'js/cats.js',
  'js/ossinho.js',
  'js/avatar.js',
  'js/player.js',
  'js/props.js',
  'js/travel.js',
  'js/acts.js',
  'js/beach.js',
  'js/beach-in.js',
  'js/beach-out.js',
  'js/bike.js',
  'js/lucia.js',
  'js/lucia-rooms.js',
  'js/japa.js',
  'js/inside-hideouts.js',
  'js/news.js',
  'js/fabrica.js',
  'js/fabrica-rooms.js',
  'js/fabrica-montagem.js',
  'js/fabrica-tarefas.js',
  'js/ski.js',
  'js/backup.js',
  'js/piano.js',
  'js/missions.js',
  'js/xmas.js',
  'js/decor.js',
  'js/silvana.js',
  'js/cha.js',
  'js/festa.js',
  'js/loja.js',
  'js/bebidas.js',
  'js/vinhetas.js',
  'js/silvana-rooms.js',
  'js/ponte.js',
  'js/dev.js',
  'js/pinball.js',
  'js/pinball-cab.js',
  'js/pinball-vila.js',
  'js/ontologia.js',
  'js/natal.js',
  'js/natal-art.js',
  'js/contagem.js',
  'js/resmungo.js',
  'js/resmungo-art.js',
  'js/boneco.js',
  'js/vila.js',
  'js/vila-rooms.js',
  'js/vila-mapa.js',
  'js/vila-neve.js',
  'js/yaga.js',
  'js/yaga-art.js',
  'js/yaga-voo.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    // rede primeiro (pega atualizações), cache se estiver offline
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))),
    );
  } else if (url.hostname.endsWith('googleapis.com') || url.hostname.endsWith('gstatic.com')) {
    // fontes: cache primeiro
    e.respondWith(
      caches.match(req).then((r) => r || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })),
    );
  }
});
