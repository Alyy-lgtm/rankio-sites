*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 8. In-page product UI mockup (app-window chrome)

**What / when:** Instead of a screenshot, the hero continues into a live-coded, realistic product window: traffic lights, a three-pane layout, believable content and an AI summary card. Crisp at any DPI, theme-able and animatable. For SaaS, email, dev tools and dashboards, directly under the hero (optionally after an OS-style menu-bar strip).

**Premium parameters**
- Window: radius 16 px, `1px solid rgba(255,255,255,.1)`, background `rgba(14,16,20,.9)` + `blur(40px)` so the page video glows through faintly.
- Title bar 40 px, traffic lights (12 px dots `#ff5f57`, `#febc2e`, `#28c840`), a centred 12 px title at 50 % white.
- Body: a fixed-height (~520 px) grid split 3 / 4 / 5 (sidebar / list / reader). The sidebar sits on `rgba(0,0,0,.3)` with hairline borders. Active row `rgba(255,255,255,.1)`, hover `.05`.
- Realism cues: believable senders and subjects, timestamps ("9:41 AM", "Yesterday", "Mon"), unread dots, counts, coloured label dots, a gradient avatar bubble, an attachment pill and an "AI summary" card with a sparkle in the accent.
- Optional OS menu-bar strip above it: 40 px, `rgba(0,0,0,.4)` + blur, hairlines top and bottom, 12 px items that progressively hide on small screens, a clock on the right.
- Entrance: `y 40` → 0 at ~1.1 s, after the hero copy.

**Implementation**
```html
<div class="app-window" data-reveal style="--y:40px;--d:1.1s">
  <div class="app-titlebar">
    <span class="tl" style="background:#ff5f57"></span><span class="tl" style="background:#febc2e"></span><span class="tl" style="background:#28c840"></span>
    <span class="app-title">Inbox</span>
  </div>
  <div class="app-body">
    <aside class="app-side">
      <button class="app-compose">✦ Compose</button>
      <a class="app-nav is-active">Inbox <b>12</b></a><a class="app-nav">Starred <b>3</b></a><a class="app-nav">Sent</a>
    </aside>
    <section class="app-list">
      <div class="app-row is-active is-unread"><div class="from"><span class="name">Product team</span><time>9:41 AM</time></div><div class="subj">Quarterly update</div><div class="prev">Here is what changed since the last review…</div></div>
      <!-- 5 more rows -->
    </section>
    <article class="app-reader">
      <div class="ai-summary"><b>✦ Summary</b> Three decisions need your input; the rest is informational.</div>
      <p>Hi all, a quick summary of the quarter…</p>
    </article>
  </div>
</div>
```
```html
<!-- Optional OS menu-bar strip above the window -->
<div class="os-bar" aria-hidden="true">
  <span>Brand</span><span>File</span><span>Edit</span><span>View</span><span>Window</span>
  <span class="os-clock">9:41 AM</span>
</div>
```
```css
.os-bar{position:relative;z-index:20;display:flex;align-items:center;gap:20px;height:40px;padding:0 16px;
  background:rgb(0 0 0/.4);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  border-top:1px solid rgb(255 255 255/.08);border-bottom:1px solid rgb(255 255 255/.08);
  color:rgb(255 255 255/.75);font-size:12px}
.os-bar .os-clock{margin-left:auto}
@media (max-width:767px){.os-bar span:nth-child(n+4):not(.os-clock){display:none}}
@media (max-width:480px){.os-bar span:nth-child(n+3):not(.os-clock){display:none}}
```
```css
.app-window{max-width:72rem;margin:0 auto;border-radius:16px;overflow:hidden;color:#fff;font-size:13px;
  border:1px solid rgb(255 255 255/.1);background:rgb(14 16 20/.9);-webkit-backdrop-filter:blur(40px);backdrop-filter:blur(40px)}
.app-titlebar{position:relative;display:flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-bottom:1px solid rgb(255 255 255/.1)}
.tl{width:12px;height:12px;border-radius:50%}
.app-title{position:absolute;left:50%;translate:-50% 0;font-size:12px;color:rgb(255 255 255/.5)}
.app-body{display:grid;grid-template-columns:3fr 4fr 5fr;height:520px}
.app-side{padding:16px;background:rgb(0 0 0/.3);border-right:1px solid rgb(255 255 255/.1);display:flex;flex-direction:column;gap:4px}
.app-compose{margin-bottom:12px;padding:8px 12px;border:0;border-radius:8px;background:#fff;color:#000;font-weight:600;font-size:12px;text-align:left}
.app-nav{display:flex;justify-content:space-between;padding:6px 10px;border-radius:6px;color:rgb(255 255 255/.6)}
.app-nav.is-active{background:rgb(255 255 255/.1);color:#fff}
.app-list{border-right:1px solid rgb(255 255 255/.1);overflow:hidden}
.app-row{padding:12px 16px;border-bottom:1px solid rgb(255 255 255/.05)}
.app-row.is-active{background:rgb(255 255 255/.1)}
.app-row .from{display:flex;justify-content:space-between;font-weight:600}
.app-row time,.app-row .prev{color:rgb(255 255 255/.45);font-weight:400}
.app-row.is-unread .name::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#00d2ff;margin-right:6px;vertical-align:middle}
.app-reader{padding:24px;overflow:hidden;line-height:1.6;color:rgb(255 255 255/.8)}
.ai-summary{padding:12px 14px;border-radius:12px;background:rgb(164 244 253/.06);border:1px solid rgb(164 244 253/.15);margin-bottom:16px}
@media (max-width:767px){.app-body{grid-template-columns:1fr;height:auto}.app-side,.app-reader{display:none}}
```
The `data-reveal` entrance on the window is the system in `scroll.md`, technique 1 (`--y:40px` rise, `--d:1.1s` delay).
The mockup is decorative: give the window `aria-hidden="true"` (or `role="img"` with a one-line `aria-label`) so screen readers don't wade through fake rows.


