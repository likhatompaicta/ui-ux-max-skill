import type { ReactNode } from 'react';
import Container from '../ui/Container';
import Marker from '../ui/Marker';
import Button from '../ui/Button';

interface PlaceholderPageProps {
  overline: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}

/**
 * Shared shell for interior placeholder pages (News, Governance, Privacy).
 * Each page is clearly identified as a Phase 2 destination so that no
 * navigation destination is ever a dead link.
 */
export default function PlaceholderPage({ overline, title, intro, children }: PlaceholderPageProps) {
  return (
    <section aria-labelledby="placeholder-heading" className="py-section pt-44 md:pt-52">
      <Container>
        <Marker>Placeholder page</Marker>
        <p className="overline-label mt-6 flex items-center gap-3">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-navy" />
          {overline}
        </p>
        <h1 id="placeholder-heading" className="mt-5 max-w-4xl font-display text-display-2 text-charcoal">
          {title}
        </h1>
        <div className="mt-6 max-w-measure text-base leading-relaxed text-slate">{intro}</div>
        <div className="mt-10">{children}</div>
        <div className="mt-14">
          <Button href="#/" variant="secondary" tone="light" size="md">
            Return home
          </Button>
        </div>
      </Container>
    </section>
  );
}
