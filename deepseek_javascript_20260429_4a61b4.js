// ==================== NOMBRE Y VERSIÓN DEL CACHE ====================
const CACHE_NAME = 'analia-music-player-v1'; /* Nombre único del cache con versión */
const urlsToCache = [ /* Archivos que se cachearán para funcionar offline */
  './', /* Página principal */
  './index.html', /* Archivo HTML */
  './manifest.json', /* Configuración PWA */
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' /* CSS de iconos */
];

// ==================== INSTALACIÓN DEL SERVICE WORKER ====================
self.addEventListener('install', event => { /* Evento de instalación */
  event.waitUntil( /* Espera a que termine la promesa */
    caches.open(CACHE_NAME) /* Abre el caché */
      .then(cache => { /* Cuando se abre el caché */
        console.log('Cache abierto'); /* Mensaje de éxito */
        return cache.addAll(urlsToCache); /* Agrega todos los archivos al caché */
      })
  );
});

// ==================== ACTIVACIÓN DEL SERVICE WORKER ====================
self.addEventListener('activate', event => { /* Evento de activación */
  event.waitUntil( /* Espera a que termine */
    caches.keys().then(cacheNames => { /* Obtiene todos los nombres de caché */
      return Promise.all( /* Ejecuta múltiples promesas */
        cacheNames.map(cacheName => { /* Itera sobre cada caché */
          if (cacheName !== CACHE_NAME) { /* Si el caché no es el actual */
            return caches.delete(cacheName); /* Elimina caché antiguo */
          }
        })
      );
    })
  );
});

// ==================== INTERCEPCIÓN DE PETICIONES (FETCH) ====================
self.addEventListener('fetch', event => { /* Evento cuando se hace una petición */
  event.respondWith( /* Responde con */
    caches.match(event.request) /* Busca en el caché */
      .then(response => { /* Si encuentra respuesta */
        if (response) { /* Si existe en caché */
          return response; /* Devuelve la respuesta del caché */
        }
        return fetch(event.request); /* Si no, hace petición a la red */
      })
  );
});