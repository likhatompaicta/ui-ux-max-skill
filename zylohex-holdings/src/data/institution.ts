import type { Leader, PortfolioPosition, FaqItem } from '../types';

/**
 * Leadership profiles. All are fictional and clearly marked as illustrative.
 * They must be replaced with verified biographies before production.
 */
export const LEADERS: Leader[] = [
  {
    id: 'elena-voss',
    name: 'Elena Voss',
    role: 'Chair and Chief Executive',
    bio: 'Elena has spent her career building and leading industrial businesses across three continents. She chairs the board and leads the institution\u2019s long-term strategy. Illustrative profile.',
    initials: 'EV',
  },
  {
    id: 'marcus-hale',
    name: 'Marcus Hale',
    role: 'Chief Investment Officer',
    bio: 'Marcus leads capital allocation and the evaluation framework. His background spans institutional investing and corporate finance. Illustrative profile.',
    initials: 'MH',
  },
  {
    id: 'adaeze-okafor',
    name: 'Adaeze Okafor',
    role: 'Chief Operating Officer',
    bio: 'Adaeze leads operations, governance, and the development of the businesses we own. Her background is in engineering and operations leadership. Illustrative profile.',
    initials: 'AO',
  },
];

/**
 * Portfolio positions. All are conceptual placeholders and are clearly
 * labelled as such in the UI. No real businesses are depicted.
 */
export const PORTFOLIO_POSITIONS: PortfolioPosition[] = [
  {
    id: 'meridian-civil',
    name: 'Meridian Civil Construction',
    sector: 'Construction',
    note: 'Civil construction and major project delivery. Illustrative position.',
  },
  {
    id: 'atlas-grid',
    name: 'Atlas Grid Systems',
    sector: 'Technology',
    note: 'Software and control systems for critical infrastructure. Illustrative position.',
  },
  {
    id: 'northgate-logistics',
    name: 'Northgate Logistics',
    sector: 'Logistics',
    note: 'Regional freight and distribution networks. Illustrative position.',
  },
  {
    id: 'vellum-energy',
    name: 'Vellum Energy Services',
    sector: 'Energy',
    note: 'Operations and maintenance for energy assets. Illustrative position.',
  },
];

/**
 * Frequently asked questions for the Investor Relations section.
 * Answers are placeholder text and must be verified before production.
 */
export const IR_FAQS: FaqItem[] = [
  {
    id: 'public-company',
    question: 'Is ZyloHex Holdings a public company?',
    answer:
      'No. ZyloHex Holdings is a fictional enterprise created for demonstration purposes. In production, this answer must be replaced with the verified corporate status of the institution.',
  },
  {
    id: 'dividend-policy',
    question: 'What is the dividend policy?',
    answer:
      'Placeholder. A dividend policy has not been published. Any dividend information will be documented here before production.',
  },
  {
    id: 'contact-ir',
    question: 'How can I contact the investor relations team?',
    answer:
      'Use the contact form on this page. In production, enquiries are routed to the verified investor relations contact channel.',
  },
];
