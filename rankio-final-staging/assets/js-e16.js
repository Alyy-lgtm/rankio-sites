/* RANKIO e16 — mailto forms (Ready CTA + service-page audit CTAs).
   Same honest pattern as js-e13.js tellForm: validate, then open the
   visitor's email app with the request pre-filled. Nothing is sent
   until they press send there — never a false success. */
(function () {
  "use strict";
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function wire(formId, emailId, errId, okId, subjectFor, bodyFor) {
    var form = document.getElementById(formId);
    if (!form) return;
    var emailEl = document.getElementById(emailId);
    var errEl = document.getElementById(errId);
    var okEl = document.getElementById(okId);
    if (!emailEl) return;

    function check() {
      var v = emailEl.value.trim();
      if (!v) return "Please add your email address.";
      if (!emailRe.test(v)) return "That email does not look right — please check it.";
      return "";
    }
    emailEl.addEventListener("input", function () {
      if (errEl && errEl.textContent) { errEl.textContent = ""; errEl.hidden = true; }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = check();
      if (msg) {
        if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
        if (okEl) okEl.textContent = "";
        emailEl.focus();
        return;
      }
      if (errEl) { errEl.textContent = ""; errEl.hidden = true; }
      var email = emailEl.value.trim();
      var subject = subjectFor(email);
      var body = bodyFor(email);
      if (okEl) okEl.textContent = "Almost done. Your email app will open with the request pre-filled — nothing is sent until you press send there.";
      var href = "mailto:hello@rankio.agency?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.href = href;
    });
  }

  /* Home Ready CTA */
  wire("readyForm", "readyEmail", "err-readyEmail", "readyOk",
    function () { return "Free 48-hour audit request"; },
    function (email) { return "Hi RANKIO,\n\nPlease send me my free 48-hour video audit of my SEO and ad accounts.\n\nMy email: " + email + "\n\nThanks!"; });

  /* Service-page audit CTAs (one per service page, data-service on the form) */
  document.querySelectorAll("form.e16-audit-form").forEach(function (form) {
    var service = form.getAttribute("data-service") || "growth";
    var emailEl = form.querySelector("input[type='email']");
    var errEl = form.querySelector(".e16-ready-err");
    var okEl = form.querySelector(".e16-ready-ok");
    if (!emailEl) return;
    emailEl.addEventListener("input", function () {
      if (errEl && errEl.textContent) { errEl.textContent = ""; errEl.hidden = true; }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = emailEl.value.trim();
      var msg = "";
      if (!v) msg = "Please add your email address.";
      else if (!emailRe.test(v)) msg = "That email does not look right — please check it.";
      if (msg) {
        if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
        if (okEl) okEl.textContent = "";
        emailEl.focus();
        return;
      }
      if (errEl) { errEl.textContent = ""; errEl.hidden = true; }
      if (okEl) okEl.textContent = "Almost done. Your email app will open with the request pre-filled — nothing is sent until you press send there.";
      var href = "mailto:hello@rankio.agency?subject=" + encodeURIComponent("Free recorded " + service + " audit request") +
        "&body=" + encodeURIComponent("Hi RANKIO,\n\nPlease send me my free recorded " + service + " audit.\n\nMy email: " + v + "\n\nThanks!");
      window.location.href = href;
    });
  });
})();
