#!/usr/bin/env node
/*
 * Smilyn Partners — brand guardrail check.
 * Run: node brand-check.js
 * Exits non-zero if an edit has drifted from BRAND_RULES.md.
 * Only the three shipped site files are scanned; this file contains banned words as literals.
 */

const fs = require("fs");
const path = require("path");

const root = __dirname;
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");
const css = read("styles.css");
const js = read("script.js");
const all = `${html}\n${css}\n${js}`;

const passed = [];
const failed = [];
const check = (condition, label) => (condition ? passed : failed).push(label);
const absent = (text, pattern, label) => check(!pattern.test(text), label);

/* --- Locked tokens --- */
const tokens = {
  "--ink": "#101410",
  "--ink-2": "#0d1f1a",
  "--ink-3": "#091511",
  "--paper": "#f7f8f3",
  "--white": "#ffffff",
  "--sage": "#e8f0e7",
  "--sage-2": "#dceadf",
  "--lilac": "#edebfa",
  "--lime": "#c9f27d",
  "--mint": "#8fe3c4",
  "--violet": "#8f86e0",
  "--violet-deep": "#655bbd",
  "--radius": "28px",
  "--pill": "40px"
};
Object.entries(tokens).forEach(([name, value]) => {
  check(css.includes(`${name}: ${value};`), `token ${name} = ${value}`);
});
check(css.includes('--sans: "Inter"'), "typeface token is Inter");
check(css.includes("border-radius: var(--pill)"), "pill radius used for buttons");
check(css.includes("border-radius: var(--radius)"), "card radius used for panels");

/* --- Approved motion tokens --- */
const motionTokens = {
  "--ease-out": "cubic-bezier(.23, 1, .32, 1)",
  "--ease-in-out": "cubic-bezier(.65, 0, .35, 1)",
  "--dur-fast": "160ms",
  "--dur": "300ms",
  "--dur-slow": "700ms",
  "--stagger": "60ms"
};
Object.entries(motionTokens).forEach(([name, value]) => {
  check(css.includes(`${name}: ${value};`), `motion token ${name} = ${value}`);
});
const allowedKeyframes = ["bob", "rise", "arcDraw", "glowDrift", "marquee", "drawLine", "barGrow"];
const keyframes = (css.match(/@keyframes\s+[\w-]+/g) || []).map((m) => m.split(/\s+/)[1]);
check(
  keyframes.length === allowedKeyframes.length && allowedKeyframes.every((k) => keyframes.includes(k)),
  "keyframes stay on the seven-name allowlist"
);
check(!/\btransform:\s*scale\(0\)/.test(css), "no scale(0) start states");
check(!/animation:[^;]*(width|height|top|left|margin|padding)\b/.test(css), "no layout-animating properties");

/* --- Forbidden fonts, old palette, frameworks, tracking --- */
["Instrument Serif", "DM Sans", "Georgia", "Times New Roman", "font-family: sans-serif", "@import"].forEach((font) => {
  absent(css, new RegExp(font.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), `no ${font}`);
});
["#0f5c52", "#cf5e39", "#f6f4ee", "#171a19", "#f7f5f0", "#667eea"].forEach((colour) => {
  absent(css, new RegExp(colour, "i"), `no old palette colour ${colour}`);
});
absent(all, /tailwind|bootstrap|styled-components|@emotion/i, "no CSS framework");
absent(all, /gtag\(|googletagmanager|fbevents|hotjar|plausible|segment\.io/i, "no analytics or tracking");
absent(css, /conic-gradient|repeating-linear-gradient/i, "no unapproved gradient type");

/* --- Structure and assets --- */
check(/<html lang="en-GB">/.test(html), "en-GB document language");
check(/<title>[^<]*Smilyn Partners/.test(html), "Smilyn Partners title");
check((html.match(/<h1\b/g) || []).length === 1, "exactly one h1");
check(html.includes("class=\"gradient-text\""), "gradient headline span");
check(html.includes("class=\"smile-arc\""), "inline SVG smile arc");
check((html.match(/float-card float-card--/g) || []).length === 3, "three floating hero cards");
check(/mailto:[^"']+@[^"']+/.test(html), "contact mailto link");
absent(html, /<img\b/i, "no image tags");
absent(all, /unsplash|pexels|shutterstock|istock/i, "no stock imagery");
absent(html, /\$/, "GBP only, no dollar signs in page copy");
check((html.match(/<script\s+src=/g) || []).length === 1, "only the local script is loaded");
check(html.includes('<script src="script.js" defer></script>'), "script.js is the only script");

/* --- Header and footer smile safeguards --- */
const headerBrand = html.match(/<a class="brand" href="#top"[\s\S]*?<\/a>/)?.[0] || "";
const footerBrand = html.match(/<a class="brand brand--footer"[\s\S]*?<\/a>/)?.[0] || "";
const normaliseSvg = (svg) => svg.replace(/\s+/g, " ").trim();
const headerSvg = normaliseSvg(headerBrand.match(/<svg[\s\S]*?<\/svg>/)?.[0] || "");
const footerSvg = normaliseSvg(footerBrand.match(/<svg[\s\S]*?<\/svg>/)?.[0] || "");
check(headerBrand.includes("<rect"), "header logo restores the original dark tile");
check(headerBrand.includes('class="brand-mark"'), "header logo uses the original tiled mark");
check(headerBrand.includes('class="brand-mark-tile"'), "header mark keeps the original rounded tile");
check(headerBrand.includes('class="brand-smile-line"'), "header mark includes the lime smile");
check(headerBrand.includes('class="brand-spark"'), "header smile has the violet sparkle");
check(headerBrand.includes('class="brand-smile-happy"') && headerBrand.includes('class="brand-smile-shine"'), "header smile has happy and shine paths");
check(/<span>smilyn<span class="brand-dot">\.<\/span><\/span>/.test(headerBrand), "header wordmark reads smilyn.");
check(headerSvg === footerSvg && headerSvg.length > 0, "header and footer use the same original mark");
check(footerBrand.includes("<rect"), "footer logo tile is unchanged");
check(footerBrand.includes('class="brand-smile-happy"') && footerBrand.includes('class="brand-smile-shine"'), "footer smile carries the same happy-shine paths");
check(css.includes(".brand-mark .brand-smile-happy") && css.includes(".brand-mark .brand-smile-shine"), "smile shine is styled with locked colours");
check(css.includes(".brand--footer .brand-mark .brand-smile-shine { stroke: var(--violet-deep); }"), "footer shine uses locked accent on the light tile");
check(css.includes(".brand-mark .brand-smile-happy { stroke-dashoffset: 0; animation: none; }"), "reduced motion freezes the happy curve");
check(css.includes(".brand-mark .brand-smile-shine { display: none; }"), "reduced motion hides the shine");
check(css.includes("body.is-paused .brand-smile-shine"), "shine pauses with other ambient loops");
absent(all, /brand-mark--bare|brand-letter|brand-spark-inner/, "bare consumer mark is fully removed");

const sectionOrder = ["difference", "benefits", "how", "numbers", "fit", "case-study", "who", "reviews", "compare", "faq", "apply"];
const positions = sectionOrder.map((id) => html.indexOf(`id="${id}"`));
check(positions.every((p, i) => p > -1 && (i === 0 || p > positions[i - 1])), "sections remain in locked order");
sectionOrder.forEach((id) => check(html.includes(`id="${id}"`), `section #${id}`));

["calc-form", "consults", "attendance", "acceptance", "case-value", "fee-rate", "result-net", "result-cases", "result-gross", "result-fee", "result-share", "use-numbers", "apply-form", "name", "practice", "email", "location", "message", "consent", "form-status", "mobile-nav", "menu-toggle", "review-grid", "case-figure-num", "case-figure-label", "case-bars", "tab-challenge", "case-panel-challenge"].forEach((id) => {
  check(html.includes(`id="${id}"`), `element #${id}`);
});

/* --- Copy invariants --- */
check(html.includes("We bring the patients."), "hero headline");
check(html.includes("We don't sell leads."), "core positioning line");
check(html.includes("One agreed percentage"), "commercial model stated");
check(html.includes("only pay us when treatment starts"), "fee is tied to started treatment");
check(html.includes("Patients pay your practice"), "payment direction stated");
check(html.includes("GDC-registered clinicians"), "clinical registration language");
check(html.includes("UK GDPR"), "data compliance language");
check(html.includes("Example") && html.includes("Illustrative"), "examples are labelled");
["Cusp", "leak calculator", "free practice audit", "get found", "hello@cusp"].forEach((phrase) => {
  absent(all, new RegExp(phrase, "i"), `no old language: ${phrase}`);
});
absent(all, /\bleak\b/i, "no 'leak' language");

/* --- Illustrative review + case study safeguards --- */
check((html.match(/class="review-card"/g) || []).length === 6, "six review cards");
check((html.match(/Illustrative example/g) || []).length >= 6, "every review card is labelled illustrative");
check(html.includes("generated placeholders"), "review section states cards are generated");
check(html.includes("not real partners, not real quotes"), "review section denies real testimonials");
check(html.includes("Illustrative example — replace with real practice data"), "case study is labelled illustrative");
check(html.includes("not a forecast"), "case study denies being a forecast");
check((html.match(/data-tags="/g) || []).length === 6, "review cards carry filter tags");
check((html.match(/class="filter-chip/g) || []).length === 4, "four review filter chips");
check((html.match(/class="case-tab(?:\s|")/g) || []).length === 3, "three case-study chapter tabs");

/* --- Generic comparison safeguards --- */
check(html.includes('id="compare"'), "generic comparison section present");
check(html.includes("Us vs the usual alternatives"), "comparison heading");
check(html.includes("typical agency") && html.includes("raw lead source"), "comparison uses generic alternatives");
check(html.includes("comparison of common models"), "comparison is framed as common models");
check(html.includes("check actual terms"), "comparison tells readers to check actual terms");
check((html.match(/class="compare-col(?:\s|")/g) || []).length === 3, "three comparison columns");
check((html.match(/class="compare-row/g) || []).length >= 5, "five or more comparison rows");
absent(html, /competitor\s*(name|callout)|vs\.?\s*(Smile|Implant)/i, "no named competitor attacks");

/* --- Hero animation safeguards --- */
check(html.includes('class="arc-spark"'), "travelling arc highlight present");
check(html.includes('class="arc-journey"'), "smile-logo journey fill path present");
check(html.includes('class="arc-head"'), "travelling journey head present");
check(html.includes('id="enquiry-copy"'), "rotating lead copy element present");
check(html.includes("New lead Notification"), "rotating lead uses New lead Notification label");
absent(html, /Example enquiry|New inquiry|class="lead-link"|class="flow-links"/i, "old labels and straight connector removed");
check((html.match(/class="float-wrap float-wrap--/g) || []).length === 3, "three staggered float-card wrappers");
check((html.match(/class="float-card float-card--\w+ flip-card"/g) || []).length === 3, "three flipping hero cards");
check((html.match(/class="flip-face flip-back /g) || []).length === 3, "each card has a distinct back face");
check(css.includes(".flip-front { background: rgba(13, 31, 26, .86); }"), "hero card fronts have a strong readable surface");
check(css.includes(".arc-spark") && css.includes(".float-wrap"), "arc spark and float wrappers styled");
check(css.includes(".arc-journey") && css.includes("stroke-dashoffset: 1150") && css.includes("stroke-dashoffset: 700"), "smile-logo fill stages styled");
check(css.includes(".arc-head") && css.includes("stroke-dasharray: 26 1574") && css.includes("stroke-dashoffset: 508"), "travelling journey head styled");
check(css.includes("rotateY(180deg) scale(1.04)"), "flip has obvious emphasis");
check(css.includes("0 0 0 7px rgba(201, 242, 125, .08)"), "linked cards use a double glow");
check(css.includes(".flip-inner") && css.includes(".flip-card.is-flipped .flip-inner"), "flip transform styled");
check(css.includes(".is-linked"), "linked-card glow styled");
check(css.includes(".is-swapping"), "lead swap fade state styled");
check(css.includes(".arc-spark { display: none; }"), "reduced motion hides the arc spark");
check(css.includes(".arc-journey { display: none; }"), "reduced motion hides the smile-logo fill");
check(css.includes(".arc-head { display: none; }"), "reduced motion hides the journey head");
check(css.includes(".float-wrap { animation: none; opacity: 1; transform: none; }"), "reduced motion shows float cards statically");
check(css.includes(".flip-inner { transform: none; transition: none; }"), "reduced motion disables card flipping");
check(js.includes("enquiries") && js.includes("setInterval") && js.includes("clearInterval"), "lead notification rotation wired");
check(js.includes("flip-card") && js.includes("is-flipped") && js.includes("dataset.journey"), "flip and smile-logo fill sequence wired");
check(js.includes("setTimeout") && js.includes("clearTimeout"), "journey sequence uses cancellable timers");
check(js.includes("setInterval(runJourney, 9000)"), "journey holds longer between cycles");
check(js.includes("pointerenter") && js.includes("focusin") && js.includes("document.hidden"), "hero sequence pauses on pointer, focus and hidden tab");
check(js.includes("stageStart + index * stageGap") && js.includes("heroArt.dataset.journey = String(index + 1)"), "arc offset and card flip share one timeline beat");

/* --- Hero card enquiry dialog safeguards --- */
check(html.includes('id="enquiry-modal"') && html.includes('role="dialog"') && html.includes('aria-modal="true"'), "accessible enquiry dialog present");
check(html.includes('data-form-context="lead"') && html.includes('data-form-context="booked"') && html.includes('data-form-context="deposit"'), "all three cards open the dialog with context");
check(html.includes("Clinic receives deposit") && html.includes("<strong>££££</strong>"), "deposit card uses an illustrative placeholder");
check((html.match(/class="float-icon float-icon--\w+"><svg/g) || []).length >= 6, "card icons are inline SVG, not glyphs");
check((html.match(/aria-describedby="card-action-hint"/g) || []).length === 3, "hero cards describe the form action");
check(html.includes('class="sr-only" id="card-action-hint"'), "visually hidden card action hint present");
check((html.match(/class="flip-inner"/g) || []).length === 3, "card names come from their visible text");
check(js.includes("openEnquiry") && js.includes("closeEnquiry") && js.includes("dialogFocusables"), "dialog open/close and focus trap wired");
check(js.includes('event.key === "Escape"') && js.includes("restore"), "dialog closes on Escape and restores focus");
check(js.includes("pauseHeroJourney") && js.includes("resumeHeroJourney"), "dialog pauses and resumes the hero journey");
check(css.includes(".enquiry-modal.is-open .enquiry-dialog") && css.includes("transform: translateY(18px) scale(.97)"), "dialog animates with transform and opacity");
check(css.includes("body.modal-open"), "dialog locks body scroll");
check(css.includes(".enquiry-dialog { transform: none; }"), "reduced motion shows the dialog without motion");

/* --- CSS invariants --- */
check(css.includes(".gradient-text"), "gradient text style present");
check(css.includes(".smile-arc"), "smile arc style present");
check(css.includes(".float-card"), "floating card style present");
check(css.includes(".calc-result"), "lime-to-mint calculator panel present");
check(css.includes(".reveal.is-visible"), "reveal state present");
check(css.includes("@media (max-width: 1080px)"), "tablet breakpoint");
check(css.includes("@media (max-width: 720px)"), "mobile breakpoint");
check(css.includes("@media (prefers-reduced-motion: reduce)"), "reduced-motion support");
check(css.includes("backdrop-filter: blur"), "frosted floating cards");
check(css.includes(".scroll-progress"), "scroll progress hairline present");
check(css.includes(".strip-track"), "marquee track present");
check(css.includes("animation: marquee 32s linear infinite"), "linear marquee loop");
check(css.includes("animation-play-state: paused"), "ambient loops pause on hover/focus/hidden tab");
check(css.includes("@keyframes arcDraw"), "smile arc draws on load");
check(css.includes("stroke-dashoffset: 0"), "arc stays visible under reduced motion");
check(css.includes(".case-grid") && css.includes(".case-narrative"), "case study bento present");
check(css.includes(".review-grid") && css.includes(".filter-chip"), "review wall present");
check(css.includes("::view-transition-group(*)"), "view transitions honour reduced motion");
check(css.includes(".strip-track { animation: none; }"), "reduced motion stops the marquee");
check(css.includes(".hero-art { transform: none; }"), "reduced motion stops parallax");
check(css.includes("user-select: none"), "ghost numerals are decorative");
check(css.includes(".hero::after"), "pointer-follow hero glow style present");
check(css.includes(".btn--live"), "live button style present");
check(css.includes("--mx") && css.includes("--my"), "magnetic button offset tokens");
check(css.includes(".tilt-card"), "subtle card tilt style present");
check(css.includes(".compare-grid") && css.includes(".compare-row"), "comparison table styles present");

/* --- Interaction invariants --- */
check(js.includes('new Intl.NumberFormat("en-GB"'), "GBP number formatting");
check(js.includes('currency: "GBP"'), "GBP currency");
check(js.includes("IntersectionObserver"), "single scroll observer");
check(js.includes("prefers-reduced-motion"), "reduced-motion respected in JS");
check(js.includes("checkValidity"), "native form validation");
check(js.includes("aria-expanded"), "mobile nav state");
check(js.includes("result-net"), "calculator output wired");
check(js.includes("use-numbers"), "calculator-to-form handoff wired");
check(js.includes("countUpOnce"), "calculator counts up once on first view");
check(js.includes("startViewTransition"), "view transitions used for review filtering");
check(js.includes("skipTransition") && js.includes("promise.catch"), "skipped transitions are handled without console errors");
check(js.includes("reducedMotion"), "view transitions and motion guarded by reduced motion");
check(js.includes("pointermove") && js.includes("requestAnimationFrame"), "rAF-lerped pointer parallax");
check(js.includes("visibilitychange"), "ambient loops pause when the tab is hidden");
check(js.includes("aria-pressed"), "review filters expose pressed state");
check(js.includes("ArrowRight") && js.includes("ArrowLeft"), "case-study tabs support arrow keys");
check(js.includes("role=\"tablist\"") || html.includes("role=\"tablist\""), "case-study tablist present");
check(js.includes("btn--live") && js.includes("--mx"), "magnetic buttons wired in JS");
check(js.includes("tilt-card") && js.includes("max: 3"), "card tilt is capped at 3 degrees");
check(js.includes("compare-row") && js.includes("compare-col"), "comparison interaction wired");

/* --- Report --- */
console.log(`Smilyn brand check: ${passed.length} passed, ${failed.length} failed.`);
if (failed.length) {
  console.error("\nBrand drift detected:");
  failed.forEach((item) => console.error(`  ✗ ${item}`));
  console.error("\nFix the edit, or update BRAND_RULES.md and this check with brand-owner approval.");
  process.exit(1);
}
console.log("Brand locked. Safe to ship.");
