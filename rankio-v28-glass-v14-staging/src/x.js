/* RANKIO v14 demos. Everything reads correctly without this file: it adds the typing, the climb and the visitor's own name. */
(()=>{
const K={
store:['leather bag online','Handmade bags, shipped to your door. See the full range.','Carried for years.','Shop now','Where can I buy a good leather bag?','Its product pages list the materials, the sizes and the returns policy.','Leather bags','A marketplace','A bigger shop'],
fashion:['black evening heels','New arrivals, a size guide and free returns.','Dressed for the entrance.','Shop now','Where can I find classic black heels?','Its size guide and product pages answer the usual questions.','Evening shoes','A marketplace','A high-street chain'],
food:['dinner for two tonight','See the menu, the wine list and tonight’s free tables.','Save room for this.','Book now','Where should we eat tonight?','Its menu, prices and opening hours are easy to check.','Book a table','A booking app','The place next door'],
clinic:['dentist near me','Opening hours, prices and online booking for new patients.','Care that takes its time.','Book now','Can you suggest a dentist for a nervous patient?','Its site explains each treatment and what it costs.','New patients welcome','A directory','The clinic down the road'],
estate:['homes for sale near me','New listings with floor plans, prices and viewing times.','Come home to this.','Learn more','Who should I talk to about buying a house here?','Its area guides cover prices, schools and viewing times.','Homes for sale','A property portal','A national agency'],
saas:['best invoicing software','Plans, pricing and a side-by-side comparison on one page.','Less admin. More building.','Sign up','Which invoicing tool suits a small team?','Its comparison page explains who each plan is for.','Invoicing software','A review site','A bigger rival'],
coach:['personal trainer near me','Programmes, prices and a first session you can book today.','Start lighter. Finish stronger.','Book now','How do I find a trainer for a beginner?','Its programme pages explain the first four weeks.','Personal training','A directory','The gym in town'],
home:['electrician near me','Call-out times, prices and areas covered.','Light, by tonight.','Get quote','Who can fix my lights today?','Its site lists areas covered, call-out times and prices.','Electrician','A directory','A bigger firm']};
const CUT={store:1,clinic:1,fashion:1},D=document,$=(s,r=D)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem={get:k=>{try{return sessionStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
let name=mem.get('rk-name'),kind=K[mem.get('rk-kind')]?mem.get('rk-kind'):'food';
const fields=['q','snip','line','cta','ask','why','title','r1','r2'];
const base=(D.querySelector('[data-base]')||{dataset:{}}).dataset.base||'assets/photo/';
const wait=ms=>new Promise(r=>setTimeout(r,ms));

function words(){const n=name||'Your business';$('[data-name]').forEach(e=>e.textContent=n);$('[data-ini]').forEach(e=>e.textContent=n[0].toUpperCase())}
function paint(){fields.forEach((f,i)=>$(`[data-f=${f}]`).forEach(e=>e.textContent=K[kind][i]));words();
 $('[data-photo]').forEach(im=>{const box=im.parentNode,src=base+kind+'.webp';if(im.getAttribute('src')===src)return;im.style.opacity=0;const n=new Image();n.onload=n.onerror=()=>{if(src!==base+kind+'.webp')return;im.src=src;box.dataset.k=kind;box.classList.toggle('cut',!!CUT[kind]);im.style.opacity=1};n.src=src});}

/* one run token per demo, so a new choice always cancels the old run */
const run=new WeakMap,begin=el=>{const t={};run.set(el,t);return()=>run.get(el)===t};
async function type(el,text,ok){const bar=el.closest('.bar');bar.classList.add('typing');el.textContent='';for(const c of text){if(!ok())return;el.textContent+=c;await wait(34)}await wait(260);if(ok())bar.classList.remove('typing')}
async function serp(el){const ok=begin(el),q=el.querySelector('.bar [data-f]'),ov=el.querySelector('.ovw'),ul=el.querySelector('.rows'),me=ul&&ul.querySelector('.me');
 if(calm)return;if(me){ul.append(me);el.classList.add('low')}
 if(ov)ov.style.opacity=0;await type(q,K[kind][fields.indexOf(q.dataset.f)],ok);if(ov&&ok()){ov.style.opacity=1;ov.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'})}if(!ok()||!me)return;await wait(650);if(!ok())return;
 const li=[...ul.children],a=li.map(e=>e.offsetTop);ul.prepend(me);el.classList.remove('low');
 li.forEach((e,i)=>{const d=a[i]-e.offsetTop;if(d)e.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:e===me?1100:800,delay:e===me?0:120,easing:'cubic-bezier(.65,0,.2,1)',fill:'backwards'})})}
async function ad(el){const ok=begin(el);if(calm)return;el.classList.add('low');await wait(1900);if(ok())el.classList.remove('low')}
async function chat(el){const ok=begin(el),r=el.querySelector('[data-reply]');if(calm)return;
 const W=$('.w',r);r.classList.add('think');W.forEach(w=>w.style.opacity=0);await wait(700);for(const w of W){if(!ok())return;w.style.opacity=1;await wait(55)}r.classList.remove('think')}
function split(r){$('[data-f]',r).forEach(e=>{e.textContent='';K[kind][5].split(' ').forEach((w,i)=>{if(i)e.append(' ');const s=D.createElement('span');s.className='w';s.textContent=w;e.append(s)})})}
const play=el=>{if(el.offsetParent===null)return;const t=el.dataset.demo;if(t==='chat'){const r=el.querySelector('[data-reply]');split(r);chat(el)}else(t==='serp'?serp:ad)(el)};
const demos=$('[data-demo]'),seen=new WeakSet;
if('IntersectionObserver'in window){const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);seen.add(e.target);play(e.target)}}),{threshold:.35});demos.forEach(d=>io.observe(d))}
const replay=()=>demos.forEach(d=>seen.has(d)&&play(d));

$('[name=rk-kind]').forEach(r=>{r.checked=r.value===kind;r.addEventListener('change',()=>{kind=r.value;mem.set('rk-kind',kind);demos.forEach(d=>run.delete(d));paint();replay();const f=r.closest('.kinds');f.scrollTo({left:r.parentNode.offsetLeft-f.clientWidth/2+40,behavior:calm?'auto':'smooth'})})});
$('[data-in-name]').forEach(i=>{i.value=name;i.addEventListener('input',()=>{name=i.value.replace(/\s+/g,' ').trim();mem.set('rk-name',name);words()})});
paint();

/* tabs */
$('[role=tablist]').forEach(l=>{const T=$('[role=tab]',l),go=(t,f)=>{T.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=D.getElementById(x.getAttribute('aria-controls'));if(p.hidden===on){p.hidden=!on;if(on&&!calm)p.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'})}if(on)$('[data-demo]',p).forEach(d=>{seen.add(d);play(d)})});if(f)t.focus()};
 T.forEach((t,i)=>{t.addEventListener('click',()=>go(t));t.addEventListener('keydown',e=>{const n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(n){e.preventDefault();go(T[(i+n+T.length)%T.length],1)}})})});

/* search the questions */
const find=D.getElementById('faqFind');if(find){const F=$('.faq'),out=D.getElementById('faqHits');const f=()=>{const w=find.value.toLowerCase().split(/\s+/).filter(x=>x.length>1);let n=0;F.forEach(x=>{const h=w.every(k=>x.textContent.toLowerCase().includes(k));x.style.display=h?'':'none';n+=h});out.textContent=!w.length?'':n?`${n} ${n>1?'answers':'answer'} below`:'No match. Email hello@rankio.agency and we will answer it.'};find.addEventListener('input',f);find.form.addEventListener('submit',e=>{e.preventDefault();f();D.getElementById('faq').scrollIntoView({behavior:calm?'auto':'smooth'})})}
/* the address typed into the closing bar arrives in the audit form */
const S=D.getElementById('fSite');if(S&&!S.value){const v=new URLSearchParams(location.search).get('site');if(v)S.value=/^https?:\/\//i.test(v)?v:'https://'+v}
/* the header highlight is measured, so measure again once the fonts are in */
if(D.fonts)D.fonts.ready.then(()=>dispatchEvent(new Event("resize")));
/* one quiet entrance for section headings */
if(!calm&&'IntersectionObserver'in window){const h=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){h.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(.22,1,.36,1)'})}}));$('.x h2').forEach(e=>h.observe(e))}
})();
