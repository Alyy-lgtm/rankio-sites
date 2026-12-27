# Type & text motion

Entrance choreography, headline effects, display type as image, and animated numbers. Single-file, no build step, dark page unless stated. Full copy-paste code lives in the detail files at the end; this document gives the what/when and the numbers to build from.

## Shared tokens and rules

Paste once:

```css
:root{
  --ease-out-expo:cubic-bezier(.16,1,.3,1);
  --ease-out-quint:cubic-bezier(.22,1,.36,1);
  --ease-out-cubic:cubic-bezier(.215,.61,.355,1);
}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
```

**Golden rule: the rest state is visible.** Hide only through `animation-fill-mode: both` or a `.js` class, so a failed script never leaves a blank page. The final value is likewise in the HTML for count-up stats (section 7), and word spans are created by script so a headline without JS still shows as plain text (section 2a).

**Rules that apply across techniques**

- Every entrance honours `prefers-reduced-motion: reduce` by showing the rest state with no animation.
- Masked text needs breathing room: pad the clip box `.06em .15em .14em` with an equal negative margin, or descenders and italic overhangs get cut (sections 1b and 2b).
- A held `transform` from `animation-fill-mode: both` overrides `:hover{transform}`. After `animationend`, add `.is-in` (`animation:none` plus final values) to release it; add a double-`requestAnimationFrame` fallback that forces `.is-in` if no animation is running (section 1b).
- Optional grain inside gradient glyphs makes them feel printed; drop it at 1024 px and below (grain itself is in `surfaces-and-buttons.md`, technique 8).

## 1. Load entrances

### 1a. Staggered blur-rise (the default hero entrance)

Each element rises a few px out of a blur into focus in reading order — nav, eyebrow, headline lines, body, CTAs, proof strip — while background media settles from a slight zoom. The blur is what separates premium from a plain fade-up.

- Blur-rise: `opacity 0, translateY(20–28px), blur(6–12px)`, optionally `scale(.98)`, to rest in **0.85–1.1 s**, `--ease-out-expo` or `cubic-bezier(.22,1,.36,1)`. Heavier variant: `blur(20px), y 40px`, 1 s ease-out.
- Nav comes **down** from `-10…-20px` (0.5–0.8 s); content comes **up**; secondary items may slide in sideways.
- Plain rise, no blur, for paragraphs: `y 20–24px`, 0.8–1 s. `filter: blur()` on huge text is costly, so keep blur for headline lines and a few chips.
- Media settle: `scale(1.12 → 1)` over 1.8 s expo (images); `scale(1.05 → 1)` plus fade over 1.8 s (video).
- Spacing: 80–200 ms between siblings, everything lands by about 1.5 s, the headline gets the longest duration, logos and fine print only fade.
- Gate the sequence on fonts so there is no re-layout mid-animation: pause the entrance animations until `document.fonts.ready` adds `.fonts-ready`, with a 1500 ms `setTimeout` fallback that adds it anyway.

Eight proven timelines (cinematic glass, minimal centred, bold left-aligned, editorial light, tight technical, nav-first, two-line headline, split hero) with exact start delays are in the detail file — e.g. cinematic glass: badge .4, headline words staggered .1, sub .8, CTAs 1.1, stat cards 1.3, partner strip 1.4.

### 1b. Fail-safe entrance system (motion vocabulary)

A production-grade version of 1a for single-file pages wanting rich choreography with zero framework. Each element picks a verb and a delay: `in-scale` (`opacity 0, scale(.84)`, logo and alternating nav items), `in-soft` (`translateY(14px)`), `in-mask` (`translateY(40%)` inside an overflow-hidden line), `in-pop` (`scale(.9) → 1.03` at 70% `→ 1`, badges), `in-btn` (`translateY(18px) scale(.94)`), `in-side` (`translateX(22px)`, secondary CTAs), `in-stat` (`translateY(20px)`), `in-star` (`scale(.2) rotate(-50deg) → scale(1.2) rotate(8deg)` at 65% `→` rest, 0.9 s, sparkle icon), `in-em` (`opacity .35, blur(4px)` to sharp, 1.2 s at .72 s, italic accent words).

Duration 1.05 s, `cubic-bezier(.16,1,.3,1)`, delay from `--d` (default .08 s); the lede gets 1.25 s. Example timeline: logo .08; nav items .16/.28/.40/.52 alternating scale/soft; header CTA .34; badge .22; H1 line 1 .42, line 2 .62; lede .82; primary CTA .96; ghost CTA 1.10; stats 1.12/1.28/1.44.

## 2. Headlines that assemble word by word

### 2a. Word-by-word blur-in

Words arrive one after another, each rising from below, overshooting slightly upward and coming into focus — like an exhale. Best with large italic serif display type over video. Trigger on load for heroes, on scroll-into-view for section headings.

Per word: `blur(10px), opacity 0, y 50px` → at 50%: `blur(5px), opacity .5, y -5px` → `blur(0), opacity 1, y 0`. 0.7 s per word, ease-out, stagger 100 ms. Words are `inline-block` with `margin-right: .28em` (non-breaking spaces get eaten by tight negative tracking). Container: `display:flex; flex-wrap:wrap; justify-content:center; row-gap:.1em`, IntersectionObserver threshold 0.1, once. Pairs with italic serif display around `clamp(56px, 7vw, 88px)`, `line-height:.8`, `letter-spacing:-.045em`. The script appends real spaces between word spans so copy/paste and screen readers stay correct; for a headline with an `<em>` word, wrap the words by hand in `.bt-word` spans with `--i` and call only the observer part.

### 2b. Split-text entrances

Headlines that assemble line by line, word by word or letter by letter. The masked pull-up — type rising out of a slot — is the classic editorial move for giant display words and stacked uppercase statements; the per-character lateral cascade feels like a sentence being written across the screen.

- Masked lines (hand-written): `translateY(110%) → 0` inside `overflow:hidden`, 0.7 s `cubic-bezier(.22,1,.36,1)`, delays `0.4 + i × 0.14 s`. Stacked display words at line-height .88–.92, e.g. right-aligned uppercase 600 at `clamp(2rem, 9vw, 9rem)`.
- Masked words: inner word `translateY(110%) → 0`, **1.2 s** `--ease-out-expo`, stagger **60 ms** (letter blocks) to **80 ms** (words); optional parent `scale(1.03 → 1)` over the same time.
- Soft rise (no mask): `y 20px` plus opacity, stagger 80 ms, about 0.8 s.
- Character cascade: `translateX(-18px)` plus `opacity 0` to rest, 500 ms per char, **30 ms** step, starting at 200 ms; subhead at 800 ms, CTAs at 1200 ms.
- Words stay unbreakable (`white-space:nowrap` on the word wrapper); italic serif words inside `<em>` keep their styling after splitting.

`splitText(root, mode)` is the shared splitter: `words` (masked pull-up), `chars` (lateral cascade), `plain` (bare word spans), `plain-chars`. It walks child nodes so `<em>`, `<strong>` and `<br>` survive; in char modes the split copy is `aria-hidden` and one clean visually-hidden copy is added, because letter spans would otherwise be spelled out by screen readers. Hero: split, then add `.is-in` after the first paint (double `requestAnimationFrame`); below the fold: add `.is-in` from an IntersectionObserver instead (see `scroll.md`, technique 1). Section 5 reuses this splitter.

## 3. Accent words and gradient text

### 3a. Serif-italic accent words

One to three words of a headline switch to an italic display serif, a touch larger and in a muted tone — one of the most reliable premium signals; use it whenever a headline has a natural key phrase.

Sans base: Inter 500, `letter-spacing:-.045em`, `line-height:1.12`. Accent: Instrument Serif italic 400 at `1.08em` (serif x-height is smaller), `letter-spacing:-.03em`. The accent colour is **muted, not brighter**: `#9a9a9a` on black, `#6F6F6F` on white, or `rgba(255,255,255,.6–.8)`. A contrasting hue also works (deep green `#336443` with sage `#85AB8B`). Inverse version: an all-serif headline (`line-height:.95`, `letter-spacing ≈ -.025em`) with the italic words greyed out. Tone-only variant: no italics, just `<em class="not-italic">` in the muted foreground. Pairings: Inter + Instrument Serif; Poppins + Source Serif 4 italic; Barlow body with an all-italic Instrument Serif display; Playfair Display italic as the accent.

### 3b. Gradient-clipped text

**Metallic:** a vertical two-stop gradient clipped to giant type, reading as brushed steel lit from below — use for name-as-hero portfolios and section titles. `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)`, weight 900, uppercase, `line-height:1`, tight tracking.

**Shine sweep:** a multi-stop gradient whose highlight travels endlessly through one key word — use for the single "magic" word of a SaaS headline. Stops: dark 0% → brand-dark 12.5% → highlight 32.5% → brand 50% → brand-dark 67.5% → dark 87.5–100%. First and last stops must match so the tile repeats seamlessly. `background-size:200% auto`, position `-200% → 200%`, 6 s linear infinite.

Gradient text is rare by design: one element per page. Choose base stops for contrast with what is behind — on black use mid-greys or blues, not near-black. Keep `color:transparent` together with `-webkit-text-fill-color` (engines differ), and theme `::selection` so selected gradient text stays readable. Reduced motion stops the sweep at 30% background position.

## 4. Dynamic text: scramble, typewriter, rotating word

### 4a. Scramble / decode

Characters resolve from random glyphs left to right, like a terminal decoding: on entrance for headline lines, on hover for nav links and buttons. Made for AI, tech and sci-fi brands, especially in a monospace. Glyph set: `A–Z a–z 0–9 !@#$%^&*()_+~|}{[]:;?><`.

Entrance: tick **25 ms**, reveal cursor advances **0.5 chars/tick**; up to **3** random glyphs run ahead and nothing beyond, so the text "grows". Spaces stay spaces; line delays e.g. 200 / 500 / 700 / 1000 ms. Hover: everything scrambles, then resolves at **4 ticks per char**; unhover snaps back instantly. Use a **monospace** face (constant widths = zero jitter) and reserve each line's width (`display:inline-block; min-width: Nch`) so the growing entrance never reflows neighbours. Pair with a body paragraph fading up (`y 25 → 0`, 0.9 s, `--ease-out-cubic`, 0.2 s delay). The entrance script adds an `sr-only` copy and marks the visible element `aria-hidden`.

### 4b. Typewriter

An "assistant is speaking" hero or a typed headline: a soft, out-of-focus intro line sits above a sharp line that types itself out with a blinking caret, optionally switching colour mid-sentence, followed by quick-reply pills or a CTA. For AI products, agencies with a persona, and contact pages.

**35–38 ms/char**, start delay **400–600 ms**; the caret disappears when typing ends. Caret: `2px × 1.1em`, `currentColor` or the accent, `blink 1s step-end infinite`; `margin-right:-2px` cancels its own width so it never pushes a word to the next line. **Zero reflow:** the untyped remainder is rendered `color: transparent`, so the block holds its final size and line breaks from frame one — no `min-height` hacks. `white-space: pre-wrap` supports `\n`. Two-tone: split at a character index (e.g. first ~60% dark, the rest light), great over a split-tone background.

**Depth-of-field lead-in:** the line above is the same size (`clamp(18px, 4vw, 26px)`, line-height 1.33) with `filter: blur(4px)`, non-selectable — the eye racks focus onto the sharp line. Follow-ups: a CTA at typing end plus ~200 ms, or quick-reply pills independently at 400 ms (`opacity` plus `translateY(8px)`, 0.4 s). Pills: white, black text, `1px solid rgba(0,0,0,.1)`, 13–15 px, `padding:.3em 1.25em`; hover inverts over 200 ms; an outline pill copies an email to the clipboard (https or localhost only). Large contact-headline variant: 48 → 76 px, `line-height 1.08`, tight tracking.

### 4c. Rotating word slot

One word inside a sentence cycles through alternatives ("A ___ based in …"), set in an italic serif accent. Also used for the cycling word in a preloader. It adds personality without extra copy.

Interval **2 s** for a sentence, **900 ms** for a preloader. Enter `opacity 0, translateY(8px)` to rest in **0.4 s ease-out**, exit upward (the preloader travels ±20 px). All words are stacked in one grid cell, so the slot is as wide as the longest word and the sentence never reflows. Screen readers get a single `sr-only` list of the words. The preloader's single-element variant, `swapWord()`, animates the old text out with WAAPI and the new one in (section 7 below).

## 5. Scroll-linked opacity reveal

A manifesto or About paragraph in large type starts at 15–20% opacity and "lights up" piece by piece as the reader scrolls through it, so reading pace is tied to the scrollbar. Highlight 2–3 key words in full foreground while the rest end on a softer tone. One or two per page.

Start opacity **0.15** (words) / **0.2** (chars); end 1. Progress window `['start 0.8', 'end 0.2']`: 0 when the block's top hits 80% of the viewport, 1 when its bottom reaches 20%. Per-piece window `[i/N − 0.1, i/N + 0.05]` (soft overlap), or strict `[i/N, (i+1)/N]` for a crisper sweep (`before:0, after:1/N`). Type: words `clamp(1.5rem, 4vw, 3rem)`, 500, `letter-spacing:-1px`, line-height 1.2; chars version centred, `max-width:560px`, `clamp(1rem, 2vw, 1.35rem)`, line-height 1.625, a cool light tone (e.g. `#D7E2EA`) on near-black. Opacity-only, so no layout shift; pieces are inline spans, so line breaking stays natural. Built on `splitText()` from section 2b (`'plain'` / `'plain-chars'`); reduced motion sets progress to 1. A Framer Motion `useScroll` variant is in the detail file.

## 6. Giant display type as image

Type set so large it becomes architecture. Four patterns:

- **Ghost word behind a cut-out subject:** a viewport-wide word sits *between* the background and a transparent product/character/portrait, so the subject stands in front of the letters. Condensed heavy face (Anton-style), uppercase, `clamp(90px, 28vw, 380px)`, line-height 1, `letter-spacing:-.02em`, nowrap, solid white on a saturated background, `top:18%`. The subject PNG is anchored at the bottom (`object-fit:contain; object-position:bottom center`) and scaled up (×1.68 desktop, ×1.25 mobile) so it covers the lower half of the letters. Z-order: background → word (2) → subject (3) → grain (50) → UI (60).
- **Edge-to-edge name / wordmark:** anchored at the bottom or top of the hero, almost touching both edges, often metallic (section 3b), with a tiny superscript mark. `19–26vw` (stepping 26 → 24 → 22 → 20 → 19 vw by breakpoint), line-height .85, `letter-spacing:-.07em`, weight 500; superscript mark `position:absolute; top:.65em; right:-.3em; font-size:.31em`. Name-as-hero: `14vw → 17.5vw`, weight 900, uppercase, with a portrait (280 → 520 px) centred at the bottom overlapping the name.
- **Echo / ghost watermark:** the hero line repeated as an enormous low-opacity backdrop title for a later section (pricing, CTA), with cards sitting over it. `clamp(120px, 30vw, 521px)`, uppercase condensed, `letter-spacing:-4px`, `opacity .10`, fill `radial-gradient(circle, rgba(c,0) 0%, c 70%)` via `background-clip:text`, centred 50 px below middle.
- **Scattered words:** a 3-word headline broken across the viewport (left / right / indented), with tiny stats in the gaps. Words `14vw` mobile / `13vw`, line-height .95, `-.04em`, lowercase; at `top 18% left` · `top 38% right` · `top 58% left 18–28%`; a note `max-width 240px; 15px` at `top 46%`; stats 36–48 px with rotated hairlines (`96×1 px`, `rgba(255,255,255,.4)`, `rotate(±20deg)`) and 12–14 px labels at 70%; a bottom gradient to black.

For an **exact** full-width fit, measure and scale after `document.fonts.ready` — vw sizes drift with font metrics (`fitToWidth()` in the detail file). Pair the wordmark with a 12-column bottom grid (8 for the word, 4 for a short paragraph + CTA) and animate it with the masked pull-up (section 2b). On mobile, retest the subject/word overlap at 375 px and clip the root with `overflow-x:clip` so vw type never causes horizontal scroll.

### Geometric SVG wordmark assembly

A full-width wordmark drawn from flat polygons (verticals, diagonals, crossbars). On load each polygon slides up from below the SVG's edge in a quick cascade while the whole mark settles from a 3% zoom, like type being set in metal. Ideal for museum, institution or studio headers.

Each block: `translateY(120 user units) → 0` plus fade, **1.2 s** `--ease-out-expo`, stagger **60 ms** after 100 ms; parent `scale(1.03 → 1)` over 1.4 s; stroke weight 14 units on a 100-unit cap height; letter gap ~66 units; fill `#111` on `#fcfcfc`. CSS `px` on SVG children equals user units, so 120 px exceeds the 100-unit cap height and each block starts fully below the viewBox, which clips it. Letter recipes: **M** = two verticals + two diagonals meeting at the bottom centre; **A/V** = two diagonals + optional bar.

## 7. Count-up statistics & counter preloader

Stat values roll up from zero when the row becomes visible, each slightly later and longer than the previous one (hero footers, proof bars, orbit centres). Plus a full-screen intro loader: a 000 → 100 counter in huge display numerals, a cycling word in italic serif and a hairline gradient progress bar, after which the hero entrance plays.

- Easing is easeOutCubic, `1 − (1 − t)³`. In a row: duration `1500 + i × 80` ms, delay `480 + i × 90` ms, so counting starts as the row's entrance lands. A single big metric runs 2 s.
- IntersectionObserver threshold 0.25, once. `font-variant-numeric: tabular-nums`; fixed decimals (`99.99`); prefix/suffix (`+`, `k+`, `%`, `ms`, `/7`, `M`) outside the animated digits.
- The **final value is in the HTML**, so no-JS users, crawlers and reduced-motion users see real numbers; JS resets to 0 just before animating.
- Compact proof bar: icon glyph → value `clamp(18px, 2.2vw, 26px)` `-.025em` → muted label `clamp(11px, 1.2vw, 12.5px)` `#8e8e8e`; 4 columns become 2×2 at 720 px and below.
- Big metric: `clamp(48px, 10vw, 96px)`, weight 300, `-.04em`, line-height 1; label 13–15 px at 40% white, `margin-top:16px`; columns stagger 0.15 s.
- Loader: **2.7 s** `requestAnimationFrame` counter, `padStart(3,'0')`; numerals 60 → 128 px display serif bottom-right; words cycle every **900 ms** (y 20 → 0 → −20, via `swapWord()`, section 4c); eyebrow 12 px uppercase `.3em` top-left; bar **3 px**, gradient `scaleX(p)`, glow `0 0 8px rgba(accent,.35)`; hold **400 ms** at 100, fade out 0.6 s, then start the hero timeline. Skip on repeat visits in the same session (`sessionStorage 'intro-seen'`).
- Gate hero entrances on `.hero-go` (e.g. `.hero-go .in-blur{animation-play-state:running}`) so they play after the loader, not behind it.

## Detail Files

- `references/techniques/type-and-text-motion-details/01-load-entrances.md` — full code for techniques 1–2 (blur-rise, timelines, fonts gate; fail-safe vocabulary, `.is-in` release, double-rAF fallback; Framer Motion and GSAP variants). Open with `muse.read` when building a hero load entrance.
- `references/techniques/type-and-text-motion-details/02-split-text-entrances.md` — full code for techniques 3–4 (word-by-word blur-in; masked lines; `splitText()` in all four modes; Framer Motion variants). Open with `muse.read` when a headline assembles word by word or letter by letter.
- `references/techniques/type-and-text-motion-details/03-accent-and-gradient-text.md` — full code for techniques 5–6 (serif-italic accent words; metallic and shine-sweep gradient text). Open with `muse.read` when styling accent words or gradient type.
- `references/techniques/type-and-text-motion-details/04-dynamic-text.md` — full code for techniques 7–9 (scramble; typewriter; rotating word slot). Open with `muse.read` when building scramble, typewriter or rotating-word text.
- `references/techniques/type-and-text-motion-details/05-scroll-giant-type-counters.md` — full code for techniques 10–13 (scroll reveal; ghost word, wordmark, watermark and scattered words with `fitToWidth()`; SVG wordmark; count-up stats and counter preloader). Open with `muse.read` when building a scroll reveal, giant type, an SVG wordmark, counters or a loader.
