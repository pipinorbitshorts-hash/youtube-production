"""music + effects + voices -> out/<name>.wav. All synthesized here except the Kokoro voices."""
import sys,importlib,numpy as np,soundfile as sf,subprocess
from scipy.signal import resample_poly,fftconvolve
from synth import *
import eng
MOD=sys.argv[1];M=importlib.import_module(MOD);SC=M.build();SR=48000
TOT=sum(s.t for s in SC);N=int(TOT*SR)+SR
vo=np.zeros((N,2),np.float32);fx=np.zeros((N,2),np.float32);mu=np.zeros((N,2),np.float32)
def put(b,x,t,g=1,p=0):
    i=int(t*SR);
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x),0]+=(x*g*np.sqrt((1-p)/2)*1.41).astype(np.float32);b[i:i+len(x),1]+=(x*g*np.sqrt((1+p)/2)*1.41).astype(np.float32)
def clang(d=2.6):
    t=T(d);x=sum(a*np.sin(2*np.pi*f*t+f)*np.exp(-t*k) for f,a,k in[(311,.9,2.2),(487,.8,2.6),(743,.8,3),(1187,.7,3.6),(1730,.6,4.5),(2543,.5,6),(3621,.4,8),(5190,.3,11)]);return .3*x*(1+.4*np.sin(2*np.pi*7*t)*np.exp(-t*2))+.9*filt(noise(d),900,9000)*env(d,.0005,60)+.6*sweep(180,60,d)*env(d,.001,30)
def creak(d):
    t=T(d);f=np.interp(t,np.linspace(0,d,7),[95,130,110,165,140,190,120]);ph=np.cumsum(f)/SR;x=np.zeros(len(t));i=np.where(np.diff(np.floor(ph))>0)[0];x[i]=1+rs.randn(len(i))*.4;b=np.exp(-T(.03)*180)*(np.sin(2*np.pi*720*T(.03))+.7*np.sin(2*np.pi*1340*T(.03))+.4*np.sin(2*np.pi*2300*T(.03)));return fftconvolve(x,b)[:len(t)]*np.sin(np.pi*np.minimum(1,t/d))**.5*.7
def patter(d):
    x=np.zeros(int((d+.3)*SR))
    for i in range(int(d*60)):
        u=rs.rand()**.8*d;c=filt(noise(.03),1500+rs.rand()*2500,9000)*env(.03,.0004,10)*(.2+.6*rs.rand());j=int(u*SR);x[j:j+len(c)]+=c
    return x
def motor(d,f=92):t=T(d);v=1+.03*np.sin(2*np.pi*3*t);ph=2*np.pi*np.cumsum(f*v)/SR;return (np.tanh(2*np.sin(ph))*.25+.3*np.sin(3*ph)+.4*filt(noise(d),500,3500))*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.4)*.6
def beep(f,d=.12):return np.sin(2*np.pi*f*T(d))*np.minimum(1,np.minimum(T(d),d-T(d))/.006)
def seq(*a):return np.concatenate([beep(f,d) if f else np.zeros(int(d*SR)) for f,d in a])
def rumb(d):t=T(d);return (filt(noise(d),35,220)*1.6+.35*np.sin(2*np.pi*48*t)+.3*filt(noise(d),200,900)*(.5+.5*np.sin(2*np.pi*11*t)))*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.2)
def roll(d):t=T(d);return filt(noise(d),90,800)*(.7+.3*np.sin(2*np.pi*9*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
def fade(x,a=.05,b=.2):n=len(x)/SR;t=T(n)[:len(x)];return x*np.minimum(1,t/a)*np.minimum(1,(n-t)/b)
FX=dict(step=lambda d:thud(.09,190)*.8,hop=lambda d:pop(.09,300)*.7,land=lambda d:thud(.14,150),boing=lambda d:boing(.45,210),whoosh=lambda d:whoosh(.55),thud=lambda d:thud(.3,110)+.4*filt(noise(.3),200,2500)*env(.3,.001,30),bigthud=lambda d:thud(.7,95)*1.2+.5*filt(noise(.7),100,2000)*env(.7,.001,20),
 latch=lambda d:np.concatenate([click(.05)*.9,np.zeros(1500),click(.05)*.6]),creak=lambda d:creak(d or .9),blip=lambda d:seq((880,.06),(1320,.09))*.5,fizz=lambda d:fizz(d or 1.,2500,12000,.3),slip=lambda d:squeak(.3,1500,500),clonk=lambda d:thud(.2,300)+.5*sum(np.sin(2*np.pi*f*T(.2))*np.exp(-T(.2)*30) for f in(520,830)),
 squish=lambda d:filt(noise(d or .5),200,1400)*(1+np.sin(2*np.pi*14*T(d or .5)))*np.sin(np.pi*T(d or .5)/(d or .5))*.8,slide=lambda d:fade(filt(noise(d or .6),600,3000)*.6+sweep(300,700,d or .6)*.25),clang=lambda d:clang(),wind=lambda d:swell(filt(noise(d or 3),300,1300),.4)*1.1,ding=lambda d:bell(1320,.9),grunt=lambda d:sweep(150,95,.25)*env(.25,.01,3)*.8,
 rustle=lambda d:filt(noise(d or .5),2500,9000)*(rs.rand(int((d or .5)*SR))>.93)*3*np.sin(np.pi*T(d or .5)/(d or .5)),cereal=lambda d:patter(d or 4),fall=lambda d:fade(sweep(1500,350,d or 2.2)*(1+.0*T(d or 2.2)))*.45,splat=lambda d:filt(noise(.4),150,2400)*env(.4,.001,14)*1.3+thud(.4,120),
 rewind=lambda d:fade(sweep(300,2200,d or 1.)*np.sign(np.sin(2*np.pi*22*T(d or 1.)))*.35+filt(noise(d or 1.),1500,6000)*.3),step_=lambda d:0,snore=lambda d:fade(filt(noise(d or 3),60,350)*np.abs(np.sin(np.pi*T(d or 3)/(d or 3)*2))*1.5,.2,.3),rattle=lambda d:patter(d or .9)*1.3,poweron=lambda d:np.concatenate([seq((440,.09),(660,.09),(990,.16)),fade(sweep(80,300,.5))*.5])*.7,powerdown=lambda d:np.concatenate([seq((660,.12),(440,.12),(294,.25))*.6,fade(sweep(300,60,.5))*.4]),
 tick=lambda d:click(.05)+.5*pop(.05,900),vac=lambda d:motor(d or 6),grab=lambda d:thud(.12,240)*.6+.5*filt(noise(.12),1500,6000)*env(.12,.002,8),pop=lambda d:pop(.12,350),beep=lambda d:seq((1500,.12),(0,.07),(1500,.12),(0,.07),(1500,.2))*.5,rumble=lambda d:rumb(d or 5),rise=lambda d:fade(sweep(180,1300,d or 1.5)*.4),burst=lambda d:snap(.5)*1.1+thud(.5,130),spray=lambda d:fade(fizz(d or 3,600,9000,.4),.01,.8),
 scrape=lambda d:fade(filt(noise(d or 1),900,4200)*(.6+.4*np.sin(2*np.pi*26*T(d or 1)))+.2*creak(d or 1)),roll=lambda d:roll(max(.2,d or 1)),kachunk=lambda d:np.concatenate([click(.05),thud(.12,260)*1.1+.5*sum(np.sin(2*np.pi*f*T(.12))*np.exp(-T(.12)*25) for f in(900,1400)),boing(.4,330)*.5]),scan=lambda d:np.concatenate([fade(sweep(500,1500,.45),.02,.05),fade(sweep(1500,500,.45),.02,.05),fade(sweep(500,1500,.45),.02,.05)])*.35,bonk=lambda d:sweep(600,240,.18,.5)*env(.18,.001,5),foot=lambda d:thud(.35,75)*1.2,hum=lambda d:fade(np.sin(2*np.pi*60*T(d or 4))*.4+.25*np.sin(2*np.pi*120*T(d or 4)),1.,1.))

def crowd(d,rate,f):
    x=np.zeros(int((d+.2)*SR))
    for i in range(int(d*rate)):
        u=rs.rand()*d;c=filt(noise(.05),f[0],f[1])*env(.05,.0005,8)*(.3+.7*rs.rand());j=int(u*SR);x[j:j+len(c)]+=c[:len(x)-j]
    return fade(x,.2,.6)
def sob(d):
    t=T(d);w=np.maximum(0,np.sin(2*np.pi*2.1*t))**.6;f=620+130*np.sin(2*np.pi*2.1*t)+18*np.sin(2*np.pi*7*t);return fade(np.sin(2*np.pi*np.cumsum(f)/SR+.6*np.sin(2*np.pi*np.cumsum(2*f)/SR))*w*.3)
FX2=dict(alarm=lambda d:np.tile(seq((1046,.09),(0,.04),(1318,.09),(0,.04),(1568,.14),(0,.26)),int((d or 2.6)/.66)+1)[:int((d or 2.6)*SR)]*.5,cry=lambda d:sob(d or 2),sting=lambda d:fade(sum(filt(np.sign(np.sin(2*np.pi*f*T(1.4))),150,1500)*.25 for f in(147,156,220))*np.exp(-T(1.4)*2)),sting2=lambda d:np.concatenate([seq((784,.1),(988,.1)),bell(1175,.7)])*.6,
 thunder=lambda d:fade(np.concatenate([filt(noise(.12),300,7000)*1.1,filt(noise(2.4),30,260)*2.4*np.exp(-T(2.4)*1.5)]),.003,.4),rainy=lambda d:fade(filt(noise(d or 5),1200,9000)*.35+patter(d or 5)[:int((d or 5)*SR)]*.12,.3,.4),blower=lambda d:motor(d or 6,150),buzz=lambda d:np.sign(np.sin(2*np.pi*150*T(.35)))*.35*env(.35,.005,3),squeak=lambda d:squeak(.25,900,1700),drip=lambda d:sweep(700,1500,.09)*env(.09,.002,14)*.8,
 click=lambda d:click(.05),clap=lambda d:thud(.06,900)*.5+1.2*filt(noise(.06),900,7000)*env(.06,.0005,30),bell2=lambda d:np.concatenate([bell(1046,.5)[:int(.35*SR)],bell(784,.9)]),snapshot=lambda d:np.concatenate([click(.04),filt(noise(.07),2000,9000)*.5*env(.07,.002,6),click(.05)*.8]),claps=lambda d:crowd(d or 3,26,(900,5000)),patterfeet=lambda d:crowd(d or 2,14,(150,1200)))
FX.update({k:v for k,v in FX2.items() if k not in FX})
def far(x):return filt(x,250,1500)
ir=np.exp(-T(.9)*7)*filt(noise(.9),200,5000)*.03
off=0;MU=[];V=[]
for s in SC:
    for t,k,g,o in s.aud:
        if k=='vo':
            a,sr=sf.read(o['path']);a=resample_poly(a,2,1)
            w=o['who']
            if o['far']:a=far(a)*1.7;a=a+fftconvolve(a,ir*2.2)[:len(a)]
            elif w=='mic':a=filt(a,300,4200)*1.15;a=np.tanh(a*1.6)/1.4
            elif w=='dusty':tt=np.arange(len(a))/SR;a=filt(a,250,5000)*(.65+.35*np.sign(np.sin(2*np.pi*55*tt)))*1.25
            elif w=='human':a=a+fftconvolve(a,ir*2)[:len(a)];a=filt(a,None,2600)*1.2
            else:a=a+.35*fftconvolve(a,ir)[:len(a)]
            put(vo,a,off+t,g*2.0)
        else:
            x=np.asarray(FX[k](o.get('dur')),dtype=float);x=far(x) if o.get('far') else x;put(fx,x,off+t,g*.75,rs.rand()*.3-.15)
    for t,k in s.mus:MU.append((off+t,k))
    MU.append((off+s.t,'_end'));off+=s.t
# ---- music
m3,M3=[0,3,7],[0,4,7];_c={}
def note(kind,m,d):
    k=(kind,round(m,2),round(d,2))
    if k not in _c:
        f=hz(m);t=T(d)
        if kind=='pizz':x=pluck(f,d)
        elif kind=='vibe':x=(np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*4*t)*np.exp(-t*9))*np.exp(-t*2.4)*(1+.18*np.sin(2*np.pi*5*t))*np.minimum(1,t/.003)
        elif kind=='whis':x=np.sin(2*np.pi*f*t+.9*np.sin(2*np.pi*5.2*t)*np.minimum(1,t/.3))*np.minimum(1,t/.04)*np.minimum(1,(d-t)/.06)+.03*filt(noise(d),2000,6000)
        elif kind=='pad':x=sum(np.sin(2*np.pi*f*r*t+r*9)*a for r,a in[(1,1),(1.004,.8),(2.003,.35),(3,.12)])*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)
        elif kind=='bass':x=bass(f,d)
        elif kind=='keys':x=(np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*8))*np.exp(-t*2.6)*np.minimum(1,t/.004)
        elif kind=='brass':x=filt(np.tanh(2.2*np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)),None,2600)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)*.7
        elif kind=='trem':x=filt(np.sign(np.sin(2*np.pi*f*t))*.5,200,1800)*(.6+.4*np.sin(2*np.pi*11*t))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4)
        _c[k]=x
    return _c[k]
# bpm, progression, lead, lead pattern(s) in chord steps, bass pattern, drums, pad, gain
mn=[(57,m3),(53,M3),(50,m3),(52,M3)];mj=[(60,M3),(57,m3),(53,M3),(55,M3)];jz=[(60,M3),(57,m3),(62,m3),(55,M3)];lo=[(57,m3),(57,m3),(53,M3),(55,M3)]
_=None
ST=dict(sneak=(104,mn,'pizz',[[0,_,1,_,2,1,_,_],[3,_,2,_,1,_,0,_]],'walk',.5,0,.8),tiptoe=(116,[(50,m3),(57,m3),(50,m3),(52,M3)],'pizz',[[0,_,_,1,_,_,2,_],[4,_,3,_,_,1,_,_]],'tip',.35,0,.8),cool=(88,jz,'vibe',[[2,_,_,1,_,0,_,_],[_,3,_,2,_,_,1,_],[4,_,2,_,3,_,_,_]],'walk',.45,.25,.75),
 spooky=(78,[(50,m3),(49,M3),(50,m3),(52,M3)],'vibe',[[0,_,_,_,2,_,_,_],[_,_,1,_,_,_,_,_]],'long',0,.5,.75),chase=(172,mn,'pizz',[[0,1,2,1,3,2,1,2],[2,3,4,3,2,1,0,1]],'drive',1,0,.95),tense=(126,[(50,m3),(50,m3),(53,M3),(52,M3)],'pizz',[[0,0,_,0,0,_,1,_]],'drive',.55,.35,.8),
 warm=(82,mj,'keys',[[0,1,2,3,2,1,_,_],[1,2,3,4,3,_,2,_]],'long',0,.45,.8),lonely=(66,lo,'keys',[[2,_,1,_,0,_,_,_],[3,_,_,2,_,_,_,_]],'long',0,.4,.8),hope=(92,mj,'keys',[[0,1,2,3,4,3,2,1]],'long',.25,.5,.85),silly=(144,mj,'pizz',[[0,_,2,2,1,_,3,_],[4,3,2,_,1,_,0,_]],'oom',.7,0,.8),
 fly=(140,[(60,M3),(55,M3),(57,m3),(53,M3)],'brass',[[0,_,2,_,4,_,3,2],[2,_,4,_,5,_,4,_]],'drive',.9,.5,.8),title=(118,mj,'whis',[[0,_,2,_,4,3,2,_],[5,_,4,_,2,_,0,_]],'walk',.9,.3,1.),finale=(148,[(57,m3),(53,M3),(60,M3),(55,M3)],'brass',[[0,_,0,2,_,2,4,_],[4,_,3,_,2,1,0,_]],'drive',1,.4,.85),
 western=(112,[(57,m3),(57,m3),(55,M3),(52,M3)],'whis',[[0,_,2,_,3,_,2,_],[4,_,_,2,0,_,_,_],[3,_,2,_,1,_,_,_]],'oom',.45,.4,.85),party=(126,mj,'whis',[[0,2,4,2,5,4,2,_],[4,_,2,4,5,_,4,2]],'oom',1,.3,.95),morning=(98,mj,'whis',[[0,_,2,_,4,3,2,_],[5,_,4,_,2,_,_,_],[1,_,2,_,3,_,2,1]],'walk',.45,.35,.75))
def song(k,t0,t1):
    bpm,prog,ld,pats,bs,dr,pad,g=ST[k];e=60/bpm/2;t=t0;n=0;buf=[];last=t1-.02
    while t<last:
        bar=n//8;st=n%8;root,ch=prog[bar%len(prog)];sw=e*.12 if st%2 and dr<.9 else 0;tt=t+sw
        lift=12 if (bar//8)%2 and ld!='brass' else 0;q=pats[(bar+bar//4)%len(pats)][st]
        if bar%16 in(14,15) and ld!='keys':q=None if st>3 else q
        if q is not None:put(mu,note(ld,root+12+ch[q%3]+12*(q//3)+(lift if ld in('pizz','vibe') else 0),{'whis':e*1.7,'brass':e*1.6}.get(ld,1.1)),tt,g*{'pizz':.24,'vibe':.17,'whis':.085,'keys':.16,'brass':.075}[ld],.22*(-1)**n)
        r=root-12 if root>54 else root
        if bs=='walk' and st%2==0:put(mu,note('bass',r+[0,ch[1],7,ch[1]+(0 if st<6 else -1)][st//2],e*1.9),tt,.24*g)
        if bs=='tip' and st in(0,4):put(mu,note('bass',r+(7 if st==4 else 0),.22),tt,.27*g)
        if bs=='long' and st==0:put(mu,note('bass',r,e*7),tt,.2*g)
        if bs=='drive':put(mu,note('bass',r+(12 if st in(3,6) else 0),e*.9),tt,.22*g)
        if bs=='oom':
            if st%4==0:put(mu,note('bass',r+(7 if st==4 else 0),.3),tt,.27*g)
            if st%4==2:[put(mu,note('pizz',root+c,.3),tt,.08*g,-.3) for c in ch]
        if pad and st==0:[put(mu,note('pad',root+c,e*8.6),t,.035*pad*g*2,(-.4,.0,.4)[i]) for i,c in enumerate(ch)]
        if dr:
            if st in((0,4) if dr<.9 else (0,3,4)):put(mu,kick(),tt,.38*dr*g)
            if st in(2,6):put(mu,clap(),tt,.14*dr*g)
            put(mu,hat(),tt,(.10 if st%2 else .05)*g*min(1,dr+.3),.3)
        t+=e;n+=1
for i,(t,k) in enumerate(MU):
    if k in('stop','_end'):continue
    j=i+1
    while MU[j][1]=='_end' and j+1<len(MU) and MU[j+1][0]<=MU[j][0]+.01:j+=1
    t1=min(x[0] for x in MU[i+1:]);n0,n1=int(t*SR),int(t1*SR);keep=mu[n1:].copy() if 0 else None
    song(k,t+.02,t1)
    f=min(int(.25*SR),max(1,n1-n0));mu[n1-f:n1]*=np.linspace(1,.0,f)[:,None].astype(np.float32);mu[n1:n1+6*SR]=0
e=np.abs(vo).max(1);h=480;e=e[:len(e)//h*h].reshape(-1,h).max(1);k=np.ones(30)/30;e=np.clip(np.convolve(np.minimum(1,e*6),k,'same')*1.3,0,1);e=np.repeat(e,h);e=np.concatenate([e,np.zeros(N-len(e))]).astype(np.float32)[:,None]
x=np.tanh(.62*(mu*.62*(1-.55*e)+fx*(1-.4*e)*.85+vo*1.25)*1.0)[:int(TOT*SR)]
sf.write(f'out/{MOD}.wav',x,SR);print('audio',TOT/60,'min  peak',abs(x).max(),'rms vo/mu/fx',[round(float(np.sqrt((b**2).mean())),4) for b in(vo,mu,fx)])
