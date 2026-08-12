import { useState, type ReactNode } from 'react';

export interface AccordionItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

/**
 * Accessible accordion following the WAI-ARIA disclosure pattern:
 * buttons with aria-expanded and aria-controls, content regions that are
 * hidden and unhidden, keyboard operable by default, and chevron state
 * that never relies on colour alone.
 */
export default function Accordion({ items, className = '' }: AccordionProps) {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(() => new Set([items[0]?.id ?? '']));

  const toggle = (id: string): void => {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={className}>
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        return (
          <div key={item.id} className="border-b border-mist">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-panel`}
                id={`${item.id}-button`}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-base hover:text-royal"
              >
                <span className="font-display text-lg text-charcoal md:text-xl">{item.label}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className={`h-3.5 w-3.5 shrink-0 text-royal transition-transform duration-base ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  <path d="M3 6 L8 11 L13 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </h3>
            <div
              id={`${item.id}-panel`}
              role="region"
              aria-labelledby={`${item.id}-button`}
              hidden={!isOpen}
              className="pb-6"
            >
              <div className="max-w-measure text-base leading-relaxed text-slate">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
