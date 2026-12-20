
(function(){
  "use strict";
  /* Reduced motion: leave Website 5 exactly as locked — no Lenis, no GSAP. */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof Lenis === "undefined" || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  try { initMotion(); } catch (err) {
    document.documentElement.classList.remove("gsap-on");
    if (window.console && console.warn) console.warn("Motion layer off:", err);
  }

  function initMotion(){
    var root = document.documentElement;
    root.classList.add("gsap-on");
    gsap.registerPlugin(ScrollTrigger);

    /* ---------- Lenis buttery smooth scroll, driven by GSAP's ticker ---------- */
    var coarse = window.matchMedia("(pointer: coarse)").matches;
    var lenis = coarse ? null : new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4
    });
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      (function raf(time){ lenis.raf(time); requestAnimationFrame(raf); })(performance.now());
    }
    window.__rankioLenis = lenis;

    /* In-page anchors glide with Lenis instead of jumping.
       Hash routes (#/privacy etc.) and plain "#" are left to the site. */
    document.addEventListener("click", function(e){
      var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href === "#" || href.indexOf("#/") === 0) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (!lenis) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", href);
        return;
      }
      var yBefore = window.scrollY;
      lenis.scrollTo(target, { offset: -84, duration: 1.15, easing: function(t){ return 1 - Math.pow(1 - t, 4); } });
      if (history.replaceState) history.replaceState(null, "", href);
      setTimeout(function(){
        if (Math.abs(window.scrollY - yBefore) < 12) {
          lenis.scrollTo(target, { offset: -84, immediate: true });
        }
      }, 420);
    });

    /* ---------- Count-ups, GSAP edition ----------
       The v19 counter observer holds references to the original spans.
       Swapping each span for an identical clone retires that observer
       (a detached node never intersects) so GSAP owns the number alone.
       The clone starts at the real final value — the page is never wrong
       at rest — and replays a smooth 0 -> target count on entry. */
    document.querySelectorAll("[data-count]").forEach(function(el){
      var clone = el.cloneNode(true);
      el.replaceWith(clone);
      var target = parseFloat(clone.getAttribute("data-count")) || 0;
      ScrollTrigger.create({
        trigger: clone,
        start: "top 94%",
        once: true,
        onEnter: function(){
          var obj = { v: 0 };
          clone.textContent = "0";
          gsap.to(obj, {
            v: target, duration: 1.7, ease: "power3.out",
            onUpdate: function(){ clone.textContent = Math.round(obj.v); },
            onComplete: function(){ clone.textContent = target; }
          });
        }
      });
    });

    /* ---------- Scroll-triggered reveals (GSAP + ScrollTrigger) ----------
       Destination identical to v19 (fully visible, no offset). The journey
       is GSAP's: each element keeps its natural visible state until its
       trigger line is crossed (immediateRender:false), then rises softly
       with the site's own stagger delays. Managed elements trade the .rv
       class for .gsx-rv so the v19 hidden-at-rest CSS never applies to
       them; .in is still added on completion for the signal charts and
       any v19 hook that keys off it. V3: the dashboard is managed here too
       (its old v19 entrance system was retired with js-3). */
    var delayFor = function(el){
      if (el.classList.contains("rv-d3")) return 0.18;
      if (el.classList.contains("rv-d2")) return 0.12;
      if (el.classList.contains("rv-d1")) return 0.06;
      return 0;
    };
    var pendingReveals = [];
    gsap.utils.toArray(".rv").forEach(function(el){
      /* V3: js-7 owns ALL .rv reveals, including the dashboard.
         (The old exclusion left .dash-sec elements to js-1's observer,
         which V3 removed — the whole dashboard stayed opacity:0.)
         The old .ghero/.gh-panel hero is gone; its classes no longer exist. */
      if (el.closest(".ghero") || el.closest(".gh-panel")) return;
      /* Iggy audit fix (2026-12-20): the dashboard module — including its tab
         strip — never animates. It is shown statically, so no transient
         reveal frame can smear or strike through the tabs. */
      if (el.classList.contains("dash-mod")) {
        el.classList.add("gsx-rv");
        el.classList.remove("rv");
        el.classList.add("in");
        gsap.set(el, { clearProps: "transform,opacity,visibility" });
        return;
      }
      el.classList.add("gsx-rv");
      el.classList.remove("rv");
      var tw = gsap.fromTo(el,
        { autoAlpha: 0, y: 32 },
        { autoAlpha: 1, y: 0, duration: 1.2, delay: delayFor(el), ease: "power3.out",
          immediateRender: false,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onComplete: function(){
            el.classList.add("in");
            gsap.set(el, { clearProps: "transform,opacity,visibility" });
          }
        });
      pendingReveals.push({ el: el, tw: tw, seenAt: 0 });
    });

    /* ---------- Reveal fail-safe (the v19 guarantee, kept) ----------
       v19's own reveal system force-showed every element after
       1600ms so content could never stay hidden. This watchdog gives
       the GSAP layer the same guarantee without cutting a playing
       animation short: a managed element that has sat in (or above)
       the reveal zone for 1.4s with its tween still unstarted — a
       missed trigger after a fast anchor glide, a restored scroll
       position, a refresh race — is snapped to its final state, and
       an element already scrolled past unfired is completed so a
       scroll back up never meets a blank. Elements below the fold
       keep their triggers untouched; the sweep retires itself once
       every reveal has completed, and in any case after 30s. */
    var sweepTimer = setInterval(function(){
      if (!pendingReveals.length) { clearInterval(sweepTimer); return; }
      var vh = window.innerHeight || 0, now = Date.now();
      for (var i = pendingReveals.length - 1; i >= 0; i--){
        var p = pendingReveals[i];
        if (p.el.classList.contains("in")) { pendingReveals.splice(i, 1); continue; }
        if (!p.tw || p.tw.progress() > 0) { continue; }
        var r = p.el.getBoundingClientRect();
        if (r.bottom <= -80) {
          p.tw.kill();
          p.el.classList.add("in");
          gsap.set(p.el, { clearProps: "transform,opacity,visibility" });
          pendingReveals.splice(i, 1);
        } else if (r.top < vh * 0.98) {
          if (!p.seenAt) { p.seenAt = now; }
          else if (now - p.seenAt > 1400) {
            p.tw.kill();
            p.el.classList.add("in");
            gsap.set(p.el, { clearProps: "transform,opacity,visibility" });
            pendingReveals.splice(i, 1);
          }
        } else {
          p.seenAt = 0;
        }
      }
    }, 450);
    setTimeout(function(){ clearInterval(sweepTimer); }, 30000);

    /* Section headings get a hair more presence: a gentle rise on the
       heading itself when its block enters (rides on top of .rv where
       present, harmless where not). */
    gsap.utils.toArray(".sec-head h2").forEach(function(h){
      if (h.closest(".ghero")) return;
      gsap.fromTo(h, { y: 18 }, {
        y: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: h, start: "top 90%", once: true }
      });
    });

    /* ---------- Subtle parallax (scrubbed, small distances, classy) ---------- */
    var plx = function(sel, yFrom, yTo){
      gsap.utils.toArray(sel).forEach(function(el){
        gsap.fromTo(el, { y: yFrom }, {
          y: yTo, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.2 }
        });
      });
    };
    plx(".sig-visual", 10, -10);          /* signal charts drift a touch slower */
    plx(".manifesto .big", 12, -12);      /* manifesto line floats gently */
    plx(".audit-banner-mascot", 14, -8); /* CTA cheetah eases against scroll */

    /* Fonts and images shift layout; refresh triggers once all is in. */
    window.addEventListener("load", function(){ ScrollTrigger.refresh(); });
    setTimeout(function(){ ScrollTrigger.refresh(); }, 700);
  }
})();
