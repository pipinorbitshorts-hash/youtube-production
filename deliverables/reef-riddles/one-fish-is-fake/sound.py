# Runs inside deliverables/shared-engine/sfx.py
def fakefish():
    M=Mix(35);S=M.s
    M.song(108,SNK,0,5.6,P1,g=.75,hatg=.07);M.song(120,CAL,5.8,8.7,P2,g=.75);M.song(112,SNK,8.8,14.6,P1,g=.75,hatg=.07);M.song(120,CAL,14.8,17.9,P2,g=.75);M.song(96,SNK,18,23.7,P3,g=.95,hatg=.06);M.song(132,SUN,29.0,35,P2,g=.9)
    for k,t in dict(f1=.1,f2=1.45,f3=6.3,f4=8.95,f5=14.95,f6=18.15,f7=24.0,f8=26.5,f9=28.95,f10=32.1).items():vo(M,k,t)
    M.s(bub(34.8),0,.32);S(bub(.5),0,.6);S(pop(.1,600),.02,.4)
    for a in(2.9,11.9,21.0):
        for i in range(3):S(bell(880,.35),a+i*.9,.28);S(tick(),a+i*.9,.4)
    for a in(5.6,14.6,23.7):S(ding(1.2),a,.4);S(bell(1568,.6),a+.12,.25);S(whoosh(.4),a,.3)
    t=.2;k=0
    while t<7.9:S(click(.02),t,.16 if t<5.5 else .3*max(.2,1-(t-7)/1.0) if t>7 else .3);t+=.14 if t<7 else .14+(t-7)*.12
    S(np.sin(2*np.pi*np.cumsum(np.interp(T(.7),[0,.7],[320,90]))/SR)*env(.7,.01,2),7.3,.3);S(click(),8.15,.4)
    for a in(10.6,12.7):S(whoosh(.8,1800),a,.45)
    S(whoosh(.7,2500),14.9,.35);S(filt(noise(.2),700,4000)*env(.2,.002,8),15.9,.35)
    S(squeak(.3,300,500),25.0,.2);S(sweep(140,420,.8)*swell(np.ones(int(.8*SR)),.7),25.0,.35);S(bub(1.2),25.1,1.0);S(pop(.15,250),25.85,.5);S(boing(.4,200),25.9,.3)
    S(snap(.3),28.3,.3)
    for i in range(3):S(pop(.12,450+90*i),28.5+i*.25,.5,[.4,.5,-.5][i])
    for i in range(5):S(whoosh(.4,2200),29.2+i*.12,.25,.1*i)
    for i in range(12):S(squeak(.06,1000+120*(i%3),1300+120*(i%3)),31.0+i*.32,.09,(-1)**i*.5)
    S(ding(1.5),33.9,.3)
    M.out('fakefish','out/fakefish_video.mp4','out/fakefish_final.mp4')
