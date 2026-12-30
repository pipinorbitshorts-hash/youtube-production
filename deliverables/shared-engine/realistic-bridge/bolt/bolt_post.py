from post import *
C=[(0.0,2.2,"In space, turn a bolt…",('bolt…',)),(2.35,4.6,"…and the bolt\nturns you",('you',)),
(4.9,6.7,"Fix #1:\npush harder",('harder',)),(7.1,8.7,"Worse",('worse',)),
(9.0,10.5,"Fix #2:\nrocket boost",('rocket',)),(10.8,12.7,"Much worse",('worse',)),
(14.3,16.6,"Wait. He's\nclamped down",('clamped',)),(17.7,19.6,"Now he can't spin",("can't",)),(19.8,22.4,"So the bolt\nhas to",('bolt',)),
(23.0,25.9,"It's out!",('out',)),(26.8,28.0,"One down"),(28.3,30.2,"Eleven to go",('eleven',))]
def motor(d,f0,f1):
    t=T(d); f=np.linspace(f0,f1,len(t))+6*np.sin(2*np.pi*23*t); p=2*np.pi*np.cumsum(f)/SR; x=np.tanh(2*np.sin(p)+.7*np.sin(2.02*p))*.5+.25*filt(nz(d),900,4000); return filt(x,hi=2600)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
def audio(m):
    a=m.add; bt=60/118; prog=[(57,60,64),(55,59,62),(53,57,60),(52,56,59)]; happy=[(60,64,67),(57,60,64),(53,57,60),(55,59,62)]
    for k in range(int(31/(bt*4))+1):
        t0=k*bt*4; c=(happy if t0>17 else prog)[k%4]; a(t0,pad(list(c),bt*4+.4,.4),.2)
        for b in range(4):
            t=t0+b*bt
            if t>30.3 or 12.9<t<16.9: continue
            a(t,bass(c[0]-24,.3),.26); a(t,kick() if b%2==0 else snap(),.42 if b%2==0 else .2); a(t+bt/2,hat(),.11); a(t+bt/2,pluck(c[(b+k)%3]+12,.35),.12,.4)
    a(.2,click(),.8); a(.35,motor(3.3,95,60),.42); a(.38,thud(),.7)
    for i in range(5): a(.6+i*.72,whoosh(.5,250,1300),.4,(-1)**i*.6)
    for i in range(3): a(3.4+i*.22,bell(91-i*2,.5),.12)
    a(5.2,click(),.6); a(5.9,motor(1.1,110,190),.5); 
    for i in range(3): a(6.0+i*.36,whoosh(.32,300,1800),.45,(-1)**i*.6)
    a(7.0,sweep(300,1200,.45,2),.3); a(7.0,whoosh(.7,300,2500),.7); a(7.75,boing(.6),.7); a(7.78,thud(),.7); a(8.0,whoosh(.6),.3); a(8.6,poof(.3),.3)
    a(9.4,poof(.8),1.0); a(9.4,filt(nz(3.2),60,700)*np.minimum(1,T(3.2)/.3)*np.minimum(1,(3.2-T(3.2))/.2),.55); a(9.9,motor(2.7,100,220),.45)
    for i in range(7): a(10.1+i*.34,whoosh(.3,300,2200),.42,(-1)**i*.7)
    a(12.55,sweep(900,250,.4,2),.3); a(12.95,thud(),1.2); a(12.95,click(),1.2); a(12.97,bell(48,1.0),.5); a(13.1,click(),.9); a(13.12,poof(.3),.5)
    for i in range(3): a(13.4+i*.2,bell(91-i*2,.5),.12)
    a(14.4,blip(660,.1),.3); a(14.55,blip(990,.14),.3); a(15.0,filt(nz(.6),200,900)*env(.6,.02,3),.4)
    for i in range(3): a(15.05+i*.18,click(),.6)
    a(16.2,bell(79,1),.25); a(16.32,bell(84,1.2),.25); a(17.3,click(),.8); a(17.5,motor(4.4,90,170),.42); a(17.52,filt(nz(.5),1500,5000)*env(.5,.01,4),.4)
    for i in range(24): a(17.8+i*.16,click(),.28)
    a(22.0,click(),.7); a(22.6,sweep(400,1400,.35,2),.3); a(22.62,click(),1)
    for i,n in enumerate((72,76,79,84,88)): a(23.0+i*.07,bell(n,1.2),.28)
    a(27.0,sweep(420,240,.5,2),.25); a(27.9,click(),.9); a(27.92,poof(.3),.5); a(28.3,whoosh(.8),.3); a(29.5,click(),.9); a(29.5,thud(),.4); a(30.3,motor(.7,95,130),.5); a(30.45,whoosh(.5),.5)
if __name__=='__main__': make('orbit-repair-bolt-turned-patch','f_bolt',31,C,audio,'out/bolt',y=95,thumb=(7.5,"THE BOLT\nWON",('won',)))
