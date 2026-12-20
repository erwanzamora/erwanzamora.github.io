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
    volume: str(e.volume),
    issue: str(e.issue),
    pages: str(e.page),
    doi: str(e.DOI),
    url: str(e.URL),
    note: str(e.note),
  }));
}

/** "Zamora-Medina" and "Zamora Medina" compare equal. */
export const sameName = (a: string, b: string) =>
  a.toLowerCase().replace(/[^a-zÀ-ɏ]/g, '') === b.toLowerCase().replace(/[^a-zÀ-ɏ]/g, '');

export const GROUPS = [
  { type: 'article-journal', title: 'Journal articles' },
  { type: 'paper-conference', title: 'Conference proceedings' },
  { type: 'manuscript', title: 'In preparation' },
] as const;
