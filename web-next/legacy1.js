
(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Legal pages router — #/privacy and #/terms are their own pages: the
   whole home view is replaced (never scrolled to), with their own back
   link, their own title, and browser Back returning home. */
var homeTitle=document.title;
var pageViews={privacy:document.getElementById("page-privacy"),terms:document.getElementById("page-terms")};
pageViews.cookies=pageViews.privacy;
var prevRoute="", lastFocus=null;
function currentRoute(){
  var h=window.location.hash;
  if(h==="#/privacy")return "privacy";
  if(h==="#/cookies")return "cookies";
  if(h==="#/terms")return "terms";
  return "";
}
function applyRoute(){
  var r=currentRoute();
  if(r===prevRoute)return;
  var wasPage=!!prevRoute;
  prevRoute=r;
  pageViews.privacy.hidden=!(r==="privacy"||r==="cookies");
  pageViews.terms.hidden=(r!=="terms");
  document.body.classList.toggle("viewing-page",!!r);
  var root=document.documentElement, sb=root.style.scrollBehavior;
  root.style.scrollBehavior="auto"; window.scrollTo(0,0); root.style.scrollBehavior=sb;
  if(r){
    if(document.activeElement&&document.activeElement!==document.body)lastFocus=document.activeElement;
    document.title=(r==="terms"?"Terms of Service":"Privacy Policy")+" — RANKIO";
    var back=pageViews[r].querySelector(".legal-back");
    if(back)back.focus({preventScroll:true});
    if(r==="cookies"){var ck=document.getElementById("privacy-cookies");if(ck){ck.focus({preventScroll:true});ck.scrollIntoView({block:"start"});}}
  }else{
    document.title=homeTitle;
    if(wasPage&&lastFocus&&document.contains(lastFocus)){lastFocus.focus({preventScroll:true});}
    lastFocus=null;
  }
}
window.addEventListener("hashchange",applyRoute);
applyRoute();

var nav=document.getElementById("nav");
window.addEventListener("scroll",function(){nav.classList.toggle("scrolled",window.scrollY>30)},{passive:true});
var burger=document.getElementById("burger"), mm=document.getElementById("mobileMenu");
var BURGER_ICON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
var BURGER_CLOSE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function closeMenu(returnFocus){mm.classList.remove("open");burger.innerHTML=BURGER_ICON;burger.setAttribute("aria-expanded","false");burger.setAttribute("aria-label","Open menu");if(returnFocus)burger.focus();}
burger.addEventListener("click",function(){var open=mm.classList.toggle("open");burger.setAttribute("aria-expanded",open?"true":"false");burger.setAttribute("aria-label",open?"Close menu":"Open menu");burger.innerHTML=open?BURGER_CLOSE:BURGER_ICON;if(open){var firstLink=mm.querySelector("a");if(firstLink)firstLink.focus({preventScroll:true});}});
mm.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){closeMenu(false);});});
document.addEventListener("click",function(e){if(mm.classList.contains("open")&&!mm.contains(e.target)&&!burger.contains(e.target))closeMenu(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&mm.classList.contains("open"))closeMenu(true);});

/* Gradient Waves — React Bits style, now mouse-reactive */
var waveMouse={x:.5,y:.5,tx:.5,ty:.5};
window.addEventListener("mousemove",function(e){waveMouse.tx=e.clientX/window.innerWidth;waveMouse.ty=e.clientY/window.innerHeight;},{passive:true});
function waves(id,colors,speed){
  var c=document.getElementById(id); if(!c) return;
  var ctx=c.getContext("2d"), W,H,t=0, raf=null;
  function size(){W=c.width=c.offsetWidth*devicePixelRatio; H=c.height=c.offsetHeight*devicePixelRatio;}
  size(); window.addEventListener("resize",size);
  function draw(){
    waveMouse.x+=(waveMouse.tx-waveMouse.x)*0.04; waveMouse.y+=(waveMouse.ty-waveMouse.y)*0.04;
    t+=speed*(0.7+waveMouse.x*0.9); ctx.clearRect(0,0,W,H);
    for(var l=0;l<colors.length;l++){
      ctx.beginPath();
      var amp=(26+l*16+waveMouse.y*22)*devicePixelRatio, base=H*(0.52+l*0.11+(waveMouse.y-.5)*0.06), per=0.0016+l*0.0006;
      for(var x=0;x<=W;x+=5){
        var influence=Math.exp(-Math.pow((x/W-waveMouse.x)*3.2,2))*18*devicePixelRatio;
        var y=base+Math.sin(x*per+t*(1+l*0.25))*amp+Math.sin(x*per*2.4+t*1.6)*amp*0.35 - influence*Math.sin(t*2+l);
        if(x===0){ctx.moveTo(x,y);}else{ctx.lineTo(x,y);}
      }
      ctx.strokeStyle=colors[l]; ctx.lineWidth=1.5*devicePixelRatio; ctx.stroke();
      ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath();
      ctx.fillStyle=colors[l].replace(/[\d.]+\)$/,"0.045)"); ctx.fill();
    }
    raf=requestAnimationFrame(draw);
  }
  if(reduced){t=8;draw();if(raf)cancelAnimationFrame(raf);raf=null;}
  else if("IntersectionObserver" in window){
    var wio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){if(!raf)draw();}else if(raf){cancelAnimationFrame(raf);raf=null;}});},{threshold:0.02});
    wio.observe(c);
  } else {draw();}
}
waves("waves",["rgba(201,164,76,.50)","rgba(201,164,76,.28)","rgba(201,164,76,.32)","rgba(138,90,11,.14)","rgba(201,164,76,.20)"],0.009);
waves("waves2",["rgba(201,164,76,.38)","rgba(201,164,76,.24)","rgba(138,90,11,.10)"],0.007);

/* Reveal on scroll — with a safety fallback so content is never hidden */
var rvEls=document.querySelectorAll(".rv");
if(reduced||!("IntersectionObserver" in window)){
  rvEls.forEach(function(el){el.classList.add("in");});
}else{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:0,rootMargin:"600px 0px 600px 0px"});
  rvEls.forEach(function(el){io.observe(el);});
  setTimeout(function(){rvEls.forEach(function(el){el.classList.add("in");});},1600);
}

/* Chart line draw */
var line=document.getElementById("linePath");
if(line){
  var L=line.getTotalLength();
  line.style.strokeDasharray=L; line.style.strokeDashoffset=reduced?0:L;
  if(!reduced&&"IntersectionObserver" in window){
    var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){line.style.transition="stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1)";line.style.strokeDashoffset=0;io3.disconnect();}});},{threshold:.3});
    io3.observe(line);
  } else { line.style.strokeDashoffset=0; }
}

/* Manifesto word fill on scroll */
var man=document.getElementById("manifestoText");
if(man){
  var words=man.textContent.trim().split(/\s+/);
  man.setAttribute("aria-label",man.textContent.trim());
  man.innerHTML=words.map(function(w){var hl=/check|rankings|spend|dashboard/.test(w)?" hl":"";return '<span class="w'+hl+'" aria-hidden="true">'+w+'</span>';}).join(" ");
  var spans=man.querySelectorAll(".w");
  function fill(){
    var r=man.getBoundingClientRect(), vh=window.innerHeight;
    var p=(vh*0.82-r.top)/(r.height+vh*0.25); p=Math.max(0,Math.min(1,p));
    var n=Math.floor(p*spans.length+2);
    spans.forEach(function(s,i){s.classList.toggle("on",i<n);});
  }
  if(reduced){spans.forEach(function(s){s.classList.add("on");});}
  else{window.addEventListener("scroll",fill,{passive:true});fill();}
}

/* Scenario estimator — all assumptions are set by the visitor */
var fmt=function(n){if(typeof n!=="number"||!isFinite(n))n=0;return "$"+Math.round(n).toLocaleString("en-US");};
var safeNum=function(v){var n=parseFloat(v);return isFinite(n)?n:0;};
var ids=["rVis","rConv","rVal","rLift","rSpend","rRoas"];
var els={}; ids.forEach(function(i){els[i]=document.getElementById(i);});
var animTotal={v:4600};
function calc(){
  var vis=safeNum(els.rVis.value), conv=safeNum(els.rConv.value)/10, val=safeNum(els.rVal.value), lift=safeNum(els.rLift.value)/100, spend=safeNum(els.rSpend.value), roas=safeNum(els.rRoas.value)/10;
  document.getElementById("oVis").textContent=vis.toLocaleString("en-US");
  document.getElementById("oConv").textContent=conv.toFixed(1)+"%";
  document.getElementById("oVal").textContent="$"+val;
  document.getElementById("oLift").textContent="+"+els.rLift.value+"%";
  document.getElementById("oSpend").textContent="$"+spend.toLocaleString("en-US");
  document.getElementById("oRoas").textContent="$"+roas.toFixed(2);
  var seoRev=vis*lift*(conv/100)*val;
  var adsRev=spend*roas;
  if(!isFinite(seoRev))seoRev=0;
  if(!isFinite(adsRev))adsRev=0;
  var total=seoRev+adsRev;
  var aVis=document.getElementById("aVis"),aConv=document.getElementById("aConv"),aVal=document.getElementById("aVal"),aLift=document.getElementById("aLift"),aSpend=document.getElementById("aSpend"),aRoas=document.getElementById("aRoas");
  if(aVis)aVis.textContent=vis.toLocaleString("en-US");
  if(aConv)aConv.textContent=conv.toFixed(1)+"%";
  if(aVal)aVal.textContent="$"+val.toLocaleString("en-US");
  if(aLift)aLift.textContent="+"+Math.round(lift*100)+"%";
  if(aSpend)aSpend.textContent="$"+spend.toLocaleString("en-US");
  if(aRoas)aRoas.textContent="$"+roas.toFixed(2)+" per $1";
  document.getElementById("calcSeo").textContent=fmt(seoRev);
  document.getElementById("calcAds").textContent=fmt(adsRev);
  document.getElementById("calcYear").textContent=fmt(total*12);
  var el=document.getElementById("calcTotal"), from=animTotal.v, start=null;
  function tick(ts){if(!start)start=ts;var p=Math.min((ts-start)/450,1);var cur=from+(total-from)*p;el.textContent=fmt(cur);if(p<1){requestAnimationFrame(tick);}else{animTotal.v=total;}}
  if(reduced){el.textContent=fmt(total);animTotal.v=total;}else{requestAnimationFrame(tick);}
}
ids.forEach(function(i){els[i].addEventListener("input",calc);});
calc();

/* FAQ accordion */
document.querySelectorAll(".faq").forEach(function(f){
  var btn=f.querySelector(".q"), a=f.querySelector(".a");
  btn.addEventListener("click",function(){
    var open=f.classList.contains("open");
    document.querySelectorAll(".faq.open").forEach(function(o){o.classList.remove("open");o.querySelector(".a").style.maxHeight="0";o.querySelector(".q").setAttribute("aria-expanded","false");});
    if(!open){f.classList.add("open");a.style.maxHeight=a.scrollHeight+"px";btn.setAttribute("aria-expanded","true");}
  });
});

/* Audit form — per-field validation with inline errors and an error
   summary; delivery stays the honest mailto pattern (opens the visitor's
   email app; nothing is sent automatically, no fake backend) */
var form=document.getElementById("auditForm"), ok=document.getElementById("formOk"), copyBtn=document.getElementById("copyBtn"), summary=document.getElementById("formSummary"), submitBtn=document.getElementById("auditSubmit"), lastSummary="";
var emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var errSvg='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>';
function setFieldError(input,errEl,msg){
  if(msg){errEl.innerHTML=errSvg+"<span>"+msg+"</span>";errEl.hidden=false;input.setAttribute("aria-invalid","true");}
  else{errEl.hidden=true;errEl.textContent="";input.removeAttribute("aria-invalid");}
}
var fNameEl=document.getElementById("fName"), fEmailEl=document.getElementById("fEmail"), fSiteEl=document.getElementById("fSite");
var eNameEl=document.getElementById("err-fName"), eEmailEl=document.getElementById("err-fEmail"), eSiteEl=document.getElementById("err-fSite");
function checkName(){var v=fNameEl.value.trim();return v.length>=2?"":"Please add your name.";}
function checkEmail(){var v=fEmailEl.value.trim();if(!v)return "Please add your work email.";return emailRe.test(v)?"":"That email address doesn't look complete — check it and try again.";}
function validSite(v){var t=v.trim();if(!t)return false;try{var u=new URL(/^https?:\/\//i.test(t)?t:"https://"+t);return u.hostname.indexOf(".")>0&&u.hostname.indexOf(" ")<0;}catch(e){return false;}}
function checkSite(){return validSite(fSiteEl.value)?"":"Please add your website address, like yourwebsite.com.";}
function bindLive(input,errEl,check){input.addEventListener("input",function(){if(input.getAttribute("aria-invalid")==="true")setFieldError(input,errEl,check());});input.addEventListener("blur",function(){if(input.value.trim())setFieldError(input,errEl,check());});}
bindLive(fNameEl,eNameEl,checkName); bindLive(fEmailEl,eEmailEl,checkEmail); bindLive(fSiteEl,eSiteEl,checkSite);
form.addEventListener("submit",function(e){
  e.preventDefault();
  var checks=[[fNameEl,eNameEl,checkName(),"fName"],[fEmailEl,eEmailEl,checkEmail(),"fEmail"],[fSiteEl,eSiteEl,checkSite(),"fSite"]];
  var errs=[];
  checks.forEach(function(c){setFieldError(c[0],c[1],c[2]);if(c[2])errs.push(c);});
  if(errs.length){
    summary.innerHTML="<b>Please fix "+(errs.length===1?"this field":errs.length+" fields")+" and try again:</b><ul>"+errs.map(function(c){return '<li><a href="#'+c[3]+'">'+c[2]+"</a></li>";}).join("")+"</ul>";
    summary.classList.add("show");
    summary.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(ev){ev.preventDefault();var t=document.getElementById(a.getAttribute("href").slice(1));if(t){t.scrollIntoView({block:"center",behavior:reduced?"auto":"smooth"});t.focus({preventScroll:true});}});});
    summary.focus();
    return;
  }
  summary.classList.remove("show"); summary.innerHTML="";
  var name=fNameEl.value.trim(), email=fEmailEl.value.trim(), site=fSiteEl.value.trim(),
      svc=document.getElementById("fService").value, bud=document.getElementById("fBudget").value;
  lastSummary="Free Audit Request — RANKIO\nName: "+name+"\nEmail: "+email+"\nWebsite: "+site+"\nHelp needed: "+svc+"\nMonthly budget range: "+bud;
  ok.classList.remove("err");
  ok.classList.add("show");
  ok.innerHTML="<strong>Request ready, "+name.split(" ")[0]+".</strong> Your email app will open with everything pre-filled — just press send there, and your audit will be prepared within 48 hours.";
  copyBtn.style.display="inline-flex";
  var original=submitBtn.innerHTML;
  submitBtn.disabled=true; submitBtn.innerHTML="Opening your email app…";
  setTimeout(function(){submitBtn.disabled=false;submitBtn.innerHTML=original;},1600);
  var mail=document.createElement("a");
  mail.href="mailto:hello@rankio.agency?subject="+encodeURIComponent("Free Audit Request — "+site)+"&body="+encodeURIComponent(lastSummary+"\n\nPlease send my free SEO and Meta Ads audit.");
  mail.style.display="none";
  document.body.appendChild(mail);
  mail.click();
  document.body.removeChild(mail);
});
copyBtn.addEventListener("click",function(){
  if(navigator.clipboard&&lastSummary){navigator.clipboard.writeText(lastSummary).then(function(){copyBtn.textContent="Copied ✓";setTimeout(function(){copyBtn.textContent="Copy Details";},2000);});}
});

/* Newsletter form — inline field error + the same honest mailto pattern:
   opens the visitor's email app with the subscribe request pre-filled */
var newsForm=document.getElementById("newsForm"), newsOk=document.getElementById("newsOk"), newsEmailEl=document.getElementById("newsEmail"), newsErrEl=document.getElementById("err-newsEmail"), newsSubmit=document.getElementById("newsSubmit");
if(newsForm&&newsOk&&newsEmailEl){
  function checkNewsEmail(){var v=newsEmailEl.value.trim();if(!v)return "Please add your email address.";return emailRe.test(v)?"":"That email address doesn't look complete — check it and try again.";}
  newsEmailEl.addEventListener("input",function(){if(newsEmailEl.getAttribute("aria-invalid")==="true")setFieldError(newsEmailEl,newsErrEl,checkNewsEmail());});
  newsForm.addEventListener("submit",function(e){
    e.preventDefault();
    var msg=checkNewsEmail();
    setFieldError(newsEmailEl,newsErrEl,msg);
    if(msg){newsEmailEl.focus();return;}
    var em=newsEmailEl.value.trim();
    newsOk.classList.remove("err");
    newsOk.classList.add("show");
    newsOk.innerHTML="<strong>Almost done.</strong> Your email app will open with your subscribe request pre-filled — just press send there.";
    var nOriginal=newsSubmit.textContent;
    newsSubmit.disabled=true; newsSubmit.textContent="Opening…";
    setTimeout(function(){newsSubmit.disabled=false;newsSubmit.textContent=nOriginal;},1600);
    var nm=document.createElement("a");
    nm.href="mailto:hello@rankio.agency?subject="+encodeURIComponent("Newsletter subscribe")+"&body="+encodeURIComponent("Please subscribe this email address to the RANKIO newsletter:\n"+em);
    nm.style.display="none";
    document.body.appendChild(nm);
    nm.click();
    document.body.removeChild(nm);
  });
}

/* === 5-STEP FLOW DASHBOARD — auto-playing loop (rankio.studio style) === */
(function(){
  var dashEl=document.getElementById("dash"); if(!dashEl) return;
  var steps=Array.prototype.slice.call(dashEl.querySelectorAll(".flow-step"));
  var panels=Array.prototype.slice.call(dashEl.querySelectorAll(".flow-panel"));
  var fill=document.getElementById("flowFill"), dots=Array.prototype.slice.call(document.querySelectorAll("#flowDots i"));
  var metaTitle=document.getElementById("flowMetaTitle"), metaRight=document.getElementById("flowMetaRight");
  var typedEl=document.getElementById("flowTyped"), counterEl=document.getElementById("flowCounter");
  var measureRows=Array.prototype.slice.call(document.querySelectorAll("#flowMeasureRows .flow-row"));
  var planRows=Array.prototype.slice.call(document.querySelectorAll("#flowPlanRows .flow-row"));
  var studioTyped=document.getElementById("studioTyped"), studioBar=document.getElementById("studioBar"), studioPct=document.getElementById("studioPct");
  var studioItems=Array.prototype.slice.call(document.querySelectorAll("#studioChecks li"));
  var META={1:["Search & Ads Intelligence","Google · Meta"],2:["Competitor Intelligence","Google · Meta Ads Library"],3:["90-Day Growth Plan","Prioritised for impact"],4:["Studio — Content & Campaigns","In production"],5:["Re-measure — Fresh Check","Google · Meta"]};
  var QUERY="best seo & meta ads for online stores";
  var HEADLINE="SEO vs. Paid Ads — What Actually Grows a Store?";
  function setStaticDone(){
    steps.forEach(function(s,i){s.classList.toggle("is-active",i===4);s.classList.toggle("is-done",i<4);});
    panels.forEach(function(p,i){p.classList.toggle("is-show",i===4);});
    if(fill)fill.style.width="100%";
    dots.forEach(function(d,i){d.classList.toggle("on",i===4);});
    if(metaTitle)metaTitle.textContent=META[5][0]; if(metaRight)metaRight.textContent=META[5][1];
    if(typedEl)typedEl.textContent=QUERY; if(counterEl)counterEl.textContent="5";
    measureRows.forEach(function(r){r.classList.add("show");}); planRows.forEach(function(r){r.classList.add("show");});
    studioItems.forEach(function(li){li.classList.add("done");}); if(studioTyped)studioTyped.textContent=HEADLINE; if(studioBar)studioBar.style.width="100%"; if(studioPct)studioPct.textContent="100%";
  }
  if(reduced){ setStaticDone(); var pb0=document.getElementById("flowPause"); if(pb0)pb0.style.display="none"; return; }
  var gen=0, timers=[];
  var userPaused=false, hoverPaused=false;
  function isPaused(){return userPaused||hoverPaused;}
  var pauseBtn=document.getElementById("flowPause"), pauseText=document.getElementById("flowPauseText"), pauseIcon=document.getElementById("flowPauseIcon");
  var ICON_PAUSE='<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>', ICON_PLAY='<path d="M8 5l11 7-11 7z" fill="currentColor"/>';
  function syncPauseBtn(){if(!pauseBtn)return;pauseBtn.setAttribute("aria-pressed",userPaused?"true":"false");pauseBtn.setAttribute("aria-label",userPaused?"Play the animated example":"Pause the animated example");if(pauseText)pauseText.textContent=userPaused?"Play":"Pause";if(pauseIcon)pauseIcon.innerHTML=userPaused?ICON_PLAY:ICON_PAUSE;}
  if(pauseBtn){pauseBtn.addEventListener("click",function(){userPaused=!userPaused;syncPauseBtn();});syncPauseBtn();}
  dashEl.addEventListener("mouseenter",function(){hoverPaused=true;});
  dashEl.addEventListener("mouseleave",function(){hoverPaused=false;});
  dashEl.addEventListener("focusin",function(){hoverPaused=true;});
  dashEl.addEventListener("focusout",function(){hoverPaused=false;});
  function later(ms,fn){var g=gen;function attempt(){if(g!==gen)return;if(isPaused()){var pid=setTimeout(attempt,240);timers.push(pid);return;}fn();}var id=setTimeout(attempt,ms);timers.push(id);}
  function clearTimers(){timers.forEach(clearTimeout);timers=[];}
  function showStep(n){
    steps.forEach(function(s,i){s.classList.toggle("is-active",i===n-1);s.classList.toggle("is-done",i<n-1);});
    panels.forEach(function(p,i){p.classList.toggle("is-show",i===n-1);});
    if(fill)fill.style.width=(n/5*100)+"%";
    dots.forEach(function(d,i){d.classList.toggle("on",i===n-1);});
    if(metaTitle)metaTitle.textContent=META[n][0]; if(metaRight)metaRight.textContent=META[n][1];
  }
  function typeInto(el,text,speed,done){
    if(!el){done&&done();return;} el.textContent=""; var i=0; var g=gen;
    (function tick(){ if(g!==gen)return; if(isPaused()){timers.push(setTimeout(tick,240));return;} if(i<=text.length){el.textContent=text.slice(0,i); i++; timers.push(setTimeout(tick,speed));} else if(done){done();} })();
  }
  function step1(){
    /* W5E: the first frame is always filled. The search query, the 5/5
       counter and every measure row stay on screen for the whole step —
       the loop never passes through a blank or empty frame. */
    showStep(1);
    if(typedEl)typedEl.textContent=QUERY;
    measureRows.forEach(function(r){r.classList.add("show");});
    if(counterEl)counterEl.textContent="5";
    later(3000,step2);
  }
  function step2(){ showStep(2); later(3100,step3); }
  function step3(){
    showStep(3); planRows.forEach(function(r){r.classList.remove("show");});
    planRows.forEach(function(r,idx){ later(240*(idx+1),function(){r.classList.add("show");}); });
    later(240*5+1000,step4);
  }
  function step4(){
    showStep(4); studioItems.forEach(function(li){li.classList.remove("done");}); if(studioBar)studioBar.style.width="0%"; if(studioPct)studioPct.textContent="0%";
    typeInto(studioTyped,HEADLINE,34,function(){
      studioItems.forEach(function(li,idx){ later(420*(idx+1),function(){ li.classList.add("done"); var pct=Math.round((idx+1)/studioItems.length*100); if(studioBar)studioBar.style.width=pct+"%"; if(studioPct)studioPct.textContent=pct+"%"; }); });
      later(420*studioItems.length+1100,step5);
    });
  }
  function step5(){ showStep(5); later(3400,function(){ start(); }); }
  function start(){ gen++; clearTimers(); step1(); }
  function stop(){ gen++; clearTimers(); }
  var started=false;
  if("IntersectionObserver" in window){
    var fio=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ if(!started){started=true;start();} } });},{threshold:.15});
    fio.observe(dashEl);
  } else { started=true; start(); }
  document.addEventListener("visibilitychange",function(){ if(!started)return; if(document.hidden){stop();} else {start();} });
})();

/* === Motion system JS — progress, glow, spotlight, magnetic, counters === */
var prog=document.getElementById("scrollProgress"), glow=document.getElementById("cursorGlow"), procLine=document.getElementById("procLine");
function onScrollMotion(){
  var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
  if(prog&&max>0) prog.style.width=(h.scrollTop/max*100)+"%";
  if(procLine){
    var pr=procLine.parentElement.getBoundingClientRect(), vh=window.innerHeight;
    var pp=Math.max(0,Math.min(1,(vh*0.85-pr.top)/(pr.height+vh*0.3)));
    procLine.style.width=(pp*100)+"%";
  }
}
window.addEventListener("scroll",onScrollMotion,{passive:true}); onScrollMotion();
if(glow&&window.matchMedia("(hover:hover)").matches&&!reduced){
  window.addEventListener("mousemove",function(e){glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";},{passive:true});
}
document.querySelectorAll(".spotlight").forEach(function(card){
  card.addEventListener("mousemove",function(e){var r=card.getBoundingClientRect();card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");});
});
/* Magnetic pull removed in the calm polish pass — buttons stay put. */
if(false){
  document.querySelectorAll(".magnetic").forEach(function(btn){
    btn.addEventListener("mousemove",function(e){var r=btn.getBoundingClientRect();var x=(e.clientX-r.left-r.width/2)*0.18;var y=(e.clientY-r.top-r.height/2)*0.28;btn.style.transform="translate("+x+"px,"+y+"px)";});
    btn.addEventListener("mouseleave",function(){btn.style.transform="";});
  });
}
/* Animated counters — decoration only. The HTML already carries the final
   value, so no visitor, screenshot, print or no-JS view ever sees 0.
   The count-up runs only when scrolled into view, starts near the final
   value (never from 0), and always ends exactly on the real value. */
var counters=document.querySelectorAll("[data-count]");
if(counters.length&&!reduced&&"IntersectionObserver" in window){
  var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;cio.unobserve(en.target);var target=+en.target.getAttribute("data-count");var from=Math.max(1,Math.round(target*0.82));var start=null;function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/650,1);en.target.textContent=Math.round(from+(target-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);else en.target.textContent=target;}requestAnimationFrame(step);});},{threshold:.4});
  counters.forEach(function(c){cio.observe(c);});
}

/* Dashboard pointer tilt — desktop pointers only */
var dash=document.getElementById("dash");
/* Dashboard pointer tilt removed in the calm polish pass. */
if(false&&dash){
  dash.addEventListener("mousemove",function(e){
    var r=dash.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    dash.style.transform="perspective(1100px) rotateY("+(x*4)+"deg) rotateX("+(-y*4)+"deg)";
    dash.style.transition="transform .18s ease-out";
  });
  dash.addEventListener("mouseleave",function(){dash.style.transform="";});
}

/* === HERO WAVE — the hero mascot actually waves, butter-smooth.
   Three registered frames (same body, only the waving arm differs) crossfade
   in a loop: mid → out → high → out → mid …, 600ms per step (~2.4s a wave),
   with long 340ms ease-in-out crossfades (CSS) so the frames blend into one
   moving arm instead of snapping. A gentle bob/sway on the whole stack
   (waveBob, CSS) runs underneath the frame cycle. The cycler starts only
   after all three frames are fully decoded, pauses while the hero is
   off-screen, and reduced motion keeps the static mid frame. */
var heroWave=document.getElementById("heroWave");
if(heroWave&&!reduced){
  var wImgs={}, wList=[];
  heroWave.querySelectorAll("img.wf").forEach(function(im){
    wImgs[im.getAttribute("data-wf")]=im;
    wList.push(im);
  });
  var wSeq=["mid","out","high","out"], wIdx=0, wTimer=null, wReady=false, wVisible=false;
  var wShow=function(name){
    Object.keys(wImgs).forEach(function(k){wImgs[k].classList.toggle("is-on",k===name);});
  };
  var wStart=function(){
    if(wTimer||!wReady||!wVisible) return;
    wTimer=setInterval(function(){ wIdx=(wIdx+1)%wSeq.length; wShow(wSeq[wIdx]); },600);
  };
  var wStop=function(){
    if(wTimer){clearInterval(wTimer); wTimer=null;}
    wIdx=0; wShow("mid");
  };
  /* Preload + fully decode every frame before the cycle is allowed to run,
     so no frame ever pops in half-decoded on a phone GPU. */
  Promise.all(wList.map(function(im){
    if(typeof im.decode==="function"){ return im.decode().catch(function(){ return null; }); }
    return new Promise(function(res){
      if(im.complete&&im.naturalWidth){ res(); return; }
      var pre=new Image();
      pre.onload=function(){ res(); };
      pre.onerror=function(){ res(); };
      pre.src=im.getAttribute("src");
    });
  })).then(function(){ wReady=true; wStart(); });
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){ wVisible=true; wStart(); }
        else{ wVisible=false; wStop(); }
      });
    },{threshold:0.05}).observe(heroWave);
  }else{ wVisible=true; wStart(); }
}

/* === MASCOT PARALLAX — removed in the calm polish pass: mascot
   images no longer drift against scroll. Block kept inert. ====== */
if(false){
  var pEls=Array.prototype.slice.call(document.querySelectorAll(".mascot-card img"));
  var pTick=false;
  function parallax(){
    pTick=false;
    var vh=window.innerHeight;
    pEls.forEach(function(img){
      var r=img.getBoundingClientRect();
      if(r.bottom<-80||r.top>vh+80){img.style.transform="";return;}
      var off=(r.top+r.height/2-vh/2)*-0.028;
      off=Math.max(-11,Math.min(11,off));
      img.style.transform="translateY("+off.toFixed(1)+"px)";
    });
  }
  window.addEventListener("scroll",function(){if(!pTick){pTick=true;requestAnimationFrame(parallax);}},{passive:true});
  parallax();
}

/* Scroll-spy — highlight the nav link for the section in view */
var spyLinks=document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]');
function setSpy(id){
  spyLinks.forEach(function(a){
    var on=a.getAttribute("href")==="#"+id;
    a.classList.toggle("active",on);
    if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");
  });
}
if(spyLinks.length&&"IntersectionObserver" in window){
  var spyObs=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)setSpy(en.target.id);});},{rootMargin:"-38% 0px -55% 0px"});
  ["services","signals","results","process","pricing","faq"].forEach(function(id){var sec=document.getElementById(id);if(sec)spyObs.observe(sec);});
}
/* Mobile sticky CTA — appears only after the hero is scrolled past,
   hides again when the hero, the audit form or the footer is in view,
   and never shows on the legal page views (CSS hides it there too). */
var stickyCta=document.getElementById("stickyCta");
if(stickyCta&&"IntersectionObserver" in window){
  var heroVis=true,auditVis=false,footVis=false;
  function syncSticky(){stickyCta.classList.toggle("show",!heroVis&&!auditVis&&!footVis);}
  function watch(el,setter){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){setter(e.isIntersecting);syncSticky();});},{threshold:0.1}).observe(el);}
  watch(document.getElementById("top"),function(v){heroVis=v;});
  watch(document.getElementById("audit"),function(v){auditVis=v;});
  watch(document.querySelector("footer"),function(v){footVis=v;});
}

/* Social links are placeholders until real profiles exist — keep them
   visible but stop them navigating to the top of the page */
document.querySelectorAll(".foot-social a").forEach(function(a){
  a.setAttribute("aria-disabled","true");
  a.addEventListener("click",function(e){e.preventDefault();});
});
})();
