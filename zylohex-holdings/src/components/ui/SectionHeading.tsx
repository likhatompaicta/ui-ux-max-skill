import type { ReactNode } from 'react';

interface SectionHeadingProps {
  /** Small gold overline label, e.g. "Company Overview". */
  overline: string;
  /** Display heading, rendered as h2. */
  title: ReactNode;
  /** Optional supporting paragraph. */
  description?: ReactNode;
  /** Matches the heading id for aria-labelledby wiring. */
  headingId: string;
  className?: string;
}

/**
 * Standard section heading: gold overline marker, Playfair display title,
 * and an optional measured lead paragraph.
 */
export default function SectionHeading({
  overline,
  title,
  description,
  headingId,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="overline-label flex items-center gap-3">
        <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-navy" />
        {overline}
      </p>
      <h2 id={headingId} className="mt-5 font-display text-display-2 text-charcoal">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-measure text-lg leading-relaxed text-slate">{description}</p>
      ) : null}
    </div>
  );
}
