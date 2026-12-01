# CLAUDE.md — Rules for any AI working on this project

Source of truth: `Brimdal_Test_Brief.pdf` (Digitalfeet design test). `CONTENT.md` holds the copy verbatim.

## Fixed (never change)
1. **Copy:** use every word in `CONTENT.md` exactly as written, in order. Don't add taglines, eyebrows, labels, badges or microcopy. Only invisible functional text is allowed (`alt`, `aria-label`, `<title>`, `<meta>`).
2. **Colours:** only `#1B2A4A` (navy), `#F26B21` (orange), `#FAFAFA` (white). No greys, no black, no rgba tints, no other hues. This applies to light AND dark mode.
3. **Font:** one family only: Schibsted Grotesk (OFL), weights 400/600/700.
4. **Logo:** use the supplied file in `/assets/` untouched. Never redraw, recolour, crop or add effects. It always sits on navy.
5. **Images:** none, or only ones we have rights to (credit them in `CREDITS.md`).

## Contrast rules (from the three colours)
- Navy on white / white on navy: 13.6:1 for everything.
- Navy text on orange: 4.67:1, used for buttons.
- Orange text on navy: 4.67:1, used for numbers and accents.
- White on orange / orange text on white: 2.9:1, **never for text**.

## Stack
- Static `index.html` + `styles.css` + `script.js`. No build step.
- Lenis (smooth scroll) + GSAP ScrollTrigger (pins, scrubs), loaded from CDN.
- All motion goes inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`. Pinned scenes run only at ≥1024px. Mobile and reduced-motion users get plain stacked content.
- Every section is `min-height: 100dvh`.

## Log deviations
Any pushback (section order, dark mode, etc.) goes in `EXPLANATION.md` with the reason.
