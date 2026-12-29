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
