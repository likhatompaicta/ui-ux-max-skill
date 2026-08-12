# ZyloHex Holdings

A fictional, future multinational diversified holding company. This repository contains its institutional website: a cinematic hero, a full enterprise homepage, and Phase 2 placeholder pages, built as a demonstration of institutional-grade digital design.

## Stack

React 18, TypeScript (strict), Vite 5, Tailwind CSS 3. Self-hosted fonts (Inter, Playfair Display, IM Fell English) via `@fontsource`. No router or animation dependencies: navigation is a ~40 line hash router, motion is CSS plus IntersectionObserver.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # strict typecheck + production build to dist/
npm run preview    # serve the production build
```

## Structure

```
src/
  components/
    layout/       SiteHeader, Navigation, MobileNavigation, SiteFooter, Wordmark
    hero/         Hero, HeroMedia, HeroHeadline, HeroActions, HeroFallback
    sections/     the 13 homepage sections, one component each
    ui/           Container, Button, SectionHeading, Accordion, Divider, Reveal, Marker
    search/       SearchModal (local index, no transmission)
    privacy/      CookieConsent
    pages/        HomePage, NewsPage, GovernancePage, PrivacyPage, PlaceholderPage
  data/           typed content: industries, principles, operatingSystem, publications, institution
  hooks/          usePrefersReducedMotion, useFocusTrap
  lib/            navigation config + hash routing helpers
  types/          shared domain types
  App.tsx         hash router + composition
  main.tsx        entry, font imports
  index.css       tokens, base styles, motion safety
public/
  media/          hero-poster.jpg (poster + og image), hero-video.mp4 (self-hosted, muted)
  favicon.svg     hex mark
  robots.txt, sitemap.xml (placeholders)
docs/
  DESIGN.md       design tokens, IA, components, security and performance notes
```

## Integrity rules (enforced)

All content is illustrative for a fictional institution. Every placeholder is labeled (Placeholder, Illustrative, or Conceptual) in the UI, nothing is labeled as a real fact, and the footer carries a demonstration disclaimer. No banned marketing words, no em dashes, no invented statistics, people, offices, or financial figures.

## Visual theme

Bright corporate blue theme per the ZyloHex brand palette: white canvas with light-gray `#F4F7FA` section bands, charcoal `#1F2937` text, deep navy `#0A2F6B` primary buttons (royal blue hover), royal `#1F5FBF` accent text, electric `#2EA8FF`/cyan `#5CCEFF` accents on dark surfaces, mist `#D9E2EC` borders, and the navy-to-electric brand gradient (`135°`) reserved for the hero's primary CTA. The cinematic hero (self-hosted daylight video with poster fallback) and the footer stay dark navy for contrast. See `docs/DESIGN.md` for the full token table and contrast notes.

## Production checklist (before launch)

1. Replace `zylohex.example.com` placeholders with the real domain (canonical, OG, JSON-LD, robots, sitemap).
2. Replace hero video/poster with owned, licensed assets (or keep the self-hosted ones if licensed).
3. Replace all labeled placeholders with verified content; connect the enquiry form to a secured endpoint.
4. Add hosting-level security: HTTPS, CSP, security headers, rate limiting, server-side validation.
5. Measure Lighthouse and Core Web Vitals on the production host; test with screen readers.
6. Legal review of the privacy notice and cookie consent before production.
