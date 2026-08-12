/**
 * The primary headline.
 *
 * Accessibility requirement: the visual headline is staggered across
 * multiple lines, so the accessible DOM carries the complete phrase in a
 * visually hidden span, while the visible lines are aria-hidden and purely
 * presentational.
 */
export default function HeroHeadline() {
  return (
    <h1 className="font-display text-display-1 leading-[1.04] text-paper">
      <span className="sr-only">Building Enduring Businesses. Creating Generational Value.</span>
      <span aria-hidden="true">
        <span className="hero-line animate-fade-up" style={{ animationDelay: '150ms' }}>
          Building Enduring Businesses
          <span className="text-electric">.</span>
        </span>
        <span className="hero-line animate-fade-up" style={{ animationDelay: '340ms' }}>
          Creating Generational Value
          <span className="text-electric">.</span>
        </span>
      </span>
    </h1>
  );
}
