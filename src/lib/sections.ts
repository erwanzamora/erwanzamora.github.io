import { getCollection } from 'astro:content';

// Project sections. A section with no published entry gets neither a page nor a menu link,
// unless it is marked `building`: it then shows an "under construction" page.
export const SECTIONS = [
  {
    slug: 'research', collection: 'research', label: 'research', building: false,
    description: { en: 'Research projects: question, method and result.', fr: 'Projets de recherche : question, méthode et résultat.' },
  },
  {
    slug: 'pedagogy', collection: 'pedagogy', label: 'pedagogy', building: false,
    description: { en: 'Teaching tools and material.', fr: 'Outils et supports d’enseignement.' },
  },
  {
    slug: 'side-projects', collection: 'sideProjects', label: 'sideProjects', building: true,
    description: { en: 'Small tools and utilities.', fr: 'Petits outils et utilitaires.' },
  },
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

/** Sections that get a page: with at least one published entry or course, or under construction. */
export const shownSections = async () => {
  const shown = [];
  for (const section of SECTIONS) {
    const content = await sectionContent(section);
    if (content.entries.length + content.courses.length > 0 || section.building) shown.push({ section, ...content });
  }
  return shown;
};

/** Slugs of the sections that get a page. */
export const visibleSections = async () => new Set((await shownSections()).map((s) => s.section.slug));
