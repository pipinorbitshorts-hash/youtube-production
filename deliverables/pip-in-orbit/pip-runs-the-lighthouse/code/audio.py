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
# main melody, in 3/4: a slow lighthouse waltz (beats, semitones above the key centre, length)
THEME=[(0,0,1),(1,4,1),(2,7,1),(3,9,2),(5,7,1),(6,4,2),(8,2,1),(9,0,3),(12,5,1),(13,9,1),(14,12,1),(15,14,2),(17,12,1),(18,9,2),(20,7,1),(21,7,3)]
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
I_V=[(0,MA),(5-12,MA),(-3,MI),(7-12,MA)];WZ=[(0,MA),(5-12,MA),(0,MA),(7-12,MA),(5-12,MA),(-3,MI),(7-12,MA),(0,MA)];COZY=[(0,MA),(-3,MI),(5-12,MA),(7-12,MA)];DARK=[(0,MI),(0,MI),(-4,MA),(-2,MA)];TENSE=[(0,MI),(-4,MA),(-7,MI),(-5,MA)];SAD=[(0,MI),(-4,MA),(3-12,MA),(-2,MA)];SNEAK=[(0,MI),(0,MI),(-1,MA),(-5,MA)]
def C(a,b,*x,**k):cue(at(*a) if isinstance(a,tuple) else at(a),(at(*b) if isinstance(b,tuple) else (b if isinstance(b,float) else at(b))),*x,**k)
C('c1','c4',66,57,DARK,['low','pno'],.8)
C('c4','c6',72,57,[(0,MI),(-4,MA)],['pad','pno'],.75)
C('title',('k1',4.4),120,62,WZ,['wal','str','arp'],1.0,beats=3,mel=(strg,1,.22))
C('h1','h7',108,62,WZ,['wal','mar'],.8,beats=3)
C('h7','h14',112,60,COZY,['mar','bass','tik'],.75)
C('h14','h15',84,60,[(0,MA),(5-12,MA)],['mar','pad'],.7)
C('h15','h16',60,57,[(0,MI)],['low'],.7)
C('h16','h21',118,60,COZY,['mar','bass','tik'],.8)
C('h21','h24',92,57,SNEAK,['mar','bass'],.65)
C('k2',('t2',5.),104,62,WZ,['wal','arp','str'],.85,beats=3)
C('t3','t5',112,60,COZY,['mar','bass','tik'],.7)
C('t6',('t9',4.2),168,62,WZ,['wal','mar','arp','tik'],1.0,beats=3,mel=(lambda m,d:mar(m),1,.28))
C(('t11',.2),'t13',52,62,WZ,['wal','mar'],.9,beats=3)
C('t13','t16',96,60,COZY,['mar','bass'],.75)
C('t16','t17',84,57,SNEAK,['mar'],.6)
C('t19','t20',90,62,WZ,['wal','pad'],.75,beats=3)
C('t20','g1',90,62,WZ,['wal','str','arp','pad'],1.05,beats=3,mel=(strg,1,.24))
C('g1','g7',116,60,COZY,['mar','bass','tik'],.75)
C('g7',('g10',3.),84,57,SNEAK,['mar','bass','pad'],.65)
C('k3','b1',76,57,DARK,['low','pno'],.75)
C('b3',('b4',2.9),104,60,COZY,['mar','bass'],.65)
C(('b6',2.2),'b7',104,60,COZY,['mar','bass'],.55)
C('b9','b11',132,60,COZY,['mar','bass','tik'],.7)
C('b14','b16',84,60,[(0,MA)],['mar'],.5)
C(('b16',2.6),'n3',66,62,[(5-12,MA),(0,MA)],['pad','pno'],.75)
C('n3','n6',72,62,[(0,MA),(-3,MI),(5-12,MA),(7-12,MA)],['pad','pno'],.85)
C('n6','n10',96,62,WZ,['wal','pno','pad'],.95,beats=3,mel=(piano,1,.34))
C('n10','k4',96,62,WZ,['wal','pno'],.8,beats=3)
C('k4','p3',92,57,SNEAK,['mar','bass'],.7)
C('p4','p7',138,57,TENSE,['mar','bass','tik'],.8)
C('p7',('p8',6.),84,60,COZY,['mar','pad','tik'],.7)
C('p9','p11',146,57,TENSE,['mar','bass','tik','tom'],.8)
C('p12','p16',118,55,TENSE,['pul','low','tik'],.8)
C('p17',('p21',3.),132,55,TENSE,['pul','low','str','dr'],.85)
C('k5','d3',60,57,SAD,['low','pno'],.8)
C(('d4',.6),'d10',66,57,SAD,['pad','low'],.7)
C('d10','d12',60,57,SAD,['pno','pad'],.9)
C('d12','d14',72,57,[(0,MI),(-4,MA)],['low','tik'],.65)
C('d17','d20',96,57,SNEAK,['mar','bass','tik','low'],.75)
C('d20','d21',72,53,[(0,MI),(1,MA)],['low','pad'],.8)
C('k6','e3',72,57,[(0,MI),(-4,MA)],['low','str'],.8)
C(('e3',3.4),'e6',84,60,[(0,MA),(5-12,MA)],['mar','bass','pad'],.8)
C('e6','e9',84,57,SNEAK,['mar'],.6)
C('e11','e13',120,62,WZ,['wal','arp','str','tik'],1.0,beats=3,mel=(strg,1,.22))
C('e13',('e16',3.6),112,62,COZY,['bass','tik','pul'],.7)
C(('e19',.9),('e19',5.),72,62,[(5-12,MA),(7-12,MA)],['pad','low'],.95)
C(('e19',5.),'e21',96,62,WZ,['str','cho','bass','arp','tom'],1.15,beats=3,mel=(strg,1,.25))
C('e22','e25',140,55,TENSE,['pul','dr','low','str'],.85)
C('e25','e28',72,60,[(-3,MI),(5-12,MA),(0,MA),(7-12,MA)],['pad','pno'],.85)
C('e28','e30',128,62,[(5-12,MA),(7-12,MA)],['str','arp','tom','bass'],.95)
C('e30','e32',112,62,WZ,['str','cho','bass','arp','dr'],1.15,beats=3,mel=(strg,1,.27))
C('e32','e33',96,62,WZ,['wal','str'],.8,beats=3)
C(('e33',.0),'k7',96,62,WZ,['wal','str','arp','cho'],1.0,beats=3,mel=(strg,1,.24))
C('k7','m3',108,60,COZY,['mar','bass','tik'],.8)
C('m3','m7',100,57,SNEAK,['mar','bass'],.65)
C('m9','m10',66,57,SAD,['pad'],.6)
C('m10','m13',60,62,[(-3,MI),(5-12,MA),(0,MA),(7-12,MA)],['pno','pad'],1.0)
C('m13','m18',100,62,WZ,['wal','mar','pad'],.85,beats=3)
C('m18','m21',88,62,WZ,['str','cho','bass','arp','pno'],1.1,beats=3,mel=(strg,1,.26))
C('m21','m22',108,60,COZY,['mar','bass','tik'],.75)
C(('m22',2.),'m24',150,60,COZY,['mar','bass','tik','dr'],.8)
C('m24','m26',96,60,COZY,['mar','bass'],.65)
C(('end',.0),float(D),88,62,WZ,['str','cho','pno','bass','arp'],1.1,beats=3,mel=(piano,1,.5))
def bp(seq,g=.2):
    x=np.zeros(int((sum(d for _,_,d in seq)+.3)*SR));t=0
    for a,b,d in seq:
        if a:q=sweep(a,b,d);q=fade(q+.25*np.sign(q)*.5+.2*np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(q))*2)/SR),.008,.03);i=int(t*SR);x[i:i+len(q)]+=q
        t+=d
    return x*g
HAPPY=[(700,900,.09),(0,0,.03),(900,1300,.12)];YAY=[(700,1000,.08),(0,0,.02),(900,1300,.08),(0,0,.02),(1200,1700,.16)];WOR=[(620,520,.16),(0,0,.05),(520,400,.2)];HUH=[(500,820,.22)];EEK=[(900,1500,.1),(1500,1000,.12),(1000,1600,.14)];AW=[(700,480,.35)]
G_=GRUMP=[(500,430,.2)]
for i,o,q in(('c4',1.2,HUH),('c5',.2,HAPPY),('c5',2.3,AW),('h9',.4,HUH),('h9',1.4,WOR),('h11',.5,HAPPY),('h12',1,EEK),('h18',.8,HUH),('h20',3.4,AW),('h23',.8,HUH),('h23',2.7,EEK),('t2',.4,WOR),('t2',2.4,YAY),('t6',1,YAY),('t9',.5,YAY),('t9',4.5,EEK),('t11',0,AW),('t15',.4,HUH),('t15',3,HAPPY),('t18',.6,HUH),('t18',4,HAPPY),('t22',4.4,YAY),('g2',1,HUH),('g2',2.8,HUH),('g6',1,HAPPY),('g6',3.6,AW),('g10',1,HUH),('g10',4.3,AW),('b2',3,HUH),('b4',3.1,EEK),('b6',1,HUH),('b8',2.6,WOR),('b10',1.2,GRUMP),('b11',1.0,HUH),('b13',3.6,HAPPY),('b16',2.7,HUH),('n6',.4,YAY),('n6',3.4,HAPPY),('n9',1,HAPPY),('n9',3.2,YAY),('p5',3,EEK),('p9',4.9,EEK),('p9',6.4,AW),('p18',1.4,EEK),('d3',1,HAPPY),('d3',3.5,AW),('d7',1.4,AW),('d9',.8,HUH),('d9',4.0,AW),('d11',2.8,HAPPY),('d14',.8,HUH),('d20',1,HUH),('d20',7.6,WOR),('d21',.9,HAPPY),('d22',3.7,HUH),('d22',6.4,EEK),('e7',1.7,HAPPY),('e7',2.6,YAY),('e11',2,YAY),('e14',1.9,YAY),('e19',1.4,HUH),('e19',4,YAY),('e28',.6,YAY),('e33',.4,YAY),('e33',3.6,YAY),('m8',.4,EEK),('m12',4,HAPPY),('m17',1.4,YAY),('m22',.4,HUH),('m22',2.1,EEK),('m26',1.3,EEK)):S(i,o,bp(q),.8)
# ---------- effects
def rum(d,lo=40,hi=260,a=.3,b=.5):return fade(filt(noise(d),lo,hi),a,b)
def wind(d,hi=1400,a=.8,b=.8):t=T(d);return fade(filt(noise(d),180,hi)*(1+.35*np.sin(2*np.pi*.31*t)+.2*np.sin(2*np.pi*.83*t)),a,b)
def jet(d,a=.2,b=.4):return fade(filt(noise(d),60,900)*1.0+.4*filt(noise(d),900,4000),a,b)
def humm(d,f=58,g=1):
    t=T(d);e=(.5+.5*np.sin(2.09*(t)))**1.4;x=np.sin(2*np.pi*f*t)+.7*np.sin(2*np.pi*f*2*t+.3)+.45*np.sin(2*np.pi*f*3*t)+.22*np.sin(2*np.pi*f*4*t+1)
    return fade(x*(.25+.75*e)*.3*g,.4,.5)
# the hum breathes in step with the picture, which uses sin(2.09 t) on the film clock
def HUM(i,o,d,g=.5,f=58):
    t0=at(i)+o;t=T(d);e=(.5+.5*np.sin(2.09*(t+t0)))**1.4;x=sum(a*np.sin(2*np.pi*f*k*t+p) for k,a,p in((1,1,0),(2,.8,.3),(3,.5,0),(4,.3,1),(6,.12,0)));x=fade(x*(.2+.8*e)*.3,.4,.5);put(sfx,x,t0,g);put(wet,x,t0,g*.3)
def growl(i,o,d,g=.6):
    t=T(d);f=52+14*np.sin(2*np.pi*1.1*t)+6*np.sin(2*np.pi*3.7*t);ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(k*ph)/k for k in range(1,8))*(.6+.4*np.sin(2*np.pi*17*t))+.8*filt(noise(d),50,300);S(i,o,fade(x*.35,.2,.4),g,0,.5)
def DING(i,o,n=3,gap=.26,g=.6,f=1046):
    for k in range(n):S(i,o+k*gap,bell(f,1.4),g*(.9**k),-.25,.5)
def match(i,o,d,g=.5):
    S(i,o,filt(noise(.35),2500,11000)*env(.35,.01,5),g);S(i,o+.12,whoosh(.35,2500),g*.8);S(i,o+.3,fizz(d-.3,300,2600,.3),g*.09)
def poof(i,o,g=.5):S(i,o,filt(noise(.5),200,1500)*env(.5,.02,6),g)
def turning(i,o,d,sp=1.,g=.12):
    k=0.
    while k<d:S(i,o+k,click(),g,.2);S(i,o+k+.09/sp,squeak(.12,260,330),g*.35,.2);k+=.36/sp
for q in('k1','k2','k3','k4','k5','k6','k7'):S(q,0,whoosh(.6),.6);S(q,.25,thud(.5,90),.9);S(q,.4,bell(659,1.4),.25)
S('c2',.55,fizz(.5,2000,9000),.12);S('c2',.55,sweep(420,120,.5)*env(.5,.01,3),.3);match('c4',-.1,I['c5']['t0']-at('c4')+2.0,.5);poof('c5',2.1,.7);S('title',-.2,whoosh(1.2),.7,-.4);S('title',.5,bell(1046),.3);S('title',.9,bell(1568),.25)
S('h2',0,jet(I['h2']['t1']-at('h2'),.3,.4),.09);S('h3',0,jet(4.4,.3,.5),.3);S('h3',4.2,thud(.5,85),1.0);S('h5',(at('h6')-at('h5'))*.5,bell(1760,1.5),.3);S('h6',1.2,whoosh(1.2,1500),.4,.5);S('h7',1.4,squeak(.3,400,600),.25);S('h7',1.6,pop(.1,400),.5);S('h12',.1,bell(1318,1.),.3)
for k in(0,):S('h14',I['h14']['caps'][1][0]-at('h14'),pop(.1,480),.5);S('h15',.1,pop(.1,540),.5);S('h15',I['h15']['t1']-at('h15')+.05,thud(.5,70),.7);S('h16',.1,pop(.1,600),.5)
for k in range(5):S('h18',k*.18,thud(.1,200),.3)
S('h18',1.6,thud(.3,130),.6);S('h19',0,jet(at('h21')-at('h19')-1,.4,2.5),.32);S('h20',.2,whoosh(2.0,2500),.5,.4)
S('h22',I['h22']['t1']-at('h22')+.05,bell(330,1.4),.4);S('h23',.2,squeak(.2,500,650),.2)
HUM('h24',0,at('k2')-at('h24')+.4,.55)
S('t1',3.2,click(),.8);S('t1',3.25,sweep(90,330,.8)*env(.8,.2,1.5),.3);S('t1',3.3,bell(1318,2),.3);S('t2',.2,squeak(.6,180,240),.3);S('t2',1.0,squeak(.5,190,260),.3);turning('t2',1.7,3.2,1.2);S('t3',.1,whoosh(1.5,900),.25);S('t3',6,rum(4,80,300),.25)
turning('t6',0,2,1.);turning('t6',2,2,2.);turning('t6',4,3,3.4);S('t6',3.6,whoosh(3.2,2600),.5)
for k in range(6):S('t7',.2+k*.7,whoosh(.6,1800),.35,(-1)**k*.6)
for k in range(8):S('t8',k*.3,pop(.08,380+60*(k%4)),.3,(-1)**k*.4)
turning('t9',0,4.2,3.4);S('t9',4.2,squeak(.6,900,250),.45);S('t9',4.3,thud(.3,120),.6);turning('t11',.2,1.,.7,.1);S('t12',.2,rum(5,60,260,1,.5),.35);S('t12',5,thud(.6,75),1.2);S('t12',5.05,boing(.5,150),.4);S('t14',.4,bell(784,.6),.25);S('t15',.9,whoosh(1.6,1600),.6,.4)
HUM('t17',0,at('t20')-at('t17')+1,.6);HUM('t20',1,8,.3);turning('t19',0,5,1.);S('t22',1.4,pop(.12,240),.7);S('t22',1.45,thud(.2,160),.5);turning('t22',1.8,5,1.,.07)
S('g1',.2,thud(.25,160),.5);S('g2',.6,squeak(.15,500,600),.15)
for q in('g3','g4'):S(q,.3,bell(900,.4),.3);S(q,.3,thud(.12,260),.4)
for k in range(3):S('g5',I['g5']['caps'][min(k,len(I['g5']['caps'])-1)][0]-at('g5')+.2,bell(900+70*k,.4),.3)
for k in range(4):S('g6',1+k,click(),.5)
HUM('g7',.5,6,.65,55);HUM('g10',0,6,.6)
# the bell
DING('b2',.3,6,.3,.55);DING('b4',3.0,4,.28,.55);DING('b5',I['b5']['t1']-at('b5')-.4,2,.5,.35);DING('b6',.4,2,.5,.35);DING('b7',.2,1,.4,.3,698);DING('b7',1.4,1,.4,.3,622);DING('b8',.4,1,.5,.35,698);DING('b8',1.4,1,.5,.35,622);DING('b8',2.6,1,.5,.35,523);DING('b9',0,3,.3,.3);DING('b9',1.6,3,.3,.3)
for k in range(4):DING('b10',k*1.05+.1,3,.2,.45)
for k in range(9):S('b4',.1+k*.35,thud(.1,210),.25)
TUNE=[(0,0),(.45,4),(.9,7),(1.35,4),(1.8,9),(2.7,7),(3.6,0),(4.05,4),(4.5,7),(4.95,11),(5.4,12)]
for a,n in TUNE:x=bell(hz(74+n),1.8);S('b13',.3+a*.62*1.0,x,.42,-.2,.5);S('b13',.3+a*.62,mar(62+n),.4)
S('b16',.7,squeak(1.4,170,230),.35);S('b16',2.2,bell(1568,1.6),.25);S('b16',.8,fade(filt(noise(4.4),200,900),.8,.8),.12)
S('n3',0,fade(filt(noise(3),200,1200),.5,.8),.08);S('n3',(at('n4')-at('n3'))*.45,fizz(3.2,2000,9000),.14,.4);S('n3',(at('n4')-at('n3'))*.45,whoosh(2.4,4000),.5,.4)
S('n6',1.4,whoosh(1.6,1100),.3);S('n7',I['n7']['caps'][1][0]-at('n7'),whoosh(.4,1500),.45);S('n7',I['n7']['caps'][2][0]-at('n7'),rum(1.5,200,900),.3)
for k in range(4):S('n9',.6+k*1.1,bell(1700,.2),.14)
# pull
S('p2',1,sweep(200,700,2.6)*env(2.6,.4,.6),.18);S('p2',1.1,filt(noise(2.8),500,2600)*np.interp(T(2.8),[0,.3,2.4,2.8],[0,1,1,0])*(1+.6*np.sin(2*np.pi*19*T(2.8))),.22);S('p2',4.0,pop(.15,250),.8)
S('p4',.9,bell(1400,.4),.45);S('p4',I['p4']['caps'][1][0]-at('p4')+.85,bell(520,.7),.6);S('p4',I['p4']['caps'][2][0]-at('p4')+.85,thud(.3,170),1.0)
S('p5',.6,whoosh(.8),.5);S('p5',1.4,thud(.3,180),1.1);S('p5',1.4,boing(.5,200),.4);S('p5',4.4,squeak(1.1,120,180),.4);S('p5',5.7,thud(.6,80),1.5);S('p5',5.75,snap(.2),.3)
S('p7',2,sweep(700,300,4)*env(4,.4,1),.12);S('p7',I['p7']['caps'][2][0]-at('p7'),bell(784,1.2),.35);S('p8',0,fade(filt(noise(5),200,1400)*(.6+.4*np.sin(2*np.pi*.4*T(5))),.6,.8),.12)
for k in range(11):S('p9',.6+k*.2+.9,pop(.08,420+30*k),.5,(-1)**k*.4);S('p9',.7+k*.2+.9,bell(900+40*k,.25),.25)
S('p9',4.6,whoosh(1.1,2600),.8);S('p9',5.8,thud(.4,120),1.3);S('p9',5.85,boing(.7,150),.6)
S('p13',0,rum(at('p16')-at('p13'),35,170,1,1),.6);S('p15',.1,thud(.7,60),1.0);S('p15',.2,bell(1980,2),.22)
S('p18',.8,whoosh(2.4,2600),.8);S('p18',.9,rum(3,60,400),.5);S('p18',1.9,thud(.4,130),.8)
for k in range(7):S('p19',.6+k*.42,thud(.2,120),.5)
S('p21',.5,whoosh(2.6,3000),.9);S('p21',3.1,snap(.4),1.0);S('p21',3.1,thud(.9,65),1.7);S('p21',3.15,filt(noise(1.6),3000,12000)*env(1.6,.002,5),.6);S('p21',3.2,bell(2093,1.6),.35)
for k in range(9):S('p21',3.4+k*.17,bell(2300+170*((k*5)%7),.35),.16,(-1)**k*.5)
S('p21',3.2,sweep(500,60,1.6)*env(1.6,.02,2),.45);S('p21',4.6,thud(.25,150),.5)
S('d1',0,rum(at('d3')-at('d1'),40,170,1,1),.22);match('d3',.7,2.7,.6);poof('d3',3.4,.7);S('d6',1,click(),.8);S('d6',1.05,bell(988,.6),.2);match('d9',.55,3.2,.6);poof('d9',3.8,.7)
HUM('d13',2.4,at('d15')-at('d13')-2.2,.75,54);growl('d14',4,2.4,.35);growl('d15',0,at('d16')-at('d15'),.5);growl('d16',.1,at('d17')-at('d16')-.2,.75)
for k in range(3):S('d17',I['d17']['caps'][k][0]-at('d17'),bell(523+130*k,1.),.35)
S('d20',.8,squeak(1.5,110,170),.4);S('d20',2.4,thud(.5,90),.9)
for k in range(7):S('d20',4.2+k*.5,thud(.15,170),.35)
HUM('d20',4,at('d22')-at('d20')+3,.75,50);match('d21',.6,at('k6')-at('d21')-.8,.55);S('d22',3.2,rum(1.2,40,200,.2,.5),.8);S('d22',3.3,squeak(.8,80,120),.3);S('d22',5.0,rum(2,30,160,.3,.8),1.1);S('d22',5.4,thud(1.0,50),1.4);S('d22',6.0,bell(262,2.2),.4)
S('e1',0,rum(at('e3')-at('e1'),30,120,1,.6),.7);S('e3',1,thud(.8,50),1.3);S('e3',3.2,boing(.8,90),.5);S('e3',3.4,rum(2,40,200,.2,1),.7);HUM('e3',4,5,.6,52);S('e5',1.3,squeak(1.0,90,130),.3)
S('e9',I['e9']['t1']-at('e9'),pop(.1,420),.3);S('e10',.05,bell(1568,1.2),.4);S('e11',.4,whoosh(3.0,2200),.8)
for k in range(20):S('e11',2.4+k*.2,bell(700+45*((k*7)%9),.25),.22,(-1)**k*.5)
S('e14',1.7,snap(.2),.4);S('e14',1.75,jet(5.2,.1,.5),.45);S('e14',2.5,fizz(4,300,3000,.3),.12);S('e15',.1,squeak(.7,90,140),.3);S('e15',.2,bell(1046,1.2),.35)
for k in range(12):S('e16',.6+k*.22,pop(.1,520-22*k),.5)
for k in range(5):S('e16',3.6+k*.5,thud(.25,120),1.0);S('e16',3.72+k*.5,filt(noise(.18),300,2200)*env(.18,.01,5),.5)
S('e16',6.2,sweep(300,90,.5)*env(.5,.02,2),.7)
S('e18',I['e18']['t1']-at('e18'),rum(1.2,30,120),.6);S('e19',1.0,sweep(110,150,.8)*env(.8,.1,2),.5);S('e19',2.1,sweep(120,180,.8)*env(.8,.1,2),.55);x=sweep(110,440,2.4);S('e19',2.7,fade(x*.5+.25*sweep(220,880,2.4),1.4,.2),.3);S('e19',4.9,thud(1.2,52),1.6);S('e19',4.9,whoosh(2.4,3000),1.0);S('e19',5,bell(1318,2.5),.35);S('e19',5.2,bell(1976,2.5),.25)
for k in range(14):S('e19',8.6+k*.32,bell(1760+120*((k*5)%9),.8),.15,(-1)**k*.6)
S('e21',(at('e22')-at('e21'))*.5,bell(1980,1.2),.25);S('e22',0,thud(.5,80),1.0);S('e22',.1,rum(at('e25')-at('e22'),40,220,.5,.8),.5)
for k in range(5):S('e22',.4+k*.7,fade(np.sign(sweep(300,300,.4))*.4+.4*np.sin(2*np.pi*225*T(.4)),.02,.08),.12,(-1)**k*.5)
S('e24',0,jet(at('e25')-at('e24'),.3,.4),.3);S('e26',3.4,bell(1175,1.),.35);S('e28',.8,whoosh(3.8,3200),1.0);S('e28',.7,snap(.2),.3);S('e28',1,bell(1318,2),.25)
S('e30',0,rum(15,35,200,2,2),.6);S('e30',0,whoosh(4,1800),.5,-.4);S('e30',4,whoosh(4,2000),.6,.4);S('e30',8.8,whoosh(3,2600),.7)
for k in range(12):S('e30',1+k*1.1,whoosh(.7,2200),.35,(-1)**k*.6)
S('e31',(at('e32')-at('e31'))*.55+.4,squeak(1.1,1400,1900),.35,.3);S('e31',(at('e32')-at('e31'))*.55+.4,fizz(1.1,3000,11000),.2)
for k in range(4):S('e32',.2+k*.3,fade(np.sign(sweep(262,262,.22))*.3+.4*np.sin(2*np.pi*330*T(.22)),.02,.06),.14)
x=sweep(170,70,1.3)*(1+.5*np.sin(2*np.pi*24*T(1.3)))*env(1.3,.03,1.4);S('e33',1.6,x+.4*filt(noise(1.3),60,500)*env(1.3,.03,2),1.0,0,.6)
S('m1',0,jet(5,.4,1.5),.2);S('m2',4.3,thud(.2,220),.4)
for k in range(4):S('m2',.1+k*.4,thud(.1,200),.25)
S('m5',I['m5']['t1']-at('m5')-.3,snap(.12),.3);S('m5',I['m5']['t1']-at('m5')-.2,bell(1500,.5),.3);DING('m9',I['m9']['caps'][0][0]-at('m9'),1,.3,.2);S('m12',3.5,bell(1318,1.8),.3)
for a,n in TUNE[:7]:S('m11',1.6+a*.62,bell(hz(74+n),1.8),.13,-.2,.8)
for k in range(9):S('m14',.3+k*.22,filt(noise(.14),1800,7000)*env(.14,.02,4),.28)
for k in range(8):S('m14',3.2+k*.24,filt(noise(.13),1800,7000)*env(.13,.02,4),.28)
S('m16',.4,filt(noise(.14),1800,7000)*env(.14,.02,4),.25);S('m17',1,whoosh(.6,1500),.4);S('m17',1.6,pop(.1,380),.4);HUM('m20',0,9,.4)
for k in range(6):S('m22',2+k*.24,thud(.1,210),.35)
S('m22',3.6,thud(.3,150),.6);S('m23',0,jet(at('m24')-at('m23')+2.4,.1,2),.6);S('m23',0,whoosh(1.4,3000),.8);S('m25',I['m25']['t1']-at('m25'),boing(.7,130),.45);S('m26',1.2,bell(330,1.2),.35)
DING('end',5.4,3,.3,.4);HUM('end',.5,9,.35)
# ---------- voices
for i in TL['items']:
    if i['sp'] in'*#':continue
    a,_=sf.read(f"vo/{i['id']}.wav");a=resample_poly(a,2,1)
    if i['sp']=='C':
        a=np.tanh(filt(filt(a,350,3300),350,3300)*3.2)*.42;put(sfx,filt(noise(.07),900,5000)*env(.07,.004,5),i['t0']-.09,.12);put(sfx,filt(noise(.09),900,5000)*env(.09,.004,5),i['t1']+.02,.12)
    if i['sp']=='B':a=filt(a,85)
    put(vo,a,i['t0'],1.0)
    if at('d20')<=i['t0']<at('e1'):put(wet,a,i['t0'],.12)
np.save('out/ir.npy',0)
t=T(2.2);ir=np.stack([noise(2.2)*np.exp(-t*3.2) for _ in(0,1)],1);ir=np.stack([filt(ir[:,j],200,5200) for j in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
for j in(0,1):sfx[:,j]+=(fftconvolve(wet[:,j],ir[:,j])[:len(sfx)]*.55).astype(np.float32);mus[:,j]=mus[:,j]*.9+(fftconvolve(mus[:,j],ir[:,j])[:len(mus)]*.16).astype(np.float32)
v=vo[:N];e=uniform_filter1d(np.abs(v).max(1),int(.22*SR));e=np.clip(e*22,0,1);e=uniform_filter1d(e,int(.18*SR))[:,None]
x=mus[:N]*.62*(1-.56*e)+sfx[:N]*.55*(1-.35*e)+v*1.15
z=int(1.6*SR);x[-z:]*=np.linspace(1,0,z)[:,None]
for n,b in(('vo',v),('mus',mus[:N]*.62*(1-.56*e)),('sfx',sfx[:N]*.55*(1-.35*e))):print(n,'rms while speaking',np.sqrt((b[e[:,0]>.8]**2).mean()).round(4),'elsewhere',np.sqrt((b[e[:,0]<.05]**2).mean()).round(4),'peak',np.abs(b).max().round(2))
sf.write('out/mix.wav',np.tanh(x*1.0),SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','out/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','out/mix.m4a'],check=True)
