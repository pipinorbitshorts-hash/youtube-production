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
    lo('new1','raid0',60,88,1); loop('raid0','intro',50,140,.7); lo('intro','title',57,84,0); bed(sting(),E['title'],E['title']+4.8,.9,.01,.7); seg('bl1','av1',62,112,1); lo('av1','ov1',59,86,1); seg('ov1','cr1',60,104,2); lo('cr1','cr2',57,84,0); loop('cr2','rs1',50,122,.55)
    seg('rs1','rswait',62,108,0); bed(ticker(5,45),E['rswait'],E['rs4'],.8,.05,.2); loop('rs4','wa1',52,132); seg('wa1','rs5',64,112,1); bed(ticker(E['rs7']-E['rs5'],43),E['rs5'],E['rs7'],.7,.1,.2); loop('rs7','gn1',52,132); lo('gn1','gnwait',55,76,2); bed(ticker(5,45),E['gnwait'],E['rb1'],.8,.05,.2)
    seg('rb1','or1',65,104,0); seg('or1','pl1',60,116,1); lo('pl1','os1',58,86,0); loop('os1','os2',52,124); seg('os2','sp1',64,112,2); lo('sp1','lo1',55,92,2); seg('lo1','tp1',60,108,0); seg('tp1','tpwait',62,114,2); bed(ticker(5,45),E['tpwait'],E['tp6'],.8,.05,.2); seg('tp6','tp7',65,110,1); loop('tp7','cu1',52,128); lo('cu1','sz1',57,82,1)
    seg('sz1','ti1',64,118,0); seg('ti1','fl1',67,122,1,.42); seg('fl1','fl3',60,96,0); loop('fl3','fl4',50,130); loop('fl4','de1',52,130); seg('de1','fl5',65,112,2); loop('fl5','vw1',52,130); lo('vw1','hp1',56,84,2); seg('hp1','ni1',62,110,1); lo('ni1','ni2',55,68,2); bed(drone(E['fr1']-E['ni2'],33),E['ni2'],E['fr1'],.5); seg('fr1','em1',65,96,0)
    lo('em1','co1',60,84,1); seg('co1','co3',62,106,2); seg('co4','bo1',67,112,0); lo('bo1','nasty',54,86,2); bed(drone(E['wh1']-E['nasty'],31),E['nasty'],E['wh1'],.5); seg('wh1','me1',60,92,1); bed(drone(E['wh3']-E['me1'],31),E['me1'],E['wh3'],.55); lo('wh3','gg1',55,66,2); lo('gg1','be1',58,78,0); seg('be1','ha1',60,96,0); seg('ha1','end',65,108,0); seg('end',TOT,65,120,0,.6)
    def x(n,s,g=1,o=0,p=0): add(fx,s,(E[n] if isinstance(n,str) else n)+o,g,p)
    pk=np.random.default_rng(2)
    def rain(n,o,d,k,g=.16): [x(n,blip(64+int(pk.integers(0,24)),.03),g,o+float(q)*d,float(pk.uniform(-.5,.5))) for q in np.sort(pk.random(k))]
    for st,s in SH:
        if s[0] not in('solo','duo','duck','title'): add(fx,whoosh(.35),st-.05,.3)
    x('raid0',thud(),1,.1); rain('raid0',.1,5.2,110,.22); x('raid0',bad(),.5,5.3); x('title',thud(),.9,.9); x('title',thud(),.7,1.8); x('bl1',ding(79),.35,1.1); x('bl2',clunk(),.7,1.65); x('bl2',ding(84),.3,1.75); rain('cv1',.5,12,90,.1); x('cv3',whoosh(.7),.5,.9); x('cv3',whoosh(.7),.5,3)
    [x('av1',blip(67+i,.04),.35,.7+i*.14) for i in range(15)]; x('av2',thud(),.7,3.2); rain('ov1',2.6,2.4,40,.2); x('ov2',roll(3),.2,3.3); x('ov2',thud(),.8,6.6); [x('cr1',blip(66+i%9,.03),.2,i*.13) for i in range(20)]; x('cr2',thud(),1,.2); x('cr3',roll(4.4),.35,.1); x('cr3',thud(),1,4.5)
    x('rs4',thud(),1.1,.05); rain('rs4',0,2.2,70,.24); x('wa1',roll(3.2),.2,.6); [x('wa1',wood(),.25,.6+i*.1) for i in range(33)]; x('rs6',ding(76),.3); x('rs7',thud(),1.1,1.2); rain('rs7',1.2,3,80,.24); x('rb1',roll(5.8),.2,.2); rain('rb1',.1,6,80,.12); x('rb1',win(),.45,6.2); rain('or2',.1,8,70,.16); x('or3',ding(79),.4); x('or3',good(),.45,5.2); x('or4',ding(84),.35,1.6); rain('pl1',.2,12,60,.08)
    [ (rain('os1',i*3.1,1.0,24,.22),x('os1',good(),.25,i*3.1+2.6)) for i in range(3)]; x('os2',win(),.45,.3); x('rt1',thud(),.7,3.2); x('rt1',bad(),.45,6.2); x('sp1',whoosh(.4),.4,4.2); [x('sp2',blip(80+i*2,.04),.35,3+i*.35) for i in range(5)]; rain('lo1',3.4,3,50,.2); x('lo2',bad(),.3,.2)
    rain('tp3',0,12,60,.09); x('tp6',good(),.5,.1); [x('ww1',(bad() if i%6 in(1,3,5) else blip(70,.04)),.22 if i%6 in(1,3,5) else .3,1.4+i/1.1) for i in range(6)]; [x('ww1',good(),.3,8+i/1.1) for i in range(5)]; x('tp7',thud(),.7,.1); rain('tp7',0,5,50,.14); x('tp8',thud(),1,.1); rain('tp8',0,3.5,70,.2); x('cu1',roll(8.5),.2,1); x('cu2',thud(),.7,4.5)
    x('sz1',bad(),.4,5.6); x('sz2',good(),.5,1.8); x('sz3',roll(3.1),.25); x('sz3',good(),.45,3.2); x('sz4',clunk(),.6,1.8); [x('ti1',ding(79+i),.22,7.1+i/2.2) for i in range(9)]; rain('fl1',.1,7,90,.12); [x('fl1',ding(76+k*2),.25,o) for k,o in enumerate((5.4,6.9,8.0))]; x('fl3',thud(),1,.2); rain('fl3',.2,9,160,.16); [x('fl3',thud(),.5,2.4+i*.7) for i in range(3)]; x('fl4',win(),.35,.4); x('fl4',roll(3),.3,4.6); x('de1',ding(84),.5,4.3); x('fl5',thud(),.8,.3); rain('fl5',.2,1.4,40,.2); x('vw1',roll(3),.35,1); x('vw1',thud(),.9,4)
    rain('hp2',1,2.2,60,.2); x('hp2',bad(),.3,3.4); [x('hp3',blip(67+i,.04),.35,.5+i*.08) for i in range(12)]; x('hp3',whoosh(1.4),.6,3.4); x('hp3',win(),.55,4.8); x('ni1',ding(60),.6,3.4); x('fa1',ding(64),.4,3.8); rain('fa1',5.2,5.5,80,.12); rain('ni2',7.5,9,90,.1); x('ni3',bad(),.45,.8); [x('ni5',clunk(),.5,o) for o in(.2,2.5)]; x('ni5',thud(),.9,5); x('fr1',ding(72),.4,1.0); x('fr1',ding(79),.4,1.7); x('ni4',win(),.5,10.2)
    x('em1',clunk(),.8,3); x('em2',ding(76),.3,3.6); x('em3',ding(79),.3,3); rain('he1',1,4,30,.14); x('he1',good(),.5,5.2); rain('co2',0,1.2,30,.2); rain('co2',2.4,1.2,30,.2); x('co3',roll(2.0),.35,.3); x('co4',thud(),1,.5); x('co4',win(),.5,.6); [x('bo1',clunk(),.22,i*.5) for i in range(20)]; x('bo2',thud(),.5,.2); x('bo2',thud(),.5,4.6)
    x('me1',bad(),.3,2.0); [x('me1',blip(84-i,.04),.3,2+i*.09) for i in range(32)]; x('me2',thud(),1.2,.1); rain('wh2',2,12,170,.09); x('gg1',ding(72),.4,2.2); x('gg2',thud(),.8,2.2); x('be1',ding(76),.4,.1); [x('ti3',clunk(),.6,o) for o in(2,3.2,5.5)]; x('cd1',thud(),.6,3.6); x('cd1',roll(3),.25,5.2); x('ha1',ding(84),.45,.2); x('end',win(),.5,.2); [x('end',blip(60+[0,4,7,12][i%4],.06),.3,8+i*.2) for i in range(4)]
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
