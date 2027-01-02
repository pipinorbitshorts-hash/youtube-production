# Runs inside deliverables/shared-engine/sfx.py
def twins():
    M=Mix(34.5);S=M.s;rs=np.random.RandomState(2)
    M.song(108,SNK,0,6.0,P1,g=.8,hatg=.07);M.song(112,SNK,9.0,14.6,P1,g=.8,hatg=.07);M.song(116,SNK,17.7,24.4,P3,g=.9,hatg=.08);M.song(96,CAL,25.0,27.3,P1,g=.6,hatg=.04);M.song(126,CAL,30.3,34.5,P1,g=.85,hatg=.09)
    for k,t in dict(t1=.2,t2=6.2,t3=9.2,t4=14.85,t5=17.75,t6=24.75,t7=28.1).items():vo(M,k,t)
    S(bub(34.3),0,.28)
    for a,n in((9.0,8),(17.7,12)):
        for i in range(n):S(whoosh(.3,1200+90*i),a+i*.05,.14,-.4+.8*(i%2));S(pop(.08,500+40*i),a+.35+i*.05,.25,-.3+.3*(i%3))
    for a,n in((3,3),(11.6,3),(20.4,4)):
        for i in range(n):S(bell(880,.35),a+i,.24);S(tick(),a+i,.4)
    for a in(6.05,14.65,24.45):[S(bell(hz(m),1.2),a+.06*i,.22) for i,m in enumerate((72,76,79,84))];S(whoosh(.6,1000),a+.5,.35);S(bpop(1.2),a+1.35,.5)
    for a in(8.7,17.3):S(whoosh(.5,700),a,.35)
    S(whoosh(.6,900),27.45,.35,-.4);S(pop(.12,460),28.0,.4);S(boing(.3,330),28.25,.3)
    for i in range(34):S(pop(.08,380+500*rs.rand()),30.6+rs.rand()*1.2,.22,rs.uniform(-.7,.7))
    S(whoosh(1.4,600),30.3,.4);S(bub(3.8,400,2000),30.5,.8)
    M.out('twins','out/twins_video.mp4','out/twins_final.mp4')
