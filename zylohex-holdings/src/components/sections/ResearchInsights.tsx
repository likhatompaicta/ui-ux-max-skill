import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Marker from '../ui/Marker';
import NewsletterSignup from '../ui/NewsletterSignup';
import { PUBLICATIONS } from '../../data/publications';

/**
 * Section 8. Research and insights.
 * Publication previews in an editorial list. Every entry is clearly marked
 * conceptual: no published research is asserted.
 */
export default function ResearchInsights() {
  return (
    <section id="research" aria-labelledby="research-heading" className="py-section">
      <Container>
        <Reveal>
          <SectionHeading
            headingId="research-heading"
            overline="Research &amp; Insights"
            title={
              <>
                Knowledge is the first <span className="text-royal">investment</span>.
              </>
            }
            description="We publish white papers, industry analysis, market intelligence, and an annual review. Publications listed here are conceptual placeholders: they will be authored and released before production."
          />
        </Reveal>

        <div className="mt-14 max-w-5xl">
          {PUBLICATIONS.map((publication, publicationIndex) => (
            <Reveal key={publication.id} delayMs={publicationIndex * 60}>
              <article className="grid gap-4 border-t border-mist py-9 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <Marker>Conceptual</Marker>
                  <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-slate">
                    {publication.kind}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl text-charcoal">{publication.title}</h3>
                  <p className="mt-3 max-w-measure text-sm leading-relaxed text-slate">
                    {publication.abstract}
                  </p>
                  <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate">
                    Status: not yet published
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
          <div aria-hidden="true" className="border-t border-mist" />
        </div>

        <div className="max-w-5xl">
          <NewsletterSignup />
        </div>
      </Container>
    </section>
  );
}
