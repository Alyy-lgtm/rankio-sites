*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 4. Expanding glass capsule menu

**What / when:** The nav is part of the show: a 48 px glass square with a hamburger springs open sideways into a ~290 px capsule revealing 2–4 links, while the logo sits in its own glass pill beside it and a solid CTA pill sits right. For minimal heroes where a full link row would be noise.

**Premium parameters**
- Capsule 48 px tall, radius 14 px, `rgba(255,255,255,.15)` + `blur(12px)`; width `48 → 290px` with a spring (stiffness 350, damping 28 ≈ `cubic-bezier(.34,1.25,.64,1)` over ~0.55 s).
- The toggle shrinks `48 → 36px`, radius `14 → 11px`, and gains `rgba(255,255,255,.1)`; links fade and slide `x 15 → 0` after ~120 ms.
- Compact 3-bar icon: `18×12` box, 1.5 px bars, open offsets `±5.25px` + `±45deg`, slight overshoot.
- Mobile: everything 36 px / radius 10 px; the logo pill collapses to width 0 while the capsule takes 100 %, or switch to the bottom sheet in technique 5.

**Implementation**
```html
<nav class="capnav" aria-label="Primary">
  <a class="cap cap--logo" href="#">Brand</a>
  <div class="cap cap--menu" data-open="false">
    <button class="cap__toggle" aria-expanded="false" aria-controls="cap-links" aria-label="Menu">
      <span class="cap__bars" aria-hidden="true"><i></i><i></i><i></i></span>
    </button>
    <div class="cap__links" id="cap-links"><a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a></div>
  </div>
  <a class="cap-cta" href="#">Get started</a>
</nav>
```
```css
.capnav{position:fixed;top:16px;left:16px;right:16px;z-index:50;display:flex;align-items:center;gap:8px}
.cap{height:48px;border-radius:14px;display:flex;align-items:center;color:#fff;
  background:rgba(255,255,255,.15);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.cap--logo{padding:0 20px;font-size:16px;font-weight:500;letter-spacing:-.02em;text-decoration:none;transition:transform .2s,background .2s}
.cap--logo:hover{transform:scale(1.02);background:rgba(255,255,255,.22)}
.cap--menu{width:48px;overflow:hidden;transition:width .55s cubic-bezier(.34,1.25,.64,1)}
.cap--menu[data-open="true"]{width:290px}
.cap__toggle{flex:none;width:48px;height:48px;border:0;border-radius:14px;background:transparent;color:inherit;display:grid;place-items:center;
  cursor:pointer;transition:width .3s,height .3s,border-radius .3s,background .3s,margin .3s}
.cap--menu[data-open="true"] .cap__toggle{width:36px;height:36px;border-radius:11px;margin-left:6px;background:rgba(255,255,255,.1)}
.cap__links{display:flex;gap:20px;padding:0 20px;white-space:nowrap;opacity:0;transform:translateX(15px);visibility:hidden;
  transition:opacity .3s,transform .3s,visibility 0s .3s}
.cap--menu[data-open="true"] .cap__links{opacity:1;transform:none;visibility:visible;transition-delay:.12s,.12s,0s}
.cap__links a{color:rgba(255,255,255,.85);text-decoration:none;font-size:16px}
.cap__links a:hover{color:#fff}
.cap-cta{margin-left:auto;height:48px;display:inline-flex;align-items:center;padding:0 24px;border-radius:999px;background:#fff;color:#000;
  text-decoration:none;transition:transform .2s,background .2s}
.cap-cta:hover{transform:scale(1.03);background:#e2e2e6}
.cap__bars{position:relative;width:18px;height:12px}
.cap__bars i{position:absolute;left:0;width:100%;height:1.5px;border-radius:2px;background:currentColor;transition:transform .35s cubic-bezier(.34,1.4,.64,1),opacity .2s}
.cap__bars i:nth-child(1){top:0}.cap__bars i:nth-child(2){top:5.25px}.cap__bars i:nth-child(3){bottom:0}
[aria-expanded="true"] .cap__bars i:nth-child(1){transform:translateY(5.25px) rotate(45deg)}
[aria-expanded="true"] .cap__bars i:nth-child(2){opacity:0;transform:scaleX(0)}
[aria-expanded="true"] .cap__bars i:nth-child(3){transform:translateY(-5.25px) rotate(-45deg)}
@media (max-width:640px){.cap,.cap__toggle,.cap-cta{height:36px}.cap,.cap__toggle{border-radius:10px}.cap__toggle{width:36px}
  .cap--menu{width:36px}.capnav:has(.cap--menu[data-open="true"]) .cap--logo{display:none}.cap--menu[data-open="true"]{width:100%}}
@media (prefers-reduced-motion:reduce){.cap--menu,.cap__links,.cap__bars i{transition-duration:.01s}}
```
```js
(() => {
  const menu = document.querySelector('.cap--menu');
  const btn = menu.querySelector('.cap__toggle');
  const links = menu.querySelector('.cap__links');
  const set = (open) => { btn.setAttribute('aria-expanded', String(open)); menu.dataset.open = String(open); links.inert = !open; };
  set(false);
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.dataset.open === 'true') { set(false); btn.focus(); } });
})();
```


