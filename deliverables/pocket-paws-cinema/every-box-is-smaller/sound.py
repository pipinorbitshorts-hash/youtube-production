# Runs inside deliverables/shared-engine/sfx.py
def boxes():
    M=Mix(36);S=M.s
    card=lambda k=1.:filt(noise(.16),250*k,1800*k)*env(.16,.004,5)*1.2
    squee=lambda d=.3,p=1.:filt(voice([300*p,360*p,320*p],d,[(900,1100,200,1)],.2),400,3000)
    M.song(104,SNK,0,14.7,P1,g=.8,hatg=.07);M.song(92,SNK,15.6,19.9,P3,g=.7,hatg=.05);M.song(80,CAL,23.0,27.0,P3,g=.45,hatg=0);M.song(120,SNK,28.9,36,P1,g=.85,hatg=.08)
    for a,k in((.0,1.),(4.4,1.15),(9.5,1.35),(14.9,1.5)):S(whoosh(.35,900*k),a,.35)
    for a,k in((.72,.8),(5.18,1.),(10.28,1.25)):S(card(k),a,.9);S(thud(.2),a,.5)
    S(thud(.15),15.58,.35);S(mrrp(.3,1.),2.0,.4);S(mrrp(.3,1.05),7.0,.4)
    for i in range(3):S(card(1.2),5.5+i*.33,.35)
    for i in range(7):S(squee(.2,1+.05*i),10.7+i*.27,.25);S(card(1.4),10.75+i*.27,.3)
    S(pop(.1,420),12.7,.4);S(mrrp(.35,.95),13.0,.4)
    S(mrrp(.3,1.2),15.9,.35)
    for i in range(3):S(card(1.7),18.35+i*.31,.4)
    S(sweep(300,1500,.8)*env(.8,.05,1),20.05,.3);S(whoosh(.8,1200),20.05,.45);S(pop(.14,600),20.88,.8);S(card(1.6),21.0,.9)
    for a,b in((21.8,22.6),(24.0,24.6),(27.2,28.1)):
        for i in range(int((b-a)/.1)):S(card(1.9),a+i*.1,.28,-.1 if i%2 else .1)
    S(meow(.35,1.5)*.5,24.1,.22);
    for i in range(8):S(tick(),22.9+i*.19,.3,.6-i*.05)
    for i in range(6):S(filt(noise(.12),800,3500)*env(.12,.03,3),25.3+i*.3,.3,.1)
    S(whine(.35,1.2),26.9,.2,.2)
    S(pop(.2,300),28.15,1.0);S(boing(.7,220),28.17,.6);S(meow(.6,1.2,True),28.25,.65);[S(bell(f,1.),28.3+i*.06,.22) for i,f in enumerate([523,659,784,1047])];S(bark(.18,1.2),28.5,.5,.4);S(card(1.),29.1,.7);S(whine(.4,1.3),29.7,.25,.3)
    S(whoosh(.3,1000),31.15,.35);S(pop(.12,380),31.25,.5)
    for i in range(6):S(card(1.5),31.5+i*.25,.3,.2)
    S(bark(.2,.8)*.6,33.1,.3,.2);S(mrrp(.4,.85),33.9,.4,-.3)
    M.out('boxes','out/boxes_video.mp4','out/boxes_final.mp4')

