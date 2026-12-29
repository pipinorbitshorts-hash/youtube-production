# Runs inside deliverables/shared-engine/sfx.py
def sunbeam():
    M=Mix(33.5);S=M.s
    SLO=[(55,MAJ),(52,MIN),(57,MIN),(50,MAJ)];M.song(84,SLO,0,9.9,P3,g=1.0,drums=False);M.song(76,SLO,10,17.9,P3,g=.9,drums=False);M.song(96,SLO,18,25.0,P1,g=.95,hatg=.05);M.song(92,CAL,28.6,33.5,P1,g=1.0,hatg=.05)
    for i in range(50):
        t=i*.5
        if t<25:S(tick(),t,.13 if i%2 else .2,.4)
    S(whoosh(.35),.1,.5);S(thud(.25,170),.42,.9);S(squeak(.1,900,700),.45,.2);S(mrrp(.3,1.1),.95,.3,-.3);S(mrrp(.3,.9),1.3,.3,.2)
    S(ding(.9),2.7,.3);M.s(purr(6.5),3.0,.3)
    for i in range(6):S(step(1.3),3.35+i*.2,.2,-.4+.16*i)
    S(thud(.18,190),4.95,.6,.4);S(meow(.3,1.05),5.1,.3,.4)
    for t,p in((6.6,.1),(7.6,.2),(8.75,.3)):S(whoosh(.25),t,.3,p);S(thud(.15,220),t+.33,.55,p);S(boing(.18,300),t+.34,.25,p)
    S(meow(.32,.85),7.05,.3,.4);S(mrrp(.25,1.2),8.1,.3,.4);S(squeak(.12,700,500),9.1,.2)
    S(ding(.9),10.0,.3);S(thud(.2,170),10.05,.4);M.s(purr(8.0),10.2,.45)
    for t in(12.9,14.2,15.9,16.3):S(pop(.05,700),t,.22)
    S(sweep(500,620,.15)*env(.15,.02,2),14.2,.12)
    S(ding(.9),18.0,.3);M.s(purr(2.6),18.1,.35);S(whoosh(.3),20.6,.4);S(boing(.35,240),20.72,.35);S(thud(.15,220),20.75,.5)
    for i in range(6):S(squeak(.14,350+20*i,420+25*i),21.2+i*.62,.1)
    M.s(purr(4.2),20.9,.35)
    S(sweep(420,120,.9)*env(.9,.05,1.5),25.0,.28);S(pluck(98,1.0),25.75,.4);S(pop(.06,600),26.3,.25);S(meow(.35,.8),26.8,.22)
    S(click(.05),28.33,1.0);S(thud(.1,300),28.33,.5);[S(bell(f,1.0),28.5+i*.12,.22) for i,f in enumerate((784,988,1175))]
    S(bark(.14,1.0),29.0,.25,-.4)
    S(mrrp(.35,1.1),30.5,.35);S(mrrp(.35,.9),30.9,.3);M.s(purr(3.0),30.5,.5);M.s(np.roll(purr(3.0),900)*.9,30.5,.45)
    M.out('sunbeam','out/sunbeam_video.mp4','out/sunbeam_final.mp4')
