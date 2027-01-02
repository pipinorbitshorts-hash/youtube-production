# Runs inside deliverables/shared-engine/sfx.py
def mirror():
    M=Mix(36);S=M.s
    M.song(104,SNK,0,8.2,P1,g=.8,hatg=.07);M.song(84,CAL,8.8,10.0,P3,g=.4,hatg=.0);M.song(112,SNK,12.3,15.5,P3,g=.8,hatg=.08);M.song(120,SNK,18.3,30.2,P1,g=.8,hatg=.08);M.song(84,CAL,30.6,36,P1,g=.8,hatg=.04)
    S(bark(.18,1.),.25,.6,.2);S(bark(.18,1.12),.55,.35,-.3)
    S(whoosh(.25,900),2.95,.3);S(whoosh(.25,1000),4.2,.3);S(whine(.35,1.2),4.5,.2,.2)
    for i in range(4):S(whoosh(.2,1200),6.05+i*.55,.22,-.2 if i%2 else .2)
    S(whoosh(.8,500),8.4,.3);S(pop(.07,900),10.0,.6,-.3);S(pop(.07,1100),10.33,.5,-.3);S(boing(.4,240),10.45,.4,.2);S(whine(.4,1.3),10.7,.28,.3)
    for i in range(8):S(tick(),13.05+i*.2,.28,.1+i*.05)
    S(boing(.35,300),15.7,.35,-.3)
    for i in range(3):S(whoosh(.18,1300),16.0+i*.45,.25,-.4)
    S(bark(.2,1.15),16.6,.5,.4)
    for i in range(6):S(tick(),17.45+i*.13,.35,.3-i*.05)
    S(whoosh(.35,1000),17.5,.35);S(bark(.18,1.1),18.7,.5,.2)
    S(whine(.3,1.0),20.9,.2,-.3);S(filt(noise(1.8),500,2500)*env(1.8,.1,1.2),21.5,.3)
    for i,f in enumerate([660,880,1175,1568]):S(bell(f,.8),22.65+i*.09,.32,-.1)
    S(bark(.16,1.2),24.4,.5,.2);S(filt(noise(.6),300,1200)*env(.6,.05,2),25.9,.35,-.4)
    for i,f in enumerate([1568,1175,880,1318]):S(bell(f,.8),27.85+i*.09,.32,-.2)
    S(bark(.18,.95),29.0,.45,-.3);S(thud(.2),31.4,.35);S(thud(.2),31.55,.25,-.2);S(whine(.5,.8),33.0,.18,.1)
    M.out('mirror','out/mirror_video.mp4','out/mirror_final.mp4')

