import numpy as np, soundfile as sf, subprocess
from scipy.signal import resample_poly, butter, sosfilt, fftconvolve
import tl
SR=48000; rng=np.random.default_rng(21)
IT,SH,EV,SE,TOT=tl.build(); N=int((TOT+.5)*SR); S={n:t for n,t,_ in SE}
def T(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def noise(d): return rng.normal(0,1,int(d*SR))
def f(m): return 440*2**((m-69)/12)
def at_(x,a=.004): n=int(a*SR); x[:n]*=np.linspace(0,1,n); return x
def add(buf,x,t,g=1,pan=0):
    i=int(t*SR); 
    if i<0 or i>=len(buf): return
    x=x[:len(buf)-i]; buf[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.2; buf[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.2
# instruments
_c={}
def memo(fn):
    def w(*a):
        k=(fn.__name__,)+a
        if k not in _c: _c[k]=fn(*a)
        return _c[k]
    return w
@memo
def vibe(m,d): t=T(d+.8); q=f(m); return at_((np.sin(2*np.pi*q*t)+.35*np.sin(2*np.pi*4*q*t)*np.exp(-t*7))*np.exp(-t*2.2)*(1+.12*np.sin(2*np.pi*5.2*t)))*.5
@memo
def bass(m,d): t=T(d+.15); q=f(m); return at_((np.sin(2*np.pi*q*t)+.5*np.sin(4*np.pi*q*t)*np.exp(-t*6)+.2*np.sin(6*np.pi*q*t)*np.exp(-t*12))*np.exp(-t*2.6)*np.clip((d+.15-t)/.08,0,1))*.8
@memo
def brass(m,d):
    t=T(d+.12); q=f(m); x=sum(np.sin(2*np.pi*q*k*t+.3*k)/k*np.exp(-max(0,k-3)*.18) for k in range(1,12)); e=np.clip(t/.03,0,1)*np.clip((d+.12-t)/.1,0,1)*(.75+.25*np.exp(-t*6)); return lp(x*e,3200)*.3
@memo
def ep(m,d): t=T(d+1.2); q=f(m); return at_(np.sin(2*np.pi*q*t+1.1*np.exp(-t*3)*np.sin(2*np.pi*q*t))*np.exp(-t*1.7))*.5
@memo
def hat(o): return hp(noise(.25 if o else .06),7000)*np.exp(-T(.25 if o else .06)*(14 if o else 70))*.25
@memo
def brush(): x=bp(noise(.18),900,6000); return at_(x*np.exp(-T(.18)*18),.01)*.4
@memo
def kick(): t=T(.28); return np.sin(2*np.pi*(48*t+ (110-48)/28*(1-np.exp(-28*t))))*np.exp(-t*13)*.9
@memo
def tick(h): t=T(.05); return np.sin(2*np.pi*(1900 if h else 1400)*t)*np.exp(-t*110)*.6
CHD=[(0,4,7,11),(9,12,16,19),(2,5,9,12),(7,11,14,17)] # Cmaj7 Am7 Dm7 G7
def lounge(d,key=60,bpm=108,lead=False):
    b=np.zeros((int((d+2)*SR),2)); q=60/bpm; n=int(d/q)+1; sw=q*.64; r=np.random.default_rng(int(d*10))
    for i in range(n):
        t=i*q; c=CHD[(i//4)%4]; bar=i%4
        w=[c[0],c[2],c[1],c[2]-12][bar]; add(b,bass(key-24+w%24,q*.85),t,.55)
        add(b,hat(0),t+(sw if bar%2 else 0)*0,.30,.3); 
        if bar%2: add(b,brush(),t,.55,-.2); add(b,hat(0),t+sw,.35,.3)
        if bar==0: add(b,kick(),t,.35)
        if bar in(0,) or (bar==2 and (i//4)%2): 
            for k,x in enumerate(c): add(b,vibe(key+x-(12 if x>12 else 0),q*1.4),t+(sw if bar==2 else 0),.12,-.3+.2*k)
        if lead and r.random()<.7: x=c[r.integers(0,4)]+12; add(b,vibe(key+x,q),t+(sw if r.random()<.5 else 0),.2,.25)
    return b
MEL=[(0,72,.5),(.5,76,.5),(1,79,1),(2,81,.5),(2.5,79,.5),(3,76,1),(4,77,.5),(4.5,81,.5),(5,84,1),(6,83,.5),(6.5,81,.5),(7,79,1),(8,72,.5),(8.5,76,.5),(9,79,1),(10,84,1),(11,86,1),(12,88,2.5)]
def theme(d,bpm=126):
    b=lounge(d,60,bpm); q=60/bpm; L=16*q; k=0
    while k*L<d-1:
        for t,m,l in MEL:
            for dm,g in((0,.4),(-5 if m%12 in(0,7) else -4,.22),(-12,.2)): 
                if k*L+t*q<d-.3: add(b,brass(m+dm-0,l*q*.85),k*L+t*q,g,-.1)
        k+=1
    return b
def tension(d,bpm=120,root=38,rise=True):
    b=np.zeros((int((d+2)*SR),2)); q=60/bpm/2; n=int(d/q)
    for i in range(n):
        g=(.5+.5*i/max(1,n)) if rise else .7; add(b,bass(root+[0,0,12,0,3,0,12,1][i%8],q*.7),i*q,.42*g); 
        if i%2==0: add(b,tick(i%4==0),i*q,.22*g,.2)
        if i%4==0: add(b,kick(),i*q,.4*g)
    return b
def blue(d,key=57,bpm=84):
    b=np.zeros((int((d+2)*SR),2)); q=60/bpm/2; ch=[(0,7,12,16),(5,9,12,19),(-3,4,9,16),(-5,2,11,14)]
    for i in range(int(d/q)):
        c=ch[(i//8)%4]; 
        if i%8==0: add(b,ep(key-12+c[0],q*7),i*q,.35)
        if (i*5)%8 in(0,1,3,6): add(b,ep(key+c[[0,2,1,3,2,1,3,2][i%8]],q),i*q,.22,.35*np.sin(i))
        if i%4==2: add(b,brush(),i*q,.16)
    return b
def drone(d,root=33):
    t=T(d+2); x=sum(np.sin(2*np.pi*f(root+k)*t*(1+.0015*j))/(1+j) for j,k in enumerate([0,7,12,15,19])); x=lp(x,700)*(.7+.3*np.sin(2*np.pi*.11*t)); b=np.stack([x,np.roll(x,900)],1)*.16
    for i in range(int(d/2.4)): add(b,anvil(i%3),i*2.4+.8,.10,.4*(-1)**i)
    return b
# sfx
def anvil(v=0): t=T(1.4); return at_(sum(np.sin(2*np.pi*q*(1+.04*v)*t)*np.exp(-t*k)*g for q,k,g in((830,4,1),(1376,5,.7),(2210,7,.6),(3340,9,.4),(5120,14,.3)))*.35+hp(noise(1.4),3000)*np.exp(-t*90)*.3,.001)
def clank(): return at_(anvil(rng.integers(0,5))[:int(.5*SR)]*np.exp(-T(.5)*7)*.7,.001)
def whoosh(d=.45): t=T(d); x=noise(d); e=np.sin(np.pi*t/d)**2; return bp(x,400,3800)*e*.6
def ding(m=84): t=T(1.3); return at_(sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-t*(3+k))/k for k in(1,2,3))*.4)
def good(): b=np.zeros(int(1.6*SR)); [b.__setitem__(slice(int(i*.09*SR),int(i*.09*SR)+len(ding(m))),b[int(i*.09*SR):int(i*.09*SR)+len(ding(m))]+ding(m)[:len(b)-int(i*.09*SR)]) for i,m in enumerate((79,84,88))]; return b
def bad(): t=T(.7); return at_(lp(np.sign(np.sin(2*np.pi*110*t))+np.sign(np.sin(2*np.pi*116.5*t)),900)*np.clip((.7-t)/.1,0,1)*.22)
def thud(): t=T(.6); return at_(np.sin(2*np.pi*(40*t+4*(1-np.exp(-20*t))))*np.exp(-t*8)+lp(noise(.6),500)*np.exp(-t*25)*.6)*.9
def snap(): t=T(1.8); return (hp(noise(1.8),1500)*np.exp(-t*60)*1.1+anvil(3).copy().__class__(0) if 0 else hp(noise(1.8),1500)*np.exp(-t*60)*1.1)+np.pad(anvil(2),(0,int(.4*SR)+5))[:len(t)]*1.1+np.pad(thud(),(0,2*SR))[:len(t)]*.9
def hiss(d=1.3): t=T(d); return hp(noise(d),2500)*np.exp(-t*2.6)*np.clip(t/.03,0,1)*.35
def roll(d): 
    b=np.zeros(int((d+.3)*SR)); t=0
    while t<d: x=lp(noise(.07),1800)*np.exp(-T(.07)*45); i=int(t*SR); b[i:i+len(x)]+=x*(.25+.6*t/d); t+=.042
    return b
def clap(d,dens=230):
    b=np.zeros((int((d+.5)*SR),2)); 
    for t in rng.uniform(0,d,int(d*dens)):
        e=min(1,t/.25)*min(1,(d-t)/(d*.55)); x=bp(noise(.03),700,4200)*np.exp(-T(.03)*130); add(b,x,t,e*rng.uniform(.2,.7),rng.uniform(-.8,.8))
    return b
def gasp(): t=T(.8); return bp(noise(.8),500,2600)*np.sin(np.pi*np.clip(t/.8,0,1))**2*.35

@memo
def rim(): t=T(.09); return at_((np.sin(2*np.pi*820*t)+.6*np.sin(2*np.pi*1730*t))*np.exp(-t*70)+bp(noise(.09),1500,6000)*np.exp(-t*60)*.6,.001)*.5
@memo
def pluck(m): t=T(1.1); q=f(m); return at_(sum(np.sin(2*np.pi*q*k*t)*np.exp(-t*(3+2.2*k))/k for k in(1,2,3,4)),.002)*.45
def lofi(d,key=57,bpm=78,v=0):
    """dusty minor-key film-room groove"""
    b=np.zeros((int((d+2)*SR),2)); q=60/bpm; PR=[[(0,3,7,10,14),(5,9,12,15,19),(-2,2,5,9,12),(3,7,10,14,17)],[(0,3,7,10,14),(-4,0,3,7,10),(5,8,12,15,19),(7,10,14,17,20)],[(3,7,10,14,17),(2,5,8,12,15),(0,3,7,10,14),(5,8,12,15,19)]][v%3]; r=np.random.default_rng(100+v+int(d)); mot=[r.integers(0,5) for _ in range(6)]; mt=sorted(r.choice(np.arange(16),6,replace=False)/2)
    for i in range(int(d/q)+1):
        t=i*q; c=PR[(i//4)%4]; k=i%4; s=q*.58
        if k in(0,2): add(b,kick(),t,.5)
        if k==0 or (k==2 and i%8==6): add(b,kick(),t+s if k else t+q*1.0+s,.28)
        if k in(1,3): add(b,rim(),t,.5,.1); add(b,brush(),t,.35,-.1)
        add(b,hat(0),t,.22,.35); add(b,hat(0),t+s,.32,.35)
        if k==0:
            for j,x in enumerate(c): add(b,ep(key-(12 if j==0 else 0)+x,q*3),t+j*.018,.17,-.3+.15*j)
            add(b,bass(key-24+c[0],q*1.4),t,.6)
        if k==2: add(b,bass(key-24+c[0]+(7 if i%8<4 else 12)-(12 if c[0]>4 else 0),q*.9),t+s*0,.42)
        if i%8==0 and (i//8)%2==(v%2):
            for m,o in zip(mot,mt): add(b,pluck(key+12+c[m]),t+o*q,.2,.3)
    return b
def ticker(d,root=45):
    b=np.zeros((int((d+2)*SR),2)); 
    for i in range(int(d*2)): add(b,tick(i%2==0),i*.5,.35,.15*(-1)**i); 
    for i in range(int(d*2)): add(b,bass(root-12+[0,0,3,0,-1,0,3,5][i%8],.35),i*.5,.38)
    t=T(d+1); x=sum(np.sin(2*np.pi*f(root+k)*t*(1+.002*j)) for j,k in enumerate((12,15,18)))*.05*np.clip(t/d,0,1); b[:len(x)]+=x[:,None]; return b
def sting(d=4.6):
    b=np.zeros((int((d+2)*SR),2))
    for t,ms in((0,(45,52,57)),(.5,(45,52,60)),(1.0,(50,57,65)),(1.6,(52,59,64,68,74))):
        for m in ms: add(b,brass(m,.4 if t<1.5 else 2.2),t,.4); 
        add(b,kick(),t,.8); add(b,rim(),t,.6)
    for i in range(12): add(b,pluck(69+[0,3,7,10,12,15,19,22,24,19,15,12][i]),1.7+i*.13,.35,-.5+i*.09)
    return b
def wood(cap=0):
    t=T(.16); x=np.sin(2*np.pi*310*t)*np.exp(-t*55)+.7*np.sin(2*np.pi*720*t)*np.exp(-t*80)+bp(noise(.16),900,5000)*np.exp(-t*140)*.7
    return at_(x if not cap else x*1.1+np.pad(x[:-1400],(1400,0))*.7,.001)*.9
def clunk(): t=T(.5); return at_(thud()[:len(t)]*.7+bp(noise(.5),600,3500)*np.exp(-t*40)*.8,.001)
def tapehiss(d): t=T(d); return hp(noise(d),3000)*np.sin(np.pi*t/d)*.05

@memo
def pul(m,d,w=.25): t=T(d+.06); q=f(m); x=np.sign(((q*t)%1)-w)*.5; x=lp(x,3600); return at_(x*np.exp(-t*2.4)*np.clip((d+.06-t)/.05,0,1),.004)*.5
@memo
def tri(m,d): t=T(d+.05); q=f(m); return at_(lp(2*np.abs(2*((q*t)%1)-1)-1,1500)*np.clip((d+.05-t)/.04,0,1),.004)*.7
@memo
def sn(): return bp(noise(.13),1200,7000)*np.exp(-T(.13)*30)*.5
PG=[[(0,4,7,11),(9,12,16,19),(5,9,12,16),(7,11,14,17)],[(0,3,7,10),(8,12,15,19),(3,7,10,14),(10,14,17,20)],[(2,5,9,12),(7,11,14,17),(0,4,7,11),(9,13,16,19)]]
def chip(d,key=60,bpm=100,v=0,lead=True,dr=True):
    b=np.zeros((int((d+2)*SR),2)); q=60/bpm/2; r=np.random.default_rng(300+v*17+int(key)); P=PG[v%3]; mo=[(int(r.integers(0,4)),int(r.integers(0,2))) for _ in range(16)]; on=r.random(16)<.55; on[0]=True
    for i in range(int(d/q)+1):
        t=i*q; c=P[(i//8)%4]; k=i%8
        if k in(0,3,6): add(b,tri(key-24+c[0]+(12 if k==6 else 0),q*(1.6 if k!=6 else .9)),t,.5)
        add(b,pul(key-12+c[[0,2,1,3,2,1,3,2][k]],q*.5,.5),t,.09,.45*(-1)**i)
        if dr:
            if k in(0,5): add(b,kick(),t,.5)
            if k==4: add(b,sn(),t,.5)
            add(b,hat(0),t,.25 if k%2 else .14,.3)
        if lead and (i//32)%2==1 and on[i%16]: n,o=mo[i%16]; add(b,pul(key+c[n]+12*o,q*.95),t,.17,-.2); add(b,pul(key+c[n]+12*o,q*.8),t+q*1.5,.05,.4)
    return b
def looper(d,key=52,bpm=112):
    b=np.zeros((int((d+2)*SR),2)); q=60/bpm/2; S_=[0,0,7,0,8,7,3,2]
    for i in range(int(d/q)): add(b,tri(key-12+S_[i%8],q*.8),i*q,.5); (i%2==0) and add(b,pul(key+12+S_[(i*3)%8],q*.5,.5),i*q,.12,.3); (i%4==0) and add(b,kick(),i*q,.45); add(b,hat(0),i*q,.14,-.3)
    return b
def blip(m=84,d=.05): return pul(m,d,.5)[:int((d+.05)*SR)]*.8
def drop(): t=T(.5); return at_(lp(np.sign(np.sin(2*np.pi*(700*t-620*t*t))),2500)*np.exp(-t*4)*.35)
def win(): 
    b=np.zeros(int(1.5*SR)); 
    for i,m in enumerate((72,76,79,84,88,91)): x=pul(m,.3); j=int(i*.08*SR); b[j:j+len(x)]+=x*.8
    return b
def fan_():
    b=np.zeros((int(5*SR),2)); 
    for t,m,l in((0,67,.2),(.2,72,.2),(.4,76,.2),(.6,79,.5),(1.1,77,.2),(1.3,81,.2),(1.5,84,.9),(2.4,83,.25),(2.65,84,.25),(2.9,88,1.4)): add(b,pul(m,l),t,.4,-.15); add(b,pul(m-5,l,.5),t,.2,.25); add(b,tri(m-24,l),t,.5)
    for i in range(20): add(b,sn() if i%4==2 else hat(0),i*.2,.5); (i%4==0) and add(b,kick(),i*.2,.6)
    return b

@memo
def pad(ms,d):
    t=T(d+1.5); e=np.clip(t/1.6,0,1)*np.clip((d+1.5-t)/1.5,0,1); L=sum(np.sin(2*np.pi*f(m)*t*(1-.0012)+i)+.4*np.sin(4*np.pi*f(m)*t) for i,m in enumerate(ms)); R=sum(np.sin(2*np.pi*f(m)*t*(1+.0012)+i*2)+.4*np.sin(4*np.pi*f(m)*t) for i,m in enumerate(ms)); return np.stack([L,R],1)*e[:,None]*.05
def addst(b,x,t,g=1):
    i=int(t*SR); x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
NCH=dict(night=[(45,52,60,64),(41,48,57,64),(48,55,64,71),(43,50,59,69)],cosy=[(48,55,64,71),(45,55,60,64),(41,57,60,64),(43,53,59,62)],worry=[(45,52,60,63),(44,51,59,63),(41,48,56,63),(40,47,56,62)],lift=[(41,53,60,69),(43,55,62,71),(45,57,64,72),(48,55,67,76)])
def orbit(d,mood='night',bpm=76,pulse=0,arp=1,seed=0):
    b=np.zeros((int((d+4)*SR),2)); q=60/bpm; bar=q*4; P=NCH[mood]; r=np.random.default_rng(seed+5); mot=[(int(r.integers(0,4)),int(r.integers(1,3))) for _ in range(16)]; on=r.random(16)<.42; on[0]=True
    for k in range(int(d/bar)+1):
        c=P[k%4]; t=k*bar; addst(b,pad(c,bar),t,1.0); add(b,bass(c[0]-12,q*2.4),t,.4)
        if pulse:
            for i in range(8): add(b,bass(c[0]-12+(12 if i%4==3 else 0),q*.4),t+i*q/2,.26*pulse); add(b,hat(0),t+i*q/2,.22*pulse,.25)
            add(b,kick(),t,.45*pulse); add(b,kick(),t+2.5*q,.35*pulse); add(b,rim(),t+2*q,.3*pulse)
        if arp:
            for i in range(16):
                if on[i]: n,o=mot[(i+k*(k%2))%16]; add(b,ep(c[n]+12*o,q),t+i*q/4*1.0,.13*arp,.5*np.sin(i*1.3))
            if k%2: add(b,vibe(c[2]+12,q*2),t+q*2,.10,-.35); add(b,vibe(c[3]+12,q*2),t+q*3,.09,.35)
    return b
def alarm(n=3):
    b=np.zeros(int((n*.42+.5)*SR))
    for i in range(n):
        for z,m in((0,81),(.16,76)): x=pul(m,.13,.5)*.8; j=int((i*.42+z)*SR); b[j:j+len(x)]+=x
    return b
def servo(d=.8,a=90,z=150): t=T(d); ph=np.cumsum(a+(z-a)*t/d)/SR; return lp(np.sign(np.sin(2*np.pi*ph)),900)*np.sin(np.pi*t/d)**.5*.12+bp(noise(d),600,2600)*np.sin(np.pi*t/d)*.05
def gloop(): t=T(.4); return at_(np.sin(2*np.pi*np.cumsum(180+420*t/.4)/SR)*np.exp(-t*7))*.5
def stamp(): return clunk()*1.1
def ice(d=1.2):
    b=np.zeros(int((d+1.5)*SR)); 
    for i in range(14): x=anvil(0)[:int(.4*SR)]*np.exp(-T(.4)*14); q=int(rng.uniform(0,d)*SR); b[q:q+len(x)]+=resample_poly(x,1,2)[:len(x)].copy().repeat(1)*rng.uniform(.1,.35) if False else np.pad(resample_poly(x,1,2),(0,len(x)-len(resample_poly(x,1,2))))*rng.uniform(.1,.35)
    return b
def hug(): return bp(noise(.6),300,1800)*np.sin(np.pi*T(.6)/.6)**2*.3
if __name__=='__main__':
    vo=np.zeros((N,2)); mu=np.zeros((N,2)); fx=np.zeros((N,2)); E=EV; PAN=dict(oduya=-.1,finn=.1,nine=0,pell=.05); ho=[(t,s) for t,s in SH if s[0] in('helmet','waiting')]; 
    def shot(t):
        c=None
        for a,s in SH:
            if a<=t+1e-3: c=s
        return c
    for i in IT:
        a,sr=sf.read(i['f']); a=resample_poly(a,2,1); a=hp(a,75); a=a+.12*hp(a,3500); s=shot(i['t0'])[0]; out=E['airlock']<=i['t0']<E['g2'] or s=='helmet'
        if i['who']=='pell' or (i['who']!='nine' and out): r0=np.sqrt(np.mean(a**2)); a=np.tanh(bp(a,230,4200)*2.6)*.45; a*=r0/np.sqrt(np.mean(a**2)); a=a+hp(noise(len(a)/SR+.01),2500)[:len(a)]*.0025; add(fx,blip(88,.03),i['t0']-.07,.25)
        if i['who']=='nine': x=np.zeros(len(a)); k=int(.011*SR); x[k:]=a[:-k]; a=a+.28*x
        add(vo,a,i['t0'],1.0,PAN[i['who']])
    def bed(b,t0,t1,g,fi=.5,fo=1.0):
        n=int((t1-t0)*SR); x=b[:n].copy(); a=int(fi*SR); o=int(fo*SR); x[:a]*=np.linspace(0,1,a)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; i=int(max(0,t0)*SR); m=min(n,len(x),N-i); mu[i:i+m]+=x[:m]*g
    def seg(a,b,m,g=.9,**k): a=E.get(a,a); b=E.get(b,b); bed(orbit(b-a+.6,m,**k),a,b+.5,g)
    seg('alarms','back','worry',bpm=96,pulse=.8,seed=1); seg('back','title','night',seed=2); seg('title','sw1','lift',1.5,bpm=92,pulse=.9,seed=3)
    seg('sw1','lt1','cosy',bpm=80,seed=4); seg('lt1','hatch1','night',.7,arp=.5,seed=5); seg('hatch1','hatch_warm','night',bpm=84,pulse=.5,seed=6); seg('hatch_warm','drip1','cosy',bpm=80,seed=7)
    seg('drip1','ol1','cosy',bpm=74,seed=8); seg('ol1','cam1','night',seed=9); seg('cam1','ol2','cosy',bpm=86,pulse=.4,seed=10); seg('ol2','bat1','night',arp=.7,seed=11); seg('bat1','map1','cosy',bpm=88,pulse=.5,seed=12); seg('map1','guess','night',bpm=80,pulse=.3,seed=13)
    bed(ticker(E['bas1']-E['guess'],45),E['guess'],E['bas1'],.8,.05,.2); seg('bas1','wires','worry',.8,bpm=66,seed=14); seg('wires','swap','cosy',bpm=92,pulse=.5,seed=15); seg('swap','clock4','lift',bpm=100,pulse=.8,seed=16)
    bed(ticker(E['allback']-E['clock4'],43),E['clock4'],E['allback'],.8,.1,.1); seg('allback','showme','worry',bpm=70,arp=.6,seed=17); seg('showme','recap','night',bpm=80,pulse=.4,seed=18); seg('recap','jk1','lift',.8,bpm=84,pulse=.5,seed=19); seg('jk1','th1','cosy',bpm=86,pulse=.5,seed=20)
    seg('th1','loop1','worry',bpm=92,pulse=.7,seed=21); seg('loop1','al6b','night',bpm=86,pulse=.4,seed=22); seg('al6b','gr2','worry',.6,bpm=60,arp=.4,seed=23); seg('gr2','airlock','night',bpm=96,pulse=.7,seed=24)
    seg('airlock','sp1','worry',.8,bpm=88,pulse=.5,seed=25); seg('sp1','sp2','lift',1.0,bpm=66,seed=26); seg('sp2','wedge','worry',bpm=104,pulse=.9,seed=27); seg('wedge','g1','lift',bpm=104,pulse=.8,seed=28); bed(drone(E['g2']-E['g1'],33),E['g1'],E['g2'],.4)
    seg('g2','clr','lift',1.1,bpm=96,pulse=.7,seed=29); seg('clr','tk6','cosy',bpm=92,pulse=.5,seed=30); seg('tk6','mpe','night',.8,bpm=72,seed=31); seg('mpe','knock','lift',.9,bpm=84,pulse=.4,seed=32); seg('knock2',TOT,'cosy',1.2,bpm=100,pulse=.8,seed=33)
    def x(n,s,g=1,o=0,p=0): add(fx,s,(E[n] if isinstance(n,str) else n)+o,g,p)
    for n,k in(('alarms',4),('al2',2),('allback',4)): x(n,alarm(k),.5)
    L=next(i for i in IT if i['cap'].startswith('Hatch. Off')); [x(L['t0']+(L['t1']-L['t0'])*(i+.6)/4,clunk(),.5) for i in range(4)]; x('al_off5',clunk(),.5,.6); x('al6',alarm(1),.35,.3); x('al6b',alarm(2),.35)
    x('back',roll(2.2),.3,.4); x('title',thud(),.9,.3); x('title',thud(),.7,.9); [x('title',ding(72+[0,3,7,10,12,15][i]),.3,1.5+i*.2) for i in range(6)]
    for n in('bk1','bk2'): x(n,ding(79),.25,1.2)
    x('drw1',wood(),.6,.8); x('hatch1',servo(),1); [x('hatch_try',clunk(),.8,.18+i*.37) for i in range(4)]; x('hatch_warm',hiss(2.4),.5); x('hatch_ok',servo(.7),1,1.0); x('hatch_ok',thud(),.9,1.65); x('clr_h',servo(.9),1,.5); x('clr_h',thud(),.8,1.4)
    for t,s in SH:
        if s[0]=='ticket': x(t,whoosh(.3),.4); (t!=E['tk0b']) and x(t,stamp(),.8,.35+.6*1.25+.1)
        if s[0] in('sealdiag','map','wires','recap','thermo','loop','swapdiag','feelwall','boltdiag','glass','camview','gauge','mapend','drawer','reading','jackettest'): x(t,whoosh(.35),.35,-.05)
        if s[0]=='nineeye': x(t,blip(91,.05),.25)
        if s[0]=='thermo': x(t,ice(),.8)
    [x('sd1',gloop(),.5,.7+5.2*i) for i in range(2)]; x('lt1',stamp(),.5,2.4); x('drip1',gloop(),.8,.3); x('drip1',gloop(),.6,1.6); x('drip2',gloop(),.5,.6); x('wipe',hug(),1.2,.4); x('wipe',hug(),1.0,1.0); x('breath',hiss(2),.3,.3); x('ol1',bp(noise(3.2),1500,5000)*.06*np.abs(np.sin(T(3.2)*9)),1,1.4); x('ol2',gloop(),.7,1.0); x('ol2',bad(),.35,2.4)
    x('cam1',ice(1.6),1); x('cam1',bad(),.35,1.8); x('cam_fan',bp(noise(4),200,1500)*np.clip(T(4)/.4,0,1)*np.clip((4-T(4))/.6,0,1)*(1+.4*np.sin(T(4)*130))*.12,1,.2); x('cam_fan',good(),.35,3.4); x('clr_c',good(),.35,1.4); x('bat1',drop(),.6,2.4)
    P=next(i for i in IT if i['cap'].startswith('Hatch. Drip. Camera. Battery.')); [x(P['t0']+(P['t1']-P['t0'])*i/4.3+.12,wood(1),.8) for i in range(4)]
    P=next(i for i in IT if i['cap'].startswith('Hatch. Drip. Camera. Battery. Kevin')); [x(P['t0']+(P['t1']-P['t0'])*i/5.4+.12,wood(1),.6) for i in range(5)]
    x('map_line',whoosh(1.2),.6); x('map_line',good(),.5,1.35); x('clues',whoosh(.3),.3); x('bas1',np.pad(drop(),(0,10)),.4,.4); x('wires2',ding(72),.3,3.4); x('swap',whoosh(1.2),.5,.2); x('swap',whoosh(1.2),.5,1.5); x('swap',clunk(),.9,2.9); x('swap_in',win(),.35,1.5); x('bat_dead',drop(),.8); x('swapdiag' if 'swapdiag' in E else 'swd',drop(),.5,3.8)
    x('hand',ice(1.5),1,3.0); [x(n,ice(.6),.8,.4) for n in('rc_a','rc_c','rc_d')]; x('rc_b',ice(1.2),.8,.6); x('jk1',hug(),1.5,.2); x('jk1',hug(),1.2,1.0); x('jt2',win(),.4,-.9); x('th2',snap(),.35,5.2); x('th3',stamp(),.6)
    q=next(i for i in IT if i['cap'].startswith('Warm. Warm')); [x('fw2',ding([72,72,72,65][i]),.4,(q['t1']-q['t0'])*i/4) for i in range(4)]; x('loop4',ice(1),.8); x('pump',servo(2.6,60,260),1.6); x('pump2',bad(),.35,3.4)
    x('airlock',hiss(3.6),.9,.3); x('airlock',servo(1.2),.8); x('clip1',clunk(),1,1.2); x('push',servo(3.6,40,70),1,.6); x('spring',whoosh(.8),.8,.2); x('spring',thud(),.9,1.15); x('wedge',whoosh(1.0),.7,.4); x('wedge',clunk(),1,2.1); x('wedge',good(),.5,3.2); [x('g4',ding(m),.4,i*.75) for i,m in enumerate((72,76,79))]; x('g4',win(),.45,2.4)
    [x('clr',ding(72+[0,2,4,7,9][i]),.35,1.5+i*.35) for i in range(5)]; x('clr_b',ding(84),.3,3.4); x('clr_bt',win(),.3,1.5); x('bd2',clunk(),.7,2.6); [x('mpe2',ding(m),.25,.1+i*.9) for i,m in enumerate((72,76,79))]
    [x('knock',thud(),1.0,o) for o in(.3,.7,1.1,1.9,2.2)]; x('tk7',alarm(1),.4,1.6); x('end',good(),.4,.3)
    hum=lp(noise(30),160); hum/=np.abs(hum).max(); k=int(np.ceil(N/len(hum))); h=np.tile(hum,k)[:N]*.035; h[int(E['sp1']*SR):int(E['g2']*SR)]*=.25; fx+=h[:,None]
    # small room for sfx
    ir=noise(.7)*np.exp(-T(.7)*8); ir=lp(hp(ir,200),5000); ir/=np.sqrt((ir**2).sum()); wet=np.stack([fftconvolve(fx[:,k],np.roll(ir,k*131))[:N] for k in(0,1)],1); fx=fx+.22*wet
    # duck
    env=np.abs(vo).max(1); k=int(.02*SR); env=env[:N//k*k].reshape(-1,k).max(1); act=(env>.02).astype(float); a=np.zeros_like(act); v=0
    look=np.maximum(act,np.roll(act,-8))
    for i,q in enumerate(look): v+= (q-v)*(.25 if q>v else .045); a[i]=v
    g=np.interp(np.arange(N),np.arange(len(a))*k,1-.68*a); mix=vo*1.0+mu*.62*g[:,None]+fx*.5*(.45+.55*g[:,None])
    mix=np.tanh(mix*1.0); sf.write('mix.wav',mix*.9,SR,subtype='PCM_16'); print('vo rms',20*np.log10(np.sqrt(np.mean(vo[vo.any(1)]**2))),'mu',20*np.log10(np.sqrt(np.mean((mu*.62)**2))),'peak',np.abs(mix).max())
    r=subprocess.run('ffmpeg -y -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | tail -12',shell=True,capture_output=True,text=True).stdout
    import json,re; j=json.loads(r[r.index('{'):r.rindex('}')+1]); print(j)
    subprocess.run(f"ffmpeg -y -loglevel error -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true -ar 48000 final.wav",shell=True,check=True)
