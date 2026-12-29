# Runs inside deliverables/shared-engine/sfx.py
def pearl():
    M=Mix(36.5);S=M.s
    M.song(108,SNK,0,3.6,P1,g=.8,hatg=.05);M.song(128,SNK,3.7,7.6,P1,g=.95);M.song(96,SNK,8.9,11.3,[[0,None,0,None,0,None,0,None]],g=.6,hatg=.1);M.song(120,CAL,11.6,14.3,P2,g=.9);M.song(156,SNK,16.6,22.1,P2,g=1.0);M.song(96,SNK,23.5,25.9,[[0,None,0,None,0,None,0,None]],g=.6,hatg=.1);M.song(120,CAL,27.5,29.4,P2,g=.9);M.song(132,SNK,29.6,34.0,P1,g=.75);M.song(120,CAL,34.2,36.5,P2,g=.95)
    for k,t in dict(p1=.12,p2=2.4,p3=7.8,p4=11.55,p5=14.2,p6=22.45,p7=26.15,p8=27.5,p9=29.4,p10=34.4).items():vo(M,k,t)
    M.s(bub(36.4),0,.35);S(ding(1.6),0,.3);S(sweep(700,350,.35)*env(.35,.02,2),1.05,.25);S(thud(.2,220),1.4,.6)
    for t0,d,n in((3.7,.64,6),(16.6,.5,11),(29.6,.385,11)):
        for i in range(n):S(whoosh(d*.85,2200),t0+i*d+.04,.4,.4*(-1)**i);S(filt(noise(d*.7),300,2500)*swell(np.ones(int(d*.7*SR)),.4),t0+i*d+.08,.12);S(pop(.06,300+i*25),t0+i*d,.16)
    for t0 in(9.0,23.6):
        for i in range(3):S(bell(880,.35),t0+i*.8,.28);S(tick(),t0+i*.8,.4)
    for t in(11.5,27.4):S(whoosh(.3),t,.4);[S(bell(f,.9),t+.18+i*.1,.3) for i,f in enumerate((1046,1318,1568,2093))]
    S(pop(.1,300),12.4,.3);S(thud(.18,220),13.8,.4);S(thud(.18,220),14.1,.5)
    S(whoosh(.3),26.0,.35);[S(pluck(f,.5),26.3+i*.2,.4) for i,f in enumerate((233,208))];S(thud(.18,220),27.1,.4)
    S(boing(.4,260),34.3,.4);S(ding(1.6),34.8,.35);S(thud(.18,220),35.0,.4)
    M.out('pearl','out/pearl_video.mp4','out/pearl_final.mp4')
