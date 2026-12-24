(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const w=document.querySelector('.rk-rot b');
if(w&&!still){const l=['Google','Instagram','Facebook'];let i=0;setInterval(()=>{w.classList.add('out');setTimeout(()=>{w.textContent=l[++i%3];w.classList.remove('out')},350)},2200)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.25});
document.querySelectorAll('.rk-row').forEach(r=>io.observe(r));
document.querySelectorAll('.rk-mq').forEach(m=>[...m.children].forEach(n=>{const k=n.cloneNode(true);k.setAttribute('aria-hidden','true');m.appendChild(k)}));
const c=document.querySelector('.rk-faq canvas'); if(!c) return;
const x=c.getContext('2d'); let seen=false,t=0,raf=0;
function draw(){
  const W=c.clientWidth,H=c.clientHeight; if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  x.clearRect(0,0,W,H); x.strokeStyle='#e3a81c'; const R=Math.min(W,H)/2.4;
  for(let i=1;i<=18;i++){x.globalAlpha=.15+i/30;x.beginPath();
    for(let a=0;a<=6.3;a+=.05){const r=R*i/18*(1+.18*Math.sin(t*.7)*Math.sin(7*a+i*.12+t)+.07*Math.sin(3*a-t));
      x.lineTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r)}
    x.closePath();x.stroke()}
  t+=.012; raf=seen&&!still?requestAnimationFrame(draw):0;
}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf)draw()}).observe(c);
})();
