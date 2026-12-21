// Runs after `astro build`. Fails if a page outside /simulation/ ships JavaScript,
// or if an internal link or #anchor points nowhere. Prints the size of each page.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = process.env.DIST ?? 'dist';
const BASE = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
const JS_ALLOWED = /^(fr\/)?simulation\//;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]);

const files = walk(DIST).map((f) => relative(DIST, f));
const errors = [];

for (const f of files) {
  if (/\.(m?js)$/.test(f) && !JS_ALLOWED.test(f)) errors.push(`JavaScript file outside simulation/: ${f}`);
}

const html = files.filter((f) => f.endsWith('.html'));
const idsOf = (f) => new Set([...readFileSync(join(DIST, f), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

const resolve = (from, target) => {
  let path = target;
  if (path.startsWith('/')) {
    if (BASE && !path.startsWith(BASE + '/')) return null;
    path = path.slice(BASE.length + 1);
  } else {
    path = join(dirname(from), path);
  }
  if (path === '' || path === '.' || path.endsWith('/')) path = join(path, 'index.html');
  else if (!extname(path) && existsSync(join(DIST, path)) && statSync(join(DIST, path)).isDirectory()) path = join(path, 'index.html');
  return path;
};

for (const f of html) {
  const text = readFileSync(join(DIST, f), 'utf8');
  if (!JS_ALLOWED.test(f)) {
    if (/<script\b/i.test(text)) errors.push(`<script> in ${f}`);
    if (/modulepreload/i.test(text)) errors.push(`modulepreload in ${f}`);
    if (/\son[a-z]+\s*=/i.test(text)) errors.push(`inline event handler in ${f}`);
  }
  for (const [, url] of text.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|data:|\/\/)/.test(url)) continue;
    const [beforeHash, hash] = url.split('#');
    const pathPart = beforeHash.split('?')[0];
    const target = pathPart === '' ? f : resolve(f, pathPart);
    if (target === null || !existsSync(join(DIST, target))) {
      errors.push(`${f}: broken link ${url}`);
    } else if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) {
      errors.push(`${f}: missing anchor ${url}`);
    }
  }
}

console.log('\npage                               HTML bytes   gzip');
for (const f of html.sort()) {
  const buf = readFileSync(join(DIST, f));
  console.log(`${f.padEnd(34)} ${String(buf.length).padStart(10)} ${String(gzipSync(buf).length).padStart(6)}`);
}
const css = readFileSync(join(DIST, 'styles.css'));
console.log(`${'styles.css (shared)'.padEnd(34)} ${String(css.length).padStart(10)} ${String(gzipSync(css).length).padStart(6)}`);
console.log(`JavaScript files: ${files.filter((f) => /\.m?js$/.test(f)).length}`);

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('check-dist: OK (no JavaScript outside simulation/, internal links and anchors resolve)');
