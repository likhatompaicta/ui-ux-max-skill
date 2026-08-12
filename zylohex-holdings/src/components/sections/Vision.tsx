import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import Divider from '../ui/Divider';

const PILLARS = [
  {
    index: '01',
    title: 'Acquire with discipline',
    text: 'Every acquisition must pass the twelve lenses of our evaluation framework before capital is committed. If the answer is unclear, the answer is no.',
  },
  {
    index: '02',
    title: 'Build with conviction',
    text: 'Once owned, a business receives capital, capability, and time. We strengthen fundamentals rather than decorate them.',
  },
  {
    index: '03',
    title: 'Hold for the long term',
    text: 'We measure ourselves across generations. Businesses are sold only when their long-term value is better created elsewhere.',
  },
];

/**
 * Section 3. Our vision: businesses designed to last for generations.
 * Full-width editorial statement with an IM Fell English accent line.
 */
export default function Vision() {
  return (
    <section id="vision" aria-labelledby="vision-heading" className="border-y border-mist/60 bg-light py-section">
      <Container>
        <Reveal>
          <p className="overline-label flex items-center gap-3">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-navy" />
            Our Vision
          </p>
          <h2 id="vision-heading" className="mt-6 max-w-5xl font-display text-display-2 text-charcoal">
            We build businesses designed to last for generations: durable advantages, disciplined balance
            sheets, and the freedom to think in decades.
          </h2>
        </Reveal>

        <Reveal delayMs={120}>
          <p className="mt-10 max-w-measure font-accent text-2xl italic leading-relaxed text-royal md:text-3xl">
            Designed to last for generations.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {PILLARS.map((pillar) => (
            <Reveal key={pillar.index} delayMs={80}>
              <article className="border-t border-mist pt-8">
                <p className="font-display text-lg text-royal">{pillar.index}</p>
                <h3 className="mt-3 font-display text-xl text-charcoal">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate">{pillar.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Divider className="mt-16" />
      </Container>
    </section>
  );
}
