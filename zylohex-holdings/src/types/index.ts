/**
 * Shared domain types for the ZyloHex Holdings site.
 * All rendered content is typed through these interfaces.
 */

export type NavKind = 'section' | 'route';

export interface NavDestination {
  /** Stable identifier. */
  id: string;
  /** Accessible label. May differ from the visible label. */
  label: string;
  /** Visible label. */
  visibleLabel: string;
  /** "#section-id" for same-page sections, "#/route" for interior pages. */
  target: string;
  kind: NavKind;
}

export interface Industry {
  id: string;
  name: string;
  /** Editorial grouping used by the interactive filter. */
  category: 'Industrial' | 'Digital' | 'Essential Services';
  /** One-line scope statement shown when collapsed. */
  scope: string;
  /** Two to three sentences shown when expanded. */
  description: string;
  /** How ZyloHex thinks about the sector. */
  approach: string;
}

export interface Principle {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface Lens {
  id: string;
  name: string;
  /** The evaluation question the lens asks. */
  question: string;
}

export interface LensPhase {
  id: string;
  phase: string;
  title: string;
  summary: string;
  lenses: Lens[];
}

export interface Publication {
  id: string;
  title: string;
  kind: string;
  abstract: string;
  status: 'Conceptual';
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface PortfolioPosition {
  id: string;
  name: string;
  sector: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
