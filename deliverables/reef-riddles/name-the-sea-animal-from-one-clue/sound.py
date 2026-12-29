# Runs inside deliverables/shared-engine/sfx.py
def zoom():
    M=Mix(36.5);S=M.s
    for r in range(4):
        a=r*8.5;M.song(104,SNK,a+.02,a+4.6,P3 if r%2 else P1,g=.7,hatg=.06);M.song(124,CAL,a+4.75,a+8.4,P2,g=.75)
        S(whoosh(.35),a,.35 if r else .2);S(pop(.1,500+60*r),a+.1,.4)
        for i in range(3):S(bell(880,.35),a+2.2+i*.83,.28);S(tick(),a+2.2+i*.83,.4)
        S(whoosh(.55),a+4.6,.5);S(ding(1.2),a+4.85,.35);S(bell(1568,.6),a+4.97,.25);S(bub(.8),a+4.75,.6)
    M.song(124,CAL,34,36.5,P2,g=.85)
    for k,t in dict(z1=.12,z2=4.8,z3=6.4,z4=8.62,z5=13.35,z6=15.0,z7=17.12,z8=21.85,z9=23.5,z10=25.6,z11=30.3,z12=32.0,z13=34.15).items():vo(M,k,t)
    M.s(bub(36.4),0,.3)
    S(squeak(.5,900,300),15.0,.18);S(bub(.7),15.3,.8);S(sweep(150,600,.35)*env(.35,.05,2),16.15,.35);S(pop(.12,300),16.4,.5)
    for i in range(3):S(thud(.12,95),32.3+i*.32,.5)
    S(ding(1.5),35.4,.3)
    M.out('zoom','out/zoom_video.mp4','out/zoom_final.mp4')
