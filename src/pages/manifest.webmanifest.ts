import type { APIRoute } from 'astro';

// Lets phones install the guide like an app, with its own icon and colours.
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: 'Odisha, district by district',
      short_name: 'Odisha guide',
      description: 'A travel guide to all 30 districts of Odisha, India: places to visit, history and when to go.',
      lang: 'en',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#f7f2e8',
      theme_color: '#8c2f1d',
      categories: ['travel', 'education'],
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
