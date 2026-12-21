import { readFile } from 'node:fs/promises';
import { Cite } from '@citation-js/core';
import '@citation-js/plugin-bibtex';

export const BIB_FILE = 'content/publications.bib';

export interface Author {
  given: string;
  family: string;
}

const str = (v: unknown) => (v === undefined || v === null || v === '' ? undefined : String(v));

/** Reads the BibTeX file and returns one plain object per entry (CSL field names simplified). */
export async function loadBibliography() {
  const text = await readFile(BIB_FILE, 'utf8');
  return new Cite(text).data.map((e: any) => ({
    id: e['citation-key'] ?? e.id,
    type: e.type,
    title: e.title,
    authors: (e.author ?? []).map((a: any) => ({ given: a.given ?? '', family: a.family ?? a.literal ?? '' })),
    year: e.issued?.['date-parts']?.[0]?.[0],
    venue: str(e['container-title']),
    publisher: str(e.publisher),
    language: str(e.language),
    volume: str(e.volume),
    issue: str(e.issue),
    pages: str(e.page),
    doi: str(e.DOI),
    url: str(e.URL),
    note: str(e.note),
  }));
}

/** Source text of each entry, for the per-entry .bib files. */
export async function rawEntries() {
  const text = await readFile(BIB_FILE, 'utf8');
  const starts = [...text.matchAll(/^@\w+\s*\{\s*([^,\s]+)\s*,/gm)];
  return starts.map((m, i) => ({ key: m[1], text: text.slice(m.index, starts[i + 1]?.index).trim() + '\n' }));
}

/** "Zamora-Medina" and "Zamora Medina" compare equal. */
export const sameName = (a: string, b: string) =>
  a.toLowerCase().replace(/[^a-zÀ-ɏ]/g, '') === b.toLowerCase().replace(/[^a-zÀ-ɏ]/g, '');

export const GROUPS = [
  { type: 'article-journal', title: 'Journal articles' },
  { type: 'paper-conference', title: 'Conference proceedings' },
  { type: 'thesis', title: 'Thesis' },
  { type: 'manuscript', title: 'In preparation' },
] as const;
