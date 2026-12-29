# Runs inside deliverables/shared-engine/sfx.py
def hermit():
    M=Mix(35.5);S=M.s
    M.song(112,SUN,.9,3.1,P1,g=.7);M.song(104,SNK,3.2,10.7,P1,g=.7,hatg=.06);M.song(96,SNK,10.8,19.0,P3,g=.85,hatg=.05);M.song(126,CAL,19.2,21.6,P2,g=.85);M.song(100,SNK,21.8,24.1,P3,g=.8);M.song(116,SUN,24.2,31.6,P1,g=.7,hatg=.06);M.song(132,SUN,33.0,35.5,P2,g=.9)
    for k,t in dict(h1=.15,h2=3.25,h3=5.75,h4=12.4,h5=16.45,h6=19.2,h7=21.95,h8=24.25,h9=29.65,h10=32.05).items():vo(M,k,t)
    M.s(bub(35.3),0,.3)
    for i in range(5):S(squeak(.14,400+40*i,520+60*i),.05+i*.18,.2)
    S(pop(.16,300),1.0,.7);S(boing(.35,260),1.02,.35);S(whoosh(.5,1500),1.05,.3);S(thud(.15,200),1.8,.35,.4)
    for i in range(3):S(pop(.09,520+120*i),3.35+i*.35,.45,-.5+.5*i)
    for i in range(3):S(bell(880,.35),7.9+i*.9,.28);S(tick(),7.9+i*.9,.4)
    for b,n in((10.8,8),(15.2,6)):
        for i in range(n):S(click(.03),b+.03+i*.12,.28)
    S(whoosh(.9,1200),12.0,.4,-.4);S(womp(),13.0,.18);S(bub(.8),13.4,.6)
    S(pop(.14,220),16.75,.7,.3);S(voice([240,200],.25,[(500,420,200,1),(1100,900,300,.4)],.15),16.8,.3,.3)
    S(whoosh(.5,2200),19.6,.4);S(pop(.2,260),20.3,.7);S(ding(1.2),20.32,.35);S(bell(1568,.6),20.44,.25)
    for i in range(9):S(click(.03),20.5+i*.15,.3,(-1)**i*.4)
    for i,b in enumerate((25.5,26.5,27.5)):S(whoosh(.4,1800+300*i),b,.35,.2*i);S(pop(.14,330+90*i),b+.58,.6,.2*i);S(bell(hz(76+[0,3,7][i]),.7),b+.6,.22,.2*i)
    for i in range(8):S(click(.03),29.0+i*.3,.2,(-1)**i*.4)
    S(whoosh(.4,2400),32.4,.3);S(click(),33.0,.7);S(bell(2093,.6),33.02,.3);S(boing(.2,420),33.05,.25)
    M.out('hermit','out/hermit_video.mp4','out/hermit_final.mp4')
