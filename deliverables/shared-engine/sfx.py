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
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
