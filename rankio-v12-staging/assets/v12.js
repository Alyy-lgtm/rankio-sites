(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const base=document.currentScript.src.replace(/assets\/v12\.js.*/,'');
const see=(el,fn)=>new IntersectionObserver(e=>fn(e[0].isIntersecting)).observe(el);
const h=document.querySelector('.gh-headline'), p=document.querySelector('.gh-panel');
if(h&&p){
 const I={s:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',c:'<path d="M21 12a8 8 0 01-12 7l-5 1 1-4a8 8 0 1116-4z"/>',a:'<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',i:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/>'};
 const W=[['s','Google'],['c','ChatGPT'],['a','Gemini'],['i','Instagram'],['s','Perplexity'],['c','Facebook']];
 const N=[['New','AEO & GEO','services/aeo-geo/'],['Free','Audit in 48 hours','audit/'],['Plans','From $349/month','plans/']];
 h.insertAdjacentHTML('beforebegin','<a class="rk-pill"><span></span></a>');
 h.insertAdjacentHTML('afterend','<p class="rk-rot">Get found on <span class="rk-word"></span></p>');
 p.insertAdjacentHTML('afterbegin','<div class="rk-horizon" aria-hidden="true"></div>');
 const pill=p.querySelector('.rk-pill'), ps=pill.firstChild, w=p.querySelector('.rk-word');
 let k=0,on=true;
 const draw=()=>{const[i,t]=W[k%W.length],n=N[(k>>1)%N.length];
  w.innerHTML='<svg viewBox="0 0 24 24">'+I[i]+'</svg>'+t;
  ps.innerHTML='<b>'+n[0]+'</b>'+n[1]+' →';pill.href=base+n[2];};
 draw();see(p,v=>{on=v;p.classList.toggle('rk-paused',!v)});
 if(!calm)setInterval(()=>{if(!on||document.hidden)return;
  const els=k%2?[w,ps]:[w];els.forEach(e=>e.classList.add('rk-out'));
  setTimeout(()=>{k++;draw();els.forEach(e=>e.classList.remove('rk-out'))},350)},2200);
}
const f=document.querySelector('footer'); if(!f)return;
const m='Be seen ✦ Be chosen ✦ SEO ✦ Meta Ads ✦ AEO ✦ GEO ✦ '.repeat(3);
f.insertAdjacentHTML('afterbegin','<div class="rk-mq" aria-hidden="true"><div>'+m+m+'</div></div>');
f.insertAdjacentHTML('beforeend','<div class="rk-end"><a href="'+base+'audit/">Get Your Free Audit ↗</a><div class="rk-big" aria-hidden="true">RANKIO</div></div>');
const end=f.lastElementChild;
see(end,v=>v&&end.classList.add('rk-in'));see(f,v=>f.classList.toggle('rk-paused',!v));
end.addEventListener('pointermove',e=>end.style.setProperty('--x',e.clientX/innerWidth*100+'%'),{passive:true});
})();
