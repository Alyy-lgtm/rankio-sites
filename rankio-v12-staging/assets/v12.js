(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,K=window.RK||{};
const svg=n=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${K[n]}"/></svg>`;
const w=document.querySelector('.rk-w');
if(w){const L=Object.keys(K).filter(n=>n!=='Meta');let i=0;const set=()=>w.innerHTML=svg(L[i])+(L[i]==='Analytics'?'Google Analytics':L[i]);set();
  if(!calm)setInterval(()=>{if(document.hidden||scrollY>innerHeight)return;w.classList.add('out');setTimeout(()=>{i=(i+1)%L.length;set();w.classList.remove('out')},350)},2200)}
const f=document.querySelector('footer');if(!f)return;
const r=document.createElement('div');r.className='rk-run';r.setAttribute('aria-hidden','true');r.innerHTML='<div>'+'Get your free audit ✦ Be seen. Be chosen. ✦ '.repeat(4)+'</div>';f.prepend(r);
const c=document.createElement('canvas');c.className='rk-coins';c.setAttribute('aria-hidden','true');f.appendChild(c);
const x=c.getContext('2d'),H=300,N=Object.keys(K),C=['#e3a81c','#faf6ee','#c4622d','#1f6b6b','#f0c46a'];let W=0,b=[],raf=0,still=0,live=false;
function init(){if(c.clientWidth===W)return;W=c.clientWidth;const d=Math.min(devicePixelRatio||1,2);c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  const s=Math.max(30,Math.min(46,W/22));b=Array.from({length:Math.max(9,Math.min(22,W/70|0))},(_,i)=>({x:s+Math.random()*(W-2*s),y:calm?H-s:-s-i*55,vx:Math.random()*4-2,vy:0,r:s*(.85+Math.random()*.25),a:0,p:new Path2D(K[N[i%N.length]]),c:C[i%C.length]}));go()}
function draw(){x.clearRect(0,0,W,H);for(const o of b){x.save();x.translate(o.x,o.y);x.rotate(o.a);x.fillStyle=o.c;x.beginPath();x.arc(0,0,o.r,0,7);x.fill();const k=o.r/22;x.scale(k,k);x.translate(-12,-12);x.fillStyle=o.c==='#1f6b6b'||o.c==='#c4622d'?'#fff':'#1f140b';x.fill(o.p);x.restore()}}
function step(){let e=0;for(const o of b){o.vy+=.45;o.x+=o.vx;o.y+=o.vy;o.a+=o.vx/o.r;
    if(o.x<o.r||o.x>W-o.r){o.x=Math.max(o.r,Math.min(W-o.r,o.x));o.vx*=-.5}
    if(o.y>H-o.r){o.y=H-o.r;o.vy*=-.35;o.vx*=.94}}
  for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const p=b[i],q=b[j],dx=q.x-p.x,dy=q.y-p.y,m=p.r+q.r,d=Math.hypot(dx,dy)||1;
    if(d<m){const nx=dx/d,ny=dy/d,o=(m-d)/2;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;const v=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(v<0){const k=v*.6;p.vx+=nx*k;p.vy+=ny*k;q.vx-=nx*k;q.vy-=ny*k}}}
  for(const o of b)e+=Math.abs(o.vx)+Math.abs(o.vy);still=e<b.length*.7?still+1:0;draw();
  raf=live&&still<40?requestAnimationFrame(step):0}
function go(){still=0;draw();if(live&&!raf&&!calm)raf=requestAnimationFrame(step)}
new IntersectionObserver(e=>{live=e[0].isIntersecting;if(live){init();if(!raf&&still<40)go()}}).observe(c);
c.addEventListener('pointerdown',e=>{const B=c.getBoundingClientRect(),px=e.clientX-B.left,py=e.clientY-B.top;for(const o of b){const d=Math.hypot(o.x-px,o.y-py);if(d<170){o.vx+=(o.x-px)/(d||1)*9;o.vy-=13*(1-d/170)+3}}go()});
addEventListener('resize',()=>{if(live)init()});
})();
;(()=>{const P=document.querySelector('.gh-content'),b=document.querySelector('.gh-cta');if(!P||!b)return;
const fit=()=>{if(innerWidth<=640){b.style.setProperty('top',P.offsetTop+P.offsetHeight+16+'px','important');b.style.setProperty('bottom','auto','important')}else{b.style.removeProperty('top');b.style.removeProperty('bottom')}};
new ResizeObserver(fit).observe(P);addEventListener('resize',fit);fit()})();
