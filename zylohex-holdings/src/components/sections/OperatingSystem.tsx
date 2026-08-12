import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import FrameworkTest from './FrameworkTest';
import { OPERATING_SYSTEM } from '../../data/operatingSystem';

/**
 * Section 7. The ZyloHex Operating System.
 * The research framework applied to every investment, presented as a
 * structured institutional framework in four phases and twelve lenses.
 */
export default function OperatingSystem() {
  return (
    <section
      id="operating-system"
      aria-labelledby="operating-system-heading"
      className="border-y border-mist/60 bg-light py-section"
    >
      <Container>
        <Reveal>
          <SectionHeading
            headingId="operating-system-heading"
            overline="Our Operating System"
            title={
              <>
                A disciplined framework for <span className="text-royal">every decision</span>.
              </>
            }
            description="Before capital is committed, each business is examined through twelve lenses in four phases. The framework is applied consistently, and the results are documented."
          />
        </Reveal>

        <div className="mt-16 space-y-14">
          {OPERATING_SYSTEM.map((phase, phaseIndex) => (
            <Reveal key={phase.id} delayMs={phaseIndex * 60}>
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <div className="border-l-2 border-royal/35 pl-6">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-royal">
                      {phase.phase}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-charcoal">{phase.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate">{phase.summary}</p>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {phase.lenses.map((lens) => (
                      <li key={lens.id} className="flex items-start gap-4 border-t border-mist pt-5">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-navy" />
                        <div>
                          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-charcoal">
                            {lens.name}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate">{lens.question}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <FrameworkTest />
      </Container>
    </section>
  );
}
