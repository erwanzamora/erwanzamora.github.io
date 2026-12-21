// English pages live at the root, French pages under /fr/ with the same paths.
export type Lang = 'en' | 'fr';

export const LANGS: Lang[] = ['en', 'fr'];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Address of a page in a language, e.g. url('fr', '/research/') → /fr/research/. */
export const url = (lang: Lang, path: string) => `${base}${lang === 'fr' ? '/fr' : ''}${path}`;

/** Page path without the base and the language prefix, e.g. /fr/research/ → /research/. */
export const pagePath = (pathname: string) => {
  const path = pathname.slice(base.length) || '/';
  return path === '/fr' || path.startsWith('/fr/') ? path.slice(3) || '/' : path;
};

/** Entry data with its French fields (an optional `fr` object) laid over the English ones. */
export const localise = <T extends { fr?: object }>(data: T, lang: Lang): T =>
  lang === 'fr' && data.fr ? { ...data, ...data.fr } : data;

export const monthYear = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const UI = {
  en: {
    skip: 'Skip to content',
    mainNav: 'Main',
    research: 'Research',
    publications: 'Publications',
    pedagogy: 'Pedagogy',
    sideProjects: 'Side Projects',
    simulation: 'Simulation',
    otherLang: 'Français',
    updated: 'Last updated',
    legal: 'Legal notice',
    links: 'Links',
    email: 'Email',
    interests: 'Research interests',
    selected: 'Selected publications',
    allPubs: 'All publications and talks',
    question: 'Question',
    method: 'Method',
    result: 'Result',
    relatedPubs: 'Publications:',
    courses: 'Courses',
    building: 'Building…',
    buildingText: 'This page is under construction.',
    pubsDescription: 'Journal articles, conference proceedings and talks.',
    pubsLead: 'Also available as a',
    bibFile: 'BibTeX file',
    talks: 'Talks',
    slides: 'Slides',
    phdThesis: 'PhD thesis',
    unpublished: 'Unpublished',
    groups: {
      'article-journal': 'Journal articles',
      'paper-conference': 'Conference proceedings',
      thesis: 'Thesis',
      manuscript: 'In preparation',
      other: 'Other',
    },
    notes: { 'In preparation': 'In preparation' } as Record<string, string>,
    shareAlt: 'lattice Boltzmann methods on GPU for real-time aerodynamics',
  },
  fr: {
    skip: 'Aller au contenu',
    mainNav: 'Principal',
    research: 'Recherche',
    publications: 'Publications',
    pedagogy: 'Pédagogie',
    sideProjects: 'Projets personnels',
    simulation: 'Simulation',
    otherLang: 'English',
    updated: 'Mis à jour en',
    legal: 'Mentions légales',
    links: 'Liens',
    email: 'Courriel',
    interests: 'Thèmes de recherche',
    selected: 'Publications choisies',
    allPubs: 'Toutes les publications et communications',
    question: 'Question',
    method: 'Méthode',
    result: 'Résultat',
    relatedPubs: 'Publications :',
    courses: 'Enseignements',
    building: 'En construction…',
    buildingText: 'Cette page est en cours de préparation.',
    pubsDescription: 'Articles de revue, actes de conférence et communications.',
    pubsLead: 'Aussi disponibles sous forme de',
    bibFile: 'fichier BibTeX',
    talks: 'Communications',
    slides: 'Diapositives',
    phdThesis: 'Thèse de doctorat',
    unpublished: 'Non publié',
    groups: {
      'article-journal': 'Articles de revue',
      'paper-conference': 'Actes de conférence',
      thesis: 'Thèse',
      manuscript: 'En préparation',
      other: 'Autres',
    },
    notes: { 'In preparation': 'En préparation' } as Record<string, string>,
    shareAlt: 'méthodes de Boltzmann sur réseau sur GPU pour l’aérodynamique en temps réel',
  },
} as const;
