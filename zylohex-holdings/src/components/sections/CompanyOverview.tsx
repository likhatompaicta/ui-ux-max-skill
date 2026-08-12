import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Divider from '../ui/Divider';

const BELIEFS = [
  'Systems outperform individuals.',
  'Long-term thinking beats short-term optimization.',
  'Integrity creates enduring value.',
  'Disciplined capital allocation is a competitive advantage.',
  'Innovation should solve meaningful problems.',
];

/**
 * Section 2. Company overview: who we are, what we believe, and how we
 * approach ownership. Editorial split layout with a sticky heading.
 */
export default function CompanyOverview() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="py-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionHeading
                  headingId="overview-heading"
                  overline="Company Overview"
                  title={
                    <>
                      An institution built for the <span className="text-royal">long term</span>.
                    </>
                  }
                  description="ZyloHex Holdings is a diversified holding company. We acquire, build, operate, and strengthen exceptional businesses across industries, and we hold them for the long term."
                />
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <p className="max-w-measure text-lg leading-relaxed text-charcoal/80">
                Our work rests on a simple conviction: knowledge compounds, capital compounds, and
                reputation compounds. We therefore manage the businesses we own with the same discipline
                we apply to the capital we allocate.
              </p>
              <p className="mt-6 max-w-measure text-lg leading-relaxed text-charcoal/80">
                We are not a collection of investments. We are a system of ownership: a framework of
                evaluation, governance, and support that gives each business the freedom to think in
                decades while holding it to exacting standards.
              </p>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="mt-14">
                <Divider className="mb-10" />
                <h3 className="font-display text-xl text-charcoal">What we believe</h3>
                <ul className="mt-6 space-y-4">
                  {BELIEFS.map((belief) => (
                    <li key={belief} className="flex items-start gap-4 text-charcoal/80">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-navy" />
                      {belief}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <p className="mt-14 border-l-2 border-royal/35 pl-6 text-sm leading-relaxed text-slate">
                Placeholder: the founding story, corporate history, and verified institutional record will
                be published here before production. Nothing on this page asserts unverified facts.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
