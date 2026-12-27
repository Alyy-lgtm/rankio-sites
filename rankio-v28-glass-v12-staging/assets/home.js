/* RANKIO v12: home page motion. One scroll handler, transforms only, nothing runs while off screen. */
(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const eng=$('.hx-eng'),trail=$('.hx-trail'),paws=trail?[...trail.querySelectorAll('use')]:[];
const A=document.querySelectorAll('.g.a .b,.g.a .f'),Z=document.querySelectorAll('.g.z .b,.g.z .f');
const turn=d=>{A.forEach(e=>e.style.transform=`rotate(${d}deg)`);Z.forEach(e=>e.style.transform=`rotate(${-d+180/14}deg)`)};
turn(0);if(calm){paws.forEach(p=>p.classList.add('in'));return}
const seen=new Set();let q=0,step=-1;
const run=()=>{q=0;const vh=innerHeight;
 if(seen.has(eng))turn((vh-eng.getBoundingClientRect().top)*.11);
 if(seen.has(trail)){const r=trail.getBoundingClientRect(),n=Math.round(Math.min(1,Math.max(0,(vh*.92-r.top)/(vh*.55)))*paws.length);if(n!==step){step=n;paws.forEach((p,i)=>p.classList.toggle('in',i<n))}}};
const ask=()=>{if(seen.size&&!q)q=requestAnimationFrame(run)};
const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));ask()});[eng,trail].forEach(e=>e&&io.observe(e));
addEventListener('scroll',ask,{passive:true});
const z=$('.hx-ai'),c=$('.hx-ans');
if(z&&matchMedia('(pointer:fine) and (min-width:821px)').matches){
 z.addEventListener('pointermove',e=>{c.style.setProperty('--ry',(e.clientX/innerWidth-.25)*16+'deg');c.style.setProperty('--rx',(.5-e.clientY/innerHeight)*10+'deg')},{passive:true});
 z.addEventListener('pointerleave',()=>{c.style.removeProperty('--ry');c.style.removeProperty('--rx')})}
})();
