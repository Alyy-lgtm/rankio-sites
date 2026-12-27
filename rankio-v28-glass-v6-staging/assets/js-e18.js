/* RANKIO e18 — shell + forms.
   Shell: dark pill header driver (direct scroll mapping 76px -> 48px
   desktop only; mobile fixed 66px pill, tagline stays visible) +
   hide-at-footer (pill slides away while the footer is in view, never
   overlaps it; menu-open guard closes the menu first) + mailto forms
   (validate, then open the visitor's email app pre-filled; nothing is
   sent until they press send there, never a false success).
   Forms: service-page audit CTAs (form.e16-audit-form), process-page
   audit form (#procAuditForm, name/email/URL/budget-select).
   FAQ: Q1 opens by default (exclusive-open clicks live in js-1.js).
   All keyboard + touch accessible, content readable with motion off. */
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
    /* Mobile fixed 66px pill — tagline stays visible, so it shrinks
       to 9px instead of being hidden. */
    function applyMobile() {
      root.style.setProperty("--pill-h", "66px");
      root.style.setProperty("--pill-logo", "30px");
      root.style.setProperty("--pill-name", "19px");
      root.style.setProperty("--pill-tag", "9px");
      root.style.setProperty("--pill-tagop", "1");
      root.style.setProperty("--pill-cta-py", "8px");
      root.style.setProperty("--pill-cta-px", "13px");
      root.style.setProperty("--pill-cta-fs", "12.5px");
      root.style.setProperty("--pill-pad-x", "16px");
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
      header.classList.toggle("e18-hide", hide);
      if (hide && mobileMenu && mobileMenu.classList.contains("open") && burger) burger.click();
    }
    if (footer && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { setHidden(en.isIntersecting); });
      }, { threshold: 0, rootMargin: "0px 0px -4% 0px" }).observe(footer);
    }
  }

  /* ---------- Mailto forms (service-page audit CTAs) ---------- */
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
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

  /* ---------- Process page audit form (#procAuditForm) ----------
     Same honest mailto pattern as the audit page (#auditForm in
     js-1.js): per-field validation with inline errors, error summary,
     then the email app opens pre-filled. Nothing is sent
     automatically; no fake success message. */
  var procForm = document.getElementById("procAuditForm");
  if (procForm) {
    var errSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>';
    var pName = document.getElementById("pName"), pEmail = document.getElementById("pEmail"),
        pSite = document.getElementById("pSite"), pBudget = document.getElementById("pBudget");
    var eName = document.getElementById("err-pName"), eEmail = document.getElementById("err-pEmail"),
        eSite = document.getElementById("err-pSite");
    var procOk = document.getElementById("procOk"), procSummary = document.getElementById("procSummary"),
        procSubmit = document.getElementById("procSubmit");
    function setErr(input, errEl, msg) {
      if (!input || !errEl) return;
      if (msg) { errEl.innerHTML = errSvg + "<span>" + msg + "</span>"; errEl.hidden = false; input.setAttribute("aria-invalid", "true"); }
      else { errEl.hidden = true; errEl.textContent = ""; input.removeAttribute("aria-invalid"); }
    }
    function checkName() { var v = pName.value.trim(); return v.length >= 2 ? "" : "Please add your name."; }
    function checkEmail() {
      var v = pEmail.value.trim();
      if (!v) return "Please add your work email.";
      return emailRe.test(v) ? "" : "That email address doesn't look complete — check it and try again.";
    }
    function validSite(v) {
      var t = v.trim(); if (!t) return false;
      try { var u = new URL(/^https?:\/\//i.test(t) ? t : "https://" + t); return u.hostname.indexOf(".") > 0 && u.hostname.indexOf(" ") < 0; }
      catch (e) { return false; }
    }
    function checkSite() { return validSite(pSite.value) ? "" : "Please add your website address, like yourwebsite.com."; }
    function bindLive(input, errEl, check) {
      if (!input) return;
      input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") setErr(input, errEl, check()); });
      input.addEventListener("blur", function () { if (input.value.trim()) setErr(input, errEl, check()); });
    }
    bindLive(pName, eName, checkName); bindLive(pEmail, eEmail, checkEmail); bindLive(pSite, eSite, checkSite);
    procForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var checks = [[pName, eName, checkName(), "pName"], [pEmail, eEmail, checkEmail(), "pEmail"], [pSite, eSite, checkSite(), "pSite"]];
      var errs = [];
      checks.forEach(function (c) { setErr(c[0], c[1], c[2]); if (c[2]) errs.push(c); });
      if (errs.length) {
        if (procSummary) {
          procSummary.innerHTML = "<b>Please fix " + (errs.length === 1 ? "this field" : errs.length + " fields") + " and try again:</b><ul>" +
            errs.map(function (c) { return '<li><a href="#' + c[3] + '">' + c[2] + "</a></li>"; }).join("") + "</ul>";
          procSummary.classList.add("show");
          procSummary.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", function (ev) {
              ev.preventDefault();
              var t = document.getElementById(a.getAttribute("href").slice(1));
              if (t) { t.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" }); t.focus({ preventScroll: true }); }
            });
          });
          procSummary.focus();
        }
        return;
      }
      if (procSummary) { procSummary.classList.remove("show"); procSummary.innerHTML = ""; }
      var name = pName.value.trim(), email = pEmail.value.trim(), site = pSite.value.trim(),
          bud = pBudget ? pBudget.value : "";
      var summary = "Free Audit Request — RANKIO\nName: " + name + "\nEmail: " + email + "\nWebsite: " + site +
        "\nMonthly budget range: " + (bud || "Not specified");
      if (procOk) {
        procOk.classList.remove("err");
        procOk.classList.add("show");
        procOk.innerHTML = "<strong>Request ready, " + name.split(" ")[0] + ".</strong> Your email app will open with everything pre-filled — just press send there, and your audit will be prepared within 48 hours.";
      }
      var original = procSubmit ? procSubmit.innerHTML : "";
      if (procSubmit) { procSubmit.disabled = true; procSubmit.innerHTML = "Opening your email app…"; }
      setTimeout(function () { if (procSubmit) { procSubmit.disabled = false; procSubmit.innerHTML = original; } }, 1600);
      var mail = document.createElement("a");
      mail.href = "mailto:hello@rankio.agency?subject=" + encodeURIComponent("Free Audit Request — " + site) +
        "&body=" + encodeURIComponent(summary + "\n\nPlease send my free SEO and Meta Ads audit.");
      mail.style.display = "none";
      document.body.appendChild(mail);
      mail.click();
      document.body.removeChild(mail);
    });
  }

  /* ---------- FAQ: Q1 open by default, sized (js-1.js handles clicks) ---------- */
  function sizeOpenFaqs() {
    document.querySelectorAll(".faq.open .a").forEach(function (a) {
      a.style.maxHeight = a.scrollHeight + "px";
    });
  }
  var firstFaq = document.querySelector(".faq-list .faq, #faq .faq");
  if (firstFaq && !document.querySelector(".faq.open")) {
    firstFaq.classList.add("open");
    var q = firstFaq.querySelector(".q");
    if (q) q.setAttribute("aria-expanded", "true");
  }
  sizeOpenFaqs();
  window.addEventListener("resize", sizeOpenFaqs);
  window.addEventListener("load", sizeOpenFaqs);
})();
