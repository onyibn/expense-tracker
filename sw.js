// The expense tracker is retired. This worker replaces the old one on devices that
// installed the app: it deletes the saved copy of the old pages, then removes itself.
// Data saved by the old app (localStorage and the OneDrive file) is not touched.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('onyiego-')).map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
