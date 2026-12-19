// Simple sitemap built from the site's own pages. Submit to Google Search Console at launch.
import type { APIRoute } from 'astro';
import { productList, ranges } from '../data/products';
import { spaces } from '../data/spaces';
import { sectors, site } from '../data/site';

export const GET: APIRoute = () => {
  const paths = [
    '/',
    '/spaces/',
    ...spaces.map((s) => `/spaces/${s.slug}/`),
    ...sectors.map((s) => `/sectors/${s.slug}/`),
    '/products/',
    '/products/ranges/',
    '/products/coming-soon/',
    ...ranges.map((r) => `/products/${r.slug}/`),
    ...productList.map((p) => `/products/${p.range}/${p.slug}/`),
    '/resources/',
    '/resources/colours/',
    '/about/',
    '/partner/',
    '/contact/',
    '/projects/',
    '/insights/',
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
