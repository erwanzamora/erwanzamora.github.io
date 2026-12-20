import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { loadBibliography } from './lib/bibliography';

// All editable content lives in ./content. A malformed entry fails the build.

const profile = defineCollection({
  loader: glob({ pattern: 'profile.md', base: './content' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    email: z.string().optional(),
    orcid: z.string().optional(),
    // Usernames, without the leading @.
    gitlab: z.string().optional(),
    github: z.string().optional(),
    bibName: z.string(),
    interests: z.array(z.string()),
    selected: z.array(z.string()),
  }),
});

const project = z.object({
  title: z.string(),
  context: z.string(),
  period: z.coerce.string(),
  question: z.string().min(1),
  method: z.string().min(1),
  // Optional: the Result row is left out until it is written.
  result: z.string().min(1).optional(),
  publications: z.array(z.string()).default([]),
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  order: z.number().default(100),
  // A draft stays out of the site; a section with only drafts has no page.
  draft: z.boolean().default(false),
});

// Files starting with "_" (templates) are ignored.
const research = defineCollection({ loader: glob({ pattern: '[!_]*.md', base: './content/research' }), schema: project });
const pedagogy = defineCollection({ loader: glob({ pattern: '[!_]*.md', base: './content/pedagogy' }), schema: project });
const sideProjects = defineCollection({ loader: glob({ pattern: '[!_]*.md', base: './content/side-projects' }), schema: project });

const publications = defineCollection({
  loader: loadBibliography,
  schema: z.object({
    type: z.string(),
    title: z.string().min(1),
    authors: z.array(z.object({ given: z.string(), family: z.string().min(1) })).min(1),
    year: z.number().int(),
    venue: z.string().optional(),
    volume: z.string().optional(),
    issue: z.string().optional(),
    pages: z.string().optional(),
    doi: z.string().optional(),
    url: z.string().optional(),
    note: z.string().optional(),
  }),
});

const talks = defineCollection({
  loader: file('content/talks.yaml'),
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}$/, 'date must be YYYY-MM'),
    title: z.string(),
    authors: z.string(),
    event: z.string(),
    place: z.string(),
  }),
});

export const collections = { profile, research, pedagogy, sideProjects, publications, talks };
