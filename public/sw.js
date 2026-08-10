/**
 * Minimal, hand-rolled service worker — no build-time asset manifest needed.
 * Strategy:
 *  - Navigations (SPA routes): network-first, falling back to the cached
 *    app shell so refreshing /Emergency or /HospitalDetail offline still
 *    loads the app instead of a browser error page.
 *  - Same-origin static assets (JS/CSS/images): stale-while-revalidate —
 *    instant from cache, refreshed in the background.
 *  - Cross-origin API reads (Base44 entities, e.g. the hospital list):
 *    network-first with a cached fallback, so the last-seen hospital list
 *    and reviews still render with no signal — genuinely useful for an
 *    emergency-care app, not just a checkbox feature.
 * Nothing is precached at install time; everything is cached opportunistically
 * as the app is used, then reused offline.
 */

const CACHE_VERSION = 'careguide-v1';
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const API_CACHE = `${CACHE_VERSION}-api`;

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('careguide-') && key !== RUNTIME_CACHE && key !== API_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

function isApiRequest(url) {
  // Base44 entity/function reads — same-origin API path or the configured app base URL.
  return url.pathname.startsWith('/api/') || url.pathname.includes('/entities/') || url.pathname.includes('/functions/');
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return; // never cache writes (create/update/delete)

  const url = new URL(request.url);

  // 1. SPA navigations — network-first, app-shell fallback for offline reloads.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put('/', copy));
          return response;
        })
        .catch(() => caches.match('/').then((cached) => cached || caches.match(request)))
    );
    return;
  }

  // 2. API reads — network-first, cached fallback so data still shows offline.
  if (isApiRequest(url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(API_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 3. Same-origin static assets — stale-while-revalidate.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
