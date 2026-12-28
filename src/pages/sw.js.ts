import type { APIRoute } from 'astro';
import { districts } from '../data/districts';

// The service worker. It stores every page when the guide is first opened, so the
// whole guide works offline, for example on a train through the Eastern Ghats.
// The cache name changes with every build, so a new version replaces the old one.
export const GET: APIRoute = () => {
  const version = Date.now().toString(36);
  const pages = ['/', '/food/', '/heritage/', '/nature/', '/offline/', ...districts.map((d) => `/districts/${d.slug}/`)];

  const js = `
const CACHE = 'odisha-guide-${version}';
const PAGES = ${JSON.stringify(pages)};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Pages: try the network first for fresh content, fall back to the stored copy.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('/offline/'))),
    );
    return;
  }

  // Styles, icons and fonts: use the stored copy, and store anything new.
  const own = url.origin === self.location.origin;
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (own || fonts) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok || res.type === 'opaque') {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});
`;
  return new Response(js, { headers: { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-cache' } });
};
