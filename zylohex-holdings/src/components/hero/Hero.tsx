import Container from '../ui/Container';
import HeroMedia from './HeroMedia';
import HeroHeadline from './HeroHeadline';
import HeroActions from './HeroActions';
import { scrollToSection } from '../../lib/navigation';

/**
 * Full-screen cinematic hero.
 *
 * Information hierarchy:
 *  1. Brand identity and navigation (SiteHeader, above)
 *  2. Positioning overline
 *  3. Primary headline (complete phrase in the accessible DOM)
 *  4. Supporting statement
 *  5. Primary and secondary actions
 *  6. Institutional commitments (non-numeric, no fabricated proof points)
 */
export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <HeroMedia />

      <Container className="relative z-10 pb-20 pt-44 md:pb-28">
        <p className="overline-label animate-fade-in flex items-center gap-3 text-electric">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-electric" />
          A Diversified Holding Company
        </p>

        <div className="mt-7 max-w-5xl">
          <HeroHeadline />
        </div>

        <p className="mt-8 max-w-measure text-lg leading-relaxed text-paper/75 md:text-xl">
          ZyloHex Holdings is a diversified holding company focused on building exceptional businesses,
          allocating capital with discipline, and creating long-term value across industries.
        </p>

        <div className="mt-10">
          <HeroActions />
        </div>

        <ul
          aria-label="Institutional commitments"
          className="mt-16 flex flex-wrap gap-x-12 gap-y-4 border-t border-white/10 pt-7 md:mt-20"
        >
          {['Long-Term Ownership', 'Disciplined Capital Allocation', 'Responsible Governance'].map((commitment) => (
            <li key={commitment} className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-paper/70">
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-electric" />
              {commitment}
            </li>
          ))}
        </ul>
      </Container>

      {/* Scroll cue: an interactive control that moves the reader on. */}
      <button
        type="button"
        onClick={() => scrollToSection('overview')}
        aria-label="Scroll to the company overview"
        className="absolute bottom-0 right-8 z-10 hidden h-24 w-10 items-start justify-center pb-2 md:flex"
      >
        <span
          aria-hidden="true"
          className="mt-1 flex h-16 w-10 flex-col items-center gap-2 rounded-pill border border-white/20 py-3 backdrop-blur-sm transition-colors duration-base hover:border-electric/70"
        >
          <span className="block h-2 w-px animate-[scroll-cue_2.4s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-electric to-transparent" />
        </span>
      </button>
      <style>{`@keyframes scroll-cue { 0% { transform: translateY(-100%); } 100% { transform: translateY(280%); } }`}</style>
    </section>
  );
}
