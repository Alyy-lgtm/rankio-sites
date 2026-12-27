*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 1. Hero composition patterns

**What / when:** Proven ways to arrange the first viewport over a full-bleed visual. Pick by how much of the visual must stay unobstructed. Centred-and-middle is the least premium default; several strong heroes avoid it on purpose.

**Patterns and their values**
- **A. Bottom-anchored centre stack + stat footer.** Page grid `auto 1fr auto` (header / hero / stats). The hero uses `align-items:flex-end` with a large bottom gap (85 px → 36 px on phones), so the copy sits low and the top two-thirds of the video stay clean. Stats footer `space-between`, 72 px side padding, a column on phones.
- **B. Bottom-left editorial.** Copy block `absolute; bottom:0; left:0`, `max-width 42rem`, padding 24/48 px, bottom 40 → 64 px. H1 36 → 60 px, medium, tight. Sub at 60 % white, 14 px, `max-width 28rem`. Buttons: white solid + glass ghost.
- **C. Split top/bottom (`justify-between`).** Badge and headline top-left; paragraph and CTA bottom-left; content height `calc(100vh − nav)`. Reads as a magazine cover.
- **D. Swiss corner layout.** All uppercase, weight 600, wide tracking. Stats right-aligned in the vertical middle (`flex:1; align-items:center; justify-content:flex-end`). Bottom row 1: a small three-line tagline left, the accent CTA right. Bottom row 2: a fixed-width description (120 → 280 px, right-aligned on desktop) left, a giant three-word stacked heading right (`clamp(2rem, 9vw, 9rem)`, lh .88). One accent only: the logo dot, the "+" in stats (at .5 em) and the CTA.
- **E. Four-corner HUD.** Nav top, centred headline in the top third, product blurb + CTAs bottom-left, a "▶ Watch the film · 1:35" link bottom-right (24 px glass play disc). Text colour flips per breakpoint to match what the video shows behind it.
- **F. Framed hero card.** On a `#f9fafb` page the hero is a contained card: `max-width 1400px`, `height 600px`, radius 48 px, `1px solid rgb(226 232 240/.5)`, `0 40px 100px -20px rgba(0,0,0,.03)`, video at `scale(1.05)`, copy top-left, and a bottom-centred floating dock nav (technique 3d). A logo marquee (technique 10) follows 40 px below.
- **G. Split glass panel.** Over one video: the left 52 % holds a strong-glass slab inset 16–24 px with radius 24 px (nav, logo, headline, CTA, feature pills, a quote); the right 48 % (desktop only) is a bento of small glass cards.
- **H. Ghost-type stage.** A giant word behind a cut-out subject (type-and-text-motion.md, technique 11): label top-left, copy and round arrows bottom-left, a big condensed CTA word bottom-right.

Patterns B, C and E need no extra CSS beyond the values above; H is the ghost-type stage in type-and-text-motion.md, technique 11.

**Implementation (A, D, F, G)**
```css
/* A. Bottom-anchored */
.page{position:relative;z-index:1;display:grid;grid-template-rows:auto 1fr auto;min-height:100vh;min-height:100dvh}
.hero{display:flex;align-items:flex-end;justify-content:center;padding:8px 24px var(--hero-gap,85px);text-align:center}
.hero-copy{display:flex;flex-direction:column;align-items:center;max-width:860px;width:100%}
.stats-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;color:#d8d8d8;font-size:13.5px;letter-spacing:-.015em;
  padding:0 72px max(36px,env(safe-area-inset-bottom))}
@media (max-width:900px){.hero{padding:20px 20px 64px}.stats-foot{flex-direction:column;gap:16px;padding:0 20px max(28px,env(safe-area-inset-bottom))}}

/* D. Swiss corner layout */
.swiss{min-height:100dvh;display:flex;flex-direction:column;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:#000}
.swiss-stats{flex:1;display:flex;align-items:center;justify-content:flex-end;gap:clamp(20px,4vw,40px);padding:32px clamp(20px,4vw,48px);text-align:right}
.swiss-stats .num{font-size:clamp(1.5rem,5vw,3.5rem);letter-spacing:-.02em;line-height:1}
.swiss-stats .num .plus{font-size:.5em;vertical-align:top;color:var(--accent,#5E0ED7)}
.swiss-stats .lbl{font-size:clamp(10px,1.1vw,14px);line-height:1.2;white-space:pre-line}
.swiss-bottom{display:flex;flex-direction:column;gap:clamp(24px,4vw,48px);padding:0 clamp(20px,4vw,48px) clamp(32px,4vw,48px)}
.swiss-row{display:flex;justify-content:space-between;gap:16px}
.swiss-row--a{align-items:center}.swiss-row--b{align-items:flex-end}
.swiss .tag{max-width:clamp(130px,20vw,320px);font-size:clamp(10px,1.1vw,14px);line-height:1.35;margin:0}
.swiss .desc{flex:none;width:clamp(120px,22vw,280px);font-size:clamp(9px,1.1vw,14px);line-height:1.35;margin:0}
.swiss .cta{color:var(--accent,#5E0ED7);font-size:clamp(16px,2vw,24px);white-space:nowrap;text-decoration:none}
@media (min-width:768px){.swiss .desc{text-align:right}}

/* F. Framed hero card */
.frame{position:relative;display:flex;flex-direction:column;max-width:1400px;height:600px;margin:24px auto;overflow:hidden;
  border-radius:48px;background:#fff;border:1px solid rgb(226 232 240/.5);box-shadow:0 40px 100px -20px rgba(0,0,0,.03)}
.frame>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.05);pointer-events:none}
.frame-copy{position:relative;z-index:20;max-width:560px;padding:clamp(48px,5vw,64px) clamp(32px,5vw,64px) 0}
.frame-copy h1{margin:0;font:500 clamp(42px,4vw,56px)/1.05 Outfit,Inter,sans-serif;letter-spacing:-.03em;color:#0a1b33}
.frame-copy p{font-size:15px;line-height:1.6;color:#64748b}

/* G. Split glass panel */
.split-glass{position:relative;min-height:100dvh;display:flex}
.split-glass>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
.panel-left{position:relative;z-index:10;flex:0 0 100%;display:flex}
.panel-left>.slab{position:absolute;inset:16px;border-radius:24px}
.panel-content{position:relative;flex:1;display:flex;flex-direction:column;padding:40px}
.panel-right{display:none}
@media (min-width:1024px){
  .panel-left{flex-basis:52%}
  .panel-left>.slab{inset:24px}
  .panel-right{position:relative;z-index:10;display:flex;flex-direction:column;gap:16px;flex:0 0 48%;padding:24px}
}
```
```html
<!-- G markup -->
<section class="split-glass">
  <video muted playsinline autoplay loop src="VIDEO_URL.mp4" aria-hidden="true"></video>
  <div class="panel-left"><div class="slab liquid-glass liquid-glass--strong" aria-hidden="true"></div>
    <div class="panel-content"><!-- nav · centred logo + h1 + CTA + pills · bottom quote --></div></div>
  <aside class="panel-right"><!-- glass social pill · community card · bento cards --></aside>
</section>
```


