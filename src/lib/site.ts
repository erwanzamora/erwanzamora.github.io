import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/** Date of the last commit, so that a rebuild of the same commit gives the same pages. */
export const lastUpdated: Date = (() => {
  try {
    return new Date(execSync('git log -1 --format=%cI', { encoding: 'utf8' }).trim());
  } catch {
    return new Date();
  }
})();

/** Short hash of the stylesheet, added to its address so that a new version is not hidden by a cached one. */
export const styleVersion = createHash('sha1').update(readFileSync('public/styles.css')).digest('hex').slice(0, 8);
