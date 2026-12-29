import numpy as np, soundfile as sf, subprocess
from scipy.signal import resample_poly, butter, sosfilt, fftconvolve
import tl
SR=48000; rng=np.random.default_rng(5)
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
if __name__=='__main__':
    vo=np.zeros((N,2)); mu=np.zeros((N,2)); fx=np.zeros((N,2))
    PAN=dict(ellis=0,juno=-.18,baxter=.18,wren=-.12,mags=.12,theo=.2,otis=-.2,nico=0)
    for i in IT:
        a,sr=sf.read(i['f']); a=resample_poly(a,2,1); a=hp(a,75); a=a+.12*hp(a,3500); add(vo,a,i['t0'],1.0,PAN[i['who']]*.6)
    def bed(b,t0,t1,g,fi=.4,fo=.8):
        n=int((t1-t0)*SR); x=b[:n].copy(); a=int(fi*SR); o=int(fo*SR); x[:a]*=np.linspace(0,1,a)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; i=int(t0*SR); m=min(n,len(x),N-i); mu[i:i+m]+=x[:m]*g
    E=EV; bps=[(E['bp1'],E['fg1']),(E['bp2'],E['bd2']),(E['bp3'],E['bd3']),(E['bp4'],E['bd4']),(E['bp5'],E['bd5'])]
    for a,b in bps+[(E['bp6'],E['outro'])]: bed(blue(b-a),a,b,.42)
    bed(drone(E['title']),0,E['title'],.8,.1,.3); bed(theme(E['intro']-E['title']+2),E['title'],E['intro']+1.6,.75,.01,1.8)
    bed(lounge(S['r1']-E['intro']),E['intro']+1,E['hint'],.42); bed(lounge(S['r1']-E['hint']-5,lead=True),E['hint']+5.5,S['r1'],.42)
    for i,k in enumerate([1,2,3,4,5]): bed(theme(2.6),E[f'rc{k}'],E[f'rc{k}']+2.6,.62,.01,.6)
    for a,b,key in[(E['rc1']+2.4,E['cd1'],60),(E['cd1']+5.2,E['bp1'],60),(E['fg1'],E['rc2'],60),(E['rc2']+2.4,E['fl_ready'],62),(E['fl_off']+.5,E['bp2'],62),(E['bd2'],E['rc3'],62),(E['rc3']+2.4,E['bp3'],58),(E['bd3'],E['rc4'],58),(E['rc4']+2.4,E['cd4'],61),(E['four'],E['bp4'],61),(E['bd4'],E['rc5'],61)]: bed(lounge(b-a,key,104+key%5*2,lead=key%2==0),a,b,.40)
    bed(tension(5.4),E['cd1'],E['cd1']+5.2,.8,.02,.15); bed(tension(4,132),E['fl_ready'],E['fl_off'],.8,.02,.1); bed(tension(15.2,112,36),E['cd4'],E['cd4']+15.2,.75,.05,.15)
    bed(tension(E['bp5']-E['fuse'],92,36,False),E['rc5']+2.4,E['boom']-.35,.5); 
    bed(lounge(E['callit']-E['bd5'],57,96),E['bd5'],E['callit'],.36); bed(tension(5.6,120,36),E['callit'],E['boxopen'],.75,.05,.2)
    bed(drone(E['fj_q']-E['card1']),E['boxopen'],E['fj_q'],.75); bed(tension(7.2,108,35),E['fj_wait'],E['fx'],.6,.1,.3); bed(drone(E['hang']-E['fj_q'],31),E['fj_q'],E['hang'],.9)
    bed(tension(E['snapJM']-E['hang'],100,33),E['hang'],E['snapJM']+.3,.62,.5,.05)
    bed(theme(E['bp6']-E['champ']),E['champ'],E['champ']+11,.62,.02,4); bed(tension(3,120,33),E['load8']-.2,E['load8']+1.9,.6,.1,.03)
    bed(theme(TOT-E['outro']),E['outro'],E['end'],.36,.5,.3); bed(theme(7.6),E['end']-.1,TOT,.75,.05,1.5)
    def x(n,s,g=1,o=0,p=0): add(fx,s,E[n]+o,g,p)
    for i in range(4): add(fx,clank(),.2+i*.35,.5,-.6+.4*i)
    x('teaser2',thud(),.7); x('title',good(),.5,.1)
    for i in range(9): x('title',clank(),.4,.5+i*.1+(.05 if i>3 else 0),-.6+.13*i)
    add(fx[:,:],np.zeros(1),0); c=clap(3.5); i0=int(E['intro']*SR); fx[i0:i0+len(c)]+=c*.35
    for i in range(4): x('howlink',hiss(.8),.5,.8+i*.9); x('howlink',anvil(i),.35,.85+i*.9)
    x('box',thud(),.6); x('hint',thud(),.7); x('hint',thud(),.9,1.75); x('hint',anvil(0),.35,1.75)
    for w in('juno',): x('meet_juno',whoosh(),.5)
    for t,s in SH:
        if s[0] in('meet','board','boardmin','card1','card2','guesses'): add(fx,whoosh(),t-.05,.45)
        if s[0]=='roundcard': add(fx,whoosh(.6),t-.1,.8); add(fx,thud(),t+.2,.5); add(fx,thud(),t+.42,.6)
        if s[0].startswith('bp'): add(fx,whoosh(.3),t-.05,.25); add(fx,ding(91),t+.05,.12)
    for i in range(5): x('cd1',ding(76 if i<4 else 83),.35,.02+i)
    for w in('wren','juno','mags','baxter','theo','otis'): x('pl_'+w,thud(),.55,.4)
    for w in('wren','juno','mags'): x('pl_'+w,ding(88),.3,.5)
    x('pl_baxter',good(),.6,.5); c=clap(2); i0=int((E['pl_baxter']+.6)*SR); fx[i0:i0+len(c)]+=c*.3; x('pl_otis',bad(),.7,.7)
    for i in range(6): x('fg1',hiss(1.0),.3,.1+i*.12,-.6+.24*i)
    x('fl_on',thud(),.8); x('fl_on',ding(96),.3); x('fl_off',thud(),.9)
    for i in range(67): x('fl_count',ding(70+i//10*2)[:int(.12*SR)]*np.linspace(1,0,int(.12*SR)),.16,.9+5.2*(i+1)/67)
    x('fl_done',good(),.6)
    for i in range(6): x('guesses',ding(80+i),.25,.65+i*.35)
    for n,ok in(('sl_a',1),('sl_b',1),('sl_c',0)): x(n,whoosh(.3),.5,.9); x(n,thud(),.4,1.3); x(n,whoosh(.3),.5,1.35); x(n,thud(),.4,1.75); x(n,good() if ok else bad(),.55 if ok else .8,2.0)
    x('cut',thud(),.8); 
    for n in 'abcd': x('v_'+n,thud(),.35); 
    for i in range(15): x('cd4',tick(i%2),.25,i); 
    x('cd4',bad(),.5,14.9)
    for n,g in(('op_d',bad),('op_b',bad),('op_c',good),('op_a',good)): x(n,roll(.45),.5,-.05); x(n,anvil(1),.4,.45); x(n,g(),.5,.9)
    for i in range(10): x('fz_bag',ding(86)[:int(.08*SR)],.2,.5+i*.08)
    for n in('dr1','dr2','dr3'): x(n,roll(1.3),.8); x(n,good(),.6,1.38)
    x('dr4',roll(3.0),1.0); x('dr4',thud(),1.2,3.1); x('dr4',bad(),1.0,3.12); x('dr4',gasp(),.8,3.3)
    x('boxopen',roll(1.2),.7); x('boxopen',thud(),.7,1.25); x('boxopen',good(),.45,1.6); x('card1',gasp(),.6,3.9)
    for i in range(4): x('thin',thud(),.4,.1+2.6+i*.85)
    x('thin',snap(),.8,5.2)
    for o in(.2,1.0,1.9,2.7): x('bmin2',thud(),.6,o); x('bmin2',anvil(1),.2,o)
    x('bmin2',whoosh(.8),.5,3.6)
    for n,o in(('fx_go',2.2),('fm_go',3.6),('fj_go',4.6),('fw_go',1.4)): x(n,hiss(),.6,o); x(n,anvil(0),.5,o+.1); x(n,anvil(2),.5,o+1.0); x(n,hiss(),.6,o+1.5)
    for i in range(4): x('load4',thud(),.7,.3+i*.75); x('load4',clank(),.5,.3+i*.75)
    for n in('load5','load6','load7'): x(n,thud(),.9,.3); x(n,clank(),.6,.3)
    x('snapB',snap(),1.2,.5); x('snapB',gasp(),.8,.7); x('load7',roll(3.3),.9,.4); x('snapJM',snap(),1.2,.35); x('snapJM',snap(),1.2,.95); x('snapJM',gasp(),.9,.7)
    c=clap(9); i0=int((E['champ']-1.2)*SR); fx[i0:i0+len(c)]+=c*.6; x('champ',good(),.7)
    x('load8',thud(),1,1.2); 
    for i in range(5): x('load8',snap(),.8,1.9+i*.018,-.5+.25*i)
    x('bp6b',ding(88),.3,6.4); 
    c=clap(6); i0=int((E['end'])*SR); fx[i0:i0+len(c)]+=c[:N-i0]*.4; x('boxend',thud(),.3)
    # small room for sfx
    ir=noise(.7)*np.exp(-T(.7)*8); ir=lp(hp(ir,200),5000); ir/=np.sqrt((ir**2).sum()); wet=np.stack([fftconvolve(fx[:,k],np.roll(ir,k*131))[:N] for k in(0,1)],1); fx=fx+.22*wet
    # duck
    env=np.abs(vo).max(1); k=int(.02*SR); env=env[:N//k*k].reshape(-1,k).max(1); act=(env>.02).astype(float); a=np.zeros_like(act); v=0
    look=np.maximum(act,np.roll(act,-8))
    for i,q in enumerate(look): v+= (q-v)*(.25 if q>v else .045); a[i]=v
    g=np.interp(np.arange(N),np.arange(len(a))*k,1-.68*a); mix=vo*1.0+mu*.62*g[:,None]+fx*.42*(.45+.55*g[:,None])
    mix=np.tanh(mix*1.0); sf.write('mix.wav',mix*.9,SR,subtype='PCM_16'); print('vo rms',20*np.log10(np.sqrt(np.mean(vo[vo.any(1)]**2))),'mu',20*np.log10(np.sqrt(np.mean((mu*.62)**2))),'peak',np.abs(mix).max())
    r=subprocess.run('ffmpeg -y -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | tail -12',shell=True,capture_output=True,text=True).stdout
    import json,re; j=json.loads(r[r.index('{'):r.rindex('}')+1]); print(j)
    subprocess.run(f"ffmpeg -y -loglevel error -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true -ar 48000 final.wav",shell=True,check=True)
