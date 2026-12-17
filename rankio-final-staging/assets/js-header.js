/* RANKIO floating pill header driver — e6.
   DIRECT scroll mapping (NOT a lerp, NOT a class snap): the pill size is a
   pure function of the current scrollY, applied synchronously inside the
   scroll handler, so at any scroll position the pill is exactly the size
   for that position — in lockstep with the finger/scroll, zero lag.
   DESKTOP (>= 980px): pill height 76px at scroll top -> 48px fully shrunk
   over 160px of scroll, logo 32px -> 22px, name 21px -> 16px, tag fades.
   The cubic-bezier (.16,1,.3,1) curve shapes the mapping itself (a static
   function of scrollY), it never delays anything.
   MOBILE (< 980px): NO shrink, NO grow — and the pill is SLIM, not the
   old 76px bubble Alyy called creepy: fixed 54px tall, 24px logo, no
   tagline, small CTA. fix-e6.css enforces the same values with
   !important as a backup. Only sets CSS vars on :root + one .is-compact
   toggle for the CTA text swap; site.css and js-1..7.js are untouched. */
(function () {
  var header = document.getElementById('nav');
  if (!header) return;
  var root = document.documentElement;
  /* Desktop gate: shrink active only at >= 980px (slash-nav desktop view). */
  var desktopMQ = window.matchMedia ? window.matchMedia('(min-width: 980px)') : null;

  /* --- cubic-bezier(.16,1,.3,1) solver (standard Newton-Raphson + bisection) --- */
  var BX = 0.16, BY = 1, CX = 0.3, CY = 1;
  function sampleX(t) { var u = 1 - t; return 3 * u * u * t * BX + 3 * u * t * t * CX + t * t * t; }
  function sampleY(t) { var u = 1 - t; return 3 * u * u * t * BY + 3 * u * t * t * CY + t * t * t; }
  function sampleDX(t) { var u = 1 - t; return 3 * u * u * BX + 6 * u * t * (CX - BX) + 3 * t * t * (1 - CX); }
  function bezier(x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var t = x;
    for (var i = 0; i < 8; i++) {
      var err = sampleX(t) - x;
      if (Math.abs(err) < 1e-6) return sampleY(t);
      var d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    var lo = 0, hi = 1;
    t = x;
    while (lo < hi) {
      var v = sampleX(t);
      if (Math.abs(v - x) < 1e-6) return sampleY(t);
      if (x > v) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return sampleY(t);
  }

  var RANGE = 160; /* px of scroll to reach the fully-shrunk pill */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function px(v) { return v.toFixed(2) + 'px'; }

  function apply(p) {
    var e = bezier(p); /* eased progress — static function of scrollY, no lag */
    root.style.setProperty('--pill-h', px(lerp(76, 48, e)));
    root.style.setProperty('--pill-logo', px(lerp(32, 22, e)));
    root.style.setProperty('--pill-name', px(lerp(21, 16, e)));
    root.style.setProperty('--pill-tag', px(lerp(10.5, 8, e)));
    root.style.setProperty('--pill-tagop', (1 - e).toFixed(3));
    root.style.setProperty('--pill-cta-py', px(lerp(12, 8, e)));
    root.style.setProperty('--pill-cta-px', px(lerp(20, 14, e)));
    root.style.setProperty('--pill-cta-fs', px(lerp(14, 12.5, e)));
    root.style.setProperty('--pill-pad-x', px(lerp(28, 20, e)));
    header.classList.toggle('is-compact', p >= 0.65);
  }

  /* Mobile slim pill (e6): fixed 54px, 24px logo, no tagline, small CTA —
     no shrink, no grow. Desktop keeps the direct scroll mapping. */
  function applyMobile() {
    root.style.setProperty('--pill-h', '54px');
    root.style.setProperty('--pill-logo', '24px');
    root.style.setProperty('--pill-name', '17px');
    root.style.setProperty('--pill-tag', '0px');
    root.style.setProperty('--pill-tagop', '0');
    root.style.setProperty('--pill-cta-py', '8px');
    root.style.setProperty('--pill-cta-px', '13px');
    root.style.setProperty('--pill-cta-fs', '12.5px');
    root.style.setProperty('--pill-pad-x', '12px');
    header.classList.remove('is-compact');
  }

  /* Applied synchronously on every scroll event: no rAF queue, no lerp
     toward a target — the pill is exactly where scrollY says it is. */
  function update() {
    var desktop = desktopMQ ? desktopMQ.matches : true;
    if (!desktop) { applyMobile(); return; }
    var p = Math.min(1, Math.max(0, (window.scrollY || 0) / RANGE));
    apply(p);
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  if (desktopMQ && desktopMQ.addEventListener) desktopMQ.addEventListener('change', update);
  else if (desktopMQ && desktopMQ.addListener) desktopMQ.addListener(update);
  update(); /* set initial state immediately */
})();
