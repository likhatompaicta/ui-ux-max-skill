import { useEffect, useRef } from 'react';
import { ALL_DESTINATIONS, handleSectionLinkClick } from '../../lib/navigation';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface MobileNavigationProps {
  open: boolean;
  /** True while the header floats over the dark hero. */
  onDark: boolean;
  onToggle: () => void;
  onClose: () => void;
  onOpenSearch: () => void;
}

/**
 * Hamburger menu for small screens. Provides:
 *  - a labelled, aria-expanded toggle
 *  - a light dialog panel with focus trapping and Escape to close
 *  - body scroll lock while open (released before section scrolling)
 *  - grouped primary and utility destinations
 */
export default function MobileNavigation({ open, onDark, onToggle, onClose, onOpenSearch }: MobileNavigationProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(panelRef, open);

  // Lock body scroll while the menu is open.
  useEffect(() => {
    if (open) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);

  const primary = ALL_DESTINATIONS.filter(
    (item) => item.id !== 'search' && item.id !== 'news' && item.id !== 'careers' && item.id !== 'governance',
  );
  const utility = ALL_DESTINATIONS.filter(
    (item) => item.id === 'news' || item.id === 'careers' || item.id === 'governance',
  );

  const closeAndScroll = (target: string, kind: 'section' | 'route'): void => {
    onClose();
    if (kind === 'section') {
      const id = target.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  return (
    <>
      <button
        type="button"
        className={`inline-flex h-10 w-10 items-center justify-center rounded-2 border transition-colors duration-base xl:hidden ${
          onDark
            ? 'border-white/15 text-paper hover:border-royal/35'
            : 'border-mist text-charcoal hover:border-royal/35'
        }`}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? 'Close site menu' : 'Open site menu'}
        onClick={onToggle}
      >
        <span aria-hidden="true" className="flex w-[1.125rem] flex-col gap-[5px]">
          <span className={`h-px bg-current transition-transform duration-base ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
          <span className={`h-px bg-current transition-opacity duration-base ${open ? 'opacity-0' : ''}`} />
          <span className={`h-px bg-current transition-transform duration-base ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
        </span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <div
            id="mobile-menu-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute inset-x-3 top-16 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-12 border border-mist bg-card p-6 shadow-panel"
          >
            <p className="overline-label">Primary</p>
            <ul className="mt-4 space-y-1">
              {primary.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.target}
                    onClick={(event) => {
                      handleSectionLinkClick(event, item);
                      closeAndScroll(item.target, item.kind);
                    }}
                    className="flex items-center justify-between rounded-2 px-3 py-3 text-base text-charcoal/85 transition-colors duration-base hover:bg-light hover:text-royal"
                  >
                    {item.label}
                    {item.kind === 'section' ? (
                      <span aria-hidden="true" className="text-[0.6rem] uppercase tracking-[0.2em] text-slate">
                        Section
                      </span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>

            <p className="overline-label mt-8">Utility</p>
            <ul className="mt-4 space-y-1">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSearch();
                  }}
                  className="flex w-full items-center justify-between rounded-2 px-3 py-3 text-base text-charcoal/85 transition-colors duration-base hover:bg-light hover:text-royal"
                >
                  Search
                  <span aria-hidden="true" className="text-[0.6rem] uppercase tracking-[0.2em] text-slate">
                    Dialog
                  </span>
                </button>
              </li>
              {utility.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.target}
                    onClick={(event) => {
                      if (item.kind === 'section') {
                        handleSectionLinkClick(event, item);
                      }
                      closeAndScroll(item.target, item.kind);
                    }}
                    className="flex items-center justify-between rounded-2 px-3 py-3 text-base text-charcoal/85 transition-colors duration-base hover:bg-light hover:text-royal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
