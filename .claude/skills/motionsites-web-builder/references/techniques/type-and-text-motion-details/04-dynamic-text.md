# Dynamic text — full code for techniques 7–9

Detail file for `type-and-text-motion.md`. Open with `muse.read` when building one of these techniques; the main document gives the what/when and premium parameters, this file gives the full copy-paste implementation.

Shared tokens and the `.sr-only` utility live at the top of the main document. The golden rule applies throughout: the rest state is visible; hide only through `animation-fill-mode: both` or a `.js` class.

## 7. Scramble / decode text (entrance + hover)

**What / when:** Characters resolve from random glyphs left to right, like a terminal decoding: on entrance for headline lines, on hover for nav links and buttons. Made for AI, tech and sci-fi brands, especially in a monospace.

**Premium parameters**
- Glyph set `A–Z a–z 0–9 !@#$%^&*()_+~|}{[]:;?><`.
- Entrance: tick **25 ms**, reveal cursor advances **0.5 chars/tick**; up to **3** random glyphs run ahead of it and nothing beyond (the text "grows"). Spaces stay spaces. Line delays e.g. 200 / 500 / 700 / 1000 ms for four corner lines.
- Hover: everything scrambles, then resolves at **4 ticks per char**; unhover snaps back instantly.
- Use a **monospace** face: constant glyph widths mean zero jitter.
- Pair with a body paragraph that simply fades up (y 25 → 0, 0.9 s, `--ease-out-cubic`, 0.2 s delay).

**Implementation**
```js
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';
const randGlyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

function scrambleIn(el, { delay = 0, speed = 0.5, lookahead = 3, tick = 25 } = {}) {
  const text = el.textContent;
  const sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = text;
  el.after(sr); el.setAttribute('aria-hidden', 'true');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.textContent = ' ';
  setTimeout(() => {
    let pos = 0;
    const id = setInterval(() => {
      pos += speed;
      const shown = Math.floor(pos);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (i >= shown + lookahead) break;
        out += text[i] === ' ' ? ' ' : i < shown ? text[i] : randGlyph();
      }
      el.textContent = out || ' ';
      if (shown >= text.length) { clearInterval(id); el.textContent = text; }
    }, tick);
  }, delay);
}
function scrambleOnHover(el, { framesPerChar = 4, tick = 25 } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const text = el.textContent; let id = 0;
  el.addEventListener('mouseenter', () => {
    let frame = 0; clearInterval(id);
    id = setInterval(() => {
      const revealed = Math.floor(frame / framesPerChar);
      el.textContent = [...text].map((c, i) => (c === ' ' ? ' ' : i < revealed ? c : randGlyph())).join('');
      if (revealed >= text.length) { clearInterval(id); el.textContent = text; }
      frame++;
    }, tick);
  });
  el.addEventListener('mouseleave', () => { clearInterval(id); el.textContent = text; });
}
document.querySelectorAll('[data-scramble]').forEach((el) => scrambleIn(el, { delay: +(el.dataset.delay || 0) }));
document.querySelectorAll('[data-scramble-hover]').forEach((el) => scrambleOnHover(el));
```
```html
<h1 class="mono"><span data-scramble data-delay="200">Line one</span><br><span data-scramble data-delay="500">Line two</span></h1>
<a href="#about"><span data-scramble-hover>About</span></a>
```
**Layout:** reserve each line's width (`display:inline-block; min-width: Nch` in a mono face) so the growing entrance never reflows neighbours.

---

## 8. Typewriter with zero-reflow caret, two-tone text and a depth-of-field lead-in

**What / when:** An "assistant is speaking" hero or a typed headline: a soft, out-of-focus intro line sits above a sharp line that types itself out with a blinking caret, optionally switching colour mid-sentence, followed by quick-reply pills or a CTA. For AI products, agencies with a persona, and contact pages.

**Premium parameters**
- **35–38 ms/char**, start delay **400–600 ms**. The caret disappears when typing ends.
- Caret: `2px × 1.1em`, `currentColor` or the accent, `blink 1s step-end infinite`; `margin-right:-2px` cancels its own width so it never pushes a word to the next line.
- **Zero reflow:** the untyped remainder is rendered `color: transparent`, so the block holds its final size and line breaks from frame one (no `min-height` hacks). `white-space: pre-wrap` supports `\n`.
- Two-tone: split at a character index (e.g. first ~60 % dark, the rest light), great over a split-tone background.
- **Depth-of-field lead-in:** the line above is the same size (`clamp(18px,4vw,26px)`, lh 1.33) with `filter: blur(4px)`, non-selectable: the eye racks focus onto the sharp line.
- Follow-ups: a CTA at typing end + ~200 ms; or quick-reply pills independently at 400 ms (`opacity + translateY(8px)`, 0.4 s). Pills: white, black text, `1px solid rgba(0,0,0,.1)`, 13–15 px, `padding:.3em 1.25em`; hover inverts over 200 ms; an outline pill copies an email to the clipboard.
- Large contact-headline variant: 48 → 76 px, `line-height 1.08`, tight tracking.

**Implementation**
```html
<div class="persona">
  <p class="voice" aria-hidden="true">Hi, I'm the studio's assistant,<br>here to point you the right way</p>
  <p class="tw" data-text="Good to see you. What are we making today?" data-split="17"></p>
  <div class="replies">
    <button class="reply">Start a project</button>
    <button class="reply">See open roles</button>
    <button class="reply reply--outline" data-copy="hello@example.com">Reach us: <u>hello@example.com</u></button>
  </div>
</div>
```
```css
.persona{max-width:36rem;color:#fff}
.voice,.tw{font-size:clamp(18px,4vw,26px);line-height:1.33;font-weight:400;margin:0 0 24px}
.voice{filter:blur(4px);user-select:none;pointer-events:none}
.tw{white-space:pre-wrap}
.tw__a{color:inherit}
.tw__b{color:var(--tw-b,rgb(255 255 255/.55))}     /* second tone */
.tw__rest{color:transparent}
.tw__caret{display:inline-block;width:2px;height:1.1em;margin-right:-2px;vertical-align:-.15em;
  background:var(--accent,currentColor);animation:tw-blink 1s step-end infinite}
.tw.is-done .tw__caret{display:none}
@keyframes tw-blink{0%,100%{opacity:1}50%{opacity:0}}
.replies{display:flex;flex-wrap:wrap;row-gap:4px;opacity:0;transform:translateY(8px);transition:opacity .4s ease,transform .4s ease}
.replies.is-in{opacity:1;transform:none}
.reply{display:inline-flex;align-items:center;gap:10px;white-space:nowrap;border-radius:999px;cursor:pointer;
  background:#fff;color:#000;border:1px solid rgba(0,0,0,.1);font-size:clamp(13px,1.2vw,15px);
  padding:.3em 1.25em;margin:0 .2em .4em;transition:background-color .2s,color .2s}
.reply:hover{background:#000;color:#fff}
.reply--outline{background:transparent;color:#fff;border-color:#fff}
.reply--outline:hover{background:#fff;color:#000}
@media (prefers-reduced-motion:reduce){.tw__caret{animation:none}}
```
```js
function typewriter(el, { speed = 36, startDelay = 500, onDone } = {}) {
  const text = el.dataset.text.replace(/\\n/g, '\n');
  const split = el.dataset.split ? +el.dataset.split : text.length;   // chars before split use tone A
  const sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = text;
  const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
  vis.innerHTML = '<span class="tw__a"></span><span class="tw__b"></span><span class="tw__caret"></span><span class="tw__rest"></span>';
  el.replaceChildren(sr, vis);
  const [a, b, , rest] = vis.children;
  const paint = (n) => {
    const k = Math.min(n, split);
    a.textContent = text.slice(0, k);
    b.textContent = text.slice(k, n);
    rest.textContent = text.slice(n);
  };
  const finish = () => { el.classList.add('is-done'); onDone && onDone(); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { paint(text.length); return finish(); }
  paint(0);
  setTimeout(() => {
    let n = 0;
    const id = setInterval(() => { paint(++n); if (n >= text.length) { clearInterval(id); finish(); } }, speed);
  }, startDelay);
}
typewriter(document.querySelector('.tw'));
setTimeout(() => document.querySelector('.replies').classList.add('is-in'), 400);
// or: typewriter(el, { onDone: () => setTimeout(() => cta.classList.add('is-in'), 200) });
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.dataset.state = 'copied'; } catch {}   // https or localhost only
}));
```

**React variant:** a `useTypewriter(text, speed = 36, startDelay = 500)` hook returning `{ count, done }` (a `setTimeout` that starts a `setInterval`, both cleared on unmount), rendered with the same three spans: `text.slice(0,count)`, caret, and `text.slice(count)` in transparent.

---

## 9. Rotating word slot (zero-reflow)

**What / when:** One word inside a sentence cycles through alternatives ("A ___ based in …"), set in an italic serif accent. Also used for the cycling word in a preloader. Adds personality without extra copy.

**Premium parameters:** interval **2 s** (sentence) / **900 ms** (preloader); enter `opacity 0, translateY(8px)` → rest in **0.4 s ease-out**, exit upward (preloader travels ±20 px). All words are stacked in one grid cell, so the slot is as wide as the longest word and the sentence never reflows.

**Implementation**
```html
<p class="role-line">A <span class="rotator" data-interval="2000" aria-hidden="true">
  <span class="is-active">designer</span><span>developer</span><span>founder</span><span>writer</span>
</span><span class="sr-only">designer, developer, founder and writer</span> based somewhere nice.</p>
```
```css
.rotator{display:inline-grid;vertical-align:bottom;font-family:'Instrument Serif',serif;font-style:italic}
.rotator>span{grid-area:1/1;justify-self:center;opacity:0;transform:translateY(8px);transition:opacity .4s ease-out,transform .4s ease-out}
.rotator>span.is-active{opacity:1;transform:none}
.rotator>span.is-leaving{opacity:0;transform:translateY(-8px)}
```
```js
document.querySelectorAll('.rotator').forEach((r) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...r.children];
  let i = Math.max(0, items.findIndex((s) => s.classList.contains('is-active')));
  setInterval(() => {
    const prev = items[i];
    prev.classList.replace('is-active', 'is-leaving');
    setTimeout(() => prev.classList.remove('is-leaving'), 400);
    i = (i + 1) % items.length;
    items[i].classList.add('is-active');
  }, +r.dataset.interval || 2000);
});
```
Single-element variant (used by the preloader in technique 13): `swapWord()` animates the old text out with WAAPI and the new one in.

---
