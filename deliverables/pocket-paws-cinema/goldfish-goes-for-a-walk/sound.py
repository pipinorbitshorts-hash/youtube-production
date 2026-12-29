# Runs inside deliverables/shared-engine/sfx.py
def fishwalk():
    M=Mix(36);S=M.s
    M.song(156,SNK,0,6.5,P2,g=.95,hatg=.07);M.song(112,SUN,6.7,11.6,P3,g=.95);M.song(78,SUN,15.8,21.8,P3,drums=False,g=1.0);M.song(84,CAL,22.6,24.0,P3,drums=False,g=.7);M.song(132,SUN,27.1,30.0,P2,g=1.0);M.song(92,SUN,30.3,36,P3,g=.95)
    n=T(11.6);ro=np.clip((11.6-n)/3,0,1);S(filt(noise(11.6),150,900)*ro*(.6+.4*np.abs(np.sin(2*np.pi*3.2*n))),0,.16)
    for i in range(40):
        a=i*.17+i*i*.0022
        if a<11.3:S(clop(.35),a,.2)
    for i in range(9):S(squeak(.05,900,980),.5+i*1.15,.05)
    S(meow(.3,1.1),.15,.4,-.3)
    for a in(3.2,3.7,4.4,4.9,5.6):S(bark(.17,1.0),a-.05,.6,-.5)
    for a in(7.6,8.3,9.1,10.0):S(bub(.5),a,.9);S(pop(.08,700),a,.2)
    S(squeak(.35,500,320),11.35,.18);S(voice([260,230],.3,[(700,600,200,1)],.4),12.8,.2,.5)
    S(meow(.3,1.5),13.4,.4,-.4);[S(bell(hz(m),1.2),16.0+.12*i,.2) for i,m in enumerate((67,72,76,79,84))]
    for i in range(4):S(bub(.5),17.0+i*.7,.8);S(pop(.07,800+60*i),17.2+i*.7,.18)
    S(meow(.25,1.2),20.25,.35,-.4)
    def spl(d=.4,g=1.):m=T(d);return (filt(noise(d),400,6000)*np.exp(-m*9)*np.clip(m/.012,0,1)+np.sin(2*np.pi*(380+500*m)*m)*np.exp(-m*14)*.4)*g
    S(sweep(300,900,.45),22.0,.2);S(spl(),22.55,.7)
    for a in(23.3,24.0,24.75):S(spl(.3),a,.45)
    S(pluck(hz(55),1.2),24.7,.4);S(pluck(hz(51),1.4),25.3,.4);S(voice([330,260],.6,[(700,600,200,1),(1500,1200,300,.3)],.2),25.6,.18,.4)
    S(sweep(300,1000,.55),26.4,.22);S(spl(),27.05,.7);[S(bell(hz(m),.9),27.1+.07*i,.24) for i,m in enumerate((72,76,79,84,88))]
    S(bark(.15,1.25),27.5,.45,.4);S(meow(.25,1.5),28.0,.4,-.4);S(bark(.15,1.35),28.7,.4,.4)
    for i in range(22):S(clop(.3),30.5+i*.25,.14)
    n=T(5.4);S(filt(noise(5.4),150,700)*(.6+.4*np.abs(np.sin(2*np.pi*1.8*n)))*np.clip(n,0,1),30.5,.09)
    S(ding(.8),35.0,.25)
    M.out('fishwalk','out/fishwalk_video.mp4','out/fishwalk_final.mp4')
