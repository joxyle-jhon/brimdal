# Brimdal IT — Brand Guidelines

## 1. Brand Identity
- **Company:** Brimdal IT AS
- **Location:** Strandgaten 12, 5013 Bergen, Norway
- **What we do:** Help small and medium-sized businesses move to the cloud (Microsoft 365) safely — mapping risk, setting up security, and following up monthly.
- **Tone & posture:** Calm, plain-spoken, reliable, human-scale (eight people in Bergen). No enterprise jargon, no fear-mongering, no startup hype.

---

## 2. Colour Palette (Strict — Three Colours Only)

Only these three solid colours may appear anywhere in the interface (including text, borders, rules, SVG graphics, focus rings, and backgrounds). No greys, no pure black (`#000000`), no pure white (`#FFFFFF`), no foreign hues, and no opacity-tinted fills to simulate extra shades.

| Token | Name | Hex | Role |
| :--- | :--- | :--- | :--- |
| `--color-navy` | Deep Navy | `#1B2A4A` | Night, depth, authority, primary text on light, primary dark sections |
| `--color-white` | Crisp White | `#FAFAFA` | Daylight, clarity, primary text on dark, primary light sections |
| `--color-orange` | Beacon Orange | `#F26B21` | Single point of focus: primary CTAs, the recurring circle motif, key accents |

### WCAG AA Contrast Matrix
Verified relative luminance ratios for the exact three brand colours:

| Foreground | Background | Ratio | WCAG AA Verdict | Usage Rule |
| :--- | :--- | :--- | :--- | :--- |
| `#1B2A4A` (Navy) | `#FAFAFA` (White) | **13.6 : 1** | Pass (AAA) | All body text, headings, and hairlines on light surfaces |
| `#FAFAFA` (White) | `#1B2A4A` (Navy) | **13.6 : 1** | Pass (AAA) | All body text, headings, and hairlines on dark surfaces |
| `#F26B21` (Orange) | `#1B2A4A` (Navy) | **4.67 : 1** | Pass (AA) | Display numbers, active states, and accent text on Navy |
| `#1B2A4A` (Navy) | `#F26B21` (Orange) | **4.67 : 1** | Pass (AA) | **Primary CTA button text** (Navy text on Orange fill) |
| `#FAFAFA` (White) | `#F26B21` (Orange) | **2.92 : 1** | **FAIL** | **Forbidden for text.** Never place white text on orange buttons. |
| `#F26B21` (Orange) | `#FAFAFA` (White) | **2.92 : 1** | **FAIL** | **Forbidden for readable text.** Use orange on white strictly for non-text visual motifs or graphical markers paired with navy text. |

---

## 3. Typography (Single Family Only)
- **Font family:** **Schibsted Grotesk**
  - **Origin:** Designed in Norway (originally for Schibsted by Bakken & Bæck / Bold Scandinavia). Contemporary Nordic neo-grotesque with crisp ink-trap character and strong tabular numerals.
  - **Licence:** SIL Open Font License 1.1 (free for commercial and web use).
  - **Loading:** Load only the weights actually used (`400`, `600`, `700`) with `font-display: swap` (via Google Fonts or self-hosted WOFF2 in `/fonts/`).
  - **Fallback stack:** `'Schibsted Grotesk', sans-serif` (only as a fallback while swapping; never ship Inter, Roboto, Space Grotesk, Poppins, or system UI defaults as the intended face).
- **Hierarchy:** Achieved strictly through fluid size (`clamp()`), weight (`400` / `600` / `700`), tracking (tight on display, normal on body), and spatial rhythm — never by introducing a second font.

---

## 4. Logo Rules
- **Source file:** Supplied Brimdal logo in `/assets/` *(pending confirmation of exact filename in `/assets/`)*.
- **Appearance:** Orange circle with the white wordmark "BRIMDAL", designed to sit on Navy (`#1B2A4A`).
- **Integrity:**
  - Use the supplied asset file directly (`<img>` with explicit `width` and `height`).
  - Do **not** redraw, recolour, stretch, crop, re-typeset, rotate, or add drop shadows/glows.
  - Maintain generous clear space around the mark (minimum equal to the cap-height of the wordmark on all sides).
  - Always place the logo on a Navy (`#1B2A4A`) surface so it matches its intended background.
- **Favicon:** Derived simply from the brand's orange circle (`#F26B21`) on navy (`#1B2A4A`) as a clean inline SVG favicon.

---

## 5. Imagery & Graphics Rules
- **Preferred approach:** Zero stock photography. All visual storytelling is built with typography, negative space, hairline geometry, and lightweight inline SVG motifs constructed strictly from `#1B2A4A`, `#FAFAFA`, and `#F26B21`.
- **Forbidden imagery:** No generic stock photos, no glowing padlocks, no shield icons, no cloud clip-art, no emoji, no Lucide/Heroicons icon rows in rounded cards.
- **If photography is ever added later:** Must be CC0/Unsplash/Pexels, documented in `CREDITS.md` (author, URL, licence), and colour-treated into strict `#1B2A4A` / `#FAFAFA` duotone so zero foreign colours enter the page.
