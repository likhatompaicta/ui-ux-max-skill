import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Marker from '../ui/Marker';

const FOCUS_AREAS = [
  {
    title: 'Responsible growth',
    text: 'Growth is pursued only where it is durable, financed soundly, and beneficial to the businesses we own and the communities they serve.',
  },
  {
    title: 'Ethical governance',
    text: 'Clear structures, honest reporting, and independent oversight are conditions of ownership. They will be documented in full before production.',
  },
  {
    title: 'Environmental stewardship',
    text: 'We support businesses that reduce their environmental burden over time and measure what they manage. No environmental claims are made without evidence.',
  },
  {
    title: 'Community development',
    text: 'The businesses we own create employment, capability, and local value. We expect them to be good citizens wherever they operate.',
  },
  {
    title: 'Skills development',
    text: 'Capable people are the deepest moat. We invest in training, apprenticeship, and leadership development across our businesses.',
  },
];

/**
 * Section 9. ESG and sustainability.
 * Framed as commitments, not achievements: no certifications, ratings, or
 * environmental claims are asserted.
 */
export default function Sustainability() {
  return (
    <section id="sustainability" aria-labelledby="sustainability-heading" className="border-t border-mist/60 bg-light py-section">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionHeading
                  headingId="sustainability-heading"
                  overline="Sustainability"
                  title={
                    <>
                      Responsible growth is the only <span className="text-royal">durable growth</span>.
                    </>
                  }
                  description="Sustainability is not a separate programme. It is the way a long-term owner runs a business: carefully, transparently, and for the benefit of those who come after."
                />
                <div className="mt-8 flex items-start gap-3">
                  <Marker>Placeholder</Marker>
                  <p className="text-xs leading-relaxed text-slate">
                    Reporting frameworks are under development. No certifications, ratings, or quantified
                    commitments are claimed. Disclosures will be published as they become available.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul>
              {FOCUS_AREAS.map((area, areaIndex) => (
                <Reveal key={area.title} as="li" delayMs={areaIndex * 50}>
                  <div className="flex gap-6 border-t border-mist py-7">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-navy" />
                    <div>
                      <h3 className="font-display text-xl text-charcoal">{area.title}</h3>
                      <p className="mt-2.5 max-w-measure text-sm leading-relaxed text-slate">{area.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
            <div aria-hidden="true" className="border-t border-mist" />
            <Reveal delayMs={120}>
              <p className="mt-10 max-w-measure font-accent text-2xl italic leading-relaxed text-royal">
                What is built carefully is built once.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
