# ROLE
You are a senior technical web designer with strong taste and a bias for restraint. You are building a real, production-quality homepage for a design test. The reviewers will reject anything that looks like AI slop or a template. Your job is to make something that looks art-directed by a human.

# THE TASK
Design and build the homepage for **Brimdal IT**, a made-up IT company in Bergen, Norway. It helps small and medium businesses move to the cloud (Microsoft 365) safely. Then prepare it for deployment on a free host (Netlify, Cloudflare Pages, Vercel or GitHub Pages).

Time budget is two days, so be pragmatic: one page, no CMS, no framework unless it clearly helps. Plain HTML + CSS + a little vanilla JS is preferred, because the hand-in is a folder of HTML files.

# HARD RULES (non-negotiable)
1. **Text is fixed.** Use every word of the copy below exactly as written: same wording, same punctuation, same order within each section. Do not add, rewrite, shorten, or "improve" any copy. No invented taglines, microcopy, labels, eyebrows, badges, or lorem ipsum. If a UI need arises (e.g. alt text, aria-labels), keep it functional and invisible.
2. **Colours: only these three, nothing else.**
   - Navy `#1B2A4A`
   - Orange `#F26B21`
   - White `#FAFAFA`
   No greys, no black, no gradients to other hues, no tints made with opacity for large fills. Define them as CSS custom properties and use nothing outside them. Thin lines and text may only be one of the three solid colours.
3. **One font only**, free for web use (open licence, self-hosted or Google Fonts). Recommended: **Schibsted Grotesk** (Norwegian-made, OFL, with real character). Alternatives: Hanken Grotesk or Familjen Grotesk. Do NOT use Inter, Roboto, Space Grotesk, Poppins, or system defaults. Create hierarchy with size, weight, tracking and case within the single family. Load only the weights used, with `font-display: swap`.
4. **Logo:** use the supplied Brimdal logo file from `/assets/` exactly as given. Do not redraw, recolour, stretch, crop, re-typeset or add effects. Keep clear space around it. Use the version that fits the background (the supplied logo is an orange circle with the white wordmark "BRIMDAL", designed for navy).
5. **Images:** my choice, but I must be allowed to use them. Prefer none, or CSS/SVG graphics built from the three brand colours. If using photography, use only CC0/Unsplash/Pexels images, and list the author, URL and licence in `CREDITS.md`. Any photo must be treated to fit the palette (e.g. navy duotone) so no foreign colours appear.
6. **It must not look like AI slop or a template.** See the anti-slop list below.
7. **Allowed to push back** on anything except text and brand. For example, I may reorder sections if I explain why in the documentation. Flag any deviation explicitly in `EXPLANATION.md`.

# THE COPY (use exactly as written)

## 1. Top of the page
- Menu: Services, How it works, About us, Contact
- Headline: Safe in the cloud.
- Text: Brimdal IT helps small and medium sized businesses move to the cloud safely. We map the risk, set up the security and follow up after, so you can spend your time on what you are good at.
- Button: Book a free cloud check

## 2. The problem
- Headline: Moving to the cloud should not keep you up at night.
- Text: Most small businesses know they should move to the cloud. Few have the time to do it right. A wrong setting can open your files to the world, or lock your team out on a Monday morning.

## 3. Services
- Headline: What we do
1. Cloud move. We move your email, files and systems to Microsoft 365, without losing a single email.
2. Security setup. Two step login, backups and access rights, set up the right way from day one.
3. Follow up. We check your setup every month and tell you in plain words what we found.

(The bold lead-in "Cloud move." / "Security setup." / "Follow up." is the service title; the rest is its description.)

## 4. How it works
- Headline: Three steps, no surprises
1. We map the risk. A free cloud check shows where you stand today.
2. We set it up. We move you and secure everything, at a fixed price.
3. We follow up. A monthly check, so it stays safe.

## 5. What clients say
- Quote: “Brimdal moved us to Microsoft 365 in two weeks. Nobody in the team lost a day of work.”
- Name: Kari Nilsen, general manager, Fjordbakeriet AS
- Numbers: 120 businesses moved to the cloud. 15 years in IT security.

(Treat "120" and "15" as big display numbers with their labels "businesses moved to the cloud" and "years in IT security".)

## 6. About us
- Headline: A small team that knows IT security
- Text: We are eight people in Bergen. We have worked with IT security since 2011, and we only take on as many clients as we can follow up properly.

## 7. Contact
- Headline: Not sure where to start?
- Text: Book a free 30 minute cloud check. No sales pitch, only an honest look at where you stand.
- Button: Book a free cloud check
- Footer: Brimdal IT AS, Strandgaten 12, 5013 Bergen. post@brimdal.no. +47 55 00 00 00. brimdal.no

# FUNCTIONAL REQUIREMENTS
- Nav links smooth-scroll to anchors: Services → #services, How it works → #how-it-works, About us → #about, Contact → #contact. Respect `prefers-reduced-motion`.
- Both "Book a free cloud check" buttons go to `#contact` (hero) and `mailto:post@brimdal.no?subject=Book a free cloud check` (contact section), or one consistent approach. No fake forms and no extra form copy.
- Footer email is a `mailto:`, phone is a `tel:+4755000000` link.
- Sticky or smartly-hiding header with the logo and menu; a clear mobile menu (no generic hamburger-slide-in cliché; make it considered).
- Fully responsive: design mobile-first (360px) up to wide desktop (1600px+). Test at 360, 768, 1024, 1440.
- `<html lang="en">`, semantic landmarks (`header, nav, main, section, footer`), one `h1`, logical heading order, visible focus states, WCAG AA contrast (check orange text on navy and white; use orange for large text/graphics/buttons where contrast fails on white).
- Performance: no heavy libraries, Lighthouse 95+ on all four categories, images lazy-loaded with width/height set, total page weight small.
- Add proper `<title>`, meta description (use the hero text), Open Graph tags, a favicon derived from the logo's orange circle, and `theme-color` navy. These are metadata, not visible copy.

# DESIGN DIRECTION
Concept to start from (feel free to improve it, but commit to one idea): **The page is a calm sky and a steady horizon.** The brand's orange circle (from the logo) acts as a single recurring motif: a sun, a moon, a status light, a "secured" dot. It moves or changes across the page to tell the story from worry (night, "keep you up at night") to calm (day, "safe in the cloud"). Navy = night / depth, white = daylight / clarity, orange = the one point of focus and every action.

Principles:
- **Restraint.** Orange is used rarely, so it always means "look here" (the CTA, the motif, key numbers). Big navy and white fields, generous whitespace, strong typographic scale.
- **Typography is the main design tool.** Oversized headline for "Safe in the cloud.", tight tracking on display sizes, comfortable 60-70ch measure for body text, clear scale (e.g. a fluid `clamp()` type scale).
- **Editorial layout, not a card grid.** Use an asymmetric grid, big numerals, rules/lines, and overlapping or offset elements. Break the grid on purpose in at least two places.
- **Services:** avoid three identical icon cards. Try a numbered, list-like editorial layout with large 01/02/03 numerals, hairlines, and hover/focus states.
- **How it works:** a connected three-step sequence (a line or path that "completes" as you scroll, ending in the safe/orange state).
- **Social proof:** the quote set large and confident, with the numbers as big display figures (optionally a subtle count-up, once, reduced-motion safe).
- **About us:** human and small-scale. A typographic treatment is fine; an "eight people" idea (eight dots, e.g.) may be expressed visually without adding copy.
- **Contact:** the closing moment. Calm, full-bleed navy, strong CTA, clean footer with the address details.
- **Interactions:** small, purposeful, performant (CSS first; vanilla JS + IntersectionObserver). Examples: scroll-linked sun/horizon shift, button hover states with a tactile feel, link underline animations, staggered reveals. No parallax overload, no auto-playing carousels, no cursor gimmicks.

# ANTI-SLOP CHECKLIST (do not do any of these)
- Purple/blue gradients, glassmorphism, glowing orbs, mesh gradients
- Generic stock imagery of people high-fiving or glowing padlocks/shield icons/cloud clip-art
- Emoji or Lucide/Heroicons icon rows in rounded cards with shadows
- Three-column equal feature cards as the default layout
- Centered-everything hero with a pill badge above the headline
- Inter/Space Grotesk, default Tailwind look, rounded-2xl everywhere, drop shadows everywhere
- Fake logos "trusted by" strips, fake testimonials beyond the one provided, fake stats
- Lorem ipsum or invented copy of any kind
- Decoration that doesn't carry meaning

If a choice is the first thing a template would do, do something else and note why.

# PROCESS (do this in order)
1. **Write context files first** (these are handed in with the project):
   - `BRAND.md`: palette, font choice + licence, logo rules, imagery rules.
   - `CONTENT.md`: the fixed copy verbatim, section by section.
   - `DESIGN.md`: concept, type scale, spacing system, grid, motion principles, section-by-section layout plan.
   - `CLAUDE.md` (or `AGENTS.md`): short rules for any AI working on the project (the hard rules above).
2. Propose 2 distinct layout concepts in a few lines each, pick one, and say why. Then build.
3. Build `index.html`, `styles.css` (or inline `<style>` if single file is cleaner), `script.js`, `/assets/`. Keep the code clean, commented where non-obvious, with CSS variables for colours, type and spacing.
4. Self-review against: hard rules (diff the copy against CONTENT.md word for word), contrast, responsiveness, keyboard nav, reduced-motion, Lighthouse, and the anti-slop list. Fix what fails.
5. Write `EXPLANATION.md` (the short hand-in document): what I made, how I made it (tools and AI workflow, which context files I used), why (design decisions tied to the brand and audience: small-business owners who are anxious about IT), any pushback or deviations (e.g. section order) with reasons, and what I'd do with more time. Keep it short and honest; I will present it in a 20–30 minute talk.
6. Add `README.md` with deployment steps for the free host and the live URL placeholder, plus `CREDITS.md` for any third-party assets and fonts.

# DELIVERABLES
- A working, responsive homepage in the project folder, ready to deploy as static files
- All `.md` context files listed above
- `EXPLANATION.md`s
- Zip-ready folder structure:
  /index.html, /styles.css, /script.js, /assets/, /fonts/ (if self-hosted), BRAND.md, CONTENT.md, DESIGN.md, CLAUDE.md, EXPLANATION.md, README.md, CREDITS.md

Start by confirming the logo filename in /assets/, then write the context files, then show me your two layout concepts before building.