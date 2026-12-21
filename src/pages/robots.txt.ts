// Search engines are welcome; AI and dataset crawlers are not (text and data mining is
// reserved, see the legal notice and /.well-known/tdmrep.json). robots.txt is a request,
// not a lock: GitHub Pages cannot refuse a crawler that ignores it.
const AI_CRAWLERS = [
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'CCBot', 'Google-Extended', 'GoogleOther', 'Applebot-Extended', 'Bytespider', 'Meta-ExternalAgent',
  'Meta-ExternalFetcher', 'FacebookBot', 'PerplexityBot', 'Perplexity-User', 'Amazonbot', 'cohere-ai',
  'cohere-training-data-crawler', 'Diffbot', 'AI2Bot', 'Ai2Bot-Dolma', 'Omgilibot', 'Timpibot', 'ImagesiftBot',
  'YouBot', 'MistralAI-User', 'DuckAssistBot', 'PanguBot', 'Kangaroo Bot', 'Webzio-Extended', 'img2dataset',
];

export function GET({ site }: { site?: URL }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const blocked = AI_CRAWLERS.map((bot) => `User-agent: ${bot}`).join('\n');
  return new Response(`${blocked}\nDisallow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}sitemap.xml`, site).href}\n`);
}
