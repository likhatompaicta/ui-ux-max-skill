import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_DESTINATIONS, handleSectionLinkClick } from '../../lib/navigation';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  label: string;
  description: string;
  target: string;
  kind: 'section' | 'route';
}

/**
 * Site search dialog. The index is local and static: no query is ever
 * transmitted. Keyboard accessible with focus trapping and Escape to close.
 */
export default function SearchModal({ open, onClose }: SearchModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  useFocusTrap(dialogRef, open);

  const index: SearchEntry[] = useMemo(
    () =>
      ALL_DESTINATIONS.filter((item) => item.id !== 'search')
        .map((item) => ({
          id: item.id,
          label: item.label,
          description:
            item.id === 'home'
              ? 'The homepage: hero, overview, and all institutional sections'
              : `ZyloHex Holdings ${item.label.toLowerCase()} information`,
          target: item.target,
          kind: item.kind,
        })),
    [],
  );

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed === '') {
      return index;
    }
    return index.filter((entry) => {
      const haystack = `${entry.label} ${entry.description}`.toLowerCase();
      return trimmed.split(/\s+/).every((part) => haystack.includes(part));
    });
  }, [query, index]);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        className="absolute inset-x-3 top-20 mx-auto max-w-2xl rounded-12 border border-mist bg-card p-6 shadow-panel md:inset-x-auto md:top-28"
      >
        <div className="flex items-center gap-3 border-b border-mist pb-4">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-royal">
            <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13.5 13.5 L18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the site"
            aria-label="Search the site"
            className="w-full bg-transparent text-base text-charcoal placeholder:text-slate focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-2 border border-mist px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate transition-colors duration-base hover:border-royal/35 hover:text-royal"
          >
            Esc
          </button>
        </div>

        <p aria-live="polite" className="mt-4 text-xs uppercase tracking-[0.18em] text-slate">
          {query.trim() === '' ? 'Suggested destinations' : `${results.length} result${results.length === 1 ? '' : 's'}`}
        </p>

        <ul className="mt-3 max-h-72 overflow-y-auto">
          {results.map((entry) => (
            <li key={entry.id}>
              <a
                href={entry.target}
                onClick={(event) => {
                  if (entry.kind === 'section') {
                    handleSectionLinkClick(event, {
                      id: entry.id,
                      label: entry.label,
                      visibleLabel: entry.label,
                      target: entry.target,
                      kind: 'section',
                    });
                    onClose();
                  } else {
                    onClose();
                  }
                }}
                className="flex items-baseline justify-between gap-4 rounded-2 px-3 py-3 transition-colors duration-base hover:bg-light"
              >
                <span>
                  <span className="block text-sm font-medium text-charcoal">{entry.label}</span>
                  <span className="mt-0.5 block text-xs text-slate">{entry.description}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-[0.6rem] uppercase tracking-[0.2em] text-slate">
                  {entry.kind === 'section' ? 'Section' : 'Page'}
                </span>
              </a>
            </li>
          ))}
          {results.length === 0 ? (
            <li className="px-3 py-6 text-sm text-slate">No destinations match your search.</li>
          ) : null}
        </ul>

        <p className="mt-4 border-t border-mist pt-4 text-xs text-slate">
          The search index is local to this page. No queries are transmitted.
        </p>
      </div>
    </div>
  );
}
