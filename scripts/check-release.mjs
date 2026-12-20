// Run before deploying: fails while the built site still contains "TODO" placeholders.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]);

const hits = walk('dist')
  .filter((f) => f.endsWith('.html'))
  .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/TODO[^<]*/g)].map((m) => `${f}: ${m[0].trim()}`));

if (hits.length) {
  console.error(`${hits.length} placeholder(s) left:\n- ${hits.join('\n- ')}`);
  process.exit(1);
}
console.log('check-release: OK, no placeholders left');
