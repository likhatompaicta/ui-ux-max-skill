import Wordmark from './Wordmark';
import Container from '../ui/Container';
import { PRIMARY_NAV, UTILITY_NAV } from '../../lib/navigation';

/**
 * Institutional footer: brand statement, grouped navigation, legal
 * placeholder links, and the demonstration disclaimer that separates
 * fictional content from verified disclosure. Deep navy band with
 * light text, bookending the bright page.
 */
export default function SiteFooter() {
  const explore = PRIMARY_NAV.filter((item) => item.id !== 'contact');
  const relations = [
    ...UTILITY_NAV.filter((item) => item.id !== 'careers' && item.id !== 'search'),
    { id: 'footer-contact', label: 'Contact', target: '#contact', kind: 'section' as const },
    { id: 'footer-privacy', label: 'Privacy notice', target: '#/privacy', kind: 'route' as const },
  ];

  return (
    <footer className="border-t border-white/10 bg-navy">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark />
            <p className="mt-6 max-w-measure text-sm leading-relaxed text-paper/70">
              A diversified holding company built to acquire, build, operate, and strengthen exceptional
              businesses, allocate capital with discipline, and create enduring value across generations.
            </p>
          </div>

          <nav aria-label="Explore" className="lg:col-span-2">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cyan">Explore</p>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.target}
                    className="text-sm text-paper/70 transition-colors duration-base hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Relations" className="lg:col-span-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cyan">Relations</p>
            <ul className="mt-5 space-y-3">
              {relations.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.target}
                    className="text-sm text-paper/70 transition-colors duration-base hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cyan">Notice</p>
            <p className="mt-5 text-xs leading-relaxed text-paper/70">
              ZyloHex Holdings is a fictional enterprise created for demonstration purposes. All content on
              this site is illustrative and must be verified or replaced before production use. No financial
              figures, portfolio companies, or legal claims are asserted.
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('zylohex:open-cookie-consent'))}
              className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-paper/70 transition-colors duration-base hover:text-electric"
            >
              Cookie preferences
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-paper/60">&copy; 2026 ZyloHex Holdings. All rights reserved.</p>
          <p className="text-xs text-paper/60">Institutional demonstration. Built to last.</p>
        </div>
      </Container>
    </footer>
  );
}
