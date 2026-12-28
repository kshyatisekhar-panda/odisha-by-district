import type { APIRoute } from 'astro';
import { districts } from '../data/districts';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/food/', '/heritage/', '/nature/', ...districts.map((d) => `/districts/${d.slug}/`)];
  const today = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((p) => `  <url><loc>${new URL(p, site).href}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
