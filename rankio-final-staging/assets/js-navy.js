/* RANKIO — floating pill header, Omnirush-style.
   The pill shrinks smoothly in real time as you scroll (height, padding,
   logo scale and background all interpolate with scroll), and grows back
   when you scroll up. Driven by requestAnimationFrame with eased lerp —
   no class snap, no jumps. Respects prefers-reduced-motion. */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var inner = nav.querySelector('.nav-inner');
  if (!inner) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RANGE = 160; /* px of scroll over which the pill fully shrinks */
  var cur = 0, target = 0, raf = null;

  function computeTarget() {
    target = Math.max(0, Math.min(1, window.scrollY / RANGE));
  }
  function apply() {
    /* easeOutCubic for the shrink curve */
    var e = 1 - Math.pow(1 - cur, 3);
    inner.style.setProperty('--pill-p', e.toFixed(3));
  }
  function tick() {
    raf = null;
    /* lerp toward target: smooth even on fast flick-scrolls */
    cur += (target - cur) * 0.22;
    if (Math.abs(target - cur) < 0.001) cur = target;
    apply();
    if (cur !== target) raf = requestAnimationFrame(tick);
  }
  function onScroll() {
    computeTarget();
    if (raf === null) raf = requestAnimationFrame(tick);
  }
  computeTarget();
  if (reduced) {
    cur = target;
    apply();
  } else {
    cur = target;
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }
})();
