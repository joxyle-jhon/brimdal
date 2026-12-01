# Brimdal IT — Design System

## Concept: one orange circle, from night to day
The orange circle from the Brimdal logo is the only motif on the page. It tells one story as you scroll: worry at night → calm in the cloud.

| Scene | What the circle does |
| :-- | :-- |
| 1. Hero | A large orange sun with an orbit ring that follows the pointer. |
| 2. Problem | A navy "eclipse" disc with an orange dot crosses the horizon line as you scroll (night). |
| 3. Services | An orange beacon on each plate marks "this one is handled". |
| 4. How it works | Rings on a rail turn solid orange as each step finishes. |
| 5. Proof | Orange numbers on navy, plus one orange dot above the quote. |
| 6. About | Eight circles in an orbit (eight people in Bergen). One is orange. |
| 7. Contact | A huge orange ring rises behind the last headline (sunrise). |

## 60 / 30 / 10 colour split
| Share | Light mode | Dark mode |
| :-- | :-- | :-- |
| 60% base | White `#FAFAFA` | Navy `#1B2A4A` |
| 30% secondary | Navy (text, lines, contrast plates) | White (text, lines) |
| 10% accent | Orange (CTA, circle, progress, numbers) | Orange |

Some parts stay navy in both modes on purpose: the logo island (the logo is designed for navy), "How it works", the stat plates (orange numbers only pass AA on navy) and the contact finale.

## Type (Schibsted Grotesk only)
| Role | Size | Weight / tracking |
| :-- | :-- | :-- |
| Hero | `clamp(3.75rem, 12.5vw, 12.25rem)` | 700 / -0.055em, leading 0.87 |
| Finale + problem headline | `clamp(2.5rem, 8.5vw, 7.75rem)` | 700 / -0.05em |
| Section headline | `clamp(2.25rem, 4.6vw, 4.25rem)` | 700 / -0.04em |
| Stat numbers | `clamp(4.25rem, 8.5vw, 7.75rem)` | 700, tabular |
| Quote | `clamp(1.6rem, 3.2vw, 2.85rem)` | 600 |
| Body | `clamp(1rem, 1.05vw, 1.125rem)` | 400, max 44–58ch |

## Layout
- Each section is a `100dvh` scene. Content uses a 12-column grid at ≥1024px and a single column below.
- Shape system: concentric "double bezel" plates (outer 2rem radius, inner radius = outer minus padding) and pill buttons. The rule is applied everywhere.
- Nav: a floating pill, not an edge-to-edge bar. On mobile: a full-screen navy overlay whose links slide up in a stagger.

## Motion
- Lenis smooth scroll driven by `gsap.ticker`. `ScrollTrigger.update` runs on every Lenis scroll.
- Pinned at ≥1024px: Services (three plates stack in depth) and How it works (horizontal pan).
- Scrubbed: eclipse disc, orbit rotation, finale ring, 2px progress bar.
- Easing: `cubic-bezier(0.32, 0.72, 0, 1)`, never linear or ease-in-out for UI.
- Reduced motion: no Lenis, no pins, no scrubs. Content shows straight away.
