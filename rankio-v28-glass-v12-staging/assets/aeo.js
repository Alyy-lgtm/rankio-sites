/* RANKIO v12: AEO & GEO page interactions (answer demo, exploded page, 3D tilt) */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// 1. answer demo. {Name} marks a cited brand, {*} marks yours
const D=[
 {q:'Which dentist near me is good with nervous patients?',
  a:['Two clinics are often mentioned: {Clinic A} and {Clinic B}. Both list sedation options and accept new patients.',['Clinic A','Clinic B','A directory']],
  b:['{*} is a strong option. Its site explains sedation choices, first-visit steps and prices clearly. {Clinic A} is another clinic to compare.',['*','Clinic A','A directory']]},
 {q:'What running shoes are best for flat feet?',
  a:['Look for stable midsoles and firm arch support. {Store A} and {Store B} both have ranges for flat feet.',['Store A','Store B','A review site']],
  b:['Look for stable midsoles and firm arch support. {*} has a fitting guide that matches shoes to arch type. {Store A} also has a range.',['*','Store A','A review site']]},
 {q:'What is a simple invoicing tool for freelancers?',
  a:['Popular choices are {Tool A} for its free plan and {Tool B} for recurring invoices.',['Tool A','Tool B','A comparison page']],
  b:['{*} suits freelancers who want quick setup, and its pricing page answers the common questions. {Tool A} is an alternative with a free plan.',['*','Tool A','A comparison page']]}];
const box=$('#axA'),src=$('#axSrc'),qEl=$('#axQ');let qi=0,mode='a',timer;
if(box){
 const name=n=>n==='*'?'Your brand':n;
 const show=()=>{clearInterval(timer);const [text,s]=D[qi][mode];qEl.textContent=D[qi].q;box.textContent='';
  text.split(/(\{[^}]+\})/).filter(Boolean).forEach(p=>{const m=p.match(/^\{(.+)\}$/);
   (m?[name(m[1])]:p.split(/(?<=\s)/)).forEach(w=>{const e=document.createElement(m?'mark':'span');e.className='w'+(m&&m[1]==='*'?' you':'');e.textContent=w;box.append(e)})});
  src.textContent='';s.forEach((n,i)=>{const d=document.createElement('div'),b=document.createElement('b');b.textContent=name(n);d.append(b,'Source '+(i+1));src.append(d);if(n==='*')setTimeout(()=>d.classList.add('you'),calm?0:420)});
  const ws=$$('.w',box);if(calm)return ws.forEach(w=>w.classList.add('in'));let i=0;timer=setInterval(()=>{ws[i]?ws[i++].classList.add('in'):clearInterval(timer)},42)};
 const press=(set,el)=>set.forEach(b=>b.setAttribute('aria-pressed',b===el));
 const qs=$$('.ax-qs button'),ts=$$('.ax-tog button');let touched=false;
 qs.forEach((b,i)=>b.addEventListener('click',()=>{touched=true;qi=i;press(qs,b);show()}));
 ts.forEach((b,i)=>b.addEventListener('click',()=>{touched=true;mode=i?'b':'a';press(ts,b);show()}));
 show();
 new IntersectionObserver((e,io)=>{if(!e[0].isIntersecting)return;io.disconnect();show();
  setTimeout(()=>{if(!touched){mode='b';press(ts,ts[1]);show()}},calm?0:3600)},{threshold:.55}).observe($('.ax-chat'));
 if(!calm&&matchMedia('(pointer:fine) and (min-width:821px)').matches){const c=$('.ax-chat'),z=$('.ax-ask');
  z.addEventListener('pointermove',e=>{const r=z.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.75)*16+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')});
  z.addEventListener('pointerleave',()=>{c.style.removeProperty('--ry');c.style.removeProperty('--rx')})}
}
// 2. exploded page: layers separate with scroll, the item being read lights its layer
const ex=$('.ax-ex');
if(ex){const items=$$('.ax-items li',ex).slice(1),st=$('.ax-stack',ex),ls=$$('.ax-l',ex);let busy=false;
 const upd=()=>{busy=false;const r=ex.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;
  st.style.setProperty('--p',calm?1:Math.min(1,Math.max(.06,(vh*.75-r.top)/(vh*.95))).toFixed(3));
  const line=vh*(innerWidth<821?.74:.5);let best=0,bd=1e9;items.forEach((li,i)=>{const b=li.firstElementChild.getBoundingClientRect(),d=Math.abs((b.top+b.bottom)/2-line);if(d<bd){bd=d;best=i}});
  items.forEach((li,i)=>li.classList.toggle('cur',i===best));ls.forEach(l=>l.classList.toggle('cur',+l.dataset.k===best))};
 addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd()}
})();
