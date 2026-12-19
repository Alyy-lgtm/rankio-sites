# RANKIO V2.0 — arena.ai reconstruction (staging prep)

Arena's newest response ("RANKIO V2 — The Golden Experience"), collected
from the arena chat 2026-12-19. This folder is the staging candidate:
arena's code exactly as delivered, plus the two changes Alyy authorised
below. Nothing else was fixed or rewritten.

## Structure

```
index.html, services.html, plans.html, process.html, faq.html,
audit.html, privacy.html, terms.html, cookies.html, 404.html
css/base.css, css/components.css, css/pages.css, css/responsive.css
js/main.js, js/experience.js, js/estimator.js, js/forms.js
assets/cheetah-pointing.webp, assets/cheetah-owner-clean.png,
assets/cheetah-head-favicon.svg
robots.txt
```

Flat files (services.html, not services/) — this differs from the live r18
site, which uses folders (services/index.html). Old folder URLs will break
if this goes live as-is; that is arena's structure, kept unchanged.

## Shared header / footer

Every page carries a placeholder `<header data-shared-header>` and
`<footer data-shared-footer>`. `js/main.js` replaces both at runtime with
the real header (brand, nav, hamburger toggle) and footer (4 columns:
Explore / Work With Us / Legal + footer-bottom). With JavaScript off,
only the placeholder nav/links show.

## Authorised Iggy changes (only these two)

1. **Header Free Audit removed (Alyy's standing veto, re-confirmed).**
   Deleted the `<a class="btn btn-dark btn-small" href="audit.html">Free
   Audit ↗</a>` button from the shared header template in `js/main.js`,
   and the `Free Audit` link from the placeholder `<nav>` inside every
   HTML file's `<header data-shared-header>`. Page CTAs were NOT touched
   (hero "Get My Free Audit", audit-preview sections, "Start with a Free
   Audit" links all stay). The footer's "Work With Us" Free Audit link
   also stays — the veto covers the header only.
2. **Mascot replaced with the real cheetah (Alyy's order).** Arena's
   drawn SVG (`assets/mascot.svg`) is deleted. In its place:
   - `assets/cheetah-pointing.webp` (29,652 B) — hero image on
     index.html and the service visuals on services.html / process.html
   - `assets/cheetah-owner-clean.png` (1,193,782 B) — header logo in
     `js/main.js`
   - `assets/cheetah-header-logo.webp` (5,528 B, 96×96, viewed on the
     dark header colour — same cheetah, both ears, teal bandana) —
     downscaled from the clean PNG for staging (2026-12-19 ~19:12 PKT).
     main.js displays the logo at 48×48, so 96px is 2x retina. At push
     time, point main.js at this webp (or inline it as a ~7.4 KB data
     URI) instead of the 1.19 MB PNG — do NOT inline the full PNG.
   - `assets/cheetah-head-favicon.svg` (21,223 B) — favicon on all
     pages that had one (index.html had no favicon link as delivered).
   Arena itself wrote that its SVG is only a fallback and the original
   cheetah artwork should replace it for exact brand fidelity.

## Completed by Iggy (authorised, arena's code was unfinished)

- `cookies.html` — arena's response cut off mid-heading at `<h2>Future`.
  Completed from the partial's own text plus the live r18 cookies page
  substance ("If we ever add cookies that track visitors, we will update
  this policy first — and ask for consent where the law requires it.").
  `cookies-partial.html` is kept untouched as the arena original.
- `404.html` — built by Iggy from the new structure (shared header /
  footer placeholders, the 4 CSS files, `js/main.js`, `.error-page`
  class from pages.css). "Page not found." + links home and to the
  free audit page. No invented claims.
- `robots.txt` — `User-agent: *` + `Allow: /` only. No sitemap URL
  invented.

## KNOWN ARENA BUGS — left exactly as delivered, DO NOT FIX here

These are arena's errors, preserved so the staging verdict judges
arena's work as it is. Fixing them is a separate decision for Alyy.

- **Estimator mismatch:** plans.html uses `data-monthly`, `data-organic`,
  `data-ads`, `data-annual`, `data-organic-bar`, `data-paid-bar` and
  plain range-input ids (`visitors`, `conversion-rate`, `average-value`,
  `traffic-growth`, `ad-spend`, `ad-return`), but js/estimator.js
  queries `[data-estimator-output='seo'/'ads'/'low'/'high'/'annual']`
  and `[data-estimator-field="visitors"/"conversion"/"value"/"growth"/
  "spend"/"roas"]`. None of those attributes exist in plans.html, so
  the estimator script as written will not find its fields or outputs.
- **Missing closing braces (verified by brace count):**
  - css/base.css — 35 `{` vs 33 `}` (2 missing; final @media blocks
    never close)
  - css/components.css — 91 `{` vs 89 `}` (2 missing; both
    `@media (hover: hover)` blocks unclosed)
  - css/responsive.css — 77 `{` vs 75 `}` (2 missing; `@media
    (prefers-reduced-motion: reduce)` and `@media print` unclosed)
  - css/pages.css is balanced (165/165).
- **Missing @keyframes:** pages.css uses `animation: mascot-breathe …`
  and `animation: orbitSpin …`, but no `@keyframes` rules exist anywhere
  in the delivered code. Both animations are undefined.
- **js/experience.js:** the SEO demo click handler updates `aria-pressed`
  and calls `animateContent(result)` but never calls `renderSearch`, so
  the Online Store / SaaS / Local Services buttons do not change the
  displayed search results. The SEO and Meta demo `forEach` calls appear
  to lack their closing `)` in the extracted text.
- **js/main.js:** the shared-footer template has 7 `<div` vs 5 `</div>`
  (`.footer-grid` and `.container` never close). Header template is
  balanced.

## Still missing from arena (never delivered)

- The rest of cookies.html beyond `<h2>Future` (completed above by Iggy).
- `README.md` file for the project (this file is Iggy's staging-prep
  note, not arena's). No `vercel.json` was delivered in this response
  either, despite being listed in arena's project structure.
