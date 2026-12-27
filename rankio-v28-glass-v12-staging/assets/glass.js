(()=>{
const n=document.getElementById('nav'); if(!n) return;
const dark=()=>{const b=n.getBoundingClientRect();for(const e of document.elementsFromPoint(b.left+80,b.top+b.height/2)){if(n.contains(e)||e.closest("#mobileMenu"))continue;if(e.closest(".ghero")&&!e.closest(".gh-cta"))return false;const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m[3]===undefined||+m[3]>.5))return .21*m[0]+.72*m[1]+.07*m[2]<80}return false};
let last=0,q=0;const read=()=>{q=0;last=performance.now();n.classList.toggle('mini',scrollY>80);n.classList.toggle('on-dark',dark())};
// at most 8 reads a second: colour under the bar changes per section, not per pixel
const onScroll=()=>{if(!q)q=setTimeout(()=>requestAnimationFrame(read),Math.max(0,125-(performance.now()-last)))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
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
