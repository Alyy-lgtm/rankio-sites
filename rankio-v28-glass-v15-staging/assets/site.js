/* RANKIO v15 demos and motion. The pages read correctly without this file. */
(()=>{
/* search, snippet, button, question, reason, title, rival 1, rival 2, rival title 1, rival title 2 */
const K={
food:['dinner for two tonight','See the menu, the wine list and tonight’s free tables.','Book now','Where should we eat tonight?','Its menu, prices and opening hours are easy to check.','Book a table','A booking app','The place next door','Tables near you, sorted by time','Our menu and opening times'],
store:['leather bag online','Handmade bags, shipped to your door. See the full range.','Shop now','Where can I buy a good leather bag?','Its product pages list the materials, the sizes and the returns policy.','Leather bags','A marketplace','A bigger shop','Leather bags from many sellers','Bags and accessories, all brands'],
fashion:['black evening heels','New arrivals, a size guide and free returns.','Shop now','Where can I find classic black heels?','Its size guide and product pages answer the usual questions.','Evening shoes','A marketplace','A high-street chain','Black heels from many sellers','Women’s shoes, new season'],
clinic:['dentist near me','Opening hours, prices and online booking for new patients.','Book now','Can you suggest a dentist for a nervous patient?','Its site explains each treatment and what it costs.','New patients welcome','A directory','The clinic down the road','Dentists in your area, listed','Meet our dental team'],
estate:['homes for sale near me','New listings with floor plans, prices and viewing times.','Learn more','Who should I talk to about buying a house here?','Its area guides cover prices, schools and viewing times.','Homes for sale','A property portal','A national agency','Every listing near you, by price','Find your nearest branch'],
saas:['best invoicing software','Plans, pricing and a side-by-side comparison on one page.','Sign up','Which invoicing tool suits a small team?','Its comparison page explains who each plan is for.','Invoicing software','A review site','A bigger rival','Invoicing tools, compared','Accounting for large teams'],
coach:['personal trainer near me','Programmes, prices and a first session you can book today.','Book now','How do I find a trainer for a beginner?','Its programme pages explain the first four weeks.','Personal training','A directory','The gym in town','Trainers in your area, listed','Classes and opening times'],
home:['electrician near me','Call-out times, prices and areas covered.','Get quote','Who can fix my lights today?','Its site lists areas covered, call-out times and prices.','Electrician','A directory','A bigger firm','Local trades, listed by area','Commercial electrical work']};
const F=['q','snip','cta','ask','why','title','r1','r2','t1','t2'],D=document,$=(s,r=D)=>[...r.querySelectorAll(s)],one=s=>D.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,E='cubic-bezier(.16,1,.3,1)',IO='IntersectionObserver'in window;
const mem={get:k=>{try{return sessionStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
let name=mem.get('rk-name'),kind=K[mem.get('rk-kind')]?mem.get('rk-kind'):'food';
const base=one('script[data-base]').dataset.base,wait=ms=>new Promise(r=>setTimeout(r,ms));
const words=()=>{const n=name||'Your business';$('[data-name]').forEach(e=>e.textContent=n);$('[data-ini]').forEach(e=>e.textContent=n[0].toUpperCase())};
function paint(){F.forEach((f,i)=>$(`[data-f=${f}]`).forEach(e=>e.textContent=K[kind][i]));words();
 $('[data-photo]').forEach(im=>{const src=base+kind+'.webp';if(im.getAttribute('src')===src)return;im.style.opacity=0;const n=new Image;n.onload=n.onerror=()=>{if(src!==base+kind+'.webp')return;im.src=src;im.style.opacity=1};n.src=src})}

/* a new choice always cancels the run before it */
const run=new WeakMap,begin=el=>{const t={};run.set(el,t);return()=>run.get(el)===t};
async function serp(el){const ok=begin(el),bar=el.querySelector('.bar'),q=bar.querySelector('[data-f]'),ol=el.querySelector('ol'),me=ol.querySelector('.me');ol.append(me);el.classList.add('low');bar.classList.add('typing');q.textContent='';for(const c of K[kind][0]){if(!ok())return;q.textContent+=c;await wait(36)}await wait(500);if(!ok())return;bar.classList.remove('typing');
 const L=[...ol.children],a=L.map(e=>e.offsetTop);ol.prepend(me);el.classList.remove('low');L.forEach((e,i)=>{const d=a[i]-e.offsetTop;if(d)e.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:e===me?1200:900,delay:e===me?0:110,easing:'cubic-bezier(.65,0,.2,1)',fill:'backwards'})})}
async function chat(el){const ok=begin(el),y=el.querySelector('[data-f=why]');y.textContent='';K[kind][4].split(' ').forEach((w,i)=>{if(i)y.append(' ');const s=D.createElement('span');s.className='w';s.textContent=w;s.style.opacity=0;y.append(s)});await wait(700);for(const w of $('.w',y)){if(!ok())return;w.style.opacity=1;await wait(75)}}
async function ad(el){const ok=begin(el);el.classList.add('low');await wait(1500);if(ok())el.classList.remove('low')}
async function track(el){const ok=begin(el),L=$('li',el);L.forEach(l=>l.classList.add('wt'));for(const l of L){await wait(420);if(!ok())return;l.classList.remove('wt')}}
const go={serp,chat,ad,track},demos=$('[data-demo]'),seen=new WeakSet,play=d=>{seen.add(d);go[d.dataset.demo](d)};
paint();
$('[name=rk-kind]').forEach(r=>{r.checked=r.value===kind;r.addEventListener('change',()=>{kind=r.value;mem.set('rk-kind',kind);demos.forEach(d=>run.delete(d));paint();if(!calm)demos.forEach(d=>seen.has(d)&&d.dataset.demo!=='track'&&play(d));const f=r.closest('.kinds');f.scrollTo({left:r.parentNode.offsetLeft-f.clientWidth/2+50,behavior:calm?'auto':'smooth'})})});
$('[data-in-name]').forEach(i=>{i.value=name;i.addEventListener('input',()=>{name=i.value.replace(/\s+/g,' ').trim();mem.set('rk-name',name);words()})});

if(IO&&!calm){
 const once=(L,f,o)=>{const io=new IntersectionObserver(X=>X.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);f(x.target)}}),o);L.forEach(e=>io.observe(e))};
 once(demos,play,{threshold:.35});
 /* the line between two rows draws itself as you reach it */
 const W=$('.wire');W.forEach(w=>w.classList.add('dr'));once(W,w=>w.classList.add('go'),{rootMargin:'0px 0px -18% 0px'});
 /* panels rise into place, only when they start below the screen */
 const up=$('.zw,.grid6 .fc,.kr .fc,.plan,.code,h2.mid').filter(e=>e.getBoundingClientRect().top>innerHeight);
 up.forEach(e=>e.style.opacity=0);const show=e=>{e.style.opacity='';const k=[...e.parentNode.children].indexOf(e),z=e.matches('.zw');e.animate([{opacity:0,transform:z?'perspective(1200px) translateY(64px) rotateX(9deg)':'translateY(38px)'},{opacity:1,transform:'none'}],{duration:z?1000:800,delay:e.matches('.fc,.plan')&&innerWidth>820?k%3*90:0,easing:E,fill:'backwards'})};
 once(up,show,{rootMargin:'0px 0px -8% 0px'});
 const w=one('[data-wall]');if(w)new IntersectionObserver(x=>w.classList.toggle('off',!x[0].isIntersecting)).observe(w);
 const s=one('[data-seg]');if(s){let i=0,on=0;new IntersectionObserver(x=>on=x[0].isIntersecting).observe(s);setInterval(()=>{if(!on||D.hidden)return;const L=[...s.children];L[i].classList.remove('on');i=(i+1)%L.length;L[i].classList.add('on')},2200)}
}

/* the address and the choice typed on another page arrive in the form */
const A=new URLSearchParams(location.search),fs=D.getElementById('fSite');
if(fs){const v=(A.get('site')||'').trim().slice(0,200);if(v)fs.value=/^https?:\/\//i.test(v)?v:'https://'+v;const r=$('[name=fServiceOpt]').find(x=>x.value===A.get('help'));if(r){r.checked=true;r.dispatchEvent(new Event('change'))}if(v)D.getElementById('audit').scrollIntoView()}
const fi=D.getElementById('faqFind');if(fi){const H=D.getElementById('faqHits'),Q=$('.faq');fi.form.addEventListener('submit',e=>e.preventDefault());fi.addEventListener('input',()=>{const t=fi.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;Q.forEach(f=>{const y=t.every(w=>f.textContent.toLowerCase().includes(w));f.hidden=!y;n+=y});H.textContent=!t.length?'':n?`${n} answer${n>1?'s':''}`:'No match. Email hello@rankio.agency and we will answer it.'})}
const f1=one('.faqs .q');if(f1&&!fi)f1.click();

/* footer: a savanna at dusk in dots, drawn once when it comes near */
const c=D.getElementById('land');if(c){const X=c.getContext('2d'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];let W0=0;
const draw=()=>{const W=c.clientWidth,H=c.clientHeight;if(!W||W===W0)return;W0=W;const d=Math.min(devicePixelRatio||1,2),G=W<700?2.5:3;c.width=W*d;c.height=H*d;X.scale(d,d);
 const cols=Math.ceil(W/G),rows=Math.ceil(H/G),sx=W*.72,sy=H*.40,sr=H*.17,n=(x,f,p)=>Math.sin(x/f+p);
 const far=x=>H*.56+H*.050*n(x,150,.400)+H*.022*n(x,47,1),mid=x=>H*.70+H*.050*n(x,210,2)+H*.016*n(x,60,.300),near=x=>H*.86+H*.025*n(x,260,1.100);
 const T=[[.15,1.150],[.5,.500],[.9,.800]].map(([p,k])=>{const x=W*p,g=near(x)+4;return{x,g,k:k*H/300}});
 const tree=(x,y)=>{for(const t of T){const k=t.k,u=(x-t.x)/k,v=(t.g-y)/k;if(v<0||v>150)continue;if(v<92&&Math.abs(u-n(v,30,0)*3)<3.400-v*.018)return.95;if(v>48&&v<96){const s=(v-48)/48;if(Math.abs(u-s*34)<2.200||Math.abs(u+s*30)<2.200)return.9}for(const[a,b,rx,ry]of[[0,104,66,11],[-32,94,34,8],[38,96,32,8]]){const e=((u-a)/rx)**2+((v-b)/ry)**2;if(e<1)return.98-e*.35}}return 0};
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*G,y=j*G,r=Math.hypot(x-sx,y-sy);let v=0,h='#c48a06';const t=tree(x,y);
  if(t){v=t;h='#f0c464'}else if(y>near(x)){v=.50-(y-near(x))/(H*.5);h='#7d5a1c'}else if(y>mid(x)){v=.62-(y-mid(x))/(H*.34);h='#8f6a22'}else if(y>far(x)){v=.55-(y-far(x))/(H*.30);h='#a87a1c'}else if(r<sr){v=.94-(y-sy+sr)/(sr*5);h='#f5d58a'}else v=Math.max(0,.34-r/(H*2.200))*.8;
  if(v*16>B[(j&3)*4+(i&3)]+.5){X.fillStyle=h;X.fillRect(x,y,G*.62,G*.62)}}};
 if(IO){const io=new IntersectionObserver(x=>{if(x[0].isIntersecting){draw();io.disconnect();addEventListener('resize',draw)}},{rootMargin:'400px'});io.observe(c)}else draw()}
})();
