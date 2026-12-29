# Runs inside deliverables/shared-engine/sfx.py
def crabs():
    M=Mix(34.5);S=M.s
    M.song(104,SNK,0,10.2,P1,g=.75,hatg=.06);M.song(100,SNK,10.3,14.3,[[0,None,0,None,1,None,0,None]],g=.7,hatg=.1);M.song(112,SNK,14.6,25.1,P1,g=.65,hatg=.05);M.song(128,CAL,25.4,27.9,P2,g=.95);M.song(104,SNK,28.0,31.1,P3,g=.8);M.song(120,CAL,31.3,34.5,P2,g=.95)
    for k,t in dict(c1=.1,c2=4.05,c3=5.9,c4=8.0,c5=10.35,c6=14.65,c7=19.05,c8=23.05,c9=28.05).items():vo(M,k,t)
    M.s(bub(34.4),0,.35);S(thud(.2,200),0,.5);S(click(),.02,.6)
    for b,p,n in((4.0,-.5,1),(5.9,0,1.15),(8.0,.5,1.35)):
        S(pop(.1,450*n),b,.5,p)
        for i in range(4):S(click(.04),b+.35+i*.3,.35,p)
    for i in range(3):S(bell(880,.35),11.9+i*.8,.28);S(tick(),11.9+i*.8,.4)
    bad=lambda:voice([190,170],.22,[(400,380,200,1),(900,800,300,.5)],.1)
    for t0,cl,d,g in((14.6,(0,0,1),1.0,.75),(19.0,(0,1,0),1.0,.75),(23.0,(1,0,1),.55,.4)):
        for i,ok in enumerate(cl):S(ding(1.1) if ok else bad(),t0+d+i*g,.25 if ok else .3,-.5+.5*i)
    for t in(17.4,21.8):S(womp(),t,.2)
    S(ding(1.5),24.7,.3);S(whoosh(.35),25.2,.6);S(thud(.4,140),25.3,.8);S(boing(.4,240),25.3,.35);[S(bell(f,.9),25.5+i*.1,.3) for i,f in enumerate((1046,1318,1568,2093))]
    for i in range(10):S(click(.04),26.0+i*.18,.35,(-1)**i*.6)
    S(whoosh(.4),28.0,.4);S(sweep(400,800,.4)*env(.4,.05,1.5),28.3,.2)
    S(boing(.35,300),31.5,.4);S(pop(.1,500),32.2,.4);S(snap(.15),32.68,.5);S(thud(.2,180),32.7,.7);S(ding(1.6),33.0,.35);S(ding(2.0),33.15,.25)
    M.out('crabs','out/crabs_video.mp4','out/crabs_final.mp4')
