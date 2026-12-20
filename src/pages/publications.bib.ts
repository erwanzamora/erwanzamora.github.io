import { readFile } from 'node:fs/promises';
import { BIB_FILE } from '../lib/bibliography';

// Publishes the BibTeX source as-is.
export async function GET() {
  return new Response(await readFile(BIB_FILE, 'utf8'));
}
