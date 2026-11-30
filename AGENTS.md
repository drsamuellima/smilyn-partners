# Instructions for agents and editors

This directory is the **Smilyn Partners** page: the B2B partner acquisition page for Smilyn, for UK dental practices. It is not the consumer site and not an agency site.

Before making **any** edit, read `BRAND_RULES.md`. It is the authority for visual style, copy, information architecture and interaction behaviour. Its rules are locked.

Hard constraints:

- Keep the exact design tokens in `styles.css`. Do not introduce new colours, fonts, radii or gradients without updating `BRAND_RULES.md` and `brand-check.js` in the same change.
- Inter only. No serif fonts, no icon fonts, no stock imagery, no `<img>` tags, no Tailwind/Bootstrap, no dependencies, no build step.
- Keep the dark hero, illustrative clinic diary, lime CTAs, sage/lilac/lime step cards, lime→mint calculator panel and example dashboard. The floating hero-card journey and hero smile-arc fill were formally retired in the approved 30 Nov 2026 hero direction.
- Keep the commercial story: qualified local patients, clinical control stays with the practice, one agreed percentage paid only on started treatment, no retainer or ad spend.
- Keep UK English (`en-GB`, £, practice, GDC, CQC, UK GDPR). Never guarantee volume, rankings or earnings. Never invent testimonials or results. Label every example as illustrative.
- Do not reintroduce old language: "Cusp", "leak", "leak calculator", "free practice audit", "get found".
- Keep the required section IDs and the three-file structure (`index.html`, `styles.css`, `script.js`).
- Preserve accessibility: skip link, labels, focus states, `aria-expanded` nav, native `<details>` FAQ, reduced-motion support, no horizontal overflow.

After every edit, run:

```bash
node brand-check.js
```

All checks must pass. If a check fails, fix the edit — do not weaken the check unless the brand owner has explicitly approved a rule change.

See `README.md` for setup and the list of placeholder content that still needs replacing before launch.
