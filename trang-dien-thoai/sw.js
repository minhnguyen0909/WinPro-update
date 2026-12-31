// Nhận thông báo nổi cho trang tạo key trên điện thoại. Không lưu trang, không đọc khoá hay sổ key. d.n: mã đọc danh sách khách máy tính gửi, cất cho trang dùng.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil((async () => { try { if (d.n) await (await caches.open('km')).put('doc', new Response(String(d.n))); for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.postMessage('moi'); } catch {} })());
  e.waitUntil(self.registration.showNotification(String(d.t || 'Tạo key Win Pro'), { body: String(d.b || 'Có tin mới từ KeyMaker.'), icon: 'icon.png', badge: 'icon.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ds => (ds.length ? ds[0].focus() : self.clients.openWindow('./'))));
});
