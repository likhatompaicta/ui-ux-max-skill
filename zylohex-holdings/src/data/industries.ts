import type { Industry } from '../types';

/**
 * The twelve industries ZyloHex Holdings considers.
 * Descriptive copy only. No statistics, no claims of activity.
 */
export const INDUSTRIES: Industry[] = [
  {
    id: 'construction',
    category: 'Industrial',
    name: 'Construction',
    scope: 'Civil and commercial construction',
    description:
      'We consider construction businesses with strong engineering records, disciplined project management, and long-standing client relationships. Our interest lies in operators that manage risk on site and deliver on schedule.',
    approach: 'We favour businesses with repeat customers, controlled balance sheets, and a culture of safety.',
  },
  {
    id: 'infrastructure',
    category: 'Industrial',
    name: 'Infrastructure',
    scope: 'Long-lived assets and essential services',
    description:
      'Infrastructure assets provide essential services with durable demand. We evaluate concession quality, regulatory stability, and the operator\u2019s ability to maintain assets over decades.',
    approach: 'We are long-term owners of critical systems, not traders of assets.',
  },
  {
    id: 'technology',
    category: 'Digital',
    name: 'Technology',
    scope: 'Software, systems, and data',
    description:
      'We look for technology businesses with durable market positions, recurring revenue, and engineering cultures that reward long-term thinking. We avoid businesses dependent on fashion.',
    approach: 'We assess technology for its ability to compound, not its ability to attract attention.',
  },
  {
    id: 'artificial-intelligence',
    category: 'Digital',
    name: 'Artificial Intelligence',
    scope: 'Applied intelligence in industry',
    description:
      'Applied artificial intelligence is becoming a capability of every serious business. We invest in businesses that use data and models to solve meaningful problems in their own industries.',
    approach: 'We favour practical applications with measurable value over speculative research.',
  },
  {
    id: 'manufacturing',
    category: 'Industrial',
    name: 'Manufacturing',
    scope: 'Precision and process',
    description:
      'Manufacturing businesses reward those who respect process. We seek operators with strong engineering depth, efficient production systems, and relationships built over years.',
    approach: 'We value capital discipline in an industry where small errors compound.',
  },
  {
    id: 'energy',
    category: 'Essential Services',
    name: 'Energy',
    scope: 'Energy security and transition',
    description:
      'Reliable, affordable, and increasingly clean energy is a foundation of modern economies. We evaluate assets on technical quality, regulatory position, and long-term demand.',
    approach: 'We take a patient view of energy markets and avoid short-term speculation.',
  },
  {
    id: 'logistics',
    category: 'Essential Services',
    name: 'Logistics',
    scope: 'The systems that move goods',
    description:
      'Logistics connects producers with markets. We consider operators with dense networks, disciplined cost control, and technology that improves reliability.',
    approach: 'We support networks that compound in value as they grow.',
  },
  {
    id: 'agriculture',
    category: 'Essential Services',
    name: 'Agriculture',
    scope: 'Land, science, and supply',
    description:
      'Agriculture combines land stewardship with applied science. We are interested in businesses that improve yields, protect soil, and strengthen rural communities.',
    approach: 'We measure success in harvests, not in quarters.',
  },
  {
    id: 'healthcare',
    category: 'Essential Services',
    name: 'Healthcare',
    scope: 'Care, quality, and access',
    description:
      'Healthcare businesses carry a particular responsibility. We consider providers and suppliers with strong clinical governance, clear ethics, and a record of reliable service.',
    approach: 'Quality of care is a non-negotiable condition of ownership.',
  },
  {
    id: 'financial-services',
    category: 'Digital',
    name: 'Financial Services',
    scope: 'Trust and precision',
    description:
      'Financial services run on trust. We consider institutions with conservative risk cultures, clear governance, and balance sheets built to withstand stress.',
    approach: 'We prefer steady institutions to exciting ones.',
  },
  {
    id: 'property',
    category: 'Industrial',
    name: 'Property',
    scope: 'Buildings and long horizons',
    description:
      'Property rewards patient capital. We evaluate locations, tenants, and asset quality with a horizon measured in decades, not cycles.',
    approach: 'We hold assets that grow in quality and value over time.',
  },
  {
    id: 'education',
    category: 'Essential Services',
    name: 'Education',
    scope: 'Capability across generations',
    description:
      'Education is the deepest form of compounding. We consider institutions with strong academic records, sound governance, and a commitment to student outcomes.',
    approach: 'We invest in learning because knowledge compounds.',
  },
];
