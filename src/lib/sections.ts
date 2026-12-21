import { getCollection } from 'astro:content';

// Project sections. A section with no published entry gets neither a page nor a menu link.
export const SECTIONS = [
  { slug: 'research', collection: 'research', title: 'Research', description: 'Research projects: question, method and result.' },
  { slug: 'pedagogy', collection: 'pedagogy', title: 'Pedagogy', description: 'Teaching tools and material.' },
  { slug: 'side-projects', collection: 'sideProjects', title: 'Side Projects', description: 'Small tools and utilities.' },
] as const;

export type Section = (typeof SECTIONS)[number];

// Entries marked `draft: true` stay out of the build.
export const publishedEntries = async (collection: Section['collection'] | 'courses') =>
  (await getCollection(collection, (entry) => !entry.data.draft)).sort((a, b) => a.data.order - b.data.order);

/** Projects of a section, plus the courses on the Pedagogy page. */
export const sectionContent = async (section: Section) => ({
  entries: await publishedEntries(section.collection),
  courses: section.slug === 'pedagogy' ? await publishedEntries('courses') : [],
});
