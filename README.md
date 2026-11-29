# Smilyn Partners — partner/acquisition page

A self-contained, dependency-free B2B partner page for the Smilyn brand. This is **only** the partner page for dental practices — not the consumer-facing Smilyn site that generates local patient enquiries.

## Run it

No build step. Open `index.html` directly, or serve the folder:

```bash
cd "/Users/user/Documents/Default Project"
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` — page content and semantic structure
- `styles.css` — design system, layout, responsive rules
- `script.js` — menu, scroll reveal, motion, synchronised hero journey, enquiry dialog, calculator, tabs, review filters, application form
- `BRAND_RULES.md` — locked brand and build rules (authority for all edits)
- `AGENTS.md` — short instructions for agents and editors
- `brand-check.js` — automated guardrail check
- `README.md` — this file

## Brand governance

The visual and editorial style is locked. Before editing anything, read `BRAND_RULES.md`. After editing, run:

```bash
node brand-check.js
```

It checks the locked design and motion tokens, the seven-name keyframe allowlist, Inter-only typography, approved gradients, required sections and element IDs in order, the commercial story, UK/GBP language, no stock imagery or old-project wording, the illustrative-review safeguards, accessibility hooks, and the calculator/tab/filter/form wiring. A non-zero exit means the edit is not finished. Changing a rule requires updating `BRAND_RULES.md` and `brand-check.js` together with brand-owner approval.

The current check count is printed every time you run it.

## The story the page tells

Smilyn creates local demand for clear aligners, whitening, bonding and smile makeovers through its consumer brand, qualifies those patients, and books them with selected UK dental practices. The practice keeps clinical control and pays Smilyn **one agreed percentage only on treatment that starts**. No retainer, no ad spend, no bought leads.

The page is deliberately written for practice owners: the economics, the boundaries, the onboarding, a clearly labelled illustrative case study, and the compliance questions are all addressed head-on. The six review cards are generated placeholders, each marked "Illustrative example" and attributed by role and region only. They are not real testimonials and must be replaced with verified quotes before launch. There are no performance claims or guarantees.

## Brand direction

Visual language nods to smilewhite.co.uk — Inter typography, clean white and sage surfaces, rounded pill buttons, soft lilac accents — scaled into something more cinematic for a B2B audience: near-black hero with a luminous gradient smile arc that draws on load and then carries a travelling highlight, drifting ambient glows, capped pointer parallax, a slow treatment marquee, three staggered floating status cards that flip with stronger emphasis while a thicker smile-logo fill and travelling lime head connect the patient journey under a rotating New lead Notification, a scroll-progress hairline, a lime-to-mint gradient result panel, and generous, confident type.

Motion is deliberately restrained: one fixed vocabulary of seven keyframes, GPU-safe properties, 160–300ms UI transitions, 50–80ms stagger, ambient loops that pause when the tab is hidden, and a reduced-motion path that removes parallax, marquee, count-up and drawing effects. Primary CTAs are "live": a capped magnetic pull, a lime→mint hover sweep and a small status dot. Cards tilt by at most 3deg, and the hero glow follows the pointer.

The `#compare` section is a side-by-side comparison of Smilyn against **generic** alternatives — "a typical agency" and "a raw lead source". It names no competitors, makes no superiority claims about volume, rankings or earnings, and tells readers to check actual terms themselves.

## Before you publish — replace these

This is a template with illustrative content. Swap in real details before going live:

1. **Contact and legal identity** — `partners@smilyn.example`, company name, registered address, company number, and any required GDC/CQC disclosures.
2. **Commercial terms** — the 18% default in the economics calculator and its wording are illustrative. Set the real rate structure and replace the "about two weeks" onboarding estimate if needed.
3. **Coverage and exclusivity** — the FAQ describes area-based coverage. Make sure this matches the actual partnership agreement.
4. **Example dashboard** — the figures in the "Partner view" panel are illustrative. Replace with real, anonymised data.
5. **Case study** — all figures, the chapter copy, the "Illustrative example" badge and the ghost numerals in `#case-study` are placeholders. Replace with a real, consented partner story.
6. **Reviews** — replace all six generated cards in `#reviews` with verified partner quotes and real role/location attributions. Remove the "Illustrative placeholders" notice only once every quote is genuine. Never publish invented testimonials.
7. **Comparison** — the two alternative models in `#compare` are generic descriptions. If you later want named competitors, get substantiated claims and brand-owner approval first; the locked rules currently forbid it.
8. **Application form** — `script.js` validates and shows a success message locally; nothing is sent. Wire it to your CRM or form endpoint.
9. **Hero enquiry dialog** — the three floating cards open a demo form that validates locally and sends nothing. Replace the status message with a real CRM/form endpoint before launch. The `££££` deposit card is a layout placeholder, not an amount.
10. **Legal pages** — add Privacy Policy, Terms, partnership agreement link, and cookie/UK GDPR information. Add proper cross-links to the consumer Smilyn site.
11. **Fonts** — Inter is loaded from Google Fonts. Self-host if you need to avoid third-party requests.

## Notes

- Responsive at 1080px and 720px breakpoints, including the marquee, the collapsed case-study grid and the stacked comparison cards.
- `prefers-reduced-motion` disables the arc draw and spark, ambient loops, marquee, parallax, pointer glow, magnetic buttons, card tilt, the rotating lead notification, card flips, the smile-logo journey fill and travelling head, count-up, view transitions and scroll reveals.
- Semantic landmarks, skip link, labelled fields, visible focus states, native FAQ and review `<details>`, and a roving-tabindex tablist with arrow-key support in the case study.
- Review filters use `aria-pressed` and a View Transitions enhancement with an instant fallback.
- Comparison cards respond to pointer and keyboard focus; live buttons and card tilt are disabled on touch and under reduced motion.
- The hero's rotating card is labelled "New lead Notification" and pauses on pointer, focus and hidden tabs. It is decorative motion inside `aria-hidden` art and must never be presented as a real live feed.
- No analytics or tracking scripts included by design.
