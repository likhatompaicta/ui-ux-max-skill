import { useEffect, useState } from 'react';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import CookieConsent from './components/privacy/CookieConsent';
import HomePage from './components/pages/HomePage';
import NewsPage from './components/pages/NewsPage';
import GovernancePage from './components/pages/GovernancePage';
import PrivacyPage from './components/pages/PrivacyPage';
import { scrollToSection, SECTION_IDS } from './lib/navigation';

type Route = 'home' | 'news' | 'governance' | 'privacy';

interface RouteState {
  route: Route;
  anchor: string | null;
}

const PAGE_ROUTES = ['news', 'governance', 'privacy'] as const;
const SECTION_ID_SET = new Set<string>(['home', ...SECTION_IDS]);

function isPageRoute(value: string): value is Exclude<Route, 'home'> {
  return (PAGE_ROUTES as readonly string[]).includes(value);
}

/**
 * Minimal hash router (no dependency):
 *   "#/" or ""            -> home
 *   "#/news" etc.         -> placeholder interior pages
 *   "#vision" or "#/vision" -> home, scrolled to the section
 * Section ids and routes share one namespace without conflict.
 */
function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '');
  if (raw === '' || raw === '/') {
    return { route: 'home', anchor: null };
  }

  const candidate = raw.startsWith('/') ? raw.slice(1) : raw;

  if (isPageRoute(candidate)) {
    return { route: candidate, anchor: null };
  }
  if (SECTION_ID_SET.has(candidate)) {
    // Section anchors are resolved after render so deep links work on
    // first load even before the target element exists.
    return { route: 'home', anchor: candidate };
  }
  return { route: 'home', anchor: null };
}

export default function App() {
  const [state, setState] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const onHashChange = (): void => setState(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (state.route !== 'home') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (state.anchor) {
      window.requestAnimationFrame(() => scrollToSection(state.anchor as string));
    }
  }, [state]);

  let page: React.ReactNode;
  switch (state.route) {
    case 'news':
      page = <NewsPage />;
      break;
    case 'governance':
      page = <GovernancePage />;
      break;
    case 'privacy':
      page = <PrivacyPage />;
      break;
    default:
      page = <HomePage />;
  }

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        {page}
      </main>
      <SiteFooter />
      <CookieConsent />
    </div>
  );
}
