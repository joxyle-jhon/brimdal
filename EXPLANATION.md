# Brimdal IT — What I Made, How, and Why

> Outcome documentation for the Digitalfeet Technical Web Designer test.

---

## 1. What I Made

A static, production-ready, responsive one-page homepage for **Brimdal IT** (a Bergen-based IT security and Microsoft 365 cloud specialist), built with plain semantic HTML5 (`index.html`), modular CSS (`styles.css`), and lightweight vanilla JavaScript (`script.js`) enhanced with **Lenis** smooth scrolling and **GSAP ScrollTrigger**.

### Key Outcomes
- **100% Verbatim Copy:** All 26 text strings from the brief appear word-for-word in the exact section order, verified mechanically with a Python diff script (`ALL PASS`).
- **Strict 3-Colour Alternating Rhythm & Single Font:** Built strictly from the three brand colours ONLY — Navy (`#1B2A4A`), Beacon Orange (`#F26B21`), and White (`#FAFAFA`) — with zero extra hex codes, zero greys, and zero `rgba()`. Sections alternate cleanly between Navy and White (`Hero` Navy → `The Problem` White → `What we do` Navy → `Three steps` White → `What clients say` Navy → `About us` White → `Contact & Footer` Navy). Set in a single Norwegian humanist grotesque typeface — **Schibsted Grotesk** (`400`, `400i`, `600`, `700`, `900`, SIL OFL 1.1).
- **Responsive Across All Devices:** Audited at `360px`, `390px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow, a redesigned mobile navigation view (`01`–`04` card rows + bottom CTA), staggered 2-column mobile stats, and cross-device scroll slides.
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
- **Navy sections (`Hero`, `What we do`, `What clients say`, `Contact`):** `#FAFAFA` body text (**13.6:1 AAA**), `#F26B21` Orange emphasis & display accents (**4.67:1 AA**), and `#1B2A4A` Navy text on `#F26B21` Orange buttons (**4.67:1 AA**).
- **White sections (`The Problem`, `Three steps`, `About us`):** `#1B2A4A` Navy typography, crisp `1.5px solid #1B2A4A` card frames, and `#1B2A4A` shields/badges (**13.6:1 AAA**), using `#F26B21` Orange strictly for non-text icons, checkmarks inside Navy shields, and progress indicators so no unreadable Orange text ever sits on White.
- **Motion & Keyboard Accessibility:** All motion respects `prefers-reduced-motion: reduce`, includes a keyboard-only `"Skip to main content"` link, semantic landmarks, and `44px+` mobile touch targets.

### Documented Decisions & Trade-Offs
- **No Unrequested Theme Toggle:** Removed an earlier Dark/Light theme switcher to stay 100% faithful to the brief's scope and strict 3-colour system, using a balanced alternating Navy ↔ White section rhythm instead.
- **Solid Architectural Surfaces Over Glassmorphism:** Used crisp solid `#1B2A4A` / `#FAFAFA` cards with clean hairline borders and signature bottom-right corner circles (Orange on Navy sections, Navy on White sections) for maximum contrast and smooth scroll performance.
- **Logo Placeholder:** `assets/brimdal-logo.svg` (and the matching inline `Schibsted Grotesk` SVG wordmark in `index.html`) serves as a faithful placeholder because the official logo file was not bundled in the initial folder. It can be swapped directly for the official file before final production launch.

---

## 4. What I Would Do With More Time
- Self-host subset `Schibsted Grotesk` WOFF2 font files to eliminate the Google Fonts round-trip.
- Replace the placeholder logo with the official outlined Brimdal logo file and generate multi-size PNG touch icons (`180×180`, `512×512`) plus a `manifest.webmanifest`.
- Run real-device QA on physical iOS Safari and Android Chrome to fine-tune touch momentum around pinned ScrollTrigger sections.
