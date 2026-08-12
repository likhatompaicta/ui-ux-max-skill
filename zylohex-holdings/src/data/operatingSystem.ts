import type { LensPhase } from '../types';

/**
 * The ZyloHex evaluation framework: twelve lenses in four phases.
 * Presented as an institutional framework, not a feature grid.
 */
export const OPERATING_SYSTEM: LensPhase[] = [
  {
    id: 'understanding',
    phase: 'Phase I',
    title: 'Understanding the business',
    summary: 'Before any number is examined, the nature of the business must be understood.',
    lenses: [
      {
        id: 'market',
        name: 'Market',
        question: 'What is the size, structure, and trajectory of the market, and what forces shape it?',
      },
      {
        id: 'competition',
        name: 'Competition',
        question: 'Who competes, what advantage does each hold, and can this business defend its position?',
      },
      {
        id: 'customers',
        name: 'Customers',
        question: 'Who pays, why do they pay, and how durable is the relationship?',
      },
    ],
  },
  {
    id: 'diligence',
    phase: 'Phase II',
    title: 'Testing the evidence',
    summary: 'The claims of the business are tested against evidence, line by line.',
    lenses: [
      {
        id: 'financials',
        name: 'Financials',
        question: 'Do the accounts reflect the business, and is the quality of earnings durable?',
      },
      {
        id: 'operations',
        name: 'Operations',
        question: 'How is value produced, and how efficient and reliable is the process?',
      },
      {
        id: 'technology',
        name: 'Technology',
        question: 'Is the technology base sound, modern, and aligned with the business model?',
      },
      {
        id: 'legal',
        name: 'Legal',
        question: 'Are contracts, assets, and structures clean, and are obligations understood?',
      },
    ],
  },
  {
    id: 'stewardship',
    phase: 'Phase III',
    title: 'Preparing for ownership',
    summary: 'Ownership begins with the obligation to protect what has been acquired.',
    lenses: [
      {
        id: 'governance',
        name: 'Governance',
        question: 'Are decision rights, oversight, and reporting clear and accountable?',
      },
      {
        id: 'risk',
        name: 'Risk',
        question: 'What could destroy value, and what protections exist against it?',
      },
      {
        id: 'capital-allocation',
        name: 'Capital allocation',
        question: 'How will capital be deployed over time, and who decides?',
      },
    ],
  },
  {
    id: 'growth',
    phase: 'Phase IV',
    title: 'Creating value over time',
    summary: 'Value is created after acquisition, not at it.',
    lenses: [
      {
        id: 'scalability',
        name: 'Scalability',
        question: 'Can the business grow without diluting the advantages that made it valuable?',
      },
      {
        id: 'optionality',
        name: 'Optionality',
        question: 'What future paths does this business keep open, and at what cost?',
      },
    ],
  },
];
