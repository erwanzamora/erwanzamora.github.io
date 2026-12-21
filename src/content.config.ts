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
    // Shown as plain text, never as a link, so write it for humans: "name at domain dot fr".
    email: z.string().refine((v) => !v.includes('@'), 'write the address as "name at domain dot fr"').optional(),
    orcid: z.string().optional(),
    // Usernames, without the leading @.
    gitlab: z.string().optional(),
    github: z.string().optional(),
    // Other profiles (HAL, Google Scholar, personal site…), shown after GitHub.
    links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    // Optional portrait in public/; width and height in pixels of the file.
    photo: z.object({ src: z.string(), alt: z.string(), width: z.number().int(), height: z.number().int() }).optional(),
    bibName: z.string(),
    interests: z.array(z.string()),
    selected: z.array(z.string()),
    fr: z.object({ role: z.string(), interests: z.array(z.string()) }).partial().optional(),
  }),
});

// French text of the home page (the body of profile.fr.md).
const profileFr = defineCollection({ loader: glob({ pattern: 'profile.fr.md', base: './content' }), schema: z.object({}) });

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
  // Optional picture or short video, files in public/ (video: MP4 first, then WebM for old Firefox).
  media: z.object({
    poster: z.string(),
    video: z.array(z.object({ src: z.string(), type: z.string() })).default([]),
    width: z.number().int(),
    height: z.number().int(),
  }).optional(),
  // Text under the picture or video; say what it shows.
  caption: z.string().optional(),
  // A draft stays out of the site; a section with only drafts has no page.
  draft: z.boolean().default(false),
  // French text; a field left out falls back to the English one.
  fr: z.object({
    title: z.string(), context: z.string(), period: z.string(),
    question: z.string(), method: z.string(), result: z.string(), caption: z.string(),
  }).partial().optional(),
});

// Templates (_template.md) are loaded as drafts: the schema keeps them valid and they never show.
const research = defineCollection({ loader: glob({ pattern: '*.md', base: './content/research' }), schema: project });
const pedagogy = defineCollection({ loader: glob({ pattern: '*.md', base: './content/pedagogy' }), schema: project });
const sideProjects = defineCollection({ loader: glob({ pattern: '*.md', base: './content/side-projects' }), schema: project });

const courses = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/courses' }),
  schema: z.object({
    title: z.string(),
    institution: z.string(),
    level: z.string(),
    year: z.coerce.string(),
    hours: z.string().optional(),
    role: z.string().optional(),
    description: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
    fr: z.object({ title: z.string(), level: z.string(), hours: z.string(), role: z.string(), description: z.string() }).partial().optional(),
  }),
});

const publications = defineCollection({
  loader: loadBibliography,
  schema: z.object({
    type: z.string(),
    title: z.string().min(1),
    authors: z.array(z.object({ given: z.string(), family: z.string().min(1) })).min(1),
    year: z.number().int(),
    venue: z.string().optional(),
    publisher: z.string().optional(),
    language: z.string().optional(),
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
    slides: z.string().url().optional(),
    fr: z.object({ event: z.string(), place: z.string() }).partial().optional(),
  }),
});

export const collections = { profile, profileFr, research, pedagogy, courses, sideProjects, publications, talks };
