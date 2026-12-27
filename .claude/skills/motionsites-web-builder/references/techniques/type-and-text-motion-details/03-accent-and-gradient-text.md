# Accent and gradient text — full code for techniques 5–6

Detail file for `type-and-text-motion.md`. Open with `muse.read` when building one of these techniques; the main document gives the what/when and premium parameters, this file gives the full copy-paste implementation.

Shared tokens and the `.sr-only` utility live at the top of the main document. The golden rule applies throughout: the rest state is visible; hide only through `animation-fill-mode: both` or a `.js` class.

## 5. Serif-italic accent words inside a headline

**What / when:** One to three words of a headline switch to an italic display serif, a touch larger and in a muted tone. The headline gains a spoken emphasis and an editorial voice. One of the most reliable premium signals; use it whenever a headline has a natural key phrase.

**Premium parameters**
- Sans base: Inter 500, `letter-spacing:-.045em`, `line-height:1.12`. Accent: Instrument Serif italic 400 at `1.08em` (serif x-height is smaller), `letter-spacing:-.03em`.
- Accent colour is **muted, not brighter**: `#9a9a9a` on black, `#6F6F6F` on white, or `rgba(255,255,255,.6–.8)`. A contrasting hue also works (deep green `#336443` with sage `#85AB8B`).
- Inverse version: an all-serif headline (`line-height:.95`, `letter-spacing ≈ -.025em`) with the italic words greyed out.
- Tone-only variant: no italics, just `<em class="not-italic">` in the muted foreground.
- Optional sharpen-in: the accent starts at `opacity .35, blur(4px)` and focuses over 1.2 s after its line lands (.72 s).
- Pairings: Inter + Instrument Serif; Poppins + Source Serif 4 italic; Barlow body with an all-italic Instrument Serif display; Playfair Display italic as the accent.

**Implementation**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<h1 class="mixed">Ship <em>calmer software</em><br>in half the time.</h1>
```
```css
.mixed{font:500 clamp(36px,4.4vw,76px)/1.12 Inter,system-ui,sans-serif;letter-spacing:-.045em;color:#fff;text-align:center}
.mixed em{font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-weight:400;font-size:1.08em;
  letter-spacing:-.03em;color:#9a9a9a;animation:em-sharpen 1.2s cubic-bezier(.16,1,.3,1) .72s both}
@keyframes em-sharpen{from{opacity:.35;filter:blur(4px)}}
@media (prefers-reduced-motion:reduce){.mixed em{animation:none}}
```

---

## 6. Gradient-clipped text: static metallic and animated shine sweep

**What / when:** **Metallic:** a vertical two-stop gradient clipped to giant type, reading as brushed steel lit from below; use it for name-as-hero portfolios and section titles. **Shine sweep:** a multi-stop gradient whose highlight travels endlessly through one key word; use it for the single "magic" word of a SaaS headline. Gradient text is rare by design: one element per page.

**Premium parameters**
- Metallic: `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)` (dark top → cool light bottom) on weight 900, uppercase, `line-height:1`, tight tracking.
- Sweep stops `dark 0 % → brand-dark 12.5 % → highlight 32.5 % → brand 50 % → brand-dark 67.5 % → dark 87.5–100 %`. First and last stops must match so the tile repeats seamlessly. `background-size:200% auto`, position `-200% → 200%`, 6 s linear infinite.
- Choose base stops for contrast with what's behind: on black use mid-greys or blues, not near-black.
- Optional grain inside the glyphs (surfaces-and-buttons.md, technique 8) makes the gradient feel printed; drop it ≤1024 px.

**Implementation**
```css
.text-metal{background:linear-gradient(180deg,#646973 0%,#BBCCD7 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.text-shine{background-image:linear-gradient(to right,#091020 0%,#0B2551 12.5%,#A4F4FD 32.5%,#00d2ff 50%,#0B2551 67.5%,#091020 87.5%,#091020 100%);
  background-size:200% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;
  animation:shine 6s linear infinite}
@keyframes shine{from{background-position:-200% center}to{background-position:200% center}}
@media (prefers-reduced-motion:reduce){.text-shine{animation:none;background-position:30% center}}
```
```html
<h1 style="font:600 clamp(40px,7vw,72px)/.9 Inter,sans-serif;letter-spacing:-.025em">Your workflow.<br><span class="text-shine">Reimagined</span></h1>
```
Keep `color:transparent` together with `-webkit-text-fill-color` (engines differ). Theme `::selection` so selected gradient text stays readable.

---
