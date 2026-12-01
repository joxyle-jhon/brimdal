# Brimdal IT — What I Made, How, and Why

**Live site:** https://brimdal-jhonlloyd-omblero.vercel.app/

## What
A static, responsive one-page homepage for **Brimdal IT** (`index.html`, `styles.css`, `script.js`) deployed on Vercel. It follows every constraint in the brief:
- **Exact copy:** All 26 strings verbatim, in the original order (verified via automated diff).
- **3 colours only:** Navy (`#1B2A4A`), Orange (`#F26B21`), and White (`#FAFAFA`), alternating cleanly across sections — zero extra hex codes or greys.
- **1 font only:** **Schibsted Grotesk** (Norwegian, OFL 1.1).
- **Production basics:** Responsive from `360px` to `1440px`, accessible (`prefers-reduced-motion`, skip link, semantic landmarks), technical SEO (`JSON-LD`, `robots.txt`, `sitemap.xml`, `1200×630` OG thumbnail, transparent Orange favicon).

## How
- **Context-first AI workflow:** Wrote `BRAND.md`, `CONTENT.md`, `DESIGN.md`, and `CLAUDE.md` before coding so the AI worked strictly against the brief.
- **Lightweight stack:** Plain HTML/CSS/JS with **Lenis** smooth scroll and **GSAP ScrollTrigger** for calm pinned slides (zero frameworks or build step).
- **Visual & copy QA:** Checked every section in headless Chrome across mobile (`360px`/`390px`), tablet (`768px`), and desktop (`1440px`), and ran a script after edits to confirm zero copy drift.

## Why
Brimdal IT's audience is small-business owners who worry about cloud security. The design avoids enterprise clutter and tells a calm, linear story:
- **Visual storytelling:** An asymmetrical live Cloud + Shield canvas in the Hero, a Night-Cloud emblem for *"keep you up at night"*, interactive scroll/click slides for **What we do** and **Three steps, no surprises**, staggered `120` / `15` proof stats, and an 8-person Bergen orbit for **About us**.
- **Contrast & restraint:** Alternating Navy ↔ White sections keep body copy at **13.6:1 (AAA)** and CTA buttons (`#1B2A4A` on `#F26B21`) at **4.67:1 (AA)**, reserving Orange for focal moments and actions.
- **Scope discipline:** Removed an earlier Dark/Light theme toggle and glassmorphism to stay 100% faithful to the brief's strict 3-colour system and keep scroll performance crisp.
