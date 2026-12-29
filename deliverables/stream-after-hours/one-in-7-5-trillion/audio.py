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

def cn(): t=T(.5); return at_((np.sin(2*np.pi*3100*t)+.7*np.sin(2*np.pi*4650*t)+.4*np.sin(2*np.pi*6900*t))*np.exp(-t*11),.001)*.3
def coinspin(d=.8): 
    t=T(d); return np.sin(2*np.pi*2600*t)*(.5+.5*np.sin(2*np.pi*24*t))*np.exp(-t*3)*.18
def dicer():
    b=np.zeros(int(.8*SR))
    for z in(0,.11,.2,.27,.32): x=wood(); k=int(z*SR); b[k:k+len(x)]+=x[:len(b)-k]*(1-z*1.6)
    return b
if __name__=='__main__':
    vo=np.zeros((N,2)); mu=np.zeros((N,2)); fx=np.zeros((N,2)); PAN=dict(vee=-.07,gus=.09); E=EV
    for i in IT:
        a,sr=sf.read(i['f']); a=resample_poly(a,2,1); a=hp(a,75); a=a+.12*hp(a,3500); add(vo,a,i['t0'],1.0,PAN[i['who']])
    def bed(b,t0,t1,g,fi=.4,fo=.8):
        n=int((t1-t0)*SR); x=b[:n].copy(); a=int(fi*SR); o=int(fo*SR); x[:a]*=np.linspace(0,1,a)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; i=int(t0*SR); m=min(n,len(x),N-i); mu[i:i+m]+=x[:m]*g
    def seg(a,b,key,bpm,v,g=.5,**k): a=E.get(a,a); b=E.get(b,b); bed(chip(b-a+.2,key,bpm,v,**k),a,b,g)
    def loop(a,b,k,bpm,g=.5): bed(looper(E.get(b,b)-E.get(a,a)+.2,k,bpm),E.get(a,a),E.get(b,b),g)
    def lo(a,b,key,bpm,v,g=.55): bed(lofi(E.get(b,b)-E.get(a,a)+.2,key,bpm,v),E.get(a,a),E.get(b,b),g)
    lo('coin1','title',57,84,0); bed(sting(),E['title'],E['title']+4.8,.9,.01,.7); seg('race1','items1',64,126,0); lo('items1','rows1',59,88,1); seg('rows1','rowswait',62,100,2); bed(ticker(5,45),E['rowswait'],E['rows3'],.8,.05,.2); seg('rows3','count1',60,96,2)
    lo('count1','tr1',55,80,2); seg('tr1','tw1',57,94,1); seg('tw1','hist1',62,112,0); seg('hist1','pick',60,104,2); loop('pick','pickwait',50,112); bed(ticker(5,45),E['pickwait'],E['mach1'],.8,.05,.2); loop('mach1','mach4',52,126); loop('mach4','mach5',55,126); lo('mach5','dart1',57,82,0)
    seg('dart1','cf1',65,112,0); seg('cf1','st1',62,108,2); seg('st1','ss1',60,112,0); loop('ss1','ss3',53,118); seg('ss3','wd1',60,96,2); seg('wd1','wh1',64,116,1); bed(ticker(E['wh2']-E['wh1'],43),E['wh1'],E['wh2'],.7,.1,.2); seg('wh2','left1',62,100,2); bed(drone(E['ns1']-E['left1'],33),E['left1'],E['ns1'],.45)
    lo('ns1','sc1',56,80,1); loop('sc1','rep1',50,116,.45); lo('rep1','rp1',55,76,2); seg('rp1','st9',60,98,1); lo('st9','dc1',58,84,0); seg('dc1','dcwait',62,108,0); bed(ticker(5,45),E['dcwait'],E['dc3'],.8,.05,.2); lo('dc3','may1',57,80,1); bed(drone(E['mod1']-E['may1'],31),E['may1'],E['mod1'],.55); lo('mod1','kn1',55,76,2)
    bed(drone(E['lg1']-E['kn1'],33),E['kn1'],E['lg1'],.4); lo('lg1','back',57,78,1); seg('back','ed1',60,92,0,.4); lo('ed1','pp1',58,82,2,.45); seg('pp1','an1',62,100,2); seg('an1','end',65,108,0); seg('end',TOT,65,120,0,.6)
    def x(n,s,g=1,o=0,p=0): add(fx,s,(E[n] if isinstance(n,str) else n)+o,g,p)
    [x('coin1',cn(),.5,k/1.7+.02) for k in range(1,18)]; [x('coin1',coinspin(.5),.6,k/1.7+.05) for k in range(17)]; x('coin2',roll(1.6),.35,.3); x('coin2',win(),.35,2.0); x('title',thud(),.9,.3); x('title',thud(),.7,1.3)
    for st,s in SH:
        if s[0] not in('solo','duo','coin','title'): add(fx,whoosh(.35),st-.05,.35)
        if s[0]=='coupon': o=8.5 if s[1]==1 else 0; add(fx,clunk(),st+o+.2,.9); add(fx,ding(84),st+o+.35,.35)
        if s[0]=='trade':
            e_=min([q[0] for q in SH if q[0]>st+.01]); k=0
            while st+k/.85<e_: add(fx,blip(72,.05),st+k/.85,.4); add(fx,wood(),st+(k+.45)/.85,.4); ((k==5) if st<200 else (k%6==4)) and add(fx,good(),st+(k+.5)/.85,.4); k+=1
    [x('race1',lp(noise(.06),900)*np.exp(-T(.06)*50),.5,k*.25) for k in range(59)]; x('race2',win(),.45,1.0); x('items1',good(),.4,1.2); x('items1',good(),.4,1.9); x('trade2',ding(76),.4); [x('rod1',cn(),.5,k/1.1) for k in range(1,7)]
    [x('rows1',cn(),.18,3.0+i*.09) for i in range(20)]; [x('rows1',cn(),.14,3.3+i*.09) for i in range(20)]; x('rows3',win(),.45); x('rows4',ding(79),.3,3.5); [x('count2',blip(76+i%5,.03),.25,i*.16) for i in range(24)]; x('bar1',whoosh(.7),.5,1.6); x('bar2',thud(),.9,.4); x('bar3',whoosh(.7),.4,1.6); x('bar4',thud(),.9,.4); x('tr3',thud(),.8,.8); x('tr3',bad(),.3,.9)
    [x('tw2',blip(70+i%7,.03),.2,.2+i*.1) for i in range(25)]; x('tw2',bad(),.4,2.8); [x('tw3',blip(76+i%7,.03),.2,.2+i*.1) for i in range(25)]; x('tw3',win(),.4,2.8); x('hist1',roll(5.5),.2,.4); x('hist2',roll(5.4),.3,.2); x('hist4',thud(),1,.05); [x('pick',clunk(),.5,1.8+i*.6) for i in range(4)]
    x('mach1',roll(6.4),.4,.4); x('mach2',thud(),.8,3.6); x('mach2',ding(91),.5,3.7); x('mach4',roll(4),.3,.3); x('mach4',ding(79),.4,6.2); x('mach4',thud(),.7,7.4); x('mach5',thud(),.7,.1)
    [x('dart1',wood(),.6,2.36+i*.13) for i in range(15)]; x('dart2',whoosh(.6),.6,.4); x('dart2',good(),.4,1.1); [x('cp1',blip(70+i%12,.02),.13,2.2+i/12) for i in range(66)]; [x('cf1',cn(),.4,1.6+i*.2) for i in range(10)]; x('cf2',roll(2.3),.3); x('cf2',win(),.45,2.6)
    x('st1',good(),.35,2.9); x('st2',clunk(),.5,.2); x('ss1',roll(6),.15,.8); x('ss2',bad(),.4,4.7); [x('wd1',clunk(),.35,.8+i*.16) for i in range(10)]; x('wh2',win(),.45,.7); x('left2',whoosh(.6),.6); x('left2',thud(),1,2.25); x('yr1',roll(5),.35,1); x('yr1',thud(),.7,6)
    x('ns1',bad(),.55,2.6); x('ns2',good(),.45,1.5); x('lt1',roll(3),.2); x('lt1',win(),.35,3.2); x('two2',clunk(),.8,2.6); [x('sc2',cn(),.25,i*.22) for i in range(10)]; x('sc3',roll(2.2),.3,.2); x('sc3',good(),.5,2.6); x('rep1',clunk(),1.1,5.65); [x('fo1',blip(70+i,.04),.3,2+i*.2) for i in range(10)]; x('rp1',clunk(),.5,.9); x('rp1',clunk(),.5,3.4); [x('rp2',thud(),.5,o) for o in(.2,3.4,5.2)]
    x('tm1',roll(3.6),.25); x('tm1',ding(88),.5,4.2); x('el1',roll(1.1),.3); [x('dc1',dicer(),.4,4.5+i*.45) for i in range(11)]; x('dc3',clunk(),.8,.7); x('el2',clunk(),.6,3.3); x('may1',thud(),.9,.1); x('may2',thud(),1.1,1.45); x('mod1',clunk(),.5,2.0); x('mod2',whoosh(1.0),.5,1.8); x('mod2',clunk(),.5,3.0); x('bw1',ding(76),.35,2); x('bw1',ding(79),.35,5)
    x('kn1',good(),.35,.8); x('kn1',bad(),.3,2.5); x('lg1',bad(),.4,5); [x('lg2',blip(74+i%8,.03),.2,i/9) for i in range(40)]; x('so2',good(),.4,6.0); x('ed1',cn(),.7,.2); x('ed2',thud(),.7,1.6); [x('pp1',clunk(),.6,o) for o in(.2,2.9,5.6)]; [x('ck1',clunk(),.6,o) for o in(3.4,4.6)]; x('an1',roll(2.6),.35,2.4); x('an1',win(),.45,5.4); x('end',coinspin(1.2),.8); x('end',cn(),.8,1.6); x('end',bad(),.3,1.8)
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
