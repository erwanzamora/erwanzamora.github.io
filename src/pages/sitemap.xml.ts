import { visibleSections } from '../lib/sections';
import { LANGS, url } from '../lib/i18n';

// Pages for search engines, in both languages: home, publications and the sections that have a page.
export async function GET({ site }: { site?: URL }) {
  const paths = ['/', '/publications/', ...[...(await visibleSections())].map((slug) => `/${slug}/`)];
  const urls = LANGS.flatMap((lang) => paths.map((path) => `  <url><loc>${new URL(url(lang, path), site).href}</loc></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}
