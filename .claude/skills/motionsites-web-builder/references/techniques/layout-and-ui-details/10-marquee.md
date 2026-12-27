*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 10. Seamless infinite marquee (logos, image strip, giant text) with edge-fade mask

**What / when:** Endless horizontal strips: a partner-logo ticker under a hero, a strip of tall rounded previews between sections, or a giant uppercase phrase ("… • … •") above a footer CTA. Edge-fade masks make items materialise rather than get cut; logo cards can bloom a gradient on hover.

**Premium parameters**
- Always linear; keep **pixels per second** constant (~40–60 px/s for logos) by computing the duration from the group width, so mobile and desktop feel the same.
- Logos `137 × 40px` contain, gap **64 px**, at 40–50 % opacity (or white pill cards); image strip height **500 px** desktop / **280 px** mobile, radius 16 px; giant text phrase + ` • ` repeated, ~40 s per loop, `clamp(3rem,10vw,9rem)`, `-.04em`.
- The track holds the group twice and animates `translateX(0 → -50%)`. Each group carries its trailing gap as `padding-right`, so the two halves are identical and the loop has no seam (a plain flex `gap` between groups makes −50 % off by half a gap).
- Edge fade `mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)`. Pause on hover.
- Hover-bloom logo card: 160 × 96 px white pill, `1px solid rgb(226 232 240/.6)`; on hover a gradient layer goes `scale(1.5) opacity 0 → scale(1) opacity 1` (.5 s) and the logo flips to white (`brightness(0) invert(1)`).

**Implementation**
```html
<div class="marquee" data-speed="50"><!-- px per second -->
  <div class="marquee__track">
    <div class="marquee__group">
      <img src="logo-1.svg" alt="Partner one"><img src="logo-2.svg" alt="Partner two"><img src="logo-3.svg" alt="Partner three">
      <!-- or: <span class="logo-card" style="--g:linear-gradient(135deg,#60a5fa,#2563eb)"><img src="logo-4.svg" alt="Partner four"></span> -->
    </div>
  </div>
</div>
```
```css
.marquee{overflow:hidden;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.marquee__track{display:flex;width:max-content;animation:marquee var(--dur,20s) linear infinite}
.marquee__group{display:flex;align-items:center;flex:none;gap:var(--gap,64px);padding-right:var(--gap,64px)}
.marquee__group>img{width:137px;height:40px;object-fit:contain;opacity:.5}
.marquee:hover .marquee__track{animation-play-state:paused}
@keyframes marquee{to{transform:translateX(-50%)}}
/* image strip */
.marquee--images{--gap:24px}
.marquee--images .marquee__group>img{height:500px;width:auto;border-radius:16px;object-fit:cover;opacity:1;box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1)}
@media (max-width:768px){.marquee--images .marquee__group>img{height:280px}}
/* giant text */
.marquee--text{--gap:0px}
.marquee--text .marquee__group{white-space:nowrap;font:500 clamp(3rem,10vw,9rem)/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:-.04em}
/* hover-bloom logo card */
.logo-card{position:relative;overflow:hidden;flex:none;width:160px;height:96px;border-radius:999px;display:grid;place-items:center;
  background:#fff;border:1px solid rgb(226 232 240/.6);box-shadow:0 1px 2px rgb(0 0 0/.05);transition:border-color .3s}
.logo-card::before{content:"";position:absolute;inset:0;background:var(--g);opacity:0;transform:scale(1.5);transition:opacity .5s ease,transform .5s ease}
.logo-card img{position:relative;height:32px;width:auto;transition:filter .3s}
.logo-card:hover{border-color:rgb(203 213 225)}
.logo-card:hover::before{opacity:1;transform:scale(1)}
.logo-card:hover img{filter:brightness(0) invert(1)}
@media (prefers-reduced-motion:reduce){.marquee{overflow-x:auto}.marquee__track{animation:none}}
```
```js
document.querySelectorAll('.marquee').forEach((m) => {
  const track = m.querySelector('.marquee__track');
  const group = track.querySelector('.marquee__group');
  const originals = [...group.children];
  const build = () => {
    track.querySelectorAll('.marquee__group[aria-hidden]').forEach((g) => g.remove());
    let guard = 0;
    while (group.scrollWidth < m.clientWidth && guard++ < 10) originals.forEach((n) => {   // fill at least one screen
      const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); group.append(c);
    });
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
    track.style.setProperty('--dur', `${(group.scrollWidth / +(m.dataset.speed || 50)).toFixed(2)}s`);
  };
  const imgs = [...group.querySelectorAll('img')];
  Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))).then(build);
});
```
**GSAP variant:** `gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })`.


