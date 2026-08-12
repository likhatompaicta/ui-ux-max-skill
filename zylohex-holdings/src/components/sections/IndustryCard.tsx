import { useState } from 'react';
import type { Industry } from '../../types';

interface IndustryCardProps {
  industry: Industry;
  index: number;
}

/**
 * One expandable industry card.
 * Follows the WAI-ARIA disclosure pattern: a semantic button controls an
 * associated region; state is never communicated by colour alone.
 */
export default function IndustryCard({ industry, index }: IndustryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `industry-${industry.id}-panel`;
  const buttonId = `industry-${industry.id}-button`;

  return (
    <article className="flex flex-col rounded-8 border border-mist bg-card transition-colors duration-base hover:border-royal/35">
      <h3 className="contents">
        <button
          type="button"
          id={buttonId}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((current) => !current)}
          className="flex w-full items-start gap-5 rounded-8 p-6 text-left md:p-7"
        >
          <span aria-hidden="true" className="pt-0.5 font-display text-base text-royal">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="flex-1">
            <span className="block font-display text-lg text-charcoal md:text-xl">{industry.name}</span>
            <span className="mt-1.5 block text-sm text-slate">{industry.scope}</span>
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className={`mt-1 h-3.5 w-3.5 shrink-0 text-royal transition-transform duration-base ${
              expanded ? 'rotate-180' : ''
            }`}
          >
            <path d="M3 6 L8 11 L13 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded} className="px-6 pb-7 md:px-7">
        <div className="border-t border-mist pt-5">
          <p className="text-sm leading-relaxed text-charcoal/75">{industry.description}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate">
            <span className="font-semibold uppercase tracking-[0.14em] text-royal">How we think: </span>
            {industry.approach}
          </p>
        </div>
      </div>
    </article>
  );
}
