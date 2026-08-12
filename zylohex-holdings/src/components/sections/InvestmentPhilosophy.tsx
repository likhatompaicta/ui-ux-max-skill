import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import CompoundingCurve from './CompoundingCurve';
import { PRINCIPLES } from '../../data/principles';

/**
 * Section 6. Investment philosophy.
 * Numbered editorial principles, the annual-report pattern.
 */
export default function InvestmentPhilosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-heading" className="py-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionHeading
                  headingId="philosophy-heading"
                  overline="Investment Philosophy"
                  title={
                    <>
                      Eight principles. <span className="text-royal">Applied without exception.</span>
                    </>
                  }
                  description="Our philosophy is not a slogan. It is the operating manual for every decision this institution makes."
                />
                <div className="mt-8">
                  <Button href="#operating-system" variant="ghost" tone="light" size="md">
                    Read the evaluation framework
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol>
              {PRINCIPLES.map((principle) => (
                <Reveal key={principle.id} as="li">
                  <div className="flex gap-6 border-t border-mist py-8 md:gap-10 md:py-9">
                    <span aria-hidden="true" className="w-12 shrink-0 pt-1 font-display text-2xl text-royal">
                      {principle.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-charcoal md:text-2xl">{principle.title}</h3>
                      <p className="mt-3 max-w-measure text-base leading-relaxed text-slate">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
            <div aria-hidden="true" className="border-t border-mist" />
          </div>
        </div>

        <CompoundingCurve />
      </Container>
    </section>
  );
}
