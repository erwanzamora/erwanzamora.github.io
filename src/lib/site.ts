import { execSync } from 'node:child_process';

/** Date of the last commit, so that a rebuild of the same commit gives the same pages. */
export const lastUpdated: Date = (() => {
  try {
    return new Date(execSync('git log -1 --format=%cI', { encoding: 'utf8' }).trim());
  } catch {
    return new Date();
  }
})();
