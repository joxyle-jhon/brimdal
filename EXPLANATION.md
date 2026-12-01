# Brimdal IT — What I Made, How, and Why

> Outcome documentation for the Digitalfeet Technical Web Designer test.

---

## 1. What I Made

A static, production-ready, responsive one-page homepage for **Brimdal IT** (a Bergen-based IT security and Microsoft 365 cloud specialist), built with plain semantic HTML5 (`index.html`), modular CSS (`styles.css`), and lightweight vanilla JavaScript (`script.js`) enhanced with **Lenis** smooth scrolling and **GSAP ScrollTrigger**.

### Key Outcomes
- **100% Verbatim Copy:** All 26 text strings from the brief appear word-for-word in the exact section order, verified mechanically with a Python diff script (`ALL PASS`).
- **Strict Brand Palette & Single Font:** Built exclusively from Navy (`#1B2A4A`), Beacon Orange (`#F26B21`), and White (`#FAFAFA`), set in a single Norwegian humanist grotesque typeface — **Schibsted Grotesk** (`400`, `400i`, `600`, `700`, `900`, SIL OFL 1.1).
- **Dark Mode Default + Full Light Mode:** Opens in Deep Navy Dark Mode by default, with a live Sun/Moon toggle that cleanly alternates surfaces, buttons, corner accents, icons, and the Hero canvas into Light Mode while maintaining WCAG AA/AAA contrast.
- **Responsive Across All Devices:** Audited at `360px`, `390px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow, a redesigned theme-adaptive mobile navigation view (`01`–`04` card rows + bottom CTA), staggered 2-column mobile stats, and cross-device scroll slides.
- **Technical SEO & Social Sharing Ready:** Includes canonical link, robots directives, geo metadata (`NO-46` / `Bergen`), Schema.org JSON-LD `@graph` (`ITService`, `LocalBusiness`, `OfferCatalog`, client `Review`), `robots.txt`, `sitemap.xml`, a transparent Orange-circle favicon (`assets/favicon.svg`), and a crisp `1200×630` social thumbnail (`assets/og-image.png`).

---

## 2. How I Built It

### Context-First AI Workflow
Instead of prompting an AI to "generate a website" blindly, I structured the project around explicit Markdown context files before writing production code:
1. **`BRAND.md`** — locked the three hex values, WCAG AA contrast matrix, single-font constraint, and logo placement rules.
2. **`CONTENT.md`** — locked all 26 verbatim brief strings as the single source of truth.
3. **`DESIGN.md`** — defined art direction, typographic scale, grid rhythm, and per-section choreography.
4. **`CLAUDE.md`** — set hard guardrails (no invented copy, no extra fonts, no framework bloat, no glassmorphism/generic SaaS slop).

### Iterative Visual & Interactive QA
Every major visual pass was verified in headless Chrome via Playwright across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844` / `360×640`), plus an automated verbatim copy check (`copycheck.py`) after every structural edit.

---

## 3. Why Every Major Decision Was Made

### Visual Storytelling for Worried Small-Business Owners
Brimdal IT's audience is small-business owners who know they need to move to the cloud but fear misconfigurations or Monday-morning lockouts. The page avoids noisy enterprise dashboards and tells one calm, coherent visual story:
- **Hero (`Safe in the cloud.`):** Opens on a clean two-column stage with an asymmetrical live HTML5 Canvas showing everyday business tools (desktop, laptop, phones, email, files) syncing smoothly to a central Cloud housing a Security Shield + Checkmark. Asymmetry keeps it feeling organic and alive rather than sterile.
- **The Problem (`Moving to the cloud should not keep you up at night.`):** Pairs a calm headline with a unified Night-Cloud & Security Shield emblem (crescent moon gently rising behind a protected cloud on scroll).
- **What we do (`#services`):** A kinetic 3-pillar slide (horizontal triptych on desktop, vertical accordion slide on mobile/tablet) that responds smoothly to both Lenis scroll-scrubbing and manual clicking without state conflict.
- **Three steps, no surprises (`#how-it-works`):** A depth-stacked 3-card deck where upcoming steps peek from behind and rise forward as you scroll. Giant tabular numbers (`01` / `02` / `03`) overlay the top-left corner of each solid card, paired with simple continuous-line IT icons (Risk Radar, System Setup + Shield, Monthly Calendar + Check).
- **What clients say (`.proof`):** Monumental diagonally staggered `120` and `15` stats above a full-margin testimonial deck with subtle left/right back-peek slides suggesting depth without inventing fake extra quotes.
- **About us (`#about`) & Contact (`#contact`):** An 8-person Bergen security constellation orbiting a central shield, closing on a high-contrast CTA, signature Orange sun, and a structured Navy studio footer.

### Honest Accessibility & Contrast Engineering
Strict 3-colour palettes introduce a well-known WCAG trap: pure `#F26B21` Orange on `#FAFAFA` White (and White text on Orange buttons) only scores **2.92:1** (fails WCAG AA).
- **Dark Mode buttons:** Deep Navy `#1B2A4A` text on `#F26B21` Orange fill = **4.67:1 (AA pass)**.
- **Light Mode buttons:** Deep Navy `#1B2A4A` fill with `#FAFAFA` White text = **13.6:1 (AAA pass)**, flipping to Orange/Navy on hover.
- **Light Mode Orange typography:** Derived strictly from our brand palette using `color-mix(in srgb, #F26B21 82%, #1B2A4A 18%)` (~**4.9:1 AA pass** on `#FAFAFA`), preserving warm Brimdal Orange typographic contrast across Light Mode without failing readability.
- **Motion & Keyboard Accessibility:** All motion respects `prefers-reduced-motion: reduce`, includes a keyboard-only `"Skip to main content"` link, semantic landmarks, and `44px+` mobile touch targets.

### Documented Deviations & Trade-Offs
- **Subtle Tonal Surface Steps:** Alternating sections use a quiet single-hue tonal step (`#14203A` in Dark Mode; `color-mix(in srgb, #FAFAFA 91%, #1B2A4A 9%)` in Light Mode) derived from the brand Navy/White to separate sections cleanly without harsh divider lines or foreign colours.
- **Solid Surfaces Over Glassmorphism:** Replaced translucent frosted cards with crisp solid Navy/White architectural cards and signature bottom-right corner circles (Orange in Dark Mode, Navy in Light Mode) for cleaner contrast and better scroll performance.
- **Logo Placeholder:** `assets/brimdal-logo.svg` (and the matching inline `Schibsted Grotesk` SVG wordmark in `index.html`) serves as a faithful placeholder because the official logo file was not bundled in the initial folder. It can be swapped directly for the official file before final production launch.

---

## 4. What I Would Do With More Time
- Self-host subset `Schibsted Grotesk` WOFF2 font files to eliminate the Google Fonts round-trip.
- Replace the placeholder logo with the official outlined Brimdal logo file and generate multi-size PNG touch icons (`180×180`, `512×512`) plus a `manifest.webmanifest`.
- Run real-device QA on physical iOS Safari and Android Chrome to fine-tune touch momentum around pinned ScrollTrigger sections.
