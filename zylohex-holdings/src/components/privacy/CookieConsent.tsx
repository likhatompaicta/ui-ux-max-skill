import { useEffect, useState } from 'react';
import Button from '../ui/Button';

const STORAGE_KEY = 'zylohex-cookie-consent';
type ConsentPreference = 'accepted' | 'declined';

/**
 * Cookie consent banner.
 * Honest by design: the demonstration site sets no tracking cookies, and
 * the banner says so. The recorded preference will govern any analytics
 * introduced in production. No third-party trackers are loaded either way.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== 'accepted' && stored !== 'declined') {
      setVisible(true);
    }

    const open = (): void => setVisible(true);
    window.addEventListener('zylohex:open-cookie-consent', open);
    return () => window.removeEventListener('zylohex:open-cookie-consent', open);
  }, []);

  const decide = (preference: ConsentPreference): void => {
    window.localStorage.setItem(STORAGE_KEY, preference);
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-md rounded-8 border border-mist bg-card p-6 shadow-panel md:inset-x-auto md:left-8 md:bottom-8"
    >
      <p className="text-sm font-semibold text-charcoal">Cookie notice</p>
      <p className="mt-2 text-xs leading-relaxed text-slate">
        This demonstration site does not set tracking cookies. If analytics are introduced in production,
        your preference will be recorded here and respected. See the privacy notice for details.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button size="md" onClick={() => decide('accepted')}>
          Accept
        </Button>
        <Button size="md" variant="secondary" tone="light" onClick={() => decide('declined')}>
          Decline
        </Button>
        <a
          href="#/privacy"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-slate transition-colors duration-base hover:text-royal"
        >
          Privacy notice
        </a>
      </div>
    </div>
  );
}
