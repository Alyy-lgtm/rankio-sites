/* menu, plan calculator, FAQ, audit form and newsletter. Joined to site.js by build.py */

(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


var nav=document.getElementById("nav");
var heroEl=document.querySelector(".ghero")||document.querySelector(".page-hero");function navScrolled(){if(!heroEl)return true;if(heroEl.classList.contains("page-hero"))return true;return window.scrollY>40;}window.addEventListener("scroll",function(){nav.classList.toggle("scrolled",navScrolled())},{passive:true});nav.classList.toggle("scrolled",navScrolled());
var burger=document.getElementById("burger"), mm=document.getElementById("mobileMenu");
var BURGER_ICON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
var BURGER_CLOSE='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function closeMenu(returnFocus){mm.classList.remove("open");burger.innerHTML=BURGER_ICON;burger.setAttribute("aria-expanded","false");burger.setAttribute("aria-label","Open menu");if(returnFocus)burger.focus();}
burger.addEventListener("click",function(e){e.stopPropagation();var open=mm.classList.toggle("open");burger.setAttribute("aria-expanded",open?"true":"false");burger.setAttribute("aria-label",open?"Close menu":"Open menu");burger.innerHTML=open?BURGER_CLOSE:BURGER_ICON;if(open){var firstLink=mm.querySelector("a");if(firstLink)firstLink.focus({preventScroll:true});}});
mm.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){closeMenu(false);});});
document.addEventListener("click",function(e){if(mm.classList.contains("open")&&!mm.contains(e.target)&&!burger.contains(e.target))closeMenu(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&mm.classList.contains("open"))closeMenu(true);});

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
  function tick(ts){if(!start)start=ts;var p=Math.min((ts-start)/450,1);var cur=from+(total-from)*p;el.textContent=fmt(cur*0.6)+" \u2013 "+fmt(cur);if(p<1){requestAnimationFrame(tick);}else{animTotal.v=total;}}
  if(reduced){el.textContent=fmt(total*0.6)+" \u2013 "+fmt(total);animTotal.v=total;}else{requestAnimationFrame(tick);}
}
if(ids.every(function(i){return els[i];})){ids.forEach(function(i){els[i].addEventListener("input",calc);});calc();}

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
function bindLive(input,errEl,check){if(!input)return;input.addEventListener("input",function(){if(input.getAttribute("aria-invalid")==="true")setFieldError(input,errEl,check());});input.addEventListener("blur",function(){if(input.value.trim())setFieldError(input,errEl,check());});}
bindLive(fNameEl,eNameEl,checkName); bindLive(fEmailEl,eEmailEl,checkEmail); bindLive(fSiteEl,eSiteEl,checkSite);
if(form)form.addEventListener("submit",function(e){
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
if(copyBtn)copyBtn.addEventListener("click",function(){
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
    
    newsSubmit.disabled=true;
    setTimeout(function(){newsSubmit.disabled=false;},1600);
    var nm=document.createElement("a");
    nm.href="mailto:hello@rankio.agency?subject="+encodeURIComponent("Newsletter subscribe")+"&body="+encodeURIComponent("Please subscribe this email address to the RANKIO newsletter:\n"+em);
    nm.style.display="none";
    document.body.appendChild(nm);
    nm.click();
    document.body.removeChild(nm);
  });
}
})();
