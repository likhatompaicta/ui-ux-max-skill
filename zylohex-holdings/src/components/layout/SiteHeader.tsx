import { useEffect, useState } from 'react';
import Wordmark from './Wordmark';
import Navigation from './Navigation';
import MobileNavigation from './MobileNavigation';
import SearchModal from '../search/SearchModal';
import ScrollProgress from '../ui/ScrollProgress';
import { SECTION_IDS, scrollToSection } from '../../lib/navigation';

/**
 * Fixed site header with two layers:
 *  1. A quiet utility strip (Search, News, Careers, Governance).
 *  2. A floating pill navigation.
 * Over the dark hero the header is transparent with light text; once the
 * page is scrolled it settles into a light translucent pill with ink text.
 * On mobile and tablet the pill collapses into an accessible hamburger menu.
 */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section indicator for the primary navigation.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    );
    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }
    return () => observer.disconnect();
  }, []);

  // Close overlays when the Escape key is pressed anywhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const onDark = !scrolled;

  return (
    <>
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility strip */}
        <nav
          aria-label="Utility"
          className={`hidden items-center justify-end gap-8 px-10 pt-4 transition-colors duration-base md:flex ${
            onDark ? 'text-paper/70' : 'text-charcoal/70'
          }`}
        >
          {[
            { id: 'utility-search', label: 'Search', onClick: () => setSearchOpen(true) },
            { id: 'utility-news', label: 'News', href: '#/news' },
            { id: 'utility-careers', label: 'Careers', href: '#careers' },
            { id: 'utility-governance', label: 'Governance', href: '#/governance' },
          ].map((item) => {
            const linkClass = `text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-base ${
              onDark ? 'text-paper/70 hover:text-electric' : 'text-charcoal/70 hover:text-royal'
            }`;
            return 'onClick' in item && item.onClick ? (
              <button key={item.id} type="button" onClick={item.onClick} className={linkClass}>
                {item.label}
              </button>
            ) : (
              <a
                key={item.id}
                href={item.href}
                onClick={
                  item.href && item.href.startsWith('#') && !item.href.startsWith('#/')
                    ? (event) => {
                        event.preventDefault();
                        scrollToSection(item.href!.replace(/^#/, ''));
                      }
                    : undefined
                }
                className={linkClass}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Floating pill */}
        <div className="mx-auto w-full max-w-container px-4 pt-3 md:px-10 md:pt-4">
          <div
            className={`flex items-center justify-between gap-4 rounded-pill border px-4 py-2.5 transition-all duration-base md:px-5 ${
              onDark
                ? 'border-white/15 bg-navy/40 backdrop-blur-xl'
                : 'border-mist bg-white/90 shadow-lift backdrop-blur-xl'
            }`}
          >
            <Wordmark onDark={onDark} />
            <Navigation activeSection={activeSection} onDark={onDark} />
            <MobileNavigation
              open={mobileOpen}
              onDark={onDark}
              onToggle={() => setMobileOpen((current) => !current)}
              onClose={() => setMobileOpen(false)}
              onOpenSearch={() => setSearchOpen(true)}
            />
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
