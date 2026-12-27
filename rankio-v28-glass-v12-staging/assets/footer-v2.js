(()=>{
const f=document.querySelector('footer'); if(!f) return;
const c=document.createElement('canvas'); c.className='rk-sky'; c.setAttribute('aria-hidden','true'); f.querySelector('.rf-land')?f.querySelector('.rf-land').after(c):f.appendChild(c);
const x=c.getContext('2d'), H=260, G=3, still=matchMedia('(prefers-reduced-motion:reduce)');
const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
let W=0, pts=[], waves=[], raf=0, last=null;
function build(){
  if(c.clientWidth===W) return; W=c.clientWidth; const d=Math.min(devicePixelRatio||1,2);
  c.width=W*d; c.height=H*d; x.setTransform(d,0,0,d,0,0); pts=[]; waves=[];
  let s=11; const rnd=()=>(s=s*16807%2147483647)/2147483647;
  const add=(px,py,col)=>pts.push({hx:px,hy:py,x:px,y:py,vx:0,vy:0,col});
  const dot=(px,py,v,col)=>{if(v*16>B[((py/G|0)&3)*4+((px/G|0)&3)]+.5)add(px,py,col)};
  const far=p=>172+18*Math.sin(p/61)+9*Math.sin(p/23+1), mid=p=>204+13*Math.sin(p/97+2)+5*Math.sin(p/31), front=p=>234+8*Math.sin(p/140);
  const layer=(px,top,end,v,fade,col,rim)=>{for(let y=Math.ceil(top/G)*G;y<end;y+=G)dot(px,y,y-top<5?.9:v-(y-top)/fade,y-top<5?rim:col)};
  for(let px=0;px<W;px+=G){
    layer(px,far(px),mid(px),.6,75,'#5b4279','#8a68b0');
    layer(px,mid(px),front(px),.72,60,'#a8713f','#eab87c');
    layer(px,front(px),H,.6,60,'#7a5032','#c9945a');
  }
  [[.18,1.3],[.6,.65],[.9,.95]].forEach(([p,k])=>{
    const tx=Math.round(W*p/G)*G, g=mid(tx)+8, top=g-66*k;
    for(let y=top;y<g;y+=G){const t=(g-y)/(g-top);add(tx+t*t*8,y,'#d9a066');add(tx+G+t*t*8,y,'#b07c4b');
      if(t>.5){add(tx-(t-.5)*44*k,y,'#b07c4b');add(tx+G+(t-.5)*62*k,y,'#b07c4b')}}
    [[6,0,48,11],[-22,10,27,8],[34,9,25,7]].forEach(([ox,oy,rx,ry])=>{rx*=k;ry*=k;
      for(let a=-rx;a<=rx;a+=G)for(let b=-ry;b<=ry;b+=G)if((a/rx)**2+(b/ry)**2<=1)
        dot(Math.round((tx+ox*k+a)/G)*G,Math.round((top+oy*k+b)/G)*G,.85-(b+ry)/(ry*3.5),b<0?'#f0bd80':'#b07c4b')});
  });
  const sx=Math.round(W*.76/G)*G;
  for(let a=-24;a<=24;a+=G)for(let b=-24;b<=24;b+=G)if(a*a+b*b<=576)dot(sx+a,105+b,.75-(a+b)/90,'#eab87c');
  for(let i=0;i<W/9;i++)add(rnd()*W,45+rnd()*105,rnd()<.25?'#8a68b0':'#c9945a');
  pts.sort((a,b)=>a.col<b.col?-1:1); draw();
}
function draw(){
  x.clearRect(0,0,W,H); let col='';
  for(const p of pts){if(p.col!==col)x.fillStyle=col=p.col;x.fillRect(p.x,p.y,2,2)}
}
function tick(){
  let busy=false;
  for(const w of waves){w.p=w.r; w.r+=9}
  for(const p of pts){
    for(const w of waves){
      const dx=p.hx-w.x, dy=p.hy-w.y, d=Math.hypot(dx,dy)||1;
      if(d>=w.p&&d<w.r){const k=Math.max(.4,1-d/900)*w.s*(.8+Math.random()*.4);p.vx+=dx/d*k;p.vy+=dy/d*k-k*.45}
    }
    p.vx=(p.vx+(p.hx-p.x)*.016)*.91; p.vy=(p.vy+(p.hy-p.y)*.016)*.91; p.x+=p.vx; p.y+=p.vy;
    if(Math.abs(p.vx)+Math.abs(p.vy)+Math.abs(p.hx-p.x)+Math.abs(p.hy-p.y)>.3) busy=true; else {p.x=p.hx;p.y=p.hy}
  }
  waves=waves.filter(w=>w.r<W+H); draw();
  raf=busy||waves.length?requestAnimationFrame(tick):0;
}
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function hit(e,move){
  if(still.matches) return; const b=c.getBoundingClientRect(), px=e.clientX-b.left, py=e.clientY-b.top;
  if(move){
    for(const p of pts){const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy)||1;
      if(d<80){const k=(1-d/80)*5;p.vx+=dx/d*k;p.vy+=dy/d*k}}
  }
  if(!move||!last||Math.hypot(px-last[0],py-last[1])>70){
    waves.push({x:px,y:py,r:0,p:0,s:move?3.5:6}); if(waves.length>6)waves.shift(); last=[px,py];
  }
  go();
}
c.addEventListener('touchstart',e=>hit(e.touches[0]),{passive:true});
c.addEventListener('touchmove',e=>hit(e.touches[0],true),{passive:true});
c.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')hit(e)});
c.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')hit(e,true)});
addEventListener('resize',build); build();
})();
