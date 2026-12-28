/* RANKIO v16: the 3D services, the deck and the demos. Without this file every scene rests in its finished position. */
(()=>{
const D=document,$=(s,r=D)=>[...r.querySelectorAll(s)],one=(s,r=D)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,IO='IntersectionObserver'in window;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let run=0;async function type(){const r=++run;for(const b of $('.gbar')){const q=one('.q',b),t=q.textContent;b.classList.add('typing');q.textContent='';for(const c of t){if(r!==run)return;q.textContent+=c;await wait(38)}await wait(500);if(r!==run)return;b.classList.remove('typing')}}

/* ---- the 3D engine: every part has one position for a progress p from 0 to 1. Only transform and opacity change */
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,io3=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,T=(e,v)=>e.style.transform=v,at=(x,y,z)=>`translate3d(${x.toFixed(2)}em,${y.toFixed(2)}em,${z.toFixed(2)}em)`;
/* each part carries the camera in its own transform and is stacked by depth, so parts never cut through each other */
const cam=(e,rig,part,z)=>{e.style.transform='perspective(110em) '+rig+' '+part;const n=Math.round(z*4)+200;if(e._z!==n)e.style.zIndex=e._z=n};
const make={
 seo(s){const me=one('.me',s),R=$('.row:not(.me)',s),tile=one('[data-tile]',s),board=one('.board',s),bar=one('.gbar',s);return(p,t,m)=>{const q=io3(lim((p-.12)/.62)),a=lim(p/.2),h=Math.sin(Math.PI*q),
  g=`rotateX(${(mix(24,9,p)+m.y*3).toFixed(2)}deg) rotateY(${(mix(-36,-15,p)+m.x*5).toFixed(2)}deg) rotateZ(${mix(6,1.5,p).toFixed(2)}deg)`;
  cam(board,g,'',0);cam(bar,g,at(0,-19,mix(1.6,4,a)),6);cam(me,g,at(0,mix(17.7,-9.9,q),1.6+h*10+q*3.4)+` rotateX(${(h*-10).toFixed(2)}deg)`,12);
  R.forEach((r,i)=>{const k=io3(lim(q*2.2-(2-i)*.55));cam(r,g,at(0,-9.9+(i+k)*9.2,1.6-Math.sin(Math.PI*k)*.8),4)});cam(tile,g,at(23+Math.sin(t*.7)*.5,mix(18,12,p)+Math.sin(t)*.7,9)+` rotateY(${(Math.sin(t*.6)*12).toFixed(2)}deg)`,20)}},
 ads(s){const C=$('.adc',s),L=$('[data-tile]',s),P=[[-23,-15,8],[-22,14,10],[23,-9,9]];return(p,t,m)=>{const a=mix(-300,0,io3(lim(p/.86)))+Math.sin(t*.5)*2.5,
  g=`translateZ(-8em) rotateX(${(mix(-13,-6,p)-m.y*3).toFixed(2)}deg) rotateY(${(m.x*7).toFixed(2)}deg)`;C.forEach((c,i)=>{const d=a+i*60;cam(c,g,`rotateY(${d.toFixed(2)}deg) translateZ(${(19+(i?0:lim((p-.75)/.2)*3)).toFixed(2)}em)`,Math.cos(d*Math.PI/180)*19)});
  L.forEach((l,i)=>cam(l,g,at(P[i][0],P[i][1]+Math.sin(t*.9+i*2)*.8,P[i][2])+` rotateY(${(Math.sin(t*.6+i)*14).toFixed(2)}deg)`,40+i))}},
 ai(s){const card=one('.ans',s),L=$('[data-tile]',s),O=$('.orbit',s);return(p,t,m)=>{const a=mix(-1.4,.9,p)+t*.16,nar=s.clientWidth<560,X=nar?21:25,ry=mix(26,-8,p)+m.x*6,g=`translateZ(3em) rotateX(${(mix(-8,0,p)-m.y*3).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  O.forEach((o,i)=>cam(o,g,`rotateX(47deg) scale(${X/25})`,-20));cam(card,g,at(0,Math.sin(t*.7)*.5,0)+(nar?' scale(.88)':''),0);
  L.forEach((l,i)=>{const d=a+i*Math.PI/2,k=Math.sin(d)*X;cam(l,g,at(Math.cos(d)*X,k*.84+Math.sin(t+i)*.4,k*.73)+` rotateY(${(-ry).toFixed(1)}deg)`,k)})}}};
const M={x:0,y:0,tx:0,ty:0};if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{M.tx=e.clientX/innerWidth*2-1;M.ty=e.clientY/innerHeight*2-1},{passive:true});

if(!calm&&IO){
 const S=$('[data-scene]').map(el=>({el,draw:make[el.dataset.scene](el),p:0,to:0,on:false,o:1})),by=new Map(S.map(s=>[s.el,s]));
 const st=one('[data-stage]'),A=st?$('.sv',st):[],N=st?$('.sv-n button',st):[],nav=st&&one('.sv-n',st);let live=false,typed=false,P=0;
 const fit=()=>{if(!st)return;const v=innerHeight>=620;if(v===live)return;live=v;st.classList.toggle('live',v);nav.hidden=!v;if(!v)A.forEach(a=>{a.classList.remove('now');a.inert=false;$('.st',a).concat($('.sc',a)).forEach(e=>{e.style.opacity=e.style.transform=''})})};fit();addEventListener('resize',fit);
 const span=()=>st.offsetHeight-one('.pin',st).offsetHeight;
 N.forEach((b,i)=>b.addEventListener('click',()=>scrollTo({top:st.getBoundingClientRect().top+scrollY+span()*(i/3+.24)})));
 /* links such as services/#ads land on the right moment of the stage */
 const jump=()=>{const i=live?A.findIndex(a=>'#'+a.id===location.hash):-1;if(i>0)scrollTo({top:st.getBoundingClientRect().top+scrollY+span()*(i/3+.24),behavior:'instant'})};addEventListener('hashchange',jump);addEventListener('load',()=>setTimeout(jump,60));
 const io=new IntersectionObserver(X=>{X.forEach(x=>{by.get(x.target).on=x.isIntersecting});if(!raf&&S.some(s=>s.on)){last=0;raf=requestAnimationFrame(tick)}},{rootMargin:'120px'});let raf=0,last=0,t=0,still=0;const touch=!matchMedia('(hover:hover)').matches;addEventListener('scroll',()=>{still=0;if(!raf&&S.some(s=>s.on)){last=0;raf=requestAnimationFrame(tick)}},{passive:true});
 function tick(now){const dt=last?Math.min(now-last,50):16;last=now;if(!touch)t+=dt/1000;let moved=false;const k=1-Math.exp(-dt/130);M.x+=(M.tx-M.x)*k*.5;M.y+=(M.ty-M.y)*k*.5;let any=false;
  if(live){const g=lim(-st.getBoundingClientRect().top/span())*3;if(Math.abs(g-P)>.0005)moved=true;P+=(g-P)*k;if(Math.abs(g-P)>1.2)P=g;
   A.forEach((a,i)=>{const l=P-i,inn=i?lim((l+.01)/.16):1,out=i<2?lim((l-.86)/.15):0,see=inn>.001&&out<.999;if(a.classList.contains('now')!==see)a.classList.toggle('now',see);const main=l>=0&&l<1||(!i&&l<0)||(i===2&&l>=1);if(a.inert===main)a.inert=!main;N[i].classList.toggle('on',main);N[i].style.setProperty('--p',lim(l).toFixed(3));if(!see)return;
    const tx=one('.st',a),sc=one('.sc',a),ti=lim(inn*1.5-.5),to=lim(out*1.5),e=io3(inn),f=io3(out);tx.style.opacity=(ti*(1-to)).toFixed(3);T(tx,`translate3d(0,${((1-ti)*14-to*28).toFixed(1)}px,0)`);
    sc.style.opacity=(lim(inn*2)*(1-lim(out*1.8-.8))).toFixed(3);T(sc,`perspective(1400px) translate3d(${((1-e)*26-f*26).toFixed(2)}%,0,${(-(1-e)*420-f*420).toFixed(0)}px) rotateY(${((1-e)*-48+f*48).toFixed(1)}deg)`);
    const s=by.get(sc);s.to=lim(l/.8);s.p=s.to})}
  for(const s of S){if(!s.on)continue;any=true;const inStage=live&&st.contains(s.el);if(inStage&&!s.el.closest('.sv').classList.contains('now'))continue;if(!inStage){const r=s.el.getBoundingClientRect();s.to=lim((innerHeight*.95-r.top)/(innerHeight*.75));if(s.el.closest('.top-h'))s.to=1;if(Math.abs(s.to-s.p)>.0005)moved=true;s.p+=(s.to-s.p)*k*.45}s.draw(s.p,t,M)}
  still=moved?0:still+1;raf=any&&!D.hidden&&!(touch&&still>20)?requestAnimationFrame(tick):0}
 S.forEach(s=>io.observe(s.el));D.addEventListener('visibilitychange',()=>{if(!D.hidden&&!raf){last=0;raf=requestAnimationFrame(tick)}});
 if(st)new IntersectionObserver((x,o)=>{if(x[0].isIntersecting&&!typed){typed=true;type();o.disconnect()}},{threshold:.2}).observe(one('.pin',st));
 /* one quiet entrance: larger blocks rise a little when they first come into view */
 const up=$('.deck,.pl li,.bz>li,.plans,.kr article,.fx li,.faq').filter(e=>e.getBoundingClientRect().top>innerHeight);up.forEach(e=>e.style.opacity=0);const o2=new IntersectionObserver(X=>X.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;o2.unobserve(e);e.style.opacity='';e.animate([{opacity:0,transform:'perspective(1200px) translateY(56px) rotateX(-10deg)'},{opacity:1,transform:'none'}],{duration:950,delay:innerWidth>820&&!e.matches('.deck,.fx li,.faq')?[...e.parentNode.children].indexOf(e)*110:0,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})}),{rootMargin:'0px 0px -8% 0px'});up.forEach(e=>o2.observe(e))
}

/* the deck: the chosen sheet comes forward, earlier ones slide away */
const dk=one('[data-deck]');if(dk){const H=$('.sheet',dk),B=$('[role=tab]');dk.classList.add('on');
 const pick=(n,f)=>{B.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});H.forEach((h,i)=>{const d=i-n;h.classList.toggle('back',d!==0);h.inert=d!==0;h.style.zIndex=9-Math.abs(d);h.style.opacity=d<0?0:d>3?0:1;h.style.transform=d<0?'translate3d(-26%,34px,160px) rotateZ(-9deg) rotateY(24deg)':`translate3d(0,${-d*24}px,${-d*90}px)`});if(f)B[n].focus()};
 B.forEach((b,i)=>{b.addEventListener('click',()=>pick(i));b.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();pick((i+k+5)%5,1)}})});pick(0)}
const fi=D.getElementById('faqFind');if(fi){const H=D.getElementById('faqHits'),Q=$('.faq');fi.form.addEventListener('submit',e=>e.preventDefault());fi.addEventListener('input',()=>{const t=fi.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;Q.forEach(f=>{const y=t.every(w=>f.textContent.toLowerCase().includes(w));f.hidden=!y;n+=y});H.textContent=!t.length?'':n?`${n} answer${n>1?'s':''}`:'No match. Email hello@rankio.agency and we will answer it.'})}


/* the hero's text and button follow the real height of its headline */
const hp=one('.gh-panel'),hc=hp&&one('.gh-content',hp);if(hc){const fit=()=>hp.style.setProperty('--cb',Math.round(hc.getBoundingClientRect().bottom-hp.getBoundingClientRect().top+4)+'px');new ResizeObserver(fit).observe(hc);addEventListener('resize',fit);D.fonts.ready.then(fit);fit()}

/* header glass. Chrome bends the page at the rim through a map drawn to the pill's size; other browsers get plain frosted glass */
const nv=one('#nav'),ghx=one('.ghero');if(nv){
if(window.chrome||navigator.userAgentData){const NS='http://www.w3.org/2000/svg',g=D.createElementNS(NS,'svg');for(const[k,v]of[['width',0],['height',0],['aria-hidden','true']])g.setAttribute(k,v);g.style.position='absolute';D.body.appendChild(g);let was='',t;
 const draw=()=>{const W=nv.offsetWidth,H=nv.offsetHeight;if(!W||was===W+'x'+H)return;was=W+'x'+H;const r=Math.min(40,H/2),bz=15,c=D.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),d=x.createImageData(W,H),p=d.data;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=i+.5-W/2,Y=j+.5-H/2,cx=Math.max(Math.abs(X)-(W/2-r),0)*Math.sign(X),o=Math.hypot(cx,Y)||1,e=r-o,k=e<bz?Math.pow(1-Math.max(e,0)/bz,2):0,a=(j*W+i)*4;p[a]=128-cx/o*k*127;p[a+1]=128-Y/o*k*127;p[a+2]=128;p[a+3]=255}
  x.putImageData(d,0,0);g.innerHTML=`<filter id="lg" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="b"/><feDisplacementMap in="b" in2="m" scale="30" xChannelSelector="R" yChannelSelector="G"/></filter>`;nv.style.setProperty('--bend','url(#lg) saturate(1.8)')};
 new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(draw,was?120:0)}).observe(nv)}
const mid=()=>{const b=nv.getBoundingClientRect();return[b.left+80,b.top+b.height/2]},dark=()=>{for(const e of D.elementsFromPoint(...mid())){if(nv.contains(e)||e.closest('#mobileMenu')||e.offsetWidth<innerWidth*.6)continue;const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m[3]===undefined||+m[3]>.5))return .21*m[0]+.72*m[1]+.07*m[2]<95}return false};
let q=0;const look=()=>{q=0;const h=!!ghx&&ghx.getBoundingClientRect().bottom>mid()[1];nv.classList.toggle('mini',scrollY>80);nv.classList.toggle('on-hero',h);nv.classList.toggle('on-dark',!h&&dark());nv.style.setProperty('--sx',(20+scrollY/8%70)+'%')},ask=()=>{q=q||requestAnimationFrame(look)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);look();
/* phones: the glass bends only while the page rests, so scrolling stays light */
if(matchMedia('(pointer:coarse)').matches){let z;addEventListener('scroll',()=>{if(!z)nv.classList.add('go');clearTimeout(z);z=setTimeout(()=>{z=0;nv.classList.remove('go')},160)},{passive:true})}nv.addEventListener('pointermove',e=>nv.style.setProperty('--sx',e.clientX-nv.getBoundingClientRect().left+'px'));
/* the lens slides between links */
const bx=one('.nav-links',nv),ln=D.createElement('span');ln.className='lens';bx.appendChild(ln);const act=one('a.active',bx);const go=a=>{ln.style.opacity=a?1:0;if(!a)return;ln.style.left=a.offsetLeft+'px';ln.style.width=a.offsetWidth+'px';};
$('a',bx).forEach(a=>{a.addEventListener('pointerenter',()=>go(a));a.addEventListener('focus',()=>go(a))});bx.addEventListener('pointerleave',()=>go(act));bx.addEventListener('focusout',()=>go(act));addEventListener('resize',()=>go(act));D.fonts.ready.then(()=>go(act));go(act)}

/* footer: the parts rise once when it comes into view */
/* the dashboard: it lies flat, its parts rise as the visitor scrolls, then it turns to face them */
const w3=one('[data-board]');if(w3&&!calm&&IO){const b=one('.bd',w3),Y=$('.ly',w3),H=$('.shd',w3),ln=one('.ln',w3),tch=!matchMedia('(hover:hover)').matches,out=t=>1-(1-t)**3;let p=-1,raf=0,last=0,t=0,still=0,on=false,mx=0,my=0;
 const draw=()=>{const a=io3(lim(p/.55)),c=io3(lim((p-.5)/.5)),sm=innerWidth<=820;
  T(b,`translate3d(${mix(0,-1.6,c).toFixed(2)}em,${mix(4,0,a).toFixed(2)}em,${mix(-14,0,c).toFixed(2)}em) rotateX(${(mix(mix(62,50,a),sm?16:13,c)-my*3).toFixed(2)}deg) rotateY(${(mix(0,sm?-15:-19,c)+mx*5).toFixed(2)}deg) rotateZ(${mix(mix(-44,-30,a),3,c).toFixed(2)}deg)`);
  Y.forEach((y,i)=>{const k=out(lim((p-.12-i*.05)/.42)),z=y.dataset.z*k*mix(1.15,.62,c)+.9+Math.sin(t*.8+i*1.3)*.28*k;T(y,`translateZ(${z.toFixed(2)}em)`);T(H[i],`translate3d(${(-z*.22).toFixed(2)}em,${(z*.34).toFixed(2)}em,.1em)`);H[i].style.opacity=mix(.55,.32,k).toFixed(2)});
  ln.style.strokeDashoffset=(1-io3(lim((p-.35)/.55))).toFixed(3)};
 const step=now=>{const d=last?Math.min(50,now-last):16;last=now;if(!tch){t+=d/1000;mx+=(M.tx-mx)*.06;my+=(M.ty-my)*.06}const q=w3.getBoundingClientRect(),to=lim((innerHeight*1.02-q.top)/(innerHeight*(innerWidth<=820?.62:.45)+q.height*.55)),o=p;p=p<0?to:p+(to-p)*(1-Math.exp(-d/140));still=Math.abs(p-o)<.0004?still+1:0;draw();raf=on&&!D.hidden&&!(tch&&still>12)?requestAnimationFrame(step):0};
 const go=()=>{still=0;if(on&&!raf){last=0;raf=requestAnimationFrame(step)}};
 new IntersectionObserver(x=>{on=x[x.length-1].isIntersecting;go()},{rootMargin:'80px'}).observe(w3);addEventListener('scroll',go,{passive:true});addEventListener('resize',go);D.addEventListener('visibilitychange',go);p=0;draw()}
/* parts skipped at first (see the end of site.css) are prepared one by one once the page is idle. A link to a part prepares all of them first, so it lands exactly */
{const Q=$('main>section,footer'),show=e=>e.style.contentVisibility='visible',idle=window.requestIdleCallback||(f=>setTimeout(f,120)),h=location.hash.length>1&&D.getElementById(location.hash.slice(1));
 if(h){Q.forEach(show);const y=()=>h.scrollIntoView({behavior:'instant'});y();D.fonts&&D.fonts.ready.then(y)}else{const n=()=>{const e=Q.shift();if(e){show(e);idle(n)}},s=()=>setTimeout(()=>idle(n),600);D.readyState==='complete'?s():addEventListener('load',s)}}
})();
