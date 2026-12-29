# Runs inside deliverables/shared-engine/sfx.py
def turtle():
    M=Mix(33);S=M.s
    M.song(100,SUN,0,9.1,P3,g=.9,hatg=.05);M.song(96,SNK,9.6,12.0,[[0,None,0,None,0,None,0,None]],g=.6,hatg=.1);M.song(120,SUN,12.6,15.4,P1,g=.8);M.song(120,SUN,17.2,20.0,P1,g=.8);M.song(128,SNK,20.0,21.9,P2,g=1.15);M.song(120,SUN,23.1,26.6,P1,g=.85);M.song(108,CAL,26.7,33,P2,g=.95,hatg=.06)
    for k,t in dict(t1=.12,t2=2.55,t3=4.8,t4=9.15,t5=13.0,t6=17.9,t7=23.6,t8=30.3).items():vo(M,k,t)
    M.s(bub(32.9),0,.35);S(mrrp(.25,1.7),.0,.25);S(whoosh(1.4,1600),2.6,.35)
    for i in range(3):S(pop(.1,420+i*90),5.6+i*.5,.45,-.5+.5*i)
    for i in range(3):S(bell(880,.35),9.6+i*.8,.28);S(tick(),9.6+i*.8,.4)
    for a,b in((12.6,15.4),(17.2,20.0),(23.1,26.5)):
        S(whoosh(.5,2500),a-.3,.4);n=int((b-a)/.17)
        for i in range(n):S(pluck(hz([67,69,71,74,76,79,81,83][i%8]),.25),a+i*.17,.09)
        S(filt(noise(b-a),300,1800)*(.6+.4*np.sin(2*np.pi*1.3*T(b-a)))*np.minimum(1,T(b-a)/.2),a,.1)
    S(filt(noise(.35),60,400)*swell(np.ones(int(.35*SR)),.9),15.4,.7);S(thud(.4,120),15.75,.8);S(fizz(1.2,500,6000,.4),15.75,.35);S(sweep(300,1400,1.0)*env(1.0,.05,1.5),15.75,.25);S(pop(.12,500),16.8,.4)
    S(whoosh(.7),21.9,.45)
    for i in range(6):S(blub(1+.2*i),20.2+i*.28,.3)
    [S(bell(f,1.0),26.7+i*.11,.32) for i,f in enumerate((784,988,1175,1568))];S(mrrp(.3,1.7),27.1,.35);S(mrrp(.4,.8),27.6,.35);S(purr(1.4),28.0,.35)
    S(whoosh(.9,1800),30.0,.3);S(ding(1.5),32.0,.25)
    M.out('turtle','out/turtle_video.mp4','out/turtle_final.mp4')
