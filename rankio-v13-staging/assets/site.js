/* RANKIO: menu, header, name campaign, estimator, forms. No libraries. */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var top=$("top"),menu=$("menu"),IO="IntersectionObserver" in window;

/* header turns solid once the page moves */
var mark=document.createElement("i");mark.setAttribute("aria-hidden","true");mark.style.cssText="position:absolute;top:0;height:24px;width:1px";document.body.prepend(mark);
if(IO)new IntersectionObserver(function(e){top.classList.toggle("solid",!e[0].isIntersecting)}).observe(mark);else top.classList.add("solid");
function setMenu(o,back){top.classList.toggle("shown",o);menu.setAttribute("aria-expanded",o);menu.textContent=o?"Close":"Menu";document.body.style.overflow=o?"hidden":"";if(o)top.querySelector(".links a").focus({preventScroll:true});else if(back)menu.focus()}
menu.addEventListener("click",function(){setMenu(!top.classList.contains("shown"))});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&top.classList.contains("shown"))setMenu(false,true)});
top.querySelector(".links").addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});
window.matchMedia("(min-width:880px)").addEventListener("change",function(){setMenu(false)});

/* one quiet arrival */
var rise=all(".rise");
if(IO){var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px"});rise.forEach(function(e){ro.observe(e)})}else rise.forEach(function(e){e.classList.add("in")});

/* the visitor's name, carried across the site for this visit only */
var KEY="rankio-name",name="";try{name=sessionStorage.getItem(KEY)||""}catch(e){}
function spread(){all("[data-name]").forEach(function(e){e.textContent=name||e.getAttribute("data-name")})}
spread();
var mk=$("mk");
if(mk){
  var K={
    store:["leather bag online","Carried for years.","Handmade bags, shipped to your door. See the full range.","Where can I buy a good leather bag?","Its product pages list the materials, the sizes and the returns policy."],
    saas:["best invoicing software","Less admin. More building.","Plans, pricing and a side-by-side comparison on one page.","Which invoicing tool suits a small team?","Its comparison page explains who each plan is for."],
    estate:["homes for sale near me","Come home to this.","New listings with floor plans, prices and viewing times.","Who should I talk to about buying a house here?","Its area guides cover prices, schools and viewing times."],
    clinic:["dentist near me","Care that takes its time.","Opening hours, prices and online booking for new patients.","Can you suggest a dentist for a nervous patient?","Its site explains each treatment and what it costs."],
    fashion:["black evening heels","Dressed for the entrance.","New arrivals, size guide and free returns.","Where can I find classic black heels?","Its size guide and product pages answer the usual questions."],
    food:["dinner for two tonight","Save room for this.","See the menu, the wine list and tonight's free tables.","Where should we eat tonight?","Its menu, prices and opening hours are easy to check."],
    coach:["personal trainer near me","Start lighter. Finish stronger.","Programmes, prices and a first session you can book today.","How do I find a trainer for a beginner?","Its programme pages explain the first four weeks."],
    home:["electrician near me","Light, by tonight.","Call-out times, prices and areas covered.","Who can fix my lights today?","Its site lists areas covered, call-out times and prices."]},
  cut={store:1,clinic:1,fashion:1},base=mk.getAttribute("data-img"),kind="food",
  pos=$("mkPoster"),img=$("mkImg"),pn=$("mkName"),inp=$("mkIn");
  var fit=function(){pn.style.transform="none";var w=pn.scrollWidth,a=pn.clientWidth;if(w>a)pn.style.transform="scale("+(a/w).toFixed(4)+")"};
  var paint=function(){
    var d=K[kind],n=name||"Your name";
    pn.textContent=n;$("mkLine").textContent=d[1];$("mkQ").textContent=d[0];$("mkR").textContent=n;$("mkS").textContent=d[2];$("mkAsk").textContent=d[3];$("mkA").textContent=n;$("mkWhy").textContent=" is a good place to start. "+d[4];
    fit();spread()};
  var setKind=function(k){if(k!==kind){kind=k;img.style.opacity=0;var next=new Image();next.onload=next.onerror=function(){if(kind!==k)return;img.src=next.src;pos.setAttribute("data-k",k);pos.classList.toggle("cut",!!cut[k]);img.style.opacity=1};next.src=base+"s-"+k+".webp"}paint()};
  inp.value=name;
  inp.addEventListener("input",function(){name=inp.value.replace(/\s+/g," ").trim();try{sessionStorage.setItem(KEY,name)}catch(e){}paint()});
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"){inp.blur();$("mkStage").scrollIntoView({block:"center"})}});
  all("input[name=kind]",mk).forEach(function(r){r.addEventListener("change",function(){if(r.checked)setKind(r.value)});if(r.checked)kind=r.value});
  if("ResizeObserver" in window)new ResizeObserver(fit).observe(pos);
  if(document.fonts)document.fonts.ready.then(fit);
  paint();
}

/* scenario estimator: every number is the visitor's own */
var ids=["rVis","rConv","rVal","rLift","rSpend","rRoas"];
if(ids.every($)){
  var num=function(i){var n=parseFloat($(i).value);return isFinite(n)?n:0},us=function(n){return Math.round(n).toLocaleString("en-US")},put=function(i,t){$(i).textContent=t};
  var calc=function(){
    var v=num("rVis"),c=num("rConv")/10,o=num("rVal"),l=num("rLift")/100,s=num("rSpend"),r=num("rRoas")/10,seo=v*l*(c/100)*o,ads=s*r,t=seo+ads;
    put("oVis",us(v));put("oConv",c.toFixed(1)+"%");put("oVal","$"+us(o));put("oLift","+"+Math.round(l*100)+"%");put("oSpend","$"+us(s));put("oRoas","$"+r.toFixed(2));
    put("calcTotal","$"+us(t*.6)+" \u2013 $"+us(t));put("calcSeo","$"+us(seo));put("calcAds","$"+us(ads));put("calcYear","$"+us(t*12))};
  ids.forEach(function(i){$(i).addEventListener("input",calc)});calc();
}

/* forms: check, then open the visitor's own email app. Nothing is sent from here. */
var mailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function mailMsg(v){v=v.trim();return !v?"Please add your email address.":mailRe.test(v)?"":"That email address doesn't look complete. Check it and try again."}
function siteOk(v){v=v.trim();if(!v)return false;try{var u=new URL(/^https?:\/\//i.test(v)?v:"https://"+v);return u.hostname.indexOf(".")>0}catch(e){return false}}
function show(el,msg){var p=$("err-"+el.id);p.textContent=msg;p.hidden=!msg;if(msg)el.setAttribute("aria-invalid","true");else el.removeAttribute("aria-invalid")}
function openMail(sub,body){var a=document.createElement("a");a.href="mailto:hello@rankio.agency?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);a.style.display="none";document.body.appendChild(a);a.click();a.remove()}
function hold(b){b.disabled=true;setTimeout(function(){b.disabled=false},1600)}
function live(el,chk){el.addEventListener("input",function(){if(el.getAttribute("aria-invalid"))show(el,chk())});el.addEventListener("blur",function(){if(el.value.trim())show(el,chk())})}
var f=$("auditForm");
if(f){
  var N=$("fName"),E=$("fEmail"),S=$("fSite"),sum=$("formSummary"),ok=$("formOk"),copy=$("copyBtn"),last="";
  var ck=[[N,function(){return N.value.trim().length>1?"":"Please add your name."}],[E,function(){return mailMsg(E.value)}],[S,function(){return siteOk(S.value)?"":"Please add your website address, like yourwebsite.com."}]];
  ck.forEach(function(c){live(c[0],c[1])});
  var val=function(n){return f.querySelector("input[name="+n+"]:checked").value};
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var bad=ck.filter(function(c){var m=c[1]();show(c[0],m);return m});
    sum.textContent="";sum.classList.toggle("show",!!bad.length);
    if(bad.length){
      var b=document.createElement("b"),u=document.createElement("ul");b.textContent="Please fix "+(bad.length===1?"this field":bad.length+" fields")+" and try again:";
      bad.forEach(function(c){var li=document.createElement("li"),a=document.createElement("a");a.href="#"+c[0].id;a.textContent=c[1]();a.addEventListener("click",function(ev){ev.preventDefault();c[0].focus()});li.appendChild(a);u.appendChild(li)});
      sum.append(b,u);sum.focus();return}
    var site=S.value.trim(),nm=N.value.trim();
    last="Free Audit Request, RANKIO\nName: "+nm+"\nEmail: "+E.value.trim()+"\nWebsite: "+site+"\nHelp needed: "+val("fServiceOpt")+"\nMonthly budget range: "+val("fBudgetOpt");
    ok.textContent="Request ready, "+nm.split(" ")[0]+". Your email app will open with everything filled in. Press send there, and your audit will be prepared within 48 hours.";ok.classList.add("show");copy.hidden=false;
    hold($("auditSubmit"));openMail("Free Audit Request: "+site,last+"\n\nPlease send my free SEO and Meta Ads audit.")});
  copy.addEventListener("click",function(){if(navigator.clipboard)navigator.clipboard.writeText(last).then(function(){copy.textContent="Copied";setTimeout(function(){copy.textContent="Copy details"},2000)})});
}
var nf=$("newsForm");
if(nf){var ne=$("newsEmail"),nc=function(){return mailMsg(ne.value)};
  ne.addEventListener("input",function(){if(ne.getAttribute("aria-invalid"))show(ne,nc())});
  nf.addEventListener("submit",function(e){e.preventDefault();var m=nc();show(ne,m);if(m){ne.focus();return}
    var o=$("newsOk");o.textContent="Almost done. Your email app will open with the request filled in. Press send there.";o.classList.add("show");hold($("newsSubmit"));
    openMail("Newsletter subscribe","Please subscribe this email address to the RANKIO newsletter:\n"+ne.value.trim())})}
})();
