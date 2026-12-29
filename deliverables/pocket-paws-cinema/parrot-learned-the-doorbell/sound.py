# Runs inside deliverables/shared-engine/sfx.py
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
