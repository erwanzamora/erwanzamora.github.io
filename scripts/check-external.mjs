// Checks every external (http/https) link in dist/. Needs network access, so it is not
// part of `npm run build`; links.yml runs it weekly. 401, 403 and 429 only warn (sites
// that block bots); 404, 410, 5xx, network errors and timeouts fail.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = process.env.DIST ?? 'dist';
const CONCURRENCY = 4;
const TIMEOUT_MS = 15000;
const HEADERS = { 'User-Agent': 'erwanzamora.github.io link check' };
const RETRY_WITH_GET = new Set([400, 403, 405]);
const WARN = new Set([401, 403, 429]);

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]);

// url -> pages that contain it (the #fragment is never sent, so it is dropped).
const pagesOf = new Map();
for (const f of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const page = relative(DIST, f);
  for (const [, raw] of readFileSync(f, 'utf8').matchAll(/\s(?:href|src)=["'](https?:\/\/[^"']*)["']/g)) {
    const url = raw.replaceAll('&amp;', '&').split('#')[0];
    if (!pagesOf.has(url)) pagesOf.set(url, new Set());
    pagesOf.get(url).add(page);
  }
}

const request = async (url, method) => {
  const res = await fetch(url, {
    method,
    redirect: 'follow',
    headers: HEADERS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  await res.body?.cancel().catch(() => {});
  return res.status;
};

// HEAD first; retry once with GET when HEAD is refused or fails.
const check = async (url) => {
  let outcome;
  for (const method of ['HEAD', 'GET']) {
    try {
      const status = await request(url, method);
      outcome = { status };
      if (!RETRY_WITH_GET.has(status)) break;
    } catch (e) {
      outcome = { error: e.name === 'TimeoutError' ? 'timeout' : (e.cause?.code ?? e.message) };
    }
  }
  return outcome;
};

const urls = [...pagesOf.keys()].sort();
const queue = [...urls];
const results = new Map();
const worker = async () => {
  for (let url; (url = queue.shift()); ) results.set(url, await check(url));
};
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

let ok = 0;
const warnings = [];
const failures = [];
for (const url of urls) {
  const { status, error } = results.get(url);
  const line = `${String(status ?? error).padEnd(8)} ${url}  (${[...pagesOf.get(url)].join(', ')})`;
  if (status >= 200 && status < 400) ok++;
  else if (WARN.has(status)) warnings.push(line);
  else failures.push(line);
}

if (warnings.length) console.log(`warning (blocks bots?):\n- ${warnings.join('\n- ')}`);
if (failures.length) console.error(`failure:\n- ${failures.join('\n- ')}`);
console.log(`check-external: ${urls.length} URL(s): ${ok} ok, ${warnings.length} warning(s), ${failures.length} failure(s)`);
if (failures.length) process.exit(1);
