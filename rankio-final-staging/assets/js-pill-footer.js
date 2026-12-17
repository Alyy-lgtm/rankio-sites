/* RANKIO pill-header footer fade driver — e9.
   Hides the floating pill header (#nav) whenever any part of <footer>
   is in the viewport, and shows it again when the user scrolls back up
   out of the footer. Fade itself is CSS (fix-e9.css, ~300ms); this file
   only toggles the .pill-hidden class.
   - IntersectionObserver (threshold 0) is the primary trigger.
   - A passive scroll/resize listener re-checks as a safety net.
   - The pill is NEVER hidden while the mobile menu is open (the burger
     lives inside the pill, so hiding it would strand the open menu);
     a MutationObserver on #mobileMenu re-evaluates on open/close.
   - Fallback for no IntersectionObserver: plain getBoundingClientRect
     scroll check. Footer design, hero, and js-header.js are untouched. */
(function () {
  var header = document.getElementById('nav');
  var footer = document.querySelector('footer');
  var menu = document.getElementById('mobileMenu');
  if (!header || !footer) return;

  function menuOpen() {
    return !!(menu && menu.classList.contains('open'));
  }
  function footerInView() {
    var r = footer.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }
  function update() {
    header.classList.toggle('pill-hidden', footerInView() && !menuOpen());
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function () { update(); }, { threshold: 0 });
    io.observe(footer);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  if (menu && 'MutationObserver' in window) {
    new MutationObserver(update).observe(menu, { attributes: true, attributeFilter: ['class'] });
  }
  update(); /* set initial state immediately (e.g. short pages where the footer is already in view) */
})();
