export interface FrameworkQuestion {
  id: string;
  statement: string;
}

export interface FrameworkResult {
  minimum: number;
  verdict: string;
  detail: string;
}

/**
 * The "test the framework" exercise. Conceptual and clearly labeled in the
 * UI: it illustrates how the evaluation framework weighs evidence and is
 * not investment advice.
 */
export const FRAMEWORK_QUESTIONS: FrameworkQuestion[] = [
  {
    id: 'advantage',
    statement: 'The business holds a durable advantage that competitors find hard to match.',
  },
  {
    id: 'customers',
    statement: 'Customers depend on it, stay for years, and would resist switching.',
  },
  {
    id: 'balance-sheet',
    statement: 'The balance sheet can absorb a difficult year without strain.',
  },
  {
    id: 'operations',
    statement: 'Operations are efficient, documented, and repeatable without the founders.',
  },
  {
    id: 'owners',
    statement: 'The owners think in decades, measure carefully, and speak plainly.',
  },
  {
    id: 'risk',
    statement: 'The material risks are understood, priced, and manageable under stress.',
  },
];

export const FRAMEWORK_RESULTS: FrameworkResult[] = [
  {
    minimum: 6,
    verdict: 'Strong alignment',
    detail:
      'The profile resembles the businesses we seek. Further diligence would begin with evidence, not assumptions.',
  },
  {
    minimum: 4,
    verdict: 'Partial alignment',
    detail:
      'Several material questions remain open. We would require deeper diligence before any capital is committed.',
  },
  {
    minimum: 0,
    verdict: 'Outside our standards',
    detail:
      'The profile does not match the framework. The disciplined answer is to decline and wait for a better fit.',
  },
];
