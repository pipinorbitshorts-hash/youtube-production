# Runs inside deliverables/shared-engine/sfx.py
def hamster():
    M=Mix(36);S=M.s;rs=np.random.RandomState(9)
    M.song(112,SNK,0,5.6,P1,g=.75,hatg=.07);M.song(116,SNK,5.8,15.2,P1,g=.8,hatg=.08);M.song(92,SNK,15.4,21.8,P3,g=.75,hatg=.05);M.song(104,CAL,28.2,31.4,P1,g=.6,hatg=.04);M.song(116,SNK,32.0,36,P1,g=.8,hatg=.07)
    def crunchs(a,n,g=.35):
        for i in range(n):S(filt(noise(.05),1200,6000)*env(.05,.003,6),a+i*.12,g)
    def inch(a,p=0,k=1.):S(bpop(1.2*k),a,.6,p);S(boing(.25,360*k),a+.02,.3,p)
    S(peep(.1,.8),.35,.2);S(pop(.07,700),1.2,.3);inch(1.78,-.3,1.3);crunchs(1.9,6)
    for a,p in((3.75,.3),(4.3,-.3),(4.85,.3)):S(whoosh(.3,1500),a-.5,.2,p);inch(a,p,1.3)
    crunchs(4.95,5)
    for a,b,p,k in((6.4,8.05,-.3,.95),(9.3,11.0,.3,.75),(12.4,14.2,-.3,.7)):S(whoosh(.5,900),a-1.1,.3,p*2);S(pop(.08,560),a+.5,.35);S(squeak(.5,420*k,760*k),b-.5,.13);inch(b,p,k)
    crunchs(8.15,4);
    for i in range(4):S(tick(),12.6+i*.35,.3,-.2)
    def alarm(a,d):
        t=T(d);x=np.sign(np.sin(2*np.pi*22*t))*.5+.5;S(filt((np.sin(2*np.pi*2100*t)+.6*np.sin(2*np.pi*2710*t))*x,60,900),a,.5,-.3);S(filt(noise(d),100,500)*x,a,.2,-.3)
    alarm(14.7,.8);alarm(19.6,1.3)
    for i in range(7):S(step(),15.35+i*.12,.25,.4)
    S(meow(.6,1.,True),16.3,.55,.3);S(peep(.12,.7),18.2,.25);S(peep(.12,.75),18.6,.25);S(meow(.4,.8),21.0,.3,.3)
    S(filt(noise(1.2),2000,7000)*np.hanning(len(noise(1.2))),21.2,.08,.2)
    for i,(a,g) in enumerate(((22.25,.35),(23.25,.5),(24.25,.7))):d=.72;S(voice([420+90*i,560+120*i,700+160*i],d,[(800,900,200,1),(1700,1900,250,.5)],breath=.5),a,g*.5);S(filt(noise(d),700,3500)*np.linspace(0,1,len(noise(d)))**2,a,g*.5)
    S(filt(noise(.5),500,9000)*env(.5,.004,5),25.25,1.2);S(voice([900,1100,500],.35,[(1000,900,200,1),(2100,1700,260,.6)],breath=.3),25.25,.7);S(sweep(170,45,.5),25.25,.9)
    for i in range(26):S([knock(.06,300+400*rs.rand()),pop(.07,300+500*rs.rand()),clop(.8+rs.rand())][i%3],26.0+rs.rand()*1.7,.35,rs.uniform(-.7,.7))
    S(bpop(.8),26.5,.5,.6);S(bell(1500,.25),26.55,.25,.4);S(bell(700,.5),26.62,.3,.4);alarm(27.2,.4);S(squeak(.4,900,600),27.6,.12)
    S(meow(.6,.85),28.6,.45,.4);S(peep(.1,.8),31.7,.2)
    for i in range(3):S(step(1.3),31.7+i*.22,.25)
    S(pop(.07,700),33.2,.3);inch(34.05,-.3,1.3);crunchs(34.2,6);S(bell(hz(84),1.),35.2,.2)
    M.out('hamster','out/hamster_video.mp4','out/hamster_final.mp4')
