import { INDUSTRIES } from '../../data/industries';

/**
 * A slow editorial ticker of the twelve industries, placed between the
 * hero and the overview. Decorative: the same content exists in the
 * Industries section, so it is hidden from assistive technology.
 * Pauses on hover and collapses to a static wrap under reduced motion.
 */
export default function SectorStrip() {
  const names = INDUSTRIES.map((industry) => industry.name);

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-mist/60 bg-light py-4"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {names.map((name) => (
              <span key={`${copy}-${name}`} className="flex items-center">
                <span className="whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-slate">
                  {name}
                </span>
                <span className="mx-8 h-1 w-1 rotate-45 bg-royal/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
