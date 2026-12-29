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
if __name__=='__main__':
    import pickle, shots as Z
    vo=np.zeros((N,2)); mu=np.zeros((N,2)); fx=np.zeros((N,2)); PAN=dict(vee=-.07,gus=.09); E=EV
    for i in IT:
        a,sr=sf.read(i['f']); a=resample_poly(a,2,1); a=hp(a,75); a=a+.12*hp(a,3500); add(vo,a,i['t0'],1.0,PAN[i['who']])
    def bed(b,t0,t1,g,fi=.4,fo=.8):
        n=int((t1-t0)*SR); x=b[:n].copy(); a=int(fi*SR); o=int(fo*SR); x[:a]*=np.linspace(0,1,a)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; i=int(t0*SR); m=min(n,len(x),N-i); mu[i:i+m]+=x[:m]*g
    bed(looper(E['title']),0,E['title'],.6,.05,.2); bed(fan_(),E['title'],E['title']+4.8,.8,.01,.8)
    def seg(a,b,key,bpm,v,g=.5,**k): bed(chip(b-a+.2,key,bpm,v,**k),a,b,g)
    seg(E['hello']-.2,E['nums'],60,96,0); seg(E['nums'],E['lag'],62,104,2); seg(E['lag'],E['cal3'],57,92,1); seg(E['cal3'],E['clock'],59,96,2); bed(drone(E['trolls']-E['clock'],33),E['clock'],E['trolls'],.45); seg(E['trolls'],E['rules'],62,100,1)
    seg(E['rules'],E['perfect'],64,108,0); bed(looper(E['dial']-E['perfect']),E['perfect'],E['dial'],.55); seg(E['dial'],E['guess'],60,100,2); bed(ticker(E['gusguess']-E['guess']),E['guess'],E['gusguess'],.8,.05,.2)
    seg(E['run'],E['paper'],57,112,1,.45); bed(drone(E['noise']-E['paper'],35),E['paper'],E['noise'],.45); seg(E['noise'],E['paper3'],62,120,0,.6); seg(E['paper3'],E['puzzle'],60,92,2)
    seg(E['puzzle'],E['puzzle_wait'],64,100,0); bed(ticker(E['puzzle2']-E['puzzle_wait']),E['puzzle_wait'],E['puzzle2'],.8,.05,.2); seg(E['puzzle2'],E['cal6'],57,94,2); bed(looper(E['ballot']-E['cal6'],50,120),E['cal6'],E['ballot'],.5); seg(E['ballot'],E['riot'],62,100,0); bed(looper(E['tug']-E['riot'],55,132),E['riot'],E['tug'],.55); seg(E['tug'],E['race'],59,98,1); seg(E['race'],E['ox'],64,122,0,.55); seg(E['ox'],E['release'],57,90,2)
    bed(drone(E['shell']-E['release'],31),E['release'],E['shell'],.5); seg(E['shell'],E['five'],62,96,1); bed(looper(E['cal16']-E['five'],52,126),E['five'],E['cal16'],.55); bed(fan_(),E['finish']-.1,E['finish']+4.9,.6,.01,.8); seg(E['finish2'],E['back'],60,100,0); bed(looper(E['lessons']-E['back']),E['back'],E['lessons'],.5); seg(E['lessons'],TOT,65,96,0,.55)
    def x(n,s,g=1,o=0,p=0): add(fx,s,(E[n] if isinstance(n,str) else n)+o,g,p)
    # step sounds from the demos, matching the picture
    NM_={0:76,1:67,2:71,3:79}
    def demo(tr,fn,t0,t1,g=.3):
        L=None; t=t0
        while t<t1:
            fv=fn(t); i=int(max(0,min(len(tr)-1,fv)))
            if L is not None and i>L and tr[i][1]:
                a,k=tr[i][1]; add(fx,blip(NM_[a]+(0 if k=='h' else 1),.035),t,g*(.5 if tr[i][2] else 1),-.2+.13*a)
                if tr[i-1][0][0]==4 and tr[i][0][0]==6: add(fx,drop(),t,.7)
                if i==len(tr)-1: add(fx,win(),t+.15,.7)
            L=i; t+=1/60
    D=Z.T; nx=lambda st:min([s[0] for s in SH if s[0]>st+.01]+[TOT])
    for st,s in SH:
        if s[0]!='demo': continue
        n=s[1]; e_=nx(st)
        if n=='cold': demo(D['perfect'],(lambda t:(t-st)*7) if st<60 else (lambda t:(t-st)*9+200),st,e_)
        if n=='rules': demo(D['perfect'],lambda t:(t-st-1)*1.6,st,e_)
        if n=='solo': demo(D['solo'],lambda t:(t-st-.6)*5.2,st,e_,.4)
        if n=='perfect': demo(D['perfect'],lambda t:(t-st-.8)*5.5,st,e_,.4)
        if n=='perfect2': demo(D['perfect'],lambda t:40+(t-st)*10,st,e_)
        if n=='noise': demo(D['noise'],lambda t:len(D['noise'])-1-(E['noise_win']-.1-t)*6.2,st,e_,.35)
        if n=='troll': demo(D['troll'],lambda t:30+(t-st)*8,st,e_)
        if n=='menu': z=Z.itt("That's it? They just")['t0']; demo(D['menu'],lambda t:len(D['menu'])-1-(z-.7-t)*4.6,st,e_,.4)
        if n=='block': demo(D['block'],lambda t:(t-st-1.2)*4.6,st,e_,.4)
    demo(D['openA'],lambda t:(t-E['race1']-.3)*10,E['race1'],E['race1b'],.35); demo(D['ledgeV'],lambda t:(t-E['race2']-.2)*20,E['race2'],E['race2b']+.3,.2); x('race1',win(),.4,.3+6.8)
    x('freeze',snap()[:int(.25*SR)],.4)
    for st,s in SH:
        if s[0] in('cal','clock','chart','paper','tree','ballot','split','ox','lessons','flow','groups','delay','trolls','dial','maze','riot','tug','race','park','shell','five','record','doc','habit'): add(fx,whoosh(.35),st-.05,.4)
        if s[0]=='cal': add(fx,clunk(),st+.4,.6)
    for n,o in(('num1',.3),('num2',.3),('num3',.3)): x(n,thud(),.6,o); x(n,win(),.3,o+.4)
    x('gus_go',drop(),.9,3.6); 
    for i in range(3): x('gus_go',blip(79),.5,.5+i*.72)
    x('gus_go',bad(),.4,3.0); x('clock2',roll(2),.4); x('clock2',thud(),.6,2.0); x('trolls2',clunk(),.7,.8)
    for i in range(3): x('delay1' if i<2 else 'delay2',blip(72+i*4,.1),.6,[2.2,4.6,.8][i])
    for i in range(4): x('dial3',blip(72+i*3,.08),.6,i*.62)
    for n,m in(('c0',0),('c1',0),('c10',1),('c20',1),('c40',2)): x(n,[bad(),thud(),win()][m],[.35,.5,.5][m],.4)
    for i in range(3): x('c80',thud(),.4,2.6+i*1.1)
    x('paper2',win(),.35,1.5); x('menu',blip(86,.1),.6,1.4); x('puzzle2',thud(),.9,2.8); x('puzzle2',win(),.6,2.95)
    for i,t in enumerate([4.6,5.9,6.7,7.7,9.3]): x('tree',blip(72+2*i,.08),.6,t)
    x('tree2',bad(),.6,3.6); x('tweet',thud(),.7,2.2)
    t=E['riot']+5.5; o=None
    while t<E['riot3']:
        k=(t*3.2)%2<1
        if o is not None and k!=o: add(fx,blip(86 if k else 79,.05),t,.4)
        o=k; t+=1/60
    x('riot3',clunk(),.9); x('riot3',good(),.4,2.4); x('tug2',clunk(),.6,3.8)
    for o in(3.4,6.8,9.6): x('split',clunk(),.5,o)
    x('park',bad(),.5,12)
    for i in range(12): x('release2',whoosh(.3),.25,.3+i*.17,-.6+i*.1)
    x('release2',thud(),.8,2.4)
    for i in range(12): x('release3',blip(80-i,.04),.35,4.6+i*.25)
    x('shell',ding(84),.4,.5); x('five2',win(),.35,3.0)
    for i in range(4): x('finish',thud(),.6,[.2,1.3,2.1,3.0][i])
    c=clap(5); i0=int(E['finish']*SR); fx[i0:i0+len(c)]+=c*.4; x('record',good(),.5,.2)
    J=Z.itt('Stop for a moment'); add(fx,clunk(),J['t0'],.6); add(fx,clunk(),J['t0']+(J['t1']-J['t0'])*.55,.6); x('end',win(),.6,.2)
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
