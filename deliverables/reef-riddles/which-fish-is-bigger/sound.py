# Runs inside deliverables/shared-engine/sfx.py
def bigger():
    M=Mix(35);S=M.s
    M.song(100,SNK,0,6.2,P3,g=.85,hatg=.06);M.song(104,SNK,10.0,15.9,P3,g=.85,hatg=.07);M.song(108,SNK,19.8,25.9,P3,g=.85,hatg=.07);M.song(112,CAL,6.9,9.4,P1,g=.7,hatg=.06);M.song(112,CAL,16.7,19.2,P1,g=.7,hatg=.06);M.song(116,CAL,32.3,35,P1,g=.85,hatg=.08)
    for k,t in dict(z1=.25,z2=6.35,z3=10.05,z4=16.1,z5=19.85,z6=26.1).items():vo(M,k,t)
    S(bub(34.8),0,.28)
    for a in(3.2,12.8,22.8):
        for i in range(3):S(bell(880,.35),a+i,.24);S(tick(),a+i,.4)
    for a in(6.25,16.05):S(whoosh(.7,1000),a,.4);[S(bell(hz(m),1.1),a+.7+.06*i,.2) for i,m in enumerate((72,76,79,84))];S(sweep(500,1500,.3)*env(.3,.01,3),a+.75,.14)
    for a in(9.45,19.25):S(whoosh(.5,500),a,.45)
    S(sweep(900,320,2.0)*env(2.0,.05,1.5),26.0,.16);S(whoosh(1.4,700),26.0,.35);S(pop(.1,700),28.2,.3,-.3);S(squeak(.15,900,1300),28.6,.1,-.3)
    S(whoosh(1.2,900),31.0,.5);S(sweep(300,900,1.1)*env(1.1,.05,1.5),31.1,.16);S(sweep(130,55,.35),32.25,.7);S(boing(.35,260),32.3,.35);S(squeak(.25,1000,1500),32.7,.14);S(squeak(.3,1200,900),33.05,.12)
    M.out('bigger','out/bigger_video.mp4','out/bigger_final.mp4')
