import numpy as np,json,soundfile as sf,sys
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
SR=48000;rs=np.random.RandomState(7)
def T(d):return np.arange(int(d*SR))/SR
def filt(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'lp',fs=SR,output='sos'),x)
    return x
def sweep(f0,f1,d,p=1):
    t=T(d);f=f0*(f1/f0)**((t/d)**p);return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(d,a=.005,k=6):t=T(d);return np.minimum(1,t/a)*np.exp(-k*t/d)
noise=lambda d:rs.randn(int(d*SR))
def swell(x,up=.5):n=len(x);e=np.interp(np.arange(n),[0,n*up,n],[0,1,0])**1.5;return x*e
def whoosh(d=.5,hi=3500):return swell(filt(noise(d),300,hi),.45)*.8
def thud(d=.35,f=110):return sweep(f,38,d,.5)*env(d,.002,6)+.35*filt(noise(d),None,900)*env(d,.001,22)
def boing(d=.55,f=190):t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+.9*t/d)+45*np.sin(2*np.pi*16*t)*np.exp(-3*t/d))/SR)*env(d,.004,4)
def pop(d=.09,f=420):return sweep(f,f*2.6,d)*env(d,.002,4)
def click(d=.05):return filt(noise(d),1800,9000)*env(d,.0005,14)
def snap(d=.4):return .8*filt(np.clip(filt(noise(d),700,12000)*env(d,.0005,24)*1.8+sweep(1400,150,d,.4)*env(d,.001,16),-1,1),None,7000)
def bell(f=1320,d=1.1):t=T(d);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*k) for a,r,k in[(1,1,4),(.5,2.01,6),(.3,2.99,8),(.15,4.2,12)])*.6
def fizz(d,lo=1800,hi=11000,trem=0):x=filt(noise(d),lo,hi);t=T(d);e=np.minimum(1,t/.04)*np.minimum(1,(d-t)/.25);return x*e*(1+trem*np.sin(2*np.pi*13*t))
def squeak(d=.22,a=900,b=1500):t=T(d);return filt(np.sign(sweep(a,b,d))*.5+sweep(a,b,d),500,5000)*env(d,.01,3)*(1+.5*np.sin(2*np.pi*50*t))*.6
def pluck(f,d=.45,b=1):t=T(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*b*np.sin(2*np.pi*f*4*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*f*10*t)*np.exp(-t*50))*np.minimum(1,t/.002)
def bass(f,d=.35):t=T(d);return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)))*np.exp(-t*5)*np.minimum(1,t/.005)
def kick():return sweep(140,45,.2,.4)*env(.2,.001,6)
def hat(d=.05):return filt(noise(d),7000)*env(d,.0005,9)
def clap():return filt(noise(.16),900,6000)*env(.16,.001,9)
hz=lambda m:440*2**((m-69)/12)
class Mix:
    def __init__(s,d):s.d=d;s.sfx=np.zeros((int(d*SR)+SR*2,2));s.mus=np.zeros_like(s.sfx);s.vo=np.zeros_like(s.sfx)
    def put(s,buf,x,t,g=1,pan=0):
        i=max(0,int(t*SR));x=x[:len(buf)-i];buf[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.41;buf[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.41
    def s(s,x,t,g=.5,pan=0):s.put(s.sfx,x,t,g,pan)
    def song(s,bpm,prog,t0,t1,pat,seed=1,drums=True,g=1,hatg=.12):
        R=np.random.RandomState(seed);b=60/bpm;n=0;t=t0
        while t<t1-.01:
            bar=n//8;root,ch=prog[bar%len(prog)];st=n%8
            q=pat[bar%len(pat)][st]
            if q is not None:s.put(s.mus,pluck(hz(root+12+ch[q%len(ch)]+12*(q//len(ch)))),t,.22*g,.25*(-1)**n)
            if st in(0,3,6):s.put(s.mus,bass(hz(root-12)),t,.3*g)
            if st in(2,6):
                for c in ch:s.put(s.mus,pluck(hz(root+c),.25,.4),t,.07*g,-.3)
            if drums:
                if st in(0,4):s.put(s.mus,kick(),t,.42*g)
                if st in(2,6):s.put(s.mus,clap(),t,.16*g)
                s.put(s.mus,hat(),t,hatg*(1 if st%2 else .5)*g,.3)
            t+=b/2;n+=1
    def out(s,name,video,final,duck=.45,mg=.55):
        n=int(s.d*SR);m,sx,v=s.mus[:n]*mg,s.sfx[:n],s.vo[:n]
        if abs(v).max()>0:
            e=np.abs(v).max(1);k=np.ones(int(.12*SR))/int(.12*SR);e=np.clip(fftconvolve(e,k,'same')*12,0,1);m=m*(1-(1-duck)*e[:,None]);sx=sx*(1-.35*e[:,None])
        ir=np.exp(-T(.5)*11)*noise(.5)*.012;rv=np.stack([fftconvolve(sx[:,i]+.4*m[:,i],ir)[:n] for i in(0,1)],1)
        x=np.tanh((m+sx+v+rv*.6)*1.05);x[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None]
        sf.write(f'out/{name}.wav',x,SR)
        import subprocess
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',video,'-i',f'out/{name}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14.5:TP=-2:LRA=9,alimiter=limit=0.68:level=false','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',final],check=True)
MAJ=[0,4,7];MIN=[0,3,7]
def pip():
    iv=lambda x:np.interp(x,[0,3,12,16.1,25],[0,3,9.6,13.9,22.8]);M=Mix(22.8);S=lambda x,t,g=.5,p=0:M.s(x,iv(t),g,p)
    P=[(57,MIN),(53,MAJ),(48,MAJ),(55,MAJ)];pat=[[0,None,1,2,None,1,3,None],[2,None,1,0,None,2,1,None]]
    M.song(104,P,iv(1.5),iv(12.4),pat,g=.75,hatg=.07);M.song(120,[(57,MIN)],iv(12.5),iv(16.0),[[0,None,0,None,1,None,0,None],[0,1,0,1,2,1,0,1]],g=.75,hatg=.09);M.song(150,P,iv(16.1),iv(19.4),pat,g=.75);M.song(150,P,iv(21.9),22.8,pat,g=.75)
    d=22.8;tt=T(d);M.s((np.sin(2*np.pi*55*tt)+.6*np.sin(2*np.pi*82.6*tt)+.3*np.sin(2*np.pi*110.4*tt))*(.8+.2*np.sin(2*np.pi*.2*tt))+filt(noise(d),100,500)*.25,0,.045)
    S(squeak(.28,500,900),0,.25);S(snap(),.3,.7);S(whoosh(.9),.35,.6);S(pop(.12,300),1.5,.3)
    for i in range(5):S(whoosh(.3,1600),3.7+i*.5,.28,(-1)**i*.4)
    S(pop(),6.65,.4);S(whoosh(.35),8.2,.8,-.3);S(bell(700,.4),8.32,.15,-.6)
    for t in(10.4,11.2,12.0):S(np.sin(2*np.pi*880*T(.12))*env(.12,.004,2),t,.18)
    S(sweep(420,180,.7)*env(.7,.03,2),10.45,.25);S(pop(.12,350),12.6,.5)
    t0,t1=iv(14),iv(16.1)
    k=t0;i=0
    while k<t1-.05:M.s(filt(noise(.07),900,5000)*env(.07,.01,4),k,.25+.35*(k-t0)/(t1-t0),(-1)**i*.2);M.s(sweep(200+i*22,260+i*26,.08)*env(.08,.01,3),k,.18);k+=.105;i+=1
    S(snap(.3),16.1,.8);M.s(fizz(3.3,700,9000,.3),iv(16.1),.17);M.s(sweep(180,700,3.2)*swell(np.ones(int(3.2*SR)),.8),iv(16.1),.12)
    for t,p in((16.9,.5),(17.6,.3),(18.3,-.5),(18.9,-.2)):S(whoosh(.45),t,.7,p)
    S(thud(.5,120),19.4,1.1);S(bell(500,.5),19.42,.25);S(thud(.2,200),19.85,.5);S(click(),19.9,.6);S(bell(1320),20.05,.35);S(bell(1760),20.2,.3)
    for i in range(4):S(squeak(.1,300+i*50,380+i*60),21.1+i*.14,.22)
    S(snap(.4),21.7,.6);S(thud(.5,150),21.7,.8);M.s(fizz(3.0,500,8000,.3),iv(21.7),.22);M.s(sweep(900,160,2.6)*env(2.6,.05,2),iv(21.95),.2)
    M.out('pip','out/pip_video.mp4','out/pip_final.mp4')
def kitchen():
    M=Mix(27.4);sh=lambda t:t+2.4 if t>=10.7 else t;S=lambda x,t,g=.5,p=0:M.s(x,sh(t),g,p)
    P=[(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)];pat=[[0,2,None,1,3,None,2,1],[1,None,2,3,None,2,0,None]]
    M.song(116,P,0,1.5,pat);M.song(116,P,1.7,6.2,pat,drums=False,g=.7);M.song(132,P,6.2,10.9,pat);M.song(66,P,10.95,13.3,pat,g=.7,hatg=.05);M.song(108,P,13.35,24.45,pat,seed=2,g=.75,hatg=.07);M.song(132,P,24.5,27.4,pat)
    vo=dict(kr=8.65,k1=.12,k2=2.0,k3=2.75,k4=3.55,k5=4.4,k6=5.6,k7=7.3,k8=9.1,k9=11.0,k10=16.1,k11=18.4,k12=22.65)
    for k,t in vo.items():a,sr=sf.read(f'vo/{k}.wav');M.put(M.vo,resample_poly(a,2,1)/abs(a).max(),11.05 if k=='kr' else sh(t),.62)
    S(click(),0,.9);S(thud(.2,220),.02,.6)
    def roll(d):x=filt(noise(d),80,700);t=T(d);return x*(.7+.3*np.sin(2*np.pi*9*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
    S(roll(1.55),.1,.6);S(sweep(700,120,.35)*env(.35,.01,2),1.45,.3)
    for i,t in enumerate((2,2.75,3.55,4.4)):S(pop(.1,380+i*70),t,.45,-.6+.4*i)
    S(roll(4.4),6.25,.75);S(whoosh(.5),6.2,.5);S(thud(),9.0,.8);S(bell(1046),9.0,.5);S(bell(1568),9.12,.45);S(fizz(.5,2500),9.0,.2)
    S(whoosh(.4),10.75,.7);S(roll(7),10.95,.22);S(whoosh(.45),17.95,.7);S(roll(3.7),18.4,.3);S(pop(),16.1,.4);S(sweep(500,200,.5)*env(.5,.02,3),19.6,.3);S(whoosh(.35),21.9,.7)
    S(roll(1.2),22.1,.5);S(bell(1568),23.05,.45);S(thud(.2,260),22.9,.5);S(thud(.2,300),23.75,.5);S(thud(.15,330),24.0,.35);S(thud(.12,350),24.13,.25)
    M.s(whoosh(.35),10.75,.7);M.s(sweep(500,120,.5)*env(.5,.02,2),10.9,.3);M.s(filt(noise(2.2),40,350)*.8,11.0,.6);M.s(thud(.6,80),12.2,.9);M.s(bell(1046),12.2,.35)
    M.out('kitchen','out/kitchen_video.mp4','out/kitchen_final.mp4')
def snack():
    iv=lambda x:np.interp(x,[0,14.2,14.75,22.15],[0,14.2,15.4,22.8]);M=Mix(22.8);S=lambda x,t,g=.5,p=0:M.s(x,iv(t),g,p)
    P=[(50,MIN),(55,MAJ),(48,MAJ),(57,MIN)];pat=[[0,None,1,None,2,1,None,3],[2,None,None,1,0,None,1,None]]
    M.song(112,P,4.95,11.6,pat,g=.85,hatg=.08);M.song(140,P,iv(14.75),iv(18.3),pat,g=1.05)
    x=filt(np.sign(np.sin(2*np.pi*70*T(.5))),60,900)*.5;S(x*np.minimum(1,T(.5)/.05),0,.35);S(whoosh(.35),.2,.5)
    S(thud(.3,160),.56,1);S(squeak(.35,700,1300),.58,.4);S(fizz(.18,2500,9000),.56,.3)
    for i in range(7):S(thud(.22,130),1.98+i*.215,.6,(-1)**i*.3);S(fizz(.12,2500,8000),2.0+i*.215,.12)
    for i,f in enumerate((330,311,294,277)):S(pluck(f,.6)*1.0,3.55+i*.28,.4)
    S(click(),3.72,.6);S(click(),3.85,.6);S(sweep(220,50,.8)*env(.8,.01,2),4.05,.4)
    for i in range(9):S(pop(.08,420+i*45),4.92+i*.09,.35,(i%3-1)*.4)
    for i in range(3):S(pop(.09,500),6.65+i*.15,.25,-.4)
    S(boing(.3,300),7.08,.4,-.3);S(boing(.6),7.55,.75);S(thud(.2,200),8.92,.6,-.4);S(thud(.15,240),9.3,.3,-.4)
    S(whoosh(.35),8.95,.5,.3);S(thud(.3,140),9.62,.9);S(squeak(.3,1200,600),9.65,.35)
    for i,f in enumerate((262,247,233)):S(pluck(f,.5),10.2+i*.24,.45)
    for i in range(22):M.s(hat(.04),11.7+i*.1,.12+.012*i)
    x=sweep(110,440,2.2);M.s(x*np.linspace(0,1,len(x))**2,11.75,.22)
    for i in range(6):S(squeak(.12,400+i*40,700+i*50),13.4+i*.03,.12)
    S(whoosh(1.0,5000),13.95,.9);S(sweep(300,900,.35)*env(.35,.02,2),14.0,.35)
    ev=json.load(open('out/snack.events.json'));last=-1;n=0
    for t,v,i in sorted(ev):
        if t-last<.028:continue
        last=t;g=min(.6,.07*v);k=rs.randint(3);S([thud(.16,170+rs.randint(120)),pop(.07,250+rs.randint(300)),fizz(.09,1500,7000)][k],t,g*[1,.6,.35][k],rs.uniform(-.5,.5));n+=1
    print('impacts',n)
    S(bell(1046),16.95,.4);S(bell(1318),17.07,.4);S(bell(1568),17.19,.4)
    S(click(),18.3,.7);S(whoosh(.5),18.3,.6);S(sweep(330,160,.8)*env(.8,.03,2),18.8,.3)
    for i in range(3):S(np.sin(2*np.pi*(1900-200*i)*T(.05))*env(.05,.004,3),19.4+.2*i,.12)
    S(squeak(.3,500,1000),20.0,.4);S(sweep(900,300,.45)*env(.45,.02,1.5),20.27,.3);S(thud(.4,130),20.75,1);S(fizz(.2,2500,8000),20.75,.3)
    for i,f in enumerate((392,370,349,330)):S(pluck(f,.7 if i==3 else .35),21.05+i*.2,.5)
    M.out('snack','out/snack_video.mp4','out/snack_final.mp4')
for n in sys.argv[1:]:globals()[n]()
