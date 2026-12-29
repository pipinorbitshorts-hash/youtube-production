from snd import *
M=Mix(33.4);S=M.s
P=[(50,MIN),(55,MAJ),(48,MAJ),(57,MIN)];pat=[[0,None,1,None,2,1,None,3],[2,None,None,1,0,None,1,None]]
# tower and collapse
for i in range(3):S(squeak(.2,300+40*i,360+40*i),.04+i*.18,.2)
S(sweep(300,900,.5)*env(.5,.05,1),.1,.1);S(whoosh(.6),.62,.7);S(sweep(1000,260,.8)*env(.8,.03,1.5),.66,.2)
for t,p in((1.15,-.3),(1.4,.5),(1.45,-.5),(1.6,.5)):S(thud(.25,150),t,.7,p);S(pop(.08,320),t,.25,p)
for t in(1.06,1.5,1.95):S(bell(560,.35),t,.4);S(thud(.18,230),t,.6)
S(squeak(.4,240,420),2.2,.4);S(boing(.4,130),2.25,.4)
# pressure: hiss and creaks grow until the tab lifts
n=int(12.8*SR);x=filt(noise(12.8),3000,9000)*np.interp(np.arange(n)/SR,[0,6,12.6,12.8],[.25,.35,1,0]);S(x,2.2,.045)
for t in np.arange(3.0,14.6,1.05):S(squeak(.35,180+rs.randint(60),240+rs.randint(120)),t+rs.rand()*.3,.12+.012*t)
for i in range(5):S(pop(.08,330),3.3+i*.03,.18,(i-2)*.3);S(whoosh(.35),4.72+i*.09,.35,-.3);S(thud(.12,260),5.25+i*.09,.3,-.4)
S(whoosh(.3),6.0,.4,-.4);S(bell(310,.6),6.55,.5,-.4);S(click(),6.55,.6,-.4)
M.song(100,[(50,MIN),(51,MAJ)],6.7,11.3,[[0,None,None,None,1,None,None,None],[0,None,None,1,None,None,2,None]],drums=False,g=.85,seed=4)
for i in range(5):S(pop(.07,280),7.0+i*.8,.22,-.3)
t=11.4
while t<14.5:k=(t-11.4)/3.1;S(thud(.16,85),t,.5+.4*k);S(thud(.12,75),t+.17,.35+.3*k);t+=.8-.32*k
S(np.sin(2*np.pi*1200*T(3))*np.linspace(0,1,3*SR)**2*(1+.5*np.sin(2*np.pi*9*T(3))),11.5,.03)
S(click(),14.6,.9);S(squeak(.2,900,1400),14.62,.25);S(snap(.12),14.8,.5)
S(filt(noise(.35),2500,9000)*env(.35,.01,5),15.0,.35);S(sweep(420,190,.45)*env(.45,.02,3),15.02,.25);S(pop(.12,500),16.45,.5)
S(np.sin(2*np.pi*500*T(.1))*env(.1,.01,3),16.75,.15)
M.song(132,P,17.0,20.35,pat,g=.85,hatg=.09)
for i in range(26):S(squeak(.09,500+rs.randint(700),420+rs.randint(500)),17.3+i*.11+rs.rand()*.03,.09,rs.uniform(-.7,.7))
# mint: everything stops
S(filt(noise(.18),400,3000)*env(.18,.005,4),20.35,.35);S(sweep(300,90,.3)*env(.3,.01,2),20.35,.25)
for i in range(4):S(click(),20.75+i*.24,.3+.05*i,.2)
x=sweep(1500,420,2.05,1.4)*np.minimum(1,T(2.05)/.2);S(x,21.75,.12);S(thud(.5,60),22.0,.6);S(thud(.5,60),22.8,.6)
S(pop(.14,700),23.86,.9);S(bell(1900,.5),23.87,.2)
x=sweep(90,700,.32,1.5);S(x*np.linspace(.2,1,len(x)),24.04,.35);x=noise(.32);S(filt(x,500,5000)*np.linspace(0,1,len(x))**2,24.04,.4)
# geyser
S(thud(.9,90),24.35,1.6);S(snap(.4),24.35,1.0);d=3.2;x=filt(noise(d),120,7000)*np.interp(T(d),[0,.03,1.8,2.6,d],[0,1,.85,.35,0]);S(x,24.35,.55);S(filt(noise(d),40,220)*np.interp(T(d),[0,.03,1.8,d],[0,1,.9,0]),24.35,1.0)
for i in range(6):S(sweep(500+i*70,1500+i*110,.8)*env(.8,.03,1.6),24.42+i*.08,.08,(i-2.5)*.3);S(whoosh(.5),24.5+i*.15,.4,(-1)**i*.6)
for i,p in enumerate((-.7,-.45,-.2,.0,.15)):
    t=27.75+[0,1,2,4,5][i]*.13+.42;S(thud(.2,190),t,.75,p);S(pop(.09,260+i*40),t,.35,p);S(squeak(.12,500,300),t,.12,p)
for i in range(5):S(pop(.05,900+rs.randint(500)),28.95+i*.17,.12,rs.uniform(-.6,.4))
for i,m in enumerate((84,81,77,76,72,69,65,64)):S(bell(hz(m),.7),29.15+i*.23,.13,.5)
S(thud(.15,220),31.0,.5,.6);S(bell(560,.3),31.0,.3,.6);S(whoosh(.5,1500),31.1,.25,.6)
S(squeak(.2,500,900),31.4,.25,.3);S(bell(900,.3),31.5,.3,.3)
M.song(132,[(60,MAJ),(65,MAJ),(67,MAJ),(60,MAJ)],31.55,33.35,[[0,1,2,3,4,None,3,None],[4,None,5,4,3,None,4,None]],g=1.05)
M.out('s_soda','out/s_soda_video.mp4','out/nobody-stand-near-the-shaken-soda.mp4')
