import sys,os;_a=sys.argv;sys.argv=[''];from audio import *;import audio;sys.argv=_a
from scipy.signal import butter,sosfilt
def reson(x,f,bw):
    r=np.exp(-np.pi*bw/SR);from scipy.signal import lfilter;return lfilter([1-r],[1,-2*r*np.cos(2*np.pi*f/SR),r*r],x)
def voice(f,d,F,breath=.05,vib=0,rate=6):
    """glottal pulse train with contour f (list of Hz) through moving formants F [(f0,f1,bw,gain)]"""
    n=int(d*SR);t=np.arange(n)/SR;c=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(f)),f)*(1+vib*np.sin(2*np.pi*rate*t));ph=np.cumsum(c)/SR;src=(1-2*(ph%1))**3+breath*rs.randn(n);out=np.zeros(n);B=1024
    for f0,f1,bw,g in F:
        k=np.linspace(0,1,n);a=reson(src,f0,bw);b=reson(src,(f0+f1)/2,bw);e=reson(src,f1,bw);out+=g*(a*np.clip(1-2*k,0,1)+b*(1-abs(2*k-1))+e*np.clip(2*k-1,0,1))
    out/=abs(out).max()+1e-9;return out*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.07)
def meow(d=.6,p=1.,up=False):return voice([520*p,760*p,700*p,(820 if up else 480)*p],d,[(500,1100,160,1),(2300,1300,240,.7),(3400,3000,300,.3)],.03,.012)
def mrrp(d=.3,p=1.):x=voice([420*p,560*p,840*p],d,[(600,900,200,1),(1800,2100,300,.5)],.05);t=T(d)[:len(x)];return x*(.55+.45*np.sin(2*np.pi*28*t))
def purr(d):x=filt(noise(d),60,500);t=T(d);return x*(.3+.7*np.clip(np.sin(2*np.pi*24*t),0,1)**2)*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3)*1.5
def quack(d=.2,p=1.):return voice([250*p,290*p,210*p],d,[(1100,900,180,1),(2100,1900,250,.8),(3200,3000,350,.5)],.12)
def peep(d=.13,p=1.):return np.sin(2*np.pi*np.cumsum(np.interp(T(d),[0,d*.4,d],[2300*p,3300*p,2600*p]))/SR)*env(d,.012,3)
def bark(d=.2,p=1.):return np.tanh(2*voice([260*p,420*p,190*p],d,[(700,900,200,1),(1500,1200,300,.6)],.3))*env(d,.008,2.5)
def whine(d=.6,p=1.):return voice([700*p,980*p,820*p],d,[(900,1000,200,1),(2600,2400,300,.3)],.02,.02,8)*.8
def scratch(d=.09):return filt(noise(d),1200,8000)*env(d,.004,5)
def step(p=1.):return filt(noise(.05),200,1600)*env(.05,.002,10)+.4*sweep(180*p,90,.05)*env(.05,.002,8)
def blub(p=1.):return sweep(300*p,900*p,.07)*env(.07,.006,3)
def splash(d=.6):return filt(noise(d),500,7000)*env(d,.01,7)+.4*filt(noise(d),200,900)*env(d,.01,5)
def ding(p=1.):return bell(1320*p,.7)
def womp():return np.concatenate([voice([a,b],.26 if i<2 else .6,[(500,450,200,1),(1100,1000,300,.4)],.01,.02) for i,(a,b) in enumerate([(311,300),(294,284),(262,220)])])
def tick():return click(.03)
def bub(d,lo=250,hi=1400):x=filt(noise(d),80,500)*.25;[x.__setitem__(slice(i,i+len(b)),x[i:i+len(b)]+b*.25*rs.rand()) for i,b in [(rs.randint(0,max(1,len(x)-5000)),blub(rs.uniform(.6,1.8))) for _ in range(int(d*2.2))]];return x
def vo(M,key,t,g=.62):a,sr=sf.read(f'vo/{key}.wav');M.put(M.vo,resample_poly(a,2,1)/abs(a).max(),t,g);return len(a)/sr
CAL=[(53,MAJ),(57,MIN),(58,MAJ),(48,MAJ)];SNK=[(50,MIN),(50,MIN),(55,MIN),(57,MAJ)];SUN=[(55,MAJ),(52,MIN),(48,MAJ),(50,MAJ)]
P1=[[0,None,2,None,1,None,3,None],[2,None,1,None,0,None,None,1]];P2=[[0,1,None,2,3,None,2,1],[4,None,3,2,None,1,2,None]];P3=[[0,None,None,1,None,None,2,None],[None,1,None,None,0,None,None,None]]
def reddot():
    M=Mix(34);S=M.s
    M.song(96,SNK,0,2.2,P3,drums=False,g=.9);M.song(100,SNK,2.2,3.5,P3,g=.8);M.song(152,SNK,6.2,9.0,P2,g=1.05);M.song(112,SNK,10.9,12.4,P1,g=.9);M.song(92,SNK,15.0,24.3,P3,g=.9,hatg=.06);M.song(116,CAL,27.4,30.6,P1,g=.8);M.song(132,SNK,31.0,34,P2,g=1)
    S(ding(1.5),0,.3);S(mrrp(.35),.35,.35);S(whoosh(.35),.95,.35)
    S(whoosh(.3),2.2,.4,.4)
    for i in range(9):S(step(1.3),2.45+i*.12,.22,(-1)**i*.2)
    S(whoosh(.55),3.5,.7);S(mrrp(.3,1.1),3.5,.4);S(thud(.3,140),4.0,.9);S(bell(1046,.5),4.07,.35);S(bell(1568,.6),4.17,.35);S(pop(.1,700),4.6,.45);S(meow(.5,.8),5.0,.38)
    for i in range(24):S(step(1+.2*(i%2)),6.25+i*.112,.36,np.sin(i*.8)*.6)
    for k in(6.4,7.7):S(whoosh(.6),k,.4,.3)
    S(squeak(.35,1100,500),8.85,.35);S(voice([420,330,440,320],1.1,[(700,800,200,1),(1500,1400,300,.4)],.03,.05,5),9.2,.3)
    for i in range(6):S(bell(1700+200*(i%3),.25),9.1+i*.26,.13,(-1)**i*.5)
    S(whoosh(.5),10.9,.4);S(whoosh(.45),11.5,.65);S(thud(.2,180),11.95,.7);S(scratch(),11.97,.5)
    x=np.concatenate([squeak(.12,1500-i*70,1350-i*70) for i in range(12)]);S(x,12.5,.4);S(thud(.4,110),13.95,1);S(boing(.4,150),13.98,.3)
    S(click(),15.0,.35);S(meow(.55,1,True),15.55,.4);S(pop(.1,900),16.62,.45);S(ding(1.6),16.65,.25);S(mrrp(.3),17.75,.35)
    S(whoosh(.3),19.6,.3);S(mrrp(.4,.8),20.75,.35);S(ding(.75),21.0,.3);S(sweep(300,900,2.2)*swell(np.ones(int(2.2*SR)),.8),21.9,.14);S(whoosh(1.4,1800),22.3,.4)
    S(snap(.3),24.45,.4);[S(pluck(f,.9),24.5,.5) for f in(147,220,311)];S(bub(2.4),24.6,.5);S(meow(.5,1.1,True),25.5,.4)
    S(click(),27.3,.6);S(whoosh(.3),27.1,.5,.4);S(thud(.25,150),27.55,.6,.4)
    for i in range(12):S(blub(.8+.5*(i%3)/2),27.8+i*.23,.3,-.4)
    # innocent whistle
    for i,m in enumerate((84,86,88,None,84,81)):
        if m:S(np.sin(2*np.pi*np.cumsum(hz(m)*(1+.01*np.sin(2*np.pi*6*T(.24))))/SR)*env(.24,.03,1.5),28.0+i*.3,.13,-.4)
    S(click(),30.7,.8);S(ding(1.5),30.75,.4);S(meow(.7,.75),31.6,.42);S(bell(1046),33.2,.2)
    M.out('reddot','out/reddot_video.mp4','out/reddot_final.mp4')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
