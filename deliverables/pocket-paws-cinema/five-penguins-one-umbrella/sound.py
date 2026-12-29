# Runs inside deliverables/shared-engine/sfx.py
def umbrella():
    M=Mix(36);S=M.s
    M.song(116,SNK,0,8.6,P1,g=.8,hatg=.05);M.song(150,CAL,18.0,20.4,P2,g=.9);M.song(144,SUN,22.2,27.9,P2,g=1.05);M.song(92,SNK,29.9,32.0,P1,g=.7,hatg=.04);M.song(112,SUN,32.5,36,P3,g=.9)
    n=T(35.9);S(filt(noise(35.9),900,7000)*(1+.15*np.sin(n*1.3)),0,.055);S(filt(noise(35.9),200,900),0,.05)
    rs2=np.random.RandomState(9)
    for i in range(150):S(np.sin(2*np.pi*rs2.uniform(900,2200)*T(.03))*np.exp(-T(.03)*150),rs2.uniform(0,35.5),.07,rs2.uniform(-.8,.8))
    def honk(p):return voice([300*p,380*p,280*p],.18,[(900,700,200,1),(1800,1300,300,.6)],.3)
    for k,(a,d) in enumerate(((.55,1),(3.3,-1),(5.7,1),(8.0,-1))):
        for i in range(8):S(clop(.45),max(0,a-.75+i*.15),.22,d*(.8-.09*i))
        S(squeak(.14,420,620),a+.55,.2,d*.3);S(thud(.1,230),a+.56,.45,d*.3);S(honk(1+.12*k),a+.75,.3,d*.3);S(bell(hz(72+k*3),.5),a+.6,.22)
    for i in range(12):S(squeak(.12,300+14*i,340+18*i),8.8+i*.21,.07+.006*i,rs2.uniform(-.5,.5))
    S(boing(.35,240),11.4,.55,.2);S(whoosh(.3,2600),11.4,.4,.3);S(thud(.2,130),11.8,.6,.4);S(womp(),12.6,.2,.3)
    S(np.sin(2*np.pi*1300*T(.06))*np.exp(-T(.06)*60),14.2,.3,.4)
    def spl(d=.35):m=T(d);return filt(noise(d),500,6000)*np.exp(-m*11)*np.clip(m/.012,0,1)+np.sin(2*np.pi*(420+500*m)*m)*np.exp(-m*16)*.4
    for i in range(3):S(clop(.4),15.6+i*.13,.25,.3)
    for a in(16.4,16.85,17.3):S(spl(.18),a,.25,.2)
    S(ding(.5),17.45,.25)
    a=18.3
    while a<27.7:S(spl(),a,.55 if a<22 else .4,.3);a+=.62
    a=23.6
    while a<27.7:S(spl(),a,.4,-.4);a+=.7
    for a in(18.2,19.4,22.3,23.0,24.1,25.2,26.3,27.2):S(honk(rs2.uniform(1,1.5)),a,.32,rs2.uniform(-.4,.4))
    S(whoosh(.5,1500),21.75,.35);S(thud(.2,170),22.3,.45,-.2)
    for i in range(10):S(clop(.4),27.95+i*.11,.2,.3+.05*i)
    for i in range(6):S(step(.7),28.05+i*.17,.2,-.7+.1*i)
    S(meow(.55,.85),29.0,.4);S(whoosh(.4,1900),29.3,.4);S(click(),29.85,.45);S(voice([110,95],1.0,[(300,280,200,1)],.8),30.2,.18)
    for i in range(8):S(step(.45),31.25+i*.15,.16,.7-.06*i)
    S(quack(.15,1.7),32.75,.4,.3);S(quack(.15,1.8),33.35,.4,.3);S(meow(.25,1.3),34.4,.35)
    M.out('umbrella','out/umbrella_video.mp4','out/umbrella_final.mp4')
