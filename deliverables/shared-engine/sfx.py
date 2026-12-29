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
def ducks():
    M=Mix(35);S=M.s
    M.song(120,SUN,0,8.6,P1,g=.95,hatg=.07);M.song(120,SUN,16.2,21.8,P1,g=.95,hatg=.07);M.song(132,SUN,25.7,28.4,P2,g=.85);M.song(112,SUN,28.4,35,P2,g=.9,hatg=.06)
    for i in range(18):S(step(.8),.1+i*.36,.3)
    for i in range(44):S(step(1.9),.05+i*.19,.1,np.sin(i)*.4)
    for t in(0,1.65,3.25,4.85):S(quack(.2),t,.4);S(quack(.16,.94),t+.23,.28)
    for i in range(5):S(pop(.1,420+i*70),2.95+i*.7,.45);S(peep(.13,.95+.05*i),3.05+i*.7,.2)
    S(ding(1.2),6.7,.35);S(mrrp(.3,1.4),6.85,.3);S(meow(.28,1.5),7.6,.4);S(peep(.12,.8),8.05,.25)
    S(squeak(.25,900,400),8.72,.3)
    for i in range(6):S(boing(.16,260+i*45),8.98+i*.1,.22);S(peep(.09,1+.05*i),9.02+i*.1,.16)
    S(whoosh(.3),9.7,.35);S(quack(.28,.8),10.1,.4)
    M.song(80,[(43,MIN)],11.2,13.3,P3,drums=False,g=.7);S(quack(.2,.85),11.5,.35);S(squeak(.3,500,800),12.1,.15)
    S(sweep(900,300,.6)*env(.6,.05,1.5),13.35,.22);S(pop(.12,300),13.95,.5);S(tick(),14.0,.4);S(womp(),14.2,.22);S(meow(.35,1.5,True),15.1,.25)
    S(quack(.18,.9),15.6,.45);S(quack(.2,1.0),15.8,.4)
    for i in range(6):S(step(.8),16.4+i*.33,.28)
    S(mrrp(.3,1.5),17.0,.35)
    for i,h in enumerate((19.0,19.55,20.1,20.65)):S(peep(.14,1+.08*i),h-.05,.3,-.4+.3*i);S(boing(.22,320+40*i),h,.25,-.4+.3*i);S(splash(.5),h+.42,.5,-.4+.3*i)
    for i in range(4):S(pop(.1,420+i*70),21.0+i*.22,.4)
    S(quack(.3,1.15),21.92,.45);S(pluck(196,.8),22.3,.35);S(pluck(185,.8),22.6,.35)
    x=np.sin(2*np.pi*hz(83)*T(.12))*env(.12,.01,2)
    for i,m in enumerate((79,83,86,83,79,83,86,91)):S(np.sin(2*np.pi*hz(m)*T(.3))*env(.3,.01,4),23.55+i*.26,.13,.3)
    for i in range(5):S(peep(.12,1.05+.05*(i%2)),23.8+i*.42,.22)
    for i in range(6):S(step(1.8),25.55+i*.08,.12)
    S(whoosh(.45),26.0,.6);S(thud(.2,200),26.7,.5);S(boing(.3,340),26.8,.3);S(peep(.16,1.1),27.15,.35);S(pop(.1,600),27.25,.3);S(mrrp(.35,1.4),27.5,.4)
    S(splash(.9),28.45,.3,.5);S(filt(noise(1.8),200,1200)*swell(np.ones(int(1.8*SR)),.2),28.5,.12)
    for i in range(6):S(pop(.1,420+i*70),30.5+i*.24+(.07 if i==5 else 0),.42)
    S(bell(1046),32.4,.35);S(bell(1318),32.52,.35);S(bell(1568),32.64,.35);S(quack(.2),32.42,.35);S(purr(2.0),32.8,.5);S(peep(.13,1.1),33.3,.25);S(peep(.13,1.2),33.5,.25)
    M.s(filt(noise(35),2500,6000)*(.5+.5*np.sin(2*np.pi*.13*T(35))),0,.006)
    M.out('ducks','out/ducks_video.mp4','out/ducks_final.mp4')
def dig():
    M=Mix(34.5);S=M.s
    M.song(116,CAL,0,2.6,P1,g=.95);M.song(92,SNK,2.9,6.1,P3,g=.85,hatg=.05);M.song(124,CAL,6.2,8.7,P1,g=.95);M.song(124,CAL,10.4,12.6,P1,g=.95);M.song(156,CAL,13.4,16.9,P2,g=1.05);M.song(116,CAL,22.0,27.6,P2,g=1.0);M.song(124,CAL,27.8,34.5,P2,g=1.0,hatg=.08)
    S(pop(.1,300),.38,.5);S(sweep(900,300,.5)*env(.5,.02,1.5),.4,.22);S(thud(.25,190),.95,.7);S(pluck(330,.4),.96,.4);S(thud(.15,220),1.25,.3);S(bark(.2),.05,.35)
    def digs(a,b,r=.119,p=0):
        t=a
        while t<b:S(scratch(.1),t,.42,p);S(thud(.1,130),t,.2,p);t+=r
    digs(1.25,2.3,p=-.2)
    for i in range(7):S(step(1.1),2.7+i*.2,.2,min(.8,i*.12))
    for i in range(7):S(scratch(.07),2.95+i*.15,.18,.3-.08*i);S(squeak(.07,900+i*30,1200),2.98+i*.15,.07)
    S(mrrp(.25,1.8),4.0,.3);S(pop(.1,500),4.45,.35);S(bell(1046,.5),4.5,.25)
    for i in range(8):S(step(1.5),4.6+i*.15,.16,-.3+.08*i)
    S(ding(.9),6.2,.25);digs(6.5,8.6,p=-.3);S(womp(),8.75,.32)
    for i in range(5):S(squeak(.08,1300,1700),9.4+i*.17,.16,.4)
    S(bark(.16,1.1),10.1,.35);digs(10.7,12.4,p=.3);S(whine(.45),12.6,.3)
    for a,b,p in((13.4,14.3,-.3),(14.6,15.5,.3),(15.8,16.6,-.3)):digs(a,b,.1,p);S(whoosh(.3),b,.4,-p);S(squeak(.12,1200,1800),b-.35,.14,-p)
    for i in range(12):S(filt(noise(.09),900,4000)*env(.09,.02,3),17.1+i*.16,.17,-.1)
    S(thud(.35,150),17.98,.8,.3);S(fizz(.4,600,5000),18.0,.35,.3);S(pop(.12,420),18.1,.5,.3)
    S(squeak(.12,1200,1700),18.7,.25,.3);S(whine(.2,1.3),19.05,.2);M.s(sweep(200,420,.8)*swell(np.ones(int(.8*SR)),.8),19.4,.2)
    S(pluck(98,1.0),20.2,.6);S(pluck(104,1.0),20.2,.5);S(squeak(.1,1300,1800),20.6,.25,.3);S(squeak(.14,1500,1200),20.8,.25,.3);S(whoosh(.3),21.4,.45,.3)
    for i,t in enumerate((21.95,22.57,23.19,23.81)):
        S(sweep(250,900,.55)*env(.55,.2,1),t,.2,.3);S(pop(.12,350+i*60),t+.6,.55,.3);S(whoosh(.5),t+.65,.35)
        S([boing(.3,260),thud(.2,200),squeak(.25,900,1500),boing(.25,340)][i],t+1.22,.45,[-.6,.6,-.5,.5][i])
    S(sweep(250,1200,.55)*env(.55,.2,1),24.4,.25,.3);S(pop(.14,500),24.95,.6,.3)
    for i,f in enumerate((1046,1318,1568,2093)):S(bell(f,.8),25.0+i*.12,.28)
    S(thud(.25,190),25.85,.6);S(pluck(330,.4),25.86,.4)
    for i in range(3):S(bark(.17,1.1+.08*i),26.1+i*.42,.42)
    S(pop(.1,300),28.35,.4);S(sweep(900,350,.5)*env(.5,.02,1.5),28.4,.18);S(mrrp(.25,1.8),28.95,.35);S(pop(.1,600),28.96,.35)
    for i in range(7):S(filt(noise(.06),1200,9000)*env(.06,.001,9),29.2+i*.17,.4,-.3)
    S(sweep(250,900,.55)*env(.55,.2,1),30.75,.22,.3);S(pop(.12,450),31.35,.55,.3);S(whoosh(.5),31.4,.35);S(thud(.15,260),31.97,.5);S(bark(.15,.9),32.2,.3)
    for i,f in enumerate((1046,1318,1568)):S(bell(f,.8),32.5+i*.12,.28)
    S(squeak(.1,1300,1800),32.9,.22,.3);S(bark(.17,1.15),33.5,.35)
    M.out('dig','out/dig_video.mp4','out/dig_final.mp4')
def pearl():
    M=Mix(36.5);S=M.s
    M.song(108,SNK,0,3.6,P1,g=.8,hatg=.05);M.song(128,SNK,3.7,7.6,P1,g=.95);M.song(96,SNK,8.9,11.3,[[0,None,0,None,0,None,0,None]],g=.6,hatg=.1);M.song(120,CAL,11.6,14.3,P2,g=.9);M.song(156,SNK,16.6,22.1,P2,g=1.0);M.song(96,SNK,23.5,25.9,[[0,None,0,None,0,None,0,None]],g=.6,hatg=.1);M.song(120,CAL,27.5,29.4,P2,g=.9);M.song(132,SNK,29.6,34.0,P1,g=.75);M.song(120,CAL,34.2,36.5,P2,g=.95)
    for k,t in dict(p1=.12,p2=2.4,p3=7.8,p4=11.55,p5=14.2,p6=22.45,p7=26.15,p8=27.5,p9=29.4,p10=34.4).items():vo(M,k,t)
    M.s(bub(36.4),0,.35);S(ding(1.6),0,.3);S(sweep(700,350,.35)*env(.35,.02,2),1.05,.25);S(thud(.2,220),1.4,.6)
    for t0,d,n in((3.7,.64,6),(16.6,.5,11),(29.6,.385,11)):
        for i in range(n):S(whoosh(d*.85,2200),t0+i*d+.04,.4,.4*(-1)**i);S(filt(noise(d*.7),300,2500)*swell(np.ones(int(d*.7*SR)),.4),t0+i*d+.08,.12);S(pop(.06,300+i*25),t0+i*d,.16)
    for t0 in(9.0,23.6):
        for i in range(3):S(bell(880,.35),t0+i*.8,.28);S(tick(),t0+i*.8,.4)
    for t in(11.5,27.4):S(whoosh(.3),t,.4);[S(bell(f,.9),t+.18+i*.1,.3) for i,f in enumerate((1046,1318,1568,2093))]
    S(pop(.1,300),12.4,.3);S(thud(.18,220),13.8,.4);S(thud(.18,220),14.1,.5)
    S(whoosh(.3),26.0,.35);[S(pluck(f,.5),26.3+i*.2,.4) for i,f in enumerate((233,208))];S(thud(.18,220),27.1,.4)
    S(boing(.4,260),34.3,.4);S(ding(1.6),34.8,.35);S(thud(.18,220),35.0,.4)
    M.out('pearl','out/pearl_video.mp4','out/pearl_final.mp4')
def crabs():
    M=Mix(34.5);S=M.s
    M.song(104,SNK,0,10.2,P1,g=.75,hatg=.06);M.song(100,SNK,10.3,14.3,[[0,None,0,None,1,None,0,None]],g=.7,hatg=.1);M.song(112,SNK,14.6,25.1,P1,g=.65,hatg=.05);M.song(128,CAL,25.4,27.9,P2,g=.95);M.song(104,SNK,28.0,31.1,P3,g=.8);M.song(120,CAL,31.3,34.5,P2,g=.95)
    for k,t in dict(c1=.1,c2=4.05,c3=5.9,c4=8.0,c5=10.35,c6=14.65,c7=19.05,c8=23.05,c9=28.05).items():vo(M,k,t)
    M.s(bub(34.4),0,.35);S(thud(.2,200),0,.5);S(click(),.02,.6)
    for b,p,n in((4.0,-.5,1),(5.9,0,1.15),(8.0,.5,1.35)):
        S(pop(.1,450*n),b,.5,p)
        for i in range(4):S(click(.04),b+.35+i*.3,.35,p)
    for i in range(3):S(bell(880,.35),11.9+i*.8,.28);S(tick(),11.9+i*.8,.4)
    bad=lambda:voice([190,170],.22,[(400,380,200,1),(900,800,300,.5)],.1)
    for t0,cl,d,g in((14.6,(0,0,1),1.0,.75),(19.0,(0,1,0),1.0,.75),(23.0,(1,0,1),.55,.4)):
        for i,ok in enumerate(cl):S(ding(1.1) if ok else bad(),t0+d+i*g,.25 if ok else .3,-.5+.5*i)
    for t in(17.4,21.8):S(womp(),t,.2)
    S(ding(1.5),24.7,.3);S(whoosh(.35),25.2,.6);S(thud(.4,140),25.3,.8);S(boing(.4,240),25.3,.35);[S(bell(f,.9),25.5+i*.1,.3) for i,f in enumerate((1046,1318,1568,2093))]
    for i in range(10):S(click(.04),26.0+i*.18,.35,(-1)**i*.6)
    S(whoosh(.4),28.0,.4);S(sweep(400,800,.4)*env(.4,.05,1.5),28.3,.2)
    S(boing(.35,300),31.5,.4);S(pop(.1,500),32.2,.4);S(snap(.15),32.68,.5);S(thud(.2,180),32.7,.7);S(ding(1.6),33.0,.35);S(ding(2.0),33.15,.25)
    M.out('crabs','out/crabs_video.mp4','out/crabs_final.mp4')
def turtle():
    M=Mix(33);S=M.s
    M.song(100,SUN,0,9.1,P3,g=.9,hatg=.05);M.song(96,SNK,9.6,12.0,[[0,None,0,None,0,None,0,None]],g=.6,hatg=.1);M.song(120,SUN,12.6,15.4,P1,g=.8);M.song(120,SUN,17.2,20.0,P1,g=.8);M.song(128,SNK,20.0,21.9,P2,g=1.15);M.song(120,SUN,23.1,26.6,P1,g=.85);M.song(108,CAL,26.7,33,P2,g=.95,hatg=.06)
    for k,t in dict(t1=.12,t2=2.55,t3=4.8,t4=9.15,t5=13.0,t6=17.9,t7=23.6,t8=30.3).items():vo(M,k,t)
    M.s(bub(32.9),0,.35);S(mrrp(.25,1.7),.0,.25);S(whoosh(1.4,1600),2.6,.35)
    for i in range(3):S(pop(.1,420+i*90),5.6+i*.5,.45,-.5+.5*i)
    for i in range(3):S(bell(880,.35),9.6+i*.8,.28);S(tick(),9.6+i*.8,.4)
    for a,b in((12.6,15.4),(17.2,20.0),(23.1,26.5)):
        S(whoosh(.5,2500),a-.3,.4);n=int((b-a)/.17)
        for i in range(n):S(pluck(hz([67,69,71,74,76,79,81,83][i%8]),.25),a+i*.17,.09)
        S(filt(noise(b-a),300,1800)*(.6+.4*np.sin(2*np.pi*1.3*T(b-a)))*np.minimum(1,T(b-a)/.2),a,.1)
    S(filt(noise(.35),60,400)*swell(np.ones(int(.35*SR)),.9),15.4,.7);S(thud(.4,120),15.75,.8);S(fizz(1.2,500,6000,.4),15.75,.35);S(sweep(300,1400,1.0)*env(1.0,.05,1.5),15.75,.25);S(pop(.12,500),16.8,.4)
    S(whoosh(.7),21.9,.45)
    for i in range(6):S(blub(1+.2*i),20.2+i*.28,.3)
    [S(bell(f,1.0),26.7+i*.11,.32) for i,f in enumerate((784,988,1175,1568))];S(mrrp(.3,1.7),27.1,.35);S(mrrp(.4,.8),27.6,.35);S(purr(1.4),28.0,.35)
    S(whoosh(.9,1800),30.0,.3);S(ding(1.5),32.0,.25)
    M.out('turtle','out/turtle_video.mp4','out/turtle_final.mp4')
def sunbeam():
    M=Mix(33.5);S=M.s
    SLO=[(55,MAJ),(52,MIN),(57,MIN),(50,MAJ)];M.song(84,SLO,0,9.9,P3,g=1.0,drums=False);M.song(76,SLO,10,17.9,P3,g=.9,drums=False);M.song(96,SLO,18,25.0,P1,g=.95,hatg=.05);M.song(92,CAL,28.6,33.5,P1,g=1.0,hatg=.05)
    for i in range(50):
        t=i*.5
        if t<25:S(tick(),t,.13 if i%2 else .2,.4)
    S(whoosh(.35),.1,.5);S(thud(.25,170),.42,.9);S(squeak(.1,900,700),.45,.2);S(mrrp(.3,1.1),.95,.3,-.3);S(mrrp(.3,.9),1.3,.3,.2)
    S(ding(.9),2.7,.3);M.s(purr(6.5),3.0,.3)
    for i in range(6):S(step(1.3),3.35+i*.2,.2,-.4+.16*i)
    S(thud(.18,190),4.95,.6,.4);S(meow(.3,1.05),5.1,.3,.4)
    for t,p in((6.6,.1),(7.6,.2),(8.75,.3)):S(whoosh(.25),t,.3,p);S(thud(.15,220),t+.33,.55,p);S(boing(.18,300),t+.34,.25,p)
    S(meow(.32,.85),7.05,.3,.4);S(mrrp(.25,1.2),8.1,.3,.4);S(squeak(.12,700,500),9.1,.2)
    S(ding(.9),10.0,.3);S(thud(.2,170),10.05,.4);M.s(purr(8.0),10.2,.45)
    for t in(12.9,14.2,15.9,16.3):S(pop(.05,700),t,.22)
    S(sweep(500,620,.15)*env(.15,.02,2),14.2,.12)
    S(ding(.9),18.0,.3);M.s(purr(2.6),18.1,.35);S(whoosh(.3),20.6,.4);S(boing(.35,240),20.72,.35);S(thud(.15,220),20.75,.5)
    for i in range(6):S(squeak(.14,350+20*i,420+25*i),21.2+i*.62,.1)
    M.s(purr(4.2),20.9,.35)
    S(sweep(420,120,.9)*env(.9,.05,1.5),25.0,.28);S(pluck(98,1.0),25.75,.4);S(pop(.06,600),26.3,.25);S(meow(.35,.8),26.8,.22)
    S(click(.05),28.33,1.0);S(thud(.1,300),28.33,.5);[S(bell(f,1.0),28.5+i*.12,.22) for i,f in enumerate((784,988,1175))]
    S(bark(.14,1.0),29.0,.25,-.4)
    S(mrrp(.35,1.1),30.5,.35);S(mrrp(.35,.9),30.9,.3);M.s(purr(3.0),30.5,.5);M.s(np.roll(purr(3.0),900)*.9,30.5,.45)
    M.out('sunbeam','out/sunbeam_video.mp4','out/sunbeam_final.mp4')
def parrot():
    M=Mix(36);S=M.s
    def dd(t,g=.5):S(bell(1318,1.0)+.0,t,g,.3);S(bell(1046,1.3),t+.38,g,.3)
    def pd(t,g=.45,p=1.):
        for f,o in((1318,0),(1046,.38)):
            d=.34;tt=T(d);x=np.sin(2*np.pi*np.cumsum(f*p*(1+.02*np.sin(2*np.pi*33*tt)))/SR)*env(d,.02,2.2)*(1+.45*np.sin(2*np.pi*70*tt));S(x+.25*voice([f*p*.6,f*p*.62],d,[(1400,1300,200,1),(2800,2600,300,.7)],.3)*env(d,.02,2.5),t+o,g,-.3)
    M.song(118,CAL,2.1,4.3,P1,g=.8);M.song(118,CAL,6.3,9.4,P1,g=.85);M.song(150,CAL,9.7,13.0,P2,g=.85);M.song(92,SNK,13.6,15.9,P3,g=.7);M.song(104,CAL,16.0,16.9,P1,g=.7);M.song(100,CAL,20.0,23.9,P1,g=.8,hatg=.05);M.song(118,CAL,30.3,32.9,P2,g=.9)
    dd(0,.55)
    def run(a,b):
        n=int((b-a)/.105)
        for i in range(n):S(step(1.1+.15*(i%2)),a+i*.105,.42)
        S(whoosh(.5),a,.35);S(squeak(.35,900,1500),b-.12,.28)
    for a,b,k in((.15,1.35,1.45),(4.65,5.85,5.95),(9.7,10.75,10.85),(11.65,12.15,12.25)):run(a,b);S(thud(.35,120),k,.95);S(boing(.25,220),k+.03,.25)
    S(bark(.18),1.7,.35);S(bark(.18,1.05),6.35,.3)
    def crunch(a,b):
        t=a
        while t<b:S(filt(noise(.05),1500,9000)*env(.05,.001,8),t,.3,-.35);t+=.185
    crunch(2.2,3.95);crunch(6.4,9.4);crunch(10.3,10.95);crunch(11.8,12.35);crunch(13.3,13.75);crunch(16.0,16.95);crunch(22.5,23.9)
    for i in range(8):S(step(1),3.0+i*.18,.18)
    pd(4.4);pd(9.5);pd(11.0);pd(12.4)
    S(squeak(.4,1300,700),12.75,.35);S(whoosh(.3),12.6,.3)
    x=voice([90,86],1.3,[(300,320,300,1)],.5)*.5;S(x*swell(np.ones(len(x)),.7),13.75,.18);S(pluck(98,1.0),15.05,.5);S(pop(.06,300),14.4,.2)
    pd(17.0);S(tick(),18.3,.3);pd(18.8,.65,1.06)
    S(voice([300,420,380,220],1.1,[(700,900,250,1),(1200,1100,300,.4)],.3),20.2,.3,.3)
    for i in range(6):S(step(1),22.75+i*.18,.22,.2)
    for a in(24.0,24.8):
        for i in range(4):S(filt(noise(.06),2500,9000)*env(.06,.001,7)+bell(2300,.1)[:int(.06*SR)]*.3,a+i*.125,.55,.3)
    S(voice([700,1100],.18,[(1500,1700,250,1)],.1),24.95,.25,-.3)
    for i in range(6):S(whoosh(.18,1800),25.7+i*.16,.4,-.3+.1*i)
    S(thud(.25,220),26.68,.7,.2);S(bell(1500,.3),26.7,.15,.2);S(pluck(233,.6),27.6,.4);S(pluck(220,.6),27.95,.4);S(pluck(208,1.0),28.3,.4)
    t=29.6
    while t<32.9:S(filt(noise(.06),900,6000)*env(.06,.001,7),t,.42,.1);t+=.2
    S(voice([800,600],.25,[(1500,1300,250,1)],.15),30.85,.3)
    dd(33.0,.6);S(squeak(.12,1000,1500),33.25,.2);S(pluck(98,1.0),34.2,.5);S(pluck(104,1.0),34.2,.4);S(tick(),35.0,.3);S(tick(),35.4,.3)
    M.out('parrot','out/parrot_video.mp4','out/parrot_final.mp4')
def sock():
    M=Mix(36);S=M.s
    M.song(126,CAL,0,2.5,P2,g=.85);M.song(100,SNK,2.6,5.1,P3,g=.95);M.song(92,SNK,5.2,6.2,P3,g=.95);M.song(140,CAL,6.8,7.6,P2,g=.85);M.song(126,CAL,7.6,9.9,P2,g=.8);M.song(96,CAL,11.7,13.2,P1,g=.75,hatg=.05);M.song(104,SUN,13.2,20.4,P1,g=.8,hatg=.05);M.song(76,SUN,21.2,28.4,P3,drums=False,g=1.0);M.song(112,CAL,28.5,32.2,P1,g=.8);M.song(132,SUN,32.3,36,P2,g=.95)
    for i in range(4):S(voice([170,210,180],.2,[(500,650,200,1),(1100,1000,300,.3)],.25),.0+i*.23,.24);S(squeak(.12,500+i*60,760+i*80),.06+i*.23,.16)
    S(pop(.12,800),.95,.6);S(boing(.25,260),.97,.35);S(click(),1.0,.4)
    for i in range(11):S(step(1.1),1.28+i*.11,.38,.03*i)
    for i in range(7):S(step(.9),2.65+i*.19,.26,-.4+.05*i)
    S(squeak(.2,400,620),3.72,.3);S(pop(.12,850),3.95,.55);S(thud(.18,170),4.2,.4)
    for i in range(6):S(step(1),4.28+i*.15,.28,-.3)
    for i in range(3):S(step(.8),5.25+i*.36,.2);S(pluck([98,104,110][i],.35),5.25+i*.36,.45)
    S(np.concatenate([squeak(.05,1500,1700)]),6.2,.35);S(tick(),6.45,.3)
    for i in range(7):S(step(1.1),6.85+i*.1,.38,.05*i)
    for a,k in((7.75,1),(8.3,1.12),(8.85,1.3)):S(boing(.22,230*k),a,.38);S(whoosh(.3,1500),a,.25);S(thud(.18,150),a+.42,.5)
    S(click(),7.95,.0);S(squeak(.06,1200,900),7.97,.2);S(squeak(.06,1300,900),8.52,.2);S(pop(.12,900),9.05,.6);S(ding(1.2),9.08,.2)
    for i in range(4):S(step(1.1),9.6+i*.1,.35)
    for i,m in enumerate((67,65,63,60)):S(pluck(hz(m),.6),10.15+i*.3,.4)
    for i,m in enumerate((84,86,88,None,84,81)):
        if m:S(np.sin(2*np.pi*np.cumsum(hz(m)*(1+.01*np.sin(2*np.pi*6*T(.2))))/SR)*env(.2,.03,1.5),11.8+i*.22,.14,.2)
    x=filt(noise(7.4),3800,5200)*(.5+.5*np.sign(np.sin(2*np.pi*9*T(7.4))))*(.5+.5*np.sin(2*np.pi*.8*T(7.4)));S(x,13.2,.05)
    for i in range(18):S(filt(noise(.08),900,4500)*env(.08,.01,5),13.3+i*.26,.2,-.2+.02*i)
    S(voice([600,820],.22,[(900,1000,200,1)],.05),14.75,.2);S(filt(noise(.5),500,2500)*env(.5,.1,3),18.7,.3);S(squeak(.3,300,360),19.3,.14)
    for i in range(4):S(filt(noise(.14),900,4000)*env(.14,.02,4),19.4+i*.28,.24)
    for i,m in enumerate((72,76,79,84)):S(bell(hz(m),1.4),20.8+i*.13,.2,(-1)**i*.3)
    for i in range(3):S(filt(noise(.9),300,900)*swell(np.ones(int(.9*SR)),.5),21.4+i*2.1,.10,-.3)
    S(voice([900,1250,800],.8,[(1200,1500,250,1),(2600,2500,300,.3)],.1),22.3,.22,.4);S(whoosh(.4,1200),24.1,.35,.3);S(filt(noise(.25),150,900)*env(.25,.01,5),24.45,.5,.3)
    for i in range(6):S(filt(noise(.1),800,3500)*env(.1,.01,5),24.7+i*.17,.26,.3)
    S(peep(.12,.55),25.8,.25,.4);S(peep(.14,.5),26.3,.2,.4);S(bell(hz(88),1.2),27.0,.15)
    for i in range(10):S(thud(.08,130),26.2+i*.2,.16)
    for i in range(3):S(step(.7),28.6+i*.3,.0+.18)
    S(ding(1),30.2,.25);S(bark(.18,1.05),30.95,.3);S(boing(.2,300),31.1,.2)
    for i in range(16):S(squeak(.12,520+90*(i%4),760+90*(i%4)),32.35+i*.21,.17,(-1)**i*.35);S(pop(.05,360+50*(i%4)),32.45+i*.21,.2)
    S(peep(.1,.6),33.2,.25);S(peep(.1,.7),34.1,.25);S(voice([500,380],.3,[(900,800,200,1)],.1),34.7,.25);S(bell(1046,.8),35.4,.2)
    M.out('sock','out/sock_video.mp4','out/sock_final.mp4')
def bleat(d=.8,p=1.):x=voice([330*p,400*p,390*p,330*p],d,[(800,950,180,1),(1700,1900,250,.7),(3000,2800,350,.35)],.08);t=T(d)[:len(x)];return x*(.6+.4*np.sin(2*np.pi*11*t))
def moo(d=1.6,p=1.):return voice([115*p,150*p,165*p,150*p,105*p],d,[(300,520,140,1),(750,950,200,.6),(2300,2200,350,.12)],.03,.008)
def clop(p=1.):return sweep(700*p,420*p,.05)*env(.05,.001,9)+.5*filt(noise(.05),800,3000)*env(.05,.001,14)
def goat():
    M=Mix(35);S=M.s
    B1=[(55,MAJ),(48,MAJ),(50,MAJ),(55,MAJ)]
    M.song(120,B1,.95,4.9,P1,g=.85);M.song(120,B1,5.0,7.9,P1,g=.85);M.song(150,B1,8.0,11.1,P2,g=.95);M.song(84,SNK,13.1,15.1,P3,g=.9);M.song(104,B1,15.2,17.0,P1,g=.7);M.song(96,SNK,19.2,24.2,P3,g=.95,hatg=.06);M.song(120,B1,28.6,30.5,P1,g=.85)
    S(bleat(.85),.05,.5);S(whoosh(.3),1.85,.3);S(clop(),2.2,.4);S(clop(.9),2.35,.35)
    for i in range(9):S(filt(noise(.05),900,5000)*env(.05,.002,8),2.6+i*.28,.12)
    S(squeak(.2,300,420),3.2,.25);S(filt(noise(1.0),300,2500)*env(1.0,.05,2),3.3,.35,.4)
    for i in range(5):S(thud(.1,300),3.4+i*.17,.35,.2+.12*i)
    S(bleat(.35,1.1),4.35,.22)
    S(whoosh(.25),4.95,.3);S(voice([90,86],1.1,[(300,320,300,1)],.6)*.5,5.2,.2);S(thud(.2,120),6.2,.6,.3)
    for i in range(14):S(thud(.09,170-5*i),6.42+i*.085,.35,min(.8,.2+.05*i))
    S(bleat(.25,.8),6.9,.15)
    S(whoosh(.25),7.95,.3)
    for i in range(6):S(clop(1+.1*(i%2)),8.02+i*.604,.6);S(clop(.85),8.1+i*.604,.45)
    S(bleat(.25,1.25),8.6,.28);S(bleat(.25,1.4),9.8,.28)
    for i in range(12):S(squeak(.07,500+30*(i%2),620),9.2+i*.12,.13,min(.8,.1+.07*i))
    S(filt(noise(1.4),120,700)*env(1.4,.2,2),9.2,.4,.4)
    S(whoosh(.5,1200),11.2,.25);S(filt(noise(1.6),300,900)*swell(np.ones(int(1.6*SR)),.5),11.3,.3);S(bell(hz(55),1.5),11.6,.2)
    for i in range(3):S(filt(noise(.06),900,5000)*env(.06,.002,8),12.1+i*.3,.22)
    for i,m in enumerate((55,58,55)):S(pluck(hz(m),.6),13.15+i*.18,.5)
    for i in range(6):S(filt(noise(.06),900,5000)*env(.06,.002,8),13.4+i*.27,.25)
    S(bleat(.3,.75),14.45,.3)
    for i in range(3):S(click(),15.5+i*.35,.5);S(squeak(.07,900,1000),15.55+i*.35,.12)
    S(filt(noise(.35),500,8000)*env(.35,.005,4),17.2,.4);S(np.sin(2*np.pi*1000*T(.12))*.6,17.5,.25);S(np.sin(2*np.pi*100*T(11.2))*.5+filt(noise(11.2),2500,6000)*.25,17.25,.045)
    x=filt(noise(11),4200,5400)*(.5+.5*np.sign(np.sin(2*np.pi*8*T(11))))*(.5+.5*np.sin(2*np.pi*.7*T(11)));S(x,17.3,.05)
    for i in range(8):S(clop(.9),18.0+i*.15,.3,-.7+.03*i)
    HT=[19.3,20.1,20.9,21.7,22.6,23.6]
    for i,h in enumerate(HT):
        S(whoosh(.35,1500),h,.3,-.6+.25*i);S(pluck(hz(60+[0,4,7,12,14,19][i]),.5),h+.46,.4);S(thud(.18,170-12*i) if i<5 else clop(),h+.46,.5,-.6+.25*i)
        if i<3:S(bleat(.22,1.5-.2*i),h+.5,.25,-.6+.25*i)
    S(moo(.5,1.1),22.7,.3,.4);S(clop(1.1),24.15,.5)
    S(bleat(.6,1.05),24.9,.4)
    for i in range(3):S(bleat(.3,1.5-.2*i),25.6+i*.18,.2,-.5+.3*i)
    S(snap(.3),26.6,.3);[S(pluck(f,1.2),26.65,.5) for f in(110,155,165)];S(click(),27.6,.3);S(filt(noise(.3),500,8000)*env(.3,.005,4),28.3,.35)
    S(bell(1046,.8),28.7,.25);S(bell(1318,.9),28.85,.25);S(bleat(.35),29.5,.3)
    S(sweep(200,520,1.3)*swell(np.ones(int(1.3*SR)),.85),31.0,.2);S(tick(),31.2,.2)
    S(thud(.4,80),32.5,.9);S(moo(1.7),32.62,.7)
    for i,m in enumerate((55,54,53,48)):S(pluck(hz(m),.7),33.9+i*.2,.45)
    S(clop(),34.6,.4)
    M.out('goat','out/goat_video.mp4','out/goat_final.mp4')
def zoom():
    M=Mix(36.5);S=M.s
    for r in range(4):
        a=r*8.5;M.song(104,SNK,a+.02,a+4.6,P3 if r%2 else P1,g=.7,hatg=.06);M.song(124,CAL,a+4.75,a+8.4,P2,g=.75)
        S(whoosh(.35),a,.35 if r else .2);S(pop(.1,500+60*r),a+.1,.4)
        for i in range(3):S(bell(880,.35),a+2.2+i*.83,.28);S(tick(),a+2.2+i*.83,.4)
        S(whoosh(.55),a+4.6,.5);S(ding(1.2),a+4.85,.35);S(bell(1568,.6),a+4.97,.25);S(bub(.8),a+4.75,.6)
    M.song(124,CAL,34,36.5,P2,g=.85)
    for k,t in dict(z1=.12,z2=4.8,z3=6.4,z4=8.62,z5=13.35,z6=15.0,z7=17.12,z8=21.85,z9=23.5,z10=25.6,z11=30.3,z12=32.0,z13=34.15).items():vo(M,k,t)
    M.s(bub(36.4),0,.3)
    S(squeak(.5,900,300),15.0,.18);S(bub(.7),15.3,.8);S(sweep(150,600,.35)*env(.35,.05,2),16.15,.35);S(pop(.12,300),16.4,.5)
    for i in range(3):S(thud(.12,95),32.3+i*.32,.5)
    S(ding(1.5),35.4,.3)
    M.out('zoom','out/zoom_video.mp4','out/zoom_final.mp4')
def fakefish():
    M=Mix(35);S=M.s
    M.song(108,SNK,0,5.6,P1,g=.75,hatg=.07);M.song(120,CAL,5.8,8.7,P2,g=.75);M.song(112,SNK,8.8,14.6,P1,g=.75,hatg=.07);M.song(120,CAL,14.8,17.9,P2,g=.75);M.song(96,SNK,18,23.7,P3,g=.95,hatg=.06);M.song(132,SUN,29.0,35,P2,g=.9)
    for k,t in dict(f1=.1,f2=1.45,f3=6.3,f4=8.95,f5=14.95,f6=18.15,f7=24.0,f8=26.5,f9=28.95,f10=32.1).items():vo(M,k,t)
    M.s(bub(34.8),0,.32);S(bub(.5),0,.6);S(pop(.1,600),.02,.4)
    for a in(2.9,11.9,21.0):
        for i in range(3):S(bell(880,.35),a+i*.9,.28);S(tick(),a+i*.9,.4)
    for a in(5.6,14.6,23.7):S(ding(1.2),a,.4);S(bell(1568,.6),a+.12,.25);S(whoosh(.4),a,.3)
    t=.2;k=0
    while t<7.9:S(click(.02),t,.16 if t<5.5 else .3*max(.2,1-(t-7)/1.0) if t>7 else .3);t+=.14 if t<7 else .14+(t-7)*.12
    S(np.sin(2*np.pi*np.cumsum(np.interp(T(.7),[0,.7],[320,90]))/SR)*env(.7,.01,2),7.3,.3);S(click(),8.15,.4)
    for a in(10.6,12.7):S(whoosh(.8,1800),a,.45)
    S(whoosh(.7,2500),14.9,.35);S(filt(noise(.2),700,4000)*env(.2,.002,8),15.9,.35)
    S(squeak(.3,300,500),25.0,.2);S(sweep(140,420,.8)*swell(np.ones(int(.8*SR)),.7),25.0,.35);S(bub(1.2),25.1,1.0);S(pop(.15,250),25.85,.5);S(boing(.4,200),25.9,.3)
    S(snap(.3),28.3,.3)
    for i in range(3):S(pop(.12,450+90*i),28.5+i*.25,.5,[.4,.5,-.5][i])
    for i in range(5):S(whoosh(.4,2200),29.2+i*.12,.25,.1*i)
    for i in range(12):S(squeak(.06,1000+120*(i%3),1300+120*(i%3)),31.0+i*.32,.09,(-1)**i*.5)
    S(ding(1.5),33.9,.3)
    M.out('fakefish','out/fakefish_video.mp4','out/fakefish_final.mp4')
def hermit():
    M=Mix(35.5);S=M.s
    M.song(112,SUN,.9,3.1,P1,g=.7);M.song(104,SNK,3.2,10.7,P1,g=.7,hatg=.06);M.song(96,SNK,10.8,19.0,P3,g=.85,hatg=.05);M.song(126,CAL,19.2,21.6,P2,g=.85);M.song(100,SNK,21.8,24.1,P3,g=.8);M.song(116,SUN,24.2,31.6,P1,g=.7,hatg=.06);M.song(132,SUN,33.0,35.5,P2,g=.9)
    for k,t in dict(h1=.15,h2=3.25,h3=5.75,h4=12.4,h5=16.45,h6=19.2,h7=21.95,h8=24.25,h9=29.65,h10=32.05).items():vo(M,k,t)
    M.s(bub(35.3),0,.3)
    for i in range(5):S(squeak(.14,400+40*i,520+60*i),.05+i*.18,.2)
    S(pop(.16,300),1.0,.7);S(boing(.35,260),1.02,.35);S(whoosh(.5,1500),1.05,.3);S(thud(.15,200),1.8,.35,.4)
    for i in range(3):S(pop(.09,520+120*i),3.35+i*.35,.45,-.5+.5*i)
    for i in range(3):S(bell(880,.35),7.9+i*.9,.28);S(tick(),7.9+i*.9,.4)
    for b,n in((10.8,8),(15.2,6)):
        for i in range(n):S(click(.03),b+.03+i*.12,.28)
    S(whoosh(.9,1200),12.0,.4,-.4);S(womp(),13.0,.18);S(bub(.8),13.4,.6)
    S(pop(.14,220),16.75,.7,.3);S(voice([240,200],.25,[(500,420,200,1),(1100,900,300,.4)],.15),16.8,.3,.3)
    S(whoosh(.5,2200),19.6,.4);S(pop(.2,260),20.3,.7);S(ding(1.2),20.32,.35);S(bell(1568,.6),20.44,.25)
    for i in range(9):S(click(.03),20.5+i*.15,.3,(-1)**i*.4)
    for i,b in enumerate((25.5,26.5,27.5)):S(whoosh(.4,1800+300*i),b,.35,.2*i);S(pop(.14,330+90*i),b+.58,.6,.2*i);S(bell(hz(76+[0,3,7][i]),.7),b+.6,.22,.2*i)
    for i in range(8):S(click(.03),29.0+i*.3,.2,(-1)**i*.4)
    S(whoosh(.4,2400),32.4,.3);S(click(),33.0,.7);S(bell(2093,.6),33.02,.3);S(boing(.2,420),33.05,.25)
    M.out('hermit','out/hermit_video.mp4','out/hermit_final.mp4')
def raccoon():
    M=Mix(34.5);S=M.s
    M.song(118,CAL,0,4.2,P1,g=.8);M.song(108,CAL,6.8,9.2,P1,g=.75);M.song(88,SNK,11.6,14.3,P3,g=.9);M.song(144,SUN,14.6,17.0,P2,g=1.0);M.song(116,SUN,19.7,25.3,P2,g=.85,hatg=.08);M.song(120,CAL,28.7,32.9,P1,g=.8)
    x=filt(noise(34.4),300,2600)*(.6+.4*np.sin(2*np.pi*.4*T(34.4)));S(x,0,.045)
    for i in range(9):S(blub(.8+.5*((i*7)%5)/4),1.0+i*3.7,.12,(-1)**i*.5)
    S(mrrp(.25,.9),.05,.35);S(splash(.5),.62,.5)
    for i in range(12):S(filt(noise(.12),900,5000)*env(.12,.03,3),.85+i*.21,.28,.1*(-1)**i);S(squeak(.06,700+60*(i%2),820),.88+i*.21,.09)
    S(splash(.3),3.5,.3);S(mrrp(.3,.7),4.35,.35);S(squeak(.1,600,900),4.8,.12,-.3);S(squeak(.1,600,900),5.2,.12,.3);S(pluck(hz(55),.6),5.65,.45)
    S(splash(.35),7.6,.3)
    for i in range(3):S(filt(noise(.2),700,3500)*env(.2,.06,3),7.8+i*.35,.22)
    S(pop(.1,300),8.75,.3);S(womp(),9.6,.24);S(whine(.7,.6),10.6,.22)
    for i in range(5):S(tick(),12.4+i*.38,.3)
    S(splash(.2),14.35,.3);S(whoosh(.25,2500),14.45,.4)
    for i,m in enumerate((67,71,74,79)):S(bell(hz(m),.9),14.65+i*.09,.3)
    for i in range(4):S(mrrp(.2,1.2+.1*i),15.1+i*.4,.25);S(thud(.1,140),15.05+i*.35,.25)
    for i in range(7):S(filt(noise(.07),900,5000)*env(.07,.002,7),17.12+i*.055,.45)
    S(pluck(hz(43),1.2),17.6,.55);S(whine(.5,.65),18.35,.22)
    S(whoosh(.4,1800),19.55,.35,.3)
    for i in range(13):S(blub(.5+.25*(i%3)),20.0+i*.38,.35,[-.5,.1,.5][i%3]);S(pop(.05,380),20.05+i*.38,.18,[-.5,.1,.5][i%3])
    for i in range(6):S(step(.8),24.45+i*.19,.38,-.5+.08*i)
    S(snap(.3),25.75,.3);[S(pluck(f,1.1),25.8,.5) for f in(110,155,165)]
    for k in range(3):S(blub(.6),26.4+k*.45,.3,-.4+.4*k)
    S(splash(.35),27.95,.4);S(whoosh(.5,1800),28.0,.35);S(pop(.12,420),28.6,.5);S(ding(1.2),28.65,.35);S(mrrp(.3,1.15),29.1,.35)
    for i in range(5):S(blub(1.0+.1*i),29.4+i*.3,.25,-.4+.2*i)
    S(tick(),31.9,.3,-.3);S(tick(),32.3,.3,.3);S(sweep(300,560,.7)*swell(np.ones(int(.7*SR)),.9),32.5,.18)
    S(splash(.6),33.2,.6);S(boing(.4,200),33.3,.3);S(pluck(hz(48),.9),33.9,.5)
    M.out('raccoon','out/raccoon_video.mp4','out/raccoon_final.mp4')
def honk(d=.22,p=1.):return voice([300*p,360*p,270*p],d,[(900,800,160,1),(1900,1700,260,.6),(2900,2800,350,.3)],.15)
def pebble():
    M=Mix(35);S=M.s
    M.song(112,SNK,0,2.3,P3,g=.9);M.song(112,CAL,2.4,4.9,P1,g=.8);M.song(96,SNK,8.0,10.9,P3,g=.9,hatg=.06);M.song(152,SNK,11.0,14.0,P2,g=.9);M.song(172,SNK,14.0,16.9,P2,g=.95);M.song(84,SUN,26.8,31.3,P1,g=.8,hatg=.05);M.song(126,CAL,31.5,35,P2,g=.85)
    x=filt(noise(34.8),200,900)*(.55+.45*np.sin(2*np.pi*.17*T(34.8)));S(x,0,.05)
    sq=lambda t,g=.2,p=0:S(filt(noise(.09),1500,6000)*env(.09,.02,4),t,g,p)
    S(clop(1.3),.42,.55);S(honk(.18,1.2),.62,.25)
    for i in range(7):sq(.75+i*.2,.24,-.3+.06*i)
    S(clop(1.2),2.72,.5);S(ding(1.3),2.78,.25);S(honk(.25,1.1),3.35,.32);S(honk(.2,.9),4.1,.25,-.5)
    S(whoosh(.7,2600),5.1,.5,.3);S(clop(1.4),5.72,.6);S(filt(noise(1.2),900,5000)*env(1.2,.02,2),5.7,.28);S(honk(.3,1.05),6.35,.35);S(clop(1.2),7.4,.5,.4);S(honk(.15,1.3),7.6,.22,.4)
    for i in range(6):sq(8.05+i*.16,.18,-.3+.1*i);S(pluck([98,104,110,117,110,104][i],.3),8.05+i*.16,.35)
    S(clop(1.4),9.37,.55,.4)
    for i in range(6):sq(9.55+i*.15,.24,.4-.12*i)
    S(honk(.28,.85),9.8,.33,.4);S(clop(1.2),10.76,.5,-.4)
    t=11.05
    for k,d in enumerate((.62,.62,.62,.52,.52,.46,.42,.38,.34,.3,.28,.26,.24)):
        S(whoosh(d*.8,2200+90*k),t,.3,(k%3-1)*.4);S(clop(1.1+.04*k),t+d-.03,.5,((k+1)%3-1)*.5)
        if k%2==0:S(honk(.13,.95+.05*k),t+.1,.24,(k%3-1)*.5)
        t+=d
    S(thud(.2,150),17.0,.6)
    for i in range(9):S(squeak(.2,420+35*i,520+40*i),17.3+i*.33,.14,(-1)**i*.3);S(honk(.12,.8+.03*i),17.4+i*.33,.18,(i%3-1)*.5)
    S(pop(.18,300),20.35,.8);S(whoosh(.9,2600),20.4,.4);S(sweep(500,1500,.9)*env(.9,.2,1),20.4,.12);S(sweep(1500,450,.9)*env(.9,.3,1),21.3,.12);S(thud(.18,170),22.2,.55);sq(22.22,.3)
    for a,b in((22.95,2),(23.6,2),(24.3,3)):
        for i in range(b):S(click(.03),a+i*.11,.45)
    S(filt(noise(.14),1500,8000)*env(.14,.002,6),24.55,.6);
    for i in range(14):S(click(.02),24.7+i*.095,.22+.02*i)
    S(filt(noise(.25),1200,9000)*env(.25,.002,6),26.05,.7);S(pop(.16,420),26.07,.6)
    for i,m in enumerate((72,76,79,84)):S(bell(hz(m),1.0),26.15+i*.08,.25)
    for a in(26.75,27.55,28.25):S(peep(.16,.8),a,.42);S(peep(.13,.9),a+.17,.3)
    for i in range(3):S(honk(.3,.72+.06*i),29.1+i*.12,.16,(i-1)*.5)
    for i in range(6):sq(31.55+i*.13,.16,-.05*i)
    S(clop(1.7),32.68,.55,-.4);S(honk(.2,1.1),33.05,.28,-.4)
    for i in range(12):sq(33.15+i*.14,.2,-.4+.08*i)
    S(peep(.12,.9),34.0,.35,.2);S(honk(.2,.85),34.35,.28)
    M.out('pebble','out/pebble_video.mp4','out/pebble_final.mp4')
def count():
    M=Mix(36);S=M.s
    M.song(120,SNK,0,4.4,P1,g=.75,hatg=.07);M.song(126,CAL,7.25,9.4,P2,g=.85);M.song(124,SNK,9.5,16.9,P1,g=.75,hatg=.07);M.song(126,CAL,19.9,22.1,P2,g=.85);M.song(112,SNK,22.2,25.9,P1,g=.75,hatg=.06);M.song(126,CAL,28.75,30.2,P2,g=.8);M.song(132,SUN,32.05,36,P2,g=.95)
    for k,t in dict(n1=.1,n2=4.6,n3=7.35,n4=9.6,n5=17.15,n6=19.95,n7=22.3,n9=28.85,n10=32.05,n11=34.1).items():vo(M,k,t)
    M.s(bub(35.8),0,.3);S(pop(.1,500),0,.4)
    for a,d in((.05,-1),(.9,-1),(1.7,1),(2.6,-1),(3.4,1),(10.0,-1),(10.5,-1),(11.5,1),(12.1,1),(13.1,1),(13.9,-1),(14.9,-1),(15.7,1),(22.6,-1),(23.4,1),(24.1,-1),(25.0,1)):
        for i in range(7):S(click(.03),a+i*.125,.32,d*(.7-.1*i))
    S(blub(.6),14.3,.3);S(squeak(.1,900,700),14.7,.1)
    for a in(4.5,17.1,26.0):
        for i in range(3):S(bell(880,.35),a+i*.9,.28);S(tick(),a+i*.9,.4)
    for a,n in((7.2,5),(19.8,4),(28.7,2)):
        S(whoosh(.35,2000),a,.35)
        for i in range(n):S(pop(.1,420+80*i),a+.15+i*.18,.5,-.4+.2*i);S(bell(hz(72+[0,4,7,12,16][i]),.6),a+.18+i*.18,.24)
    S(filt(noise(1.7),40,260)*swell(np.ones(int(1.7*SR)),.7),30.3,.9);S(filt(noise(1.2),300,1800)*swell(np.ones(int(1.2*SR)),.6),30.7,.3);S(sweep(60,140,.9)*env(.9,.3,2),31.0,.7);S(boing(.5,120),31.7,.4)
    S(thud(.35,80),32.05,.8);S(bell(hz(84),1.0),32.1,.3)
    for i in range(6):S(click(.03),32.4+i*.45,.35,(-1)**i*.6)
    M.out('count','out/count_video.mp4','out/count_final.mp4')
def lunch():
    M=Mix(36.5);S=M.s
    M.song(92,SNK,2.8,14.4,P3,g=.95,hatg=.07);M.song(104,SNK,14.6,18.9,P1,g=.75,hatg=.07);M.song(92,SNK,23.0,26.2,P3,g=.95,hatg=.05);M.song(116,CAL,26.6,36.5,P1,g=.72,hatg=.06)
    for k,t in dict(l1=.35,l2=2.9,l3=5.9,l4=10.25,l5=14.65,l6=19.15,l7=23.3,l8=26.7,l9=29.65,l10=34.1).items():vo(M,k,t)
    M.s(bub(36.3),0,.3);S(snap(.3),0,.3);[S(pluck(f,1.2),.02,.5) for f in(110,155,165)]
    for i in range(3):S(pop(.1,420+90*i),2.95+i*.25,.4,[-.6,.6,-.5][i])
    for i in range(9):S(click(.03),6.95+i*.12,.32,-.5+.04*i)
    bz=lambda:voice([190,170],.25,[(400,380,200,1),(900,800,300,.5)],.1)
    S(bz(),8.1,.4,-.4);S(bz(),12.6,.4,.4);S(whoosh(.4,1800),10.05,.3)
    for i in range(3):S(bell(880,.35),16.2+i*.9,.28);S(tick(),16.2+i*.9,.4)
    S(sweep(150,600,.35)*env(.35,.05,2),19.3,.4);S(pop(.14,300),19.65,.5)
    S(filt(noise(1.1),300,3500)*env(1.1,.01,2),20.35,.35);S(voice([420,300,520,260,420,200],1.0,[(500,700,200,1),(1300,900,300,.5)],.5),20.35,.35,-.2);S(bub(1.2),20.4,1.2)
    S(sweep(120,320,1.2)*swell(np.ones(int(1.2*SR)),.8),23.0,.3,.3);S(squeak(.2,500,700),24.1,.12,.4)
    S(snap(.3),26.3,.4);S(thud(.3,90),26.35,.8);S(ding(1.3),26.45,.3)
    for i in range(3):S(squeak(.12,900+100*i,1200+100*i),27.4+i*.3,.12,.4)
    for i in range(6):S(filt(noise(.09),600,4000)*env(.09,.003,6),33.35+i*.22,.35)
    S(ding(1),34.9,.3);S(bell(hz(79),1),35.1,.25)
    M.out('lunch','out/lunch_video.mp4','out/lunch_final.mp4')
def sheep4():
    M=Mix(36);S=M.s
    M.song(76,SUN,0,5.0,P3,drums=False,g=1.0);M.song(104,SNK,9.8,12.6,P1,g=.75,hatg=.05);M.song(88,SNK,13.0,16.2,P3,g=.95);M.song(100,SUN,16.8,19.6,P1,g=.7,hatg=.04);M.song(72,SUN,19.9,23.0,P3,drums=False,g=1.0);M.song(168,CAL,25.0,29.6,P2,g=.95);M.song(70,SUN,32.5,36,P3,drums=False,g=1.05)
    x=filt(noise(35.8),4300,5300)*(.5+.5*np.sign(np.sin(2*np.pi*8*T(35.8))))*(.5+.5*np.sin(2*np.pi*.6*T(35.8)));S(x,0,.035)
    for i,a in enumerate((.0,1.55,3.15)):S(whoosh(.45,1500),a,.3);S(bleat(.35,1.05+.05*i),a+.1,.3,.2);S(bell(hz(76+[0,2,4][i]),1.1),a+.25,.28);S(thud(.14,150),a+.62,.35,.4)
    for i in range(5):S(step(.8),4.65+i*.18,.25,-.6+.08*i)
    S(pluck(hz(53),.8),5.75,.5);S(bleat(.45,.8),7.0,.35,-.4)
    for i in range(3):S(squeak(.09,500,430),7.9+i*.35,.14,-.4)
    S(bleat(.3,.72),8.75,.32,-.4)
    S(thud(.15,150),9.85,.4);S(sweep(200,420,.25),10.05,.15);S(boing(.35,230),10.35,.4);S(whoosh(.7,2200),10.4,.45);S(thud(.25,110),11.5,.8,.3)
    S(bark(.18,1.1),12.0,.35,.3);S(bleat(.25,.9),12.3,.25,-.4)
    for i in range(5):S(voice([170,215,180],.35,[(500,650,200,1),(1100,1000,300,.3)],.25),13.05+i*.66,.28,-.3);S(filt(noise(.3),200,900)*swell(np.ones(int(.3*SR)),.5),13.1+i*.66,.35,-.3);S(squeak(.2,300+20*i,360+20*i),13.2+i*.66,.13)
    S(bleat(.3,.75),15.6,.28)
    S(thud(.25,120),16.6,.6,-.4)
    for i in range(6):S(step(.8),16.5+i*.17,.25,-.2+.1*i)
    S(click(),17.45,.5,.5);S(squeak(.5,420,640),17.5,.22,.5);S(clop(.8),17.95,.4,.5)
    for i in range(6):S(step(.8),18.0+i*.2,.25,.5)
    S(squeak(.3,600,430),19.0,.15,.5);S(clop(.8),19.3,.45,.5);S(womp(),18.3,.16,-.3)
    S(bell(hz(84),1.3),20.05,.3)
    for i in range(3):S(filt(noise(1.0),200,800)*swell(np.ones(int(1.0*SR)),.5),21.3+i*.6 if i<2 else 22.4,.1)
    n=int(7.2*SR);S(filt(noise(7.2),30,140)*np.clip(np.linspace(0,1.4,n),0,1)*np.clip(np.linspace(8,0,n),0,1),22.9,1.0)
    S(snap(.2),23.55,.25)
    rs2=np.random.RandomState(4)
    for i in range(46):S(step(.7+.5*rs2.rand()),24.8+i*.1,.35,rs2.uniform(-.7,.7))
    for i in range(12):S(bleat(.22,.8+.6*rs2.rand()),25.0+i*.38,.26,rs2.uniform(-.7,.7))
    for i in range(14):S(bell(hz(72+i),.3),25.0+i*(.42-.012*i),.12)
    S(click(),29.8,.4);S(tick(),30.4,.3,-.4);S(tick(),31.3,.3,.4);S(bleat(.2,1.3),31.9,.22,.4)
    for i in range(2):S(filt(noise(1.2),150,700)*swell(np.ones(int(1.2*SR)),.55),32.9+i*1.6,.2);S(voice([95,80],.8,[(300,280,200,1)],.9),32.95+i*1.6,.12)
    S(bleat(.3,.6),34.9,.12,.3)
    M.out('sheep4','out/sheep4_video.mp4','out/sheep4_final.mp4')
def knock(d=.12,f=260):
    t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.7*t))*np.exp(-t*45)*.8+filt(noise(d),400,2500)*np.exp(-t*160)*.5
def table():
    M=Mix(35);S=M.s
    M.song(108,SNK,0,2.3,P1,g=.8,hatg=.06);M.song(108,SNK,4.6,7.1,P1,g=.8,hatg=.06);M.song(132,SUN,9.4,14.1,P2,g=.85);M.song(150,CAL,17.3,20.1,P2,g=.8);M.song(152,SUN,22.9,31.0,P2,g=1.05);M.song(108,SNK,32.4,35,P1,g=.8,hatg=.06)
    ev=[(0,e) for e in(.55,5.75,9.95,12.6,14.1,18.0,20.6,26.6,29.0)]+[(1,e) for e in(10.75,13.1,17.2,19.6,27.3,)]+[(2,e) for e in(11.45,18.8,28.0)]+[(3,e) for e in(12.1,16.6,21.3,25.9,28.5)]
    for k,e in ev:
        op=17.2<e+.6<31
        S(filt(noise(.16),600,2600)*np.linspace(.3,1,int(.16*SR)),e-.17,.25,.4);S(sweep(900,420,.4),e+.02,.1,.5)
        if op:S(boing(.3,[260,220,340,190][k]),e+.62,.3,.6);S(boing(.3,[290,250,380,210][k]),e+1.42,.3,-.6)
        if e>31:continue
        (S(ding(.35),e+2.37,.4,-.5) if k==0 else S(knock(.12,[0,260,420,200][k]),e+2.37,.5,-.4))
    S(tick(),2.45,.25);S(squeak(.1,500,640),3.2,.13)
    for i in range(6):S(step(.7),4.65+i*.18,.25,-.5+.15*i)
    S(womp(),7.7,.2);S(meow(.3,.9),8.4,.3)
    for i,a in enumerate((8.6,9.2,9.4)):S(knock(.12,[260,420,200][i]),a+.33,.6,[-.2,-.6,0][i])
    for a in(9.95,10.75,11.45,12.1,12.6,13.1,14.1):S(whoosh(.14,2500),a-.16,.4,.3)
    S(pluck(hz(60),.6),14.95,.3);S(pluck(hz(63),.8),15.4,.3)
    S(whoosh(.9,1600),16.35,.5);[S(bell(hz(m),.9),17.3+.08*i,.2) for i,m in enumerate((72,76,79,84))]
    S(meow(.18,1.6),17.9,.35);S(meow(.25,1.1),18.7,.3,.3)
    for i in range(7):S(squeak(.05,500+20*i,540+20*i),21.65+i*.12,.07,.3)
    for a in(23.0,26.6,27.55):
        S(whoosh(.5,2000),a,.4,.4);S(boing(.45,170),a+.62,.55,.6);S(boing(.45,190),a+1.42,.55,-.6);S(thud(.2,130),a+2.37,.5,-.4)
    S(boing(.45,190),25.4,.5,-.6);S(thud(.18,150),26.35,.45,-.4)
    S(meow(.6,1.3),23.1,.45);S(meow(.5,1.7),25.2,.4);S(meow(.5,1.35),27.0,.35);S(meow(.4,1.75),28.0,.35);S(meow(.25,1.8),30.2,.35,-.3);S(meow(.25,1.2),30.6,.3,.2)
    S(whoosh(.9,1200),31.4,.4);S(squeak(.25,380,430),34.1,.16,.3)
    M.out('table','out/table_video.mp4','out/table_final.mp4')
def vacuum():
    M=Mix(36);S=M.s
    M.song(100,SNK,0,5.1,P1,g=.75,hatg=.05);M.song(126,SNK,7.8,14.1,P2,g=.8);M.song(140,CAL,18.6,24.8,P2,g=.85);M.song(128,SUN,27.9,36,P2,g=1.05)
    def mot(a,b,g=.05,f=118):
        n=T(b-a);e=np.clip(n/.4,0,1)*np.clip((b-a-n)/.4,0,1);S((np.sin(2*np.pi*f*n+.6*np.sin(2*np.pi*3*n))+.5*np.sin(2*np.pi*f*2*n)+.25*np.sin(2*np.pi*f*5*n))*e,a,g);S(filt(noise(b-a),500,2200)*e,a,g*1.4)
    mot(0,7.6,.06);mot(7.6,10.6,.035,96);mot(10.6,18.2,.06);mot(18.2,25.2,.06,132);mot(25.2,27.7,.03,96);mot(27.7,35.9,.05,140)
    for a in(.42,1.22):S(bark(.17,1.1),a,.5,-.3)
    rs2=np.random.RandomState(2)
    for a in list(rs2.uniform(.6,5.0,30))+list(rs2.uniform(29.5,33.5,24)):S(tick(),a,.14,rs2.uniform(-.4,.4))
    S(pluck(hz(50),.9),5.3,.6);S(voice([120,100],.7,[(400,400,200,1)],.6),5.6,.35)
    for a in(8.5,8.9,9.3,9.7,10.1):S(bark(.16,1.0),a-.06,.6,-.2)
    S(bell(hz(79),.4),10.35,.25,.3);S(bell(hz(74),.5),10.5,.25,.3)
    for a in(12.2,13.1):S(thud(.2,130),a,.8);S(squeak(.12,700,500),a+.04,.15)
    S(womp(),13.4,.16);S(whoosh(.35,2400),15.05,.4);S(ding(.3),15.35,.35);S(yelp(.3) if 'yelp' in globals() else bark(.25,1.5),15.6,.4,-.3)
    S(meow(.25,1.3),17.0,.4,.3);S(whoosh(.5,1800),17.15,.35,.5)
    for a in(18.3,18.75,22.4,22.6):
        n=T(.16);S(np.sign(np.sin(2*np.pi*620*n))*.3*np.exp(-n*6)+np.sin(2*np.pi*930*n)*.4*np.exp(-n*6),a,.35,.5 if a<20 else 0)
    S(meow(.4,1.5),20.9,.4,.2);S(squeak(.3,420,760),21.2,.18,-.3)
    S(bell(hz(76),.5),25.25,.2);S(bark(.15,1.35),26.2,.4,-.3);S(meow(.25,1.2),26.8,.35,.3);S(whoosh(.3,2400),25.55,.3);S(thud(.12,190),26.05,.4,-.4)
    S(whoosh(.4,2000),27.95,.45);S(thud(.2,120),28.6,.6);[S(bell(hz(m),.8),28.05+.07*i,.2) for i,m in enumerate((72,76,79,84))]
    for a in(29.6,31.2):S(bark(.15,1.25),a,.42)
    for i in range(4):S(tick(),29.0+i*.12,.3)
    S(meow(.3,1.4),32.2,.35,.4);S(ding(.8),35.0,.3)
    M.out('vacuum','out/vacuum_video.mp4','out/vacuum_final.mp4')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
