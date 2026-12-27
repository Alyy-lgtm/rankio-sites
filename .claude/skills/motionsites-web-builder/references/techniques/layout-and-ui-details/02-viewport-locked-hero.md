*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 2. Viewport-locked single-frame hero (height-based design units)

**What / when:** The first screen is one composed frame that matches the comp at any window size. Every measurement is a "design pixel" tied to the **viewport height**, so the headline, CTA and bottom logo strip always land in the same proportional spots and nothing is cut off on a 13" laptop. For poster-like heroes over a video plate, where the composition is the product.

**Premium parameters**
- `--u = 100dvh / <comp height>` (e.g. 1058), `--uw = 100vw / <comp width>` (e.g. 1487). Type uses `--h = clamp(--u, .65·--u + .35·--uw, 1.16·--u)`: it grows up to 16 % on ultra-wide screens and never drops below the height-locked size.
- Elements placed absolutely in `--u` (e.g. brand at 75u / 27u, headline top 230.5u, logos at ~995u of 1058). Offsets inside the copy block use `--h`, so text and spacing scale together.
- Portrait (`max-aspect-ratio: 11/10`): normal flow with `--u = min(100vw / 430, 1.34px)`; a tablet band (≥600 px portrait) can use `min(100vw/860, 100vh/760, 1.25px)`.
- Token-set alternative: tokens per width (≥1600 / ≥1920 / ≥2560: h1 64 / 76 / 88 px) **plus height queries** (`(min-width:901px) and (max-height:850px)` → h1 40, smaller gaps; `max-height:720px` → h1 34). On desktop `html, body {height:100%; overflow:hidden}`: one frame, no scroll; phones scroll normally. Height queries come **after** width queries so they win on wide-but-short screens.
- Fluid spacing in vh: `padding: clamp(16px, 2.4vh, 28px) clamp(14px, 3vw, 32px)`.

**Implementation**
```css
:root{--u:calc(100vh / 1058);--uw:calc(100vw / 1487);
  --h:clamp(var(--u), calc(var(--u) * .65 + var(--uw) * .35), calc(var(--u) * 1.16))}
@supports (height:100dvh){:root{--u:calc(100dvh / 1058)}}
html,body{height:100%;margin:0;overflow:hidden;background:#050505;color:#fafafa}
.stage{position:relative;height:100vh;height:100dvh;overflow:hidden}
.brand   {position:absolute;left:calc(75 * var(--u));top:calc(27 * var(--u));width:calc(31.5 * var(--u))}
.nav     {position:absolute;left:50%;top:calc(51 * var(--u));transform:translate(-50%,-50%);
          display:flex;gap:calc(24.5 * var(--u));font-size:calc(19 * var(--u));color:#b6b5b5}
.cta-nav {position:absolute;right:calc(75.4 * var(--u));top:calc(27 * var(--u));height:calc(49 * var(--u));
          padding:0 calc(32 * var(--u));font-size:calc(20.6 * var(--u))}
.headline{position:absolute;left:calc(75.5 * var(--u));top:calc(230.5 * var(--u));margin:0;white-space:nowrap;
          font-size:calc(71.6 * var(--h));line-height:calc(80.5 * var(--h));font-weight:400;letter-spacing:calc(.3 * var(--h))}
.headline span{display:block}
.sub     {position:absolute;left:calc(75.5 * var(--u));top:calc(230.5 * var(--u) + 189 * var(--h));margin:0;
          font-size:calc(20.7 * var(--h));line-height:calc(23.5 * var(--h));color:#a7a6a6}
.actions {position:absolute;left:calc(75 * var(--u));top:calc(230.5 * var(--u) + 264.5 * var(--h));display:flex;align-items:center;gap:calc(45 * var(--h))}
.logos   {position:absolute;left:50%;top:calc(995 * var(--u));transform:translateX(-50%);display:flex;gap:calc(120 * var(--u));color:#8b8a8a}
@media (max-aspect-ratio:11/10){
  :root{--u:min(100vw / 430, 1.34px);--h:var(--u)}
  html,body{height:auto;overflow:auto}
  .stage{height:auto;min-height:100dvh;display:flex;flex-direction:column;gap:calc(24 * var(--u));
         padding:calc(24 * var(--u)) calc(20 * var(--u)) max(calc(24 * var(--u)),env(safe-area-inset-bottom))}
  .brand,.nav,.cta-nav,.headline,.sub,.actions,.logos{position:static;transform:none}
  .headline{white-space:normal}
  .headline span{display:inline}
  .logos{display:grid;grid-template-columns:1fr 1fr}
}
@media (max-aspect-ratio:11/10) and (min-width:600px){   /* tablet band, portrait */
  :root{--u:min(100vw / 860, 100vh / 760, 1.25px)}
}
```
Height-query token sets (alternative or complement):
```css
:root{--h1:48px;--lede:15.5px;--hero-gap:85px;--stats-y:36px}
@media (min-width:1600px){:root{--h1:64px;--lede:18px}}
@media (min-width:1920px){:root{--h1:76px;--lede:20px}}
@media (min-width:2560px){:root{--h1:88px;--lede:22px}}
@media (min-width:901px) and (max-height:850px){:root{--h1:40px;--hero-gap:48px;--stats-y:24px}}
@media (min-width:901px) and (max-height:720px){:root{--h1:34px;--lede:14px;--hero-gap:32px;--stats-y:18px}}
@media (min-width:901px){html,body{height:100%;overflow:hidden}}
@media (max-height:560px){html,body{overflow:auto}}   /* safety valve */
```


