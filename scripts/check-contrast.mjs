// WCAG 2.x contrast check of public/styles.css, once per theme. Text colours need 4.5:1
// against the page background (or the rule's own background); outline colours need 3:1.
// Rules in `@media (prefers-color-scheme: dark)` are the dark theme; rules outside any
// @media, or inside @supports, are the light theme. Other @media blocks are ignored.
import { readFileSync } from 'node:fs';

const CSS = process.env.CSS ?? 'public/styles.css';
const TEXT_MIN = 4.5;
const OUTLINE_MIN = 3;

const HEX = /#(?:[0-9a-f]{3}|[0-9a-f]{6})\b/i;

// Returns [{ theme, selector, decls: [[property, value], ...] }].
const parse = (css, theme) => {
  const rules = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open === -1) break;
    let depth = 1;
    let j = open + 1;
    for (; j < css.length && depth; j++) depth += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0;
    const head = css.slice(i, open).trim();
    const body = css.slice(open + 1, j - 1);
    i = j;
    if (head.startsWith('@media')) {
      parse(body, theme && /prefers-color-scheme:\s*dark/.test(head) ? 'dark' : null).forEach((r) => rules.push(r));
    } else if (head.startsWith('@supports')) {
      parse(body, theme).forEach((r) => rules.push(r));
    } else if (!head.startsWith('@') && theme) {
      const decls = body.split(';').flatMap((d) => {
        const colon = d.indexOf(':');
        if (colon === -1) return [];
        return [[d.slice(0, colon).trim().toLowerCase(), d.slice(colon + 1).replace(/!important/i, '').trim()]];
      });
      rules.push({ theme, selector: head.replace(/\s+/g, ' '), decls });
    }
  }
  return rules;
};

const css = readFileSync(CSS, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = parse(css, 'light');

const channels = (hex) => {
  const h = hex.slice(1);
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  return [0, 2, 4].map((k) => parseInt(full.slice(k, k + 2), 16) / 255);
};
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const hexIn = (value) => value.match(HEX)?.[0].toLowerCase();
const declOf = (rule, ...names) => rule.decls.find(([p]) => names.includes(p))?.[1];

const pages = {};
for (const theme of ['light', 'dark']) {
  const body = rules.filter((r) => r.theme === theme && r.selector.split(',').some((s) => s.trim() === 'body'));
  const value = body.map((r) => declOf(r, 'background', 'background-color')).find((v) => v && hexIn(v));
  if (!value) {
    console.error(`check-contrast: no hex background on the ${theme} body rule`);
    process.exit(1);
  }
  pages[theme] = hexIn(value);
}

const checks = [];
const skipped = [];
for (const rule of rules) {
  const page = pages[rule.theme];
  const own = hexIn(declOf(rule, 'background', 'background-color') ?? '');
  for (const [property, value] of rule.decls) {
    if (property === 'color') {
      const fg = hexIn(value);
      if (fg && value.toLowerCase() === fg) checks.push({ rule, kind: 'text', fg, bg: own ?? page, min: TEXT_MIN });
      else skipped.push(`${rule.theme}  ${rule.selector}  color: ${value}`);
    } else if (property === 'outline' || property === 'outline-color') {
      const fg = hexIn(value);
      if (fg) checks.push({ rule, kind: 'outline', fg, bg: page, min: OUTLINE_MIN });
      else if (property === 'outline-color') skipped.push(`${rule.theme}  ${rule.selector}  outline-color: ${value}`);
    }
  }
}

console.log(`page backgrounds: light ${pages.light}, dark ${pages.dark}`);
console.log('theme  kind     fg      bg       ratio  min  selector');
const failures = [];
for (const { rule, kind, fg, bg, min } of checks) {
  const ratio = contrast(fg, bg);
  const pass = ratio >= min;
  const line = `${rule.theme.padEnd(6)} ${kind.padEnd(8)} ${fg} ${bg} ${ratio.toFixed(2).padStart(6)} ${min.toFixed(1)}  ${rule.selector}`;
  console.log(`${line}${pass ? '' : '  FAIL'}`);
  if (!pass) failures.push(line);
}
if (skipped.length) console.log(`skipped (not a hex colour):\n- ${skipped.join('\n- ')}`);

if (failures.length) {
  console.error(`\n${failures.length} pair(s) below the required ratio:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`check-contrast: OK (${checks.length} pairs, ${skipped.length} skipped)`);
