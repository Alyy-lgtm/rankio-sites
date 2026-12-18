/* RANKIO e17 — shell + Home interactions.
   Shell: dark pill header driver (from js-header.js e6/e10 — direct
   scroll mapping 76px -> 48px desktop only; mobile slim 54px pill,
   tagline STAYS visible per guide §8) + hide-at-footer (replaces the
   lost js-pill-footer.js e9: pill slides away while the footer is in
   view, never overlaps it) + mailto forms (from js-e16.js — validate,
   then open the visitor's email app pre-filled; nothing is sent until
   they press send there, never a false success).
   Home: dashboard tabs, industry selector, process active-step
   highlight, FAQ Q1-open sizing. All keyboard + touch accessible,
   all content readable with motion off. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Dark pill header: shrink driver ---------- */
  var header = document.getElementById("nav");
  if (header) {
    var root = document.documentElement;
    var desktopMQ = window.matchMedia ? window.matchMedia("(min-width: 980px)") : null;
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
      var lo = 0, hi = 1; t = x;
      while (lo < hi) {
        var v = sampleX(t);
        if (Math.abs(v - x) < 1e-6) return sampleY(t);
        if (x > v) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return sampleY(t);
    }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function px(v) { return v.toFixed(2) + "px"; }
    function apply(p) {
      var e = bezier(p);
      root.style.setProperty("--pill-h", px(lerp(76, 48, e)));
      root.style.setProperty("--pill-logo", px(lerp(32, 22, e)));
      root.style.setProperty("--pill-name", px(lerp(21, 16, e)));
      root.style.setProperty("--pill-tag", px(lerp(10.5, 8, e)));
      root.style.setProperty("--pill-tagop", (1 - e).toFixed(3));
      root.style.setProperty("--pill-cta-py", px(lerp(12, 8, e)));
      root.style.setProperty("--pill-cta-px", px(lerp(20, 14, e)));
      root.style.setProperty("--pill-cta-fs", px(lerp(14, 12.5, e)));
      root.style.setProperty("--pill-pad-x", px(lerp(28, 20, e)));
      header.classList.toggle("is-compact", p >= 0.65);
    }
    /* Mobile slim pill (54px, 24px logo) — tagline stays visible (§8),
       so it shrinks to 8px instead of being hidden as in e16. */
    function applyMobile() {
      root.style.setProperty("--pill-h", "54px");
      root.style.setProperty("--pill-logo", "24px");
      root.style.setProperty("--pill-name", "17px");
      root.style.setProperty("--pill-tag", "8px");
      root.style.setProperty("--pill-tagop", "1");
      root.style.setProperty("--pill-cta-py", "8px");
      root.style.setProperty("--pill-cta-px", "13px");
      root.style.setProperty("--pill-cta-fs", "12.5px");
      root.style.setProperty("--pill-pad-x", "12px");
      header.classList.remove("is-compact");
    }
    function update() {
      var desktop = desktopMQ ? desktopMQ.matches : true;
      if (!desktop) { applyMobile(); return; }
      var p = Math.min(1, Math.max(0, (window.scrollY || 0) / 160));
      apply(p);
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    if (desktopMQ && desktopMQ.addEventListener) desktopMQ.addEventListener("change", update);
    else if (desktopMQ && desktopMQ.addListener) desktopMQ.addListener(update);
    update();

    /* ---------- Hide the pill while the footer is in view ---------- */
    var footer = document.querySelector("footer");
    var burger = document.getElementById("burger");
    var mobileMenu = document.getElementById("mobileMenu");
    function setHidden(hide) {
      header.classList.toggle("e17-hide", hide);
      if (hide && mobileMenu && mobileMenu.classList.contains("open") && burger) burger.click();
    }
    if (footer && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { setHidden(en.isIntersecting); });
      }, { threshold: 0, rootMargin: "0px 0px -4% 0px" }).observe(footer);
    }
  }

  /* ---------- Mailto forms (from js-e16.js) ---------- */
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
  /* Home final CTA ("Tell us about your brand") */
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

  /* ---------- Dashboard tabs (role=tablist, arrows + Tab) ---------- */
  var tablist = document.querySelector(".e17-dash-tabs");
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[role='tab']"));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
    function selectTab(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p, i) { if (p) p.hidden = tabs[i] !== tab; });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { selectTab(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var idx = null;
        if (e.key === "ArrowRight") idx = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") idx = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") idx = 0;
        else if (e.key === "End") idx = tabs.length - 1;
        if (idx !== null) { e.preventDefault(); selectTab(tabs[idx], true); }
      });
    });
  }

  /* ---------- Industry selector (tabs + detail panel) ---------- */
  var indList = document.querySelector(".e17-ind-cards");
  if (indList) {
    var cards = Array.prototype.slice.call(indList.querySelectorAll("[role='tab']"));
    function selectInd(card, focus) {
      cards.forEach(function (c) {
        var on = c === card;
        c.setAttribute("aria-selected", on ? "true" : "false");
        c.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(c.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) card.focus();
    }
    cards.forEach(function (card, i) {
      card.addEventListener("click", function () { selectInd(card, false); });
      card.addEventListener("keydown", function (e) {
        var idx = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") idx = (i + 1) % cards.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") idx = (i - 1 + cards.length) % cards.length;
        else if (e.key === "Home") idx = 0;
        else if (e.key === "End") idx = cards.length - 1;
        if (idx !== null) { e.preventDefault(); selectInd(cards[idx], true); }
      });
    });
  }

  /* ---------- Process rail: highlight the step in view ---------- */
  var proc = document.querySelector(".e17-proc .proc");
  if (proc && "IntersectionObserver" in window) {
    var steps = Array.prototype.slice.call(proc.querySelectorAll(".step"));
    var stepIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        steps.forEach(function (s) { s.classList.toggle("is-active", s === en.target); });
      });
    }, { threshold: 0.6 });
    steps.forEach(function (s) { stepIO.observe(s); });
    if (steps.length) steps[0].classList.add("is-active");
  }

  /* ---------- FAQ: size the Q1-open answer (js-1.js handles clicks) ---------- */
  function sizeOpenFaqs() {
    document.querySelectorAll(".faq.open .a").forEach(function (a) {
      a.style.maxHeight = a.scrollHeight + "px";
    });
  }
  sizeOpenFaqs();
  window.addEventListener("resize", sizeOpenFaqs);
  window.addEventListener("load", sizeOpenFaqs);
})();
