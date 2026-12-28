/* RANKIO v16: the 3D services, the deck and the demos. Without this file every scene rests in its finished position. */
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
const F=['q','snip','cta','ask','why','title','r1','r2','t1','t2'],D=document,$=(s,r=D)=>[...r.querySelectorAll(s)],one=(s,r=D)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,IO='IntersectionObserver'in window;
const mem={get:k=>{try{return sessionStorage.getItem(k)||''}catch(e){return''}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
let name=mem.get('rk-name'),kind=K[mem.get('rk-kind')]?mem.get('rk-kind'):'food';
const base=one('script[data-base]').dataset.base,wait=ms=>new Promise(r=>setTimeout(r,ms));
const words=()=>{const n=name||'Your business';$('[data-name]').forEach(e=>e.textContent=n);$('[data-ini]').forEach(e=>e.textContent=n[0].toUpperCase())};
function paint(){F.forEach((f,i)=>$(`[data-f=${f}]`).forEach(e=>e.textContent=K[kind][i]));words();
 $('[data-photo]').forEach(im=>{const src=base+kind+'.webp';if(im.getAttribute('src')===src)return;im.style.opacity=0;const n=new Image;n.onload=n.onerror=()=>{if(src!==base+kind+'.webp')return;im.src=src;im.style.opacity=1};n.src=src})}
let run=0;async function type(){const r=++run;for(const b of $('.gbar')){const q=one('.q',b);b.classList.add('typing');q.textContent='';for(const c of K[kind][0]){if(r!==run)return;q.textContent+=c;await wait(38)}await wait(500);if(r!==run)return;b.classList.remove('typing')}}
paint();

/* ---- the 3D engine: every part has one position for a progress p from 0 to 1. Only transform and opacity change */
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,io3=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,T=(e,v)=>e.style.transform=v,at=(x,y,z)=>`translate3d(${x.toFixed(2)}em,${y.toFixed(2)}em,${z.toFixed(2)}em)`;
/* each part carries the camera in its own transform and is stacked by depth, so parts never cut through each other */
const cam=(e,rig,part,z)=>{e.style.transform='perspective(110em) '+rig+' '+part;const n=Math.round(z*4)+200;if(e._z!==n)e.style.zIndex=e._z=n};
const make={
 seo(s){const me=one('.me',s),R=$('.row:not(.me)',s),tile=one('[data-tile]',s),board=one('.board',s),bar=one('.gbar',s);return(p,t,m)=>{const q=io3(lim((p-.12)/.62)),a=lim(p/.2),h=Math.sin(Math.PI*q),
  g=`rotateX(${(mix(24,9,p)+m.y*3).toFixed(2)}deg) rotateY(${(mix(-36,-15,p)+m.x*5).toFixed(2)}deg) rotateZ(${mix(6,1.5,p).toFixed(2)}deg)`;
  cam(board,g,'',0);cam(bar,g,at(0,-19,mix(1.6,4,a)),6);cam(me,g,at(0,mix(17.7,-9.9,q),1.6+h*10+q*3.4)+` rotateX(${(h*-10).toFixed(2)}deg)`,12);
  R.forEach((r,i)=>{const k=io3(lim(q*2.2-(2-i)*.55));cam(r,g,at(0,-9.9+(i+k)*9.2,1.6-Math.sin(Math.PI*k)*.8),4)});cam(tile,g,at(23+Math.sin(t*.7)*.5,mix(18,12,p)+Math.sin(t)*.7,9)+` rotateY(${(Math.sin(t*.6)*12).toFixed(2)}deg)`,20)}},
 ads(s){const C=$('.adc',s),L=$('[data-tile]',s),P=[[-23,-15,8],[-22,14,10],[23,-9,9]];return(p,t,m)=>{const a=mix(-216,0,io3(lim(p/.86)))+Math.sin(t*.5)*2.5,
  g=`translateZ(-8em) rotateX(${(mix(-13,-6,p)-m.y*3).toFixed(2)}deg) rotateY(${(m.x*7).toFixed(2)}deg)`;C.forEach((c,i)=>{const d=a+i*72;cam(c,g,`rotateY(${d.toFixed(2)}deg) translateZ(${(18+(i?0:lim((p-.75)/.2)*3)).toFixed(2)}em)`,Math.cos(d*Math.PI/180)*18)});
  L.forEach((l,i)=>cam(l,g,at(P[i][0],P[i][1]+Math.sin(t*.9+i*2)*.8,P[i][2])+` rotateY(${(Math.sin(t*.6+i)*14).toFixed(2)}deg)`,40+i))}},
 ai(s){const card=one('.ans',s),L=$('[data-tile]',s),O=$('.orbit',s);return(p,t,m)=>{const a=mix(-1.4,.9,p)+t*.16,nar=s.clientWidth<560,X=nar?21:25,ry=mix(26,-8,p)+m.x*6,g=`translateZ(3em) rotateX(${(mix(-8,0,p)-m.y*3).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  O.forEach((o,i)=>cam(o,g,`rotateX(47deg) scale(${X/25})`,-20));cam(card,g,at(0,Math.sin(t*.7)*.5,0)+(nar?' scale(.88)':''),0);
  L.forEach((l,i)=>{const d=a+i*Math.PI/2,k=Math.sin(d)*X;cam(l,g,at(Math.cos(d)*X,k*.68+Math.sin(t+i)*.4,k*.73)+` rotateY(${(-ry).toFixed(1)}deg)`,k)})}}};
const M={x:0,y:0,tx:0,ty:0};if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{M.tx=e.clientX/innerWidth*2-1;M.ty=e.clientY/innerHeight*2-1},{passive:true});

if(!calm&&IO){
 const S=$('[data-scene]').map(el=>({el,draw:make[el.dataset.scene](el),p:0,to:0,on:false,o:1})),by=new Map(S.map(s=>[s.el,s]));
 const st=one('[data-stage]'),A=st?$('.sv',st):[],N=st?$('.sv-n button',st):[],nav=st&&one('.sv-n',st);let live=false,typed=false,P=0;
 const fit=()=>{if(!st)return;const v=innerHeight>=620;if(v===live)return;live=v;st.classList.toggle('live',v);nav.hidden=!v;if(!v)A.forEach(a=>{a.classList.remove('now');a.inert=false;$('.st',a).concat($('.sc',a)).forEach(e=>{e.style.opacity=e.style.transform=''})})};fit();addEventListener('resize',fit);
 const span=()=>st.offsetHeight-one('.pin',st).offsetHeight;
 N.forEach((b,i)=>b.addEventListener('click',()=>scrollTo({top:st.getBoundingClientRect().top+scrollY+span()*(i/3+.24)})));
 /* links such as services/#ads land on the right moment of the stage */
 const jump=()=>{const i=live?A.findIndex(a=>'#'+a.id===location.hash):-1;if(i>0)scrollTo({top:st.getBoundingClientRect().top+scrollY+span()*(i/3+.24),behavior:'instant'})};addEventListener('hashchange',jump);addEventListener('load',()=>setTimeout(jump,60));
 const io=new IntersectionObserver(X=>{X.forEach(x=>{by.get(x.target).on=x.isIntersecting});if(!raf&&S.some(s=>s.on)){last=0;raf=requestAnimationFrame(tick)}},{rootMargin:'120px'});let raf=0,last=0,t=0;
 function tick(now){const dt=last?Math.min(now-last,50):16;last=now;t+=dt/1000;const k=1-Math.exp(-dt/130);M.x+=(M.tx-M.x)*k*.5;M.y+=(M.ty-M.y)*k*.5;let any=false;
  if(live){const g=lim(-st.getBoundingClientRect().top/span())*3;P+=(g-P)*k;if(Math.abs(g-P)>1.2)P=g;
   A.forEach((a,i)=>{const l=P-i,inn=i?lim((l+.01)/.16):1,out=i<2?lim((l-.86)/.15):0,see=inn>.001&&out<.999;if(a.classList.contains('now')!==see)a.classList.toggle('now',see);const main=l>=0&&l<1||(!i&&l<0)||(i===2&&l>=1);if(a.inert===main)a.inert=!main;N[i].classList.toggle('on',main);N[i].style.setProperty('--p',lim(l).toFixed(3));if(!see)return;
    const tx=one('.st',a),sc=one('.sc',a),ti=lim(inn*1.5-.5),to=lim(out*1.5),e=io3(inn),f=io3(out);tx.style.opacity=(ti*(1-to)).toFixed(3);T(tx,`translate3d(0,${((1-ti)*14-to*28).toFixed(1)}px,0)`);
    sc.style.opacity=(lim(inn*2)*(1-lim(out*1.8-.8))).toFixed(3);T(sc,`perspective(1400px) translate3d(${((1-e)*26-f*26).toFixed(2)}%,0,${(-(1-e)*420-f*420).toFixed(0)}px) rotateY(${((1-e)*-48+f*48).toFixed(1)}deg)`);
    const s=by.get(sc);s.to=lim(l/.8);s.p=s.to})}
  for(const s of S){if(!s.on)continue;any=true;const inStage=live&&st.contains(s.el);if(inStage&&!s.el.closest('.sv').classList.contains('now'))continue;if(!inStage){const r=s.el.getBoundingClientRect();s.to=lim((innerHeight*.95-r.top)/(innerHeight*.75));if(s.el.closest('.top-h'))s.to=1;s.p+=(s.to-s.p)*k*.45}s.draw(s.p,t,M)}
  raf=any&&!D.hidden?requestAnimationFrame(tick):0}
 S.forEach(s=>io.observe(s.el));D.addEventListener('visibilitychange',()=>{if(!D.hidden&&!raf){last=0;raf=requestAnimationFrame(tick)}});
 if(st)new IntersectionObserver((x,o)=>{if(x[0].isIntersecting&&!typed){typed=true;type();o.disconnect()}},{threshold:.2}).observe(one('.pin',st));
 /* one quiet entrance: larger blocks rise a little when they first come into view */
 const up=$('.deck,.pcs .pc,.plan,.kr article,.fx li,.faq').filter(e=>e.getBoundingClientRect().top>innerHeight);up.forEach(e=>e.style.opacity=0);const o2=new IntersectionObserver(X=>X.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;o2.unobserve(e);e.style.opacity='';e.animate([{opacity:0,transform:'perspective(1200px) translateY(56px) rotateX(-10deg)'},{opacity:1,transform:'none'}],{duration:950,delay:innerWidth>820&&!e.matches('.deck,.fx li,.faq')?[...e.parentNode.children].indexOf(e)*110:0,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})}),{rootMargin:'0px 0px -8% 0px'});up.forEach(e=>o2.observe(e))
}
$('[name=rk-kind]').forEach(r=>{r.checked=r.value===kind;r.addEventListener('change',()=>{kind=r.value;mem.set('rk-kind',kind);run++;$('.typing').forEach(e=>e.classList.remove('typing'));paint();const f=r.closest('.kinds');f.scrollTo({left:r.parentNode.offsetLeft-f.clientWidth/2+50,behavior:calm?'auto':'smooth'})})});
$('[data-in-name]').forEach(i=>{i.value=name;i.addEventListener('input',()=>{name=i.value.replace(/\s+/g,' ').trim();mem.set('rk-name',name);words()})});

/* the deck: the chosen sheet comes forward, earlier ones slide away */
const dk=one('[data-deck]');if(dk){const H=$('.sheet',dk),B=$('[role=tab]');dk.classList.add('on');
 const pick=(n,f)=>{B.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});H.forEach((h,i)=>{const d=i-n;h.classList.toggle('back',d!==0);h.inert=d!==0;h.style.zIndex=9-Math.abs(d);h.style.opacity=d<0?0:d>3?0:1;h.style.transform=d<0?'translate3d(-26%,34px,160px) rotateZ(-9deg) rotateY(24deg)':`translate3d(0,${-d*24}px,${-d*90}px)`});if(f)B[n].focus()};
 B.forEach((b,i)=>{b.addEventListener('click',()=>pick(i));b.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();pick((i+k+5)%5,1)}})});pick(0)}
/* the address and the choice typed on another page arrive in the form */
const A=new URLSearchParams(location.search),fs=D.getElementById('fSite');
if(fs){const v=(A.get('site')||'').trim().slice(0,200);if(v)fs.value=/^https?:\/\//i.test(v)?v:'https://'+v;const r=$('[name=fServiceOpt]').find(x=>x.value===A.get('help'));if(r){r.checked=true;r.dispatchEvent(new Event('change'))}if(v)D.getElementById('audit').scrollIntoView()}
const fi=D.getElementById('faqFind');if(fi){const H=D.getElementById('faqHits'),Q=$('.faq');fi.form.addEventListener('submit',e=>e.preventDefault());fi.addEventListener('input',()=>{const t=fi.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;Q.forEach(f=>{const y=t.every(w=>f.textContent.toLowerCase().includes(w));f.hidden=!y;n+=y});H.textContent=!t.length?'':n?`${n} answer${n>1?'s':''}`:'No match. Email hello@rankio.agency and we will answer it.'})}
const f1=one('#faq .q');if(f1&&!fi)f1.click();

/* the hero's text and button follow the real height of its headline */
const hp=one('.gh-panel'),hc=hp&&one('.gh-content',hp);if(hc){const fit=()=>hp.style.setProperty('--cb',Math.round(hc.getBoundingClientRect().bottom-hp.getBoundingClientRect().top+4)+'px');new ResizeObserver(fit).observe(hc);addEventListener('resize',fit);D.fonts.ready.then(fit);fit()}

/* header glass. Chrome bends the page at the rim through a map drawn to each piece's size; other browsers get plain frosted glass */
const nv=one('#nav'),ghx=one('.ghero');if(nv){
if(window.chrome||navigator.userAgentData){const NS='http://www.w3.org/2000/svg',g=D.createElementNS(NS,'svg');for(const[k,v]of[['width',0],['height',0],['aria-hidden','true']])g.setAttribute(k,v);g.style.position='absolute';D.body.appendChild(g);const PAD=24;
 $('.gl',nv).forEach((l,n)=>{const f=D.createElementNS(NS,'filter');f.id='lg'+n;g.appendChild(f);let was='',t;
  const draw=()=>{const W=l.offsetWidth,H=l.offsetHeight;if(!W||was===W+'x'+H)return;was=W+'x'+H;const w=W-2*PAD,h=H-2*PAD,r=h/2,bz=h*.36,c=D.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),d=x.createImageData(W,H),p=d.data;
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=i+.5-W/2,Y=j+.5-H/2,cx=Math.max(Math.abs(X)-(w/2-r),0)*Math.sign(X),o=Math.hypot(cx,Y)||1,e=r-o;let k=e<bz?Math.pow(1-Math.max(e,0)/bz,1.8):0;const a=(j*W+i)*4;p[a]=128+cx/o*k*127;p[a+1]=128+Y/o*k*127;p[a+2]=128;p[a+3]=255}
   x.putImageData(d,0,0);for(const[k,v]of[['x',0],['y',0],['width',W],['height',H],['filterUnits','userSpaceOnUse'],['color-interpolation-filters','sRGB']])f.setAttribute(k,v);
   f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="b"/><feDisplacementMap in="b" in2="m" scale="${PAD*2}" xChannelSelector="R" yChannelSelector="G"/>`;l.style.backdropFilter=`url(#lg${n}) saturate(1.6)`};
  new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(draw,was?120:0)}).observe(l)})}
const mid=()=>{const b=nv.getBoundingClientRect();return[b.left+80,b.top+b.height/2]},dark=()=>{for(const e of D.elementsFromPoint(...mid())){if(nv.contains(e)||e.closest('#mobileMenu')||e.offsetWidth<innerWidth*.6)continue;const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m[3]===undefined||+m[3]>.5))return .21*m[0]+.72*m[1]+.07*m[2]<80}return false};
let q=0;const look=()=>{q=0;const h=!!ghx&&ghx.getBoundingClientRect().bottom>mid()[1];nv.classList.toggle('on-dark',!h&&dark());nv.style.setProperty('--sx',(18+scrollY/8%70)+'%')},ask=()=>{q=q||requestAnimationFrame(look)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);look();nv.addEventListener('pointermove',e=>nv.style.setProperty('--sx',e.clientX-nv.getBoundingClientRect().left+'px'));
/* the drop of glass slides between links and swells on the way */
const bx=one('.nav-links',nv),ln=D.createElement('span');ln.className='lens';bx.appendChild(ln);const act=one('a.active',bx);let on;const go=a=>{ln.style.opacity=a?1:0;if(!a){on=a;return}ln.style.left=a.offsetLeft+'px';ln.style.width=a.offsetWidth+'px';if(!calm&&on&&on!==a)ln.animate([{scale:'1 1'},{scale:'1.14 1.3',offset:.4},{scale:'1 1'}],{duration:560,easing:'ease-in-out'});on=a};
$('a',bx).forEach(a=>{a.addEventListener('pointerenter',()=>go(a));a.addEventListener('focus',()=>go(a))});bx.addEventListener('pointerleave',()=>go(act));bx.addEventListener('focusout',()=>go(act));addEventListener('resize',()=>go(act));D.fonts.ready.then(()=>go(act));go(act)}

/* footer: page names slide in once; the letters of the name climb to one line as you reach the end */
const ftr=one('[data-foot]');if(ftr&&!calm&&IO){const wd=one('.word',ftr),L=$('span',wd),ft=one('.ft',ftr);$('.big span',ft).forEach((e,i)=>e.style.setProperty('--n',i));
 if(ft.getBoundingClientRect().top>innerHeight){ft.classList.add('up','up-go');const o=new IntersectionObserver(x=>{if(!x[0].isIntersecting)return;o.disconnect();ft.classList.remove('up');setTimeout(()=>ft.classList.remove('up-go'),1500)},{rootMargin:'0px 0px -12% 0px'});o.observe(ft)}
 let near=false,r=0;const climb=()=>{r=0;const b=wd.getBoundingClientRect(),p=lim((innerHeight-b.top)/(b.height*.96));L.forEach((l,i)=>{const t=lim((p-i*.07)/.62),k=1-(1-t)**3;l.style.transform=`translate3d(0,${((1-k)*102).toFixed(2)}%,0)`});wd.style.setProperty('--lx',(p*88).toFixed(1)+'cqw')},ask=()=>{if(near)r=r||requestAnimationFrame(climb)};
 new IntersectionObserver(x=>{near=x[0].isIntersecting;climb()},{rootMargin:'200px'}).observe(wd);addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask)}
})();
