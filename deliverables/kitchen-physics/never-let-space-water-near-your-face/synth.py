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
def snap(d=.4):return np.clip(filt(noise(d),700,12000)*env(d,.0005,24)*1.8+sweep(1400,150,d,.4)*env(d,.001,16),-1,1)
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
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',video,'-i',f'out/{name}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-2:LRA=9,aresample=48000,alimiter=limit=0.68:level=false','-ar','48000','-c:a','aac','-aac_coder','fast','-b:a','192k','-movflags','+faststart','-shortest',final],check=True)
MAJ=[0,4,7];MIN=[0,3,7]
