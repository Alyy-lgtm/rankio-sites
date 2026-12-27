"""Prepare the hero mascot's eyes from the original artwork.
Fills the holes the old cut-out left in the right eye, then writes the parts
that let the same eyes look around. Usage: eyes.py <original.webp> <out dir>"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
im=Image.open(sys.argv[1]).convert('RGBA');out=sys.argv[2]
L=[(415+x/5,225+y/5) for x,y in [(535,163),(600,182),(660,222),(715,290),(745,380),(752,470),(742,570),(715,650),(690,690),(560,688),(430,665),(310,607),(215,530),(165,455),(150,380),(155,320),(180,262),(215,215),(270,178),(350,152),(440,148)]]
R=[(670+x/6,325+y/6) for x,y in [(300,142),(345,165),(395,215),(440,285),(475,370),(490,460),(488,560),(462,655),(425,722),(385,748),(345,742),(312,700),(270,625),(205,552),(135,482),(98,435),(92,385),(112,290),(145,215),(190,165),(245,142)]]
S=4;BX=(415,225,799,465);W,H=BX[2]-BX[0],BX[3]-BX[1]
def mask(P,grow=0,blur=1.2):
    m=Image.new('L',(W*S,H*S));ImageDraw.Draw(m).polygon([((x-BX[0])*S,(y-BX[1])*S) for x,y in P],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(S*1.6)).point(lambda v:255 if v>127 else 0)
    if grow:m=m.filter(ImageFilter.MaxFilter(grow*2*S+1))
    return m.filter(ImageFilter.GaussianBlur(blur*S/2)).resize((W*2,H*2),Image.LANCZOS)
crop=im.crop(BX).resize((W*2,H*2),Image.LANCZOS)
a=np.asarray(crop).astype(float);rgb=a[...,:3];al=a[...,3]
def diffuse(K,G,n=500):
    # smooth fill: spread the known colours across the rest of the region (at 1x, then enlarged)
    known,region,rgb=K[::2,::2],G[::2,::2],globals()['rgb'][::2,::2]
    w=known.astype(float);c=rgb*w[...,None]
    base=(c.sum((0,1))/max(w.sum(),1));f=np.where(known[...,None],rgb,base)
    for _ in range(n):
        g=(np.roll(f,1,0)+np.roll(f,-1,0)+np.roll(f,1,1)+np.roll(f,-1,1))/4
        f=np.where(known[...,None],rgb,np.where(region[...,None],g,base))
    f=np.asarray(Image.fromarray(f.clip(0,255).astype("uint8")).resize((W*2,H*2),Image.BICUBIC)).astype(float)
    return np.where(K[...,None],globals()["rgb"],f)
lum=rgb.mean(-1);yy,xx=np.mgrid[0:H*2,0:W*2];X=xx/2+BX[0];Y=yy/2+BX[1]
ML,MR=np.asarray(mask(L)).astype(float)/255,np.asarray(mask(R)).astype(float)/255
sat=rgb.max(-1)-rgb.min(-1)
def white(m,cx,cy,rx,ry):
    out=((X-cx)/rx)**2+((Y-cy)/ry)**2>1.13
    return (m>.97)&out&(lum>165)&(sat<62)&(al>250)
wl=white(ML,489.6,277.4,37.6,37.6);wr=white(MR,701,370.5,28,33)
fl=diffuse(wl,ML>.01);fr=diffuse(wr,MR>.01)
def lid(P):
    # soft shade the lids cast on the eyeball, heavier from above
    b=mask(P).filter(ImageFilter.GaussianBlur(9));t=np.asarray(b).astype(float)/255
    t2=np.roll(np.asarray(b.filter(ImageFilter.GaussianBlur(8))).astype(float)/255,16,0)
    return (.55+.45*np.clip((t-.45)/.45,0,1))*(.62+.38*np.clip((t2-.25)/.6,0,1))
shade=np.where(X<640,lid(L),lid(R))
patch=np.zeros((H*2,W*2,4))
patch[...,:3]=np.where((ML>.01)[...,None],fl,fr)*np.where((wl|wr),1,shade)[...,None];patch[...,3]=np.maximum(ML,MR)*255
# iris: the lower half is clean in the artwork, the upper half mirrors it
q=im.resize((896*4,896*4),Image.LANCZOS);cx,cy,r=489.6,277.6,38.2
box=[int((cx-r)*4),int((cy-r)*4),int((cx+r)*4),int((cy+r)*4)]
i=np.asarray(q.crop(box)).astype(float)[...,:3];h=i.shape[0];k=h//2
v,u=np.mgrid[0:h,0:h];dx,dy=u-h/2+.5,v-h/2+.5;d=np.hypot(dx,dy)/(h/2)
# take the clean lower left part of the iris and fold it round the full circle
t=np.degrees(np.arctan2(dy,dx))%360;w0,w1=100,150;f=(t-w0)%100;ang=np.radians(w0+np.where(f>50,100-f,f))
sx=np.clip(h/2+np.cos(ang)*d*h/2,0,h-1).astype(int);sy=np.clip(h/2+np.sin(ang)*d*h/2,0,h-1).astype(int)
i=i[sy,sx]*np.clip((d-.555)/.05,0,1)[...,None]
i=i*(1-.5*np.clip(1-v/(h*.55),0,1))[...,None]*(1-.3*np.clip((u/h-.5)*2,0,1))[...,None]
g=np.exp(-((((u/h-.69)*.8+(v/h-.30)*.6)/.105)**2+((-(u/h-.69)*.6+(v/h-.30)*.8)/.062)**2)**2)[...,None];i=i*(1-.9*g)+np.array([238,222,226])*.9*g
ia=np.clip((.985-d)/.035,0,1)*255
Image.fromarray(np.dstack([i,ia]).clip(0,255).astype('uint8')).resize((176,176),Image.LANCZOS).save(out+'/iris.webp',quality=88)
P=Image.fromarray(patch.clip(0,255).astype('uint8'));P.save(out+'/eyes.webp',quality=88)
# repaired still: white behind the holes, light in the highlight
fix=patch.copy();hi=(((X-711)/12)**2+((Y-362)/10)**2<1)
fix[hi,:3]=(222,205,208)
fix[MR<.4,:3]=(48,27,22)
rm=np.asarray(mask(R,grow=2,blur=.8)).astype(float)
fix[...,3]=np.where(X>640,np.maximum(rm,0),0)
under=Image.new('RGBA',im.size);f=Image.fromarray(fix.clip(0,255).astype('uint8')).resize((W,H),Image.LANCZOS);under.paste(f,BX[:2])
under.alpha_composite(im);under.save(out+'/mascot.webp',quality=90,method=6)
