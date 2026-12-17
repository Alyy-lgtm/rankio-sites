/* RANKIO e15 drivers — staging only. Lightweight, no libraries.
   Integration tiles: every tile (Bring RANKIO to your team + Bring
   RANKIO to your brand) is tappable and opens a small dialog INSTANTLY
   with its truthful state: NOT connected. Nothing is connected yet —
   platforms connect during onboarding, once the campaign is approved.
   No faked connection, no fake success. Esc / backdrop / close button
   dismiss; focus returns to the tile that opened it. */
(function () {
  var dlg = document.getElementById('tileDialog');
  if (!dlg) return;
  var title = document.getElementById('tileDialogTitle'),
      copy = document.getElementById('tileDialogCopy'),
      closeBtn = dlg.querySelector('.tile-dialog-close'),
      lastFocus = null;
  function open(name, sourceEl) {
    title.textContent = name;
    copy.textContent = 'Not connected. ' + name + ' connects during onboarding, once your campaign is approved — your specialist sets it up with you. Nothing is connected yet, and no data is shared.';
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
  Array.prototype.forEach.call(
    document.querySelectorAll('.e15-tile, .e15-brand-tile'),
    function (btn) {
      btn.addEventListener('click', function () {
        open(btn.getAttribute('data-platform') || 'Integration', btn);
      });
    }
  );
  Array.prototype.forEach.call(dlg.querySelectorAll('[data-tile-close]'), function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !dlg.hidden) close();
  });
})();
