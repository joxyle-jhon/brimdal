# Brimdal IT — Homepage

A static, production-ready one-page homepage for **Brimdal IT** (Bergen, Norway), built with semantic HTML5, modern CSS, and lightweight vanilla JavaScript (Lenis + GSAP ScrollTrigger). Zero frameworks, zero build step, strict adherence to the three-colour brand system (`#1B2A4A`, `#F26B21`, `#FAFAFA`) in an alternating Navy ↔ White section rhythm, single font family (`Schibsted Grotesk`), and 100% verbatim copy from the brief.

**Live URL:** https://brimdal-jhonlloyd-omblero.vercel.app/

---

## Hand-In Deliverables

1. **Live homepage:** https://brimdal-jhonlloyd-omblero.vercel.app/
2. **Project folder & AI context files:** All static site files (`index.html`, `styles.css`, `script.js`, `assets/`) plus all Markdown context files (`BRAND.md`, `CONTENT.md`, `DESIGN.md`, `CLAUDE.md`, `CREDITS.md`) are included in this repository.
3. **Outcome write-up:** [EXPLANATION.md](./EXPLANATION.md) — explains what was made, how it was built with AI context files and visual QA, and why each design & engineering choice was made.

---

## Local Preview

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. *(Or run `python -m http.server 3000` / `npx serve .`.)*

---

## Project Structure

```text
/
├── index.html              # Semantic HTML5 homepage (26 verbatim brief strings + Technical SEO & JSON-LD)
├── styles.css              # Strict 3-colour alternating Navy/White design system & responsive layouts
├── script.js               # Mobile drawer, Hero Cloud Canvas, Lenis + GSAP ScrollTrigger pinned slides
├── vercel.json             # Static caching & security headers for Vercel deployment
├── robots.txt              # Search crawler rules & sitemap pointer
├── sitemap.xml             # XML sitemap
├── assets/
│   ├── brimdal-logo.svg    # Brimdal logo file (ready to swap with official supplied logo)
│   ├── favicon.svg         # Transparent Beacon Orange circle favicon
│   └── og-image.png        # 1200×630 Open Graph / Twitter social preview thumbnail
├── EXPLANATION.md          # Hand-in outcome document (what I made, how, and why)
├── BRAND.md                # Brand palette, WCAG contrast rules, font & logo guidelines
├── CONTENT.md              # Fixed verbatim brief copy (source of truth)
├── DESIGN.md               # Art direction, typography, grid & section architecture
├── CLAUDE.md               # Guardrails & constraints used with AI
├── CREDITS.md              # Font, library & asset attributions
└── README.md               # This file
```

---

## Deployment (Vercel)

Deployed as a zero-build static site on Vercel (`vercel.json` configured with `cleanUrls`, immutable asset caching, and security headers):

- **Production URL:** https://brimdal-jhonlloyd-omblero.vercel.app/
- **CLI redeploy:** `npx vercel --prod` (or automatic deploy on push to `main`).
