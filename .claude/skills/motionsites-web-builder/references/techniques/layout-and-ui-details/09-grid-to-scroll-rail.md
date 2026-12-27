*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 9. Desktop grid that becomes a mobile scroll-snap rail

**What / when:** Three to four large cards (pricing, plans, features) form a grid on desktop and a native, swipeable, snapping rail on tablet and phone. Beats stacking three 580 px-tall cards. Pairs with dark glass cards that lift on hover.

**Premium parameters**
- Desktop: 3 columns, 24 px gap, `max-width 1100px`.
- ≤1024 px: `display:flex; overflow-x:auto; scroll-snap-type:x mandatory`, cards `flex: 0 0 min(320px, 82vw)`, `scroll-snap-align:center`, 16 px gap. The rail bleeds to the screen edges (negative inline margin equal to the gutter, plus `scroll-padding-inline`). Scrollbar hidden.
- Cards: `linear-gradient(135deg, rgba(0,0,0,.7), rgba(0,0,0,.4))` + `blur(14px) brightness(.91)`, `1px solid #fff`, radius 44 px, `padding 50px 24px`, `min-height 580px`, a diagonal sheen `::before` (`rgba(255,255,255,.1)` → 0 at 50 %).
- Hover (desktop only): `translateY(-12px) scale(1.01)`, border switches to the accent, .6 s `cubic-bezier(.22,1,.36,1)`.
- Internals: tier 1.1 rem at 60 % white; price 2.8 rem/500/−.02em; description .88 rem at 45 %; checklist rows with 28 px translucent circle checks; a white pill button pinned with `margin-top:auto`.
- Billing toggle: 52 × 28 track, 20 px knob, `translateX(24px)`, .3 s `cubic-bezier(.4,0,.2,1)`, `role="switch"`.

**Implementation**
```css
.plans{--gutter:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;max-width:1100px;margin:60px auto 0}
.plan{position:relative;overflow:hidden;display:flex;flex-direction:column;min-height:580px;padding:50px 24px;border-radius:44px;color:#fff;
  border:1px solid #fff;background:linear-gradient(135deg,rgb(0 0 0/.7),rgb(0 0 0/.4));
  -webkit-backdrop-filter:blur(14px) brightness(.91);backdrop-filter:blur(14px) brightness(.91);
  transition:transform .6s cubic-bezier(.22,1,.36,1),background .6s cubic-bezier(.22,1,.36,1),border-color .6s cubic-bezier(.22,1,.36,1)}
.plan::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(135deg,rgb(255 255 255/.1) 0%,transparent 50%)}
@media (hover:hover){.plan:hover{background:rgb(15 15 15/.6);border-color:rgb(34 211 238/.7);transform:translateY(-12px) scale(1.01)}}
.plan .btn-plan{margin-top:auto;align-self:center;padding:10px 32px;border:0;border-radius:100px;background:#fff;color:#000;font-weight:600}
@media (max-width:1024px){
  .plans{display:flex;gap:16px;max-width:none;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;
    margin-inline:calc(-1 * var(--gutter));padding:0 var(--gutter) 8px;scroll-padding-inline:var(--gutter);scrollbar-width:none}
  .plans::-webkit-scrollbar{display:none}
  .plan{flex:0 0 min(320px,82vw);scroll-snap-align:center;min-height:520px}
}
.toggle{position:relative;width:52px;height:28px;padding:0;border:0;border-radius:999px;background:#fff;cursor:pointer;transition:background .3s cubic-bezier(.4,0,.2,1)}
.toggle::after{content:"";position:absolute;top:4px;left:4px;width:20px;height:20px;border-radius:50%;background:#000;
  transition:transform .3s cubic-bezier(.4,0,.2,1),background .3s cubic-bezier(.4,0,.2,1)}
.toggle[aria-checked=true]{background:rgb(255 255 255/.2)}
.toggle[aria-checked=true]::after{transform:translateX(24px);background:#fff}
```
```html
<button class="toggle" role="switch" aria-checked="false" aria-label="Yearly billing"
        onclick="this.setAttribute('aria-checked', this.getAttribute('aria-checked') !== 'true')"></button>
```


