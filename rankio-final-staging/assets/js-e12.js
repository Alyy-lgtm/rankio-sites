/* RANKIO e12 drivers — staging only. Lightweight, no libraries.
   How-RANKIO-works detail dialog: tapping a How card (the whole card
   is the tap target via the e11 stretched-link overlay) opens the
   detail interface with THE SAME code-drawn panel, large, plus its
   copy and CTA. Esc / backdrop / close button dismiss it; focus is
   returned to the card that opened it. */
(function () {
  var DATA = {
    channels: {
      tag: 'ONE WORKSPACE',
      title: 'One brand across your channels',
      copy: 'Track every lead, ranking, and conversion across Google, Meta, and analytics in one cohesive workspace.'
    },
    engine: {
      tag: 'GROWTH ENGINE',
      title: 'Precision growth engine',
      copy: 'Data-driven optimization loops that turn searchers into customers.'
    }
  };
  var dlg = document.getElementById('howDialog');
  if (!dlg) return;
  var tag = document.getElementById('howDialogTag'),
      title = document.getElementById('howDialogTitle'),
      copy = document.getElementById('howDialogCopy'),
      closeBtn = dlg.querySelector('.how-dialog-close'),
      media = {},
      lastFocus = null;
  Array.prototype.forEach.call(dlg.querySelectorAll('[data-how-media]'), function (el) {
    media[el.getAttribute('data-how-media')] = el;
  });
  function open(key) {
    var d = DATA[key];
    if (!d || !media[key]) return;
    Object.keys(media).forEach(function (k) { media[k].hidden = (k !== key); });
    tag.textContent = d.tag;
    title.textContent = d.title;
    copy.textContent = d.copy;
    lastFocus = document.activeElement;
    dlg.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus({ preventScroll: true });
  }
  function close() {
    if (dlg.hidden) return;
    dlg.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.how-open'), function (b) {
    b.addEventListener('click', function () { open(b.getAttribute('data-how')); });
  });
  Array.prototype.forEach.call(dlg.querySelectorAll('[data-how-close]'), function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !dlg.hidden) close();
  });
})();
