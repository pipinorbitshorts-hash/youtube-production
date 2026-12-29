# Runs inside deliverables/shared-engine/sfx.py
def shadow():
    M=Mix(36.5);S=M.s
    for a,b in((0,5.6),(8.3,13.6),(16.5,21.6)):M.song(100,SNK,a,b,P3,g=.85,hatg=.06)
    for a,b in((5.8,8.2),(13.8,16.4),(21.8,24.9)):M.song(116,SNK,a,b,P1,g=.75,hatg=.07)
    M.song(118,CAL,30.0,36.5,P1,g=.75,hatg=.06)
    for k,t in dict(w1=.25,w2=5.85,w3=8.6,w4=13.9,w5=16.8,w6=21.9,w7=25.2,w8=30.1,w9=32.4).items():vo(M,k,t)
    S(bub(36.3),0,.28)
    for a in(2.7,10.7,18.7):
        for i in range(3):S(bell(880,.35),a+i,.24);S(tick(),a+i,.4)
    for a in(5.7,13.7,21.7):[S(bell(hz(m),1.1),a+.06*i,.22) for i,m in enumerate((72,76,79,84))];S(whoosh(.4,2200),a,.3);S(pop(.12,300),a,.4)
    S(squeak(.6,900,350),7.2,.14);S(bub(.6,500,2000),7.2,.9)
    for i in range(8):S(clop(1.2),14.0+i*.28,.18,.3 if i%2 else -.3)
    for i in range(3):S(squeak(.14,700,1200),22.6+i*.7,.1,.1)
    for i in range(14):S(sweep(98 if i%2 else 82,60,.22)*env(.22,.01,4),25.3+4.0*(1-(1-i/14)**1.6),.5)
    S(whoosh(.5,1500),29.2,.45);S(squeak(.7,1100,300),29.5,.18);S(pop(.15,280),29.45,.4);S(boing(.3,320),31.9,.3)
    M.out('shadow','out/shadow_video.mp4','out/shadow_final.mp4')
