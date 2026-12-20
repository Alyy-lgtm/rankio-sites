/* RANKIO V3 — js-8: interactions added in Phase 02+03.
   - Services dropdown (accessible: keyboard, Escape, focus management)
   - Hero 2.5D parallax (web5new .gh-panel mascot; the old .v3-hero block below
     is retired — it no-ops when no .v3-hero scene exists)
   - SEO demo: animated search query + illustrative result preview
   - Meta demo: creative-variant switching
   - Dashboard: 6-module tabs + per-step detail card + replay
   - Industry selector tabs
   Owns nothing that js-1/js-7 own (.rv reveals and [data-count]
   counters belong to js-7; the dashboard 5-step loop stays in js-1). */
(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- §08 Services dropdown ---------- */
(function(){
  var drop = document.querySelector(".nav-drop");
  if(!drop) return;
  var btn = drop.querySelector(".nav-drop-btn");
  var menu = drop.querySelector(".nav-drop-menu");
  var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
  function open(){ drop.classList.add("open"); btn.setAttribute("aria-expanded","true"); }
  function close(refocus){
    if(!drop.classList.contains("open")) return;
    drop.classList.remove("open"); btn.setAttribute("aria-expanded","false");
    if(refocus) btn.focus();
  }
  btn.addEventListener("click", function(e){
    e.stopPropagation();
    if(drop.classList.contains("open")){ close(false); } else { open(); }
  });
  btn.addEventListener("keydown", function(e){
    if(e.key === "ArrowDown" || e.key === "Enter" || e.key === " "){
      e.preventDefault(); open(); if(links[0]) links[0].focus();
    } else if(e.key === "Escape"){ close(true); }
  });
  menu.addEventListener("keydown", function(e){
    var i = links.indexOf(document.activeElement);
    if(e.key === "Escape"){ e.preventDefault(); close(true); }
    else if(e.key === "ArrowDown"){ e.preventDefault(); links[(i+1)%links.length].focus(); }
    else if(e.key === "ArrowUp"){ e.preventDefault(); links[(i-1+links.length)%links.length].focus(); }
    else if(e.key === "Tab" && !e.shiftKey && i === links.length-1){ close(false); }
  });
  document.addEventListener("click", function(e){
    if(!drop.contains(e.target)) close(false);
  });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape") close(false);
  });
})();

/* ---------- web5new hero 2.5D parallax (pointer depth on the mascot) ----------
   The V3 hero is gone; the web5new hero (.gh-panel) gets the same gentle
   pointer parallax the old hero had: mascot drifts against the headline. */
(function(){
  var panel = document.querySelector(".gh-panel");
  if(!panel || reduced) return;
  var mascot = panel.querySelector(".gh-chev-port");
  var content = panel.querySelector(".gh-content");
  var frame = 0;
  panel.addEventListener("pointermove", function(event){
    var rect = panel.getBoundingClientRect();
    var x = (event.clientX - rect.left) / rect.width - 0.5;
    var y = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(function(){
      if(mascot) mascot.style.transform = "translate3d(" + (x*-8) + "px," + (y*-6) + "px,0)";
      if(content) content.style.transform = "translate3d(" + (x*5) + "px," + (y*4) + "px,0)";
    });
  });
  panel.addEventListener("pointerleave", function(){
    if(mascot) mascot.style.transform = "";
    if(content) content.style.transform = "";
  });
})();

/* ---------- §09/§18 hero 2.5D parallax (breathing + pointer depth) ---------- */
(function(){
  var scene = document.querySelector(".v3-hero .hero__scene");
  if(!scene || reduced) return;
  var depth = scene.querySelectorAll("[data-depth]");
  var mascot = scene.querySelector(".hero__mascot");
  var frame = 0;
  function resetPosition(){
    depth.forEach(function(item){ item.style.transform = ""; });
  }
  scene.addEventListener("pointermove", function(event){
    var rect = scene.getBoundingClientRect();
    var x = (event.clientX - rect.left) / rect.width - 0.5;
    var y = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(function(){
      depth.forEach(function(item){
        var d = parseFloat(item.getAttribute("data-depth")) || 10;
        item.style.transform = "translate3d(" + (x*d) + "px," + (y*d) + "px,0)";
      });
      if(mascot) mascot.style.transform = "translate3d(" + (x*-6) + "px," + (y*-4) + "px,0)";
    });
  });
  scene.addEventListener("pointerleave", function(){
    resetPosition();
    if(mascot) mascot.style.transform = "";
  });
})();

/* ---------- §11 SEO demo: typed query + illustrative results ----------
   Generalised to run on any page that carries a query/results pair:
   homepage (#seoQueryText / #seoResults) and services page
   (#seoQueryTextSvc / #seoResultsSvc). Same queries, same labelling. */
function initSeoDemo(qId, rId){
  var qEl = document.getElementById(qId);
  var rEl = document.getElementById(rId);
  if(!qEl || !rEl) return;
  var QUERIES = [
    { q: "plumber near me",
      results: [
        { url: "example-plumbing.com", title: "Example Plumbing Co. — 24/7 local plumbers", snip: "Same-day call-outs, fixed quotes and a local team you can actually reach. Book online or call.", top: true },
        { url: "example-plumbing.com/services", title: "Emergency plumbing & boiler repair", snip: "What we fix, what it costs, and how fast we can get to you." },
        { url: "example-plumbing.com/areas", title: "Areas we cover — Example Town & nearby", snip: "Local service areas, response times and booking slots." }
      ]},
    { q: "best running shoes for flat feet",
      results: [
        { url: "example-store.com", title: "Example Store — Running shoes for flat feet", snip: "Supportive fits, tried and compared. Free 30-day returns if they are not right.", top: true },
        { url: "example-store.com/guides", title: "How to choose running shoes — buying guide", snip: "Arch support, fit and what actually matters for flat feet." },
        { url: "example-store.com/shoes", title: "Shop running shoes — Example Store", snip: "The full range, with honest sizing notes on every pair." }
      ]},
    { q: "how much does a new website cost",
      results: [
        { url: "example-agency.com", title: "What a new website costs — plain answer", snip: "What affects the price, what is included, and what to ask before you pay.", top: true },
        { url: "example-agency.com/services", title: "Website design & SEO — Example Agency", snip: "Design, search visibility and reporting in one plan." },
        { url: "example-agency.com/pricing", title: "Pricing — Example Agency", snip: "Clear starting prices and what changes the quote." }
      ]}
  ];
  var qi = 0, ci = 0, timer = null, visible = true;
  function renderResults(res){
    rEl.innerHTML = res.map(function(r){
      return '<li class="seo-result' + (r.top ? ' is-top' : '') + '">' +
        '<span class="r-url">' + r.url + '</span>' +
        '<div class="r-title">' + r.title + (r.top ? '<span class="r-tag">Illustrative</span>' : '') + '</div>' +
        '<p class="r-snip">' + r.snip + '</p></li>';
    }).join("");
  }
  function typeStep(){
    if(!visible) return;
    var cur = QUERIES[qi];
    if(ci <= cur.q.length){
      qEl.textContent = cur.q.slice(0, ci);
      ci++;
      timer = setTimeout(typeStep, reduced ? 0 : 55);
    } else {
      renderResults(cur.results);
      timer = setTimeout(function(){
        qi = (qi + 1) % QUERIES.length; ci = 0;
        rEl.innerHTML = "";
        typeStep();
      }, reduced ? 0 : 5200);
    }
  }
  if(reduced){
    qEl.textContent = QUERIES[0].q;
    renderResults(QUERIES[0].results);
    return;
  }
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting && !timer){ visible = true; typeStep(); }
        else if(!e.isIntersecting){ visible = false; if(timer){ clearTimeout(timer); timer = null; } }
      });
    }, { threshold: 0.1 }).observe(qEl.closest(".v3-demo"));
  } else { typeStep(); }
}
initSeoDemo("seoQueryText", "seoResults");
initSeoDemo("seoQueryTextSvc", "seoResultsSvc");

/* ---------- §12 Meta demo: creative-variant switching ---------- */
(function(){
  var visual = document.getElementById("metaVisual");
  if(!visual) return;
  var kicker = document.getElementById("metaKicker");
  var headline = document.getElementById("metaHeadline");
  var sub = document.getElementById("metaSub");
  var copy = document.getElementById("metaCopy");
  var cta = document.getElementById("metaCta");
  var VARIANTS = {
    a: { cls: "pa-a", kicker: "Limited offer", headline: "20% off your first order",
         sub: "New-season styles, ready to ship.",
         copy: "Example Store — new-season collection now live. Shop the drop before it sells out.",
         cta: "Shop now" },
    b: { cls: "pa-b", kicker: "Everyday essentials", headline: "Made to be worn daily",
         sub: "Built for real life, not the shelf.",
         copy: "Example Store — everyday essentials, made to last. See why customers come back.",
         cta: "See the collection" },
    c: { cls: "pa-c", kicker: "Shop with confidence", headline: "Try it. Love it. Keep it.",
         sub: "Free 30-day returns, no questions asked.",
         copy: "Example Store — order today, change your mind later. Returns are always free.",
         cta: "Shop with confidence" }
  };
  var btns = Array.prototype.slice.call(document.querySelectorAll(".meta-variants button"));
  btns.forEach(function(b){
    b.addEventListener("click", function(){
      var v = VARIANTS[b.getAttribute("data-variant")];
      if(!v) return;
      visual.classList.remove("pa-a","pa-b","pa-c");
      visual.classList.add(v.cls);
      kicker.textContent = v.kicker;
      headline.textContent = v.headline;
      sub.textContent = v.sub;
      copy.textContent = v.copy;
      cta.textContent = v.cta;
      btns.forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    });
  });
})();

/* ---------- §14/§15 dashboard: per-step detail + module tabs + replay ---------- */
/* Detail copy per §15 (the dashboard's 5-step loop IS the §15 journey). */
var DASH_STEPS = {
  1: { title: "Measure — Where You Stand",
       text: "We review your website, search visibility, campaigns and existing tracking to understand where you stand." },
  2: { title: "Find the Gap — What Matters First",
       text: "We identify the issues and missed opportunities that deserve attention first." },
  3: { title: "Plan — Your Roadmap",
       text: "You receive a prioritised roadmap covering the work, timeline and responsibilities." },
  4: { title: "Create — Work in Progress",
       text: "Our specialists implement technical improvements, develop content and launch agreed campaign work." },
  5: { title: "Re-measure — Fresh Check",
       text: "We review the evidence, explain what changed and decide what to improve next." }
};
window.rankioDashStep = function(n){
  var t = document.getElementById("dashDetailTitle");
  var x = document.getElementById("dashDetailText");
  var d = DASH_STEPS[n] || DASH_STEPS[5];
  if(t) t.textContent = d.title;
  if(x) x.textContent = d.text;
};
(function(){
  var dash = document.getElementById("dash");
  if(!dash) return;
  var tabs = Array.prototype.slice.call(dash.querySelectorAll(".dash-mod-tab"));
  var panels = {};
  tabs.forEach(function(t){ panels[t.getAttribute("data-module")] = document.getElementById("mod-" + t.getAttribute("data-module")); });
  var pauseBtn = document.getElementById("flowPause");
  function pauseLoopIfPlaying(){
    /* js-1 owns the loop; pressing Pause (when it reads "Pause") stops it. */
    if(pauseBtn && pauseBtn.getAttribute("aria-pressed") === "false"){ pauseBtn.click(); }
  }
  function select(tab, focus){
    tabs.forEach(function(t){
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = panels[t.getAttribute("data-module")];
      if(p) p.hidden = !on;
    });
    if(tab.getAttribute("data-module") !== "overview") pauseLoopIfPlaying();
    if(focus) tab.focus();
  }
  tabs.forEach(function(t, i){
    t.addEventListener("click", function(){ select(t, false); });
    t.addEventListener("keydown", function(e){
      var j = null;
      if(e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if(e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if(e.key === "Home") j = 0;
      else if(e.key === "End") j = tabs.length - 1;
      if(j !== null){ e.preventDefault(); select(tabs[j], true); }
    });
  });
  /* Replay: restart the 5-step loop from step 1 (via js-1's Play button). */
  var replay = document.getElementById("dashReplay");
  if(replay){
    replay.addEventListener("click", function(){
      select(tabs[0], false);
      if(pauseBtn && pauseBtn.getAttribute("aria-pressed") === "true"){ pauseBtn.click(); }
      else if(pauseBtn){ pauseBtn.click(); pauseBtn.click(); }
    });
  }
})();

/* ---------- §16 industry selector ---------- */
(function(){
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ind-tab"));
  if(!tabs.length) return;
  function select(tab, focus){
    tabs.forEach(function(t){
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById("ind-" + t.getAttribute("data-ind"));
      if(p) p.hidden = !on;
    });
    if(focus) tab.focus();
  }
  tabs.forEach(function(t, i){
    t.addEventListener("click", function(){ select(t, false); });
    t.addEventListener("keydown", function(e){
      var j = null;
      if(e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if(e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if(e.key === "Home") j = 0;
      else if(e.key === "End") j = tabs.length - 1;
      if(j !== null){ e.preventDefault(); select(tabs[j], true); }
    });
  });
})();
})();
