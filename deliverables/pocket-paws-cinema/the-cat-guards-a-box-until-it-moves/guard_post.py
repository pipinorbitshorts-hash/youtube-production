from post import *
C=[(0.0,2.6,"Nothing gets near\nthis box",('nothing',)),(3.2,4.5,"Not the vacuum",('vacuum',)),(4.6,5.6,"NOT. THE. VACUUM.",('not','the','vacuum')),(6.5,9.2,"Nobody knew what\nhe was guarding",('guarding',)),(9.7,10.8,"…it moved.",('moved',)),(11.05,12.0,"IT MOVED!",('moved',)),
(12.4,14.2,"He guarded it all day.\nHe never looked inside.",('never',)),(14.5,15.9,"Boop?",('boop',)),(16.1,17.0,"NOPE.",('nope',)),(18.6,20.2,"Oh.",('oh',)),(21.5,23.6,"Hello, tiny boss",('tiny','boss')),(24.1,25.6,"Make that: bosses",('bosses',)),(26.8,28.6,"Still on duty",('duty',)),(28.9,31,"Now with backup",('backup',))]
def mew(f=900,d=.35):
    t=T(d); g=f*(1+.35*np.sin(np.pi*np.minimum(1,t/d*1.1)))*(1-.12*t/d); p=2*np.pi*np.cumsum(g)/SR; x=np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p)+.12*np.sin(4*p); return filt(x,500,3800)*np.sin(np.pi*t/d)**.7
def purr(d): t=T(d); return filt(nz(d),40,420)*(.5+.5*np.sin(2*np.pi*25*t))**2*(.6+.4*np.sin(2*np.pi*.45*t))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4)
def slap(): return filt(nz(.08),500,3500)*env(.08,.001,6)+.6*sweep(260,120,.08)
def audio(m):
    a=m.add; bt=60/104; ch=[(48,64,67,72),(45,60,64,69),(53,65,69,72),(55,62,67,71)]
    for i in range(int(30.4/bt)):
        t=i*bt; c=ch[(i//4)%4]
        if 9.55<t<17.9: continue
        a(t,bass(c[0]-12,.3) if i%2==0 else pluck(c[1],.3),.24); a(t+bt/2,pluck(c[2],.3),.10,.3); a(t,pluck(c[3]+(12 if i%4==2 else 0),.4),.09,-.3); a(t+bt/2,hat(),.05)
        if i%2: a(t,snap(),.10)
    # suspense
    a(9.7,pad([45,52,58],8,1.2,500),.35)
    for i in range(16): a(12.2+i*.24,pluck([57,58][i%2],.15),.10+.006*i)
    a(0.0,filt(nz(.45),200,900)*np.linspace(.3,1,int(.45*SR)),.2); a(.42,slap(),.9); a(.45,boing(.35),.35); a(.9,thud(),.25)
    t=T(2.2); vac=filt(np.sign(np.sin(2*np.pi*130*t))*.4+nz(2.2)*.4,150,1500)*np.minimum(1,t/.5)*np.minimum(1,(2.2-t)/.2); a(3.0,vac,.16,-.5)
    for h in (4.62,4.92,5.2): a(h,slap(),1); a(h+.02,blip(900,.07),.2)
    a(5.3,sweep(900,300,.5,2),.25); a(5.3,vac[:int(1.2*SR)]*np.linspace(1,0,int(1.2*SR)),.2,-.6)
    a(6.9,purr(2.4),1.2)
    def thump(t,g=1): a(t,thud(),g); a(t+.24,thud(),g*.7); a(t,filt(nz(.3),300,1500)*env(.3),g*.35)
    thump(9.65,.9); thump(10.95,1.1); a(11.0,mew(700,.3)*1.3,.5); a(11.4,thud(),.4)
    for i in range(6): a(12.3+i*.19,filt(nz(.05),200,900)*env(.05),.2)
    for i in range(5): a(13.45+i*.12,filt(nz(.06),800,3000)*env(.06),.12)
    a(14.55,filt(nz(.05),300,1800)*env(.05),.6); a(15.35,filt(nz(.05),300,1800)*env(.05),.6)
    thump(16.05,1.2); a(16.1,mew(620,.4),.55); a(16.4,thud(),.4)
    a(17.3,filt(nz(.15),600,2500)*env(.15),.4); a(17.8,filt(nz(.15),600,2500)*env(.15),.5); a(18.36,filt(nz(.25),400,2500)*env(.25),.7)
    for i,n in enumerate((72,76,79,84)): a(18.4+i*.08,bell(n,1.3),.25)
    a(18.75,mew(1250,.32),.5); a(19.5,mew(1400,.22),.35); a(21.42,blip(1100,.1),.5); a(21.44,boing(.2),.12); a(21.7,purr(2.6),1.5); a(22.3,mew(1300,.25),.3)
    for t,n,f in ((24.0,79,1500),(24.65,83,1350)): a(t,bell(n,1),.35); a(t+.12,mew(f,.28),.4); a(t,filt(nz(.12),600,2500)*env(.12),.4)
    a(26.6,filt(nz(.9),200,900)*np.linspace(.2,1,int(.9*SR)),.14); a(27.52,slap(),.9); a(27.55,boing(.35),.35)
    a(28.9,mew(1300,.25),.3,.3); a(29.1,mew(1500,.22),.3,.5); a(29.2,purr(1.8),1.2)
    for i,n in enumerate((60,64,67,72,76)): a(30.0+i*.04,pluck(n,.95),.2)
if __name__=='__main__': make('pocket-paws-cat-guards-box','f_guard',31,C,audio,'out/guard',y=180,thumb=(11.3,"THE BOX\nMOVED",('moved',)))
