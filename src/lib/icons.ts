// Icon shapes for Icon.astro. Brand marks (ORCID, GitLab, GitHub, DOI) come from
// Simple Icons 16.40.0 (CC0); the others are drawn here. Everything but the flags
// takes the colour of the surrounding text.

const fill = (d: string) => `<path fill="currentColor" d="${d}"/>`;
const stroke = (d: string, width = 2) =>
  `<path fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;

export const ICONS = {
  orcid: {
    viewBox: '0 0 24 24',
    body: fill('M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z'),
  },
  gitlab: {
    viewBox: '0 0 24 24',
    body: fill('m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z'),
  },
  github: {
    viewBox: '0 0 24 24',
    body: fill('M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'),
  },
  doi: {
    viewBox: '0 0 24 24',
    body: fill('M24 12c0 6.633-5.367 12-12 12S0 18.633 0 12 5.367 0 12 0s12 5.367 12 12ZM7.588 6.097v4.471c-.663-.925-1.403-1.373-2.406-1.373-2.046 0-3.244 1.441-3.244 3.847 0 2.357 1.325 3.848 3.166 3.848 1.12 0 1.88-.4 2.445-1.325l-.039 1.042h2.045V6.097Zm-1.763 8.942c-1.12 0-1.802-.76-1.802-2.045 0-1.325.682-2.085 1.802-2.085 1.081 0 1.802.76 1.802 2.085 0 1.285-.672 2.045-1.802 2.045Zm12.253-1.948c0-2.172-1.578-3.789-3.906-3.789-2.328 0-3.945 1.695-3.945 3.789 0 2.133 1.578 3.789 3.945 3.789 2.289 0 3.906-1.656 3.906-3.789Zm-2.094-.01c0 1.14-.711 1.89-1.851 1.89-1.139 0-1.851-.75-1.851-1.89 0-1.139.712-1.89 1.851-1.89 1.149 0 1.861.751 1.851 1.89Zm2.6-5.795c0 .633.517 1.227 1.189 1.227.633 0 1.188-.555 1.188-1.227a1.17 1.17 0 0 0-1.188-1.189c-.672 0-1.179.556-1.189 1.189Zm.166 9.341h2.055V9.604H18.75Z'),
  },
  // Open-access padlock: HAL and other open archives.
  open: {
    viewBox: '0 0 24 24',
    body: stroke('M7.5 11.2V7a4.5 4.5 0 0 1 9 0v1.2', 2.4) + stroke('M12 9.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z', 2.4) + '<circle cx="12" cy="15.5" r="2" fill="currentColor"/>',
  },
  mail: { viewBox: '0 0 24 24', body: stroke('M3 5h18v14H3zM3.5 5.5 12 12.5l8.5-7') },
  link: { viewBox: '0 0 24 24', body: stroke('M10 14a4.2 4.2 0 0 0 6 0l3.2-3.2a4.2 4.2 0 0 0-6-6L12 6M14 10a4.2 4.2 0 0 0-6 0l-3.2 3.2a4.2 4.2 0 0 0 6 6L12 18') },
  cite: { viewBox: '0 0 24 24', body: stroke('M6 2.5h8l4 4v15H6zM14 2.5v4h4M9 12h6M9 16h6') },
  'flag-fr': {
    viewBox: '0 0 3 2',
    body: '<path fill="#002395" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ed2939" d="M2 0h1v2H2z"/><path fill="none" stroke="#8a8f97" stroke-width=".06" d="M.03.03h2.94v1.94H.03z"/>',
  },
  'flag-gb': {
    viewBox: '0 0 60 30',
    body: '<path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#c8102e" stroke-width="2" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/>',
  },
} as const;

export type IconName = keyof typeof ICONS;

/** Icon for a link, from its address. */
export const iconFor = (href: string): IconName => {
  const host = href.startsWith('mailto:') ? 'mailto' : (href.match(/^https?:\/\/([^/]+)/)?.[1] ?? '');
  if (host === 'mailto') return 'mail';
  if (host.endsWith('orcid.org')) return 'orcid';
  if (host.endsWith('gitlab.com')) return 'gitlab';
  if (host.endsWith('github.com')) return 'github';
  if (host.endsWith('doi.org')) return 'doi';
  if (/(^|\.)(hal\.science|archives-ouvertes\.fr|arxiv\.org)$/.test(host)) return 'open';
  return 'link';
};
