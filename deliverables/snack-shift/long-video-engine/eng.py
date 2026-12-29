"""Snack Shift story engine: scenes are timelines of tracks, any frame can be drawn alone."""
import skia,json,math,bisect,hashlib,os,random
import numpy as np, soundfile as sf
W,H,FPS=1920,1080,24
D=os.path.dirname(os.path.abspath(__file__));SP=D+'/out/spr/'
FL,CT,TOP=75,-965,-1983;SH=(-482,-925,-1399)
CH=json.load(open(SP+'chars.json'));PR=json.load(open(SP+'props.json'))
def _bot():
    f=SP+'bot.json'
    if os.path.exists(f):return json.load(open(f))
    o={}
    for n,(w,h) in PR.items():
        a=skia.Image.open(SP+'p_'+n+'.png').toarray()[...,3];r=np.where(a.max(1)>40)[0];o[n]=(r[-1]/a.shape[0]-.5)*h
    json.dump(o,open(f,'w'));return o
BOT=_bot()
COL=dict(chips='#ffd23f',cookie='#ffc27a',pop='#6cc0ff',pat='#ffee9a',dill='#b9e66a',icy='#ff9db4',egg='#fff1de',marge='#ff9a5c',mic='#7dffcf',dusty='#8fe3ff',nova='#9fd4ff',kid='#ffd9a0',toast='#f0c27c',donut='#ff9ccc',candy='#dba0ff',gummy='#8cf08c',corn='#ffb0a8',choco='#c9a4ff',juice='#ffb066',human='#ffffff')
#       open browY ang curve width o pupil
EM=dict(neutral=(1,0,0,.35,1,0,1),happy=(1,.12,.05,1,1.35,.12,1.05),joy=(1.08,.3,.1,1.2,1.6,.55,1.1),worry=(1.08,.12,.6,-.5,1,.0,.85),angry=(.85,-.12,-.65,-.5,1.1,0,.95),
 shock=(1.35,.42,.25,-.1,.75,.75,.7),sleepy=(.42,-.02,.1,.2,.8,0,1),sad=(.8,.08,.75,-.9,1,0,1.1),smug=(.62,.1,-.2,.75,1.2,0,1),effort=(.5,-.15,-.55,-.7,1.4,.15,.9),calm=(.55,.08,.1,.6,1,0,1),dead=(.3,.0,.0,-.1,.8,0,1),plead=(1.2,.2,.8,-.35,.7,0,1.35),closed=(.06,.05,.1,.5,1,0,1))
def io(x):return x*x*(3-2*x)
EZ=dict(io=io,lin=lambda x:x,out=lambda x:1-(1-x)**3,in_=lambda x:x**2.4,back=lambda x:1+2.7*(x-1)**3+1.7*(x-1)**2,cut=lambda x:1.,
 bounce=lambda x:(7.5625*x*x if x<1/2.75 else 7.5625*(x-1.5/2.75)**2+.75 if x<2/2.75 else 7.5625*(x-2.25/2.75)**2+.9375 if x<2.5/2.75 else 7.5625*(x-2.625/2.75)**2+.984375))
class Track:
    def __init__(s,v):s.v0=v;s.t=[];s.k=[]
    def to(s,t,v,d=0,e='io'):
        a=s.at(t);i=bisect.bisect_right(s.t,t);s.t.insert(i,t);s.k.insert(i,(a,v,d,e))
    def cut(s,t):
        'forget everything planned after t and hold the value'
        v=s.at(t);i=bisect.bisect_right(s.t,t);del s.t[i:],s.k[i:];s.to(t,v)
    def at(s,t):
        i=bisect.bisect_right(s.t,t)-1
        if i<0:return s.v0
        a,b,d,e=s.k[i]
        if d<=0 or t>=s.t[i]+d:return b
        x=EZ[e]((t-s.t[i])/d)
        return tuple(p+(q-p)*x for p,q in zip(a,b)) if isinstance(b,tuple) else a+(b-a)*x
class Step:
    def __init__(s,v):s.t=[-1e9];s.k=[v]
    def to(s,t,v):i=bisect.bisect_right(s.t,t);s.t.insert(i,t);s.k.insert(i,v)
    def at(s,t):return s.k[bisect.bisect_right(s.t,t)-1]
class Actor:
    def __init__(s,n,kind,x,y,scale=1,z=0,fr=False,vis=True,prop=False,name=None):
        s.n=n;s.kind=kind;s.prop=prop;s.z=Step(z);s.fr=Step(fr);s.x=Track(x);s.y=Track(y);s.rot=Track(0.);s.sx=Track(1.);s.sy=Track(1.);s.sc=Track(float(scale));s.vis=Step(vis);s.yaw=Track(0.);s.face=Track(EM['neutral']);s.lk=Track((0.,0.));s.al=Track(1.)
        s.hops=[];s.shk=[];s.talk=[];s.lock=False;s.clip=None;s.pin=Step(None);s.spin=Step(False);s.led=Step('#6cf')
        s.hh=(BOT[kind] if prop else 120 if kind=='mic' else CH[kind]['hh']*158);s.seed=sum(map(ord,n))
    def pos(s,t):
        p=s.pin.at(t)
        if p:o,dx,dy=p;x,y=o.pos(t);return x+dx,y-o.lift(t)+dy
        return s.x.at(t),s.y.at(t)
    def lift(s,t):
        for a,d,h in s.hops:
            if a<=t<a+d:p=(t-a)/d;return 4*h*p*(1-p)
        return 0
    def squash(s,t):
        for a,d,h in s.hops:
            if a<=t<a+d:p=(t-a)/d;return 1+.10*math.sin(p*math.pi)
            if a+d<=t<a+d+.13:return 1-.13*math.sin((t-a-d)/.13*math.pi)*min(1,h/60)
        return 1
    def amp(s,t):
        for a,d,ev in s.talk:
            if a<=t<a+d:
                i=int((t-a)*50);return float(ev[i]) if i<len(ev) else 0
        return 0
class Stage:
    """one scene"""
    def __init__(s,name,clock='12:00',temp=38,lean=2.2,gap=6,cut=False,mood=None):
        s.name=name;s.t=0.;s.A={};s.cam=Track((1000.,-300.,1.));s.shake=[];s.caps=[];s.aud=[];s.mus=[];s.part=[];s.cards=[]
        s.lean=Track(float(lean));s.gap=Track(float(gap));s.cut=Step(cut);s.lit=Track(1.);s.day=Track(0.);s.temp=Track(float(temp));s.clock=Step(clock);s.hud=Step(True);s.press=Step(None);s.pressv=Track(0.);s.fade=Track(0.);s.foot=Step(False);s.ring=Step(False);s.arrow=Step(False);s.dim=Track(0.);s.let=Track(0.)
        s.bright=Track(0.);s.batt=Step(None);s.film=Step(None);s.screen=Step('off');s.sun=Track(0.);s.sunx=Track(0.);s.flash=Track(0.);s.credit=[];s.eyes=Step(None);s.lickc=Step(False);s.last=None;s.lastcut=-9;s.auto=True;s.ci=0;s.dead=[]
        if mood:s.music(mood)
    # setup
    def add(s,n,x,y=FL,scale=1,**k):
        kind=k.pop('kind',n);a=Actor(n,kind,x,y,scale,prop=kind in PR and kind not in CH,**k);s.A[n]=a
        if s.t>0 and a.vis.at(0):a.vis=Step(False);a.vis.to(s.t,True)
        if not hasattr(s,n):setattr(s,n,a)
        return a
    def wait(s,d):s.t+=d;return s
    # movement. All return after the move unless wait=0
    def go(s,n,x,d=None,hop=34,wait=1,e='io',sfx=True,step=105):
        a=s.A[n];x0=a.x.at(s.t);L=abs(x-x0);d=d or max(.35,L/330);a.x.to(s.t,x,d,e)
        k=max(1,round(L/step));
        for i in range(k):
            a.hops.append((s.t+i*d/k,d/k,hop))
            if sfx:s.snd('step',s.t+(i+1)*d/k,.16)
        a.yaw.to(s.t,math.copysign(32,x-x0),.15);
        if wait:s.t+=d
        return s
    def slide(s,n,x,d=.6,e='io',wait=1,y=None):
        a=s.A[n];a.x.to(s.t,x,d,e)
        if y is not None:a.y.to(s.t,y,d,e)
        if wait:s.t+=d
        return s
    def jump(s,n,x,y,d=.6,h=180,wait=1,rot=None,sfx='boing'):
        a=s.A[n];a.x.to(s.t,x,d,'lin');a.y.to(s.t,y,d,'lin');a.hops.append((s.t,d,h))
        if rot is not None:a.rot.to(s.t,rot,d,'lin')
        if sfx:s.snd(sfx,s.t,.3)
        s.snd('land',s.t+d,.35)
        if wait:s.t+=d
        return s
    def hop(s,n,k=1,h=55,d=.32,wait=1,sfx='hop'):
        for i in range(k):
            s.A[n].hops.append((s.t+i*d,d,h));
            if sfx:s.snd(sfx,s.t+i*d,.22)
        if wait:s.t+=k*d
        return s
    def all(s,ns,k=1,h=60,d=.34):
        for i,n in enumerate(ns):
            for j in range(k):s.A[n].hops.append((s.t+i*.05+j*d,d,h))
        s.snd('hop',s.t,.25);return s
    def shk(s,n,d=.5,a=7):s.A[n].shk.append((s.t,d,a));return s
    def quake(s,d=.5,a=16):s.shake.append((s.t,d,a));return s
    def rot(s,n,v,d=.3,wait=0,e='io'):s.A[n].rot.to(s.t,float(v),d,e);s.t+=d*wait;return s
    def roll(s,n,x,d,wait=1,e='io',r=80):
        a=s.A[n];x0=a.x.at(s.t);a.x.to(s.t,x,d,e);a.rot.to(s.t,a.rot.at(s.t)+math.degrees((x-x0)/r),d,e);a.spin.to(s.t,True);a.yaw.to(s.t,0,.1);s.snd('roll',s.t,.3,dur=d)
        if wait:s.t+=d
        return s
    def upright(s,n,d=.25):
        a=s.A[n];r=a.rot.at(s.t);a.rot.to(s.t,round(r/360)*360.,d);return s
    def fc(s,*a,d=.14):
        for i in range(0,len(a),2):
            for n in a[i].split():s.A[n].face.to(s.t,EM[a[i+1]],d)
        return s
    def look(s,n,at,lock=None,d=.16):
        for m in n.split():
            a=s.A[m];x,y=a.pos(s.t)
            if isinstance(at,str):tx,ty=s.A[at].pos(s.t)
            elif at is None:tx,ty=x,y
            else:tx,ty=at
            dx,dy=tx-x,ty-y;r=math.hypot(dx,dy)+1e-6;q=min(1,r/160)
            a.lk.to(s.t,(dx/r*q,dy/r*q),d);a.yaw.to(s.t,0. if abs(dx)<30 else math.copysign(min(32,14+abs(dx)*.05),dx),.22)
            if lock is not None:a.lock=lock
        return s
    def snd(s,k,t=None,g=.5,**o):s.aud.append((t if t is not None else s.t,k,g,o));return s
    def sfx(s,k,g=.5,dt=0,**o):return s.snd(k,s.t+dt,g,**o)
    def music(s,k):s.mus.append((s.t,k));return s
    # camera
    def camto(s,x,y,z,d=0,e='io'):
        s.cam.to(s.t,(float(x),float(y),float(z)),d,e)
        if d==0:s.lastcut=s.t
        return s
    def fpt(s,a,t):
        x,y=a.pos(t);return s.lean_pt(x,y,t) if a.fr.at(t) else (x,y)
    def lean_pt(s,x,y,t):
        r=math.radians(s.lean.at(t));dx,dy=x-96,y-40;return 96+dx*math.cos(r)-dy*math.sin(r),40+dx*math.sin(r)+dy*math.cos(r)
    def frame(s,ns,m=1.,d=0,zmax=1.75,dy=0,dx=0,dt=0):
        X=[];Y=[]
        for n in ns.split():
            a=s.A[n];x,y=s.fpt(a,s.t+dt);sc=a.sc.at(s.t);w=(PR[a.kind][0] if a.prop else 250 if a.kind not in('dusty','nova') else 520)*.5*sc;X+=[x-w,x+w];Y+=[y-2*a.hh*sc,y]
        w,h=max(X)-min(X),max(Y)-min(Y);z=min(1650/(w+120),760/(h+130),zmax)*m
        return s.camto((max(X)+min(X))/2+dx,(max(Y)+min(Y))/2+45/z+dy,z,d)
    def cu(s,n,z=1.,d=0):
        a=s.A[n];x,y=s.fpt(a,s.t);h=max(150,2*a.hh*a.sc.at(s.t));zz=min(2.5,520/h)*z;return s.camto(x+a.lk.at(s.t)[0]*25,y-h*.5+50/zz,zz,d)
    def drift(s,k=1.06,d=4,dx=0,dy=0):
        x,y,z=s.cam.at(s.t);s.cam.to(s.t+.01,(x+dx,y+dy,z*k),d,'lin');return s
    def visible(s):return [n for n,a in s.A.items() if not a.prop and a.vis.at(s.t)]
    def say(s,n,text,f=None,cu=None,to=None,g=.3,far=False,wait=1,v=1.,sp=1.,cap=None,shot=None,off=False):
        """speak. shot: 'cu','keep',or a list of names. None = automatic editing"""
        dur,env,path=tts(n,text,sp);a=s.A.get(n)
        if a and not off:
            if f:s.fc(n,f)
            others=[m for m in s.visible() if m!=n]
            if not a.lock:
                q=to or (s.last if s.last in others else None)
                if q is None and others:
                    x=a.pos(s.t)[0];q=min(others,key=lambda m:abs(s.A[m].pos(s.t)[0]-x))
                if q:s.look(n,q)
            for m in others:
                if not s.A[m].lock and abs(s.A[m].pos(s.t)[0]-a.pos(s.t)[0])<1500:s.look(m,n)
            if shot is None and s.auto and s.t-s.lastcut>2.2:
                near=[m for m in s.visible() if abs(s.A[m].pos(s.t)[0]-a.pos(s.t)[0])<620 and abs(s.A[m].pos(s.t)[1]-a.pos(s.t)[1])<420]
                k=s.ci%3;s.ci+=1
                if k==1 and len(near)>1:s.frame(' '.join(near))
                elif k==2:s.cu(n,.78)
                else:s.cu(n)
                s.drift(1.05,5)
            elif shot=='cu':s.cu(n);s.drift(1.05,5)
            elif shot and shot!='keep':s.frame(shot);s.drift(1.05,5)
            a.talk.append((s.t,dur,env));s.last=n
        s.aud.append((s.t,'vo',v,dict(path=path,far=far,who=n)))
        s.caps.append((s.t,s.t+dur+min(g,.25),n,cap or text));
        if wait:s.t+=dur+g
        return s
    def pt(s,k,x,y,d=1,n=40,**o):s.part.append((s.t,k,x,y,d,n,o));return s
    def wear(s,h,n,dy,dx=0,**k):a=s.add(h,0,0,**k);a.pin.to(s.t if s.t>0 else -1,(s.A[n],dx,-dy));return a
    def card(s,num,title,d=3.0):s.cards.append((s.t,d,num,title));return s
# ---- speech
VO={ # voice, speed, pitch
 'chips':('am_puck',1.12,1.10),'cookie':('am_liam',1.08,1.16),'pop':('am_fenrir',1.24,1.26),'popflat':('am_fenrir',.88,1.0),'pat':('am_onyx',.92,.94),'dill':('bm_lewis',.98,.90),'icy':('af_heart',1.03,1.17),'egg':('af_sky',1.2,1.24),'marge':('bf_emma',1.04,1.05),
 'mic':('bm_george',.98,1.0),'dusty':('af_kore',.92,.86),'nova':('af_nicole',1.0,1.0),'toast':('am_michael',.85,.92),'donut':('af_bella',1.08,1.12),'candy':('af_nicole',1.1,1.2),'gummy':('am_echo',1.05,1.2),'corn':('af_nova',1.15,1.15),'choco':('am_michael',1.0,.96),'juice':('af_river',1.1,1.1),'human':('am_eric',.95,.95)}
VOX=D+'/out/vo/';os.makedirs(VOX,exist_ok=True);NEED={}
def tts(n,text,sp=1.):
    v,s,p=VO[n];key=hashlib.md5(f'{v}{s*sp:.3f}{p}{text}'.encode()).hexdigest()[:14];f=VOX+key+'.wav'
    if not os.path.exists(f):
        NEED[f]=(v,s*sp,p,text);d=.35+len(text)*.062/sp;return d,np.abs(np.sin(np.arange(int(d*50))*.7)),f
    if f not in _env:
        a,sr=sf.read(f);k=sr//50;e=np.array([np.sqrt((a[i:i+k]**2).mean()) for i in range(0,len(a),k)]);e=np.clip(e/(np.percentile(e,92)+1e-6),0,1);_env[f]=(len(a)/sr,e**.8)
    return (*_env[f],f)
_env={}
# ---- drawing
_im={}
def img(f):
    if f not in _im:_im[f]=skia.Image.open(SP+f+'.png').makeRasterImage().withDefaultMipmaps()
    return _im[f]
def spr(c,f,r,cf=None,a=1.):
    'draw a sprite; the night and morning tints are baked once because filters are slow'
    if cf is NIGHT or cf is WARM:
        k=(f,cf is NIGHT)
        if k not in _im:
            i=img(f);q=skia.Surface.MakeRaster(i.imageInfo());q.getCanvas().drawImage(i,0,0,BI,skia.Paint(ColorFilter=cf));_im[k]=q.makeImageSnapshot().withDefaultMipmaps()
        i=_im[k];cf=None
    else:i=img(f)
    b=_bb.get(f)
    if b is None:
        z=img(f).toarray()[...,3]>2;y=np.where(z.any(1))[0];x=np.where(z.any(0))[0];b=_bb[f]=(max(0,x[0]-1),max(0,y[0]-1),min(i.width(),x[-1]+2),min(i.height(),y[-1]+2))
    kx,ky=r.width()/i.width(),r.height()/i.height();q=skia.Rect.MakeLTRB(*map(float,b));r=skia.Rect.MakeLTRB(r.left()+b[0]*kx,r.top()+b[1]*ky,r.left()+b[2]*kx,r.top()+b[3]*ky)
    if cf is None and a>=1:c.drawImageRect(i,q,r,LIN)
    else:
        p=skia.Paint(AntiAlias=True,Alphaf=a)
        if cf:p.setColorFilter(cf)
        c.drawImageRect(i,q,r,LIN,p)
_bb={}
LIN=skia.SamplingOptions(skia.FilterMode.kLinear,skia.MipmapMode.kNearest);BI=skia.SamplingOptions(skia.FilterMode.kLinear)
def col(h,a=1.):h=h.lstrip('#');h=''.join(c*2 for c in h) if len(h)==3 else h;return skia.Color(int(h[:2],16),int(h[2:4],16),int(h[4:6],16),int(255*max(0,min(1,a))))
def P(c,a=1.,**k):return skia.Paint(Color=col(c,a),AntiAlias=True,**k)
LILY=skia.Typeface.MakeFromFile(D+'/lilita.ttf')
_f={}
def font(s):
    s=int(s)
    if s not in _f:_f[s]=skia.Font(LILY,s);_f[s].setSubpixel(True)
    return _f[s]
_tx={}
def text(c,s,x,y,size,color='#fff',al=.5,stroke=.2,a=1.):
    if a<1 or not stroke:return text0(c,s,x,y,size,color,al,stroke,a)
    k=(s,size,color,stroke)
    if k not in _tx:
        if len(_tx)>40:_tx.clear()
        w=font(size).measureText(s);q=skia.Surface(int(w+size*1.2),int(size*1.9));text0(q.getCanvas(),s,size*.6,size*1.25,size,color,0,stroke);_tx[k]=(q.makeImageSnapshot(),w)
    i,w=_tx[k];c.drawImage(i,x-w*al-size*.6,y-size*1.25,BI);return w
def text0(c,s,x,y,size,color='#fff',al=.5,stroke=.2,a=1.):
    f=font(size);w=f.measureText(s);b=skia.TextBlob.MakeFromString(s,f);x-=w*al
    if stroke:c.drawTextBlob(b,x,y+size*.05,P('#14121f',a,Style=skia.Paint.kStroke_Style,StrokeWidth=size*stroke,StrokeJoin=skia.Paint.kRound_Join))
    c.drawTextBlob(b,x,y,P(color,a));return w
NIGHT=skia.ColorFilters.Blend(skia.Color(212,218,252),skia.BlendMode.kModulate);WARM=skia.ColorFilters.Blend(skia.Color(255,243,225),skia.BlendMode.kModulate)
def rnd(i,k=0):x=math.sin(i*127.1+k*311.7)*43758.5453;return x-math.floor(x)
SHB=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,9)
def face(c,m,yaw,lk,e,amp,t,seed,led=None,kind=''):
    op,by,ang,cv,mw,o,pu=e;s=m['s']*160;yw=math.radians(yaw);z=m['z']*160;cy=-(m['y']*158-z*.14);sy,cyw=math.sin(yw),math.cos(yw)
    b=(t+seed*.37)%3.7
    if b<.13 and op>.1:op=min(op,.08+abs(b-.065)*4)
    if led and kind=='nova':
        X=z*sy;gl=skia.MaskFilter.MakeBlur(skia.kSolid_BlurStyle,8)
        for k in(-1,1):hh=max(5,58*op);c.drawRoundRect(skia.Rect.MakeXYWH(X+k*58*cyw-18+lk[0]*12,cy-22-hh/2+lk[1]*8,36,hh),18,18,P(led,1,MaskFilter=gl))
        oo=amp*32;cc=cv*14;w=36*cyw;p=skia.Path();p.moveTo(X-w,cy+38-cc*.4);p.quadTo(X,cy+38+cc,X+w,cy+38-cc*.4);p.quadTo(X,cy+38+cc+oo*1.7,X-w,cy+38-cc*.4);c.drawPath(p,P(led,1,Style=skia.Paint.kStrokeAndFill_Style,StrokeWidth=7,StrokeJoin=skia.Paint.kRound_Join,MaskFilter=gl));return
    if led:
        for k in(-1,1):
            x=k*m['gap']*s*cyw+z*sy;hh=max(3,16*op)
            c.drawRoundRect(skia.Rect.MakeXYWH(x-17+lk[0]*6,cy-hh/2,34,hh),7,7,P(led,1,MaskFilter=skia.MaskFilter.MakeBlur(skia.kSolid_BlurStyle,7)))
        return
    for k in(-1,1):
        x=k*m['gap']*s*cyw+z*sy;w=.13*s*(.82+.18*cyw);h=.15*s*max(.05,op)
        r=skia.Rect.MakeLTRB(x-w,cy-h,x+w,cy+h);c.save()
        c.drawOval(r.makeOffset(0,2.5),P('#000',.22));c.drawOval(r,P('#ffffff'))
        c.clipPath(skia.Path.Oval(r),True);pr=.082*s*pu;px,py=x+lk[0]*.052*s,cy+lk[1]*.055*s
        c.drawOval(skia.Rect.MakeLTRB(px-pr,py-pr*1.12,px+pr,py+pr*1.12),P('#17161f'));c.drawCircle(px+pr*.35,py-pr*.42,pr*.3,P('#fff'));c.drawCircle(px-pr*.35,py+pr*.45,pr*.14,P('#fff',.7))
        c.restore()
        bx,byy=x,cy-.15*s*min(1.25,max(.6,op))-.035*s-by*.13*s;L=.105*s;a=ang*.55*k
        c.drawLine(bx-L,byy-L*a*-1,bx+L,byy+L*a,P('#2a1d1a',.92,Style=skia.Paint.kStroke_Style,StrokeWidth=.045*s,StrokeCap=skia.Paint.kRound_Cap))
    mx=z*sy*1.04+lk[0]*2;my=cy+.27*s;w=.1*s*mw*(1-.2*amp);oo=max(o*(.6 if amp>0 else 1),amp*.85)*.17*s;cc=cv*.055*s
    if m.get('stache'):
        q=skia.Path();yy=my-.05*s;q.moveTo(mx,yy-5);q.cubicTo(mx+14,yy-19,mx+34,yy-6,mx+48,yy-16);q.cubicTo(mx+42,yy+12,mx+14,yy+12,mx,yy+2);q.cubicTo(mx-14,yy+12,mx-42,yy+12,mx-48,yy-16);q.cubicTo(mx-34,yy-6,mx-14,yy-19,mx,yy-5);my+=.06*s
    if oo<2.5:
        p=skia.Path();p.moveTo(mx-w,my-cc*.5);p.quadTo(mx,my+cc*1.5,mx+w,my-cc*.5);c.drawPath(p,P('#2a1218',1,Style=skia.Paint.kStroke_Style,StrokeWidth=.034*s,StrokeCap=skia.Paint.kRound_Cap))
    else:
        p=skia.Path();p.moveTo(mx-w,my-cc*.4);p.quadTo(mx,my+cc*.5,mx+w,my-cc*.4);p.cubicTo(mx+w*1.05,my+oo*1.1,mx+w*.4,my+oo*1.5+cc*.4,mx,my+oo*1.5+cc*.4);p.cubicTo(mx-w*.4,my+oo*1.5+cc*.4,mx-w*1.05,my+oo*1.1,mx-w,my-cc*.4)
        c.drawPath(p,P('#3a1018'));c.save();c.clipPath(p,True);c.drawCircle(mx,my+oo*1.75+cc*.3,w*.75,P('#ff6f7f'));c.restore();c.drawPath(p,P('#2a1218',1,Style=skia.Paint.kStroke_Style,StrokeWidth=.022*s))
    if m.get('stache'):c.drawPath(q,P('#4a3320'))
def draw_actor(c,a,t,cf,S):
    if not a.vis.at(t) or (a.kind in("hatw","hatb") and a.pin.at(t) and not a.pin.at(t)[0].vis.at(t)):return
    x,y=a.pos(t);sc=a.sc.at(t);lf=a.lift(t) if not a.pin.at(t) else 0;r=a.rot.at(t);sq=a.squash(t);amp=a.amp(t);al=a.al.at(t)
    for q,d,m in a.shk:
        if q<=t<q+d:x+=math.sin(t*95)*m;r+=math.sin(t*83)*m*.25
    sq*=1+.028*amp+(.008*math.sin(t*2.6+a.seed) if not a.prop else 0);sx,sy=a.sx.at(t)/math.sqrt(sq),a.sy.at(t)*sq;h=a.hh*sc
    if a.kind!='mic' and y in(FL,CT,TOP,*SH) and not a.pin.at(t):
        w=(PR[a.kind][0]*.42 if a.prop else 78 if a.kind not in('dusty','nova') else 240)*sc*max(.4,1-lf/500);c.drawOval(skia.Rect.MakeLTRB(x-w,y-9,x+w,y+13),P('#0a0c20',.42*max(.25,1-lf/400),MaskFilter=SHB))
    c.save()
    if a.clip is not None:c.clipRect(skia.Rect.MakeLTRB(-9999,-9999,9999,a.clip))
    kd=a.kind
    if a.n=='cake':
        for q,v in getattr(S,'cakes',[]):
            if t>=q:kd=v
        if getattr(S,'cakefix',1e9)<=t:kd='cakebite'
    if a.prop:
        w,hh=PR[a.kind];c.translate(x,y-lf-a.hh*sc);c.rotate(r);c.scale(sx*sc,sy*sc);spr(c,'p_'+kd,skia.Rect.MakeXYWH(-w/2,-hh/2,w,hh),cf,al)
        if a.kind=='phone':screen(c,S,t)
        if a.kind[:4]=='cake':cakelife(c,S,a,t,h)
        c.restore();return
    m=CH[a.kind];R=m['R']
    if a.spin.at(t):c.translate(x,y-lf-h);c.rotate(r);c.scale(sc*sx,sc*sy)
    else:
        lean=0
        c.translate(x,y-lf);c.rotate(r) if abs(r)<60 else (c.translate(0,-h),c.rotate(r),c.translate(0,h));c.scale(sc*sx,sc*sy);c.translate(0,-a.hh)
    yaw=a.yaw.at(t);k=int(round(yaw/15)*15);spr(c,f'c_{a.kind}_{k}',skia.Rect.MakeXYWH(-R/2,-R/2,R,R),cf)
    f=dict(m['f']);f['gap']*=1;face(c,f,yaw,a.lk.at(t),a.face.at(t),amp,t,a.seed,a.led.at(t) if a.kind=='dusty' else '#8fd0ff' if a.kind=='nova' else None,a.kind);c.restore()
CER=['#e8344e','#2378ff','#4fbf4a','#b04dff','#ffcf3f']
def particles(c,S,t,layer):
    for t0,k,x,y,d,n,o in S.part:
        u=t-t0
        if u<0 or (o.get('end') and u>o['end']) or o.get('front',0)!=layer:continue
        for i in range(n):
            b=d*i/n;q=u-b
            if q<0:continue
            r1,r2,r3=rnd(i,1),rnd(i,2),rnd(i,3)
            if k=='cereal':
                vx=(-60-o.get('w',300)*r1);vy=-120*r2;g=2300;fy=FL-6+r3*70;T=(-vy+math.sqrt(vy*vy+2*g*max(1,fy-y)))/g
                if q<T:px,py=x+vx*q*.55,y+vy*q+g*q*q/2
                else:
                    w=min(1,(q-T)/.35);px=x+vx*T*.55+(r2-.5)*70*w;py=fy-4*28*w*(1-w)
                cl=o.get('clear')
                if cl and u>cl+r1*o.get('cd',2):continue
                c.save();c.translate(px,py);c.rotate(r2*360+(q*500 if q<T else 0));c.scale(1,.55+.45*r3);c.drawCircle(0,0,13,P(CER[i%5],1,Style=skia.Paint.kStroke_Style,StrokeWidth=9));c.drawArc(skia.Rect.MakeLTRB(-13,-13,13,13),200,90,False,P('#fff',.4,Style=skia.Paint.kStroke_Style,StrokeWidth=3));c.restore()
            elif k=='spray':
                if q>.55:continue
                a=S.A[o['of']];px,py=a.pos(t0+b);an=o.get('ang',0)+(r1-.5)*.5;v=500+700*r2;c.drawCircle(px+o.get('dx',0)+math.cos(an)*v*q,py+o.get('dy',0)+math.sin(an)*v*q+500*q*q,(5+15*r3)*(1-q/.6)+6*q,P(['#ffffff','#cfeaff','#9fd4ff'][i%3],.85*(1-q/.55)))
            elif k=='fog':
                L=2.2
                if q>L:continue
                c.drawCircle(x+(40+160*r1)*q*o.get('dir',1),y+(r2-.5)*190+18*q,30+45*q,P('#eaf6ff',.16*math.sin(q/L*math.pi),MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,16)))
            elif k=='snow':
                if q>1.6:continue
                c.drawCircle(x+(120+300*r1)*q,y+(r2-.5)*200+60*q,3+4*r3,P('#fff',.95*(1-q/1.6)))
            elif k=='drip':
                per=o.get('per',1.);b=i*per+r1*.3;q=u-b
                if q<0 or b>d:continue
                a=S.A[o['of']];ax,ay=a.pos(t0+b);T=.32
                if q<T:c.drawOval(skia.Rect.MakeXYWH(ax-28+56*r2-5,ay-70+70*(q/T)**2-7,10,15),P(o.get('c','#ff5f7f')))
            elif k=='puddle':
                g=min(1,u/d);c.drawOval(skia.Rect.MakeLTRB(x-o['w']*g,y-7*g,x+o['w']*g,y+11*g),P(o['c'],.8));c.drawOval(skia.Rect.MakeLTRB(x-o['w']*g*.6,y-4*g,x-o['w']*g*.1,y),P('#fff',.5));break
            elif k=='smear':
                g=io(min(1,u/d));x1=x+(o['x1']-x)*g;c.drawRoundRect(skia.Rect.MakeLTRB(min(x,x1),y-5,max(x,x1),y+8),6,6,P('#ffe26a',.92));c.drawRoundRect(skia.Rect.MakeLTRB(min(x,x1)+10,y-3,max(x,x1)-10,y),2,2,P('#fff',.6));break
            elif k=='burst':
                if u>.7:continue
                an=i/n*6.283+r1*.4;v=(200+420*r2)*o.get('v',1);e=1-(1-u/.7)**2;c.drawCircle(x+math.cos(an)*v*e*.7,y+math.sin(an)*v*e*.5+260*u*u,(6+8*r3)*(1-u/.7),P((lambda C:C[i%len(C)])([o['c']] if isinstance(o.get('c'),str) else o.get('c',['#fff']))))
            elif k=='crumb':
                fy=o.get('fy',FL-2);T=math.sqrt(2*max(1,fy-y)/1800);z=min(q,T);c.drawCircle(x+(r1-.5)*60*(1+z),y+900*z*z,4+4*r2,P('#8a5a2e'))
            elif k=='dust':
                if q>1.1:continue
                c.drawCircle(x+(r1-.5)*220*(1+q),y-60*q*r2,16+38*q,P('#c9cde0',.25*(1-q/1.1)))
            elif k=='rain':
                q=(u-i*.013)%.42;
                if u>d or u<i*.013:continue
                w=o.get('w',150);xx=x+(r1-.5)*w*(.3+q*2)+o.get('dx',0)*q;c.drawLine(xx,y+q*o.get('h',700),xx+o.get('dx',0)*.03,y+q*o.get('h',700)+26,P('#bfe4ff',.75,Style=skia.Paint.kStroke_Style,StrokeWidth=3.5))
            elif k=='wind':
                q=(u+r1*.6)%.6
                if u>d:continue
                xx=x-q*2600;yy=y+(r2-.5)*420;c.drawLine(xx,yy,xx+90+80*r3,yy,P('#fff',.5*math.sin(q/.6*math.pi),Style=skia.Paint.kStroke_Style,StrokeWidth=4,StrokeCap=skia.Paint.kRound_Cap))
            elif k=='tear':
                q=(u-i*.12)%.7
                if u>d or u<i*.12:continue
                a=S.A[o['of']];ax,ay=a.pos(t);sd=1 if i%2 else -1;c.drawCircle(ax+sd*(24+90*q),ay-150-60*q+420*q*q,7*(1-q*.6),P('#8fd0ff',.95))
            elif k=='zzz':
                L=1.8;q=(u-i*.6)%(n*.6)
                if u<i*.6 or q>L:continue
                text(c,'z',x+20*math.sin(q*3)+30*q,y-70*q,30+26*q,'#bff',.5,.15,1-q/L)
def bg(c,S,t,v):
    d=S.day.at(t)
    for D_ in ((0,) if d<=0 else (1,) if d>=1 else (0,1)):
        p=skia.Paint(Alphaf=1 if D_==0 or d>=1 else d)
        for X in(-800,2000):
            for Y in(-2700,-1100):
                r=skia.Rect.MakeXYWH(X,Y,2800,1600)
                if r.intersects(v):c.drawImageRect(img(f'bg{D_}_{X}_{Y}'),r,BI,p)
def cakelife(c,S,a,t,h):
    c.save();c.translate(0,a.hh)   # origin at the foot of the stand
    if S.lickc.at(t):
        for i,(x,y) in enumerate(((-167,-392),(-55,-409),(55,-409),(167,-392))):
            f=1+.16*math.sin(t*13+i*2)+.08*math.sin(t*29+i);c.drawCircle(x,y-18,70,P('#ffb347',.22*f,MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,26)))
            for k,cl in((1.,'#ff9a2e'),(.6,'#ffe26a')):
                p=skia.Path();w=11*k;hh=40*k*f;sw=5*math.sin(t*7+i);p.moveTo(x-w,y-8);p.quadTo(x-w*1.2,y-hh*.55,x+sw,y-hh);p.quadTo(x+w*1.2,y-hh*.55,x+w,y-8);p.quadTo(x,y+4,x-w,y-8);c.drawPath(p,P(cl))
    m=S.eyes.at(t)
    if m:
        bl=(t+.7)%3.1<.13 or m=='shut';amp=a.amp(t)
        for sd in(-1,1):
            x,y=sd*43,-352-amp*8
            if bl:c.drawArc(skia.Rect.MakeXYWH(x-34,y-22,68,44),20,140,False,P('#7a3050',1,Style=skia.Paint.kStroke_Style,StrokeWidth=8,StrokeCap=skia.Paint.kRound_Cap))
            else:
                lx,ly=a.lk.at(t);c.drawOval(skia.Rect.MakeXYWH(x-38,y-46,76,92),P('#fff'));c.drawCircle(x+lx*16,y+ly*18+4,20,P('#2a1218'));c.drawCircle(x+lx*16-7,y+ly*18-4,7,P('#fff'))
    c.restore()
def screen(c,S,t):
    m=S.screen.at(t);r=skia.Rect.MakeXYWH(-186,-87,372,174)
    if m=='off':return
    c.save();c.clipRRect(skia.RRect.MakeRectXY(r,8,8),True);b=S.batt.at(t)
    if m=='alarm':
        k=.5+.5*math.sin(t*14);c.drawRect(r,P('#ff5a4a'));c.drawRect(r,P('#ffd23f',k*.6));text(c,'6:30',0,20,96,'#fff',.5,.1);text(c,'WAKE UP',0,66,36,'#fff',.5,.12)
    elif m=='lock':c.drawRect(r,P('#24306b'));text(c,S.clock.at(t),0,14,84,'#fff',.5,0);text(c,'swipe for camera',0,60,24,'#b9c6ff',.5,0)
    elif m=='code':
        c.drawRect(r,P('#24306b'));text(c,'WRONG CODE',0,-20,46,'#ff8a7a',.5,0)
        for i in range(4):c.drawCircle(-60+i*40,30,11,P('#fff'))
    elif m=='cam':
        c.drawRect(r,P('#33457e'));c.drawRect(r.makeInset(22,16),P('#fff',.8,Style=skia.Paint.kStroke_Style,StrokeWidth=3));c.drawCircle(150,0,20,P('#ff4a3a'));c.drawCircle(150,0,26,P('#fff',1,Style=skia.Paint.kStroke_Style,StrokeWidth=4))
    elif m=='low':c.drawRect(r,P('#05070d'));c.drawRoundRect(skia.Rect.MakeXYWH(-70,-32,130,64),10,10,P('#ff5a4a',1,Style=skia.Paint.kStroke_Style,StrokeWidth=8));c.drawRect(skia.Rect.MakeXYWH(62,-14,12,28),P('#ff5a4a'));c.drawRect(skia.Rect.MakeXYWH(-60,-22,14,44),P('#ff5a4a',.5+.5*math.sin(t*6)))
    elif m=='charge':c.drawRect(r,P('#05070d'));q=.2+.8*((t*.5)%1);c.drawRoundRect(skia.Rect.MakeXYWH(-70,-32,130,64),10,10,P('#6cffb0',1,Style=skia.Paint.kStroke_Style,StrokeWidth=8));c.drawRect(skia.Rect.MakeXYWH(62,-14,12,28),P('#6cffb0'));c.drawRect(skia.Rect.MakeXYWH(-60,-22,110*q,44),P('#6cffb0'))
    elif isinstance(m,tuple):
        fs,t0=m;u=max(0.,min(fs.t-.05,t-t0))
        if 'scr' not in _g:_g['scr']=skia.Surface(1920,1080)
        fs.nocap=True;draw(fs,u,_g['scr']);fs.nocap=False;c.drawRect(r,P('#000'));c.drawImageRect(_g['scr'].makeImageSnapshot(),skia.Rect.MakeXYWH(-186,-105,372,209),BI)
    c.restore()
def filmlook(c,S,t):
    m=S.film.at(t)
    if not m:return
    if m=='rec':
        c.save()
        for x,y in((70,150),(W-70,150),(70,H-190),(W-70,H-190)):
            sx,sy=(1 if x<900 else -1),(1 if y<500 else -1);p=skia.Path();p.moveTo(x+70*sx,y);p.lineTo(x,y);p.lineTo(x,y+70*sy);c.drawPath(p,P('#fff',.9,Style=skia.Paint.kStroke_Style,StrokeWidth=7))
        if t%1<.6:c.drawCircle(100,92,17,P('#ff3b30'))
        text(c,'REC',130,110,50,'#fff',0,.14);c.restore()
    else:
        c.drawRect(skia.Rect.MakeWH(W,H),P('#ff9a3c',.10));c.drawRect(skia.Rect.MakeWH(W,128),P('#000'));c.drawRect(skia.Rect.MakeXYWH(0,H-128,W,128),P('#000'))
        for i in range(7):
            a,b=rnd(int(t*12),i),rnd(int(t*12),i+20);c.drawCircle(a*W,128+b*(H-256),1.5+2.5*rnd(int(t*12),i+40),P('#fff',.35))
def micro(c,S,t,a):
    if getattr(S,'micoff',None) and S.micoff.at(t):return
    c.save();c.translate(2680,-1158);amp=a.amp(t) if a else 0;e=a.face.at(t) if a else EM['sleepy'];lk=a.lk.at(t) if a else (0,0);G='#7dffcf';op=max(.06,e[0]*.9)
    b=(t+1.3)%4.1;op=op if b>.13 else .08;gl=skia.MaskFilter.MakeBlur(skia.kSolid_BlurStyle,8)
    if a:
        for k in(-1,1):c.drawRoundRect(skia.Rect.MakeXYWH(k*52-17+lk[0]*10,-28-26*op+lk[1]*8,34,52*op),13,13,P(G,.95,MaskFilter=gl))
        w=44;oo=amp*34;cc=e[3]*13;p=skia.Path();p.moveTo(-w,34-cc*.4);p.quadTo(0,34+cc,w,34-cc*.4);p.quadTo(0,34+cc+oo*1.7,-w,34-cc*.4);c.drawPath(p,P(G,.95,Style=skia.Paint.kStrokeAndFill_Style,StrokeWidth=7,StrokeJoin=skia.Paint.kRound_Join,MaskFilter=gl))
    c.restore();ck=S.mclock.at(t) if hasattr(S,'mclock') else '12:00'
    if ck!='12:00' or (t%1)<.62:text(c,ck,2920,-1232,40,'#6cffb0',.5,0)
def doorimg(c,S,t,cf):
    g=S.gap.at(t);L=[0,2,4,6,8,10,13,16,20,25,30,36,42,50,58,66,74,82,90];i=min(range(len(L)),key=lambda j:abs(L[j]-g));spr(c,f'door_{L[i]}',skia.Rect.MakeXYWH(840,-2080,1000,2240),cf)
_g={}
def glow(n):
    if n not in _g:
        q=skia.Surface(350,700);c=q.getCanvas();c.scale(.25,.25);c.translate(-960,2340);sh=skia.GradientShader.MakeRadial((1040,-700),1200,[col('#e6f4ff',.62*n/10),col('#c4e2ff',.26*n/10),col('#c4e2ff',0)],[0,.45,1]);p=skia.Path();p.moveTo(1050,-1950);p.lineTo(2200,-2300);p.lineTo(2300,400);p.lineTo(1000,110);p.close();c.drawPath(p,skia.Paint(Shader=sh,AntiAlias=True,MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,24)));_g[n]=q.makeImageSnapshot()
    return _g[n]
def vig(k):
    if k not in _g:
        q=skia.Surface(480,270);q.getCanvas().drawRect(skia.Rect.MakeWH(480,270),skia.Paint(Dither=True,Shader=skia.GradientShader.MakeRadial((240,135),295,[col('#000',0),col('#050818',0),col('#050818',k)],[0,.6,1])));_g[k]=q.makeImageSnapshot()
    return _g[k]
def draw(S,t,surf):
    c=surf.getCanvas();c.clear(0xff10142c);x,y,z=S.cam.at(t);x+=math.sin(t*.7)*5/z;y+=math.sin(t*.9+1)*4/z
    for q,d,m in S.shake:
        if q<=t<q+d:k=(1-(t-q)/d)*m;x+=math.sin(t*91)*k;y+=math.sin(t*113)*k
    hw,hh=W/2/z,H/2/z;x=max(-790+hw,min(4790-hw,x)) if hw<2700 else 2000;y=max(-2690+hh,min(490-hh,y)) if hh<1590 else -1100
    c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);v=skia.Rect.MakeLTRB(x-hw,y-hh,x+hw,y+hh)
    bg(c,S,t,v);day=S.day.at(t);cf=WARM if day>.5 else NIGHT;micro(c,S,t,S.A.get('mic'));cut=S.cut.at(t);lit=S.lit.at(t);gap=S.gap.at(t);r=S.lean.at(t)
    acts=sorted((a for a in S.A.values() if a.kind!='mic'),key=lambda a:a.z.at(t))
    for a in acts:
        if not a.fr.at(t) and a.z.at(t)<-5:draw_actor(c,a,t,cf,S)
    # fridge
    if v.intersects(skia.Rect.MakeLTRB(-60,-2300,1800,200)):
        c.drawOval(skia.Rect.MakeLTRB(20,20,1040,95),P('#0a0c20',.5,MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,22)))
        if S.ring.at(t):c.drawOval(skia.Rect.MakeLTRB(880,52,968,82),P('#e8e2d0',.85,Style=skia.Paint.kStroke_Style,StrokeWidth=7));[c.drawCircle(1010+i*70+20*rnd(i),62+16*rnd(i,3),3+3*rnd(i,2),P('#e8e2d0',.7)) for i in range(12)]
        c.save();c.rotate(r,96,40);R=skia.Rect.MakeXYWH(-40,-2080,1120,2160);lv=int(110+145*lit);icf=None if lit>.97 else skia.ColorFilters.Blend(skia.Color(int(60+195*lit),int(72+183*lit),lv),skia.BlendMode.kModulate)
        if S.foot.at(t):spr(c,'p_foot',skia.Rect.MakeXYWH(896-64,-72,128,128),cf)
        spr(c,'fridge_cut' if cut else 'fridge_ext',R,icf if cut else cf)
        for i,a in enumerate(acts):
            if a.fr.at(t) and a.z.at(t)>=-5 and (cut or a.y.at(t)<-1700):draw_actor(c,a,t,icf if cut and a.y.at(t)>-1700 else cf,S)
        particles(c,S,t,2)
        doorimg(c,S,t,icf if cut and gap<40 else cf)
        if S.let.at(t)>0:
            l=S.let.at(t);spr(c,'p_lettuce',skia.Rect.MakeXYWH(850,-925-420*l,300,420*l),icf)
        c.restore()
        if gap>.5 and lit>.05 and day<.5:
            g=min(1,gap/8);c.drawImageRect(glow(max(1,round(g*lit*10))),skia.Rect.MakeXYWH(960,-2340,1400,2800),BI)
    particles(c,S,t,0)
    for a in acts:
        if not a.fr.at(t) and a.z.at(t)>=-5:draw_actor(c,a,t,cf,S)
    particles(c,S,t,1)
    if S.arrow.at(t):
        k=.5+.5*math.sin(t*6);X=300+k*40;c.save();c.rotate(r,96,40);p=skia.Path();p.moveTo(X,-1240);p.lineTo(X+330,-1240);p.lineTo(X+330,-1275);p.lineTo(X+430,-1215);p.lineTo(X+330,-1155);p.lineTo(X+330,-1190);p.lineTo(X,-1190);p.close();c.drawPath(p,P('#ff5a4a',.92));c.drawPath(p,P('#fff',1,Style=skia.Paint.kStroke_Style,StrokeWidth=7,StrokeJoin=skia.Paint.kRound_Join));c.restore()
    c.restore()
    dm=S.dim.at(t)
    if dm>0:c.drawRect(skia.Rect.MakeWH(W,H),P('#0a0c22',dm))
    c.drawImageRect(vig(.55 if day<.5 else .2),skia.Rect.MakeWH(W,H),BI)
    q=S.sun.at(t)
    if q>0:
        x,y,z=S.cam.at(t);X,Y=W/2+(S.sunx.at(t)-x)*z,H/2+(CT-330-y)*z;c.drawRect(skia.Rect.MakeWH(W,H),skia.Paint(Shader=skia.GradientShader.MakeRadial((X,Y),1150*z**.5,[skia.Color4f(1,.62,.22,.62*q),skia.Color4f(1,.45,.15,.0)]),BlendMode=skia.BlendMode.kSoftLight));c.drawRect(skia.Rect.MakeWH(W,H),skia.Paint(Shader=skia.GradientShader.MakeRadial((X,Y),900*z**.5,[skia.Color4f(1,.7,.3,.30*q),skia.Color4f(1,.5,.2,.0)]),BlendMode=skia.BlendMode.kPlus))
    filmlook(c,S,t)
    for a,d,x1,x2 in S.credit:
        if a<=t<a+d:
            k=min(1,(t-a)/.18);X=W*.70 if S.dim.at(t)<.5 and S.name!='poster' else W/2;q2=1080/2-20 if S.name!='poster' else 170;sz=min(120,1000*120/max(1,120*.56*len(x2)))
            text(c,x1,X,q2-70,min(52,1000/(.56*len(x1))),'#7ff0c8',.5,.14);c.save();c.translate(X,q2+50);c.scale(.8+.2*k,.8+.2*k);text(c,x2,0,0,sz,'#ffd23f',.5,.14);c.restore()
    q=S.flash.at(t)
    if q>0:c.drawRect(skia.Rect.MakeWH(W,H),P('#fff',q))
    hud(c,S,t)
    fd=S.fade.at(t)
    if fd>0:c.drawRect(skia.Rect.MakeWH(W,H),P('#0b0e24',fd))
def hud(c,S,t):
    sc=getattr(S,'score',None)
    if sc and S.hud.at(t) and not any(k[0]<=t<k[0]+k[1] for k in S.cards):
        p,f=sc.at(t);tb=max([-9]+[x for x in sc.t if x<=t]);k=1+.18*max(0,1-(t-tb)/.6);c.save();c.translate(330,73);c.scale(k,k);c.drawRoundRect(skia.Rect.MakeXYWH(-290,-39,290,78),39,39,P('#d8323f',.92));c.drawRoundRect(skia.Rect.MakeXYWH(10,-39,290,78),39,39,P('#2467d6',.92));text(c,'PANTRY',-262,15,40,'#fff',0,0);text(c,str(p),-36,17,50,'#ffd23f',.5,0);text(c,str(f),46,17,50,'#ffd23f',.5,0);text(c,'FRIDGE',82,15,40,'#fff',0,0);c.restore()
    card=next((k for k in S.cards if k[0]<=t<k[0]+k[1]),None)
    if S.hud.at(t) and not card and S.batt.at(t) is not None and S.film.at(t)!='film':
        b=S.batt.at(t);k='#6cffb0' if b>40 else '#ffd23f' if b>15 else '#ff5a4a';c.drawRoundRect(skia.Rect.MakeXYWH(W-440,34,400,78),39,39,P('#14182f',.82));text(c,S.clock.at(t),W-412,90,46,'#fff',0,0);c.drawRoundRect(skia.Rect.MakeXYWH(W-262,56,84,34),7,7,P('#fff',1,Style=skia.Paint.kStroke_Style,StrokeWidth=5));c.drawRect(skia.Rect.MakeXYWH(W-176,66,7,14),P('#fff'));c.drawRect(skia.Rect.MakeXYWH(W-257,61,max(4,74*b/100),24),P(k));text(c,f'{b}%',W-155,88,40,k,0,0)
    elif S.hud.at(t) and getattr(S,'hudclock',False) and not card:
        c.drawRoundRect(skia.Rect.MakeXYWH(W-230,34,190,78),39,39,P('#14182f',.82));text(c,S.clock.at(t),W-135,90,46,'#fff',.5,0)
    elif S.hud.at(t) and not card and S.film.at(t)!='film':
        T=S.temp.at(t);q=max(0,min(1,(T-36)/14));k='#6cd4ff' if T<42 else '#ffd23f' if T<46.5 else '#ff5a4a'
        c.drawRoundRect(skia.Rect.MakeXYWH(W-470,34,430,78),39,39,P('#14182f',.82));text(c,S.clock.at(t),W-445,90,46,'#fff',0,0);c.drawRoundRect(skia.Rect.MakeXYWH(W-275,62,130,22),11,11,P('#3a4168'));c.drawRoundRect(skia.Rect.MakeXYWH(W-275,62,max(22,130*q),22),11,11,P(k));text(c,f'{T:.0f}\u00b0F',W-130,88,40,k,0,0)
    if S.press.at(t) is not None:
        q=S.pressv.at(t);k='#6cffb0' if q<.4 else '#ffd23f' if q<.75 else '#ff5a4a';j=math.sin(t*70)*6*max(0,q-.6);c.save();c.translate(j,0);c.drawRoundRect(skia.Rect.MakeXYWH(40,34,470,78),39,39,P('#14182f',.82));text(c,'FIZZ',66,90,46,'#6cc0ff',0,0);c.drawRoundRect(skia.Rect.MakeXYWH(170,58,240,30),15,15,P('#3a4168'));c.drawRoundRect(skia.Rect.MakeXYWH(170,58,max(30,240*q),30),15,15,P(k));text(c,f'{q*100:.0f}%',424,87,36,k,0,0);c.restore()
    if card:
        t0,d,num,ti=card;u=t-t0;a=min(1,u/.3,(d-u)/.35);c.drawRect(skia.Rect.MakeWH(W,H),P('#0b0e24',.62*a));s=EZ['back'](min(1,u/.4)) if u<.4 else 1;c.save();c.translate(W/2,H/2);c.scale(s,s)
        if num:text(c,num,0,-95 if '\n' not in ti else -165,58,'#7dffcf',.5,.18,a)
        L=ti.split('\n')
        for i,l in enumerate(L):text(c,l,0,45+i*150-(len(L)-1)*40,150 if len(l)<19 else 118,'#ffd23f' if i==len(L)-1 else '#fff',.5,.16,a)
        c.restore()
    cap=None
    if getattr(S,'nocap',False):return
    for q in S.caps:
        if q[0]<=t<q[1]:cap=q
    if cap:
        t0,t1,n,tx=cap;ch=chunks(tx);tot=sum(len(x) for x in ch);u=(t-t0)/(t1-t0)*tot;k=0
        while k<len(ch)-1 and u>len(ch[k]):u-=len(ch[k]);k+=1
        L=wrap(ch[k])
        for i,l in enumerate(L):text(c,l,W/2,H-62-(len(L)-1-i)*70,62,COL[n],.5,.24)
def wrap(s,n=40):
    if len(s)<=n:return[s]
    w=s.split();b=min(range(1,len(w)),key=lambda i:abs(len(' '.join(w[:i]))-len(' '.join(w[i:]))));return[' '.join(w[:b]),' '.join(w[b:])]
def chunks(s,n=74):
    if len(s)<=n:return[s]
    import re
    p=re.findall(r'[^.!?,]+[.!?,]*\s*',s);o=['']
    for q in p:
        if len(o[-1])+len(q)>n and o[-1]:o.append('')
        o[-1]+=q
    o=[x.strip() for x in o];r=[]
    for x in o:
        if len(x)>n:w=x.split();m=len(w)//2;r+=[' '.join(w[:m]),' '.join(w[m:])]
        else:r.append(x)
    return r
