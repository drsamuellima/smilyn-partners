# Smilyn Partners — Brand & Build Rules

**Status: locked.** These rules describe the current site. Any edit to any part of the site must preserve them. If a rule genuinely needs to change, change this document and `brand-check.js` in the same edit and flag it to the brand owner — never silently drift.

Run `node brand-check.js` before considering an edit finished. All checks must pass.

**Approved amendments (brand owner, 24 Nov 2026 and 26 Nov 2026):**
1. A controlled motion system, ambient backgrounds, an illustrative case study and clearly labelled placeholder reviews were added.
2. A generic `#compare` section, magnetic/live buttons, pointer-follow glow and subtle card tilt were added to make the page feel active. No named competitors, no new colours, fonts, radii or gradient families; the locked palette, typeface, commercial story and three-file structure are unchanged.
3. The hero was made more alive with a travelling arc highlight, staggered entrance wrappers for the three floating cards, and a rotating **New lead Notification** card that cycles treatments. The cards now flip to distinct back faces while the smile logo itself fills along its path to connect the lead card, the Consultation booked card and the Treatment started card. The fill uses a thicker overlay and a travelling lime head, with longer holds and stronger flip emphasis, so the journey is obvious. The separate straight connector was removed. The three-card count, locked keyframe allowlist, palette and reduced-motion path are unchanged.
4. The three hero cards became real buttons that open an animated local enquiry dialog with focus trap, Escape and backdrop close, local validation and no backend. Their final card now reads **Clinic receives deposit / ££££** as an illustrative placeholder, their backgrounds were strengthened for legibility, and the Unicode glyphs were replaced with inline stroke SVG icons. One stage timeline now drives the arc offsets, travelling head and card flips together so they stay synchronised. No new fonts, radii, gradients or keyframes were introduced; the stronger card faces and the dialog backdrop reuse locked colour tokens as translucent layers only.
5. The header lockup briefly mirrored the consumer mark: a dark bold S, a lime oval smile with a violet sparkle, and the word **ilyn.** followed by the **partners** sublabel. No dark tile sat behind it, and the footer mark was unchanged. The lower smile drew a mint happy curve and carried a travelling white shine using the existing `arcDraw` keyframe and locked colours.
6. The brand owner asked on 26 Nov 2026 to restore the original mark in both header and footer; this supersedes the bare header lockup in amendment 5. Both places now use the same inline SVG: the original rounded tile, lime smile and violet sparkle, with a mint happy curve drawing along the lower smile and a travelling shine on that same curve. The header shine is white on the dark tile; the footer shine uses `--violet-deep` so it reads on the original light tile. It uses only the existing `arcDraw` keyframe and locked colours; no new colours, fonts, radii, gradients or keyframes were introduced, and reduced motion keeps both marks static.

---

## 1. What this page is

This is the **B2B partner page** for Smilyn, aimed at UK dental practice owners. It is not the consumer Smilyn site, not an agency site, and not a generic dental practice website.

The one commercial story it tells:

> Smilyn generates qualified local demand for smile treatments, qualifies and books the patient, and the practice keeps full clinical control. The practice pays Smilyn **one agreed percentage, only on treatment that starts**. No retainer, no ad spend, no bought leads.

Any edit that changes, softens, or complicates this story is a brand break.

---

## 2. Locked design tokens

These exact values live in `styles.css` and must not be changed, duplicated with different values, or bypassed with inline styles.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#101410` | Primary text, dark buttons, headers |
| `--ink-2` | `#0d1f1a` | Hero, dark sections, apply section |
| `--ink-3` | `#091511` | Footer |
| `--paper` | `#f7f8f3` | Page background, form fields |
| `--white` | `#ffffff` | Cards |
| `--sage` | `#e8f0e7` | Tint sections, quiet surfaces |
| `--sage-2` | `#dceadf` | Reserved sage shade |
| `--lilac` | `#edebfa` | Secondary step card, FAQ badge |
| `--lime` | `#c9f27d` | Primary accent on dark, CTAs, highlights |
| `--mint` | `#8fe3c4` | Secondary gradient accent |
| `--violet` | `#8f86e0` | Floating card badge, focus, chart accent |
| `--violet-deep` | `#655bbd` | Accent text on light, links |
| `--radius` | `28px` | All cards and panels |
| `--pill` | `40px` | All buttons and small badges |
| `--sans` | `"Inter"` | The only typeface |

### Locked motion tokens

| Token | Value | Role |
|---|---|---|
| `--ease-out` | `cubic-bezier(.23, 1, .32, 1)` | Entering / exiting |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | Ambient drift |
| `--dur-fast` | `160ms` | Hover and state changes |
| `--dur` | `300ms` | UI transitions |
| `--dur-slow` | `700ms` | Reveals |
| `--stagger` | `60ms` | One stagger step |

New colours require a documented reason, a contrast check, and an update to this table plus `brand-check.js`.

### Approved gradients — and only these

1. `radial-gradient` ambient glows in `.hero`, `.section--dark`, `.apply`, `.case-study` and `.reviews`.
2. `linear-gradient` on `.gradient-text` (lime → mint → soft violet).
3. `linear-gradient` on `.calc-result` (lime → mint).
4. The `.smile-arc` SVG gradients (`arcGrad`, `arcFade`).
5. The `.hero::before` grid-line and mask gradients (faint white lines, `mask-image` fade).
6. The lime → mint sweep used on hover layers.
7. The `mask-image` fade on `.strip-window`.
8. The pointer-follow radial glow on `.hero::after` (same lime/mint/violet family, very low opacity).

The `.gradient-text` violet stop is `#b7aef0` and is only valid inside that gradient. No rainbow gradients, no purple-to-blue SaaS gradients, no `conic-gradient`, no `repeating-linear-gradient`.

---

## 3. Typography

- **Inter only.** No serif, no DM Sans, no display fonts, no icon fonts.
- Headings: weight `800`, letter-spacing around `-.052em`, line-height near `1.02`.
- Body: weight `400`, colour from `--muted` or `#4d5952` on light surfaces, `#bdcac0`/`#c9d4cb` on dark.
- Small labels: uppercase, `letter-spacing: .12–.16em`, weight `700–800`.
- Use `en-GB` spelling and UK terminology: "practice", "GDC", "CQC", "UK GDPR", "£".
- No emoji in page copy. Small geometric Unicode marks (✳ ✓ ◎ ✚ ▤ ◈ —) and the inline stroke SVG icons are the approved iconography.

---

## 4. Components and layout

- `.shell` max-width `1280px`; horizontal padding `clamp(20px, 4.4vw, 64px)`.
- All cards and panels use `border-radius: var(--radius)`; all buttons and badges use `border-radius: var(--pill)`.
- Button styles: `--lime` on dark surfaces, `--dark` on light surfaces, `--ghost` outline on dark. One button per primary action. Never stacked gradient buttons.
- Primary CTAs marked `.btn--live` get a lime→mint sweep on hover, a small live status dot that bobs with the existing `bob` keyframe, and a capped magnetic offset (`--mx`/`--my`, maximum 6px) driven by pointer position. They return to rest on leave, on touch and under reduced motion.
- Hover motion is limited to a `-2px` to `-5px` lift and a soft shadow, with card tilt capped at 3deg. Press feedback may use `scale(.97)` on `:active` only. No bounce, no shake.
- Cards use flat surfaces or 1px borders — no heavy shadows except the single dashboard card.
- The hero always contains: dark field, grid-line texture, eyebrow, the `h1` with a `.gradient-text` span, lede, two CTAs, three proof points, the inline SVG `.smile-arc`, three `.float-card` buttons, and the treatment strip. The cards sit inside `.float-wrap` entrances, use stronger frosted backgrounds and inline stroke SVG icons, and are real buttons that open the enquiry dialog. The first card rotates treatment copy under **New lead Notification**; all three cards flip to distinct back faces with a `scale(1.04)` emphasis while a thicker `.arc-journey` stroke and a travelling `.arc-head` fill the smile logo in stages to connect them. The final card reads **Clinic receives deposit / ££££** as an illustrative placeholder. Decorative SVG and glows stay `aria-hidden`; the interactive cards do not. No separate line connector is used, and nothing implies a real live feed.
- The header and footer share the original inline SVG mark: the rounded tile, lime smile and violet sparkle. The lower mint happy curve draws in and a shine travels along it with the existing `arcDraw` keyframe — white on the dark header tile, `--violet-deep` on the light footer tile. Both marks stay static under reduced motion.
- The smile arc is the brand motif. Keep it as inline SVG; do not replace it with an image, icon font, or CSS-only approximation.
- No stock photography, no Unsplash/Pexels, no illustrations, no `<img>` tags. Visual interest comes from type, the arc, glows, and cards.
- The case study uses an asymmetric bento grid with a sticky narrative column and a dark data panel; oversized ghost numerals are decorative and `aria-hidden`.

---

## 5. Information architecture

Required sections and IDs must stay, in this order:

1. Announcement bar + sticky header
2. Hero + treatment strip
3. `#difference`
4. `#benefits`
5. `#how`
6. `#numbers` (economics calculator)
7. `#fit` (example dashboard)
8. `#case-study` (illustrative partner journey)
9. `#who`
10. `#reviews` (clearly labelled placeholder reviews)
11. `#compare` (generic alternatives comparison)
12. `#faq`
13. `#apply`
14. Footer

Header nav links to primary sections; footer links to every section. Do not add a new top-level section without a clear reason and an update to this document.

---

## 6. Voice and claims

Write like a straight-talking partner, not a marketing agency.

**Always:**
- Say "patients", "started treatment", "agreed percentage", "clinical control", "qualify", "book".
- State the boundaries: you diagnose and treat; Smilyn never makes clinical decisions.
- Label every illustrative figure with "Example" or "Illustrative". The hero deposit card's `££££` is a placeholder for layout only and must never be presented as a real or implied amount.
- Keep clinical/regulatory language accurate: GDC, CQC, UK GDPR, consent-first.

**Never:**
- Guarantee patient numbers, rankings, revenue, or growth.
- Invent testimonials, partner counts, reviews, or results. Generated review cards are permitted **only** as clearly labelled illustrative placeholders: every card carries an "Illustrative example" badge, the section states in plain language that they are generated and are not real partners or real quotes, and attributions use role and region rather than invented names. Every card must be replaced with a verified quote before launch.
- Claim bought/scraped leads, purchased reviews, or patient-data trading is acceptable.
- Name or directly attack a competitor in the comparison section. It compares against **generic alternatives** only ("a typical agency", "a raw lead source"), states that it is a comparison of common models, and carries a footnote telling practice owners to check actual terms. It never claims superiority in volume, rankings or earnings.
- Use agency filler: "growth journey", "unlock", "revolutionise", "game-changer", "contact us today to learn more".
- Reintroduce old-project language: "Cusp", "leak", "leak calculator", "free practice audit", "get found".

The commercial wording must stay consistent: **patients pay the practice; Smilyn invoices the agreed percentage on started cases.**

---

## 7. Interaction rules

- The calculator must remain dependency-free, live-updating, and explicitly illustrative. Its result is practice revenue **after** the Smilyn fee, with a visible breakdown and share percentage.
- "Use these numbers in my application" must append a plain-text summary to the application message — never submit anything by itself.
- Calculator figures count up once on first view, then update instantly on input.
- The application form validates locally and shows a success message. No backend is shipped; any endpoint must be added deliberately and documented.
- The hero card buttons open `#enquiry-modal`, an accessible dialog with `role="dialog"`, `aria-modal="true"`, a labelled heading, a focus trap, Escape and backdrop close, local validation, a demo status message and focus returned to the opening card. It uses transform/opacity transitions only, pauses the hero journey, and ships no backend.
- FAQ uses native `<details>`/`<summary>`; no custom accordion JavaScript, no animation beyond the badge rotation.
- Review cards use `<details>` for expanded quotes. Filters are buttons with `aria-pressed`, and may use the View Transitions API only when reduced motion is off.
- Case-study chapters use a `role="tablist"` with roving tabindex and ArrowLeft/ArrowRight support. State changes are `ease-out`; no carousel.
- Mobile nav uses `hidden` plus `aria-expanded`; close on link click and on resize above `1080px`.
- Scroll reveal uses one `IntersectionObserver`, fires once per element, and is disabled under `prefers-reduced-motion`.
- Motion vocabulary is fixed to these keyframes, and no others: `bob`, `rise`, `arcDraw`, `glowDrift`, `marquee`, `drawLine`, `barGrow`. Any new keyframe needs an amendment here and in `brand-check.js`.
- Motion animates transform, opacity, `clip-path` and SVG `stroke-dashoffset` only. Never `scale(0)` and never layout-affecting properties.
- Entering/exiting uses `ease-out`; continuous loops use `linear`; ambient drift uses `ease-in-out`. UI state changes are 160–300ms; stagger steps are 50–80ms.
- The smile arc draws on load, then a short `.arc-spark` dash travels along the same path using the existing `arcDraw` keyframe. Ambient glows drift, the three floating cards enter in a 60ms-based stagger, the first card rotates treatments under **New lead Notification**, then a single stage timeline sets the `.arc-journey` offset, the `.arc-head` offset and the card flips in the same frame. The head and the end of the fill therefore reach each card together: lead, then consultation, then started treatment. Reached cards gain a double lime link glow and a `scale(1.04)` emphasis; hover/focus adds a small scale, and press uses `scale(.97)`. The ambient spark dims and pauses during the fill. Each back face carries a different stage-specific message. The treatment strip marquees and pauses on hover/focus; the timeline rail and bars reveal on scroll. The whole sequence pauses on pointer, focus, hidden tabs and while the dialog is open, and is static under reduced motion.
- Pointer parallax is capped, rAF-lerped, and disabled on touch/coarse pointers and under reduced motion.
- Ambient loops pause when the tab is hidden.
- Scroll-driven CSS is progressive enhancement only; IntersectionObserver is the fallback.

---

## 8. Accessibility and performance

- Keep the skip link, semantic landmarks, `<html lang="en-GB">`, labelled inputs, visible focus states, and `aria-live` status text. The hero card buttons take their accessible name from their visible text and use a visually hidden description for the form action. The hero dialog must trap focus, close on Escape, restore focus and keep its buttons and fields keyboard reachable.
- Maintain WCAG AA contrast when changing any colour pairing.
- No horizontal overflow at any width, including the marquee and the sticky case-study panel.
- No new JavaScript dependencies, no build step, no framework, no analytics, no tracking pixels, no third-party scripts. Google Fonts (Inter) is the only external request.
- Keep everything in three shipped files: `index.html`, `styles.css`, `script.js`.
- Ambient animation must pause on `visibilitychange`. Reduced motion must disable loops, parallax, marquee, count-up, tab/filter transitions and arc drawing — the arc still renders in its finished state.

---

## 9. Change protocol

1. Read this file before editing.
2. Change only what's needed, using existing tokens and patterns.
3. Run `node brand-check.js`; fix every failure.
4. Check desktop and mobile rendering.
5. If a locked rule must change, update `BRAND_RULES.md` **and** `brand-check.js` in the same change, and tell the brand owner why.

An edit that fails `brand-check.js` is not finished.
