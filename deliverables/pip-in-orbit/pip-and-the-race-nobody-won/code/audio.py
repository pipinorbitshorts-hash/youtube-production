import json,numpy as np,soundfile as sf,subprocess
from functools import lru_cache
from scipy.signal import resample_poly,fftconvolve
from scipy.ndimage import uniform_filter1d
from synth import *
TL=json.load(open('timeline.json'));I={i['id']:i for i in TL['items']};D=TL['dur'];N=int(D*SR)
at=lambda i,o=0:I[i]['t0']+o
mus=np.zeros((N+SR*8,2),np.float32);sfx=np.zeros_like(mus);vo=np.zeros_like(mus);wet=np.zeros_like(mus)
def put(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:len(b)-i];b[i:i+len(x),0]+=(x*g*np.sqrt((1-pan)/2)*1.41).astype(np.float32);b[i:i+len(x),1]+=(x*g*np.sqrt((1+pan)/2)*1.41).astype(np.float32)
def S(i,o,x,g=.5,pan=0,w=.25):put(sfx,x,at(i)+o,g,pan);put(wet,x,at(i)+o,g*w,-pan)
fade=lambda x,a=.02,b=.05:x*np.minimum(1,np.minimum(np.arange(len(x))/(a*SR+1),np.arange(len(x))[::-1]/(b*SR+1)))
# ---------- instruments
@lru_cache(None)
def pad(m,d):
    t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*(1+dt)*t+p)/k**1.6 for k in(1,2,3,4,5) for dt,p in((-.0022,0),(.0025,1.7)));return fade(x*.16,min(.6,d*.3),min(.7,d*.35))
@lru_cache(None)
def strg(m,d):
    t=T(d);f=hz(m)*(1+.003*np.sin(2*np.pi*5.3*t)*np.minimum(1,t/.4));ph=2*np.pi*np.cumsum(f)/SR;return fade(sum(np.sin(k*ph)/k**1.25 for k in range(1,9))*.16,.09,.16)
@lru_cache(None)
def choir(m,d):
    t=T(d);x=0
    for dt in(-.004,.0,.0045):
        ph=2*np.pi*np.cumsum(hz(m)*(1+dt)*(1+.004*np.sin(2*np.pi*(4.6+dt*90)*t)))/SR;x=x+sum(np.sin(k*ph)*a for k,a in((1,1),(2,.75),(3,.42),(4,.12),(5,.08)))
    return fade(x*.1,min(.35,d*.3),min(.6,d*.35))
@lru_cache(None)
def piano(m,d=1.6):
    t=T(d);f=hz(m);return fade(sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.8+k*1.1))/k**1.3 for k in range(1,7))*np.minimum(1,t/.004)*.5,.001,.2)
@lru_cache(None)
def mar(m):t=T(.5);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*9)+.3*np.sin(2*np.pi*f*3.98*t)*np.exp(-t*30))*np.minimum(1,t/.002)
@lru_cache(None)
def bs(m,d=.4):return bass(hz(m),d)
KICK,CLAP,HAT=kick(),clap(),hat();TOM=thud(.5,95)
MA,MI=[0,4,7],[0,3,7]
# main melody: a bouncy race tune in 4/4 (beats, semitones above the key centre, length)
THEME=[(0,7,1),(1,7,.5),(1.5,9,.5),(2,7,1),(3,4,1),(4,5,1),(5,5,.5),(5.5,7,.5),(6,5,1),(7,2,1),(8,4,1),(9,4,.5),(9.5,5,.5),(10,7,1),(11,12,1),(12,11,1),(13,9,1),(14,7,2),(16,9,1),(17,9,.5),(17.5,11,.5),(18,12,1),(19,9,1),(20,7,1),(21,4,1),(22,5,1),(23,7,1),(24,9,1),(25,7,1),(26,5,1),(27,2,1),(28,0,3)]
def cue(t0,t1,bpm,key,prog,lay,g=1,beats=4,mel=None):
    b=60/bpm;L=b*beats;n=int(np.ceil((t1-t0)/L-1e-3));buf=np.zeros((int((t1-t0+3)*SR),2),np.float32);R=np.random.RandomState(int(t0))
    P=lambda x,t,g=1,pan=0:put(buf,x,t,g,pan)
    for k in range(n):
        r,ch=prog[k%len(prog)];r+=key;t=k*L
        if 'pad' in lay:
            for j,c in enumerate(ch):P(pad(r+c,round(L*1.15,3)),t,.30,(j-1)*.4)
        if 'str' in lay:
            for j,c in enumerate(ch+[12]):P(strg(r+c,round(L*1.02,3)),t,.17,(j-1.5)*.35)
        if 'cho' in lay:
            for j,c in enumerate(ch):P(choir(r+12+c,round(L*1.1,3)),t,.24,(j-1)*.5)
        if 'low' in lay:P(pad(r-12,round(L*1.1,3)),t,.4)
        if 'arp' in lay:
            for s in range(beats*2):q=[0,1,2,3,2,1,2,1][s%8];P(pluck(hz(r+12+ch[q%3]+12*(q//3))),t+s*b/2,.17,.35*(-1)**s)
        if 'mar' in lay:
            for s,q in enumerate([0,None,1,2,None,1,3,None][:beats*2]):
                if q is not None:P(mar(r+12+ch[q%3]+12*(q//3)),t+s*b/2,.27,.3*(-1)**s)
        if 'pno' in lay:
            for s in range(beats):P(piano(r+12+(ch+[12])[(s*2+k)%4]),t+s*b,.26,.2*(-1)**s)
        if 'bass' in lay:
            for s in range(0,beats*2):
                if s in(0,3,6):P(bs(r-12),t+s*b/2,.27)
        if 'pul' in lay:
            for s in range(beats*2):P(bs(r-12,.22),t+s*b/2,.24 if s%2==0 else .16)
        if 'wal' in lay:
            P(bs(r-12),t,.3)
            for s in(1,2):
                for c in ch:P(pluck(hz(r+c),.3,.5),t+s*b,.11,.2)
        if 'dr' in lay:
            for s in range(beats*2):
                if s%4==0:P(KICK,t+s*b/2,.4)
                if s%4==2:P(CLAP,t+s*b/2,.13)
                P(HAT,t+s*b/2,.08 if s%2 else .04,.3)
        if 'tom' in lay:
            for s in(0,1.5,3):P(TOM,t+s*b,.3,R.uniform(-.4,.4))
        if 'tik' in lay:
            for s in range(beats*2):P(HAT,t+s*b/2,.05,.4*(-1)**s)
    if mel:
        ins,oc,mg=mel;t=0
        while t<t1-t0-1:
            for bt,m,d in THEME:
                if t+bt*b<t1-t0-.4:P(ins(key+12*oc+m,round(d*b*1.1,3)) if ins is not piano else piano(key+12*oc+m,2.0),t+bt*b,mg,.1)
            t+=(24 if beats==3 else 32)*b
    k=int((t1-t0)*SR);e=np.ones(len(buf),np.float32);a=int(.35*SR);e[:a]=np.linspace(0,1,a);z=int(.9*SR);e[max(0,k-z//2):max(0,k-z//2)+z]=np.linspace(1,0,z)[:len(e[max(0,k-z//2):max(0,k-z//2)+z])];e[max(0,k-z//2)+z:]=0
    i=int(t0*SR);m=min(len(buf),len(mus)-i);mus[i:i+m]+=buf[:m]*e[:m,None]*g
I_V=[(0,MA),(5-12,MA),(-3,MI),(7-12,MA)];WZ=[(0,MA),(5-12,MA),(0,MA),(7-12,MA),(5-12,MA),(-3,MI),(7-12,MA),(0,MA)];RACE=[(0,MA),(7-12,MA),(0,MA),(7-12,MA),(5-12,MA),(0,MA),(2,MI),(0,MA)];COZY=[(0,MA),(-3,MI),(5-12,MA),(7-12,MA)];DARK=[(0,MI),(0,MI),(-4,MA),(-2,MA)];TENSE=[(0,MI),(-4,MA),(-7,MI),(-5,MA)];SAD=[(0,MI),(-4,MA),(3-12,MA),(-2,MA)];SNEAK=[(0,MI),(0,MI),(-1,MA),(-5,MA)]
def C(a,b,*x,**k):cue(at(*a) if isinstance(a,tuple) else at(a),(at(*b) if isinstance(b,tuple) else (b if isinstance(b,float) else at(b))),*x,**k)

MM=lambda m,d:mar(m)
C('c1','c4',72,57,[(0,MI),(-4,MA)],['low','pno'],.75)
C(('c4',2.6),'c6',72,57,[(0,MI),(-4,MA)],['pad','pno'],.7)
C('c6','title',96,60,COZY,['mar','pad'],.75)
C('title',('k1',4.4),132,60,RACE,['bass','arp','str','dr'],1.05,mel=(strg,1,.24))
C('s1','s4',112,60,COZY,['mar','bass','tik'],.75)
C('s4','s8',118,60,RACE,['mar','bass','tik'],.85,mel=(MM,1,.2))
C('s9','s13',104,57,SNEAK,['mar','bass'],.65)
C('s15','s20',138,62,COZY,['mar','bass','tik'],.75)
C('s20','s22',84,65,COZY,['pno','pad'],.8)
C('s22','s26',100,57,SNEAK,['mar','bass','tik'],.65)
C('s26','s29',76,57,SNEAK,['mar'],.65)
C('s29','s31',120,55,TENSE,['pul','tik','low'],.85)
C(('s32',.0),'s33',152,60,RACE,['bass','dr','str','arp'],1.15,mel=(strg,1,.26))
C('s33','s35',88,60,COZY,['mar'],.6)
C(('s35',1.8),'k2',96,60,COZY,['mar','bass'],.65)
C('k2','b3',108,64,COZY,['arp','pad','bass'],.85)
C('b3','b7',92,64,COZY,['arp','pad'],.75)
C('b8','b14',144,57,SNEAK,['mar','bass','tik'],.75)
C('b14','b18',132,62,COZY,['mar','bass','tik'],.7)
C('b18','b21',84,60,COZY,['pno'],.6)
C('b21',('b23',1.4),118,60,COZY,['mar','bass','tik'],.7)
C('b24','b26',84,60,COZY,['mar'],.6)
C('b26',('b27',2.9),120,55,TENSE,['pul','tik'],.7)
C('b28','b31',116,62,COZY,['mar','bass','tik'],.75)
C('b31','b34',76,62,[(5-12,MA),(0,MA),(-3,MI),(7-12,MA)],['pno','pad'],.95)
C('b34','b35',132,60,RACE,['bass','arp','str','dr'],1.0,mel=(strg,1,.23))
C(('b35',1.9),'k3',84,57,SNEAK,['mar'],.65)
C('k3','m3',92,55,DARK,['low','str','tom'],.8)
C('m3','m8',112,57,SNEAK,['mar','bass','tik'],.7)
C('m9','m13',84,65,COZY,['pno','mar'],.7)
C('m13',('m16',1.2),126,60,COZY,['mar','bass','tik'],.75)
C('m18','m19',80,65,COZY,['pno'],.65)
C('m19','m21',96,60,COZY,['mar','pad','tik'],.7)
C('m21','m24',72,60,[(-3,MI),(5-12,MA)],['pad','pno'],.75)
C('m24','m25',138,60,RACE,['bass','arp','tik','str'],1.0,mel=(MM,1,.26))
C('m25',('m26',1.4),130,55,TENSE,['pul','tik','low'],.8)
C(('m26',1.5),'m28',152,60,RACE,['bass','dr','str','arp'],1.05)
C('m28','m29',80,65,[(5-12,MA),(0,MA),(-3,MI),(7-12,MA)],['pno','pad'],.9)
C('m29','m30',132,60,RACE,['bass','arp','str','dr'],1.0,mel=(strg,1,.23))
C(('m30',2.),'k4',84,57,SNEAK,['mar'],.65)
C('k4','r5',88,62,[(0,MA),(2,MA),(-3,MI),(5-12,MA)],['arp','pad','cho'],.8)
C('r5','r11',104,60,COZY,['mar','bass','tik'],.7)
C('r12','r14',96,57,SNEAK,['mar','bass'],.65)
C('r15','r16',118,60,COZY,['mar','bass','tik'],.75)
C('r20','r24',80,60,COZY,['pno','mar'],.65)
C('r26','r28',66,57,SNEAK,['mar','low'],.65)
C('r29','k5',72,62,[(5-12,MA),(0,MA),(-3,MI),(7-12,MA)],['pno','pad'],1.0)
C('k5','l6',56,53,DARK,['low','pad'],.85)
C('l6','l11',60,57,SAD,['low','pno'],.75)
C('l11','l16',60,57,SAD,['pad','pno','low'],.8)
C('l16','l19',66,57,SAD,['pno','pad'],.8)
C('l21','l24',66,62,[(-3,MI),(5-12,MA),(0,MA),(7-12,MA)],['pno','pad'],.95)
C(('l24',3.0),'l29',84,60,[(5-12,MA),(7-12,MA)],['pad','low'],.75)
C(('l29',.2),'l32',104,60,RACE,['str','pad','bass','arp'],1.05,mel=(strg,1,.24))
C('l32','l33',60,57,[(0,MA)],['pad'],.6)
C('l33','l36',116,60,RACE,['bass','arp','str'],.95)
C('l36','l38',60,57,SAD,['pno','pad'],.85)
C('l38','l40',80,60,[(5-12,MA),(7-12,MA)],['pad','pno','low'],.85)
C('l40','k6',116,60,RACE,['str','cho','bass','arp','dr'],1.15,mel=(strg,1,.27))
C('k6','f3',72,60,[(0,MA),(5-12,MA)],['pad','low','cho'],.85)
C('f3','f8',66,57,SAD,['pno','pad'],.75)
C('f8','f11',96,57,SNEAK,['mar','low','tik'],.75)
C('f14','f17',66,62,[(-3,MI),(5-12,MA),(0,MA),(7-12,MA)],['pno','pad'],1.0)
C('f17','f20',126,60,RACE,['bass','arp','str','tom'],1.05,mel=(strg,1,.24))
C('f21','f23',66,62,[(5-12,MA),(0,MA)],['pno'],.9)
C('f23','f24',96,60,[(5-12,MA),(7-12,MA)],['str','tom','low'],.9)
C(('f25',.6),'k7',88,60,RACE,['str','cho','bass','arp','pno'],1.25,mel=(strg,1,.28))
C('k7','e3',92,65,COZY,['pno','pad','mar'],.85)
C('e3','e8',76,65,WZ,['wal','pno'],.6,beats=3)
C('e9','e11',84,57,SNEAK,['mar'],.6)
C('e11','e14',72,62,[(-3,MI),(5-12,MA),(0,MA),(7-12,MA)],['pno','pad'],1.05)
C('e14','e18',92,57,SNEAK,['mar','bass','tik'],.7)
C(('e19',1.0),'e21',112,60,COZY,['mar','bass','tik'],.8)
C(('e24',1.2),'e26',126,60,RACE,['bass','dr','str','arp'],1.05,mel=(strg,1,.24))
C('e26',('e28',.8),100,60,COZY,['mar','bass','tik','pad'],.8)
C(('e28',2.9),'end',112,60,[(5-12,MA),(7-12,MA)],['str','tom','bass'],.9)
C(('end',.0),float(D),104,60,RACE,['str','cho','bass','arp','mar'],1.1,mel=(piano,1,.5))
def bp(seq,g=.2):
    x=np.zeros(int((sum(d for _,_,d in seq)+.3)*SR));t=0
    for a,b,d in seq:
        if a:q=sweep(a,b,d);q=fade(q+.25*np.sign(q)*.5+.2*np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(q))*2)/SR),.008,.03);i=int(t*SR);x[i:i+len(q)]+=q
        t+=d
    return x*g
HAPPY=[(700,900,.09),(0,0,.03),(900,1300,.12)];YAY=[(700,1000,.08),(0,0,.02),(900,1300,.08),(0,0,.02),(1200,1700,.16)];WOR=[(620,520,.16),(0,0,.05),(520,400,.2)];HUH=[(500,820,.22)];EEK=[(900,1500,.1),(1500,1000,.12),(1000,1600,.14)];AW=[(700,480,.35)]

# ---------- effects
def rum(d,lo=40,hi=260,a=.3,b=.5):return fade(filt(noise(d),lo,hi),a,b)
def wind(d,hi=1400,a=.8,b=.8):t=T(d);return fade(filt(noise(d),180,hi)*(1+.35*np.sin(2*np.pi*.31*t)+.2*np.sin(2*np.pi*.83*t)),a,b)
def jet(d,a=.2,b=.4):return fade(filt(noise(d),60,900)*1.0+.4*filt(noise(d),900,4000),a,b)
def poof(i,o,g=.5):S(i,o,filt(noise(.5),200,1500)*env(.5,.02,6),g)

B_=[('c6',2.6,YAY),('s2',3.0,HUH),('s5',.4,HUH),('s5',1.5,WOR),('s13',1.2,HUH),('s24',.4,HUH),('s24',1.3,YAY),('s28',1.,HAPPY),('s32',5.4,WOR),('s35',.5,EEK),('s35',2.6,AW),('b2',1,HUH),('b2',3.4,HAPPY),('b4',.6,HUH),('b4',1.9,HAPPY),('b6',.8,HAPPY),('b6',3.4,YAY),('b12',2.5,HUH),('b19',.4,HUH),('b19',2.2,HAPPY),('b21',2.4,HAPPY),('b22',.5,WOR),('b23',1.7,EEK),('b25',.4,WOR),('b25',2.2,AW),('b26',1.8,HUH),('b27',.4,HAPPY),('b27',3.4,EEK),('b32',1.2,HUH),('b34',1.0,YAY),('b36',1.5,HUH),('m2',3,HUH),('m7',2.4,HUH),('m10',2.2,WOR),('m12',2,AW),('m14',.8,WOR),('m14',2.8,EEK),('m16',1.5,EEK),('m16',3.4,AW),('m24',.5,HAPPY),('m24',3.,YAY),('m26',1.7,YAY),('m29',.8,YAY),('m31',1.3,HUH),('r2',1,HUH),('r2',3,HAPPY),('r4',.4,HAPPY),('r4',1.8,YAY),('r13',.5,HUH),('r13',1.7,AW),('r15',2,HAPPY),('r15',4.5,YAY),('r24',1.,HAPPY),('r27',2.5,HUH),('r29',.9,WOR),('r31',.4,HAPPY),('r31',2.6,YAY),('l2',2,WOR),('l5',1.5,WOR),('l12',1.6,HUH),('l19',.8,HAPPY),('l22',1.6,HAPPY),('l31',.8,YAY),('l37',1.6,HAPPY),('l40',1,YAY),('f2',3.4,HUH),('f6',1.4,HUH),('f16',2,HAPPY),('f23',4.6,YAY),('e10',.4,WOR),('e12',.6,HAPPY),('e12',3.3,YAY),('e17',1.4,HUH),('e25',1.2,YAY),('end',.6,YAY)]
for i,o,q in B_:S(i,o,bp(q),.75,.1,.3)
def honkS(d=1.8):
    t=T(d);f=(233-30*np.exp(-t*14))*(1+.012*np.sin(2*np.pi*6*t))*np.interp(t,[0,d*.8,d],[1,1,.86]);ph=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(k*ph)/k**.7 for k in range(1,16))+.8*sum(np.sin(k*ph*1.26)/k**.8 for k in range(1,12));x=filt(x,240,2600)+.7*filt(x,700,1500);x=np.tanh(x*.55);return fade(x*.62,.02,.12)
def HONK(i,o,d=1.8,g=.95):x=honkS(d);g*=.72;S(i,o,x,g,0,1.0);[S(i,o+k*.55,filt(x,200,1600),g*.28*.55**k,(-1)**k*.6,.8) for k in(1,2,3)]
def BIGBELL(i,o,g=.7):
    for k in range(4):S(i,o+k*.78,bell(587,2.6)+.5*bell(880,2.6),g*.72**k,.1,.7)
def crowd(i,o,d,g=.4):
    t=T(d);x=filt(noise(d),350,2600)*(1+.3*np.sin(2*np.pi*5.1*t)*np.sin(2*np.pi*1.7*t));S(i,o,fade(x,.25,.7),g*.45,0,.4)
    R=np.random.RandomState(int(at(i)*7))
    for k in range(int(d*7)):a=R.uniform(420,900);S(i,o+R.uniform(0,max(.1,d-.4)),fade(sweep(a,a*R.uniform(1.1,1.6),.28),.03,.12),g*.10,R.uniform(-.8,.8))
def laugh(i,o,n=7,g=.3):
    R=np.random.RandomState(int(at(i)))
    for k in range(n):
        a=R.uniform(420,820);p=R.uniform(-.7,.7);b=o+R.uniform(0,.9)
        for j in range(5):S(i,b+j*.15,fade(sweep(a*(1-.05*j),a*(.82-.05*j),.1),.01,.04),g*.35,p)
def cap_t(i,k):return I[i]['caps'][k][0]-at(i)
for q in('k1','k2','k3','k4','k5','k6','k7'):S(q,0,whoosh(.6),.6);S(q,.25,thud(.5,90),.9);S(q,.4,bell(659,1.4),.25)
for k in(0,.5,1.0):S('c4',.7+k,thud(.25,150),1.0,0,.8);S('c4',.72+k,click(),.4)
S('title',-.2,whoosh(1.2),.7,-.4);S('title',.4,bell(1046),.3);S('title',1.0,bell(1568),.25);S('title',.3,jet(4.6,.5,1),.18)
S('s1',0,jet(at('s2')-at('s1'),.3,.3),.08);S('s2',0,jet(3,.2,.5),.25);S('s2',2.9,thud(.4,90),.8);crowd('s4',0,3,.35);S('s5',.5,pop(.12,500),.6);crowd('s6',0,4,.45)
for k in range(3):S('s7',cap_t('s7',1)+k*.55,bell(880+110*k,.8),.4)
S('s8',cap_t('s8',1)+.3,bell(1318,1.4),.35);S('s8',cap_t('s8',1)+.3,thud(.4,90),.6)
for k in range(8):S('s9',.2+k*.45,click(),.35)
S('s10',1.8,whoosh(.5),.4)
for k in range(4):S('s11',.3+k*.55,bell(2093+200*k,.7),.18,.4)
S('s15',2.6,whoosh(.5),.35)
for q,p in(('s16',-.5),('s17',.5),('s18',-.5),('s19',.5),('b8',-.5),('b9',.5),('b10',-.5),('b11',.5)):S(q,0,squeak(.2,500 if p<0 else 640,820),.3,p);S(q,.02,thud(.12,190),.4,p)
for k in range(14):S('s20',.4+k*.3,click(.03),.2,.2)
S('s20',1,whoosh(.5),.35);S('s22',.4,whoosh(.5),.35)
for k in range(8):S('s22',.6+k*.17,filt(noise(.09),1800,7000)*env(.09,.01,4),.2)
S('s25',.6,bell(330,.8),.3);S('s27',.8,pop(.08,500),.35);S('s27',1.8,squeak(.1,600,700),.12);S('s27',2.5,squeak(.1,700,600),.12);S('s27',3.0,pop(.08,300),.35)
for k in range(5):S('s30',k*.49,jet(.42,.05,.1),.3,(-1)**k*.4);S('s30',k*.49,sweep(120+20*k,220+30*k,.42)*env(.42,.05,1.5),.25)
S('s31',.15,whoosh(.4),.7);S('s31',.15,bell(1046,1),.4);S('s32',0,jet(3.6,.1,1.6),.75);S('s32',.2,whoosh(1.6,4000),1.0,.5);S('s32',.6,whoosh(1.4,3000),.7,-.5);crowd('s32',0,5,.7);S('s32',5.6,wind(2,900),.12)
S('s33',.5,jet(1.8,.2,.4),.08);S('s34',cap_t('s34',1)-.4,click(),.6);S('s34',cap_t('s34',0)+1.2,click(),.6)
HONK('s35',.5,1.1,.9);laugh('s35',1.8,10,.5);S('s36',.1,jet(2,.3,.5),.1)
S('b1',0,jet(at('b2')-at('b1'),.3,.6),.09);S('b2',0,jet(5.4,.4,.8),.10)
for i,n in(('b2',9),('b6',8),('b1',4),('b36',4)):
    for k in range(n):S(i,.3+k*.55,pop(.14,300+70*((k*5)%7)),.22,(-1)**k*.5)
S('b4',1.7,squeak(.3,700,1100),.15);S('b5',.1,whoosh(1.8,3000),.5,.6)
for i in('b8','b12','b14','b15','b17'):S(i,0,jet(max(.5,at(TL['items'][[q['id'] for q in TL['items']].index(i)+1]['id'])-at(i)),.1,.2),.08)
for k in range(5):S('b17',.3+k*.8,boing(.35,170),.25,(-1)**k*.5)
S('b16',.5,whoosh(.4),.35,-.5);S('b16',cap_t('b16',0)+1.8,whoosh(.4),.35,.5);S('b16',cap_t('b16',1),sweep(300,600,1.2)*env(1.2,.1,2),.2)
S('b20',.1,whoosh(.7,1800),.5);S('b21',0,whoosh(2.2,1500),.4);S('b21',2.5,boing(.4,140),.35)
for k in range(3):S('b22',.35+k*.75,boing(.3,130),.35)
S('b23',0,whoosh(1.6,2600),.7);S('b23',1.6,boing(1.0,130),1.0);S('b23',1.7,whoosh(1.6,2500),.5,.5);S('b24',.5,squeak(.3,500,650),.18);S('b24',1.3,squeak(.3,600,760),.18)
S('b26',1.7,bell(1568,1.),.4);S('b27',.2,squeak(2.6,300,700),.22);S('b27',3.0,snap(.3),1.3);S('b27',3.0,pop(.2,240),1.2);S('b27',3.02,fizz(1.6,2500,10000),.3)
S('b34',0,jet(1.8,.2,.4),.12);BIGBELL('b34',1.75);S('b36',1.4,squeak(.12,700,500),.15)
S('k3',0,rum(at('m3')-at('k3'),35,150,1,1),.4);S('m1',0,fade(np.sin(2*np.pi*62*T(9))*(.6+.4*np.sin(2*np.pi*.8*T(9))),1,1),.16)
S('m2',0,jet(5,.4,.8),.10);S('m3',0,jet(5,.4,1),.12);S('m4',0,whoosh(3.2,3500),.9,.3);S('m4',.2,jet(3,.6,1),.35)
for k in range(1,4):S('m6',cap_t('m6',k),bell([0,1900,640,233][k],.7),.45);S('m6',cap_t('m6',k)+.02,snap(.12),.25)
S('m6',cap_t('m6',3)+.35,fade(np.sign(sweep(117,117,.5))*.35+.4*np.sin(2*np.pi*117*T(.5)),.03,.1),.3)
S('m7',0,jet(2.6,.2,.6),.15);S('m8',.1,bell(784,1.4),.4);S('m10',0,jet(1.6,.1,.3),.35);S('m10',1.6,sweep(300,120,.5)*env(.5,.02,2),.3);S('m11',0,jet(at('m12')-at('m11')+2.6,.8,1.4),.14,.4)
S('m13',.2,squeak(.3,300,420),.25);S('m14',.3,squeak(1.2,180,320),.4);S('m14',2.0,squeak(1.6,200,380),.4);S('m15',.6,squeak(.25,260,200),.25);S('m16',.3,whoosh(1.2,2200),.7);S('m16',1.5,boing(.6,220),.9);S('m16',2.3,bell(420,1.4),1.0,0,.6);S('m16',2.3,thud(.4,120),1.0)
S('m19',cap_t('m19',2)+.4,sweep(520,160,3)*env(3,.1,1.2),.25);S('m19',0,fade(np.sin(2*np.pi*98*T(5))*(.7+.3*np.sin(2*np.pi*7*T(5))),.4,1),.12)
for k in range(3):S('m20',.6+k*2.4,sweep(160,420,1.2)*env(1.2,.6,1),.14);S('m20',1.8+k*2.4,sweep(420,160,1.2)*env(1.2,.1,1),.14) if k<2 else None
S('m21',cap_t('m21',2)+.7,bell(1568,1.2),.35)
for k in range(9):S('m24',.1+k*.8,whoosh(.7,2400),.4,(-1)**k*.6)
for k in range(4):S('m25',cap_t('m25',k),thud(.25,170),.8);S('m25',cap_t('m25',k)+.1,filt(noise(.5),1500,6000)*(1+np.sin(2*np.pi*(18+5*k)*T(.5)))*env(.5,.02,2),.10+.06*k)
for k in range(18):S('m26',k*.08,bell(1200+60*(k%5),.1),.14)
S('m26',1.5,boing(1.2,150),1.2);S('m26',1.5,pop(.2,200),1.0);S('m26',1.6,whoosh(2,4000),.9,.5);S('m27',0,whoosh(1.4,3500),.6,-.4)
S('m28',cap_t('m28',0),whoosh(.5,1500),.4);S('m29',0,jet(1.2,.2,.4),.15);BIGBELL('m29',1.2);S('m31',1.2,pop(.1,380),.35);S('m31',2.9,pop(.1,520),.35)
for i in('r1','r2','r4','k4'):
    for k in range(6):S(i,.3+k*.7,bell(1760+220*((k*3)%5),1.4),.10,(-1)**k*.6,.6)
for k in range(5):S('r9',.2+k*.85,jet(.7,.2,.3),.16,(-1)**k*.6)
for k in range(7):S('r10',cap_t('r10',2)+k*.8,jet(.6,.2,.3),.12,(-1)**k*.6)
for k in range(9):S('r15',1.6+k*.27,squeak(.18,700+60*(k%3),1000),.16,.4)
S('r16',cap_t('r16',1),boing(.4,260),.35);S('r17',.6,bell(740,.8),.25);S('r18',.05,thud(.4,80),.5);S('r21',.4,thud(.1,240),.4);S('r21',1.3,thud(.1,240),.4)
S('r26',cap_t('r26',3)+.2,bell(233,1.6),.45);S('r27',.2,sweep(200,320,3.5)*env(3.5,1.8,.8),.18);S('r28',.05,pop(.12,520),.6);S('r29',.9,squeak(.15,900,600),.3);S('r29',2.4,pop(.08,440),.3);S('r31',2.2,filt(noise(.4),2000,8000)*env(.4,.05,2),.25)
for k in range(2):S('r31',3.0+k*.45,thud(.12,230),.35)
S('k5',0,rum(at('l24')-at('k5'),30,110,2,2),.42);S('l1',0,wind(at('l6')-at('l1'),700),.22);S('l4',.95,click(),.8);S('l17',1.6,sweep(600,200,1.4)*env(1.4,.05,2),.1);S('l16',.05,jet(1.1,.02,.2)*(np.sin(2*np.pi*9*T(1.1))>0),.4);S('l16',1.25,sweep(180,60,.9)*env(.9,.02,2),.5)
for i in('l7','l8','l9','l10','l13','l14','l15','l25','l26','l27'):S(i,-.08,filt(noise(.14),900,5000)*env(.14,.01,4),.22);S(i,I[i]['t1']-at(i)+.05,filt(noise(.12),900,5000)*env(.12,.01,4),.16)
S('l10',cap_t('l10',1)-.3,bell(311,1),.25);S('l20',.0,thud(.3,90),.35)
for k in range(3):S('l22',1.4+k*.7,thud(.1,260),.4)
HONK('l24',1.0,1.9,1.05);HONK('l29',.4,1.8,1.0);HONK('l29',3.0,1.8,1.0);HONK('l29',5.6,1.9,1.0)
for k in range(1,4):S('l30',cap_t('l30',k)-.4,whoosh(.8,2500),.5,(-1)**k*.5);S('l30',cap_t('l30',k)+.1,bell(784+130*k,1),.3)
S('l32',I['l32']['t1']-at('l32')-.45,bell(587,2.4),.35,0,.8);BIGBELL('l33',.65);S('l35',0,jet(3.5,.3,.8),.14);S('l37',1.7,thud(.12,220),.3)
S('l39',.6,whoosh(1.0,1800),.4);S('l40',.1,squeak(.7,140,230),.35);S('l40',.6,jet(9,.8,1.5),.32);S('l40',6.0,whoosh(3.2,3500),.8,.4)
S('f2',0,jet(4,.3,1.2),.14);S('f4',cap_t('f4',2),thud(.2,150),.4) if len(I['f4']['caps'])>3 else None
for k in range(6):S('f6',.1+k*.62,bell(988+90*k,.9),.18);S('f9',k*.95,bell(523*2**([0,2,4,5,7,9][k]/12),1.),.42)
for k in range(5):S('f10',cap_t('f10',k),bell(523*2**([0,2,4,5,7][k]/12),1.2),.4)
S('f11',.05,bell(880,2),.5);S('f11',.05,bell(1318,2),.3);S('f12',0,rum(2,30,100,.5,1),.4);S('f15',0,whoosh(1.4,3000),.5,-.5);S('f15',1,whoosh(1.4,3000),.4,.4)
for k in range(5):S('f19',.5+k*1.7,jet(1.5,.3,.3),.18,(-1)**k*.5);S('f19',.5+(k+1)*1.7,thud(.35,110),.9);S('f19',.52+(k+1)*1.7,bell(523*2**([0,2,4,5,7][k]/12),1.5),.5)
S('f20',cap_t('f20',0),sweep(300,150,1)*env(1,.05,2),.18);S('f21',1.2,squeak(.1,600,500),.12);S('f21',2.1,squeak(.1,500,600),.12)
for k in range(9):S('f23',1.2+k*.5,thud(.09,240),.22)
S('f23',5.6,thud(.4,100),1.1);S('f23',5.6,bell(880,2),.6);S('f24',0,snap(.25),1.2);S('f24',0,thud(.6,65),1.4);S('f25',.1,rum(4.6,30,170,.4,1.2),1.0);S('f25',.2,squeak(1.6,90,140),.3);S('f25',2,whoosh(3,3500),.8);crowd('f25',3,5,.45)
for k in range(12):S('f25',2.4+k*.42,bell(1568+140*((k*5)%8),1.1),.16,(-1)**k*.6)
for k in range(16):S(('e1','e2')[k%2],.3+(k//2)*.62,fade(sweep(2600+300*(k%3),3300,.09),.01,.03),.10,(-1)**(k//2)*.7)
for k in range(12):S('e2',.1+k*.27,thud(.08,230),.2,(-1)**k*.4)
S('e3',-.15,click(),.5);rec=fade(filt(noise(at('e8')-at('e3')),1500,6000),.3,.5);S('e3',0,rec,.05)
for k in range(30):S('e3',k*.57,click(.02),.12,.2)
S('e7',I['e7']['t1']-at('e7')+.25,sweep(700,160,.5)*env(.5,.02,2),.3);S('e8',1.2,boing(.5,120),.3);S('e10',1.58,thud(.2,190),1.1);S('e10',1.58,snap(.1),.5);S('e12',1.6,snap(.15),.6);S('e12',1.6,bell(1568,1),.4);S('e12',3.2,whoosh(1.5,2500),.5)
for k in range(9):S('e13',.2+k*.38,filt(noise(.1),700,3500)*env(.1,.01,4),.3,(-1)**k*.5)
S('e14',I['e14']['t1']-at('e14')+.1,thud(.1,260),.4)
for k in range(5):S('e15',.8+k*.24,thud(.1,200),.4)
S('e15',2.0,pop(.2,260),.9);S('e15',2.0,filt(noise(.3),900,5000)*env(.3,.01,4),.4);S('e17',0,rum(1.2,60,200,.3,.3),.2);S('e17',1.2,sweep(260,620,1.6)*env(1.6,.8,.6),.25);S('e17',2.8,pop(.12,640),.7);S('e18',I['e18']['t1']-at('e18')+.1,bell(392,1),.35);laugh('e19',1.2,14,.55)
crowd('e20',0,3.4,.6);S('e22',.1,bell(1046,1.),.3);S('e24',0,bell(1318,1),.25);crowd('e25',0,4.6,.75)
for k in range(10):S('e25',.2+k*.4,pop(.12,400+60*(k%4)),.35,(-1)**k*.6)
for k in range(20):S('e26',cap_t('e26',1)+k*.1,bell(1046+60*k,.5),.10,(-1)**k*.5)
for k in range(10):S('e26',cap_t('e26',2)+.15+k*.13,thud(.09,220+20*(k%3)),.35,(-1)**k*.5)
S('e8',.3,squeak(.5,240,180),.15);C('e8','e9',60,57,[(0,MI)],['low'],.4);HONK('e28',1.0,1.9,1.05)
for k in range(4):S('e28',3.1+k*.2,whoosh(.6,2500),.4,(-1)**k*.6)
S('end',0,jet(8,1,3),.12)
# ---------- voices
for i in TL['items']:
    if i['sp'] in'*#':continue
    a,_=sf.read(f"vo/{i['id']}.wav");a=resample_poly(a,2,1)
    if i['id'] in('l7','l8','l9','l10','l13','l14','l15','l25','l26','l27'):
        a=np.tanh(filt(filt(a,350,3300),350,3300)*3.2)*.42;put(sfx,filt(noise(.07),900,5000)*env(.07,.004,5),i['t0']-.09,.12);put(sfx,filt(noise(.09),900,5000)*env(.09,.004,5),i['t1']+.02,.12)
    if i['sp']=='B':a=filt(a,85)
    if i['sp']=='F':a=np.tanh(filt(filt(a,280,3600),280,3600)*2.2)*.5
    put(vo,a,i['t0'],1.0)
    if at('l1')<=i['t0']<at('l40'):put(wet,a,i['t0'],.1)
np.save('out/ir.npy',0)
t=T(2.2);ir=np.stack([noise(2.2)*np.exp(-t*3.2) for _ in(0,1)],1);ir=np.stack([filt(ir[:,j],200,5200) for j in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
for j in(0,1):sfx[:,j]+=(fftconvolve(wet[:,j],ir[:,j])[:len(sfx)]*.55).astype(np.float32);mus[:,j]=mus[:,j]*.9+(fftconvolve(mus[:,j],ir[:,j])[:len(mus)]*.16).astype(np.float32)
v=vo[:N];e=uniform_filter1d(np.abs(v).max(1),int(.22*SR));e=np.clip(e*22,0,1);e=uniform_filter1d(e,int(.18*SR))[:,None]
x=mus[:N]*.62*(1-.56*e)+sfx[:N]*.55*(1-.35*e)+v*1.15
z=int(1.6*SR);x[-z:]*=np.linspace(1,0,z)[:,None]
for n,b in(('vo',v),('mus',mus[:N]*.62*(1-.56*e)),('sfx',sfx[:N]*.55*(1-.35*e))):print(n,'rms while speaking',np.sqrt((b[e[:,0]>.8]**2).mean()).round(4),'elsewhere',np.sqrt((b[e[:,0]<.05]**2).mean()).round(4),'peak',np.abs(b).max().round(2))
sf.write('out/mix.wav',np.tanh(x*1.0),SR)
