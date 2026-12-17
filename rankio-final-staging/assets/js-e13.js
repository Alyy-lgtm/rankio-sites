/* RANKIO e13 drivers — staging only. Lightweight, no libraries.
   1. Detail dialog (reuses the #howDialog shell from e12): tapping a
      How card or an ask-card opens the detail interface INSTANTLY —
      no entrance animation (fix-e13.css sets animation:none on the
      panel). How cards show THE SAME code-drawn visual, cloned from
      the card; ask-cards show no media, just the question + answer.
      Esc / backdrop / close button dismiss; focus returns to the
      element that opened it.
   2. FAQ accordion: native <details>, one open at a time (instant).
   3. "Tell us about your brand" form: same honest mailto pattern as
      the newsletter form (js-1.js) — opens the visitor's email app
      with the audit request pre-filled; nothing is sent by the site.
   Header/menu/hero untouched. */
(function () {
  /* ---------- 1. Detail dialog ---------- */
  var DATA = {
    channels: { tag: 'ONE WORKSPACE', title: 'One brand across your channels',
      copy: 'Track every lead, ranking, and conversion across Google, Meta, and analytics in one cohesive workspace. Centralize your rankings, ad spend, and customer data in one verified workspace.' },
    keywords: { tag: 'AI KEYWORD RESEARCH', title: 'AI-powered keyword research',
      copy: 'Discover high-intent keyword gaps and target opportunities that drive ready-to-buy organic traffic.' },
    specialist: { tag: 'SPECIALIST-LED', title: 'A specialist for every goal',
      copy: 'Specialist strategists managing technical SEO, ad creative, and server-side tracking.' },
    events: { tag: 'TRACKING VERIFIED', title: 'Events audited & verified',
      copy: 'Our analytics specialists audit and map every conversion point. 46 of 49 tracking events verified — 3 to review.' },
    roas: { tag: 'PAID PERFORMANCE', title: 'ROAS gains carry forward',
      copy: 'Continuous ad testing and bid optimization drive scalable paid returns. Previous 1.8x → updated 4.2x.' },
    pass: { tag: 'GROWTH PASS', title: 'Your team\u2019s growth pass',
      copy: 'Access your live rankings, ad ROAS, and audit logs anytime with the RANKIO Audit Pass.' },
    askAudit: { tag: 'ANALYTICS • AUDIT BRIEF', title: 'Audit Google Analytics & Meta CAPI discrepancies',
      copy: 'We compare your Google Analytics and Meta CAPI events side by side, list every discrepancy, and fix the tracking before your weekly review — so the numbers you see are the numbers you can trust.' },
    askGaps: { tag: 'SEO • KEYWORD GAPS', title: 'Summarize high-intent keyword gaps',
      copy: 'We map the high-intent keywords where competitors outrank you, ranked by search intent and likely value, and turn the biggest gaps into your next content and page priorities.' },
    askMatrix: { tag: 'ADS • CREATIVE TEST', title: 'Draft a testing matrix for Q4 Meta Ads creative',
      copy: 'We draft a structured testing matrix for your Q4 creative — hooks, formats, and audiences tested one variable at a time, so you learn what actually moves ROAS instead of guessing.' },
    askAttribution: { tag: 'ADS • ROAS REVIEW', title: 'Analyze current conversion attribution',
      copy: 'We trace every conversion back to the campaign and ad set that drove it, flag the underperformers, and shift budget toward the ad sets your numbers already prove.' },
    askRoadmap: { tag: 'SEO • CONTENT STRATEGY', title: 'Generate a structured content roadmap',
      copy: 'We build a structured content roadmap around buyer-intent queries — clustered by topic, ordered by opportunity — so every new page has a job to do.' },
    askPixel: { tag: 'ANALYTICS • TRACKING CHECK', title: 'Verify server-side pixel tracking',
      copy: 'We verify your server-side pixel tracking end to end — events firing, match quality, and consistency between Meta and Analytics — and fix what doesn\u2019t line up.' }
  };
  var dlg = document.getElementById('howDialog');
  if (dlg) {
    var tag = document.getElementById('howDialogTag'),
        title = document.getElementById('howDialogTitle'),
        copy = document.getElementById('howDialogCopy'),
        media = document.getElementById('howDialogMedia'),
        closeBtn = dlg.querySelector('.how-dialog-close'),
        lastFocus = null;
    function open(key, sourceEl) {
      var d = DATA[key];
      if (!d) return;
      tag.textContent = d.tag;
      title.textContent = d.title;
      copy.textContent = d.copy;
      /* Same visual as the card: clone it in. Ask-cards have no visual. */
      if (media) {
        media.innerHTML = '';
        var vis = sourceEl ? sourceEl.querySelector('.e13-visual') : null;
        if (vis) {
          media.hidden = false;
          media.appendChild(vis.cloneNode(true));
        } else {
          media.hidden = true;
        }
      }
      lastFocus = document.activeElement;
      dlg.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    function close() {
      if (dlg.hidden) return;
      dlg.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    /* How cards: whole card is the tap target; the button inside is the
       keyboard path. Ask-cards are buttons themselves. */
    Array.prototype.forEach.call(document.querySelectorAll('.e13-how-card'), function (card) {
      card.addEventListener('click', function () { open(card.getAttribute('data-e13'), card); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('.e13-ask-card'), function (btn) {
      btn.addEventListener('click', function () { open(btn.getAttribute('data-ask'), btn); });
    });
    Array.prototype.forEach.call(dlg.querySelectorAll('[data-how-close]'), function (el) {
      el.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !dlg.hidden) close();
    });
  }

  /* ---------- 2. FAQ accordion: one open at a time, instant ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.e13-faq-item'));
  items.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      items.forEach(function (other) { if (other !== item && other.open) other.open = false; });
    });
  });

  /* ---------- 3. Tell-us form (mailto, like the newsletter form) ---------- */
  var form = document.getElementById('tellForm'),
      emailEl = document.getElementById('tellEmail'),
      errEl = document.getElementById('err-tellEmail'),
      okEl = document.getElementById('tellOk');
  if (form && emailEl) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = emailEl.value.trim();
      var msg = '';
      if (!v) msg = 'Please add your work email address.';
      else if (!emailRe.test(v)) msg = 'That email address doesn\u2019t look complete — check it and try again.';
      if (errEl) {
        errEl.textContent = msg;
        errEl.hidden = !msg;
      }
      emailEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) { emailEl.focus(); return; }
      if (okEl) okEl.textContent = 'Almost done. Your email app will open with your audit request pre-filled — just press send there.';
      var a = document.createElement('a');
      a.href = 'mailto:hello@rankio.agency?subject=' + encodeURIComponent('Free audit request') +
        '&body=' + encodeURIComponent('Please send me a free 48-hour audit for this brand.\n\nWork email: ' + v + '\n\nNext I will share my website, goals, and monthly ad budget.');
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }
})();
