import { projects } from '@/data/projects';

const PAGE_KEYWORDS = [
  { route: '/about', words: ['about', 'bio', 'who'] },
  { route: '/projects', words: ['project', 'built', 'portfolio'] },
  { route: '/experience', words: ['exp', 'work'] },
  { route: '/tech-stack', words: ['skill', 'tech', 'stack'] },
  { route: '/contact', words: ['contact', 'email', 'hire'] },
  { route: '/gear', words: ['gear'] },
] as const;

/** Lowercase words only, so "DC-Bus?" and "dc bus" match the same way. */
export function toWords(text: string) {
  return ` ${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()} `;
}

/** Projects named in the question. Empty placeholders are skipped. */
export function findProjects(query: string) {
  const words = toWords(query);
  return projects.filter(
    (project) =>
      project.sections &&
      [project.title, ...(project.keywords ?? [])].some((name) => words.includes(toWords(name))),
  );
}

/** Picks the page that answers a question typed in the search field. */
export function getSearchRoute(query: string): string {
  const matches = findProjects(query);
  if (matches.length === 1) return `/projects?project=${matches[0].id}`;
  if (matches.length > 1) return '/projects';

  const text = query.toLowerCase();
  // "Project highlight" opens the first project on the list.
  if (/highlight|featured/.test(text)) return `/projects?project=${projects[0].id}`;

  const page = PAGE_KEYWORDS.find(({ words }) => words.some((word) => text.includes(word)));
  return page?.route ?? `/search?q=${encodeURIComponent(query)}`;
}
