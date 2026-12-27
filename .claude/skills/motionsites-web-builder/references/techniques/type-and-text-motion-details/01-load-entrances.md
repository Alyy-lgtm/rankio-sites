# Load entrances — full code for techniques 1–2

Detail file for `type-and-text-motion.md`. Open with `muse.read` when building one of these techniques; the main document gives the what/when and premium parameters, this file gives the full copy-paste implementation.

Shared tokens and the `.sr-only` utility live at the top of the main document. The golden rule applies throughout: the rest state is visible; hide only through `animation-fill-mode: both` or a `.js` class.

## 1. Staggered blur-rise load choreography (+ settle-zoom media)

**What / when:** The hero's first second. Each element rises a few px out of a blur into focus in a deliberate reading order (nav → eyebrow → headline lines → body → CTAs → proof strip) while the background media settles from a slight zoom. The blur is what separates premium from a plain fade-up. The default entrance for any hero.

**Premium parameters**
- Blur-rise: `opacity 0, translateY(20–28px), blur(6–12px)` (optionally `scale(.98)`) → rest, **0.85–1.1 s**, `--ease-out-expo` or `cubic-bezier(.22,1,.36,1)`. Heavier variant: `blur(20px), y 40px`, 1 s ease-out.
- The nav comes **down** from `-10…-20px` (0.5–0.8 s); content comes **up**; secondary items may slide in sideways.
- Plain rise (no blur) for paragraphs: `y 20–24px`, 0.8–1 s. `filter: blur()` on huge text is costly, so keep blur for headline lines and a few chips.
- Media settle: `scale(1.12 → 1)` 1.8 s expo (images); `scale(1.05 → 1)` + fade 1.8 s (video).
- Proven timelines (start delays):
  - Cinematic glass hero: badge .4 → headline words (stagger .1) → sub .8 → CTAs 1.1 → stat cards 1.3 → partner strip 1.4.
  - Minimal centred: headline 0 → sub .2 → CTA .4 (0.8 s, y 24).
  - Bold left-aligned: tagline 0 → heading .2 → sub .4 → CTA row .6 → stats .8 (y 30).
  - Editorial light page: nav down (0.8 s) · video settle 1.8 s · badge/eyebrow .2–.6 → heading .4–.8 → paragraph .7 → buttons .9–1.0.
  - Tight technical: brand/nav/CTA 0 → headline .06 → sub .14 → CTAs .22 → logo strip .34 (fade only, 1.1 s); y 14.
  - Nav-first: logo 0 · links .10/.15/.20/.25/.30 · nav actions .35/.40 · title .4 · description .5 · primary .6 · secondary .7.
  - Two-line headline: line 1 .25, line 2 .42, bottom-left copy .70, bottom-right copy .85.
  - Split hero: header fade-down −20 px · left copy rise 40 px 1 s · right visual `scale(.85 → 1)` 1.2 s at .3 · logo strip .6.
- Rules of thumb: 80–200 ms between siblings, everything lands by ~1.5 s, the headline gets the longest duration, logos and fine print only fade.

**Implementation**
```css
@keyframes blurRise{from{opacity:0;transform:translateY(var(--rise,28px));filter:blur(var(--blur,12px))}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes fadeRise{from{opacity:0;transform:translateY(var(--rise,20px))}to{opacity:1;transform:none}}
@keyframes fadeDown{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}
@keyframes settleZoom{from{transform:scale(var(--zoom-from,1.12))}to{transform:scale(1)}}
.in-blur{animation:blurRise var(--dur,1.1s) var(--ease-out-expo) var(--d,0ms) both}
.in-fade{animation:fadeRise var(--dur,1s) var(--ease-out-expo) var(--d,0ms) both}
.in-down{animation:fadeDown .8s var(--ease-out-expo) var(--d,0ms) both}
.in-zoom{animation:settleZoom 1.8s var(--ease-out-expo) both}
@media (prefers-reduced-motion:reduce){.in-blur,.in-fade,.in-down,.in-zoom{animation:none}}
```
```html
<header class="in-down">…</header>
<div class="hero__bg in-zoom" style="background-image:url(hero.jpg)"></div>
<h1>
  <span class="in-blur" style="display:block;--d:250ms">First line</span>
  <span class="in-blur" style="display:block;--d:420ms">second line</span>
</h1>
<p class="in-fade" style="--d:700ms">Supporting copy…</p>
<a class="btn in-fade" style="--d:850ms" href="#">Primary action</a>
```
`both` keeps elements hidden only during their delay; if animations never run, everything stays visible. Gate the sequence on fonts to avoid a re-layout mid-animation:
```css
.in-blur,.in-fade{animation-play-state:paused}
.fonts-ready .in-blur,.fonts-ready .in-fade{animation-play-state:running}
```
```js
document.fonts.ready.then(() => document.documentElement.classList.add('fonts-ready'));
setTimeout(() => document.documentElement.classList.add('fonts-ready'), 1500);   // never wait forever
```

**Framer Motion variant**
```tsx
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28, filter: 'blur(12px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] },
});
<motion.h1 {...rise(0.25)}>…</motion.h1>
// lists: variants with custom index -> delay: i * 0.12
```
**GSAP variant:** `gsap.timeline({defaults:{ease:'power3.out'}}).from('.name',{opacity:0,y:50,duration:1.2,delay:.1}).from('.blur-in',{opacity:0,y:20,filter:'blur(10px)',duration:1,stagger:.1},.3)`.

---

## 2. Fail-safe entrance system with a motion vocabulary

**What / when:** A production-grade version of technique 1. Each element picks a *verb* (scale, soft-rise, mask, pop, button, side-slide, stat) and a delay. The page can never be stuck blank, and once an animation ends its `transform` is released so hover effects work. Use it on single-file pages that want rich choreography with zero framework.

**Premium parameters**
- Resting state visible (`opacity:1`); hiding comes only from `animation-fill-mode: both`.
- Duration 1.05 s, `cubic-bezier(.16,1,.3,1)`, delay from `--d` (default .08 s). The lede gets 1.25 s.
- Vocabulary: `in-scale` `opacity 0, scale(.84)` (logo, alternating nav items) · `in-soft` `translateY(14px)` · `in-mask` `translateY(40%)` inside an overflow-hidden line · `in-pop` `scale(.9) → 1.03 @70 % → 1` (badges) · `in-btn` `translateY(18px) scale(.94)` · `in-side` `translateX(22px)` (secondary CTAs) · `in-stat` `translateY(20px)` · `in-star` `scale(.2) rotate(-50deg) → scale(1.2) rotate(8deg) @65 % → rest`, 0.9 s (sparkle icon) · `in-em` `opacity .35, blur(4px)` → sharp, 1.2 s @ .72 s (italic accent words).
- Example timeline: logo .08; nav items .16/.28/.40/.52 (alternating scale/soft); header CTA .34; badge .22; H1 line 1 .42, line 2 .62; lede .82; primary CTA .96; ghost CTA 1.10; stats 1.12/1.28/1.44.
- After `animationend` the element gets `.is-in` (`animation:none` + final values); otherwise the held `transform` from fill-mode overrides `:hover{transform}`.
- JS fallback: after two rAFs, if no animation is running or finished, force `.is-in` on everything.

**Implementation**
```css
.appear{animation-duration:1.05s;animation-fill-mode:both;animation-timing-function:cubic-bezier(.16,1,.3,1);animation-delay:var(--d,.08s)}
.appear--scale{animation-name:in-scale}
.appear--soft {animation-name:in-soft}
.appear--mask {animation-name:in-mask}
.appear--pop  {animation-name:in-pop}
.appear--btn  {animation-name:in-btn}
.appear--side {animation-name:in-side}
.appear--stat {animation-name:in-stat}
.appear.is-in{animation:none;opacity:1;transform:none;clip-path:none;filter:none}
@keyframes in-scale{from{opacity:0;transform:scale(.84)}}
@keyframes in-soft {from{opacity:0;transform:translateY(14px)}}
@keyframes in-mask {from{opacity:0;transform:translateY(40%)}}
@keyframes in-pop  {0%{opacity:0;transform:scale(.9)}70%{opacity:1;transform:scale(1.03)}100%{opacity:1;transform:scale(1)}}
@keyframes in-btn  {from{opacity:0;transform:translateY(18px) scale(.94)}}
@keyframes in-side {from{opacity:0;transform:translateX(22px)}}
@keyframes in-stat {from{opacity:0;transform:translateY(20px)}}
@keyframes in-star {0%{transform:scale(.2) rotate(-50deg)}65%{transform:scale(1.2) rotate(8deg)}100%{transform:none}}
@keyframes in-em   {from{opacity:.35;filter:blur(4px)}}
.headline-line{display:block;overflow:hidden;padding:.06em .15em .14em}  /* room for descenders/italics */
.badge-star{animation:in-star .9s cubic-bezier(.16,1,.3,1) .28s both}
h1 em{animation:in-em 1.2s cubic-bezier(.16,1,.3,1) .72s both}
@media (prefers-reduced-motion:reduce){
  .appear,.badge-star,h1 em{animation:none!important;opacity:1;transform:none;clip-path:none;filter:none}
}
```
```html
<a class="logo appear appear--scale" style="--d:.08s">…</a>
<span class="badge appear appear--pop" style="--d:.22s"><svg class="badge-star">…</svg>Label</span>
<h1>
  <span class="headline-line appear appear--mask" style="--d:.42s">First line with <em>accent</em></span>
  <span class="headline-line appear appear--mask" style="--d:.62s">second line.</span>
</h1>
<p class="lede appear appear--soft" style="--d:.82s;animation-duration:1.25s">…</p>
<a class="btn appear appear--btn" style="--d:.96s">Primary</a>
<a class="btn appear appear--side" style="--d:1.10s">Secondary</a>
```
```js
const appearEls = document.querySelectorAll('.appear');
appearEls.forEach((el) => el.addEventListener('animationend', (e) => {
  if (e.target === el) el.classList.add('is-in');     // ignore bubbling from children (e.g. <em>)
}));
requestAnimationFrame(() => requestAnimationFrame(() => {
  const running = [...appearEls].some((el) =>
    (el.getAnimations ? el.getAnimations() : []).some((a) => a.playState === 'running' || a.playState === 'finished'));
  if (!running) appearEls.forEach((el) => el.classList.add('is-in'));
}));
```

---
