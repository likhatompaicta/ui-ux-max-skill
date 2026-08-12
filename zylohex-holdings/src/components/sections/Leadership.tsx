import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Marker from '../ui/Marker';
import Button from '../ui/Button';
import { LEADERS } from '../../data/institution';

/**
 * Section 10. Leadership and governance.
 * Every profile is clearly marked as an illustrative placeholder: no real
 * individuals are depicted and no biographies are asserted.
 */
export default function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="py-section">
      <Container>
        <Reveal>
          <SectionHeading
            headingId="leadership-heading"
            overline="Leadership"
            title={
              <>
                Leadership and <span className="text-royal">governance</span>.
              </>
            }
            description="The institution is led by executives whose standards are the standards of the whole. Board composition, risk oversight, and audit arrangements are being formalized and will be documented in the Governance section."
          />
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-slate">
            All profiles below are illustrative placeholders for demonstration. No real individuals are depicted.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {LEADERS.map((leader, leaderIndex) => (
            <Reveal key={leader.id} delayMs={leaderIndex * 80}>
              <article className="flex h-full flex-col rounded-8 border border-mist bg-card p-8 transition-colors duration-base hover:border-royal/35">
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-2 border border-royal/35 bg-royal/10 font-display text-xl text-royal"
                  >
                    {leader.initials}
                  </span>
                  <Marker>Illustrative</Marker>
                </div>
                <h3 className="mt-6 font-display text-xl text-charcoal">{leader.name}</h3>
                <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-royal">
                  {leader.role}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate">{leader.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-12 flex flex-col items-start gap-6 rounded-8 border border-royal/35 bg-royal/10 p-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-measure text-sm leading-relaxed text-charcoal/85">
              Governance structure, board composition, ethics policy, and risk oversight will be published
              in the Governance section before production. Until then, nothing on this page should be read
              as a statement of fact about the institution.
            </p>
            <Button href="#/governance" variant="secondary" tone="light" size="md">
              Governance placeholder
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
