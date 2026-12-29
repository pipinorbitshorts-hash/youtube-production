# Runs inside deliverables/shared-engine/sfx.py
def reddot():
    M=Mix(34);S=M.s
    M.song(96,SNK,0,2.2,P3,drums=False,g=.9);M.song(100,SNK,2.2,3.5,P3,g=.8);M.song(152,SNK,6.2,9.0,P2,g=1.05);M.song(112,SNK,10.9,12.4,P1,g=.9);M.song(92,SNK,15.0,24.3,P3,g=.9,hatg=.06);M.song(116,CAL,27.4,30.6,P1,g=.8);M.song(132,SNK,31.0,34,P2,g=1)
    S(ding(1.5),0,.3);S(mrrp(.35),.35,.35);S(whoosh(.35),.95,.35)
    S(whoosh(.3),2.2,.4,.4)
    for i in range(9):S(step(1.3),2.45+i*.12,.22,(-1)**i*.2)
    S(whoosh(.55),3.5,.7);S(mrrp(.3,1.1),3.5,.4);S(thud(.3,140),4.0,.9);S(bell(1046,.5),4.07,.35);S(bell(1568,.6),4.17,.35);S(pop(.1,700),4.6,.45);S(meow(.5,.8),5.0,.38)
    for i in range(24):S(step(1+.2*(i%2)),6.25+i*.112,.36,np.sin(i*.8)*.6)
    for k in(6.4,7.7):S(whoosh(.6),k,.4,.3)
    S(squeak(.35,1100,500),8.85,.35);S(voice([420,330,440,320],1.1,[(700,800,200,1),(1500,1400,300,.4)],.03,.05,5),9.2,.3)
    for i in range(6):S(bell(1700+200*(i%3),.25),9.1+i*.26,.13,(-1)**i*.5)
    S(whoosh(.5),10.9,.4);S(whoosh(.45),11.5,.65);S(thud(.2,180),11.95,.7);S(scratch(),11.97,.5)
    x=np.concatenate([squeak(.12,1500-i*70,1350-i*70) for i in range(12)]);S(x,12.5,.4);S(thud(.4,110),13.95,1);S(boing(.4,150),13.98,.3)
    S(click(),15.0,.35);S(meow(.55,1,True),15.55,.4);S(pop(.1,900),16.62,.45);S(ding(1.6),16.65,.25);S(mrrp(.3),17.75,.35)
    S(whoosh(.3),19.6,.3);S(mrrp(.4,.8),20.75,.35);S(ding(.75),21.0,.3);S(sweep(300,900,2.2)*swell(np.ones(int(2.2*SR)),.8),21.9,.14);S(whoosh(1.4,1800),22.3,.4)
    S(snap(.3),24.45,.4);[S(pluck(f,.9),24.5,.5) for f in(147,220,311)];S(bub(2.4),24.6,.5);S(meow(.5,1.1,True),25.5,.4)
    S(click(),27.3,.6);S(whoosh(.3),27.1,.5,.4);S(thud(.25,150),27.55,.6,.4)
    for i in range(12):S(blub(.8+.5*(i%3)/2),27.8+i*.23,.3,-.4)
    # innocent whistle
    for i,m in enumerate((84,86,88,None,84,81)):
        if m:S(np.sin(2*np.pi*np.cumsum(hz(m)*(1+.01*np.sin(2*np.pi*6*T(.24))))/SR)*env(.24,.03,1.5),28.0+i*.3,.13,-.4)
    S(click(),30.7,.8);S(ding(1.5),30.75,.4);S(meow(.7,.75),31.6,.42);S(bell(1046),33.2,.2)
    M.out('reddot','out/reddot_video.mp4','out/reddot_final.mp4')
