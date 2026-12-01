# BRIMDAL IT
## Project Documentation: What I Made, How, and Why
*Digitalfeet Technical Web Designer Test*

---

## 1. What I Made

I designed and developed a responsive, production-ready, one-page homepage for **Brimdal IT**, a Bergen-based IT security and Microsoft 365 cloud specialist.

The website was built using:
- **HTML5** for semantic structure.
- **CSS3** for styling and responsive layouts.
- **Vanilla JavaScript** for interactions.
- **Lenis** for smooth scrolling.
- **GSAP ScrollTrigger** for scroll-based animations.

### Key Deliverables
- **Content Accuracy:** All 26 text strings from the brief were preserved word-for-word and verified using an automated Python script.
- **Brand Consistency:** Strictly followed the three official colours: Navy (`#1B2A4A`), Orange (`#F26B21`), and White (`#FAFAFA`), using only Schibsted Grotesk as the typeface.
- **Responsiveness:** Tested across `360px`, `390px`, `768px`, `1024px`, and `1440px` screen widths with no horizontal overflow.
- **SEO Readiness:** Implemented metadata, Schema.org structured data, `robots.txt`, `sitemap.xml`, favicon, and social sharing image.

---

## 2. How I Built It

### Context-First AI Workflow
Instead of relying on a single AI-generated website prompt, I established project-specific documentation to guide development:
- **`BRAND.md`:** Defined brand colours, typography, contrast, and logo rules.
- **`CONTENT.md`:** Stored all 26 original text strings.
- **`DESIGN.md`:** Established the visual direction, layouts, and animations.
- **`CLAUDE.md`:** Defined development constraints and quality standards.

I used AI-assisted development alongside manual implementation, testing, and refinement to maintain consistency and control over the final output.

### Testing and Quality Assurance
I used Playwright with headless Chrome to verify the website across desktop, tablet, and mobile viewports.

I also ran automated content checks after structural changes to ensure the original brief remained intact.

---

## 3. Why I Made These Design Decisions

The website was designed around Brimdal IT's target audience: small-business owners who want reliable cloud services without worrying about security or technical complications.

Rather than using generic technology visuals, I created a calm and cohesive visual experience:
- **Hero:** An interactive Canvas illustration showing business devices and tools synchronising with a secure central cloud.
- **The Problem:** A Night-Cloud and Security Shield illustration reinforces security and peace of mind.
- **What We Do:** An interactive three-pillar layout that adapts between desktop and mobile.
- **Three Steps:** A depth-stacked card interaction that presents the company's process through scroll-based animations.
- **What Clients Say:** Large statistics and a testimonial layout that emphasise credibility.
- **About and Contact:** An eight-person security constellation, followed by a prominent CTA and structured footer.

---

## 4. Accessibility and Technical Decisions

I maintained accessibility and readability within the strict three-colour palette:
- **Navy and White** provide a `13.6:1` contrast ratio (WCAG AAA).
- **Navy and Orange** provide a `4.67:1` contrast ratio (WCAG AA).
- **Orange on White** is reserved for large display text, icons, and visual indicators.

Additional accessibility features include reduced-motion support, semantic HTML, keyboard navigation, a skip-to-content link, and mobile-friendly touch targets.

### Key Trade-offs
- **No Theme Toggle:** Removed to remain faithful to the original brief and brand system.
- **No Glassmorphism:** Used solid colour surfaces and clean borders for a more consistent visual identity.
- **Logo Preparation:** Implemented an SVG logo structure with Schibsted Grotesk typography, ready for replacement with the official logo asset.

---

## 5. Final Outcome

The result is a responsive, brand-consistent homepage that combines clear content presentation, interactive storytelling, and accessible design.

Throughout development, I focused on following the brief accurately while making deliberate UI/UX decisions to create a polished and functional experience.

---

## 6. Project Links

- **Live Website:** https://brimdal-jhonlloyd-omblero.vercel.app
- **GitHub Repository:** https://github.com/joxyle-jhon/brimdal

The live website is available for review, and the GitHub repository contains the project's source code and implementation.

---

*END OF DOCUMENT*
