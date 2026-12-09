
/* === W5K — HERO 3D STAGE ENGINE =====================================
   Feeds the stage's CSS variables only (transforms via custom
   properties; no layout, no paint work). One rAF loop combines:
   a slow idle drift (10–14s phases, front cards counter-drifting),
   a lerped pointer lean (fine pointers only, max ±3deg, damped to
   near-zero while the pointer is over the dashboard or any control),
   depth-proportioned layer parallax, and a tiny back-plane-only
   scroll settle. The loop pauses when the hero is off-screen or
   the tab is hidden. Reduced motion: nothing here runs — the CSS
   stage pose stands as a static frame. ============================ */
(function(){
"use strict";
var stage = document.getElementById("heroStage");
if(!stage) return;
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
/* the stage now lives in the dashboard section below the hero —
   lean and visibility tracking follow it there */
var hero = (stage.closest && stage.closest("section")) || document.getElementById("top");
var finePointer = window.matchMedia("(pointer: fine)").matches;

/* entrance hand-over: once the CSS assembly has settled, drop the
   entrance animations and will-change so the variable-driven
   transforms own the stage from here on */
setTimeout(function(){ stage.classList.add("stage-live"); }, 1250);

var px = 0, py = 0;          /* pointer target, -1..1 */
var damp = 1;                 /* 1 = full lean, ~0.06 over controls */
var dampTarget = 1;
var curRX = 0, curRY = 0;     /* lerped stage rotation */
var scrollShift = 0;          /* back-plane scroll settle, 0..12px */
var heroVisible = true, tabVisible = !document.hidden, rafId = null;

if(finePointer && hero){
  hero.addEventListener("pointermove", function(e){
    var r = hero.getBoundingClientRect();
    if(r.width < 1 || r.height < 1) return;
    px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
    py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
    var over = e.target && e.target.closest ? e.target.closest("#dash, a, button, input, select, textarea, [role='button']") : null;
    dampTarget = over ? 0.06 : 1;
  }, {passive:true});
  hero.addEventListener("pointerleave", function(){ px = 0; py = 0; dampTarget = 1; });
}
window.addEventListener("scroll", function(){
  if(!hero) return;
  var r = hero.getBoundingClientRect();
  var gone = Math.max(0, -r.top);
  scrollShift = Math.min(12, gone * 0.035);
}, {passive:true});

function frame(now){
  rafId = null;
  var t = now / 1000;
  damp += (dampTarget - damp) * 0.07;
  /* idle drift: ±0.5deg / ±4px on 10–14s phases */
  var idleRX = Math.sin(t * (Math.PI * 2 / 12.5)) * 0.5;
  var idleRY = Math.cos(t * (Math.PI * 2 / 11)) * 0.5;
  var idleY  = Math.sin(t * (Math.PI * 2 / 13.5)) * 4;
  var targetRX = idleRX + (-py * 3) * damp;
  var targetRY = idleRY + (px * 3) * damp;
  curRX += (targetRX - curRX) * 0.06;
  curRY += (targetRY - curRY) * 0.06;
  var s = stage.style;
  s.setProperty("--srx", curRX.toFixed(3) + "deg");
  s.setProperty("--sry", curRY.toFixed(3) + "deg");
  s.setProperty("--sty", idleY.toFixed(2) + "px");
  /* layer parallax, depth-proportioned: back least, front most */
  s.setProperty("--bkx", (-px * 3 * damp).toFixed(2) + "px");
  s.setProperty("--bky", ((-py * 2 * damp) + scrollShift).toFixed(2) + "px");
  s.setProperty("--dbtx", (px * 4 * damp).toFixed(2) + "px");
  s.setProperty("--dbty", (py * 3 * damp).toFixed(2) + "px");
  s.setProperty("--flx", (curRY * 1.6).toFixed(2) + "px");
  /* front cards counter-drift at their own phases so depth breathes */
  s.setProperty("--f1x", (px * 9 * damp).toFixed(2) + "px");
  s.setProperty("--f1y", ((py * 6 * damp) + Math.sin(t * (Math.PI * 2 / 9) + 1.3) * 3).toFixed(2) + "px");
  s.setProperty("--f2x", (px * 11 * damp).toFixed(2) + "px");
  s.setProperty("--f2y", ((py * 7 * damp) + Math.cos(t * (Math.PI * 2 / 10.5)) * 3).toFixed(2) + "px");
  if(heroVisible && tabVisible) rafId = requestAnimationFrame(frame);
}
function kick(){
  if(rafId === null && heroVisible && tabVisible) rafId = requestAnimationFrame(frame);
}
if("IntersectionObserver" in window && hero){
  new IntersectionObserver(function(es){
    es.forEach(function(e){ heroVisible = e.isIntersecting; });
    kick();
  }, {threshold: 0.02}).observe(hero);
}
document.addEventListener("visibilitychange", function(){
  tabVisible = !document.hidden;
  kick();
});
kick();
})();

/* === HERO ENTRANCE REPLAY — the hero's pop sequence plays again
   every time the hero comes back into view. The page-load play
   (CSS animations, already running) counts as the first trigger.
   When the hero has fully left the viewport, .gh-reset parks the
   animations off-screen; when it returns past 35% visibility the
   class is lifted after a reflow, restarting the whole sequence
   in one synchronous step so no frame can flash half-shown.
   Partial views never re-trigger. Reduced motion: nothing runs,
   the composed hero stands static. ============================ */
(function(){
  var panel = document.querySelector(".gh-panel");
  var box = document.getElementById("top");
  if(!panel || !box) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(!("IntersectionObserver" in window)) return;
  var armed = false;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting && e.intersectionRatio >= 0.35){
        if(armed){
          armed = false;
          void panel.offsetWidth; /* restart the animations from zero */
          panel.classList.remove("gh-reset");
        }
      } else if(!e.isIntersecting){
        if(!armed){ armed = true; panel.classList.add("gh-reset"); }
      }
    });
  }, {threshold: [0, 0.35]});
  io.observe(box);
})();

/* === DASHBOARD POP-UP ENTRANCE — once, when the dashboard stage
   scrolls into view (threshold 0.25; immediately if it is already
   on screen at load). The hidden pre-state is armed from here
   only, so without JS or an observer the dashboard is simply
   visible; a visibility-aware fail-safe guarantees it can never
   stay hidden. Internal step animation and controls untouched. == */
(function(){
  var stage = document.getElementById("heroStage");
  if(!stage) return;
  var box = stage.parentElement; /* .stage-persp */
  if(!box) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(!("IntersectionObserver" in window)) return;
  box.classList.add("dpop-arm");
  var done = false;
  function play(){
    if(done) return;
    done = true;
    box.classList.add("dpop-in");
    setTimeout(function(){
      box.classList.remove("dpop-arm");
      box.classList.remove("dpop-in");
    }, 1250);
  }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ play(); io.disconnect(); } });
  }, {threshold: 0.25});
  io.observe(box);
  /* fail-safe: the pre-state is only a brief guard for the
     already-on-screen-at-load case, so it is released after
     600ms whatever happens — the dashboard can never sit hidden,
     and whenever the observer fires (before or after the
     release) the pop still plays from the animation's own
     keyframes. */
  setTimeout(function(){ if(!done) box.classList.remove("dpop-arm"); }, 600);
})();
