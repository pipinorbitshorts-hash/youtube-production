from post import *
C=[(0.1,1.2,"DING.",('ding',)),(1.4,2.9,"That's me.\nIn there.",('me',)),(3.0,4.1,"Out here:\nTuesday",('tuesday',)),(4.3,5.7,"In there:\nyesterday",('yesterday',)),
(6.0,7.6,"He can't hear me"),(9.4,12.1,"Yesterday someone left\nthis mug behind me",('mug',)),(12.6,14.4,"I never found out who",('who',)),(14.7,15.6,"So…"),(15.8,16.6,"Don't turn around",('turn','around')),(17.0,18.6,"Back away slowly"),
(19.2,20.8,"Close close close!",('close','close!')),(21.8,23.2,"So it was me.",('me',)),(25.95,27.3,"*clink*",('*clink*',)),(27.8,29.9,"Then who left\nthis one?!",('this','one')),(30.2,31.95,"Tomorrow: my turn",('tomorrow:',))]
def pz(m): return pluck(m,.35)
def audio(m):
    a=m.add
    def ding(t,g=.5): a(t,bell(88,1.6),g); a(t+.18,bell(84,1.6),g*.8)
    def doors(t,d=.7,g=.5): a(t,whoosh(d,120,700),g); a(t+d-.05,thud(),g*.7)
    def step(t,g=.25): a(t,filt(nz(.05),300,1800)*env(.05),g)
    # sly waltz-ish pizzicato in A minor
    b=.29; seq=[45,57,60,40,56,59,45,57,60,41,57,62, 38,57,62,45,57,60,40,56,62,45,60,64]; mel=[69,None,72,71,None,68,69,None,None,65,None,69, 74,None,77,76,None,72,71,None,68,69,None,None]
    for i in range(int(31.4/b)):
        t=i*b
        if 15.65<t<16.75 or 27.45<t<27.95: continue
        n=seq[i%24]; a(t,pz(n) if i%3 else bass(n-12,.4),.20 if i%3 else .26,.2)
        if (t>2.9 and t<9) or t>12 and not 23.2<t<26: 
            q=mel[i%24]; 
            if q: a(t,pz(q),.16,-.3)
        if i%3==1: a(t,hat(),.05)
    a(0,pad([45,57,60],9,1,600),.15); a(9,pad([41,57,60],6,1,600),.15); a(23,pad([45,52,59],5,1,700),.2)
    ding(.05,.6); doors(.12,.65,.6); a(.98,boing(),.4); a(1.02,sweep(300,700,.2),.2)
    a(4.0,whoosh(.6,200,900),.3); a(6.9,boing(.3),.2)
    for i in range(6): a(6.95+i*.24,whoosh(.18,500,2200),.18)
    a(9.4,sweep(500,380,.2),.15); a(10.95,bell(81,.8),.25)
    for i in range(8): step(12.45+i*.26)
    a(15.0,sweep(420,260,.3,3),.15); a(15.2,bell(96,.5),.5); a(15.2,bell(103,.35),.3); a(15.2,click(),.4)
    a(15.75,sweep(180,420,.5,1),.3); a(15.8,pad([57,58,63],1.0,.05,1500),.6)
    for i in range(8): step(16.75+i*.22)
    doors(19.7,1.05,.7); ding(19.45,.25); a(20.1,boing(.3),.15)
    a(22.1,whoosh(.8,300,1100),.4); ding(23.3,.22); doors(23.35,.65,.3)
    for i in range(4): step(24.05+i*.26,.3)
    a(25.6,bell(96,.5),.7); a(25.6,bell(103,.35),.4); a(25.6,click(),.5); a(25.78,sweep(300,650,.25,2),.3)
    for i in range(4): step(25.98+i*.2,.25)
    doors(26.75,.6,.35); a(27.6,whoosh(.4),.35); a(28.0,thud(),.7); a(28.02,pad([57,60,63,66],1.6,.03,2500),.8)
    a(30.55,filt(nz(.4),2500,8000)*env(.4,.05,3),.3); a(30.95,click(),.5); ding(31.4,.6); doors(31.5,.45,.4)
if __name__=='__main__': make('odd-scene-elevator-yesterday','f_elev',32,C,audio,'out/elev',y=185,thumb=(1.6,"THAT'S ME.\nYESTERDAY.",('yesterday',)))
