*Detail file for `layout-and-ui.md` — the full recipe: what/when, premium parameters, and the complete implementation. Open with `muse.read` when building this pattern.*

## 7. Selectable chip group with spring check and auto-height summary

**What / when:** A multi-select of service or interest pills in place of checkboxes. A selected chip turns dark and a check mark springs in; below the group a summary panel grows open ("You're asking about: A, B") with a CTA. For contact and enquiry heroes, onboarding and filters: it turns a form into a conversation.

**Premium parameters**
- Inactive: white, dark-green text (`#1C2E1E`), hairline border (`#F1F3F1`), hover tint `rgba(241,243,241,.55)`. Active: dark fill `#1C2E1E`, white text, very soft shadow `0 4px 6px rgba(2,44,34,.05)`.
- Check springs in: `cubic-bezier(.34,1.56,.64,1)` ~0.4 s, scale 0 → 1 with a slight rotate (Framer: `spring, stiffness 300, damping 20`).
- Summary: an empty-state hint (12 px italic, 50 %) swaps for a panel that expands to auto height (`grid-template-rows: 0fr → 1fr`, .4 s). Panel `#FAFBF9`, 1 px border, radius 16 px, uppercase 12 px CTA in a green accent `#4D6D47`.
- Copy: title 24 px medium tight ("What do you need?"), subtitle muted ("Select all that apply").
- `aria-pressed` on buttons, `aria-live="polite"` on the summary.

**Implementation**
```html
<fieldset class="chips">
  <legend>What do you need?</legend>
  <p class="hint">Select all that apply</p>
  <div class="chip-row">
    <button type="button" class="chip" aria-pressed="false">Branding<svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></button>
    <button type="button" class="chip" aria-pressed="false">Website<svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></button>
    <button type="button" class="chip" aria-pressed="false">Motion<svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></button>
  </div>
  <div class="summary" aria-live="polite">
    <p class="summary-empty">Please select services above.</p>
    <div class="summary-panel"><div><div class="summary-box">
      <span class="summary-text"></span><a class="summary-go" href="#contact">Let's go →</a>
    </div></div></div>
  </div>
</fieldset>
```
```css
.chips{border:0;margin:0;padding:0;color:#1C2E1E}
.chips legend{padding:0;font-size:24px;font-weight:500;letter-spacing:-.02em;margin-bottom:8px}
.hint{margin:0 0 32px;color:#738273}
.chip-row{display:flex;flex-wrap:wrap;gap:10px}
.chip{display:inline-flex;align-items:center;padding:10px 20px;border-radius:999px;cursor:pointer;font:500 15px/1 Inter,sans-serif;
  background:#fff;color:#1C2E1E;border:1px solid #F1F3F1;transition:background-color .2s,color .2s,border-color .2s,box-shadow .2s,transform .15s}
.chip:hover{background:rgb(241 243 241/.55)}
.chip:active{transform:scale(.96)}
.chip[aria-pressed=true]{background:#1C2E1E;color:#fff;border-color:#1C2E1E;box-shadow:0 4px 6px -1px rgb(2 44 34/.05)}
.chip .check{width:0;height:14px;margin-left:0;opacity:0;transform:scale(0) rotate(-45deg);
  fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;
  transition:width .35s cubic-bezier(.34,1.56,.64,1),margin-left .35s cubic-bezier(.34,1.56,.64,1),opacity .2s ease,transform .45s cubic-bezier(.34,1.56,.64,1)}
.chip[aria-pressed=true] .check{width:14px;margin-left:8px;opacity:1;transform:none}
.summary{margin-top:20px}
.summary-empty{margin:0;font-size:12px;font-style:italic;opacity:.5}
.summary.has .summary-empty{display:none}
.summary-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.22,1,.36,1)}
.summary-panel>div{overflow:hidden}
.summary.has .summary-panel{grid-template-rows:1fr}
.summary-box{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 20px;background:#FAFBF9;border:1px solid #F1F3F1;border-radius:16px}
.summary-go{color:#4D6D47;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.chip,.chip .check,.summary-panel{transition:none}}
```
```js
(function chipGroup(root) {
  const chips = [...root.querySelectorAll('.chip')];
  const summary = root.querySelector('.summary');
  const text = root.querySelector('.summary-text');
  const update = () => {
    const picked = chips.filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.textContent.trim());
    summary.classList.toggle('has', picked.length > 0);
    if (picked.length) text.textContent = `You're asking about: ${picked.join(', ')}`;
  };
  chips.forEach((c) => c.addEventListener('click', () => {
    c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
    update();
  }));
})(document.querySelector('.chips'));
```
**Framer Motion variant:** the check uses `initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}`; the summary swaps the hint for a `motion.div` inside `<AnimatePresence mode="wait">` with `initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}`.


