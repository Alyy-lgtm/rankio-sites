(()=>{
const n=document.getElementById('nav'); if(!n) return;
const onScroll=()=>{n.classList.toggle('mini',scrollY>80);n.style.setProperty('--sx',(20+scrollY/8%70)+'%')};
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
