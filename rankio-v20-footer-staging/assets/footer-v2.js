(()=>{
const f=document.querySelector('footer'); if(!f) return;
const c=document.createElement('canvas'); c.className='rk-sky'; c.setAttribute('aria-hidden','true'); f.appendChild(c);
const x=c.getContext('2d'), H=260, G=3, still=matchMedia('(prefers-reduced-motion:reduce)');
let W=0, pts=[], waves=[], raf=0;
function build(){
  if(c.clientWidth===W) return; W=c.clientWidth; const d=Math.min(devicePixelRatio||1,2);
  c.width=W*d; c.height=H*d; x.setTransform(d,0,0,d,0,0); pts=[]; waves=[];
  let s=7; const rnd=()=>(s=s*16807%2147483647)/2147483647;
  const add=(px,py,col,a=1)=>pts.push({hx:px,hy:py,x:px,y:py,vx:0,vy:0,col,a});
  const far=px=>190+Math.sin(px/90)*14+Math.sin(px/37)*5, near=px=>225+Math.sin(px/140+2)*13;
  for(let px=0;px<W;px+=G){
    for(let y=far(px);y<near(px);y+=G) if(rnd()<.6-(y-far(px))/120) add(px,y,'#8a5c3a',.8);
    for(let y=near(px);y<H;y+=G) if(rnd()<.75-(y-near(px))/70) add(px,y,y-near(px)<5?'#e0ab6c':'#b07c4b');
  }
  const blob=(cx,cy,rx,ry,col,p)=>{for(let a=-rx;a<=rx;a+=G)for(let b=-ry;b<=ry;b+=G)if((a/rx)**2+(b/ry)**2<=1&&rnd()<p)add(cx+a,cy+b,col)};
  [[.17,1],[.64,.6],[.88,.8]].forEach(([p,k])=>{const tx=W*p,g=near(tx),top=g-62*k;
    for(let y=top;y<g;y+=G){const b=(g-y)/(g-top);add(tx+b*b*6,y,'#c9945a');add(tx+G+b*b*6,y,'#c9945a')}
    blob(tx+4,top,42*k,9*k,'#d9a066',.85); blob(tx-16*k,top+9*k,22*k,6*k,'#b07c4b',.8)});
  blob(W*.78,100,20,20,'#e3a81c',.7);
  for(let i=0;i<W/14;i++) add(rnd()*W,60+rnd()*105,'#eba95f',.3+rnd()*.6);
  draw();
}
function draw(){
  x.clearRect(0,0,W,H);
  for(const p of pts){x.globalAlpha=p.a;x.fillStyle=p.col;x.fillRect(p.x,p.y,2,2)}
}
function tick(){
  let busy=false;
  for(const w of waves){w.p=w.r; w.r+=11}
  for(const p of pts){
    for(const w of waves){
      const dx=p.hx-w.x, dy=p.hy-w.y, d=Math.hypot(dx,dy)||1;
      if(d>=w.p&&d<w.r){const k=Math.max(0,1-d/520)*(5+Math.random()*5);p.vx+=dx/d*k;p.vy+=dy/d*k-k*.35}
    }
    p.vx=(p.vx+(p.hx-p.x)*.025)*.89; p.vy=(p.vy+(p.hy-p.y)*.025)*.89; p.x+=p.vx; p.y+=p.vy;
    if(Math.abs(p.vx)+Math.abs(p.vy)+Math.abs(p.hx-p.x)+Math.abs(p.hy-p.y)>.3) busy=true; else {p.x=p.hx;p.y=p.hy}
  }
  waves=waves.filter(w=>w.r<560); draw();
  raf=busy||waves.length?requestAnimationFrame(tick):0;
}
c.addEventListener('click',e=>{
  if(still.matches) return; const b=c.getBoundingClientRect();
  waves.push({x:e.clientX-b.left,y:e.clientY-b.top,r:0,p:0});
  if(!raf) raf=requestAnimationFrame(tick);
});
addEventListener('resize',build); build();
})();
