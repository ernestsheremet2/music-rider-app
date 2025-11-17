// Custom service worker code for handling updates
// This will be injected into the generated service worker

// Listen for messages from the main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    // Force the waiting service worker to become the active service worker
    self.skipWaiting();
  }
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activate event');
  
  // event.waitUntil(
  //   (async () => {
  //     // Clean up old caches
  //     const cacheNames = await caches.keys();
  //     const oldCaches = cacheNames.filter(name =>
  //       name.includes('cache-v1') ||
  //       name.includes('cache-v2') ||
  //       name.includes('html-cache')
  //     );
  //
  //     if (oldCaches.length > 0) {
  //       console.log('Service Worker: Cleaning up old caches:', oldCaches);
  //       await Promise.all(oldCaches.map(name => caches.delete(name)));
  //     }
  //
  //     if (self.registration.navigationPreload) {
  //       await self.registration.navigationPreload.enable();
  //     }
  //
  //     // Notify clients about cache update
  //     const allClients = await self.clients.matchAll();
  //     allClients.forEach(client => {
  //       client.postMessage({
  //         type: 'CACHE_UPDATED',
  //         timestamp: Date.now()
  //       });
  //     });
  //     console.log('Service Worker: cache updated');
  //
  //     return self.clients.claim();
  //   })()
  // );
});

// Install event - cache management
self.addEventListener('install', (event) => {
  console.log('Service Worker: Install event');
  
  // event.waitUntil(
  //   (async () => {
  //     // Pre-cache critical resources
  //     const cache = await caches.open('pages-cache-v3');
  //
  //     try {
  //       await cache.addAll([
  //         '/',
  //         '/manifest.webmanifest'
  //       ]);
  //       console.log('Service Worker: Critical resources cached');
  //     } catch (error) {
  //       console.warn('Service Worker: Failed to cache some resources:', error);
  //     }
  //   })()
  // );
});

// Fetch event - enhanced caching strategy
self.addEventListener('fetch', (event) => {
  console.log('Service Worker: Fetch event');

  // Skip non-GET requests
  // if (event.request.method !== 'GET') return;
  //
  // // Skip Chrome extension requests
  // if (event.request.url.startsWith('chrome-extension://')) return;
  //
  // // Enhanced cache strategy for different resource types
  // if (event.request.destination === 'document') {
  //   // Network-first for HTML pages to ensure fresh content
  //   event.respondWith(
  //     (async () => {
  //       try {
  //         const networkResponse = await fetch(event.request);
  //         if (networkResponse.ok) {
  //           const cache = await caches.open('pages-cache-v3');
  //           cache.put(event.request, networkResponse.clone());
  //           return networkResponse;
  //         }
  //       } catch (error) {
  //         console.log('Service Worker: Network failed, trying cache:', error.message);
  //       }
  //
  //       const cachedResponse = await caches.match(event.request);
  //       return cachedResponse || new Response('Offline', { status: 503 });
  //     })()
  //   );
  // }
});

console.log('Service Worker: Custom update handler loaded');
