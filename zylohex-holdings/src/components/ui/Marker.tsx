import type { ReactNode } from 'react';

interface MarkerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Small outlined chip used to label content status honestly:
 * "Placeholder", "Illustrative", "Conceptual".
 */
export default function Marker({ children, className = '' }: MarkerProps) {
  return (
    <span
      className={`inline-flex items-center rounded-2 border border-royal/35 bg-royal/10 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-royal ${className}`}
    >
      {children}
    </span>
  );
}
