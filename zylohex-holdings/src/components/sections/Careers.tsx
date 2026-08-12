import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

const CAREER_VALUES = [
  { title: 'Learning', text: 'Every person is expected to study their craft for life, and the institution pays for that study.' },
  { title: 'Ownership', text: 'People here think and act as owners, because they are developed to become owners.' },
  { title: 'Innovation', text: 'Good ideas are adopted wherever they come from, and people are credited for them.' },
  { title: 'Excellence', text: 'The standard is exacting, consistent, and applied to everyone equally.' },
  { title: 'Leadership', text: 'Leadership is a responsibility, not a rank. It is developed deliberately.' },
  { title: 'Long-term development', text: 'Careers are built in decades. We invest in people the way we invest in businesses.' },
];

/**
 * Section 11. Careers.
 * Culture first; no fabricated openings.
 */
export default function Careers() {
  return (
    <section id="careers" aria-labelledby="careers-heading" className="border-y border-mist/60 bg-light py-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionHeading
                  headingId="careers-heading"
                  overline="Careers"
                  title={
                    <>
                      A career built <span className="text-royal">to last</span>.
                    </>
                  }
                  description="We hire people who think in decades and hold them to standards that outlast any single project. In return, we offer learning, ownership, and a long runway."
                />
                <div className="mt-8 rounded-8 border border-mist bg-card p-6">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">
                    Open positions
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    No roles are published at this time. The careers programme is under development;
                    vacancies will appear here as they open.
                  </p>
                  <div className="mt-5">
                    <Button href="#contact" variant="ghost" tone="light" size="md">
                      Contact us
                    </Button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol>
              {CAREER_VALUES.map((value, valueIndex) => (
                <Reveal key={value.title} as="li" delayMs={valueIndex * 50}>
                  <div className="flex gap-6 border-t border-mist py-7">
                    <span aria-hidden="true" className="w-10 shrink-0 pt-1 font-display text-lg text-royal">
                      {String(valueIndex + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-charcoal">{value.title}</h3>
                      <p className="mt-2 max-w-measure text-sm leading-relaxed text-slate">{value.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
            <div aria-hidden="true" className="border-t border-mist" />
          </div>
        </div>
      </Container>
    </section>
  );
}
