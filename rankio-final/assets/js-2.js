
(function(){
"use strict";
var miReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(miReduced) return; /* reduced motion: no wind-up, shake or pop delays — native behaviour only */

/* P2 anticipation — primary CTA press: a 60–80ms micro wind-up on the
   button itself, then the normal anchor navigation proceeds. The
   action is never delayed beyond that window. */
var ctas = document.querySelectorAll('a.btn[href="#audit"], a.audit-banner-btn[href="#audit"], a.hero-cta[href="#audit"], a.sticky-cta[href="#audit"]');
ctas.forEach(function(a){
  a.addEventListener("click", function(e){
    if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    a.classList.add("mi-windup");
    setTimeout(function(){
      a.classList.remove("mi-windup");
      window.location.hash = "audit";
    }, 70);
  });
});

/* P10 — audit form: invalid fields shake once (alongside the existing
   inline errors); a valid submit morphs the button to a check state
   while the existing mailto flow and confirmation message run. This
   listener is registered after the main form handler, so validation
   state (aria-invalid) is already set when it runs. */
var auditForm = document.getElementById("auditForm");
var auditSubmit = document.getElementById("auditSubmit");
if(auditForm && auditSubmit){
  auditForm.addEventListener("submit", function(){
    var invalid = auditForm.querySelectorAll('[aria-invalid="true"]');
    if(invalid.length){
      invalid.forEach(function(inp){
        inp.classList.remove("mi-shake");
        void inp.offsetWidth;
        inp.classList.add("mi-shake");
        setTimeout(function(){ inp.classList.remove("mi-shake"); }, 380);
      });
      return;
    }
    auditSubmit.classList.add("mi-success");
    auditSubmit.innerHTML = "&#10003; Request ready";
    setTimeout(function(){ auditSubmit.classList.remove("mi-success"); }, 1700);
  });
}
var newsForm2 = document.getElementById("newsForm");
var newsSubmit2 = document.getElementById("newsSubmit");
var newsEmail2 = document.getElementById("newsEmail");
if(newsForm2 && newsSubmit2 && newsEmail2){
  newsForm2.addEventListener("submit", function(){
    if(newsEmail2.getAttribute("aria-invalid") === "true"){
      newsEmail2.classList.remove("mi-shake");
      void newsEmail2.offsetWidth;
      newsEmail2.classList.add("mi-shake");
      setTimeout(function(){ newsEmail2.classList.remove("mi-shake"); }, 380);
      return;
    }
    newsSubmit2.classList.add("mi-success");
    newsSubmit2.textContent = "\u2713 Check your email app";
    setTimeout(function(){ newsSubmit2.classList.remove("mi-success"); }, 1700);
  });
}

/* P8 secondary action — the estimator total pops in sync as the
   sliders change its value (the count itself is animated by the
   existing estimator code). */
var calcTotal = document.getElementById("calcTotal");
if(calcTotal){
  var popQueued = false;
  ["rVis","rConv","rVal","rLift","rSpend","rRoas"].forEach(function(id){
    var s = document.getElementById(id);
    if(!s) return;
    s.addEventListener("input", function(){
      if(popQueued) return;
      popQueued = true;
      requestAnimationFrame(function(){
        popQueued = false;
        calcTotal.classList.remove("mi-pop");
        void calcTotal.offsetWidth;
        calcTotal.classList.add("mi-pop");
      });
    });
  });
}

/* P10 — chip and plan-card selections pop visibly on press. */
document.querySelectorAll(".chip, .plan").forEach(function(el){
  el.addEventListener("click", function(){
    el.classList.remove("mi-pop");
    void el.offsetWidth;
    el.classList.add("mi-pop");
    setTimeout(function(){ el.classList.remove("mi-pop"); }, 340);
  });
});
})();
