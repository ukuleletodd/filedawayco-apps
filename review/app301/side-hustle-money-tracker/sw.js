const CACHE = 'faa192-side-hustle-workbook-v301';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
