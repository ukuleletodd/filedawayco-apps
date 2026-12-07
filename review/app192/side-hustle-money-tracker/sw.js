const CACHE = 'faa83-side-hustle-workbook-20261205';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
