import { visibleSections } from '../lib/sections';

// Pages for search engines: home, publications and the sections that have content.
export async function GET({ site }: { site?: URL }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const paths = ['', 'publications/', ...[...(await visibleSections())].map((slug) => `${slug}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(base + path, site).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}
