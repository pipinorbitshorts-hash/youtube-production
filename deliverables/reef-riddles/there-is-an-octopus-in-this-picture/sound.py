# Runs inside deliverables/shared-engine/sfx.py
def hidden():
    M=Mix(35);S=M.s
    M.song(96,SNK,0,6.7,P3,g=.85,hatg=.06);M.song(100,SNK,9.9,15.6,P3,g=.85,hatg=.06);M.song(88,SNK,19.4,25.4,P3,g=.8,hatg=.05);M.song(114,CAL,7.1,9.5,P1,g=.7,hatg=.06);M.song(114,CAL,16,19,P1,g=.7,hatg=.06);M.song(118,CAL,27.4,32.3,P1,g=.85,hatg=.07)
    for k,t in dict(o1=.2,o2=2.1,o3=7.05,o4=9.95,o5=16.0,o6=19.45,o7=27.5,o8=30.2).items():vo(M,k,t)
    S(bub(34.8),0,.28)
    for a in(3.6,12.4,22.3):
        for i in range(3):S(bell(880,.35),a+i,.24);S(tick(),a+i,.4)
    for a,k in((6.9,1.2),(15.8,1.1)):S(bpop(k),a,.7);S(bub(.9,600,2300),a,1.0);[S(bell(hz(m),1.1),a+.06*i,.22) for i,m in enumerate((72,76,79,84))];S(boing(.3,340),a+.05,.25)
    for a in(4.6,13.5):S(squeak(.1,900,1100),a,.05)
    for a in(9.4,18.9):S(whoosh(.5,500),a,.4)
    S(filt(squeak(.35,160,260),100,1200),26.1,.35);S(squeak(.15,800,1300),26.3,.12)
    for i in range(3):S(whoosh(.4,1500+300*i),26.4+i*.08,.35,(-.5,.5,-.3)[i])
    S(sweep(60,160,.5),26.85,.8);S(bpop(.6),27.0,.9);S(bub(1.6,400,2000),27.0,1.2);S(boing(.5,180),27.05,.45);[S(bell(hz(m),1.5),27.1+.07*i,.24) for i,m in enumerate((72,76,79,84,88))]
    S(bpop(.7),32.4,.7);S(bub(1.0,500,2000),32.4,.9);S(squeak(.1,900,1100),33.9,.07)
    M.out('hidden','out/hidden_video.mp4','out/hidden_final.mp4')
