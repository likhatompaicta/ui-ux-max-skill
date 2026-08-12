import { PRIMARY_NAV, handleSectionLinkClick } from '../../lib/navigation';

interface NavigationProps {
  activeSection: string | null;
  /** True while the header floats over the dark hero. */
  onDark: boolean;
}

/**
 * Desktop pill navigation. Hidden below xl where MobileNavigation takes over.
 * Active sections receive a gold indicator dot plus aria-current.
 */
export default function Navigation({ activeSection, onDark }: NavigationProps) {
  return (
    <nav aria-label="Primary" className="hidden xl:block">
      <ul className="flex items-center gap-5">
        {PRIMARY_NAV.map((item) => {
          const isActive = activeSection === item.target.replace(/^#/, '');
          return (
            <li key={item.id} className="relative">
              <a
                href={item.target}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => handleSectionLinkClick(event, item)}
                className={`inline-flex items-center px-0.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-base ${
                  isActive
                    ? onDark
                      ? 'text-paper'
                      : 'text-charcoal'
                    : onDark
                      ? 'text-paper/60 hover:text-paper'
                      : 'text-charcoal/60 hover:text-charcoal'
                }`}
              >
                {item.visibleLabel}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-electric transition-opacity duration-base ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
