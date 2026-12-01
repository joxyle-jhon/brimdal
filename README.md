# Brimdal IT — Homepage

A static, production-ready one-page homepage for **Brimdal IT** (Bergen, Norway), built with semantic HTML5, modern CSS, and lightweight vanilla JavaScript (Lenis + GSAP ScrollTrigger). Zero frameworks, zero build step, Dark Mode default with full Light Mode toggle, strict adherence to the three-colour brand system (`#1B2A4A`, `#F26B21`, `#FAFAFA`), single font family (`Schibsted Grotesk`), and 100% verbatim copy from the brief.

**Live URL (Vercel):** `https://<your-project>.vercel.app` *(update once deployed)*

---

## Hand-In Deliverables Checklist

1. **Live link:** Deploy this repository directly to Vercel (see below) and paste the `*.vercel.app` URL above.
2. **Project folder & AI context files:** All static site files (`index.html`, `styles.css`, `script.js`, `assets/`) plus all Markdown context files (`BRAND.md`, `CONTENT.md`, `DESIGN.md`, `CLAUDE.md`, `CREDITS.md`) are included in the root.
3. **Outcome write-up:** See [EXPLANATION.md](./EXPLANATION.md) — covers what was made, how it was built with AI, and why each design & engineering decision was chosen (structured for the 20–30 minute walkthrough).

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
├── styles.css              # Design system, Dark/Light tokens, responsive mobile-first layouts
├── script.js               # Theme switcher, mobile drawer, Hero Cloud Canvas, Lenis + GSAP ScrollTrigger
├── vercel.json             # Static caching & security headers for Vercel deployment
├── robots.txt              # Search crawler rules & sitemap pointer
├── sitemap.xml             # XML sitemap
├── assets/
│   ├── brimdal-logo.svg    # Placeholder logo (replace with official supplied Brimdal logo file)
│   ├── favicon.svg         # Transparent Beacon Orange circle favicon (zero blue box)
│   └── og-image.png        # 1200×630 Open Graph / Twitter social preview thumbnail
├── EXPLANATION.md          # Hand-in outcome document (what I made, how, and why)
├── BRAND.md                # Brand palette, WCAG AA contrast math, font & logo rules
├── CONTENT.md              # Fixed verbatim brief copy (source of truth)
├── DESIGN.md               # Art direction, typography, grid & section architecture
├── CLAUDE.md               # Guardrails & constraints used with AI
├── CREDITS.md              # Font, library & asset attributions
└── README.md               # This file
```

---

## Deploying to Vercel

This is a zero-build static site — `vercel.json` is already configured in the root.

### Option A: Vercel CLI (Fastest)
```powershell
npx vercel --prod
```
Accept the defaults (**Framework Preset:** `Other`, **Build Command:** *none*, **Output Directory:** `.`).

### Option B: Vercel Dashboard (GitHub / GitLab / Bitbucket)
1. Push this folder to a Git repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep **Framework Preset:** `Other`, leave **Build Command** empty, and leave **Root Directory** as `./`.
4. Click **Deploy**.

### Post-Deploy Checklist
- [ ] Paste your live `https://<your-project>.vercel.app` URL at the top of this `README.md`.
- [ ] Replace `https://brimdal.no/assets/og-image.png` in `index.html` with your live `*.vercel.app` URL if you want social link previews to load immediately on the staging subdomain.
- [ ] Replace `assets/brimdal-logo.svg` (and swap the inline header/footer `<svg>` to `<img>` if needed) once the official supplied logo file is provided.
