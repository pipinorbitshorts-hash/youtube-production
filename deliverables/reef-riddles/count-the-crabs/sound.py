# Runs inside deliverables/shared-engine/sfx.py
def count():
    M=Mix(36);S=M.s
    M.song(120,SNK,0,4.4,P1,g=.75,hatg=.07);M.song(126,CAL,7.25,9.4,P2,g=.85);M.song(124,SNK,9.5,16.9,P1,g=.75,hatg=.07);M.song(126,CAL,19.9,22.1,P2,g=.85);M.song(112,SNK,22.2,25.9,P1,g=.75,hatg=.06);M.song(126,CAL,28.75,30.2,P2,g=.8);M.song(132,SUN,32.05,36,P2,g=.95)
    for k,t in dict(n1=.1,n2=4.6,n3=7.35,n4=9.6,n5=17.15,n6=19.95,n7=22.3,n9=28.85,n10=32.05,n11=34.1).items():vo(M,k,t)
    M.s(bub(35.8),0,.3);S(pop(.1,500),0,.4)
    for a,d in((.05,-1),(.9,-1),(1.7,1),(2.6,-1),(3.4,1),(10.0,-1),(10.5,-1),(11.5,1),(12.1,1),(13.1,1),(13.9,-1),(14.9,-1),(15.7,1),(22.6,-1),(23.4,1),(24.1,-1),(25.0,1)):
        for i in range(7):S(click(.03),a+i*.125,.32,d*(.7-.1*i))
    S(blub(.6),14.3,.3);S(squeak(.1,900,700),14.7,.1)
    for a in(4.5,17.1,26.0):
        for i in range(3):S(bell(880,.35),a+i*.9,.28);S(tick(),a+i*.9,.4)
    for a,n in((7.2,5),(19.8,4),(28.7,2)):
        S(whoosh(.35,2000),a,.35)
        for i in range(n):S(pop(.1,420+80*i),a+.15+i*.18,.5,-.4+.2*i);S(bell(hz(72+[0,4,7,12,16][i]),.6),a+.18+i*.18,.24)
    S(filt(noise(1.7),40,260)*swell(np.ones(int(1.7*SR)),.7),30.3,.9);S(filt(noise(1.2),300,1800)*swell(np.ones(int(1.2*SR)),.6),30.7,.3);S(sweep(60,140,.9)*env(.9,.3,2),31.0,.7);S(boing(.5,120),31.7,.4)
    S(thud(.35,80),32.05,.8);S(bell(hz(84),1.0),32.1,.3)
    for i in range(6):S(click(.03),32.4+i*.45,.35,(-1)**i*.6)
    M.out('count','out/count_video.mp4','out/count_final.mp4')
