/* RANKIO e11 drivers — staging only. Lightweight, no libraries.
   1. Services carousel entrance: fade + slide-up, staggered via --d
      (0/90/180ms), IntersectionObserver; 6s fallback reveals cards
      already in view. Reduced-motion: reveal instantly, no observer.
   2. Footer social icons: add .lf-in to <footer> when it enters view
      (staggered slide-up + fade-in is pure CSS in fix-e11.css).
   3. Carousel prev/next arrows: scroll by one card; disabled state
      follows scroll position. Header/menu/hero untouched. */
(function () {
  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* --- 1. Carousel entrance --- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.car-rv'));
  function revealInView() {
    var h = window.innerHeight || 0;
    cards.forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.top < h && r.bottom > 0) c.classList.add('in');
    });
  }
  if (cards.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      cards.forEach(function (c) { c.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -4% 0px' });
      cards.forEach(function (c) { io.observe(c); });
      /* Fallback sweep (mirrors js-1.js): anything already in view. */
      setTimeout(revealInView, 6000);
    }
  }

  /* --- 2. Footer social icons --- */
  var footer = document.querySelector('footer');
  if (footer) {
    if (reduced || !('IntersectionObserver' in window)) {
      footer.classList.add('lf-in');
    } else {
      var fio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { footer.classList.add('lf-in'); fio.disconnect(); }
        });
      }, { threshold: 0.12 });
      fio.observe(footer);
    }
  }

  /* --- 3. Carousel arrows --- */
  var car = document.getElementById('svcCarousel');
  var prev = document.getElementById('carPrev');
  var next = document.getElementById('carNext');
  if (car && prev && next) {
    var controls = document.getElementById('carControls');
    function step() {
      var card = car.querySelector('.car-card');
      var w = card ? card.getBoundingClientRect().width + 20 : 340;
      return w;
    }
    function sync() {
      var max = car.scrollWidth - car.clientWidth;
      var noScroll = max <= 4;
      if (controls) controls.hidden = noScroll;
      prev.disabled = noScroll || car.scrollLeft <= 2;
      next.disabled = noScroll || car.scrollLeft >= max - 2;
    }
    function go(dir) {
      car.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    car.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    sync();
    setTimeout(sync, 800); /* after fonts/layout settle */
  }
})();
