// The site used to install an offline-caching service worker (next-pwa).
// This replacement removes it from returning visitors' browsers: it clears the old caches,
// unregisters itself, and reloads open tabs so they get the live site.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			const keys = await caches.keys();
			await Promise.all(keys.map((key) => caches.delete(key)));
			await self.registration.unregister();
			const clients = await self.clients.matchAll({ type: 'window' });
			clients.forEach((client) => client.navigate(client.url));
		})()
	);
});
