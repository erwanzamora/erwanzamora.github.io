// Lets every crawler in and points to the sitemap.
export function GET({ site }: { site?: URL }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}sitemap.xml`, site).href}\n`);
}
