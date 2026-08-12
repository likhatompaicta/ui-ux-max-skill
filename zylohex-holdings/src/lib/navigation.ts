import type { NavDestination } from '../types';

/**
 * Single source of truth for navigation.
 * Primary destinations map to homepage sections; utility destinations map
 * to sections, interior placeholder routes, or the search dialog.
 */
export const PRIMARY_NAV: NavDestination[] = [
  { id: 'about', label: 'About', visibleLabel: 'About', target: '#overview', kind: 'section' },
  { id: 'vision', label: 'Vision', visibleLabel: 'Vision', target: '#vision', kind: 'section' },
  { id: 'portfolio', label: 'Portfolio', visibleLabel: 'Portfolio', target: '#portfolio', kind: 'section' },
  { id: 'industries', label: 'Industries', visibleLabel: 'Industries', target: '#industries', kind: 'section' },
  {
    id: 'philosophy',
    label: 'Investment Philosophy',
    visibleLabel: 'Philosophy',
    target: '#philosophy',
    kind: 'section',
  },
  { id: 'research', label: 'Research', visibleLabel: 'Research', target: '#research', kind: 'section' },
  {
    id: 'sustainability',
    label: 'Sustainability',
    visibleLabel: 'Sustainability',
    target: '#sustainability',
    kind: 'section',
  },
  {
    id: 'investor-relations',
    label: 'Investor Relations',
    visibleLabel: 'Investor Relations',
    target: '#investor-relations',
    kind: 'section',
  },
  { id: 'contact', label: 'Contact', visibleLabel: 'Contact', target: '#contact', kind: 'section' },
];

export const UTILITY_NAV: NavDestination[] = [
  { id: 'search', label: 'Search', visibleLabel: 'Search', target: 'search', kind: 'section' },
  { id: 'news', label: 'News', visibleLabel: 'News', target: '#/news', kind: 'route' },
  { id: 'careers', label: 'Careers', visibleLabel: 'Careers', target: '#careers', kind: 'section' },
  { id: 'governance', label: 'Governance', visibleLabel: 'Governance', target: '#/governance', kind: 'route' },
];

/** Section ids observed for the active-navigation indicator. */
export const SECTION_IDS = [
  'overview',
  'vision',
  'portfolio',
  'industries',
  'philosophy',
  'operating-system',
  'research',
  'sustainability',
  'leadership',
  'careers',
  'investor-relations',
  'contact',
] as const;

/** All destinations, used for the search index and the sitemap-style lists. */
export const ALL_DESTINATIONS: NavDestination[] = [
  { id: 'home', label: 'Home', visibleLabel: 'Home', target: '#home', kind: 'section' },
  ...PRIMARY_NAV,
  ...UTILITY_NAV,
];

export function scrollToSection(id: string): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

/**
 * Shared click handler for section links. Prevents a dead click when the
 * hash is already set (no hashchange event fires) and closes overlays that
 * lock body scroll before scrolling.
 */
export function handleSectionLinkClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  destination: NavDestination,
): void {
  if (destination.kind !== 'section') {
    return;
  }
  const id = destination.target.replace(/^#/, '');
  event.preventDefault();
  if (window.location.hash === destination.target) {
    scrollToSection(id);
  } else {
    window.location.hash = destination.target;
  }
}
