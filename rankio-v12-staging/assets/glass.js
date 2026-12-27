(()=>{
const n=document.getElementById('nav'); if(!n) return;
if(window.chrome&&matchMedia('(pointer:fine)').matches){
  const NS='http://www.w3.org/2000/svg', s=document.createElementNS(NS,'svg');
  s.setAttribute('width',0);s.setAttribute('height',0);s.style.position='absolute';document.body.appendChild(s);
  const draw=()=>{const W=n.offsetWidth,H=n.offsetHeight,r=Math.min(40,H/2),bz=15,c=document.createElement('canvas');c.width=W;c.height=H;
    const x=c.getContext('2d'),d=x.createImageData(W,H),p=d.data;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const dx=i+.5-W/2,dy=j+.5-H/2,qx=Math.abs(dx)-W/2+r,qy=Math.abs(dy)-H/2+r,o=Math.hypot(Math.max(qx,0),Math.max(qy,0)),dist=r-o-Math.min(Math.max(qx,qy),0);
      let nx=0,ny=0;if(dist<bz){const k=Math.pow(1-Math.max(dist,0)/bz,2);if(qx>0&&qy>0){nx=qx/o;ny=qy/o}else if(qx>qy)nx=1;else ny=1;nx*=Math.sign(dx)*k;ny*=Math.sign(dy)*k}
      const a=(j*W+i)*4;p[a]=128-nx*127;p[a+1]=128-ny*127;p[a+2]=128;p[a+3]=255}
    x.putImageData(d,0,0);
    s.innerHTML=`<filter id="lg" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${W}" height="${H}" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="b"/><feDisplacementMap in="b" in2="m" scale="30" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    n.style.backdropFilter='url(#lg) saturate(1.8)'};
  let t; new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(draw,120)}).observe(n);
}
const dark=()=>{const b=n.getBoundingClientRect();for(const e of document.elementsFromPoint(b.left+80,b.top+b.height/2)){if(n.contains(e)||e.closest("#mobileMenu"))continue;if(e.closest(".ghero")&&!e.closest(".gh-cta"))return false;const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m[3]===undefined||+m[3]>.5))return .21*m[0]+.72*m[1]+.07*m[2]<80}return false};
const onScroll=()=>{n.classList.toggle('mini',scrollY>80);n.classList.toggle('on-dark',dark());n.style.setProperty('--sx',(20+scrollY/8%70)+'%')};
let q=0;addEventListener('scroll',()=>{if(!q)q=setTimeout(()=>{q=0;onScroll()},120)},{passive:true});onScroll();
n.addEventListener('pointermove',e=>n.style.setProperty('--sx',e.clientX-n.getBoundingClientRect().left+'px'));
const box=n.querySelector('.nav-links'); if(!box) return;
const l=document.createElement('span');l.className='lens';box.appendChild(l);
const act=box.querySelector('a.active');
const go=a=>{l.style.opacity=a?1:0;if(a){l.style.left=a.offsetLeft+'px';l.style.width=a.offsetWidth+'px'}};
box.querySelectorAll('a').forEach(a=>a.addEventListener('pointerenter',()=>go(a)));
box.addEventListener('pointerleave',()=>go(act));
addEventListener('load',()=>go(act));addEventListener('resize',()=>go(act));go(act);
})();
;(()=>{const P=document.querySelector('.gh-panel'),C=P&&P.querySelector('.gh-content');if(!C)return;
const fit=()=>P.style.setProperty('--cb',Math.round(C.getBoundingClientRect().bottom-P.getBoundingClientRect().top+4)+'px');
new ResizeObserver(fit).observe(C);addEventListener('resize',fit);document.fonts.ready.then(fit);fit()})();
;(()=>{const n=document.getElementById('nav'),H=document.querySelector('.ghero');if(!n||!H)return;
const f=()=>{const b=n.getBoundingClientRect();n.classList.toggle('on-hero',H.getBoundingClientRect().bottom>b.top+b.height/2)};
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()})();
