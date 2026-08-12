import { useState } from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import IndustryCard from './IndustryCard';
import { INDUSTRIES } from '../../data/industries';

type FilterValue = 'All' | 'Industrial' | 'Digital' | 'Essential Services';

const FILTERS: FilterValue[] = ['All', 'Industrial', 'Digital', 'Essential Services'];

/**
 * Section 5. The twelve industries under consideration.
 * Expandable, keyboard accessible cards in an editorial grid with an
 * interactive category filter.
 */
export default function Industries() {
  const [filter, setFilter] = useState<FilterValue>('All');

  const visible = filter === 'All' ? INDUSTRIES : INDUSTRIES.filter((industry) => industry.category === filter);

  return (
    <section id="industries" aria-labelledby="industries-heading" className="border-t border-mist/60 bg-light py-section">
      <Container>
        <Reveal>
          <SectionHeading
            headingId="industries-heading"
            overline="Industries"
            title={
              <>
                Twelve industries. <span className="text-royal">One standard.</span>
              </>
            }
            description="We study businesses where essential value is created and durable demand exists. Every sector receives the same disciplined evaluation; no sector is entered casually."
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 flex flex-wrap items-center gap-3" role="group" aria-label="Filter industries by category">
            {FILTERS.map((value) => {
              const count = value === 'All' ? INDUSTRIES.length : INDUSTRIES.filter((i) => i.category === value).length;
              const isActive = filter === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(value)}
                  className={`rounded-pill border px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-base ${
                    isActive
                      ? 'border-navy bg-navy text-paper'
                      : 'border-mist bg-card text-slate hover:border-royal hover:text-royal'
                  }`}
                >
                  {value}
                  <span aria-hidden="true" className="ml-2 opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <p aria-live="polite" className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
          Showing {visible.length} of {INDUSTRIES.length} industries
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((industry, industryIndex) => (
            <Reveal key={industry.id} delayMs={(industryIndex % 3) * 60}>
              <IndustryCard industry={industry} index={industryIndex} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
