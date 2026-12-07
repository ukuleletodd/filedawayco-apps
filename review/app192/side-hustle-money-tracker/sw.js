const CACHE = 'faa192-side-hustle-workbook-v192a';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
