import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Marker from '../ui/Marker';
import { PORTFOLIO_POSITIONS } from '../../data/institution';

/**
 * Section 4. Portfolio philosophy.
 * No portfolio companies are asserted: every position is clearly marked as
 * an illustrative conceptual placeholder.
 */
export default function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                headingId="portfolio-heading"
                overline="Portfolio"
                title={
                  <>
                    A portfolio philosophy, <span className="text-royal">not a collection of logos</span>.
                  </>
                }
                description="We take majority positions in exceptional businesses and hold them for the long term. Our portfolio will be disclosed as it is built, and only what is real will be shown."
              />
              <p className="mt-6 max-w-measure text-sm leading-relaxed text-slate">
                ZyloHex Holdings has not yet announced a portfolio. The positions below are conceptual
                placeholders that illustrate how holdings will be presented. They do not represent real
                businesses and must be replaced before production.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              {PORTFOLIO_POSITIONS.map((position, positionIndex) => (
                <Reveal key={position.id} delayMs={positionIndex * 70}>
                  <article className="flex h-full flex-col rounded-8 border border-mist bg-card p-7 transition-colors duration-base hover:border-royal/35">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">
                        {position.sector}
                      </p>
                      <Marker>Illustrative</Marker>
                    </div>
                    <h3 className="mt-5 font-display text-xl leading-snug text-charcoal">{position.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{position.note}</p>
                    <details className="mt-5 border-t border-mist pt-4">
                      <summary className="flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-royal transition-colors duration-base hover:text-navy">
                        <span>How we would own this business</span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3">
                          <path d="M3 6 L8 11 L13 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-slate">
                        Majority ownership, board representation, capital for growth, and a reporting
                        framework agreed with management. To be confirmed when the portfolio is built.
                      </p>
                    </details>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
