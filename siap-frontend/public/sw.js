// SIAP Service Worker — PWA Offline Support
const CACHE_NAME = 'siap-v1'
const STATIC_ASSETS = [
  '/',
  '/dashboard',
  '/arsip',
  '/manifest.json',
]
// API responses yang di-cache untuk offline
const API_CACHE = 'siap-api-v1'
const CACHEABLE_APIS = ['/api/v1/kategori', '/api/v1/arsip']

// Install: cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  )
  self.skipWaiting()
})

// Activate: hapus cache lama
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k !== API_CACHE).map(k => caches.delete(k)))
    )
  )
  self.clients.claim()
})

// Fetch: strategi cache
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // API requests: Network first, fallback to cache
  if (CACHEABLE_APIS.some(api => url.pathname.startsWith(api))) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone()
          caches.open(API_CACHE).then(cache => cache.put(request, clone))
          return response
        })
        .catch(() => caches.match(request))
    )
    return
  }

  // Static assets: Cache first
  if (request.destination === 'document' || request.destination === 'script' || request.destination === 'style') {
    event.respondWith(
      caches.match(request).then(cached => cached ?? fetch(request))
    )
    return
  }

  // Default: network
  event.respondWith(fetch(request).catch(() => caches.match(request)))
})

// Background sync untuk upload yang gagal saat offline
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-uploads') {
    console.log('[SW] Background sync: uploads')
  }
})

// Push notification handler
self.addEventListener('push', (event) => {
  if (!event.data) return
  const data = event.data.json()
  event.waitUntil(
    self.registration.showNotification(data.judul ?? 'SIAP', {
      body: data.pesan,
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      data: { arsip_id: data.arsip_id },
      actions: [
        { action: 'open', title: 'Buka Arsip' },
        { action: 'dismiss', title: 'Tutup' },
      ],
    })
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  if (event.action === 'open' && event.notification.data?.arsip_id) {
    event.waitUntil(
      clients.openWindow(`/arsip/${event.notification.data.arsip_id}`)
    )
  }
})
