from post import *
C=[(0.0,2.6,"This antenna dies\nevery time the sun hits it",('dies','sun')),
(2.8,4.8,"Fix #1:\na new amplifier",('amplifier',)),(5.1,6.45,"It works!",('works!','works')),(6.6,7.7,"…never mind."),
(8.0,9.4,"Then a cargo pod\nflew past",('cargo','pod')),(9.7,11.7,"Shadow on:\nsignal on",('on',)),(11.9,13.2,"Shadow gone:\nsignal gone",('gone',)),
(13.5,16.0,"So don't fix it.\nMove it.",('move',)),(16.2,18.2,"Into the shade",('shade',)),(18.8,20.1,"Come on…"),(20.2,22.4,"It wasn't broken.\nIt was overheating!",('overheating',)),
(22.7,24.0,"And then…"),(26.4,28.1,"3 days ago?!",('3','days'))]
def audio(m):
    a=m.add; r=m.r
    # music: playful minor/major groove 112bpm
    bt=60/112; prog=[(57,60,64),(53,57,60),(48,55,64),(55,59,62)]
    for k in range(int(31/(bt*4))+1):
        c=prog[k%4]; t0=k*bt*4; quiet=6.55<t0+1<8.6
        a(t0,pad([x for x in c],bt*4+.4,.4),.22)
        for b in range(4):
            t=t0+b*bt
            if t>30: break
            if 6.5<t<8.4 or 24<t<26.3: continue
            a(t,bass(c[0]-24,.3),.28); a(t+bt*.75,bass(c[0]-24+(7 if b%2 else 0),.18),.18)
            if b%2==0: a(t,kick(),.45)
            else: a(t,snap(),.22)
            a(t+bt/2,hat(),.12)
            if t>13.2: a(t+bt/2,pluck(c[(b+k)%3]+12,.4),.13,.4); a(t,pluck(c[b%3]+24,.3),.07,-.4)
    a(.12,zap(.7),.8); a(.15,thud(),.7); a(.2,sweep(900,180,.5,3,2),.25); a(1.35,zap(.35),.5)
    a(3.1,click(),.7); a(3.15,whoosh(.4),.3); a(4.2,whoosh(.5),.35); a(4.75,click(),1); a(4.76,thud(),.5)
    for i in range(4): a(4.97+i*.13,blip([523,659,784,1047][i]),.35)
    a(6.55,zap(.6),.9); a(6.57,poof(),.8); a(6.6,sweep(700,90,.7,2,2),.35)
    a(8.4,whoosh(4.2,80,420),.9)
    for i in range(4): a(9.55+i*.14,blip([523,659,784,1047][i]),.35)
    a(10.7,sweep(300,600,.2),.25); a(11.75,sweep(800,150,.5,3,2),.3); a(11.92,zap(.35),.6); a(12.4,bell(84,1.2),.35); a(12.52,bell(88,1.2),.3)
    for i in range(6): a(13.3+i*.1,filt(nz(.07),400,1500)*env(.07),.4)
    a(13.95,boing(),.5); a(14.0,thud(),.4); a(14.5,whoosh(3.0,150,700),.5); a(18.0,thud(),1); a(18.02,click(),1)
    for i in range(4): a(18.8+.32*(i+1),blip([523,659,784,1047][i],.16),.45)
    for i,n in enumerate((72,76,79,84,88)): a(20.12+i*.07,bell(n,1.2),.28)
    for i in range(3): a(20.4+i*.6,boing(.25),.15)
    for t in (22.7,22.95,23.4,23.65): a(t,blip(1318,.12),.35)
    for t in (24.05,24.3,24.55,24.8): a(t,click(),.8); a(t,blip(700,.05),.2)
    a(26.43,filt(nz(.09),500,3000)*env(.09,.001,5),1.0); a(26.43,thud(),.5); a(26.6,sweep(330,150,.7,2),.3)
    for t in (28.3,28.6,28.9): a(t,click(),.8)
    for i,n in enumerate((72,76,79,84)): a(28.9+i*.09,bell(n,1.8),.32)
    a(30.0,pluck(60,.9),.3);a(30.0,pluck(72,.9),.3)
if __name__=='__main__': make('orbit-repair-antenna-shadow','f_orbit',31,C,audio,'out/orbit',y=95,thumb=(6.75,"WHY DOES IT\nKEEP DYING?",('dying',)))
