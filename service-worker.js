const CACHE_NAME = 'eco-viva-cache-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './assets/page/nosotros.html',
  './assets/page/instrucciones.html',
  './assets/style/index.css',
  './assets/js/app.js',
  './assets/js/noticias.js',
  './assets/icons/logo.png',
  './assets/icons/logo.webp',
  './assets/icons/logo-display.webp',
  './assets/icons/Boost-Lab.webp',
  './assets/icons/impactalab.webp',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js'
];

// Evento Install: Cachear recursos iniciales
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

// Evento Activate: Limpieza de cachés antiguas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Evento Fetch: Estrategia de Servido
self.addEventListener('fetch', (event) => {
  // Ignorar peticiones que no sean del mismo origen o de la CDN de Bootstrap
  const isBootstrapCDN = event.request.url.startsWith('https://cdn.jsdelivr.net');
  const isSameOrigin = event.request.url.startsWith(self.location.origin);
  const isLocalFile = event.request.url.startsWith('file://'); // No interceptar peticiones locales file://

  if (isLocalFile || (!isSameOrigin && !isBootstrapCDN)) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Para assets pesados/estáticos (imágenes, CSS, fuentes de CDN), devolver inmediatamente
        if (
          event.request.url.match(/\.(png|jpg|jpeg|gif|webp|svg|css|woff2|js)$/) || 
          isBootstrapCDN
        ) {
          // Actualizar en segundo plano de todos modos por si acaso (Stale-While-Revalidate)
          fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, networkResponse);
              });
            }
          }).catch(() => {/* Silenciar fallos de red offline */});
          
          return cachedResponse;
        }

        // Para páginas HTML, usar Stale-While-Revalidate para ver si hay actualizaciones
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, networkResponse.clone());
              });
            }
            return networkResponse;
          })
          .catch(() => {
            // Si la red falla, retornar la respuesta en caché
            return cachedResponse;
          });

        return cachedResponse || fetchPromise;
      }

      // Si no está en caché, buscar en red y guardar en caché para el futuro
      return fetch(event.request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return networkResponse;
        })
        .catch(() => {
          // Opcional: Proveer una página offline de fallback para navegación HTML
          if (event.request.headers.get('accept').includes('text/html')) {
            return caches.match('./index.html');
          }
        });
    })
  );
});
