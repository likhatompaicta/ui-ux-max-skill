# ZyloHex Holdings. Design System and Implementation Notes

Fictional institutional website for demonstration. This document is the source of truth for every token, section, and component in the codebase. Nothing may appear in the UI that is not defined here.

Status: build-verified (`npm run build` passes strict TypeScript). No browser-based Lighthouse or screen reader testing has been performed in this environment; see Section 8.

---

## 1. Design Tokens

### Colour

| Token | Value | Tailwind class / CSS var | Used for |
| --- | --- | --- | --- |
| navy | `#0A2F6B` | `bg-navy`, `--color-navy` | Primary buttons, footer, hero scrims, skip link |
| navy-deep | `#071F49` | `bg-navy-deep`, `--color-navy-deep` | Reserved deeper navy surface |
| royal | `#1F5FBF` | `text-royal`, `bg-royal`, `hover:bg-royal` | Overlines, markers, button hover, headings accent. Contrast on white: 3.5:1 (large text and decorative use; body copy uses charcoal) |
| electric | `#2EA8FF` | `text-electric`, `bg-electric` | Accents on dark surfaces, active nav dot, hero overline (4.9:1 on navy) |
| cyan | `#5CCEFF` | `text-cyan` | Footer column headers on navy (7.2:1) |
| paper | `#FFFFFF` | `bg-paper`, `text-paper`, `--color-paper` | Primary background; white text on dark |
| light | `#F4F7FA` | `bg-light`, `--color-light` | Secondary background, alternating section bands |
| mist | `#D9E2EC` | `border-mist`, `--color-mist` | Borders and dividers |
| charcoal | `#1F2937` | `text-charcoal`, `--color-charcoal` | Primary text (14:1 on white) |
| slate | `#64748B` | `text-slate`, `--color-slate` | Secondary text (4.4:1 on white, per brand spec) |
| success | `#10B981` / ink `#047857` | `bg-success`, `text-success-ink` | Form success messaging |
| warning | `#F59E0B` | `text-warning` | Reserved |
| error | `#EF4444` / ink `#B91C1C` | `border-error`, `text-error-ink` | Form validation borders and messages |
| brand gradient | `linear-gradient(135deg, #0A2F6B, #1F5FBF, #2EA8FF)` | `bg-brand` | Hero statement CTA only |

The site is a bright corporate blue theme: white canvas with light-gray `#F4F7FA` bands, charcoal text, navy primary buttons, royal accent text, electric accents on dark surfaces, and the navy-to-electric brand gradient reserved for the hero's primary CTA. The cinematic hero and the footer stay dark (navy) for contrast. The floating header is transparent with light text over the dark hero and settles into a white translucent pill on scroll. Link text uses royal blue with underlines (electric/cyan are reserved for decorative and large-text accents because their contrast on white is below AA).

### Typography

| Token | Value | Class | Used for |
| --- | --- | --- | --- |
| font-display | Playfair Display, Georgia, serif | `font-display` | Headings, wordmark, numerals |
| font-body | Inter, system-ui, sans-serif | `font-body` | Body, interface, navigation |
| font-accent | IM Fell English, Georgia, serif | `font-accent` | Editorial pull-quotes only |
| display-1 | `clamp(2.75rem, 1.5rem + 6vw, 6rem)`, lh 1.02, ls -0.015em, w500 | `text-display-1` | Hero headline |
| display-2 | `clamp(2.25rem, 1.25rem + 3.5vw, 4rem)`, lh 1.08, ls -0.01em, w500 | `text-display-2` | Section headings |
| display-3 | `clamp(1.75rem, 1rem + 2.2vw, 2.75rem)`, lh 1.16, w500 | `text-display-3` | Reserved sub-headings |
| heading-xl | 1.5rem, lh 2rem, w500 | `text-2xl font-display` | Block titles |
| heading-lg | 1.25rem, lh 1.75rem, w500 | `text-xl font-display` | Card titles |
| heading | 1.125rem, lh 1.75rem, w600 | `text-lg` | Sub-headings |
| body | 1rem, lh 1.5rem, w400/500 | `text-base` | Body copy |
| body-lg | 1.125-1.25rem, lh 1.75rem | `text-lg md:text-xl` | Lead paragraphs |
| small | 0.875rem, lh 1.25rem | `text-sm` | Secondary copy |
| caption | 0.75rem, lh 1rem | `text-xs` | Legal, disclaimers, captions |
| overline | 0.75rem, ls 0.22em, w600, uppercase | `text-overline`, `tracking-overline` | Section overlines |
| micro | 0.6-0.72rem, ls 0.14-0.22em, w600, uppercase | arbitrary `text-[0.6-0.72rem]` | Nav labels, markers, meta rows |
| button-label | 0.78-0.8rem, ls 0.14em, w600, uppercase | `text-[0.78rem]` / `text-[0.8rem]` | Buttons |

Fonts are self-hosted via `@fontsource` (Inter 400/500/600, Playfair Display 400/500/600, IM Fell English 400). No third-party `@import` is used.

### Spacing, layout, shape

| Token | Value | Class | Used for |
| --- | --- | --- | --- |
| container | 80rem (1280px) | `max-w-container` | Page content width |
| measure | 46rem (736px) | `max-w-measure` | Reading measure for paragraphs |
| section-y | `clamp(5rem, 9vw, 8rem)` | `py-section` | Vertical rhythm of every section |
| gutter | 1.5rem / 2.5rem | `px-6 md:px-10` | Horizontal page gutter |
| radius-2 / 4 / 8 / 12 | 2/4/8/12px | `rounded-2/4/8/12` | Buttons, panels, dialogs |
| radius-pill | 999px | `rounded-pill` | Floating navigation pill |
| shadow-panel | `0 1px 2px rgba(0,0,0,0.4), 0 24px 48px -24px rgba(0,0,0,0.6)` | `shadow-panel` | Dialogs, mobile menu |
| shadow-lift | `0 12px 32px -16px rgba(0,0,0,0.7)` | `shadow-lift` | Header on scroll |
| shadow-gold-glow | gold ring + soft glow | `shadow-gold-glow` | Reserved, primary CTA emphasis |

### Motion

| Token | Value | Used for |
| --- | --- | --- |
| duration-fast | 150ms | Hover micro-states |
| duration-base | 300ms | Navigation, buttons, accordions, focus |
| duration-slow | 500ms | Panels, reveals |
| duration-hero | 1200ms | Reserved, hero entrance |
| ease-out-quart | `cubic-bezier(0.25, 1, 0.5, 1)` | Reveals, hero lines |
| ease-out-expo | `cubic-bezier(0.16, 1, 0.3, 1)` | Reserved |
| fade-up | 700ms, translateY(24px) to 0, `both` | Section reveals, hero lines (staggered 150/340/520ms) |
| fade-in | 900ms ease-out | Hero overline |
| hero-drift | 28s infinite alternate, scale 1 to 1.08 | Atmospheric hero motion |
| scroll-cue | 2.4s infinite, vertical travel | Hero scroll indicator |

Every animation has a reduced-motion alternative: a global `prefers-reduced-motion: reduce` rule sets all animation and transition durations to 0.01ms, disables smooth scrolling, and the autoplaying video is not rendered at all (JS matchMedia gate). All motion is triggered by CSS classes (IntersectionObserver adds a single class); no animation library is used.

### Breakpoints

sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536 (Tailwind defaults). The pill navigation renders at xl+; below xl the hamburger menu takes over.

---

## 2. Information Architecture (homepage)

| # | Section (id) | Purpose |
| --- | --- | --- |
| 1 | Hero (`home`) | Establish ZyloHex as a long-term institutional holding company within seconds |
| 2 | Company Overview (`overview`) | Who we are, what we believe, how we approach ownership |
| 3 | Our Vision (`vision`) | The philosophy of building businesses designed to last for generations |
| 4 | Portfolio (`portfolio`) | Portfolio philosophy with clearly marked conceptual placeholders |
| 5 | Industries (`industries`) | Twelve industries as expandable, keyboard accessible cards |
| 6 | Investment Philosophy (`philosophy`) | Eight numbered principles, editorial annual-report pattern |
| 7 | Operating System (`operating-system`) | The twelve-lens evaluation framework in four phases |
| 8 | Research & Insights (`research`) | Publication previews, all marked conceptual |
| 9 | Sustainability (`sustainability`) | Commitments framed as intentions, no claimed certifications |
| 10 | Leadership (`leadership`) | Fictional profiles clearly marked illustrative; governance note |
| 11 | Careers (`careers`) | Culture and long-term development; no fabricated openings |
| 12 | Investor Relations (`investor-relations`) | Placeholder document library, disclaimer, FAQ |
| 13 | Contact (`contact`) | Office placeholders, map placeholder, secure enquiry form |

Navigation mapping: primary destinations map to sections above; utility destinations map to Search (dialog), News (`#/news`), Careers (`#careers`), Governance (`#/governance`). Interior routes (`#/news`, `#/governance`, `#/privacy`) are clearly marked Phase 2 placeholder pages so no navigation item is ever a dead link.

---

## 3. Component Breakdown

Every component has one responsibility. All props are typed.

| Component | Responsibility | Props |
| --- | --- | --- |
| `ui/Container` | Constrain width and gutter | `children`, `size`, `className`, `as` |
| `ui/Divider` | Gold or faint horizontal rule | `tone`, `className` |
| `ui/Button` | Single CTA primitive (anchor or button) | `variant`, `size`, `href`, `external`, `onClick`, native attrs |
| `ui/SectionHeading` | Overline + h2 + lead paragraph | `overline`, `title`, `description`, `headingId` |
| `ui/Accordion` | WAI-ARIA disclosure pattern | `items: AccordionItem[]` |
| `ui/Reveal` | IntersectionObserver scroll reveal | `children`, `delayMs`, `as`, `className` |
| `ui/Marker` | Status chip (Placeholder / Illustrative / Conceptual) | `children` |
| `layout/Wordmark` | Hex mark + wordmark, links home | `className` |
| `layout/SiteHeader` | Fixed header: utility strip, pill, scroll state, overlay state | none |
| `layout/Navigation` | Desktop pill nav with active-section indicator | `activeSection` |
| `layout/MobileNavigation` | Hamburger dialog: focus trap, Escape, scroll lock | `open`, `onToggle`, `onClose`, `onOpenSearch` |
| `layout/SiteFooter` | Brand, nav columns, disclaimer, cookie re-open | none |
| `search/SearchModal` | Local index search dialog | `open`, `onClose` |
| `hero/Hero` | Full-screen hero composition | none |
| `hero/HeroMedia` | Video/poster layer with failure and reduced-motion fallbacks | none |
| `hero/HeroHeadline` | Staggered h1 with complete accessible phrase | none |
| `hero/HeroActions` | Primary/secondary CTAs | none |
| `hero/HeroFallback` | Static poster composition | none |
| `sections/*` (13) | One homepage section each, data-driven where appropriate | none |
| `pages/PlaceholderPage` | Shell for Phase 2 interior pages | `overline`, `title`, `intro`, `children` |
| `pages/NewsPage`, `GovernancePage`, `PrivacyPage` | Placeholder interior pages | none |
| `privacy/CookieConsent` | Honest consent banner with local preference storage | none |
| `hooks/usePrefersReducedMotion` | matchMedia reduced-motion tracking | none |
| `hooks/useFocusTrap` | Focus trapping and restoration for dialogs | `containerRef`, `active` |
| `data/*` | Typed content (industries, principles, operating system, publications, institution) | - |
| `lib/navigation` | Single source of truth for destinations + scroll helpers | - |
| `App` | Minimal hash router + page composition | - |

---

## 4. Design System Notes

- Grid: 12-column layouts for editorial splits (5/7, 4/8), 3-column grids for cards, single column for statements. No generic dashboard grids.
- Navigation: two-layer header. Utility strip (Search, News, Careers, Governance) sits above a floating pill (About, Vision, Portfolio, Industries, Philosophy, Research, Sustainability, Investor Relations, Contact). Active section gets a gold dot and `aria-current`.
- Buttons: one gold primary per view, white-outline secondary, text ghost. Uppercase micro labels, 2px radius.
- Cards: used sparingly (portfolio, leadership, IR documents); charcoal surfaces with hairline borders that warm to gold on hover.
- Dividers: fine gold rules for editorial emphasis, faint white rules elsewhere.
- Copy rules enforced: no banned words, no em/en dashes, no invented facts, placeholders always labeled.

---

## 5. Security Audit

Implemented in front-end:
- HTTPS-only asset references (all media and fonts are same-origin; production must serve HTTPS).
- No secrets in the bundle; no API keys; no third-party scripts.
- Client-side validation on the enquiry form with `noValidate` and explicit error messaging; honeypot field for bot noise.
- Input values are rendered as React text nodes (escaping by construction); no `dangerouslySetInnerHTML` anywhere.
- Secure external link behavior (`rel="noopener noreferrer"`) reserved for any future external links.
- Cookie consent stored locally with a documented preference; no trackers load either way.
- Search is a local static index; queries are never transmitted.

Requires backend or hosting configuration (documented, not implemented, because this is a static demo):
- Content Security Policy headers (script-src, style-src, media-src, img-src).
- Server-side validation, rate limiting, CSRF protection, and a secured form processing endpoint for the enquiry form.
- Security headers (HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
- HTTPS termination and certificate management.
- Logging and monitoring; secure session management for any future portal.

---

## 6. Performance Strategy

- LCP: the hero poster (1376x768 JPEG, 125 KB) is preloaded with `fetchpriority="high"` and painted by CSS background plus the video `poster`, so LCP does not depend on the video. Video is `preload="metadata"` and 820 kbps (1.85 MB), loaded lazily relative to the poster.
- Fonts: self-hosted woff2 subsets with `font-display: swap`; 10 woff2 files referenced by unicode-range, only the Latin subsets are fetched for this content.
- JS: one 215 KB bundle (64 KB gzip) including React 18; no router, no animation library, no third-party scripts. Interior placeholder pages are intentionally small; code splitting is not yet justified at this size.
- CLS: video and poster share a fixed full-viewport slot inside a `min-h-svh` section; poster has intrinsic dimensions and `object-cover`; no layout shifts from async media.
- Images: only one image asset on the site (hero poster); everything else is CSS/SVG. No below-the-fold images.
- Target: Lighthouse 90+/95+/95+/95+ and CWV under 2.5s LCP / 200ms INP / 0.1 CLS are targets, not guarantees; they must be measured in production with real hosting.

---

## 7. Phase 2 Destinations

`#/news`, `#/governance`, `#/privacy` are placeholder pages that state their status. Before production: real content, verified legal text, a real canonical domain, real office details, and a real form endpoint.

---

## 8. Verification Status

Verified: strict TypeScript build, production bundle generation, all assets served (poster, video, favicon, sitemap, robots), token classes present in compiled CSS, banned-word and em/en-dash scan clean, computed colour contrast for the palette (documented per token).

Not verified in this environment (no browser available): Lighthouse scores, screen reader output, keyboard flows in a real browser, autoplay behavior across browsers, layout at every breakpoint. These require production testing.

---

## 9. Interactive Functionality (added)

| Feature | Component | Behavior | Accessibility |
| --- | --- | --- | --- |
| Scroll progress bar | `ui/ScrollProgress` | Thin brand-gradient bar under the header fills as the reader scrolls | Decorative, `aria-hidden` |
| Sector ticker | `sections/SectorStrip` | Slow marquee of the twelve industries after the hero; pauses on hover | `aria-hidden` (content duplicated in Industries); static wrap under reduced motion |
| Industry filter | `sections/Industries` | Category chips (All / Industrial / Digital / Essential Services) with counts and a live results readout | `aria-pressed` chips, `aria-live` count |
| Compounding curve | `sections/CompoundingCurve` | Draggable 1–50 year horizon draws the compounding curve; constant 7% illustrative rate, clearly labeled conceptual | Slider has a label; readout is `aria-live`; no motion dependency |
| Framework test | `sections/FrameworkTest` | Six yes/no questions return an alignment verdict (strong / partial / outside standards) | Fieldset + legend per question, `aria-pressed` buttons, `role="status"` verdict |
| Newsletter signup | `ui/NewsletterSignup` | Validated email capture with success state; demonstration mode, no transmission | Label, error text, `aria-invalid`, `role="status"` |
| FAQ filter | `sections/InvestorRelations` | Search input filters the FAQ accordion live | Labelled input, `aria-live` count, empty state |
| Portfolio disclosure | `sections/Portfolio` | Native `<details>` disclosure per position ("How we would own this business") | Native disclosure, keyboard operable |
| Back to top | `ui/BackToTop` | Appears after 600px of scroll; smooth scroll, reduced-motion aware | Labelled button, visible focus |
| Closing callout | `sections/ClosingCallout` | Brand-gradient persuasive band before the footer with two CTAs | Standard heading structure and links |
| Hero scroll cue | `hero/Hero` | The cue is now a real button that scrolls to the overview | Labelled button |

Motion additions: `marquee` keyframes (52s linear, paused on hover, disabled under reduced motion). Everything else reuses the existing motion tokens.
