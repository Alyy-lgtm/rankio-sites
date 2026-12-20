/* RANKIO pin-staging interactions — reveal-on-scroll, plans carousel, burger, newsletter (mailto). */
(function(){
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- mobile menu (same pattern as r18: audit CTA lives in the menu card, never the header) ---- */
  var burger = document.getElementById("burger"),
      menu = document.getElementById("mobileMenu");
  if (burger && menu) {
    var I = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    var X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    burger.addEventListener("click", function(e){
      e.stopPropagation();
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      burger.innerHTML = open ? X : I;
    });
    document.addEventListener("click", function(e){
      if (menu.classList.contains("open") && !menu.contains(e.target) && e.target !== burger) {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded","false");
        burger.innerHTML = I;
      }
    });
    document.addEventListener("keydown", function(e){
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded","false");
        burger.innerHTML = I;
        burger.focus();
      }
    });
  }

  /* ---- glide-up reveals (the reference's smooth scroll motion) ---- */
  var revealEls = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* ---- plans carousel: highlight cycles like the reference (Tokko ~7.5s -> Ellize ~9.6s) ---- */
  var grid = document.getElementById("planGrid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".plan"));
    var prevBtn = document.getElementById("carPrev"),
        nextBtn = document.getElementById("carNext");
    var active = 1, timer = null; /* start on Growth (middle), like Tokko in the reference */
    function show(i){
      active = (i + cards.length) % cards.length;
      cards.forEach(function(c, k){
        c.classList.toggle("active", k === active);
        c.setAttribute("aria-current", k === active ? "true" : "false");
      });
    }
    function restart(){
      if (timer) clearInterval(timer);
      if (!reduceMotion) timer = setInterval(function(){ show(active + 1); }, 2600);
    }
    function step(d){ show(active + d); restart(); }
    if (prevBtn) prevBtn.addEventListener("click", function(){ step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function(){ step(1); });
    grid.addEventListener("mouseenter", function(){ if (timer) clearInterval(timer); });
    grid.addEventListener("mouseleave", restart);
    grid.addEventListener("focusin", function(){ if (timer) clearInterval(timer); });
    grid.addEventListener("focusout", restart);
    show(active);
    restart();
  }

  /* ---- newsletter (r18 honest mailto pattern, same strings) ---- */
  var form = document.getElementById("newsForm"),
      emailEl = document.getElementById("newsEmail"),
      errEl = document.getElementById("err-newsEmail"),
      okEl = document.getElementById("newsOk"),
      submitBtn = document.getElementById("newsSubmit");
  if (form && emailEl) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function checkEmail(){
      var v = emailEl.value.trim();
      if (!v) return "Please add your email address.";
      return emailRe.test(v) ? "" : "That email address doesn't look complete — check it and try again.";
    }
    emailEl.addEventListener("input", function(){
      if (emailEl.getAttribute("aria-invalid") === "true") {
        var m = checkEmail();
        errEl.textContent = m;
        emailEl.setAttribute("aria-invalid", m ? "true" : "false");
      }
    });
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var msg = checkEmail();
      errEl.textContent = msg;
      emailEl.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) { emailEl.focus(); return; }
      var em = emailEl.value.trim();
      okEl.innerHTML = "<strong>Almost done.</strong> Your email app will open with your subscribe request pre-filled — just press send there.";
      submitBtn.disabled = true;
      setTimeout(function(){ submitBtn.disabled = false; }, 1600);
      var a = document.createElement("a");
      a.href = "mailto:hello@rankio.agency?subject=" + encodeURIComponent("Newsletter subscribe") +
               "&body=" + encodeURIComponent("Please subscribe this email address to the RANKIO newsletter:\n" + em);
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }
})();
