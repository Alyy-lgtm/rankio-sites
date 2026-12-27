# Layout & UI patterns

Hero compositions, navigation, menus, proof elements, carousels and other components.
Eleven recipes. Each section gives what it is, when to use it, and the key values
that decide whether it looks premium. Full code lives in the detail files at the end.

**Conventions.** Single-file, no build step, dark page unless stated. Shared tokens (paste once):
```css
:root{
  --ease-out-expo:cubic-bezier(.16,1,.3,1);
  --ease-out-quint:cubic-bezier(.22,1,.36,1);
  --ease-material:cubic-bezier(.4,0,.2,1);
  --ease-sheet:cubic-bezier(.32,.72,0,1);   /* iOS-like bottom sheets */
}
```
`.liquid-glass` / `.liquid-glass--strong` are the material in surfaces-and-buttons.md,
technique 1. Every recipe handles `prefers-reduced-motion` and touch; keep those branches
when you adapt the code.

---

## 1. Hero composition patterns

Arrange the first viewport over a full-bleed visual. Pick by how much of the visual must
stay unobstructed. Centred-and-middle is the least premium default; several strong heroes
avoid it on purpose.

- **A. Bottom-anchored centre stack + stat footer.** Page grid `auto 1fr auto`; hero
  `align-items:flex-end`, bottom gap 85 px → 64 px on phones, so copy sits low and the top
  two-thirds of the video stay clean. Stats footer `space-between`, 72 px side padding,
  a column on phones.
- **B. Bottom-left editorial.** Copy `absolute; bottom:0; left:0`, `max-width 42rem`,
  padding 24/48 px, bottom 40 → 64 px. H1 36 → 60 px, medium, tight. Sub 60% white,
  14 px, `max-width 28rem`. Buttons: white solid + glass ghost.
- **C. Split top/bottom (`justify-between`).** Badge and headline top-left; paragraph and CTA
  bottom-left; content height `calc(100vh − nav)`. Reads as a magazine cover.
- **D. Swiss corner layout.** All uppercase, weight 600, wide tracking. Stats right-aligned
  in the vertical middle. Bottom row 1: small three-line tagline left, accent CTA right.
  Bottom row 2: fixed-width description (120 → 280 px, right-aligned on desktop) left,
  giant three-word stacked heading right (`clamp(2rem, 9vw, 9rem)`, lh .88). One accent
  only: the logo dot, the "+" in stats (at .5 em) and the CTA.
- **E. Four-corner HUD.** Nav top, centred headline in the top third, product blurb + CTAs
  bottom-left, a "▶ Watch the film · 1:35" link bottom-right (24 px glass play disc).
  Text colour flips per breakpoint to match what the video shows behind it.
- **F. Framed hero card.** On a `#f9fafb` page the hero is a contained card: `max-width 1400px`,
  `height 600px`, radius 48 px, `1px solid rgb(226 232 240/.5)`,
  `0 40px 100px -20px rgba(0,0,0,.03)`, video at `scale(1.05)`, copy top-left, and a
  bottom-centred floating dock nav (technique 3d). A logo marquee (technique 10) follows
  40 px below.
- **G. Split glass panel.** Over one video: the left 52% holds a strong-glass slab inset
  16–24 px with radius 24 px (nav, logo, headline, CTA, feature pills, a quote); the right
  48% (desktop only) is a bento of small glass cards.
- **H. Ghost-type stage.** A giant word behind a cut-out subject (type-and-text-motion.md,
  technique 11): label top-left, copy and round arrows bottom-left, a big condensed CTA
  word bottom-right.

Detail: `layout-and-ui-details/01-hero-composition.md` — full CSS for A, D, F, G and the G markup.

## 2. Viewport-locked single-frame hero

The first screen is one composed frame that matches the comp at any window size. For
poster-like heroes over a video plate, where the composition is the product. Every
measurement is a "design pixel" tied to the viewport height, so the headline, CTA and
bottom logo strip always land in the same proportional spots and nothing is cut off on
a 13" laptop.

- `--u = 100dvh / <comp height>` (e.g. 1058), `--uw = 100vw / <comp width>` (e.g. 1487).
  Type uses `--h = clamp(--u, .65·--u + .35·--uw, 1.16·--u)`: it grows up to 16% on
  ultra-wide screens and never drops below the height-locked size.
- Elements placed absolutely in `--u` (e.g. brand at 75u / 27u, headline top 230.5u,
  logos at ~995u of 1058). Offsets inside the copy block use `--h`, so text and spacing
  scale together.
- Portrait (`max-aspect-ratio: 11/10`): normal flow with `--u = min(100vw / 430, 1.34px)`;
  a tablet band (≥600 px portrait) can use `min(100vw/860, 100vh/760, 1.25px)`.
- Token-set alternative: tokens per width (≥1600 / ≥1920 / ≥2560: h1 64 / 76 / 88 px)
  **plus height queries** (`(min-width:901px) and (max-height:850px)` → h1 40, smaller gaps;
  `max-height:720px` → h1 34). On desktop `html, body {height:100%; overflow:hidden}`:
  one frame, no scroll; phones scroll normally. Height queries come **after** width queries
  so they win on wide-but-short screens.
- Fluid spacing in vh: `padding: clamp(16px, 2.4vh, 28px) clamp(14px, 3vw, 32px)`.

Detail: `layout-and-ui-details/02-viewport-locked-hero.md` — full `--u`/`--h` CSS, portrait
query, and height-query token sets.

## 3. Floating pill navigation

Navigation as a floating object rather than a bar. Five variants:

- **(a) Balanced three-part header:** logo disc left, links in a centred glass pill with the
  CTA *inside* it, an invisible spacer right so the pill is truly centred. Header grid
  `1fr auto 1fr`, fixed `top:16px`, side padding 16 → 64 px. Glass pill `padding 6px`;
  links `8px 12px`, 14 px, 500, `rgba(255,255,255,.9)`; CTA inside the pill is white
  with black text plus an arrow-up-right.
- **(b) Frosted white pill** whose dark CTA hugs the right edge: `rgb(255 255 255/.7)`,
  `blur(12px)`, `1px solid rgb(255 255 255/.6)`, asymmetric padding `4px 4px 4px 24px`
  so the CTA sits flush. Active link semibold dark, others medium muted.
- **(c) Solid white pill** with a three-dot active indicator: height
  `clamp(44px, 5.2vw, 48px)`, `max-width 430px`, `0 4px 14px rgba(0,0,0,.16)`. Links at
  opacity .5, hover .75, active 1; active marker = three 3 px dots 5 px apart, 5 px from
  the bottom. Companion dark pill (`#28282a`, text `#c8c8c8`) for "Sign in". A circular
  white logo disc holds the mark at 72%.
- **(d) Bottom dock** floating near the bottom of a framed hero: `bottom:40px`, centred,
  `rgb(255 255 255/.9)` + `blur(40px)`, `padding 6px`,
  `0 12px 40px rgba(0,0,0,.08)`; 36 px logo disc, 12 px semibold slate links, white
  bordered CTA with a chevron; enters after the hero copy.
- **(e) Editorial text nav** with comma-separated links: 23 px text links separated by commas
  at 40% opacity, hover .6, an underlined "Get in touch" (`text-underline-offset:2px`);
  logo 21 → 26 px tight-tracked with ® and a decorative ✳︎.

Centre with the individual `translate` property so entrance keyframes on `transform`
don't break it.

Detail: `layout-and-ui-details/03-floating-pill-nav.md` — markup and CSS for all five
variants, including the dock entrance.

## 4. Expanding glass capsule menu

The nav is part of the show: a 48 px glass square with a hamburger springs open sideways
into a ~290 px capsule revealing 2–4 links, while the logo sits in its own glass pill
beside it and a solid CTA pill sits right. For minimal heroes where a full link row
would be noise.

- Capsule 48 px tall, radius 14 px, `rgba(255,255,255,.15)` + `blur(12px)`; width
  `48 → 290px` with a spring (stiffness 350, damping 28 ≈ `cubic-bezier(.34,1.25,.64,1)`
  over ~0.55 s).
- The toggle shrinks `48 → 36px`, radius `14 → 11px`, and gains
  `rgba(255,255,255,.1)`; links fade and slide `x 15 → 0` after ~120 ms.
- Compact 3-bar icon: `18×12` box, 1.5 px bars, open offsets `±5.25px` + `±45deg`,
  slight overshoot.
- Mobile: everything 36 px / radius 10 px; the logo pill collapses to width 0 while the
  capsule takes 100% (the logo pill hides while it is open), or switch to the bottom sheet in technique 5.
- Behaviour: `aria-expanded`, links `inert` while closed, Escape closes and returns focus
  to the toggle.

Detail: `layout-and-ui-details/04-expanding-capsule-menu.md` — full HTML, CSS and JS.

## 5. Mobile menu: burger morph + staggered overlay / drawer / bottom sheet

A mobile menu that feels designed rather than toggled. The burger folds into an X, a
blurred overlay (or a side drawer, or a bottom sheet) fades in, and the links cascade in
one after another. Use it on every page with navigation below 768–1024 px.

- **Burger:** three bars 18–24 × 1.5–2 px, gap 5 px; open = top `translateY(bar + gap)
  rotate(45deg)` (7 px for 2 px bars), middle `opacity 0`, bottom mirrored; 0.25–0.3 s.
  The button is a 40–48 px circle (dark translucent or glass) above the overlay.
- **2-line asymmetric burger** (light pages): `32 × 1.5px`, gap 6 px; hover → 24 px / 40 px;
  open → `±3.75px` + `±45deg`.
- **Icon-crossfade alternative:** stack Menu and X icons in one grid cell; the Menu icon
  goes to `rotate(90deg) scale(.5) opacity 0` while X arrives from
  `rotate(-90deg) scale(.5)`, 300 ms; press `scale(.9)`.
- **Full-screen overlay:** `rgba(8,8,8,.42)` + `blur(24px)` (or `rgba(0,0,0,.95)` + 4–8 px),
  opacity .28–.5 s. Links 28–40 px, 500–600, rising `translateY(20px) → 0`, stagger
  `100 + i × 80 ms`; a trailing CTA at ~400 ms. On close, delays reset to 0 so the menu
  leaves at once.
- **Drawer:** `width 85%; max-width 24rem`, `translateX(100%) → 0` over 500 ms
  `cubic-bezier(.22,1,.36,1)`, link stagger `150 + i × 70 ms`, a tinted scrim
  (`rgba(0,0,0,.4)` + `blur(4px)`) that closes on click.
- **Bottom sheet:** white, `margin 12px`, radius 16 px, `translateY(100%) → 0`
  **500 ms** `--ease-sheet`, backdrop `rgba(0,0,0,.6)`, links 28–32 px with a 50 ms stagger.
- **Behaviour:** `aria-expanded`, `aria-controls`, label toggles "Open menu"/"Close menu";
  Escape closes and returns focus to the burger; link or backdrop click closes; resize
  to desktop closes; body scroll locked while open; closed menu is `inert`; safe-area
  padding top and bottom.

Detail: `layout-and-ui-details/05-mobile-menu.md` — overlay HTML/CSS/JS, drawer variant,
bottom-sheet variant, and the 2-line burger.

## 6. Overlapping avatar trust cluster with pill

A compact social-proof chip: three small "logo coins" overlap each other and tuck into the
start of a pill that carries the claim. It sits above the headline. Use it on SaaS and AI
heroes instead of a loose logo row.

- Size token `--s: clamp(36px, 4.5vw, 42px)` (34 px at ≤420 px).
- Coins are **rings, not discs**: an outer dark ring (`#28282a`,
  `1px solid rgba(255,255,255,.4)`, `padding 5px`) around a white circle holding a black
  glyph at `0.34 × --s`.
- Overlap `margin-left: −0.42 × --s`; z-order 1 / 2 / 4; the pill sits at z 3 so the last
  coin overlaps it.
- Pill: same height and border, `margin-left: −0.42 × --s`,
  `padding-left: 0.58 × --s` so the text clears the coin; Inter 500, `#c4c2c3`,
  `clamp(12px, 1.4vw, 13.5px)`.
- Hover lift −2 / −4 / −2 px over .35 s. Margin below `clamp(16px, 2.5vh, 26px)`.
- Photo alternative: 3 × 32 px avatars, overlap −8 px, a 2 px ring in the page colour,
  + "7,000+ people already…" in 14 px muted. Cinematic alternative: a glass chip line
  ("Collaborating with …") over a row of partner names set in italic serif
  (24 → 30 px, gaps 48 → 64 px).

Detail: `layout-and-ui-details/06-trust-cluster.md` — full HTML and CSS.

## 7. Selectable chip group with spring check and auto-height summary

A multi-select of service or interest pills in place of checkboxes. A selected chip turns
dark and a check mark springs in; below the group a summary panel grows open
("You're asking about: A, B") with a CTA. For contact and enquiry heroes, onboarding
and filters: it turns a form into a conversation.

- Inactive: white, dark-green text (`#1C2E1E`), hairline border (`#F1F3F1`), hover tint
  `rgba(241,243,241,.55)`. Active: dark fill `#1C2E1E`, white text, very soft shadow
  `0 4px 6px rgba(2,44,34,.05)`.
- Check springs in: `cubic-bezier(.34,1.56,.64,1)` ~0.4 s, scale 0 → 1 with a slight
  rotate (Framer: `spring, stiffness 300, damping 20`).
- Summary: an empty-state hint (12 px italic, 50%) swaps for a panel that expands to auto
  height (`grid-template-rows: 0fr → 1fr`, .4 s). Panel `#FAFBF9`, 1 px border, radius
  16 px, uppercase 12 px CTA in a green accent `#4D6D47`.
- Copy: title 24 px medium tight ("What do you need?"), subtitle muted
  ("Select all that apply").
- `aria-pressed` on buttons, `aria-live="polite"` on the summary.

Detail: `layout-and-ui-details/07-chip-group.md` — full HTML, CSS and JS, plus the
Framer Motion variant.

## 8. In-page product UI mockup (app-window chrome)

Instead of a screenshot, the hero continues into a live-coded, realistic product window:
traffic lights, a three-pane layout, believable content and an AI summary card. Crisp at
any DPI, theme-able and animatable. For SaaS, email, dev tools and dashboards, directly
under the hero (optionally after an OS-style menu-bar strip).

- Window: radius 16 px, `1px solid rgba(255,255,255,.1)`,
  background `rgba(14,16,20,.9)` + `blur(40px)` so the page video glows through faintly.
- Title bar 40 px, traffic lights (12 px dots `#ff5f57`, `#febc2e`, `#28c840`), a centred
  12 px title at 50% white.
- Body: a fixed-height (~520 px) grid split 3 / 4 / 5 (sidebar / list / reader). The sidebar
  sits on `rgba(0,0,0,.3)` with hairline borders. Active row `rgba(255,255,255,.1)`,
  hover `.05`.
- Realism cues: believable senders and subjects, timestamps ("9:41 AM", "Yesterday", "Mon"),
  unread dots, counts, coloured label dots, a gradient avatar bubble, an attachment pill
  and an "AI summary" card with a sparkle in the accent.
- Optional OS menu-bar strip above: 40 px, `rgba(0,0,0,.4)` + blur, hairlines top and
  bottom, 12 px items that hide progressively on small screens, clock right.
- Entrance: `y 40` → 0 at ~1.1 s, after the hero copy.
- The mockup is decorative: give the window `aria-hidden="true"` (or `role="img"` with a
  one-line `aria-label`) so screen readers don't wade through fake rows.

Detail: `layout-and-ui-details/08-product-mockup.md` — full HTML and CSS (mobile: single
column, sidebar and reader hidden).

## 9. Desktop grid that becomes a mobile scroll-snap rail

Three to four large cards (pricing, plans, features) form a grid on desktop and a native,
swipeable, snapping rail on tablet and phone. Beats stacking three 580 px-tall cards.
Pairs with dark glass cards that lift on hover.

- Desktop: 3 columns, 24 px gap, `max-width 1100px`.
- ≤1024 px: `display:flex; overflow-x:auto; scroll-snap-type:x mandatory`, cards
  `flex: 0 0 min(320px, 82vw)`, `scroll-snap-align:center`, 16 px gap. The rail bleeds to
  the screen edges (negative inline margin equal to the gutter, plus
  `scroll-padding-inline`). Scrollbar hidden.
- Cards: `linear-gradient(135deg, rgba(0,0,0,.7), rgba(0,0,0,.4))` +
  `blur(14px) brightness(.91)`, `1px solid #fff`, radius 44 px, `padding 50px 24px`,
  `min-height 580px`, a diagonal sheen `::before` (`rgba(255,255,255,.1)` → 0 at 50%).
- Hover (desktop only): `translateY(-12px) scale(1.01)`, border switches to the accent,
  .6 s `cubic-bezier(.22,1,.36,1)`.
- Internals: tier 1.1 rem at 60% white; price 2.8 rem/500/−.02em; description .88 rem at
  45%; checklist rows with 28 px translucent circle checks; a white pill button pinned
  with `margin-top:auto`.
- Billing toggle: 52 × 28 track, 20 px knob, `translateX(24px)`,
  .3 s `cubic-bezier(.4,0,.2,1)`, `role="switch"`.

Detail: `layout-and-ui-details/09-grid-to-scroll-rail.md` — full CSS and toggle markup.

## 10. Seamless infinite marquee (logos, image strip, giant text)

Endless horizontal strips: a partner-logo ticker under a hero, a strip of tall rounded
previews between sections, or a giant uppercase phrase ("… • … •") above a footer CTA.
Edge-fade masks make items materialise rather than get cut; logo cards can bloom a
gradient on hover.

- Always linear; keep **pixels per second** constant (~40–60 px/s for logos) by computing
  the duration from the group width, so mobile and desktop feel the same.
- Logos `137 × 40px` contain, gap **64 px**, at 40–50% opacity (or white pill cards);
  image strip height **500 px** desktop / **280 px** mobile, radius 16 px; giant text
  phrase + ` • ` repeated, ~40 s per loop, `clamp(3rem,10vw,9rem)`, `-.04em`.
- The track holds the group twice and animates `translateX(0 → -50%)`. Each group carries
  its trailing gap as `padding-right`, so the two halves are identical and the loop has no
  seam (a plain flex `gap` between groups makes −50% off by half a gap).
- Edge fade `mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)`.
  Pause on hover.
- Hover-bloom logo card: 160 × 96 px white pill, `1px solid rgb(226 232 240/.6)`; on hover
  a gradient layer goes `scale(1.5) opacity 0 → scale(1) opacity 1` (.5 s) and the logo
  flips to white (`brightness(0) invert(1)`).

Detail: `layout-and-ui-details/10-marquee.md` — full HTML, CSS and JS (group fill, clone,
duration from width/speed), plus the GSAP variant.

## 11. Infinite looping card slider (triple clone + instant re-centre)

A card carousel that loops forever in both directions with real CSS transitions: prev/next
buttons, click-a-card-to-focus, optional autoplay that pauses on hover and focus. For
locations, testimonials and case studies.

- Track transition **640 ms** `--ease-out-quint` (testimonials: 0.8 s `--ease-material`).
- Cards `flex: 0 0 clamp(300px, 19.4vw, 430px)`, height 220 px, padding 24 px,
  radius **24 px**, soft shadow `0 18px 52px rgba(2,47,64,.12)`;
  gap `clamp(16px, 1.15vw, 24px)`; mobile `min(82vw, 330px)`.
- Round controls **54 px**, `rgba(253,241,225,.94)` on photos with
  `0 18px 36px rgba(0,0,0,.2)` (or bordered 48 px circles on white pages).
- Autoplay **3 s**, paused on hover/focus. Cards that have passed can fade and scale out
  (`opacity 0, scale(.9)`).
- Loop mechanism: render 3 copies, start in the middle copy; after a transition ends
  outside the middle copy, jump by ±N with transitions disabled. Only the middle copy
  is focusable.
- `--peek` positions the active card: a positive gutter (`48px`) aligns it with page
  content; a negative value (`-18vw`) lets it bleed off the left edge for an editorial crop.

Detail: `layout-and-ui-details/11-card-slider.md` — full HTML, CSS and JS
(triple clone, jump/normalise, autoplay, reduced-motion).

---

## Detail Files

Full recipes — what/when, premium parameters, and the complete implementation — live in
`~/workspace/custom-skills/motionsites-web-builder/references/techniques/layout-and-ui-details/`.
Open the file for the pattern being built with `muse.read`.

- `01-hero-composition.md` — Hero patterns A–H: full CSS for the bottom-anchored stack, Swiss corner layout, framed hero card and split glass panel, plus split-glass markup.
- `02-viewport-locked-hero.md` — Viewport-locked hero: the `--u`/`--h` height-based unit system, portrait fallback, height-query token sets.
- `03-floating-pill-nav.md` — Floating pill nav: markup and CSS for all five variants (balanced header, frosted pill, white pill, bottom dock, editorial text nav).
- `04-expanding-capsule-menu.md` — Expanding capsule menu: full HTML, CSS and JS for the spring-open capsule, toggle morph, mobile collapse.
- `05-mobile-menu.md` — Mobile menu: overlay HTML/CSS/JS, drawer variant, bottom-sheet variant, 2-line asymmetric burger.
- `06-trust-cluster.md` — Trust cluster: full HTML and CSS for the ring coins, overlap/z-order, hover lift.
- `07-chip-group.md` — Chip group: full HTML, CSS and JS, plus the Framer Motion variant.
- `08-product-mockup.md` — Product UI mockup: full HTML and CSS for the app-window chrome (traffic lights, three-pane body, AI summary card).
- `09-grid-to-scroll-rail.md` — Grid to scroll-snap rail: full CSS and the billing-toggle markup.
- `10-marquee.md` — Marquee: full HTML, CSS and JS (group fill, clone, duration from width/speed), plus the GSAP variant.
- `11-card-slider.md` — Card slider: full HTML, CSS and JS for the triple-clone loop with instant re-centre.
