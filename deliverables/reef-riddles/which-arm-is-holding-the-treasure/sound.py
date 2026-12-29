# Runs inside deliverables/shared-engine/sfx.py
def arm():
    M=Mix(36);S=M.s
    M.song(96,SNK,0,16.4,P3,g=.85,hatg=.06);M.song(108,SNK,16.6,19.7,P1,g=.7,hatg=.07);M.song(118,CAL,25.6,36,P1,g=.7,hatg=.06)
    for k,t in dict(a1=.3,a2=3.4,a3=7.0,a4=11.0,a5=13.8,a6=16.6,a7=20.3,a8=23.0,a9=27.2,a10=29.7,a11=32.9).items():vo(M,k,t)
    S(bub(35.8),0,.3);S(snap(.2),0,.25)
    for i in range(5):S(pop(.1,380+80*i),.15+i*.12,.35,-.6+.3*i)
    bz=lambda:voice([190,170],.25,[(400,380,200,1),(900,800,300,.5)],.1)
    for a in(6.0,6.2,11.9,20.6):S(bz(),a,.32,-.5 if a in(6.0,20.6) else .4 if a==6.2 else 0)
    S(sweep(180,420,.7),7.6,.16);S(sweep(200,520,1.0)*swell(np.ones(int(SR)),.5),10.9,.16)
    S(squeak(.2,380,560),11.0,.2);S(clop(.5),13.15,.35)
    for i in range(12):S(pop(.07,600+70*(i%5)),14.3+i*.45,.22,-.4)
    for i in range(3):S(bell(880,.35),16.7+i,.28);S(tick(),16.7+i,.4)
    S(squeak(.25,360,620),19.95,.22,-.3);[S(click(.04),20.7+i*.12,.35,-.3) for i in range(8)];S(clop(.5),23.2,.35,-.3)
    S(ding(.6),23.0,.35)
    n=T(1.6);S(filt(noise(1.6),200,900)*np.linspace(0,1,len(n))**2,23.5,.3);S(squeak(.35,300,640),25.0,.2,.2)
    [S(bell(hz(m),1.6),25.35+.07*i,.24) for i,m in enumerate((67,72,76,79,84,88,91))]
    S(quack(.18,1.75),26.9,.45,.2);S(quack(.18,1.75),35.0,.4,.2);S(womp(),28.2,.14)
    M.out('arm','out/arm_video.mp4','out/arm_final.mp4')
