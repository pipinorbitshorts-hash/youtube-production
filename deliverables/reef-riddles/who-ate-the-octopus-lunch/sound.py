# Runs inside deliverables/shared-engine/sfx.py
def lunch():
    M=Mix(36.5);S=M.s
    M.song(92,SNK,2.8,14.4,P3,g=.95,hatg=.07);M.song(104,SNK,14.6,18.9,P1,g=.75,hatg=.07);M.song(92,SNK,23.0,26.2,P3,g=.95,hatg=.05);M.song(116,CAL,26.6,36.5,P1,g=.72,hatg=.06)
    for k,t in dict(l1=.35,l2=2.9,l3=5.9,l4=10.25,l5=14.65,l6=19.15,l7=23.3,l8=26.7,l9=29.65,l10=34.1).items():vo(M,k,t)
    M.s(bub(36.3),0,.3);S(snap(.3),0,.3);[S(pluck(f,1.2),.02,.5) for f in(110,155,165)]
    for i in range(3):S(pop(.1,420+90*i),2.95+i*.25,.4,[-.6,.6,-.5][i])
    for i in range(9):S(click(.03),6.95+i*.12,.32,-.5+.04*i)
    bz=lambda:voice([190,170],.25,[(400,380,200,1),(900,800,300,.5)],.1)
    S(bz(),8.1,.4,-.4);S(bz(),12.6,.4,.4);S(whoosh(.4,1800),10.05,.3)
    for i in range(3):S(bell(880,.35),16.2+i*.9,.28);S(tick(),16.2+i*.9,.4)
    S(sweep(150,600,.35)*env(.35,.05,2),19.3,.4);S(pop(.14,300),19.65,.5)
    S(filt(noise(1.1),300,3500)*env(1.1,.01,2),20.35,.35);S(voice([420,300,520,260,420,200],1.0,[(500,700,200,1),(1300,900,300,.5)],.5),20.35,.35,-.2);S(bub(1.2),20.4,1.2)
    S(sweep(120,320,1.2)*swell(np.ones(int(1.2*SR)),.8),23.0,.3,.3);S(squeak(.2,500,700),24.1,.12,.4)
    S(snap(.3),26.3,.4);S(thud(.3,90),26.35,.8);S(ding(1.3),26.45,.3)
    for i in range(3):S(squeak(.12,900+100*i,1200+100*i),27.4+i*.3,.12,.4)
    for i in range(6):S(filt(noise(.09),600,4000)*env(.09,.003,6),33.35+i*.22,.35)
    S(ding(1),34.9,.3);S(bell(hz(79),1),35.1,.25)
    M.out('lunch','out/lunch_video.mp4','out/lunch_final.mp4')
