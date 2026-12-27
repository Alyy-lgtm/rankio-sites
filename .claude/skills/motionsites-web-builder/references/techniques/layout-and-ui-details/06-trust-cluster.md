*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 6. Overlapping avatar trust cluster with pill

**What / when:** A compact social-proof chip: three small "logo coins" overlap each other and tuck into the start of a pill that carries the claim. It sits above the headline. Use it on SaaS and AI heroes instead of a loose logo row.

**Premium parameters**
- Size token `--s: clamp(36px, 4.5vw, 42px)` (34 px at ≤420 px).
- Coins are **rings, not discs**: an outer dark ring (`#28282a`, `1px solid rgba(255,255,255,.4)`, `padding 5px`) around a white circle holding a black glyph at `0.34 × --s`.
- Overlap `margin-left: −0.42 × --s`; z-order 1 / 2 / 4; the pill sits at z 3 so the last coin overlaps it.
- Pill: same height and border, `margin-left: −0.42 × --s`, `padding-left: 0.58 × --s` so the text clears the coin; Inter 500, `#c4c2c3`, `clamp(12px, 1.4vw, 13.5px)`.
- Hover lift −2 / −4 / −2 px over .35 s. Margin below `clamp(16px, 2.5vh, 26px)`.
- Photo alternative: 3 × 32 px avatars, overlap −8 px, a 2 px ring in the page colour, + "7,000+ people already…" in 14 px muted. Cinematic alternative: a glass chip line ("Collaborating with …") over a row of partner names set in italic serif (24 → 30 px, gaps 48 → 64 px).

**Implementation**
```html
<div class="trust">
  <span class="coin"><span>A</span></span><span class="coin"><span>B</span></span><span class="coin"><span>C</span></span>
  <span class="trust-pill">Trusted by 2,000+ teams</span>
</div>
```
```css
.trust{--s:clamp(36px,4.5vw,42px);display:inline-flex;align-items:center;margin-bottom:clamp(16px,2.5vh,26px)}
.coin{position:relative;width:var(--s);height:var(--s);flex:none;border-radius:50%;padding:5px;
  background:#28282a;border:1px solid rgba(255,255,255,.4);transition:transform .35s cubic-bezier(.22,1,.36,1)}
.coin>span{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:#fff;color:#111;font:700 calc(var(--s) * .34)/1 Inter,sans-serif}
.coin+.coin{margin-left:calc(var(--s) * -.42)}
.coin:nth-child(1){z-index:1}.coin:nth-child(2){z-index:2}.coin:nth-child(3){z-index:4}
.trust:hover .coin:nth-child(1),.trust:hover .coin:nth-child(3){transform:translateY(-2px)}
.trust:hover .coin:nth-child(2){transform:translateY(-4px)}
.trust-pill{position:relative;z-index:3;display:inline-flex;align-items:center;height:var(--s);
  margin-left:calc(var(--s) * -.42);padding:0 16px 0 calc(var(--s) * .58);border-radius:999px;
  background:#28282a;border:1px solid rgba(255,255,255,.4);color:#c4c2c3;font:500 clamp(12px,1.4vw,13.5px)/1 Inter,sans-serif;white-space:nowrap}
@media (max-width:420px){.trust{--s:34px}}
```


