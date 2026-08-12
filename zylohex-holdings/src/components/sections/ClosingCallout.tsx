import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

/**
 * Persuasive closing band before the footer: the brand gradient, a
 * single institutional statement, and two clear paths forward.
 */
export default function ClosingCallout() {
  return (
    <section aria-labelledby="closing-heading" className="bg-brand">
      <Container className="py-section">
        <Reveal>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-cyan">A conversation is the beginning</p>
          <h2 id="closing-heading" className="mt-6 max-w-4xl font-display text-display-2 text-paper">
            Built for the long term. Built to be measured.
          </h2>
          <p className="mt-6 max-w-measure text-lg leading-relaxed text-paper/85">
            If you own a business worth building on, or you share our standards as an investor, we would
            welcome the conversation.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#contact" variant="inverse" size="lg">
              Contact us
            </Button>
            <Button href="#investor-relations" variant="secondary" size="lg">
              Investor relations
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
