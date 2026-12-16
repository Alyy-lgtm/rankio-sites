/* RANKIO floating pill header driver — e4.
   rAF scroll interpolation (NOT a class snap): pill height 76px at scroll top
   -> 48px fully scrolled, logo 32px -> 22px, name 21px -> 16px, tag fades,
   CTA pill shrinks with it. Progress eases through cubic-bezier(.16,1,.3,1)
   and lerps toward its target every frame, so it grows back smoothly on
   scroll-up. Only sets CSS vars on :root + one .is-compact toggle for the
   CTA text swap; site.css and js-1..7.js are untouched. */
(function () {
  var header = document.getElementById('nav');
  if (!header) return;
  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  var RANGE = 240; /* px of scroll to reach the fully-shrunk pill */
  var cur = -1;    /* smoothed progress 0..1; -1 = uninitialised */
  var raf = 0;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function px(v) { return v.toFixed(2) + 'px'; }

  function apply(p) {
    var e = bezier(p); /* eased progress */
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

  function frame() {
    raf = 0;
    var target = Math.min(1, Math.max(0, (window.scrollY || 0) / RANGE));
    if (cur < 0) cur = target;
    if (reduced) {
      cur = target;
    } else {
      cur += (target - cur) * 0.14; /* eased lerp toward target */
      if (Math.abs(target - cur) < 0.0005) cur = target;
    }
    apply(cur);
    if (cur !== target) raf = requestAnimationFrame(frame);
  }

  function kick() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick, { passive: true });
  kick(); /* set initial state immediately */
})();
