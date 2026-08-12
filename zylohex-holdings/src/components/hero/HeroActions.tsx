import Button from '../ui/Button';

/**
 * Primary and secondary calls to action for the hero.
 * Both map to real sections; neither depends on unverified information.
 */
export default function HeroActions() {
  return (
    <div className="animate-fade-up flex flex-wrap items-center gap-4" style={{ animationDelay: '520ms' }}>
      <Button href="#vision" size="lg" gradient>
        Explore Our Vision
      </Button>
      <Button href="#portfolio" variant="secondary" size="lg">
        Our Portfolio
      </Button>
    </div>
  );
}
