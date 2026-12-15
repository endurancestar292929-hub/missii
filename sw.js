/* Москва: Миссии — service worker for push notifications */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Москва: Миссии', {
    body: d.body || '',
    tag: d.tag || 'missii',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { url: './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const tag = e.notification.tag || '';
  const url = tag.startsWith('inv:') ? './?inv=' + encodeURIComponent(tag.slice(4)) : './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.postMessage({ type: 'open', tag }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
