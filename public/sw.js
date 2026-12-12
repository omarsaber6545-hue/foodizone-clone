/**
 * Foodizone Service Worker
 * يوفر دعم PWA والأوفلاين الكامل
 */

const CACHE_NAME = 'foodizone-v1';
const STATIC_CACHE = 'foodizone-static-v1';
const DYNAMIC_CACHE = 'foodizone-dynamic-v1';
const OFFLINE_CACHE = 'foodizone-offline-v1';

// الملفات الأساسية للتخزين المؤقت
const STATIC_ASSETS = [
  '/',
  '/login',
  '/signup',
  '/manifest.webmanifest',
  '/icon.png',
  // سيتم إضافة المزيد من المسارات أثناء البناء
];

// استراتيجيات التخزين المؤقت
const CACHE_STRATEGIES = {
  // Cache First - للملفات الثابتة
  cacheFirst: async (request) => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(STATIC_CACHE);
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      return new Response('Offline', { status: 503 });
    }
  },

  // Network First - للبيانات الديناميكية
  networkFirst: async (request) => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(DYNAMIC_CACHE);
        cache.put(request, response.clone());
      }
      return response;
    } catch {
      const cached = await caches.match(request);
      if (cached) return cached;
      return new Response(JSON.stringify({ error: 'Offline' }), {
        headers: { 'Content-Type': 'application/json' },
        status: 503,
      });
    }
  },

  // Stale While Revalidate - للموارد المتغيرة ببطء
  staleWhileRevalidate: async (request) => {
    const cached = await caches.match(request);
    const fetchPromise = fetch(request).then((response) => {
      if (response.ok) {
        const cache = caches.open(DYNAMIC_CACHE);
        cache.then((c) => c.put(request, response.clone()));
      }
      return response;
    });

    return cached || fetchPromise;
  },
};

// تثبيت Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// تفعيل Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => ![STATIC_CACHE, DYNAMIC_CACHE, OFFLINE_CACHE].includes(name))
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// اعتراض الطلبات
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // تجاهل الطلبات غير HTTP/HTTPS
  if (!url.protocol.startsWith('http')) return;

  // استراتيجية التخزين المؤقت حسب نوع الطلب
  if (request.method !== 'GET') {
    // للطلبات غير GET، استخدم Network Only
    event.respondWith(fetch(request));
    return;
  }

  // الملفات الثابتة - Cache First
  if (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'font' ||
    request.destination === 'image' ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/_next/static/')
  ) {
    event.respondWith(CACHE_STRATEGIES.cacheFirst(request));
    return;
  }

  // API requests - Network First
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(CACHE_STRATEGIES.networkFirst(request));
    return;
  }

  // الصفحات - Stale While Revalidate
  if (request.destination === 'document') {
    event.respondWith(CACHE_STRATEGIES.staleWhileRevalidate(request));
    return;
  }

  // الباقي - Network First
  event.respondWith(CACHE_STRATEGIES.networkFirst(request));
});

// مزامنة الخلفية
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-orders') {
    event.waitUntil(syncOrders());
  } else if (event.tag === 'sync-inventory') {
    event.waitUntil(syncInventory());
  }
});

// إشعارات الدفع
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body,
    icon: '/icon-192x192.png',
    badge: '/icon-72x72.png',
    vibrate: [200, 100, 200],
    data: data.data,
    actions: data.actions || [],
    dir: 'rtl',
    lang: 'ar',
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// النقر على الإشعار
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action) {
    // التعامل مع إجراءات الإشعار
    handleNotificationAction(event.action, event.notification.data);
  } else {
    // فتح التطبيق
    event.waitUntil(
      clients.matchAll({ type: 'window' }).then((clientList) => {
        for (const client of clientList) {
          if (client.url === '/' && 'focus' in client) {
            return client.focus();
          }
        }
        return clients.openWindow('/');
      })
    );
  }
});

// دوال مساعدة
async function syncOrders() {
  // مزامنة الطلبات المعلقة
  console.log('Syncing orders...');
}

async function syncInventory() {
  // مزامنة المخزون
  console.log('Syncing inventory...');
}

function handleNotificationAction(action, data) {
  switch (action) {
    case 'view-order':
      clients.openWindow(`/pos?order=${data.orderId}`);
      break;
    case 'accept-delivery':
      // قبول طلب التوصيل
      break;
    case 'mark-ready':
      // علامة الطلب جاهز
      break;
    default:
      clients.openWindow('/');
  }
}

// مشاركة العميل
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});

console.log('Foodizone SW loaded');