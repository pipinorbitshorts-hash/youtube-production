# Runs inside deliverables/shared-engine/sfx.py
def puppy():
    M=Mix(36);S=M.s
    M.song(116,SNK,0,7.3,P1,g=.7,hatg=.05);M.song(120,SNK,10.1,15.8,P1,g=.7,hatg=.05);M.song(124,SNK,18.8,25.0,P1,g=.7,hatg=.05);M.song(138,SUN,30.8,33.3,P2,g=1.05)
    for a,b in((4.2,7.4),(12.9,15.9),(21.9,25.1)):
        w=(b-a)/3
        for i in range(3):S(bell(880,.35),a+i*w,.28);S(tick(),a+i*w,.4);S(tick(),a+(i+.5)*w,.2)
    for a in(7.4,15.9,25.1):[S(bell(hz(m),.9),a+.06*i,.26) for i,m in enumerate((72,76,79,84))];S(whoosh(.5,2200),a+.45,.3)
    for a in(7.75,8.2,8.65):S(bark(.15,1.5),a,.5)
    S(voice([420,560,300],1.1,[(700,700,200,1),(1300,1000,300,.5)],.15),16.2,.35);S(bark(.12,1.6),17.9,.4)
    for a in(25.4,25.85):S(bark(.14,1.35),a,.5)
    for a in(10.05,18.65):S(whoosh(.35,2600),a,.35)
    for i in range(22):S(filt(noise(.05),900,3500)*np.exp(-T(.05)*50),20.7+i*.2,.1,-.8+i*.075)
    S(whoosh(.6,1500),27.7,.3);S(pluck(hz(48),1.),28.4,.45);S(squeak(.4,300,360),28.9,.1);S(squeak(.4,360,300),30.0,.1)
    for i,a in enumerate((28.35,28.42,28.5,28.6)):S(squeak(.1,500+90*i,700+90*i),a,.08)
    rs2=np.random.RandomState(6)
    for i in range(17):S(bark(.13,1.1+.8*rs2.rand()),30.85+i*.15,.34,rs2.uniform(-.7,.7))
    S(tick(),33.5,.3,-.4);S(squeak(.35,500,300),33.5,.1,-.4);S(thud(.2,190),33.96,.8,-.4);S(squeak(.18,900,700),34.0,.25,-.4);S(knock(.1,300),34.2,.3,-.4)
    S(womp(),34.5,.2);S(bark(.14,1.3),35.2,.35,.3)
    M.out('puppy','out/puppy_video.mp4','out/puppy_final.mp4')
