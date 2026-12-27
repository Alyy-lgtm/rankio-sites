# Split-text entrances — full code for techniques 3–4

Detail file for `type-and-text-motion.md`. Open with `muse.read` when building one of these techniques; the main document gives the what/when and premium parameters, this file gives the full copy-paste implementation.

Shared tokens and the `.sr-only` utility live at the top of the main document. The golden rule applies throughout: the rest state is visible; hide only through `animation-fill-mode: both` or a `.js` class.

## 3. Word-by-word blur-in headline

**What / when:** Headline words arrive one after another, each rising from below, overshooting slightly upward and coming into focus. It feels like an exhale. Best with large italic serif display type over video. Trigger on load for heroes and on scroll-into-view for section headings.

**Premium parameters**
- Per word: `blur(10px), opacity 0, y 50px` → at 50 %: `blur(5px), opacity .5, y -5px` → `blur(0), opacity 1, y 0`. 0.7 s per word, ease-out, stagger 100 ms.
- Words are `inline-block` with `margin-right: .28em` (non-breaking spaces get eaten by tight negative tracking).
- Container `display:flex; flex-wrap:wrap; justify-content:center; row-gap:.1em`. IntersectionObserver threshold 0.1, once.
- Pairs with italic serif display ~`clamp(56px,7vw,88px)`, `line-height:.8`, `letter-spacing:-.045em`.

**Implementation**
```html
<h1 class="blur-text">Words that arrive one breath at a time</h1>
```
```css
.blur-text{display:flex;flex-wrap:wrap;justify-content:center;row-gap:.1em;
  font:italic 400 clamp(56px,7vw,88px)/.8 'Instrument Serif',serif;letter-spacing:-.045em;color:#fff}
.bt-word{display:inline-block;margin-right:.28em;opacity:0;filter:blur(10px);transform:translateY(50px);will-change:transform,filter,opacity}
.bt-word:last-child{margin-right:0}
.blur-text.is-in .bt-word{animation:bt-in .7s ease-out both;animation-delay:calc(var(--i) * var(--stagger,100ms) + var(--base,0ms))}
@keyframes bt-in{
  0%  {filter:blur(10px);opacity:0;transform:translateY(50px)}
  50% {filter:blur(5px); opacity:.5;transform:translateY(-5px)}
  100%{filter:blur(0);   opacity:1;transform:translateY(0)}
}
@media (prefers-reduced-motion:reduce){.bt-word{opacity:1;filter:none;transform:none}.blur-text.is-in .bt-word{animation:none}}
```
```js
function blurText(el, { stagger = 100, base = 0, threshold = 0.1 } = {}) {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  words.forEach((w, i) => {
    const s = document.createElement('span');
    s.className = 'bt-word'; s.textContent = w; s.style.setProperty('--i', i);
    el.append(s);
    if (i < words.length - 1) el.append(' ');   // real spaces keep copy/paste and screen readers right
  });
  el.style.setProperty('--stagger', `${stagger}ms`);
  el.style.setProperty('--base', `${base}ms`);
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
  }, { threshold });
  io.observe(el);
}
document.querySelectorAll('.blur-text').forEach((el) => blurText(el));
```
The word spans are created by the script, so without JS the headline simply shows as plain text. For headlines with an `<em>` word, wrap the words by hand in `.bt-word` spans with `--i` inline and call only the observer part.

**Framer Motion variant**
```tsx
{words.map((w, i) => (
  <motion.span key={i} style={{ display: 'inline-block', marginRight: '0.28em' }}
    initial={{ filter: 'blur(10px)', opacity: 0, y: 50 }}
    animate={inView ? { filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'], opacity: [0, 0.5, 1], y: [50, -5, 0] } : undefined}
    transition={{ duration: 0.7, times: [0, 0.5, 1], ease: 'easeOut', delay: i * 0.1 }}>{w}</motion.span>
))}
```

---

## 4. Split-text headline entrances (masked line/word pull-up · soft word rise · per-character cascade)

**What / when:** Headlines that assemble line by line, word by word or letter by letter. The masked pull-up (type rising out of a slot) is the classic editorial move for giant display words and stacked uppercase statements; the per-character lateral cascade feels like a sentence being written across the screen. `splitText()` below is also the splitter used by technique 10.

**Premium parameters**
- Masked lines (hand-written): `translateY(110%) → 0` inside `overflow:hidden`, 0.7 s `cubic-bezier(.22,1,.36,1)`, delays `0.4 + i × 0.14 s`. Stacked display words at line-height .88–.92, e.g. right-aligned uppercase 600 at `clamp(2rem, 9vw, 9rem)`.
- Masked words: inner word `translateY(110%) → 0`, **1.2 s** `--ease-out-expo`, stagger **60 ms** (letter blocks) to **80 ms** (words); optional parent `scale(1.03 → 1)` over the same time.
- Soft rise (no mask): `y 20px + opacity`, stagger 80 ms, ~0.8 s.
- Character cascade: `translateX(-18px) + opacity 0` → rest, 500 ms per char, **30 ms** step, starts at 200 ms; subhead at 800 ms, CTAs 1200 ms.
- The mask needs breathing room: pad the clip box `.06em .15em .14em` with an equal negative margin, or descenders and italic overhangs get cut.
- Words stay unbreakable (`white-space:nowrap` on the word wrapper); italic serif words inside `<em>` keep their styling after splitting.

**Implementation (hand-written masked lines, CSS only)**
```html
<h1 class="mask-lines">
  <span class="ml"><span style="--i:0">Make</span></span>
  <span class="ml"><span style="--i:1">Things</span></span>
  <span class="ml"><span style="--i:2">Last</span></span>
</h1>
```
```css
.mask-lines{margin:0;font:600 clamp(2rem,9vw,9rem)/.88 Inter,sans-serif;text-transform:uppercase;text-align:right;letter-spacing:-.02em}
.ml{display:block;overflow:hidden;padding:.06em .15em .14em;margin:-.06em -.15em -.14em}
.ml>span{display:block;animation:ml-up .7s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(.4s + var(--i) * .14s)}
@keyframes ml-up{from{transform:translateY(110%)}}
@media (prefers-reduced-motion:reduce){.ml>span{animation:none}}
```

**Implementation (automatic splitter)**
```js
// modes: 'words' (masked pull-up) | 'chars' (lateral cascade) | 'plain' (bare word spans) | 'plain-chars'
function splitText(root, mode = 'words') {
  if (root.dataset.splitDone) return;
  root.dataset.splitDone = '1';
  // Word spans read fine in screen readers. Letter spans can be spelled out, so in char modes
  // the split copy is aria-hidden and one clean visually-hidden copy is added.
  const charMode = mode === 'chars' || mode === 'plain-chars';
  const plain = (root.innerText || root.textContent).replace(/\s+/g, ' ').trim();
  let i = 0;
  const span = (cls, text) => { const s = document.createElement('span'); s.className = cls; if (text != null) s.textContent = text; return s; };
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === Node.ELEMENT_NODE) return walk(n);       // keeps <em>, <strong>, <br>
    if (n.nodeType !== Node.TEXT_NODE) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.append(' '); return; }
      if (charMode) {
        const w = span(mode === 'chars' ? 'sc-w' : 'sp-w');
        w.setAttribute('aria-hidden', 'true');
        for (const ch of part) { const c = span(mode === 'chars' ? 'sc-c' : 'sp', ch); c.style.setProperty('--i', i++); w.append(c); }
        frag.append(w);
      } else if (mode === 'plain') {
        const w = span('sp', part); w.style.setProperty('--i', i++); frag.append(w);
      } else {
        const o = span('sw-o'), inner = span('sw-i', part);
        inner.style.setProperty('--i', i++); o.append(inner); frag.append(o);
      }
    });
    n.replaceWith(frag);
  });
  walk(root);
  if (charMode) root.prepend(span('sr-only', plain));
  return i;   // number of pieces
}
// Hero (on load): split, then add .is-in after the first paint.
document.querySelectorAll('[data-split-text]').forEach((el) => {
  splitText(el, el.dataset.splitText);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
});
// Below the fold: add .is-in from an IntersectionObserver instead (scroll.md, technique 1).
```
```css
/* masked word pull-up */
.sw-o{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .06em .14em;margin:0 -.06em -.14em}
.sw-i{display:inline-block;transform:translateY(110%);transition:transform var(--dur,1.2s) var(--ease-out-expo);
  transition-delay:calc(var(--start,0ms) + var(--i) * var(--step,60ms))}
.is-in .sw-i{transform:none}
/* soft word rise (no mask) */
.split-soft .sw-o{overflow:visible}
.split-soft .sw-i{transform:translateY(20px);opacity:0;transition-property:transform,opacity;--dur:.8s;--step:80ms}
.split-soft.is-in .sw-i{transform:none;opacity:1}
/* per-character lateral cascade */
.sc-w{display:inline-block;white-space:nowrap}
.sc-c{display:inline-block;opacity:0;transform:translateX(-18px);transition:opacity .5s ease-out,transform .5s ease-out;
  transition-delay:calc(var(--start,200ms) + var(--i) * 30ms)}
.is-in .sc-c{opacity:1;transform:none}
.sp-w{display:inline-block;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.sw-i,.sc-c{transition:none!important;transform:none!important;opacity:1!important}}
```
```html
<h1 data-split-text="words" style="font-size:clamp(4rem,20vw,18rem);line-height:.85;letter-spacing:-.07em">Wordmark</h1>
<h2 data-split-text="words" class="split-soft">I make <em>quiet, cinematic</em> work.</h2>
<h1 data-split-text="chars">Shaping tomorrow<br>with vision and action.</h1>
```

**Framer Motion variant:** `<span className="block overflow-hidden"><motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.4 + i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} /></span>`; for soft words use `initial={{y:20,opacity:0}}` with `useInView(ref,{once:true})` and `delay: i*0.08`.

---
