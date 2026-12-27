*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 3. Floating pill navigation

**What / when:** Navigation as a floating object rather than a bar. Variants: (a) **balanced three-part header**: logo disc left, links in a centred glass pill with the CTA *inside* it, an invisible spacer right so the pill is truly centred; (b) **frosted white pill** whose dark CTA hugs the right edge; (c) **solid white pill** with a three-dot active indicator; (d) **bottom dock** floating near the bottom of a framed hero; (e) **editorial text nav** with comma-separated links.

**Premium parameters**
- Header grid `1fr auto 1fr` keeps the centre column centred whatever the sides hold. Fixed `top:16px`, side padding 16 → 64 px.
- Glass pill `padding 6px`; links `8px 12px`, 14 px, 500, `rgba(255,255,255,.9)`; CTA inside the pill is white with black text plus an arrow-up-right.
- Frosted pill: `rgb(255 255 255/.7)`, `blur(12px)`, `1px solid rgb(255 255 255/.6)`, asymmetric padding `4px 4px 4px 24px` so the CTA sits flush. Active link semibold dark, others medium muted.
- White pill: height `clamp(44px, 5.2vw, 48px)`, `max-width 430px`, `0 4px 14px rgba(0,0,0,.16)`. Links at opacity .5, hover .75, active 1; active marker = three 3 px dots 5 px apart, 5 px from the bottom. Companion dark pill (`#28282a`, text `#c8c8c8`) for "Sign in". A circular white logo disc holds the mark at 72 %.
- Bottom dock: `bottom:40px`, centred, `rgb(255 255 255/.9)` + `blur(40px)`, `padding 6px`, `0 12px 40px rgba(0,0,0,.08)`; 36 px logo disc, 12 px semibold slate links, a white bordered CTA with a chevron; it enters after the hero copy.
- Editorial nav: 23 px text links separated by commas at 40 % opacity, hover .6, an underlined "Get in touch" (`text-underline-offset:2px`); logo 21 → 26 px tight-tracked with ® and a decorative ✳︎.
- Centre with the individual `translate` property so entrance keyframes on `transform` don't break it.

**Implementation**

```html
<!-- (a) balanced three-part header -->
<header class="topbar">
  <a class="logo-disc liquid-glass" href="#" aria-label="Home">a</a>
  <nav class="nav-pill liquid-glass" aria-label="Primary">
    <a href="#" aria-current="page">Home</a><a href="#">Work</a><a href="#">Studio</a><a href="#">Journal</a>
    <a class="nav-cta" href="#start">Start a project <span aria-hidden="true">↗</span></a>
  </nav>
  <span class="topbar-spacer" aria-hidden="true"></span>
</header>
```
```css
.topbar{position:fixed;top:16px;left:0;right:0;z-index:50;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 clamp(16px,4vw,64px)}
.logo-disc{justify-self:start;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:#fff;text-decoration:none;
  font:italic 400 24px/1 'Instrument Serif',serif}
.nav-pill{display:flex;align-items:center;gap:2px;padding:6px;border-radius:999px}
.nav-pill a{padding:8px 12px;border-radius:999px;font:500 14px/1 system-ui,sans-serif;color:rgb(255 255 255/.9);text-decoration:none}
.nav-pill .nav-cta{margin-left:4px;padding:8px 14px;background:#fff;color:#000;white-space:nowrap}
.topbar-spacer{justify-self:end;width:48px;height:48px}
@media (max-width:767px){.nav-pill{display:none}}
```
```html
<!-- (b) frosted white pill, dark CTA flush right -->
<nav class="nav-frosted" aria-label="Primary">
  <a href="#" aria-current="page">Home</a><a href="#">Work</a><a href="#">Studio</a>
  <a class="nav-cta-dark" href="#start">Start a project</a>
</nav>
```
```css
/* (b) frosted white pill */
.nav-frosted{display:flex;align-items:center;gap:2px;padding:4px 4px 4px 24px;border-radius:999px;
  background:rgb(255 255 255/.7);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  border:1px solid rgb(255 255 255/.6)}
.nav-frosted a{padding:8px 12px;border-radius:999px;font:500 14px/1 system-ui,sans-serif;color:rgb(0 0 0/.55);text-decoration:none}
.nav-frosted a[aria-current=page]{font-weight:600;color:#111}
.nav-frosted .nav-cta-dark{margin-left:4px;padding:8px 16px;background:#111;color:#fff;white-space:nowrap}

/* (c) three-dot active indicator on a white pill */
.nav-white{display:flex;align-items:center;justify-content:space-around;height:clamp(44px,5.2vw,48px);max-width:430px;flex:1;padding:4px 8px;
  border-radius:999px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.16)}
.nav-white a{position:relative;padding:10px 12px;color:#2e2e2e;opacity:.5;text-decoration:none;font:500 clamp(13px,1.4vw,15px)/1 Inter,sans-serif;letter-spacing:-.01em;transition:opacity .2s}
.nav-white a:hover{opacity:.75}
.nav-white a[aria-current=page]{opacity:1}
.nav-white a[aria-current=page]::after{content:"";position:absolute;left:50%;bottom:5px;width:3px;height:3px;border-radius:50%;
  background:currentColor;translate:-50% 0;box-shadow:-5px 0 0 currentColor,5px 0 0 currentColor}
/* (c) companion dark pill ("Sign in") and circular white logo disc */
.nav-dark{display:inline-flex;align-items:center;height:clamp(44px,5.2vw,48px);padding:4px 20px;border-radius:999px;
  background:#28282a;color:#c8c8c8;text-decoration:none;font:500 14px/1 system-ui,sans-serif}
.logo-disc--white{width:48px;height:48px;border-radius:50%;background:#fff;display:grid;place-items:center}
.logo-disc--white img,.logo-disc--white svg{width:72%;height:72%}

/* (d) bottom dock */
.dock{position:absolute;left:50%;bottom:40px;translate:-50% 0;z-index:30;display:flex;align-items:center;gap:4px;padding:6px;border-radius:999px;
  background:rgb(255 255 255/.9);-webkit-backdrop-filter:blur(40px);backdrop-filter:blur(40px);
  border:1px solid rgb(226 232 240/.4);box-shadow:0 12px 40px rgba(0,0,0,.08);animation:dock-in .7s cubic-bezier(.22,1,.36,1) .5s both}
@keyframes dock-in{from{opacity:0;transform:translateY(16px)}}
.dock a{padding:8px 14px;font:600 12px/1 Inter,sans-serif;color:#64748b;text-decoration:none}
.dock a:hover{color:#0a1b33}
.dock .dock-cta{background:#fff;color:#0a1b33;border:1px solid rgb(226 232 240/.6);border-radius:999px;box-shadow:0 1px 2px rgb(0 0 0/.05)}
.dock-logo{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center}
@media (prefers-reduced-motion:reduce){.dock{animation:none}}
```
```html
<!-- (e) editorial text nav -->
<nav class="nav-text" aria-label="Primary">
  <a class="logo" href="#">Studio®</a><span class="sep">, </span><a href="#">Work</a><span class="sep">, </span><a href="#">Journal</a><span class="sep"> ✳︎ </span><a class="cta-underline" href="#">Get in touch</a>
</nav>
```
```css
/* (e) editorial text nav */
.nav-text{display:flex;align-items:baseline;font-size:23px;color:#000}
.nav-text .logo{font-size:clamp(21px,2vw,26px);letter-spacing:-.02em}
.nav-text a{color:inherit;text-decoration:none;transition:opacity .2s}
.nav-text a:hover{opacity:.6}
.nav-text .sep{opacity:.4;white-space:pre}
.cta-underline{font-size:23px;color:inherit;text-decoration:underline;text-underline-offset:2px}
```
