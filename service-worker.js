// =============================================================
// AQUA AMAZÓNICA — SERVICE WORKER (Workbox 7)
// Estrategias §9.2 de ESPECIFICACION.md
// =============================================================

importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');

const { core, precaching, routing, strategies, expiration, cacheableResponse } = workbox;
const { CacheFirst, NetworkFirst, StaleWhileRevalidate } = strategies;
const { ExpirationPlugin } = expiration;
const { CacheableResponsePlugin } = cacheableResponse;

core.setCacheNameDetails({ prefix: 'aqua', suffix: 'v1' });
core.skipWaiting();
core.clientsClaim();

// ============== Precache shell mínimo ==============
precaching.precacheAndRoute([
  { url: 'index.html',                    revision: '4' },
  { url: 'manifest.json',                 revision: '4' },
  { url: 'offline.html',                  revision: '4' },
  { url: 'assets/css/tokens.css',         revision: '4' },
  { url: 'assets/css/base.css',           revision: '4' },
  { url: 'assets/css/components.css',     revision: '4' },
  { url: 'assets/css/screens.css',        revision: '4' },
  { url: 'assets/js/app.js',              revision: '4' },
  { url: 'assets/js/router.js',           revision: '4' },
  { url: 'assets/js/store.js',            revision: '4' },
  { url: 'assets/js/data-loader.js',      revision: '4' },
  { url: 'assets/js/db.js',               revision: '4' },
  { url: 'assets/js/icons.js',            revision: '4' },
  { url: 'assets/js/sw-register.js',      revision: '4' },
  { url: 'assets/js/map.js',              revision: '4' },
  { url: 'assets/icons/lucide-sprite.svg',revision: '4' },
  { url: 'assets/icons/pwa/icon-192.png', revision: '4' },
  { url: 'assets/icons/pwa/icon-512.png', revision: '4' },
  { url: 'views/bienvenida.html',         revision: '4' },
  { url: 'views/inicio.html',             revision: '4' },
  { url: 'views/mapa.html',               revision: '4' },
  { url: 'views/canton.html',             revision: '4' },
  { url: 'views/atractivo.html',          revision: '4' },
  { url: 'views/favoritos.html',          revision: '4' },
  { url: 'views/perfil.html',             revision: '4' },
  { url: 'views/planificador.html',       revision: '4' },
  { url: 'views/reporte.html',            revision: '4' },
  { url: 'data/cantones.json',            revision: '4' },
  { url: 'data/atractivos.json',          revision: '4' },
  { url: 'data/actividades.json',         revision: '4' },
  { url: 'data/categorias-mapa.json',     revision: '4' },
  { url: 'data/tipos-reporte.json',       revision: '4' },
  { url: 'data/usuario-demo.json',        revision: '4' },
  { url: 'data/alertas.json',             revision: '4' },
  { url: 'data/imagenes-map.json',        revision: '4' },
  { url: 'assets/docs/manual-aqua-amazonica.pdf', revision: '4' }
]);

// Navigation fallback → index.html (SPA)
routing.registerRoute(
  ({ request }) => request.mode === 'navigate',
  new NetworkFirst({
    cacheName: 'aqua-pages',
    networkTimeoutSeconds: 3,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] })
    ]
  })
);

// ============== Vistas (views/*.html) ==============
routing.registerRoute(
  ({ url }) => url.pathname.includes('/views/') && url.pathname.endsWith('.html'),
  new StaleWhileRevalidate({
    cacheName: 'aqua-views',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 20, maxAgeSeconds: 30 * 24 * 60 * 60 })
    ]
  })
);

// ============== Datos JSON ==============
routing.registerRoute(
  ({ url }) => url.pathname.endsWith('.json') && url.pathname.startsWith('/'),
  new StaleWhileRevalidate({
    cacheName: 'aqua-data',
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
  })
);

// ============== CSS / JS estáticos ==============
routing.registerRoute(
  ({ request }) => request.destination === 'style' || request.destination === 'script',
  new CacheFirst({
    cacheName: 'aqua-static',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 30 * 24 * 60 * 60 })
    ]
  })
);

// ============== Imágenes locales (WebP / PNG) ==============
routing.registerRoute(
  ({ url, request }) => request.destination === 'image' && url.origin === self.location.origin,
  new CacheFirst({
    cacheName: 'aqua-images',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 80, maxAgeSeconds: 60 * 24 * 60 * 60 })
    ]
  })
);

// ============== Tiles del mapa (Esri / OSM) ==============
routing.registerRoute(
  ({ url }) =>
    url.hostname.includes('arcgisonline.com') ||
    url.hostname.includes('tile.openstreetmap.org'),
  new CacheFirst({
    cacheName: 'aqua-map-tiles',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 })
    ]
  })
);

// ============== Google Fonts ==============
routing.registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com',
  new StaleWhileRevalidate({ cacheName: 'aqua-fonts-css' })
);
routing.registerRoute(
  ({ url }) => url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: 'aqua-fonts',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 20, maxAgeSeconds: 365 * 24 * 60 * 60 })
    ]
  })
);

// ============== CDN unpkg (Alpine, Dexie, Leaflet) ==============
routing.registerRoute(
  ({ url }) => url.hostname === 'unpkg.com' || url.hostname === 'storage.googleapis.com',
  new StaleWhileRevalidate({
    cacheName: 'aqua-cdn',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 20, maxAgeSeconds: 30 * 24 * 60 * 60 })
    ]
  })
);

// ============== Fallback offline ==============
routing.setCatchHandler(async ({ request }) => {
  if (request.destination === 'document') {
    const cache = await caches.open(workbox.core.cacheNames.precache);
    return cache.match('offline.html');
  }
  return Response.error();
});
