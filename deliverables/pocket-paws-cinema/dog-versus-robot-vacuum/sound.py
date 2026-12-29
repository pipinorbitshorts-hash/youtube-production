# Runs inside deliverables/shared-engine/sfx.py
def vacuum():
    M=Mix(36);S=M.s
    M.song(100,SNK,0,5.1,P1,g=.75,hatg=.05);M.song(126,SNK,7.8,14.1,P2,g=.8);M.song(140,CAL,18.6,24.8,P2,g=.85);M.song(128,SUN,27.9,36,P2,g=1.05)
    def mot(a,b,g=.05,f=118):
        n=T(b-a);e=np.clip(n/.4,0,1)*np.clip((b-a-n)/.4,0,1);S((np.sin(2*np.pi*f*n+.6*np.sin(2*np.pi*3*n))+.5*np.sin(2*np.pi*f*2*n)+.25*np.sin(2*np.pi*f*5*n))*e,a,g);S(filt(noise(b-a),500,2200)*e,a,g*1.4)
    mot(0,7.6,.06);mot(7.6,10.6,.035,96);mot(10.6,18.2,.06);mot(18.2,25.2,.06,132);mot(25.2,27.7,.03,96);mot(27.7,35.9,.05,140)
    for a in(.42,1.22):S(bark(.17,1.1),a,.5,-.3)
    rs2=np.random.RandomState(2)
    for a in list(rs2.uniform(.6,5.0,30))+list(rs2.uniform(29.5,33.5,24)):S(tick(),a,.14,rs2.uniform(-.4,.4))
    S(pluck(hz(50),.9),5.3,.6);S(voice([120,100],.7,[(400,400,200,1)],.6),5.6,.35)
    for a in(8.5,8.9,9.3,9.7,10.1):S(bark(.16,1.0),a-.06,.6,-.2)
    S(bell(hz(79),.4),10.35,.25,.3);S(bell(hz(74),.5),10.5,.25,.3)
    for a in(12.2,13.1):S(thud(.2,130),a,.8);S(squeak(.12,700,500),a+.04,.15)
    S(womp(),13.4,.16);S(whoosh(.35,2400),15.05,.4);S(ding(.3),15.35,.35);S(yelp(.3) if 'yelp' in globals() else bark(.25,1.5),15.6,.4,-.3)
    S(meow(.25,1.3),17.0,.4,.3);S(whoosh(.5,1800),17.15,.35,.5)
    for a in(18.3,18.75,22.4,22.6):
        n=T(.16);S(np.sign(np.sin(2*np.pi*620*n))*.3*np.exp(-n*6)+np.sin(2*np.pi*930*n)*.4*np.exp(-n*6),a,.35,.5 if a<20 else 0)
    S(meow(.4,1.5),20.9,.4,.2);S(squeak(.3,420,760),21.2,.18,-.3)
    S(bell(hz(76),.5),25.25,.2);S(bark(.15,1.35),26.2,.4,-.3);S(meow(.25,1.2),26.8,.35,.3);S(whoosh(.3,2400),25.55,.3);S(thud(.12,190),26.05,.4,-.4)
    S(whoosh(.4,2000),27.95,.45);S(thud(.2,120),28.6,.6);[S(bell(hz(m),.8),28.05+.07*i,.2) for i,m in enumerate((72,76,79,84))]
    for a in(29.6,31.2):S(bark(.15,1.25),a,.42)
    for i in range(4):S(tick(),29.0+i*.12,.3)
    S(meow(.3,1.4),32.2,.35,.4);S(ding(.8),35.0,.3)
    M.out('vacuum','out/vacuum_video.mp4','out/vacuum_final.mp4')
