# Runs inside deliverables/shared-engine/sfx.py
def change():
    M=Mix(36.5);S=M.s
    M.song(98,SNK,0,4.8,P3,g=.85,hatg=.06);M.song(104,SNK,5.0,8.0,P1,g=.7,hatg=.07);M.song(98,SNK,10.4,17.5,P3,g=.85,hatg=.06);M.song(110,SNK,20.3,27.5,P1,g=.75,hatg=.07);M.song(118,CAL,30.3,36.5,P1,g=.7,hatg=.06)
    for k,t in dict(b1=.3,b2=2.95 if False else 2.9,b3=5.0,b4=8.3,b5=10.7,b6=14.2,b7=17.9,b8=20.5,b9=24.0,b10=27.9,b11=29.9,b12=32.9).items():vo(M,k,t)
    S(bub(36.3),0,.3);S(snap(.2),0,.25)
    rs2=np.random.RandomState(5)
    for a in(3.4,12.7,22.5):
        S(whoosh(1.3,900),a,.4);S(bub(1.4),a,1.3)
        for i in range(26):S(pop(.07,350+700*rs2.rand()),a+rs2.uniform(0,1.4),.2,-.8+1.6*rs2.rand())
    for a in(5.0,14.5,24.5):
        for i in range(3):S(bell(880,.35),a+i,.26);S(tick(),a+i,.4)
    for a in(8.1,17.6,27.6):[S(bell(hz(m),1.1),a+.06*i,.22) for i,m in enumerate((72,76,79,84))];S(whoosh(.4,2200),a,.25)
    S(pop(.15,300),30.25,.5,.2);S(boing(.3,300),30.4,.35,.2);S(squeak(.25,500,800),30.5,.16,-.3);S(clop(.5),30.8,.3,-.3)
    for i in range(3):S(pop(.1,480+90*i),33.1+i*.35,.4,.5)
    M.out('change','out/change_video.mp4','out/change_final.mp4')
