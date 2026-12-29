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
# melody in semitones above the key centre; the last two bars echo the whales' three-long, one-short song
THEME=[(0,7,1.5),(1.5,9,.5),(2,12,2),(4,11,1.5),(5.5,7,.5),(6,4,2),(8,9,1.5),(9.5,7,.5),(10,9,1),(11,12,1),(12,14,3),(16,12,1),(17,7,1),(18,9,1),(19,16,.5)]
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
        ins,oc,mg=mel;tl=20*b*(beats/4);t=0
        while t<t1-t0-1:
            for bt,m,d in THEME:
                if t+bt*b<t1-t0-.4:P(ins(key+12*oc+m,round(d*b*1.1,3)) if ins is not piano else piano(key+12*oc+m,2.0),t+bt*b,mg,.1)
            t+=32*b
    k=int((t1-t0)*SR);e=np.ones(len(buf),np.float32);a=int(.35*SR);e[:a]=np.linspace(0,1,a);z=int(.9*SR);e[max(0,k-z//2):max(0,k-z//2)+z]=np.linspace(1,0,z)[:len(e[max(0,k-z//2):max(0,k-z//2)+z])];e[max(0,k-z//2)+z:]=0
    i=int(t0*SR);m=min(len(buf),len(mus)-i);mus[i:i+m]+=buf[:m]*e[:m,None]*g
I_V=[(0,MA),(7-12,MA),(-3,MI),(5-12,MA)];COZY=[(0,MA),(-3,MI),(5-12,MA),(7-12,MA)];DARK=[(0,MI),(0,MI),(-4,MA),(-2,MA)];TENSE=[(0,MI),(-4,MA),(-7,MI),(-5,MA)];SAD=[(0,MI),(-4,MA),(3-12+0,MA),(-2,MA)]
C=cue;K=60 # key centre C; D=62
C(0,at('title')+.1,120,57,[(0,MI),(-4,MA)],['low','pul','tik'],.8)
C(at('title'),at('h1')+.3,116,62,I_V,['str','bass','dr','arp'],1.0)
C(at('h1'),at('h11')+.2,104,60,COZY,['mar','bass','tik'],.8)
C(at('h12'),at('h13'),80,57,DARK,['pad'],.7)
C(at('h13'),at('h16')+3.6,118,57,TENSE,['pul','tik','low'],.75)
C(at('h16')+3.9,at('h20'),104,60,COZY,['mar','bass','tik'],.7)
C(at('h20'),at('h22'),118,62,[(0,MA),(5-12,MA)],['pul','tik','pad'],.6)
C(at('h22')+2.6,at('r1'),132,62,I_V,['str','bass','dr','arp'],1.05,mel=(strg,1,.2))
C(at('r1'),at('r6'),138,57,TENSE,['pul','dr','arp'],.8)
C(at('r6'),at('r7'),138,57,[(0,MI)],['pul','tik'],.6)
C(at('r7'),at('r11'),84,60,[(-3,MI),(5-12,MA)],['mar','pad'],.75)
C(at('r11'),at('r14')+4.2,132,62,I_V,['str','bass','dr','arp'],.95)
C(at('r15'),at('k2'),76,57,SAD,['pad','pno'],.75)
C(at('k2'),at('s5'),112,60,[(0,MA),(2,MA),(5-12,MA),(0,MA)],['mar','bass','tik'],.85)
C(at('s5'),at('s8'),112,60,[(0,MA),(2,MA)],['mar','bass'],.7)
C(at('s8'),at('s9'),70,57,SAD,['pad','pno'],.75)
C(at('s9'),at('s13'),92,60,[(-3,MI),(5-12,MA),(0,MA),(-5,MA)],['mar','pad','tik'],.8)
C(at('s13')+4.6,at('k3'),126,62,I_V,['wal','str','arp'],.9,beats=3)
C(at('k3'),at('i6'),60,50,[(0,MI),(-1,MI)],['low','pad'],.85)
C(at('i6'),at('i12'),100,57,[(0,MI),(-5,MA)],['mar','bass'],.75)
C(at('i12'),at('i15')+1.6,88,57,DARK,['pad','pul'],.65)
C(at('i15')+1.6,at('i16'),88,62,[(0,MA),(5-12,MA)],['str','arp'],.8)
C(at('i16'),at('i20')+3,96,65,COZY,['pno','bass','mar'],.75)
C(at('i23')+5,at('k4'),66,57,[(0,MI),(-4,MA),(-2,MA),(-5,MA)],['pad','pno'],.8)
C(at('k4'),at('w3'),66,57,SAD,['pad','pno'],.8)
C(at('w3'),at('w6'),84,57,TENSE,['pad','pul'],.65)
C(at('w6'),at('w9'),66,57,SAD,['pad','pno'],.75)
C(at('w9'),at('w8'),100,60,COZY,['mar','bass'],.75)
C(at('w8')+4,at('w13'),126,55,TENSE,['pul','low','tik','tom'],.75)
C(at('w13'),at('w16'),66,60,[(5-12,MA),(0,MA)],['pad'],.7)
C(at('w17'),at('w20'),72,62,[(5-12,MA),(0,MA),(-3,MI),(-5,MA)],['pad','pno'],.85)
C(at('w20'),at('w22'),96,62,I_V,['str','arp','bass','cho'],.95,mel=(strg,1,.2))
C(at('k5'),at('f6'),66,57,SAD,['pad','pno'],.85)
C(at('f6'),at('f9')+4.6,128,57,TENSE,['pul','dr','low','str'],.8)
C(at('f13'),at('f16'),72,53,[(0,MI),(-4,MA)],['low','str','tom'],.8)
C(at('f16'),at('f19')+3.2,72,57,[(-4,MA),(-2,MA),(0,MI),(0,MI)],['low','str','pno'],.8)
C(at('f21')+2,at('f23'),60,57,[(-4,MA),(0,MI)],['pno'],.8)
C(at('f25')+3.4,at('f27'),60,57,[(-4,MA),(-2,MA)],['pad','pno'],.7)
C(at('f27')+6.2,at('f27')+11.2,72,62,[(5-12,MA),(-5,MA)],['pad','cho'],1.0)
C(at('f27')+11.2,at('f28'),100,62,I_V,['str','cho','bass','tom'],1.2,mel=(strg,1,.24))
C(at('f28'),at('f30'),80,62,[(5-12,MA),(-5,MA)],['pad'],.8)
C(at('f30')+3.6,at('f31'),100,62,I_V,['str','cho','bass','dr','arp'],1.1,mel=(strg,1,.26))
C(at('f31'),at('f32'),92,62,[(5-12,MA),(-5,MA)],['str','arp'],.8)
C(at('f32'),at('e2'),92,62,I_V,['str','cho','bass','arp','tom'],1.1,mel=(strg,1,.26))
C(at('e2'),at('e9'),104,60,COZY,['mar','bass','tik'],.8)
C(at('e9'),at('e12'),76,60,COZY,['pad','pno'],.8)
C(at('e12'),at('e14'),104,60,COZY,['mar','bass','tik'],.7)
C(at('e14')+11.8,D,84,62,I_V,['str','pno','bass','cho'],1.05,mel=(piano,1,.5))
# ---------- the whales' song
SONG=[(0,.9,62),(1.1,.9,57),(2.2,.9,59),(3.3,.32,66)]
def whalenote(m,d,h=1.0,br=.05):
    t=T(d+.35);f=hz(m)*(1-.06*np.exp(-t*9)+.012*np.sin(2*np.pi*4.2*t));ph=2*np.pi*np.cumsum(f)/SR;x=np.sin(ph)+.45*h*np.sin(2*ph)+.22*h*np.sin(3*ph+.4)+.1*h*np.sin(4*ph)
    return fade(x+br*filt(noise(d+.35),300,1500),.1,.35)*.4
def song(i,o,oct=0,g=.6,sp=1,b=None,h=1,w=1.2):
    for a,d,m in SONG:
        x=whalenote(m+12*oct,d*sp,h);put(sfx,x,at(i)+o+a*sp,g);put(wet,x,at(i)+o+a*sp,g*w)
def lampsong(i,o,g=.3): # Pip's lamp: a soft click and bell for every flash
    for a,d,m in SONG:
        put(sfx,click(),at(i)+o+a,.35);x=sum(np.sin(2*np.pi*hz(m+12)*k*T(d+.5))*q for k,q in((1,1),(2,.4),(3.01,.15)))*np.exp(-T(d+.5)*2.2);x=fade(x,.01,.2);put(sfx,x,at(i)+o+a,g*.55);put(wet,x,at(i)+o+a,g*.6)
x=filt(noise(7),500,4000);S('h11',0,fade(x*(.5+.5*np.sin(2*np.pi*.7*T(7))),.2,.6),.06);song('h11',1.2,0,.3,h=1.6)
song('i20',3.2,-1,.8);song('i23',.8,-1,.75);song('w7',.4,-1,.4)
lampsong('w16',1.2,.5);song('w16',7.6,0,.65);lampsong('f17',3.2,.35);lampsong('f21',2.2,.5);lampsong('f21',7.2,.5);lampsong('f25',3.6,.42)
song('f27',.4,-2,1.15,1.35,h=1.8,w=1.6);song('f27',.4,-1,.5,1.35,w=1.6);song('e14',1,0,.5);song('e14',1,-1,.35);lampsong('e14',7.2,.5);song('e15',1.6,0,.3);song('e15',1.6,-1,.4)
def moan(i,o,a,b,d,g=.4):x=fade(np.sin(np.cumsum(2*np.pi*(np.interp(T(d),[0,d*.4,d],[a,b,a*.8])*(1+.02*np.sin(2*np.pi*6*T(d)))))/SR)+.4*np.sin(np.cumsum(4*np.pi*np.interp(T(d),[0,d*.4,d],[a,b,a*.8]))/SR),.08,.3);S(i,o,x,g,0,.8)
moan('i25',2.2,150,230,1.6,.25);moan('w3',4.5,220,420,1.2,.3);moan('w11',2.2,240,480,1.0,.35);moan('w11',4.1,300,560,.9,.4);moan('w12',1,260,460,1.1,.3);moan('w12',5.2,280,520,.9,.3)
moan('w20',1,300,620,.8,.3);moan('w20',3,380,760,.7,.28);moan('w20',6.4,420,560,.6,.28);moan('f29',.6,360,700,.9,.25);moan('f27',9.6,70,110,2.2,.6);moan('f30',9,420,800,.8,.22);moan('f32',2,60,95,3,.5);moan('f32',5.5,420,820,.9,.2);moan('end',1,75,115,2.6,.4);moan('end',3.6,420,800,.8,.2)
# ---------- Pip's beeps
def bp(seq,g=.2):
    x=np.zeros(int((sum(d for _,_,d in seq)+.3)*SR));t=0
    for a,b,d in seq:
        if a:q=sweep(a,b,d);q=fade(q+.25*np.sign(q)*.5+.2*np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(q))*2)/SR),.008,.03);i=int(t*SR);x[i:i+len(q)]+=q
        t+=d
    return x*g
HAPPY=[(700,900,.09),(0,0,.03),(900,1300,.12)];YAY=[(700,1000,.08),(0,0,.02),(900,1300,.08),(0,0,.02),(1200,1700,.16)];WOR=[(620,520,.16),(0,0,.05),(520,400,.2)];HUH=[(500,820,.22)];EEK=[(900,1500,.1),(1500,1000,.12),(1000,1600,.14)];AW=[(700,480,.35)]
for i,o,q in(('c4',.9,HUH),('c5',.1,HAPPY),('h3',1,YAY),('h6',.3,YAY),('h6',1.6,HAPPY),('h9',2.1,YAY),('h16',2.0,HUH),('h18',.5,YAY),('h19',7.6,HAPPY),('r4',1.6,EEK),('r5',1.6,EEK),('r7',.3,WOR),('r8',.5,HUH),('r11',5,HAPPY),('r14',.4,YAY),('r14',4.5,EEK),('r16',4,HUH),('s4',4.4,EEK),('s5',.9,AW),('s6',2,EEK),('s6',3,EEK),('s8',4,AW),('s9',1,HUH),('s13',5,YAY),('s17',.9,HAPPY),('s18',1,YAY),('i2',5,HUH),('i2a',4,HUH),('i2b',1,EEK),('i2b',3.2,AW),('i5',.2,EEK),('i7',1,HUH),('i7',3,YAY),('i13',1,WOR),('i13',2.8,HAPPY),('i15',2.4,YAY),('i19',2.5,YAY),('i23',4.8,HUH),('w7',2,AW),('w7',4.8,HUH),('w11',4.6,EEK),('w18',5.6,HAPPY),('w20',2,YAY),('w20',6.9,HAPPY),('w20',11,HAPPY),('f4',1.2,AW),('f4',4.2,HUH),('f14',1.5,AW),('f16',4.6,HUH),('f19',2.1,HAPPY),('f23',3.2,AW),('f25',.8,AW),('f27',9,HUH),('f27',13,YAY),('f29',1,YAY),('e7',.3,YAY),('e7',2.7,YAY),('e11',.6,YAY),('e14',2.2,YAY)):S(i,o,bp(q),.8)
S('e3',.1,bp([(600,600,.12),(0,0,.05),(600,900,.2)]),.9);S('e3',1.1,bp([(700,500,.12),(0,0,.04),(900,900,.07),(0,0,.03),(900,900,.07),(0,0,.03),(500,800,.2)]),.9);S('e3',2.25,bp([(160,420,.55),(420,180,.7)]),1.3)
# ---------- effects
def rum(d,lo=40,hi=260,a=.3,b=.5):return fade(filt(noise(d),lo,hi),a,b)
def wind(d,hi=1400,a=.8,b=.8):t=T(d);return fade(filt(noise(d),180,hi)*(1+.35*np.sin(2*np.pi*.31*t)+.2*np.sin(2*np.pi*.83*t)),a,b)
def jet(d,a=.2,b=.4):return fade(filt(noise(d),60,900)*1.0+.4*filt(noise(d),900,4000),a,b)
S('c1',-.3,wind(at('title')-.0),.16);S('c2',.2,rum(6),.35);S('title',-.2,whoosh(1.2),.7,-.4);S('title',.7,bell(1046),.3);S('title',1.5,bell(1568),.25);S('title',4.5,whoosh(1.0),.8,.4)
S('h5',.1,bell(1318,.9),.3);S('h7',0,whoosh(.8),.3)
for o in(1.0,2.6,4.2):S('h7',o,whoosh(.45,2000),.25,.3)
S('h9',.7,snap(.15)*.4,.8,-.4);S('h9',.72,boing(.5,240),.55,-.4);S('h9',2.2,thud(.15,300),.4,-.4)
def alarm(i,o,n,g=.09):
    for k in range(n):S(i,o+k*.785,fade(sweep(880,660,.3),.01,.05),g)
alarm('h13',.1,8);alarm('h14',.1,6,.06);alarm('h16',.1,4,.06)
for k in range(3):S('h15',I['h15']['caps'][k+1][0]-at('h15'),pop(.12,360+80*k),.6)
S('h15',I['h15']['caps'][3][0]-at('h15')+.5,fade(sum(np.pad(pop(.07,500+60*k),(int(k*.09*SR),int((14-k)*.09*SR)))[:int(1.3*SR)] for k in range(13)),.01,.1),.25)
S('h16',3.55,thud(.35,150),1.0);S('h16',3.6,bell(880,.8),.35)
for k in(1,3):S('h20',I['h20']['caps'][k][0]-at('h20'),pop(.1,480+60*k),.45)
S('h21',.1,thud(.3,110),.6);S('h21',.1,bell(523,1.2),.3)
for k in range(3):S('h22',k*.55,bell(784,.5),.4)
S('h22',1.65,bell(1568,1),.5);S('h22',1.6,jet(6.4,.8,1.6),.5);S('h22',1.6,rum(6),.7);S('h22',2.6,snap(.4),.5)
for q in('k1','k2','k3','k4','k5'):S(q,0,whoosh(.6),.6);S(q,.25,thud(.5,90),.9);S(q,.4,bell(659,1.4),.25)
for q in('r3','r5','r6','r11','r12'):S(q,0,jet(I[q]['t1']-I[q]['t0'],.1,.3),.13)
for o in(1,1.9,2.8,3.7,4.6,5.4,6.4):S('r3',o-.2,whoosh(.5,3000),.75,(-1)**int(o*2)*.6)
S('r5',.7,whoosh(.45),.8,.5);S('r5',1.5,thud(.6,80),1.2);S('r5',1.5,snap(.35),.5);S('r5',1.7,whoosh(1.0),.5,-.4);S('r5',2.6,whoosh(.9),.4,.4)
S('r6',2.2,thud(.4,70),.6);S('r6',4.4,thud(.4,70),.6);S('r9',1.6,bell(784),.2);S('r10',.1,squeak(.25,600,400),.3);S('r10',(at('r11')-at('r10'))*.42,bell(1175),.35)
for o in(2,4,8,10.5):S('r11',o-.25,whoosh(.55),.8,(-1)**int(o)*.5);S('r11',o,bell(988,.5),.2)
S('r12',.5,whoosh(.6),.6,-.5);S('r12',2,whoosh(.8,1800),.7);S('r13',0,thud(.3,160),.8);S('r14',-.1,jet(3.2,.05,.8),.6);S('r14',.2,whoosh(1.2),.9);S('r14',4.2,snap(.4),1.0);S('r14',4.2,thud(.6,110),1.2);S('r14',4.4,squeak(.5,900,250),.4);S('r14',4.8,sweep(420,120,1.6)*env(1.6,.05,2),.3)
S('r15',.1,fizz(6,300,2500,.3),.06);S('r17',0,rum(7,30,140,1.5,1.5),.5)
for q in('s1','s2'):
    for k in range(int((I[q]['t1']-at(q))/1.4)):S(q,k*1.4,whoosh(.9,1200),.22,(-1)**k*.6)
S('s4',0,jet(3.6,.2,.1),.25);S('s4',3.6,thud(.6,100),1.4);S('s4',3.6,bell(330,1.4),.5);S('s4',3.8,boing(.8,160),.45);S('s4',4.4,whoosh(1.2),.5,.5)
S('s6',0,jet(1.6,.1,.1),.3);S('s6',1.6,thud(.5,120),1.2);S('s6',1.7,squeak(2.2,500,900),.22);S('s6',4,whoosh(1),.8,.5)
S('s11',0,bell(1175),.3)
for k in range(5):S('s13',.2+k*.4,whoosh(.35,2500),.45,(-1)**k*.5)
S('s13',2.2,whoosh(1.2,4500),.8);S('s13',4.6,bell(1760,1.4),.6);S('s13',4.6,click(),1);S('s13',4.8,boing(.6,130),.4)
for k in range(9):S('s14',.3+k*.8,click(),.18,.2);S('s15',.3+k*.8,click(),.14,.2)
S('s15',7.2,thud(.4,110),.8);S('s18',.4,whoosh(.8,1600),.4);S('s18',3.3,thud(.2,200),.6)
S('i1',0,rum(at('i16')-at('i1'),40,170,1,1),.32);S('i1',4.4,thud(.6,75),.8);S('i1',4.5,fizz(.9,500,5000),.25)
for k in range(12):S('i2',.2+k*.66,thud(.12,210),.3,.1)
for k in range(6):S('i3',.2+k*.7,thud(.12,210),.25)
S('i2b',1.0,sweep(300,900,.75)*env(.75,.05,1),.3);S('i2b',1.8,thud(.5,120),1.2);S('i2b',1.85,squeak(.25,700,350),.35);S('i2b',4.7,boing(.4,220),.35)
h0=at('i3');h1=at('i9')+2;x=fade(filt(noise(h1-h0),3500,11000),1.5,.08);put(sfx,x,h0,.055)
S('i4',.05,snap(.2),.4);S('i7',2.95,bell(1568,1.2),.45);S('i8',.1,bell(1046,1.4),.3);S('i8',.25,bell(1318,1.4),.3);S('i8',.4,bell(1568,1.6),.3)
S('i9',.3,squeak(.3,500,700),.2);S('i9',1.2,squeak(.3,600,800),.2);S('i9',1.98,pop(.14,220),1.0);S('i9',2.0,thud(.2,180),.6)
S('i15',1.2,click(),1);S('i15',1.25,thud(.25,170),.6);S('i15',1.65,sweep(110,440,.9)*env(.9,.2,1.5),.35);S('i15',2.35,fizz(1.2,400,5000),.3);S('i15',2.4,rum(1.6,60,500,.1,.3),.6);S('i15',4,thud(.4,100),.7);S('i15',2.6,bell(1318,2),.3)
for k in range(5):S('i20',.1+k*.5,thud(.12,200),.25)
for a,d,m in SONG:S('i20',3.2+a,thud(.6,70),.8)
S('i25',.9,rum(4,30,120,.8,1.2),.9);S('i25',4.7,squeak(.2,300,420),.25);S('i25',5.4,pop(.1,500),.4,.4)
S('w3',4,rum(5,40,220),.5);S('w4',4,rum(3,40,220),.4);S('w9',.1,squeak(.3,400,500),.15);S('w9',2.4,squeak(.3,420,520),.15)
S('w11',4.4,thud(.6,95),1.4);S('w11',4.4,whoosh(.7),.9,-.4);S('w11',4.5,snap(.25),.5);S('w11',2,rum(7,40,220),.4);S('w12',0,rum(6,40,220),.35)
for k in range(6):S('w18',.6+k*1.1,squeak(.25,300+30*k,380+40*k),.2,(-1)**k*.2)
S('w19',.6,whoosh(.9,2000),.6);S('w19',1.2,pop(.15,250),.6);S('w20',.3,whoosh(1.4,1500),.45,.5);S('w20',2.6,whoosh(1.4,1500),.45,-.5);S('w20',6.55,pop(.12,520),.6);S('w20',6.6,bell(1760,1.2),.3);S('w20',7.9,whoosh(2.2,2500),.7);S('w21',2.6,thud(.9,60),.8);S('w21',2.6,fizz(1.6,400,3500),.2)
alarm('w22',2.5,3,.06);alarm('f2',.1,6,.05);alarm('f12',.1,3,.06)
S('f6',.5,squeak(.3,350,450),.25);S('f6',1.4,squeak(.3,380,500),.25);S('f6',2.4,thud(.2,150),.5);S('f7',0,jet(9,.4,.1),.45);S('f7',0,rum(9),.6);S('f7',2,squeak(3.5,180,260),.14);S('f8',0,jet(2.6,.1,.1),.18)
S('f9',0,jet(4.6,.05,.05),.42)
for k in range(9):S('f9',2.5+k*.24,thud(.15,140+20*(k%3)),.6)
S('f9',4.6,snap(.3),.7);S('f9',4.65,sweep(500,60,1.4)*env(1.4,.02,2),.5);S('f9',4.7,fizz(1.4,400,4000),.25)
w0=at('f10');w1=at('f20');put(sfx,wind(w1-w0,1300,3,.3),w0,.17);S('f13',0,rum(at('f19')-at('f13'),35,200,5,1),.7)
S('f11',1,squeak(.6,220,180),.12);S('f15',.2,squeak(.5,260,320),.12);S('f16',.1,squeak(.5,260,210),.14)
S('f19',3.2,click(),.8);S('f19',3.2,whoosh(1.4,3000),.9);S('f19',3.4,wind(5.2,2600,.6,.5),.3);S('f20',.0,thud(.4,80),.6)
w0=at('f21');w1=at('f27',6.2);put(sfx,wind(w1-w0,1900,.3,1.5),w0,.2)
for k in range(4):S('f25',1.35+k*.38,filt(noise(.12),900,5000)*env(.12,.01,4),.35)
S('f26',.5,rum(4,25,90,2,.3),1.2);S('f27',0,rum(11,25,95,1,1),1.3);S('f27',6.3,whoosh(1.6,900),.9);S('f27',8.95,thud(.5,55),.7);S('f27',9.0,squeak(.4,120,170),.2)
S('f27',11.2,thud(1.6,48),1.6);S('f27',11.2,whoosh(2.6,2600),1.1);S('f27',11.4,fizz(4.5,250,4500),.35);S('f27',11.2,rum(5.5,30,260,.05,1.5),1.2);S('f27',11.25,filt(noise(2.5),2500,9000)*env(2.5,.01,3),.35)
S('f30',.6,sweep(1100,330,3.0)*env(3.0,.3,.8),.14);S('f30',3.6,thud(.8,65),1.6);S('f30',3.62,boing(.7,120),.5);S('f30',3.6,bell(262,1.6),.4);S('f30',6.4,whoosh(1.6,1800),.6);S('f32',0,whoosh(2.4,2200),.5)
S('e1',4.6,rum(4,30,130,1,1.5),.6)
for k in range(5):S('e5',I['e5']['caps'][k+1][0]-at('e5'),pop(.1,420+70*k),.55,.3)
S('e6',.1,whoosh(.35),.4);S('e7',2.6,bell(1318,1.4),.4);S('e7',2.75,bell(1760,1.6),.4)
for k in range(6):S('e8',3.3+k*.39,pop(.08,300+20*k),.35)
c12=I['e12']['caps'];S('e12',c12[2][0]-at('e12'),boing(.45,240),.5);S('e12',c12[3][0]-at('e12'),pop(.1,420),.4)
S('e14',12,whoosh(1.8,1400),.5,-.4);S('end',.9,bell(1046,1.6),.3);S('end',1.05,bell(1318,1.6),.25);S('end',3,pop(.12,420),.4)
# ---------- voices
for i in TL['items']:
    if i['sp'] in'*#':continue
    a,_=sf.read(f"vo/{i['id']}.wav");a=resample_poly(a,2,1)
    if i['sp']=='Q':
        a=np.tanh(filt(filt(a,350,3300),350,3300)*3.2)*.42;put(sfx,filt(noise(.07),900,5000)*env(.07,.004,5),i['t0']-.09,.12);put(sfx,filt(noise(.09),900,5000)*env(.09,.004,5),i['t1']+.02,.12);put(sfx,fade(filt(noise(len(a)/SR),800,4000),.02,.05),i['t0'],.008)
    if i['sp']=='B':a=filt(a,85)
    put(vo,a,i['t0'],1.0)
    if at('i3')<=i['t0']<at('i16') and i['sp']!='B':put(wet,a,i['t0'],.18)
np.save('out/ir.npy',0)
t=T(2.2);ir=np.stack([noise(2.2)*np.exp(-t*3.2) for _ in(0,1)],1);ir=np.stack([filt(ir[:,j],200,5200) for j in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
for j in(0,1):sfx[:,j]+=(fftconvolve(wet[:,j],ir[:,j])[:len(sfx)]*.55).astype(np.float32);mus[:,j]=mus[:,j]*.9+(fftconvolve(mus[:,j],ir[:,j])[:len(mus)]*.16).astype(np.float32)
v=vo[:N];e=uniform_filter1d(np.abs(v).max(1),int(.22*SR));e=np.clip(e*22,0,1);e=uniform_filter1d(e,int(.18*SR))[:,None]
x=mus[:N]*.62*(1-.56*e)+sfx[:N]*.55*(1-.35*e)+v*1.15
z=int(1.6*SR);x[-z:]*=np.linspace(1,0,z)[:,None]
for n,b in(('vo',v),('mus',mus[:N]*.62*(1-.56*e)),('sfx',sfx[:N]*.55*(1-.35*e))):print(n,'rms while speaking',np.sqrt((b[e[:,0]>.8]**2).mean()).round(4),'elsewhere',np.sqrt((b[e[:,0]<.05]**2).mean()).round(4),'peak',np.abs(b).max().round(2))
sf.write('out/mix.wav',np.tanh(x*1.0),SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','out/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','out/mix.m4a'],check=True)
