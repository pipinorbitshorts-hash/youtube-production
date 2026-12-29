from eng import *
import pickle, bisect
IT,SH,EV,SE,TOT,MO,WD,CP=pickle.load(open('tl.pkl','rb'))
INK,NV,LI,CO,SK,CR,OR,YE='0B1126','1C2B5E','C6F24E','FF6B5E','6FD3FF','FFF4DC','F08A3C','FFD84A'
SHT=[s[0] for s in SH]
def itt(s): return next(i for i in IT if i['cap'].startswith(s))
def pr(t,n,d=.5,o=0): return max(0,min(1,(t-(EV[n] if isinstance(n,str) else n)-o)/d))
def spk(t):
    for i in IT:
        if i['t0']-.02<=t<i['t1']: return i
def who(c,w,x,y,s,t,look=(0,0),mood=None):
    sp=spk(t); f=min(len(MO)-1,int(t*30+.5)); tk=sp is not None and sp['who']==w; cu=None
    for i in IT:
        if i['t0']<=t: cu=i
        else: break
    m=mood or 'smile'
    if cu and cu['who']==w and t<cu['t1']+1: m=cu['mood']
    g=(.55+.45*math.sin(sp['t0']*3+(t-sp['t0'])*1.1))*min(1,(t-sp['t0'])/.35)*max(0,min(1,(sp['t1']-t)/.3)) if tk else 0
    char(c,w,x,y,s,t,MO[f] if tk else 0,WD[f],m,look,tk,g)
def slam(c,s,x,y,size,k,color='FFFFFF',f='big',al='c',sh=True):
    if k<=0: return
    with at(c,x,y,max(.01,pop(k))):
        if sh: txt(c,s,5,size*.36+6,size,f,INK,al,.6)
        txt(c,s,0,size*.36,size,f,color,al)
def plate(c,x,y,w,h,colr=INK,a=.94,r=14,edge=None):
    rr(c,x+7,y+9,w,h,r,fill('050810',.35*a)); rr(c,x,y,w,h,r,fill(colr,a))
    if edge: rr(c,x+3,y+3,w-6,h-6,r-3,stroke(edge,5,a))
def fit(s,size,f,w):
    while tw(s,size,f)>w: size-=1
    return size
def caption(c,t):
    for a,b,w,x in CP:
        if a<=t<b:
            sz=44; lines=[x]
            if tw(x,sz,'b')>1100:
                h=len(x)//2; q=min((i for i,ch in enumerate(x) if ch==' '),key=lambda i:abs(i-h)); lines=[x[:q],x[q+1:]]
            ws=max(tw(l,sz,'b') for l in lines); hh=54*len(lines)+20; y=1062-hh; cc=CH[w]['c']; nm=CH[w]['name'].upper(); nw=tw(nm,30,'cb')+34
            rr(c,960-ws/2-30,y,ws+60,hh,16,fill('060A18',.93)); rr(c,960-ws/2-30-nw+8,y,nw,46,9,fill(cc)); txt(c,nm,960-ws/2-26-nw/2,y+34,30,'cb',INK)
            for i,l in enumerate(lines): txt(c,l,960,y+50+i*54,sz,'b','FFFFFF')
            return
# ---------- Dot and the map ----------
def dot(c,x,y,s,t=0,mood='ok',ghost=0,face=1,walk=0):
    with at(c,x,y,s):
        if ghost:
            circ(c,0,-4,30,stroke(SK,5,.9)); 
            for i in range(8): 
                a=i*math.pi/4+t; circ(c,math.cos(a)*38,-4+math.sin(a)*38,3,fill(SK,.8))
            return
        oval(c,0,34,26,7,fill('000000',.28)); b=abs(math.sin(walk*math.pi))*7
        for q in(-1,1): line(c,q*11,20-b*.4,q*11,33-(b if q>0 else 7-b)*.6,stroke('B5792A',8))
        c.translate(0,-b); circ(c,0,-2,29,fill(YE,1,rad((-9,-12),44,[col('FFF1A8'),col(YE),col('E5A52C')],[0,.5,1]))); 
        line(c,-20,-24,-6,-44,stroke('6B4A1C',4)); circ(c,-4,-47,8,fill(LI)); circ(c,-4,-47,14,fill(LI,.3))
        for q in(-1,1):
            X=q*10+5*face; circ(c,X,-6,7.5,fill('FFFFFF')); circ(c,X+2.5*face,-5,4,fill('2A1A10'))
        if mood=='oh': circ(c,5*face,11,5.5,fill('6B2A1C'))
        else: c.drawArc(skia.Rect.MakeLTRB(5*face-9,1,5*face+9,15),20,140,False,stroke('6B2A1C',4))
def lamp(c,x,y,s,t,on=0):
    with at(c,x,y,s):
        r=70+10*math.sin(t*3)+90*on; circ(c,0,-20,r,fill(YE,.5,rad((0,-20),r,[col('FFF1A8',.75),col('FFD84A',0)])))
        line(c,0,32,0,0,stroke('3A4A80',8)); rr(c,-18,28,36,8,4,fill('3A4A80')); c.drawPath(path([(-20,-2),(20,-2),(14,-40),(-14,-40)]),fill('FFF1A8' if on else 'FFD84A')); rr(c,-18,-48,36,10,4,fill('3A4A80'))
_mc={}
def xy(p,x,y,S): return x+(p[1]+.5)*S,y+(p[0]+.5)*S
AR=[(0,-1),(0,1),(-1,0),(1,0)]
def arrowhead(c,x,y,a,r,color,al=1):
    dx,dy=AR[a]; c.drawPath(path([(x+dx*r,y+dy*r),(x-dx*r*.5-dy*r*.8,y-dy*r*.5+dx*r*.8),(x-dx*r*.5+dy*r*.8,y-dy*r*.5-dx*r*.8)]),fill(color,al))
def pad(c,x,y,s,a=None):
    with at(c,x,y,s):
        rr(c,-250,-150,500,300,60,fill('0A1024',.5)); rr(c,-256,-160,512,300,60,fill('E9E2D0',1,lin((0,-160),(0,140),[col('F7F1E0'),col('B9B09A')])))
        for q in range(4):
            dx,dy=AR[q]; X,Y=-130+dx*56,-10+dy*56; on=q==a; rr(c,X-29,Y-29,58,58,8,fill(LI if on else '2B3C7C')); arrowhead(c,X,Y,q,16,INK if on else CR)
        rr(c,-158,-38,56,56,4,fill('2B3C7C')); circ(c,90,30,42,fill('C9483C')); circ(c,180,-30,42,fill('C9483C')); txt(c,'b',90,46,50,'cb',CR); txt(c,'a',180,-14,50,'cb',CR)
def head(c,x,y,r,cc,t,i,a=None):
    circ(c,x,y,r,fill(cc)); circ(c,x-r*.3,y-r*.15,r*.13,fill(INK)); circ(c,x+r*.3,y-r*.15,r*.13,fill(INK)); c.drawArc(skia.Rect.MakeLTRB(x-r*.35,y-r*.1,x+r*.35,y+r*.5),20,140,False,stroke(INK,r*.1))
import json
def on(t,a): return t>=EV[a]-.01
def at_st(st,a): return abs(EV[a]-st)<.01
def label(c,s,x,y,size=48,color=INK,tc='FFFFFF',a=1):
    if a<=0: return
    w=tw(s,size,'cb')+40; rr(c,x-w/2,y-size*.8,w,size*1.32,12,fill(color,a)); txt(c,s,x,y+size*.24,size,'cb',tc,a=a)
def comma(n): return f'{int(n):,}'
def head_(c,s,color=INK): txt(c,s,960,120,fit(s,74,'big',1700),'big',color)
import numpy as np
from duck import D as DK,KEY,PAL
from PIL import Image,ImageFont,ImageDraw
RS=json.load(open('data/res.json')); _r=np.random.default_rng(3)
RC=np.array([[122,69,214],[96,48,186],[150,92,236],[43,34,90],[255,107,94]],np.uint8)[_r.choice(5,(100,100),p=[.42,.25,.18,.1,.05])]
WH=np.full((100,100,3),246,np.uint8); DP=PAL[DK]; ORD=_r.permutation(10000)
def load(n): return np.load(f'data/{n}.npy')
_L={}
def snap(n,i):
    if n not in _L: _L[n]=load(n)
    a=_L[n]; b=np.unpackbits(a[max(0,min(len(a)-1,int(i)))]).astype(bool); k=25 if n=='small' else 100; return b[:k*k].reshape(k,k)
def img(c,a,x,y,w,h=None,al=1,grid=True):
    a=np.ascontiguousarray(a); h=h or w*a.shape[0]/a.shape[1]; b=np.dstack([a,np.full(a.shape[:2],255,np.uint8)]); im=skia.Image.fromarray(np.ascontiguousarray(b),colorType=skia.kRGBA_8888_ColorType)
    c.drawImageRect(im,skia.Rect.MakeXYWH(x,y,w,h),skia.SamplingOptions(skia.FilterMode.kNearest),skia.Paint(Alphaf=al))
def art(c,a,x,y,w,edge=CR,al=1):
    h=w*a.shape[0]/a.shape[1]; rr(c,x-8,y-2,w+22,h+22,8,fill('050810',.45*al)); rr(c,x-12,y-12,w+24,h+24,8,fill(edge,al)); img(c,a,x,y,w,al=al)
def dmg(bad,base=None,junk=None): return np.where(bad[...,None],RC[:bad.shape[0],:bad.shape[1]] if junk is None else junk,DP if base is None else base)
def duckart(c,x,y,w,bad=None,junk=None,edge=CR): art(c,DP if bad is None else dmg(bad,None,junk),x,y,w,edge)
def cur(c,x,y,s=1,cc='FFFFFF',a=1):
    with at(c,x,y,s): c.drawPath(path([(0,0),(0,44),(11,34),(20,54),(29,50),(20,31),(34,30)]),fill(cc,a)); c.drawPath(path([(0,0),(0,44),(11,34),(20,54),(29,50),(20,31),(34,30)]),stroke(INK,4,a))
def swarm(c,t,x,y,w,n,cc='FFFFFF',seed=1,a=1):
    r=random.Random(seed)
    for i in range(n): q=r.random()*6; X=x+w*(.5+.48*math.sin(t*r.uniform(.6,1.7)+q)*r.uniform(.4,1)); Y=y+w*(.5+.48*math.cos(t*r.uniform(.6,1.7)+q*2)*r.uniform(.4,1)); cur(c,X,Y,.8,cc,a)
def side(c,rows,x=1160,y=150,w=640):
    for i,(k,v,cc) in enumerate(rows): Y=y+i*190; plate(c,x,Y,w,165,INK,.93,20); txt(c,k,x+34,Y+58,48,'cb',CR,'l'); txt(c,v,x+w-34,Y+132,fit(v,78,'big',w-70),'big',cc,'r')
def clock5(c,x,y,r,left,cc=LI):
    circ(c,x,y,r+14,fill(INK)); circ(c,x,y,r,fill('2B3C7C')); k=left/300; c.drawArc(skia.Rect.MakeLTRB(x-r,y-r,x+r,y+r),-90,360*k,True,fill(cc)); circ(c,x,y,r*.66,fill(INK)); txt(c,f'{int(left//60)}:{int(left%60):02}',x,y+r*.16,r*.5,'big','FFFFFF')
def guess(c,t,n,L,y=790,x0=110,w=1700,win=None,stag=(0,.9,1.8)):
    k0=len(L); W=(w-30*(k0-1))/k0
    for i,s in enumerate(L):
        k=pop(pr(t,n,.3,stag[i] if i<len(stag) else 0))
        if k>0: rr(c,x0+i*(W+30)+W/2*(1-k),y,W*k,130,22,fill(CR)); txt(c,s,x0+i*(W+30)+W/2,y+86,fit(s,60,'cb',W-40)*k,'cb',INK)
def tbar(c,t,ev,d=5):
    u=pr(t,ev,d); 
    if 0<u<1: rr(c,560,950,800,18,9,fill('FFFFFF',.2)); rr(c,560,950,800*(1-u),18,9,fill(LI))
def ptext(s,size=14,cc=(255,255,255),bg_=(122,69,214),pad_=3,w=None,h=None):
    f=ImageFont.truetype('/home/user/work/fonts/BowlbyOne-Regular.ttf',size); b=f.getbbox(s); W=w or b[2]-b[0]+2*pad_; H=h or b[3]-b[1]+2*pad_
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).text(((W-b[2]+b[0])//2-b[0],(H-b[3]+b[1])//2-b[1]),s,255,font=f); m=np.array(m)>120; o=np.zeros((H,W,3),np.uint8); o[:]=bg_; o[m]=cc; return o
def heart(n=24,cc=(230,60,90),bg_=(255,236,240)):
    y,x=np.mgrid[0:n,0:n]; X=(x+.5-n/2)/(n*.36); Yy=-(y+.5-n*.52)/(n*.36); m=(X**2+Yy**2-1)**3-X**2*Yy**3<=0; o=np.zeros((n,n,3),np.uint8); o[:]=bg_; o[m]=cc; e=m&~(np.roll(m,1,0)&np.roll(m,-1,0)&np.roll(m,1,1)&np.roll(m,-1,1)); o[e]=(120,20,50); return o
def frog(n=50):
    y,x=np.mgrid[0:n,0:n]; o=np.zeros((n,n,3),np.uint8); o[:]=(250,214,228); s=n/50
    def E(cx,cy,a,b): return ((x+.5-cx*s)/(a*s))**2+((y+.5-cy*s)/(b*s))**2<=1
    body=E(25,32,19,14)|E(15,16,7,7)|E(35,16,7,7)|E(25,23,16,10); ed=body&~(np.roll(body,1,0)&np.roll(body,-1,0)&np.roll(body,1,1)&np.roll(body,-1,1)); o[body]=(96,186,84); o[E(25,38,12,7)&body]=(196,232,150); o[ed]=(24,60,40)
    for q in(15,35): o[E(q,15,4.4,4.4)]=(255,255,255); o[E(q+.7,15.5,2.4,2.6)]=(20,24,46)
    for q in range(int(14*s),int(37*s)): Yq=int((27+2.6*math.sin((q/s-14)/22*math.pi))*s); o[Yq,q]=(24,60,40)
    return o
def bean(cc): 
    P=["..XXX.",".XXXXX",".XXOOO","XXXOOO","XXXXXX","XXXXXX",".XX.XX",".XX.XX"]; return P,cc
def paste(a,b,x,y): h,w=b.shape[:2]; a[y:y+h,x:x+w]=b[:max(0,a.shape[0]-y),:max(0,a.shape[1]-x)]
def stripes(w,h,cs,vert=False):
    o=np.zeros((h,w,3),np.uint8); n=len(cs)
    for i,q in enumerate(cs):
        if vert: o[:,i*w//n:(i+1)*w//n]=q
        else: o[i*h//n:(i+1)*h//n]=q
    return o
def mkflag(w,h):
    o=stripes(w,h,[(36,60,160),(250,250,250),(226,52,62)],True); s=h/90
    y,x=np.mgrid[0:h,0:w]; cx=w*.5; Y=(h*.9-y)/s; z=(Y>0)&(Y<70); hw=1+16*np.clip(1-Y/70,0,1)**2.2; t_=z&(abs(x-cx)<hw*s*1.0+.5); arch=((x-cx)/(9*s))**2+(Y/(13))**2<1; o[t_&~arch]=(92,70,60); 
    for q in(16,34): o[(abs(Y-q)<1.6)&(abs(x-cx)<(hw*s+3*s))]=(60,44,40)
    def E(X,Yy,a,b): return ((x-X)/(a*s))**2+((y-Yy)/(b*s))**2<=1
    X=w*.165; o[E(X,h*.42,7,8)]=(236,190,150); o[(abs(x-X)<9*s)&(y>h*.53)&(y<h*.78)]=(250,250,250); o[(abs(x-X)<2*s)&(y>h*.57)&(y<h*.72)]=(36,60,160); o[(abs(x-X-5*s)<3*s)&(y>=h*.78)&(y<h*.93)]=(20,24,46); o[(abs(x-X+5*s)<3*s)&(y>=h*.78)&(y<h*.93)]=(20,24,46); o[E(X+15*s,h*.88,5,5)]=(255,255,255); o[E(X+15*s,h*.88,2,2)]=(20,24,46)
    X=w*.835; o[(abs(x-X)<12*s)&(y>h*.55)&(y<h*.88)]=(235,238,245); o[E(X,h*.4,13,13)]=(235,238,245); o[E(X,h*.4,9,8)]=(30,50,90); o[E(X-3*s,h*.37,2.5,2)]=(200,230,255); o[(abs(x-X)<5*s)&(y>h*.64)&(y<h*.73)]=(255,140,60); return o
FL=mkflag(160,90)
def mkboard():
    n=180; b=np.full((n,n,3),252,np.uint8); r=random.Random(9); own=np.zeros((n,n),int); k=1
    C=[(226,52,62),(255,150,40),(255,206,58),(60,170,90),(52,132,200),(122,69,214),(236,110,170),(20,24,46),(255,255,255),(90,60,40),(90,210,220)]
    for y in range(0,n,15):
        x=0
        while x<n:
            w=r.choice([12,15,18,24,30]); w=min(w,n-x); q=r.randrange(9); cs=r.sample(C,3)
            if n-x-w<9: w=n-x
            if q<3: a=stripes(w,15,cs,q==1)
            elif q==3 and w>=15: a=np.zeros((15,w,3),np.uint8); a[:]=(255,236,240); paste(a,heart(15),(w-15)//2,0)
            elif q==4 and w>=15: a=np.zeros((15,w,3),np.uint8); a[:]=(250,214,228); paste(a,frog(15),(w-15)//2,0)
            elif q==5 and w>=15: a=np.zeros((15,w,3),np.uint8); a[:]=PAL[0]; paste(a,np.array(Image.fromarray(DP).resize((15,15),0)),(w-15)//2,0)
            elif q==6: a=np.zeros((15,w,3),np.uint8); yy,xx=np.mgrid[0:15,0:w]; m=(yy//3+xx//3)%2==0; a[m]=cs[0]; a[~m]=cs[1]
            elif q==7 and w>=15: a=np.zeros((15,w,3),np.uint8); a[:]=cs[0]; yy,xx=np.mgrid[0:15,0:w]; a[(yy-7)**2+(xx-w//2)**2<34]=cs[1]; a[(yy-7)**2+(xx-w//2)**2<10]=cs[2]
            else: a=ptext(r.choice(['GG','HI','WOW','OK','YES','42']),9,cs[0],cs[1],1,w,15)
            b[y:y+15,x:x+w]=a[:n-y]; own[y:y+15,x:x+w]=k; k+=1; x+=w
    f=np.array(Image.fromarray(FL).resize((80,45),0)); b[135:180,0:80]=f; own[135:,:80]=0; b[0:30,150:180]=(52,132,200); own[:30,150:]=k; return b,own,k
BO,OW,NK=mkboard(); _q=np.random.default_rng(8); BT=_q.random(NK+1)[OW]*.6+_q.random((180,180))*.4
def board(c,x,y,w,shown,white=None):
    a=np.where(shown[...,None],BO,252).astype(np.uint8); art(c,a,x,y,w)
# ---- people
def s_solo(c,t,st,w): u=t-st; bg(c,'nightb',1.1+min(u,12)*.004,0 if w=='vee' else 40); who(c,w,960,770,1.45+min(u,12)*.006,t,(0,0))
def s_duo(c,t,st): u=t-st; bg(c,'night',1.03+u*.003); who(c,'vee',610,790,1.18,t,(1,0)); who(c,'gus',1320,790,1.18,t,(-1,0))
def s_title(c,t,st):
    u=t-st; k=min(1,u/1.6); m=BT<k*1.02; a=np.where(m[...,None],BO,246).astype(np.uint8)[38:140]; img(c,a,0,0,1920,1088); c.drawPaint(fill('060A18',.35))
    k=(u-.9)/.35; (k>0) and plate(c,150,300,1620,300,INK,.93*min(1,k),30,LI); slam(c,'THE PIXEL WAR',960,430,168,k,LI); k=min(1,max(0,(u-1.8)/.4))
    if k>0: plate(c,330,640,1260,110,CO,k,22); txt(c,'STREAMERS AGAINST EVERYBODY ELSE',960,718,68,'cb',INK,a=k)
# ---- duck
def s_duck(c,t,st,m):
    u=t-st
    if m in('new','raid'):
        bg(c,'lab'); f=u*3 if m=='raid' else 0; bad=snap('raid',min(10,f/2)) if m=='raid' else np.zeros((100,100),bool)
        if m=='raid' and u>0: w1=min(1,(f%2)/2); nx=snap('raid',min(10,f/2+1)); bad=bad|(nx&(_r2<w1))
        sh=(9*math.sin(t*70)*max(0,1-abs(u-2.5)/3.5)) if m=='raid' else 0
        duckart(c,150+sh,90,780,bad); 
        if m=='new': who(c,'gus',1440,800,1.15,t,(-1,-.3)); k=pr(t,'new1',.4,1.0); k and not on(t,'new2') and label(c,'DUCK CLUB: 200 PEOPLE',1430,170,64,LI,INK,k)
        else: swarm(c,t*3,100,60,860,int(min(70,u*40)),seed=4); txt(c,f'{100*(1-bad.mean()):.0f}%',1440,480,210,'big',CO); txt(c,'of the duck left',1440,580,70,'cb',CR); label(c,'Simulation, sped up',1440,700,46,'2B3C7C',CR)
    elif m=='gone':
        bg(c,'lab'); bad=snap('raid',300) if not on(t,'gn2') else np.ones((100,100),bool); jk=None if not on(t,'gn2') else WH; duckart(c,150,60,700,bad,jk)
        if on(t,'gn2'): side(c,[('PEOPLE','200',LI),('DOTS TO FIX','10,000',YE),('TURNS','one every 5 min',SK)],1010,70,760)
        else: txt(c,'14% LEFT',1400,420,130,'big',CO); txt(c,'and the crowd has gone home',1400,510,58,'cb',CR)
        guess(c,t,'gn3',['40 MINUTES','4 HOURS','2 DAYS'],810); tbar(c,t,'gnwait')
    else:
        bg(c,'lab'); h=min(4.32,u/6.2*4.32); bad=snap('rebuild',h*60); duckart(c,150,90,780,bad,WH); txt(c,f'{int(h)}:{int(h*60%60):02}',1440,470,220,'big',LI); txt(c,'hours of clicking',1440,570,72,'cb',CR); txt(c,f'{100*(1-bad.mean()):.0f}% back',1440,700,80,'cb',YE); label(c,'Simulation',1440,840,44,'2B3C7C',CR)
_r2=np.random.default_rng(12).random((100,100))
def s_blank(c,t,st):
    u=t-st; bg(c,'lab'); a=np.full((20,20,3),252,np.uint8); rr(c,248,88,824,824,10,fill('050810',.4)); rr(c,240,80,820,820,8,fill('FCFCFC')); [ (line(c,240+i*41,80,240+i*41,900,stroke('E3E6F0',2)),line(c,240,80+i*41,1060,80+i*41,stroke('E3E6F0',2))) for i in range(1,20)]
    if on(t,'bl2'):
        v=t-EV['bl2']; k=pop(min(1,max(0,(v-1.6)/.25))); k>0 and rr(c,240+9*41+20*(1-k),80+9*41+20*(1-k),41*k,41*k,2,fill(CO)); cur(c,240+9*41+24+300*(1-ease(v/1.5)),80+9*41+24+300*(1-ease(v/1.5)),1.6); v>2 and clock5(c,1480,480,200,max(0,300-(v-2)*60))
        v>2 and txt(c,'YOUR NEXT DOT',1480,790,70,'big',CR)
    else: slam(c,'APRIL 1, 2022',1480,430,86,pr(t,st,.35,1.0),LI); slam(c,'PLACE',1480,590,150,pr(t,st,.35,3.8),CR)
def s_canvas(c,t,st,m):
    u=t-st; bg(c,'lab'); S=5; X,Y=120,60
    if m=='grow':
        k1=ease(pr(t,'cv3',.8,.9)); k2=ease(pr(t,'cv3',.8,3.0)); w=90+90*k1; h=90+90*k2; p=min(1.05,u/13+.04); yy,xx=np.mgrid[0:180,0:180]; q=np.where((yy<90)&(xx<90),p,np.where(yy<90,pr(t,'cv3',2.6,1.4),pr(t,'cv3',2.2,3.2))); a=np.where((BT<q)[...,None],BO,252).astype(np.uint8)[:int(h),:int(w)]
        z=8.8*(1-k1)+4.9*k1 if k1<1 else 4.9; art(c,a,X,Y,w*z if k1<1 else w*4.9)
        if on(t,'cv3'): txt(c,['1 MILLION','2 MILLION','4 MILLION'][int(k1>.5)+int(k2>.5)],1470,460,110,'big',LI); txt(c,'spots on the canvas',1470,550,64,'cb',CR)
        elif on(t,'cv2'): txt(c,'10 MILLION+',1470,330,100,'big',LI); txt(c,'people',1470,410,64,'cb',CR); k=pr(t,'cv2',.4,3.6); txt(c,'160 MILLION',1470,620,100,'big',YE,a=k); txt(c,'dots placed',1470,700,64,'cb',CR,a=k)
        else: [label(c,s,1470,220+i*140,66,cc,INK,pr(t,st,.3,o)) for i,(s,cc,o) in enumerate([('FANS OF GAMES',SK,.2),('FOOTBALL CLUBS',LI,1.5),('COUNTRIES',YE,2.7),('UNIVERSITIES',OR,3.6),('ONE BLUE CORNER',CO,6.4)])]
    elif m=='full': board(c,X,Y,882,BT<2); label(c,'APRIL 4, 2022',1470,330,84,LI,INK,pr(t,st,.3,.3)); txt(c,'HOLD ON...',1470,560,110,'big',CR,a=pr(t,st,.3,3)); swarm(c,t,X,Y,860,14)
    else:
        k=pr(t,'wh2',13,2.2); w=BT*.9+.1; w=np.where((np.mgrid[0:180,0:180][0]>=135)&(np.mgrid[0:180,0:180][1]<80),_q2*.45,w); a=np.where((w<k*1.02)[...,None],252,BO).astype(np.uint8); art(c,a,X,Y,882); swarm(c,t*1.6,X,Y,860,40 if on(t,'wh3') else 6)
        if on(t,'wh4'): line(c,1160,760,560,835,stroke(CO,14)); label(c,'THE FLAG WENT EARLY',1490,770,64,CO,INK)
        else: txt(c,f'{100*max(0,1-(w<k*1.02).mean()):.0f}%',1470,440,190,'big',CR); txt(c,'of the colour left',1470,540,64,'cb',CR)
_q2=np.random.default_rng(5).random((180,180))
def s_avg(c,t,st):
    u=t-st; bg(c,'cream')
    if not on(t,'av2'):
        head_(c,'THE AVERAGE PERSON'); C=[CO,OR,YE,LI,SK]
        for i in range(15): k=pop(min(1,max(0,(u-.7-i*.14)/.2))); k>0 and rr(c,170+i*107+45*(1-k),260+45*(1-k),90*k,90*k,10,fill(C[i%5]))
        txt(c,'about 15 dots',960,470,84,'big',INK,a=pr(t,st,.3,2.4)); k=pr(t,st,2,3.6); rr(c,170,620,1590,90,20,fill('DCD2B8')); rr(c,170,620,max(1,1590*k),90,20,fill('5B6FB0')); k>0 and txt(c,'more than an hour of waiting',960,684,56,'cb','FFFFFF')
    else:
        k=pr(t,'av2',.3,.2); k2=pr(t,'av2',.35,3.2); label(c,'SPACE',560,470,130,'DCD2B8',INK,k); line(c,330,480,330+460*pr(t,'av2',.4,2.2),480,stroke(CO,18)) if pr(t,'av2',.4,2.2)>0 else 0; k2>0 and clock5(c,1330,420,170,300-(t*40)%300); slam(c,'TURNS',1330,740,150,k2,INK,sh=False)
def s_over(c,t,st):
    u=t-st
    if not on(t,'ov2'):
        bg(c,'lab'); a=heart(24).copy(); o=ptext('LOL',9,(20,24,46),(255,206,58),1,24,24); k=max(0,(u-2.6)/2.4); m=_r2[:24,:24]<k; a=np.where(m[...,None],o,a).astype(np.uint8); art(c,a,560,70,800); swarm(c,t*2,560,70,780,int(min(9,k*14)),seed=2)
    else:
        bg(c,'cream'); head_(c,'100 DOTS. HOW MANY SURVIVE?'); v=t-EV['ov2']
        for i in range(100): x=360+(i%20)*61; y=240+(i//20)*100; keep=i in(7,23,41,58,64,86); g=ease((v-3.2-(i*37%100)*.03)/.4) if not keep else 0; rr(c,x,y,50,50,8,fill([CO,OR,'E5B52C','5FAE6B','5B8FE0'][i*7%5],1-.88*g))
        txt(c,'fewer than 7',960,860,100,'big',CO,a=pr(t,'ov2',.4,6.6))
def crowd(c,x,y,cols,n,step,r,cc,t):
    for i in range(int(n)): circ(c,x+(i%cols)*step,y+(i//cols)*step+2*math.sin(t*5+i),r,fill(cc))
def s_crowd(c,t,st):
    u=t-st; bg(c,'night')
    if not on(t,'cr3'):
        crowd(c,420,230,30,min(180,u*70),37,13,LI,t); txt(c,'about 180',960,640,130,'big',LI,a=pr(t,st,.4,2.4)); txt(c,"one university's chat room",960,730,62,'cb',CR,a=pr(t,st,.4,2.4)); v=pr(t,'cr2',2,.0); v>0 and c.drawPaint(fill('7A45D6',.35*v))
    else:
        v=t-EV['cr3']; n=int(min(1,v/4.5)*5200); 
        for i in range(n): circ(c,8+(i%104)*18.5,8+(i//104)*18.5,6,fill('9B6CF0',.75))
        crowd(c,884,884,5,5,37,9,LI,t); plate(c,390,300,1140,330,INK,.95,30,'9B6CF0'); txt(c,'233,000' if v>4.5 else comma(233000*ease(v/4.5)),960,500,190,'big',CR); txt(c,'watching xQc at once',960,590,66,'cb','C9B2FF')
def s_raidsim(c,t,st,m):
    u=t-st; bg(c,'lab')
    if m==0:
        z=np.zeros((100,100),bool); duckart(c,150,60,700,z)
        if not on(t,'rs2'): side(c,[('WATCHING','100,000',SK),('JOINING IN','1 in 10',YE)][:1+(u>4.5)],1010,140,760)
        else: side(c,[('DOTS IN THE DUCK','100 x 100 = 10,000',LI),('DOTS IN ONE GO','10,000','C9B2FF')],1010,140,760)
        guess(c,t,'rs3',['ALL OF IT','ABOUT A THIRD','NOTHING'],810,stag=(3.9,4.9,6.0)); tbar(c,t,'rswait'); return
    f={1:min(30,u*9),2:60+min(230,u*26),3:296+min(60,max(0,u-1.2)*8)}[m]; bad=snap('raid',f/2); duckart(c,150+(7*math.sin(t*70) if (m==1 and u<2.4) or(m==3 and 1.2<u<4.2) else 0),90,780,bad)
    left=1-bad.mean(); txt(c,f'{100*left:.0f}%',1440,330,190,'big',CO if m!=2 else CR); txt(c,'of the duck left',1440,415,62,'cb',CR)
    if m==1: u<2.6 and swarm(c,t*3,120,70,820,50,seed=4)
    if m==2: clock5(c,1440,680,170,max(20,300-f)); label(c,'EVERYBODY IS WAITING',1440,930,54,YE,INK,pr(t,'rs6',.3,.2))
    if m==3: swarm(c,t*3,120,70,820,50 if 1.0<u<4 else 0,seed=6); label(c,'PUNCH 1',1240,620,58,'9B6CF0','FFFFFF'); label(c,'5 MINUTES OF NOTHING',1440,730,58,'2B3C7C',CR,pr(t,st,.3,.6)); label(c,'PUNCH 2',1640,840,58,'9B6CF0','FFFFFF',pr(t,st,.3,1.4))
_wh=np.random.default_rng(21).integers(0,100,100)
def s_waste(c,t,st):
    u=t-st; bg(c,'cream'); head_(c,'100 DOTS, 100 SPOTS, NOBODY PLANNING',INK); n=int(min(100,max(0,u-.6)*30)); cnt=np.bincount(_wh[:n],minlength=100); X,Y=330,190
    for i in range(100):
        x,y=X+(i%10)*70,Y+(i//10)*70; k=cnt[i]; rr(c,x,y,62,62,8,fill('FFFFFF' if k==0 else SK if k==1 else CO)); k>1 and txt(c,str(k),x+31,y+48,46,'big','FFFFFF')
    h=int((cnt>0).sum()); txt(c,str(h),1440,400,200,'big',INK); txt(c,'spots hit',1440,480,64,'cb',INK); rr(c,1180,590,50,50,8,fill(CO)); txt(c,'hit more than once',1250,634,58,'cb',INK,'l'); rr(c,1180,680,50,50,8,fill('FFFFFF')); txt(c,'never touched',1250,724,58,'cb',INK,'l')
def rgbs(a): return a
def s_order(c,t,st):
    u=t-st; bg(c,'lab'); v=t-EV['or2']; k=ease(v/8.2) if on(t,'or2') else 0; n=int(845*k); A=np.full((10000,3),246,np.uint8); A[ORD[:n]]=DP.reshape(-1,3)[ORD[:n]]; ke=np.flatnonzero(KEY); B_=np.full((10000,3),246,np.uint8); B_[ke[:n]]=DP.reshape(-1,3)[ke[:n]]
    w=on(t,'or4') or t>EV['or3']+5.2; art(c,A.reshape(100,100,3),190,150,640); art(c,B_.reshape(100,100,3),1090,150,640,LI if w else CR); txt(c,'ANY OLD DOT',510,100,64,'cb',CR); txt(c,'LINES FIRST',1410,100,64,'cb',CR)
    label(c,f'{n} dots',510,880,64,INK,YE); label(c,f'{n} dots',1410,880,64,INK,YE); clock5(c,960,470,92,300-(k*1260)%300); txt(c,f'{int(k*21)} min',960,660,56,'big',LI); on(t,'or4') and label(c,'8% OF THE DOTS',960,960 if 0 else 790,52,LI,INK,pr(t,'or4',.3,1.6))
def s_plan(c,t,st):
    u=t-st; bg(c,'lab'); n=845+int(u*150); done=np.zeros(10000,bool); ke=np.flatnonzero(KEY); rest=ORD[~KEY.reshape(-1)[ORD]]; done[ke]=True; done[rest[:n-845]]=True; a=DP.astype(float)*.38+246*.62; a=np.where(done.reshape(100,100)[...,None],DP,a).astype(np.uint8); art(c,a,150,60,860); nx=rest[n-845:n-845+8]
    for q in nx: x,y=150+(q%100)*8.6,60+(q//100)*8.6; c.drawRect(skia.Rect.MakeXYWH(x-5,y-5,18.6,18.6),stroke(CO,5))
    plate(c,1150,230,640,430,CR,1,26,LI); txt(c,'THE PLAN',1470,340,90,'big',INK); [ (rr(c,1210,400+i*80,50,50,8,fill([CO,SK,YE][i])),txt(c,['next dot','not done yet','finished'][i],1290,444+i*80,56,'cb',INK,'l')) for i in range(3)]
def ob():
    n=48; y,x=np.mgrid[0:n,0:n]; d=np.hypot(x-23.5,y-23.5); o=np.zeros((n,n,3),np.uint8); o[:]=(32,30,60); o[d<22.5]=(255,255,255); o[d<20]=(236,100,160); p=ptext('osu!',14,(255,255,255),(236,100,160),1); h,w=p.shape[:2]; m=(p==255).all(2); s=o[24-h//2:24-h//2+h,24-w//2:24-w//2+w]; s[m]=255; return o
OB=ob()
def s_osu(c,t,st):
    u=t-st; bg(c,'lab'); T=3.1; j=int(u//T); f=(u%T)/T; b=(min(.75,f*2.6) if f<.35 else max(0,.75*(1-(f-.35)/.5))) if u<9.3 else 0; m=np.random.default_rng(j).random((48,48))<b; art(c,np.where(m[...,None],RC[:48,:48],OB).astype(np.uint8),170,80,800); f<.4 and u<9.3 and swarm(c,t*3,150,60,820,34,seed=j)
    txt(c,'ATTACKED',1440,310,72,'cb',CR); txt(c,'again and again' if u>5 else ['once','twice'][min(1,j)],1440,410,76,'big',CO); on(t,'os2') and (txt(c,'STILL THERE',1440,640,100,'big',LI,a=pr(t,'os2',.3,.3)))
    txt(c,'Redrawn for this video',1440,900,40,'cs','9FB2E8')
def s_retreat(c,t,st):
    u=t-st; bg(c,'night'); r=random.Random(2); go=min(1,u/4.2); bk=max(0,u-6.2); 
    for i in range(150): x=1330+(i%15)*40; y=240+(i//15)*62; circ(c,x,y+3*math.sin(t*4+i),18,fill(SK))
    for i in range(46): x=-250+(i%8)*52+ease(go)*820-bk*320; y=330+(i//8)*76+8*math.sin(t*9+i); circ(c,x,y,20,fill('9B6CF0')); circ(c,x+(7 if bk<=0 else -7),y-4,5,fill('FFFFFF'))
    label(c,'TOO BIG',1610,190,76,SK,INK,pr(t,st,.3,3.2)); bk>0 and slam(c,'RETREAT!',560,190,130,min(1,bk/.3),CO)
def s_spy(c,t,st):
    u=t-st; bg(c,'nightb',1.05); dot(c,560,690,4.2,t,walk=u*2 if u<2 else 0); 
    with at(c,560,690-150,4.2): rr(c,-34,-22,68,10,4,fill(INK)); rr(c,-20,-46,40,30,6,fill(INK)); rr(c,-20,-28,40,7,0,fill(CO))
    dot(c,1430,690,4.2,t,face=-1,mood='oh' if on(t,'sp2') else 'ok'); k=pop(pr(t,st,.35,4.2)); 
    if k>0:
        with at(c,960,215,k): plate(c,-430,-130,860,230,CR,1,26); txt(c,'"Go for them. Easy win."',0,-15,76,'cb',INK); txt(c,'example, made up for this video',0,55,42,'cs','5B6FB0')
    on(t,'sp2') and [label(c,s,1740,400+i*70,44,'2B3C7C',CR,pr(t,'sp2',.2,3+i*.35)) for i,s in enumerate(['yes!!','do it','they said easy','trust','GO GO'])] and 0
LG=ptext('LIVE',20,(255,255,255),(122,69,214),6,70,40)
def s_logo(c,t,st):
    u=t-st; bg(c,'lab'); k=max(0,min(1,(u-3.4)/3)); m=_r2[:40,:70]<k; o=BO[60:100,60:130]; art(c,np.where(m[...,None],o,LG).astype(np.uint8),330,60,1260); k<1 and k>0 and swarm(c,t*2,400,60,900,20,YE,seed=3)
    if on(t,'lo2'): plate(c,440,800,1040,130,INK,.95,20,LI); txt(c,'GUARDING IS BORING',960,887,70,'big',LI)
    else: label(c,"A crowd's logo (example)",960,860,54,INK,CR)
def tp_panel(c,a,pct,h=None): side(c,[('ATTACKERS',str(a),CO),('FIXERS','200',LI),('WRECKED',pct,YE)],1060,90,720)
def s_tipsim(c,t,st,m):
    u=t-st; bg(c,'lab')
    if m=='idle': duckart(c,150,70,740); swarm(c,t,120,40,800,12,CO,4); swarm(c,t*1.2+4,120,40,800,12,LI,5); tp_panel(c,'?','?'); return
    g=m==100 and on(t,'tp5'); f=min(287,u*50); bad=snap(f'tip{m}',f); duckart(c,150,70,700 if g else 780,bad); swarm(c,t,120,40,800,{100:8,200:14,220:16,400:28}[m],CO,4); swarm(c,t*1.2+4,120,40,800,14,LI,5)
    lb={100:'about 0%',200:'1 to 2%',220:'9%',400:'50%'}[m]; tp_panel(c,200 if m==100 and on(t,'tp4') and t>EV['tp4']+5 else m,'?' if m==100 and on(t,'tp4') and t>EV['tp4']+5 else lb)
    if m==100: guess(c,t,'tp5',['HALF','A QUARTER','NEARLY NOTHING'],810,stag=(1.0,2.2,3.0)); tbar(c,t,'tpwait')
def s_waste2(c,t,st):
    u=t-st; bg(c,'cream')
    for q,(n,cc) in enumerate([('ATTACKER',CO),('FIXER','5FAE6B')]):
        x=480+q*960; k=pop(pr(t,st,.35,.8 if q==0 else 7.2)); 
        if k<=0: continue
        rr(c,x-400,90,800,800,30,fill('FFFFFF')); txt(c,n,x,180,72,'big',cc); v=u-(1.4 if q==0 else 7.8); j=max(0,int(v*1.1)); r=random.Random(5)
        for i in range(25): X,Y=x-190+(i%5)*78,240+(i//5)*78; br=i in(3,8,11,17,22); fx=q and i in [3,8,11,17,22][:j]; rr(c,X,Y,68,68,8,fill('9B6CF0' if br and not fx else YE))
        if q==0: i=[6,8,19,17,2,11][j%6]; X,Y=x-190+(i%5)*78,240+(i//5)*78; cur(c,X+30,Y+30,1.5); label(c,'WASTED' if i in(8,17,11) else 'hit',x,740,70,CO if i in(8,17,11) else 'DCD2B8',INK)
        else: i=[3,8,11,17,22][min(4,j)]; X,Y=x-190+(i%5)*78,240+(i//5)*78; cur(c,X+30,Y+30,1.5); label(c,'can see the hole',x,740,70,LI,INK)
        txt(c,['clicks anywhere','clicks the broken ones'][q],x,840,56,'cb','5B6FB0')
def s_curve(c,t,st):
    u=t-st; bg(c,'cream'); head_(c,'HOW MUCH OF THE DUCK IS WRECKED?'); X=lambda a:260+a*1.9; Y=lambda p:830-p*760; K=[(0,0)]+[(int(a),v[0]) for a,v in RS['tip'].items()]
    for p in(0,.25,.5,.75): line(c,260,Y(p),1780,Y(p),stroke('D9CDB0',4)); txt(c,f'{int(p*100)}%',235,Y(p)+16,46,'cb','8A7F66','r')
    for a in(0,200,400,600,800): txt(c,str(a),X(a),890,46,'cb','8A7F66')
    txt(c,'attackers',1560,945,44,'cs','8A7F66'); z=800*ease((u-1)/8.5); P=[(X(a),Y(p)) for a,p in K if a<=z]; 
    for (a0,p0),(a1,p1) in zip(K,K[1:]):
        if a0<=z<a1: f=(z-a0)/(a1-a0); P.append((X(z),Y(p0+(p1-p0)*f)))
    [line(c,*a,*b,stroke(CO,14)) for a,b in zip(P,P[1:])]; P and circ(c,*P[-1],20,fill(CO))
    line(c,X(200),Y(0),X(200),Y(.62),stroke('5FAE6B',6)); label(c,'200 FIXERS',X(200),Y(.66),52,'5FAE6B','FFFFFF')
    for a,n,yy,o in((100,'tip100',.38,1.5),(560,'tip400',.17,6)): k=pr(t,st,.4,o); k>0 and art(c,dmg(snap(n,200)),X(a)-90,Y(yy)-60,170,INK,k)
    on(t,'cu2') and label(c,'one more group turns up',X(420),Y(.86),56,CO,INK,pr(t,'cu2',.3,4.5))
SM=DP[2::4,2::4]
def s_size(c,t,st):
    u=t-st; bg(c,'lab'); b2=t-EV['sz2']; b3=t-EV['sz3']; hs=min(16.25,max(0,b2)/1.8*16.25) if on(t,'sz2') else 0; hb=min(4.32,max(0,b3)/3.2*4.32) if on(t,'sz3') else 0
    big_=np.zeros((100,100),bool) if u<5.6 else snap('rebuild',hb*60); sm=np.zeros((25,25),bool) if u<5.6 else snap('small',hs*6)
    duckart(c,200,90,720,big_,WH); art(c,np.where(sm[...,None],246,SM).astype(np.uint8),1390,360,180)
    txt(c,'100 dots wide',560,890,54,'cb',CR); txt(c,'25 dots wide',1480,620,54,'cb',CR)
    on(t,'sz2') and txt(c,f'{int(hs)} minutes',1480,760,96,'big',LI); on(t,'sz3') and label(c,f'{int(hb)} h {int(hb*60%60):02} min',560,480 if hb<4.3 else 150,90,INK,YE)
    if on(t,'sz4'):
        k=pr(t,'sz4',.4,1.8)
        for i in range(5): line(c,200+i*180,90,200+i*180,810,stroke(CO,8,k)); line(c,200,90+i*180,920,90+i*180,stroke(CO,8,k))
        label(c,'16 LITTLE DUCKS',560,960-20,60,CO,INK,k) if 0 else label(c,'= 16 LITTLE DUCKS',1480,230,64,CO,INK,k)
def s_tiny(c,t,st):
    u=t-st; bg(c,'lab'); n=60; a=np.array(Image.fromarray(BO[20:80,60:166]).resize((106,60),0)).copy(); P,_=bean(0); r=random.Random(7); C=[(226,52,62),(52,132,200),(60,170,90),(255,150,40),(236,110,170),(20,24,46)]; Q=[]
    for i in range(9):
        x,y=[8,30,51,70,55,18,42,80,96][i],[6,20,4,24,26,42,46,40,32][i]; Q.append((x,y))
        for yy,l in enumerate(P):
            for xx,ch in enumerate(l):
                if ch=='X': a[y+yy,x+xx]=C[[0,1,2,3,4,0,5,1,3][i]]
                elif ch=='O': a[y+yy,x+xx]=(190,230,255)
    z=1920/106; img(c,a,0,0,1920); m=min(9,int(max(0,u-7)*2.2)); 
    for x,y in Q[:m]: circ(c,(x+3)*z,(y+4)*z,95,stroke(YE,10))
    plate(c,1190,60,670,230,INK,.94,24,YE); txt(c,comma(1800*ease((u-7)/3))+'+',1525,185,120,'big',YE); txt(c,'tiny stowaways',1525,255,56,'cb',CR)
def s_flag(c,t,st,m):
    u=t-st; bg(c,'lab'); rr(c,0,0,1920,1080,0,fill('F4F4F4')); r=np.random.default_rng(4); bk=np.array(Image.fromarray(BO[0:100,0:170]).resize((192,108),0)); p=np.ones((90,160))
    if m=='build': shown=np.random.default_rng(2).random((90,160))*.4+(1-np.mgrid[0:90,0:160][0]/90)*.6<u/7
    else: shown=None
    n=.0 if m=='build' else .10+.05*math.sin(t*2) if m!='fans' else .07; q=np.random.default_rng(int(t*4)).random((90,160)); edge=1-np.minimum.reduce([np.mgrid[0:90,0:160][0],159-np.mgrid[0:90,0:160][1]])/60; bad=q<n*(1+2.2*np.clip(edge,0,1))
    J=np.array([[255,206,58],[226,52,62],[255,150,40]],np.uint8)[np.random.default_rng(6).integers(0,3,(90,160))]; f=np.where(bad[...,None],J,FL).astype(np.uint8)
    if m=='logo': b=ptext('BTS',22,(255,255,255),(122,69,214),5,60,34); K=pr(t,st,1.3,.2); q3=_r2[:34,:60]<K; s=f[6:40,94:154]; s[q3]=b[q3]
    if shown is not None: f=np.where(shown[...,None],f,246).astype(np.uint8)
    a=bk.copy(); a[18:108,0:160]=f; img(c,a,0,0,1920)
    if m=='build': [label(c,s,x,y,56,INK,CR,pr(t,st,.3,o)) for s,x,y,o in(('a footballer',265,330,6.9),('the Eiffel Tower',800,250,5.4),('an astronaut',1330,330,8.0))]; on(t,'fl2') and label(c,'KAMETO AND FRIENDS',800,110,72,LI,INK,pr(t,'fl2',.3,.8))
    if m=='attack': swarm(c,t*1.5,300,60,1300,int(min(60,u*14)),YE,3); [label(c,s,1610,150+i*110,66,YE,INK,pr(t,st,.3,2.4+i*.7)) for i,s in enumerate(['IBAI','RUBIUS','AURONPLAY'])]
    if m=='fans': swarm(c,t*1.5,300,60,1300,24,YE,3); slam(c,'STILL UP',800,300,150,pr(t,st,.3,.3),LI); u>4.5 and [circ(c,1000+(i%15)*62,560+(i//15)*62+5*math.sin(t*5+i),24,fill('9B6CF0',pr(t,st,.4,4.5+i*.02))) for i in range(60)]
    if m=='logo': swarm(c,t*1.5,1000,60,700,26,'C9B2FF',3)
    label(c,'Redrawn for this video',1650,1000,36,INK,CR)
def s_deal(c,t,st):
    u=t-st; bg(c,'nightb',1.06); head_(c,'THE DEAL',CR)
    for i,(h,l,cc,o) in enumerate([('FANS GIVE',['their crowd,','for the flag fight'],'C9B2FF',1.6),('STREAMERS GIVE',["the band's next single,",'played on their streams'],YE,2.6)]):
        k=pop(pr(t,st,.35,o)); X=520+i*880
        if k>0:
            with at(c,X,480,k): plate(c,-390,-220,780,440,cc,1,30); txt(c,h,0,-110,76,'big',INK); [txt(c,s,0,10+j*80,64,'cb',INK) for j,s in enumerate(l)]
    k=pop(pr(t,st,.3,4.3)); k>0 and [circ(c,960,480,84*k,fill(LI)),line(c,960-36,480,960-8,480+30,stroke(INK,18)),line(c,960-8,510,960+42,448,stroke(INK,18))]
def s_viewers(c,t,st):
    u=t-st; bg(c,'night'); rr(c,310,70,1300,640,26,fill(INK)); q=np.random.default_rng(int(t*4)).random((90,160))<.05; J=np.array([255,206,58],np.uint8); f=np.where(q[...,None],J,FL).astype(np.uint8)[8:84]; img(c,f,345,100,1230,580); rr(c,370,125,150,64,10,fill(CO)); txt(c,'LIVE',445,175,52,'big','FFFFFF'); plate(c,960,110,590,120,INK,.93,18); txt(c,comma(420000*ease((u-1)/3)),1255,200,90,'big',LI)
    for i in range(90): circ(c,30+(i%45)*42.5,800+(i//45)*70+5*math.sin(t*3+i*1.7),24,fill('2B3C7C' if i%3 else '3D53A8'))
    u>7 and label(c,'WATCHING A FLAG',960,760,72,LI,INK,pr(t,st,.3,7))
def s_help(c,t,st):
    u=t-st; bg(c,'lab'); v2=t-EV['hp2']; v3=t-EV['hp3']; b=np.random.default_rng(77).integers(0,10000,10000); a=np.full((10000,3),246,np.uint8)
    if on(t,'hp4'):
        a[b]=DP.reshape(-1,3)[b]; art(c,a.reshape(100,100,3),190,160,620); art(c,DP,1110,160,620,LI); txt(c,'NO PLAN',500,110,66,'cb',CR); txt(c,'A LIST',1420,110,66,'cb',LI); txt(c,'64%',500,905,110,'big',YE); txt(c,'100%',1420,905,110,'big',LI); return
    if on(t,'hp3'):
        n=int(10000*max(0,min(1,(v3-3.4)/1.4))); 
        a[:n]=DP.reshape(-1,3)[:n]; art(c,a.reshape(100,100,3),150,90,780,LI if n==10000 else CR); 
        for i in range(12): x,y=1130+(i%4)*200,210+(i//4)*170; k=pop(pr(t,'hp3',.25,.5+i*.08)); k>0 and [rr(c,x-80*k,y-60,160*k,120,16,fill(CR)),txt(c,['1','2','3','4','5','6','7','8','9','10','11','...'][i],x,y+24,70*k,'big',INK)]
        n==10000 and txt(c,'100%',1430,850,180,'big',LI); return
    if on(t,'hp2'): n=int(10000*max(0,min(1,(v2-1)/2.2))); a[b[:n]]=DP.reshape(-1,3)[b[:n]]
    art(c,a.reshape(100,100,3),150,90,780); 
    if on(t,'hp2'): txt(c,f'{100*len(np.unique(b[:n]))/1e4:.0f}%',1440,360,200,'big',YE); txt(c,'of a duck',1440,450,66,'cb',CR); v2>4.4 and clock5(c,1440,710,150,max(0,300-(v2-4.4)*40))
    else: side(c,[('HELPERS','10,000',LI),('DOTS TO FILL','10,000',YE)],1060,220,720)
def moon(c,x,y,r): circ(c,x,y,r*1.5,fill('FFF1C0',.12)); circ(c,x,y,r,fill('FFF1C0')); circ(c,x-r*.3,y-r*.2,r*.2,fill('E5D59A')); circ(c,x+r*.35,y+r*.3,r*.14,fill('E5D59A'))
def zz(c,x,y,t): [txt(c,'Z',x+i*46,y-i*52-((t*30)%20),50+i*16,'big','C9B2FF',a=.9-.2*i) for i in range(3)]
def s_night(c,t,st,m):
    u=t-st; bg(c,'night',1.05)
    if m=='intro': moon(c,1300,700-420*ease(u/2.5),130); slam(c,'BEDTIME',700,430,170,pr(t,st,.35,3.4),LI); return
    r=random.Random(1); [circ(c,r.uniform(0,1920),r.uniform(0,500),2.5,fill('FFFFFF',.7)) for i in range(60)]
    s0=7.5 if m=='alone' else 5.8; h=min(8,max(0,u-s0)/((EV['ni3']-st-s0+1.5) if m=='alone' else 4.5)*8); bad=snap('night0' if m=='alone' else 'night1',(16+h)*12-1); duckart(c,150,80,780,bad); moon(c,1810,130,62)
    H=(23+h)%24; txt(c,f'{int(H):02}:{int(H*60%60):02}',1390,220,130,'big',CR)
    if m=='alone':
        if on(t,'ni5'): v=t-EV['ni5']; plate(c,1090,290,690,530,INK,.94,24); txt(c,'40 people',1430,400,80,'cb',CR); txt(c,'x 96 turns',1430,500,80,'cb',CR,a=pr(t,'ni5',.3,2.5)); line(c,1180,545,1680,545,stroke(CR,6)); txt(c,'3,840 dots',1430,670,110,'big',CO,a=pr(t,'ni5',.3,5)); txt(c,'and 0 fixed',1430,780,72,'cb',YE,a=pr(t,'ni5',.3,7.6))
        else: side(c,[('DUCK CLUB','asleep' if h>0 else '200, for 16 hours',LI),('BORED STRANGERS','40',CO),('WRECKED',f'{100*bad.mean():.0f}%',YE)],1060,300,740); h>0 and zz(c,1370,400,t)
    else: side(c,[('DUCK CLUB','asleep',LI),('FRIENDS AWAKE','100',SK),('WRECKED','about 0%',YE)],1060,300,740); zz(c,1370,400,t); swarm(c,t,120,60,800,8,SK,5); swarm(c,t+9,120,60,800,3,CO,8)
def fc():
    n=40; y,x=np.mgrid[0:n,0:n]; o=np.zeros((n,n,3),np.uint8); o[:]=(90,210,220)
    def E(cx,cy,a,b): return ((x+.5-cx)/a)**2+((y+.5-cy)/b)**2<=1
    o[E(20,20,13,15)]=(236,190,150); o[E(20,10,14,8)&(y<13)]=(90,60,40); o[(abs(x-6)<2)&(abs(y-20)<5)]=(20,24,46); o[(abs(x-33)<2)&(abs(y-20)<5)]=(20,24,46); o[E(20,18,16,15)&~E(20,19,14.2,14.5)&(y<17)]=(20,24,46)
    for q in(15,25): o[E(q,19,2.4,2.6)]=(255,255,255); o[E(q+.4,19.5,1.2,1.5)]=(20,24,46)
    o[E(20,27,5,3)&(y>26)]=(180,50,60); return o
FC=fc()
def s_face(c,t,st):
    u=t-st; bg(c,'night'); k=ease((u-5.2)/5.5); m=_r2[:40,:40]<k*.9; art(c,np.where(m[...,None],RC[:40,:40],FC).astype(np.uint8),200,90,760); moon(c,1600,240-0*u,110*max(.01,min(1,(u-3.8)/.6))) if u>3.8 else 0
    dot(c,1430,690,3.6,t,mood='ok') if u<4 else None
    if u>=4: rr(c,1160,680,560,150,30,fill('5B6FB0')); rr(c,1160,600,60,260,20,fill('8A5A3A')); circ(c,1290,650,80,fill(YE)); line(c,1255,650,1285,650,stroke(INK,8)); line(c,1305,650,1335,650,stroke(INK,8)); rr(c,1330,650,390,150,30,fill('7F95E0')); zz(c,1390,560,t)
    txt(c,'An example face, not the real one',580,920,40,'cs','9FB2E8')
def s_friends(c,t,st):
    u=t-st; bg(c,'night'); X,Y,R=960,500,300; circ(c,X,Y,R,fill('3A86C8')); c.save(); c.clipPath(skia.Path().addCircle(X,Y,R)); [oval(c,X+a,Y+b,w,h,fill('5FAE6B')) for a,b,w,h in((-120,-120,150,90),(60,60,120,140),(-170,150,90,60),(200,-90,90,110))]; c.drawRect(skia.Rect.MakeLTRB(X-R,Y-R,X,Y+R),fill('060A18',.55)); c.restore()
    dot(c,470,470,3.0,t,mood='ok'); zz(c,520,330,t); dot(c,1450,470,3.0,t,face=-1); circ(c,1690,200,80,fill(YE)); moon(c,230,200,66); label(c,'MIDNIGHT',470,700,60,'2B3C7C',CR); label(c,'LUNCHTIME',1450,700,60,YE,INK)
    k=pr(t,st,.8,1.0); k>0 and c.drawPath(path([(560,420),(560+440*k,120-0*k,560+800*k,420)],False),stroke(LI,10))
def s_embassy(c,t,st):
    u=t-st; bg(c,'lab')
    if not on(t,'em2'):
        art(c,DP,220,190,520); art(c,frog(50),1180,190,520); k=pr(t,st,.4,3); rr(c,850,330,220,400,18,fill('8A5A3A',k)); rr(c,870,350,180,380,12,fill('C98A4E',k)); circ(c,1020,550,13,fill(YE,k)); label(c,'EMBASSY',960,270,60,LI,INK,pr(t,st,.3,6.8)); dot(c,960,790,2.2,t,mood='ok')
    elif not on(t,'em3'):
        y,x=np.mgrid[0:56,0:100]; o=np.zeros((56,100,3),np.uint8); o[:]=(28,34,60); o[(abs(x-50)<3+(y-20)*.12)&(y>18)]=(210,160,60); o[((x-34)/24)**2+((y-16)/13)**2<1]=(255,206,58); o[((x-66)/24)**2+((y-16)/13)**2<1]=(240,244,255); o[y>50]=(60,70,110); r=np.random.default_rng(3); z=r.random((56,100)); o[(z<.12)&(((x-50)/42)**2+((y-16)/14)**2<1)]=(255,240,190); k=t-EV['em2']; art(c,np.where((_r2[:56,:]<k/2.4)[...,None],o,246).astype(np.uint8),360,80,1200); label(c,'ONE TREE, TWO GAMES',960,860,70,LI,INK,pr(t,'em2',.3,3.6)); txt(c,'Our own drawing of the idea',960,945,38,'cs','9FB2E8')
    else:
        v=t-EV['em3']
        for i,(n,cc) in enumerate([('P',(52,132,200)),('V',(226,52,62)),('M',(60,170,90)),('S',(255,150,40))]): art(c,ptext(n,18,(255,255,255),cc,2,28,28),150+i*430,220,330)
        for i in range(4): k=ease((v-1.6)/.8); dot(c,320+i*430+(0 if i%2 else 0),760,2.4,t,face=1 if i%2 else -1,walk=t*2); 
        label(c,'ONE SHARED ROOM',960,140,72,LI,INK,pr(t,'em3',.3,3.0))
def s_heart(c,t,st):
    u=t-st; bg(c,'nightb',1.05); a=heart(24); r=np.random.default_rng(6).random((24,24)); m=r<.8*(1-ease((u-1)/4)); art(c,np.where(m[...,None],RC[:24,:24],a).astype(np.uint8),590,60,740); 
    for i in range(4): cur(c,650+i*170+40*math.sin(t*2+i),300+120*math.cos(t*1.7+i*2),1.4,SK)
    label(c,'NOT EVEN THEIR PICTURE',960,890,64,SK,INK,pr(t,st,.3,5.4))
def s_corner(c,t,st):
    u=t-st; bg(c,'lab'); a=np.full((60,100,3),252,np.uint8); a[:]=BO[60:120,40:140]; bl=(52,132,200); a[14:,48:]=bl; rg=a[14:,48:]
    if on(t,'co2'):
        v=t-EV['co2']; f=np.zeros((46,52,3),np.uint8); f[:]=(36,50,120); f[20:26]=255; f[:,22:29]=255; f[21:25]=(255,255,255); k=min(1,v/1.2); q=_r2[:46,:52]; m=q<k; rg[m]=f[m]
        if v>2.4: L_=ptext('LIVE',15,(255,255,255),(122,69,214),2,52,46); m=q<(v-2.4)/1.2; rg[m]=L_[m]
    if on(t,'co4'): rg[_r2[:46,:52]<(t-EV['co4']+.3)/.7]=bl
    hide=on(t,'co3') and not on(t,'co4'); img(c,a,0,0,1920,1152)
    if hide: rr(c,922,269,1000,900,0,fill(INK)); txt(c,'?',1420,740,340,'big',YE)
    elif on(t,'co4'): slam(c,'BLUE.',1420,560,190,pr(t,'co4',.3,.5),'FFFFFF')
def s_bots(c,t,st):
    u=t-st; bg(c,'lab')
    if not on(t,'bo2'):
        a=np.full((14,24,3),252,np.uint8); n=int(u*4); 
        for i in range(min(336,n)): a[i//24,i%24]=[(226,52,62),(52,132,200),(255,206,58)][(i%24)//8]
        art(c,a,140,130,1000); X,Y=140+(n%24+.5)*41.7,130+(n//24+.5)*41.7; line(c,X,Y,X+130,Y+330,stroke('8C94A8',26)); line(c,X+130,Y+330,X+60,960,stroke('5B6580',36)); circ(c,X+130,Y+330,28,fill(CO)); circ(c,X,Y,18,fill(YE))
        k=pop(pr(t,st,.35,7.6)); k>0 and [plate(c,1250,230,540,400,INK,1,20,LI)]+[txt(c,s,1290,320+i*70,48,'m',LI,'l') for i,s in enumerate(['wait 5 min','place dot','repeat'])]+[txt(c,'(example)',1290,575,40,'cs',CR,'l')]
    else: 
        for i,(h,l,o) in enumerate([('FRENCH SIDE',['accused of using scripts.','Kameto: not how we did it'],.2),('SPANISH SIDE',['used scripts too,','later in the fight'],4.6)]):
            k=pop(pr(t,'bo2',.3,o)); k>0 and [rr(c,500+i*920-420*k,240,840*k,420,28,fill(CR)),txt(c,h,500+i*920,350,72*k,'big',INK)]+[txt(c,s,500+i*920,460+j*80,58*k,'cb','5B6FB0') for j,s in enumerate(l)]
        txt(c,'As reported at the time. Paraphrased.',960,800,46,'cs','9FB2E8')
_c32=[mix(a,b,k) for a in('FF3B30','FF9F1C','FFD84A','3DB65A','3A86C8','7A45D6','EC64A0','20242E') for b,k in((('FFFFFF'),.55),('FFFFFF',.2),('000000',.05),('000000',.35))]
def s_menu(c,t,st):
    u=t-st; bg(c,'lab'); head_(c,'PICK A COLOUR',CR); g=ease((u-3.6)/1.8); w=on(t,'me2')
    for i in range(32):
        x=460+(i%8)*143; y=240+(i//8)*150; k=max(0,min(1,(u-2-(i*13%32)*.09)/.25)); k<1 and rr(c,x-58,y-58,116,116,16,fill(_c32[i],1-k)); k>=0 and rr(c,x-58,y-58,116,116,16,stroke('5B6FB0',4))
    if w: q=pop(pr(t,'me2',.35)); rr(c,960-240*q,470-240*q,480*q,480*q,30,fill('FFFFFF')); cur(c,1040,560,2.4)
def s_gg(c,t,st):
    u=t-st; bg(c,'night')
    if on(t,'gg2'): slam(c,'JULY 2023',960,330,170,pr(t,'gg2',.35,2.2),LI); k=pr(t,'gg2',.4,.6); txt(c,'about 15 months later',960,520,76,'cb',CR,a=k); k=pr(t,'gg2',.6,4.5); k>0 and rr(c,760,590,400,320,10,fill('FCFCFC',k))
    else: txt(c,'FRANCE CLAIMED THE WIN',960,150,72,'big',CR); k=pop(pr(t,st,.35,2.2)); k>0 and [plate(c,960-640*k,270,1280*k,440,CR,1,30,YE),txt(c,'"Good game France,',960,420,88*k,'cb',INK),txt(c,'you fought well"',960,520,88*k,'cb',INK),txt(c,'Rubius, translated from Spanish',960,630,46*k,'cs','5B6FB0')]
HT=[(66+dx,17-dy) for dy in range(9) for dx in range(-6 if dy>1 else -11,7 if dy>1 else 12)]
def hat(): 
    a=DP.copy()
    for x,y in HT: a[y,x-0]=(230,60,90) if 2<=17-y<=3 else (20,24,46)
    return a
HA=hat()
def s_bench(c,t,st): bg(c,'nightb',1.05); moon(c,1660,170,80); art(c,DP,330,150,540); art(c,frog(50),1050,150,540); label(c,'DUCK CLUB',600,790,60,LI,INK); label(c,'FROG CLUB, NIGHT SHIFT',1320,790,60,SK,INK)
def list3(c,t,st,h,L,T0):
    bg(c,'cream'); txt(c,h,960,150,78,'big',INK)
    for i,(s,o) in enumerate(zip(L,T0)): k=pop(min(1,max(0,(t-st-o)/.35))); y=230+i*(660/len(L)); hh=660/len(L)-30; (k>0) and [rr(c,960-720*k,y,1440*k,hh,26,fill([LI,SK,YE][i])),circ(c,350,y+hh/2,58*k,fill(INK)),txt(c,str(i+1),350,y+hh/2+27,76*k,'big',CR),txt(c,s,450,y+hh/2+26,fit(s,74,'cb',1180),'cb',INK,'l',min(1,k))]
def s_tips(c,t,st): list3(c,t,st,'HOW TO KEEP A DUCK ALIVE',['Keep it small','Fix it before it looks broken','Make friends in another time zone'],[2.0,3.2,5.5])
def s_crowd2(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'WRECK IT',170,250,72,'big',INK,'l'); txt(c,'BRING IT BACK',170,540,72,'big',INK,'l'); k=pr(t,st,.3,3.6); rr(c,170,300,14,110,4,fill(CO,k)); txt(c,'20 seconds',220,375,64,'cb',CO,'l',k); k=eout(pr(t,st,3,5.2)); rr(c,170,590,max(1,1580*k),110,16,fill('5FAE6B')); txt(c,'more than 4 hours',960,668,68,'cb','FFFFFF',a=min(1,max(0,k*2-.8)))
def s_hat(c,t,st): u=t-st; bg(c,'lab'); z=1+.25*ease((u-.5)/3); c.save(); c.translate(960,300); c.scale(z,z); c.translate(-960,-300); art(c,HA,540,60,840); c.restore(); 
def s_end(c,t,st):
    u=t-st; bg(c,'night'); slam(c,'WHAT WOULD YOU DRAW?',960,140,96,(u-.1)/.35,LI); who(c,'vee',260,850,1.0,t,(1,0)); who(c,'gus',1670,850,1.0,t,(-1,0)); art(c,HA,840,215,240); plate(c,500,500,920,430,INK,.95,24,SK)
    for i,l in enumerate(['Sources: Streams Charts, Xataka, Vida Extra, Dexerto,','Kotaku, Pittwire, arXiv 2408.13236 and others below','','The duck simulations are our own.','Pictures are redrawn. No stream footage is used.','Fan-made. Not affiliated with Reddit, Twitch','or anybody named here. Synthetic voices.']): txt(c,l,960,560+i*54,40,'cs',CR if i<2 else 'C3D0F5')
F={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
def frame(c,t,fi):
    i=max(0,bisect.bisect_right(SHT,t+1e-6)-1); st,s=SH[i]; F[s[0]](c,t,st,*s[1:]); caption(c,t)
    if t>TOT-.8: c.drawPaint(fill('000000',(t-TOT+.8)/.8))
