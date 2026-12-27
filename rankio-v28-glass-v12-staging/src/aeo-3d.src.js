/* RANKIO 3D heroes. The cheetah-spotted page is always the one that gets chosen.
   data-scene on #axStage: field (AEO & Services) | stacks (Plans) | stairs (Process) | ring (FAQ) | lens (Audit) */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,InstancedMesh,Mesh,Shape,ExtrudeGeometry,ShapeGeometry,PlaneGeometry,
MeshStandardMaterial,ShadowMaterial,CanvasTexture,SRGBColorSpace,Object3D,HemisphereLight,DirectionalLight,TorusGeometry,CylinderGeometry,MeshBasicMaterial,Vector3,PCFSoftShadowMap,Color} from 'three';
const stage=document.getElementById('axStage');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const W=1,H=1.36,D=.07;
const rr=(w,h,r)=>{const s=new Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const uvFix=(g,w,h)=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
const bar=(x,X,Y,w,h,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,w,h,h/2);x.fill()};
const plain=tex(256,348,(x,w,h)=>{x.fillStyle='#FAF6EE';x.fillRect(0,0,w,h);x.fillStyle='#E9DDC4';x.beginPath();x.roundRect(24,26,w-48,96,10);x.fill();
  bar(x,24,146,150,15,'#B79B6C');[208,190,204,120].forEach((n,i)=>bar(x,24,184+i*25,n,9,'#DACBAA'));bar(x,24,296,82,24,'#D2BD92')});
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
function spots(x,w,h){x.fillStyle='#E8A23C';x.fillRect(0,0,w,h);const pts=[];
  for(let t=0;t<2500&&pts.length<120;t++){const p=[rnd()*w,rnd()*h,11+rnd()*13];if(pts.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>q[2]+p[2]+9))pts.push(p)}
  x.fillStyle='#24160C';for(const [X,Y,r] of pts){x.beginPath();const a=rnd()*6,n=22;for(let i=0;i<=n;i++){const k=i%n,A=a+k/n*6.283,R=r*(.92+.12*Math.sin(A*2+a)+.07*Math.cos(A*3));const px=X+Math.cos(A)*R*1.12,py=Y+Math.sin(A)*R*.92;i?x.lineTo(px,py):x.moveTo(px,py)}x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#24160C';x.fill();x.stroke()}}
const chosenTex=img=>tex(768,1044,(x,w,h)=>{spots(x,w,h);x.fillStyle='#FAF6EE';x.beginPath();x.roundRect(84,250,w-168,h-334,46);x.fill();
  if(img){x.drawImage(img,w/2-190,84,380,380*img.naturalHeight/img.naturalWidth)}
  x.fillStyle='#1D130B';x.textAlign='center';x.font='400 104px Anton, sans-serif';x.fillText('YOUR BRAND',w/2,610);
  [430,470,360].forEach((n,i)=>bar(x,w/2-n/2,660+i*46,n,18,'#DCCDAE'));
  x.fillStyle='#1D130B';x.beginPath();x.roundRect(w/2-150,826,300,82,41);x.fill();x.fillStyle='#FAF6EE';x.font='700 36px Sora, sans-serif';x.fillText('Chosen',w/2,879)});
async function start(){
  await Promise.all([document.fonts.load('400 40px Anton'),document.fonts.load('700 20px Sora')]).catch(()=>{});
  const logo=new Image();logo.src=document.querySelector('.logo-mark img').src;await logo.decode().catch(()=>{});
  const small=()=>stage.clientWidth<620;
  const r=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__axCapture});
  r.setPixelRatio(Math.min(devicePixelRatio,small()?1.5:1.75));r.shadowMap.enabled=true;r.shadowMap.type=PCFSoftShadowMap;
  const cv=r.domElement;cv.setAttribute('aria-hidden','true');stage.appendChild(cv);
  const sc=new Scene(),cam=new PerspectiveCamera(30,1,.1,60),world=new Group();sc.add(world);
  sc.add(new HemisphereLight(0xfff3d6,0xb27a08,1.7));
  const sun=new DirectionalLight(0xfff1d0,2.9);sun.position.set(-5,8,6);sun.castShadow=true;sun.shadow.mapSize.set(small()?1024:2048,small()?1024:2048);
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:1,far:26});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=5;sc.add(sun);
  const floor=new Mesh(new PlaneGeometry(60,60),new ShadowMaterial({color:0x4a2c02,opacity:.34}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;world.add(floor);
  const kind=stage.dataset.scene||'field',cards=[];
  if(kind==='field')for(let j=0;j<7;j++)for(let i=0;i<10;i++)if(!(i===4&&j===3))cards.push({x:(i-4)*1.22,z:(j-3)*1.12,on:1});
  if(kind==='stacks')[3,6,10].forEach((n,s)=>{for(let k=0;k<n;k++)cards.push({s,k,x:(s-1)*1.75,j:(rnd()-.5)*.22})});
  if(kind==='ring')for(let i=0;i<12;i++)cards.push({a:i/12*Math.PI*2});
  if(kind==='lens')[[-1.9,-1.2],[-.7,-1.9],[.7,-1.9],[1.9,-1.2]].forEach(([x,z])=>cards.push({x,z}));
  const N=Math.max(1,cards.length);
  const body=new InstancedMesh(new ExtrudeGeometry(rr(W,H,.09),{depth:D,bevelEnabled:false,curveSegments:6}),new MeshStandardMaterial({color:0xf0e4c9,roughness:.75}),N);
  const face=new InstancedMesh(uvFix(new ShapeGeometry(rr(W,H,.09),6),W,H),new MeshStandardMaterial({map:plain,roughness:.7}),N);
  body.castShadow=body.receiveShadow=face.receiveShadow=true;body.frustumCulled=face.frustumCulled=false;if(cards.length)world.add(body,face);
  const blocks=[];if(kind==='stairs')for(let i=0;i<5;i++){const h=.5+i*.5,m=new Mesh(new ExtrudeGeometry(rr(1.08,h,.07),{depth:1.5,bevelEnabled:false,curveSegments:6}),new MeshStandardMaterial({color:0xfaf0da,roughness:.8}));m.castShadow=m.receiveShadow=true;m.userData={h,x:(i-2)*1.14};world.add(m);blocks.push(m)}
  let lens;if(kind==='lens'){lens=new Group();const dark=new MeshStandardMaterial({color:0x24160c,roughness:.35});
    const ring=new Mesh(new TorusGeometry(.62,.085,18,64),dark),hd=new Mesh(new CylinderGeometry(.085,.11,1.15,20),dark),gl=new Mesh(new CylinderGeometry(.6,.6,.02,48),new MeshBasicMaterial({color:0xfff6dd,transparent:true,opacity:.28,depthWrite:false}));
    gl.rotation.x=Math.PI/2;hd.position.set(.83,-.83,0);hd.rotation.z=Math.PI/4;ring.castShadow=hd.castShadow=true;lens.add(ring,hd,gl);world.add(lens)}
  const star=new Group(),sb=new Mesh(new ExtrudeGeometry(rr(W,H,.09),{depth:.1,bevelEnabled:false,curveSegments:10}),new MeshStandardMaterial({color:0x24160c,roughness:.5}));
  const sf=new Mesh(uvFix(new ShapeGeometry(rr(W,H,.09),10),W,H),new MeshStandardMaterial({map:chosenTex(logo.naturalWidth?logo:null),roughness:.5}));
  sf.position.z=.102;sb.castShadow=true;star.add(sb,sf);world.add(star);
  const o=new Object3D(),col=new Color(),A=new Color('#ffffff'),B=new Color('#ffd277');
  const ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,4);
  let px=0,py=0,tx=0,ty=0,hover=0,t0=performance.now(),vis=true,raf=0;
  const v=new Vector3(),copy=stage.parentNode.querySelector('.ax-copy,.page-hero-grid>div');
  const size=()=>{const w=stage.clientWidth,h=stage.clientHeight,wide=w>820;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=wide?30*Math.max(1,1.5/cam.aspect):33;
    wide?cam.setViewOffset(w,h,-w*.215,0,w,h):cam.clearViewOffset();world.scale.setScalar(kind==='field'?1:(kind==='stairs'?.8:1)*(wide?Math.min(1,Math.max(.76,w/1240)):kind==='ring'?1:1.16));cam.updateProjectionMatrix();draw(performance.now());
    // keep the copy clear: no page card may stand behind the text
    if(kind==='field'){const edge=wide&&copy?copy.getBoundingClientRect().right-stage.getBoundingClientRect().left+18:-1e4;world.rotation.y=-.42;world.updateMatrixWorld();cam.updateMatrixWorld();
      cards.forEach(c=>{c.on=[-.75,.75].every(d=>(v.set(c.x+d,.7,c.z).applyMatrix4(world.matrixWorld).project(cam).x+1)/2*w>edge)?1:0});draw(performance.now())}};
  function draw(now){
    const t=calm?99:(now-t0)/1000;px+=(tx-px)*.06;py+=(ty-py)*.06;
    const intro=ease(t/1.6),rise=ease((t-2.2)/1.5);
    const put=(i,k)=>{o.updateMatrix();body.setMatrixAt(i,o.matrix);o.translateZ(D+.002);o.updateMatrix();face.setMatrixAt(i,o.matrix);face.setColorAt(i,col.copy(A).lerp(B,k||0))};
    const bob=calm?0:Math.sin(t*1.1)*.05*rise,tilt=py*.25*rise,turn=px*.5*rise;
    if(kind==='field'){ // a scan wave crosses the pages: first pass quick, then a slow repeat
      const loop=calm?-99:t<3?-7+t*5:-7+((t-3)%9)*2.6;
      cards.forEach((c,i)=>{const dist=Math.hypot(c.x,c.z),k=Math.exp(-Math.pow(c.x+c.z*.35-loop,2)*1.6),push=1+rise*Math.exp(-dist*dist*.35)*.16;
        o.scale.setScalar(c.on||.0001);o.position.set(c.x*push,H/2-(1-ease(t*1.1-dist*.16))*2.2+k*.3,c.z*push);o.rotation.set(-.12-k*.1,0,0);put(i,k*.8)});
      star.position.set(0,H/2-(1-intro)*2.2+rise*1.62+bob,rise*.7);star.rotation.set(-.12-rise*.1+tilt,rise*Math.PI*2+turn,rise*-.05);star.scale.setScalar(1+rise*.78)}
    if(kind==='stacks'){
      cards.forEach((c,i)=>{const q=ease(t*1.3-c.s*.35-c.k*.12);o.scale.setScalar(1);o.position.set(c.x,.02+c.k*(D+.1)+(1-q)*4,0);o.rotation.set(-Math.PI/2,0,c.j);if(q<=0)o.scale.setScalar(.0001);put(i)});
      star.position.set(0,2.35+bob+(1-rise)*3,.35);star.rotation.set(-.12+tilt,rise*Math.PI*2+turn,-.05);star.scale.setScalar(Math.max(.001,rise)*1.45)}
    if(kind==='ring'){const sp=calm?.3:t*.16;
      cards.forEach((c,i)=>{const a=c.a+sp,q=ease(t*1.1-i*.07);o.scale.setScalar(1);o.position.set(Math.sin(a)*2.55,H/2-(1-q)*2.2,Math.cos(a)*2.55);o.rotation.set(0,a,0);put(i)});
      star.position.set(0,H*.9+rise*1.05+bob-(1-intro)*3,0);star.rotation.set(-.14+tilt,.42+rise*Math.PI*2+turn,-.04);star.scale.setScalar(1.25+rise*.5)}
    if(kind==='stairs'){
      blocks.forEach((m,i)=>{const q=ease(t*1.2-i*.16);m.position.set(m.userData.x,m.userData.h/2-(1-q)*3.4,-.75)});
      const T=calm?99:Math.max(0,t-1.5)%11,k=calm?4:Math.min(4,Math.floor(T/1.25)),f=calm?1:k===4&&T>6.2?1:Math.min(1,(T-k*1.25)/.55),e=f*f*(3-2*f),pr=Math.max(0,k-1),X=n=>(n-2)*1.14,Y=n=>.5+n*.5;
      const back=calm?0:Math.max(0,(T-10.3)/.7);const x=X(pr)+(X(k)-X(pr))*(k?e:1),y=Y(pr)+(Y(k)-Y(pr))*(k?e:1)+(k?Math.sin(Math.min(1,f)*Math.PI)*.75:0);
      star.scale.setScalar(Math.max(.001,1.12*intro*(1-back)*(k?1:Math.min(1,.2+T*2))));star.position.set(x,y+H*.56,.5);star.rotation.set(-.06+tilt,.3+turn+(k?e*Math.PI*2:0),0)}
    if(kind==='lens'){
      cards.forEach((c,i)=>{o.scale.setScalar(1);o.position.set(c.x,H/2-(1-ease(t-i*.12))*2.2,c.z);o.rotation.set(-.08,-c.x*.12,0);put(i)});
      star.scale.setScalar(2.05);star.position.set(0,H*1.03-(1-intro)*4,0);star.rotation.set(-.1+tilt*.5,.3+turn*.5,0);
      const a=calm?.8:t*.75;lens.scale.setScalar(Math.max(.001,rise)*1.05);lens.position.set(.3+Math.sin(a)*.62,H*1.05+Math.sin(a*2)*.62,1.05);lens.rotation.set(-.1,.3,0)}
    if(cards.length){body.instanceMatrix.needsUpdate=face.instanceMatrix.needsUpdate=true;if(face.instanceColor)face.instanceColor.needsUpdate=true}
    const s=Math.min(1,Math.max(0,scrollY/innerHeight));
    world.rotation.y=(kind==='stairs'?-.3:-.42)+px*.12+s*.35;
    const m=stage.clientWidth<=820;cam.position.set(0,(m?6.6:6.1)+s*1.6-py*.3,(m?11.6:10.6)*(kind==='field'?1:.98));cam.lookAt(0,m?1.35:1.25,0);
    r.render(sc,cam)}
  // watch real frame times and step quality down on slower devices; ease to ~30fps once the intro is over
  let prev=0,shown=0,slow=0,cnt=0,level=0;const coarse=matchMedia('(pointer:coarse)').matches;
  const tick=n=>{raf=0;if(!vis||document.hidden){prev=0;return}
    const dt=prev?n-prev:16;prev=n;cnt++;if(dt>26)slow++;
    if(cnt===45){if(slow>16&&level<3){level++;if(level===1)r.setPixelRatio(1);else if(level===2){sun.castShadow=false}else r.setPixelRatio(.75);size()}cnt=slow=0}
    if(n-t0<4500||(!coarse&&level<2)||n-shown>30){shown=n;draw(n)}
    raf=requestAnimationFrame(tick)};
  const go=()=>{if(!calm&&!raf&&vis&&!document.hidden)raf=requestAnimationFrame(tick)};
  new ResizeObserver(size).observe(stage);size();
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(stage);document.addEventListener('visibilitychange',go);
  if(matchMedia('(pointer:fine)').matches)stage.parentNode.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vis=false;stage.classList.remove('live');stage.classList.add('fail')});
  requestAnimationFrame(()=>stage.classList.add('live'));t0=performance.now();go();
}
if(stage){const run=()=>start().catch(()=>stage.classList.add('fail'));'requestIdleCallback'in window?requestIdleCallback(run,{timeout:900}):setTimeout(run,200)}
