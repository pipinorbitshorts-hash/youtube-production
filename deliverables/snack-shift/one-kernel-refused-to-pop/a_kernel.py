from snd import *
M=Mix(31.6);S=M.s
# one take of sizzle under the whole pan
def siz(d,g):x=filt(noise(d),2500,9000)*(.6+.4*filt(np.abs(noise(d)),None,12)*2);return x*np.minimum(1,T(d)/.1)*np.minimum(1,(d-T(d))/.15)*g
S(siz(9.4,1),0,.05);S(siz(2.3,1),4.6,.13);S(siz(4.6,1),22.4,.08);S(siz(2.6,1),24.4,.12)
P=[(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)];pat=[[0,None,2,None,1,2,None,3],[1,None,3,2,None,1,2,None]]
M.song(124,P,1.75,6.55,pat,g=.7,hatg=.08);M.song(88,[(48,MIN),(51,MAJ)],6.95,9.1,[[0,None,None,2,None,1,None,None]],g=.95,hatg=.1,seed=3)
def pk(t,p=0,g=.6):S(snap(.12),t,g*.7,p);S(pop(.1,330+rs.randint(200)),t,g,p)
PT=[.08,.3,.62,.8,1.0,1.18,.46,1.4,1.62];X=[-.6,.6,-.3,.3,-.7,.7,0,-.2,.3]
for t,p in zip(PT,X):pk(t,p);S(thud(.12,240),t+.75,.25,p)
for i in range(4):S(squeak(.13,700+rs.randint(400),1100),2.2+i*.5,.12,(-1)**i*.5)
for i in range(3):S(whoosh(.16,2500),2.6+i*.27,.3,(-1)**i*.3)
S(np.sin(2*np.pi*196*T(.16))*env(.16,.01,3),3.55,.3);S(np.sin(2*np.pi*156*T(.25))*env(.25,.01,3),3.76,.3)
for i in range(6):S(whoosh(.28,1400),4.45+i*.33,.4,(-1)**i*.5)
S(whoosh(.5,900),4.7,.8);S(sweep(1200,300,.42)*env(.42,.02,1.5),6.5,.18);S(click(),6.95,1);S(thud(.4,75),6.95,.9);S(bass(65,.9),6.95,.7)
for i,f in enumerate((262,247,233)):S(pluck(f,.5),8.05+i*.25,.3)
E_=[.9,1.1,1.75,1.5,.3,.5,.0,.15,.7]
for e,p in zip(E_,X):S(boing(.25,300+rs.randint(120)),9+e,.22,p);S(pop(.08,300),9.75+e,.3,p)
S(click(),11.5,.5);S(click(),11.62,.25)
# alone: single slow notes
for t,m in((12.4,72),(13.1,71),(13.8,67),(14.9,69),(15.6,64)):S(pluck(hz(m),1.3,.3),t,.3)
S(squeak(.2,500,650),16.35,.15,-.4);S(pop(.08,350),16.75,.3,-.4);S(boing(.25,300),17.2,.3,-.3);S(thud(.18,200),17.65,.5,-.3)
M.song(84,[(53,MAJ),(60,MAJ)],18.0,22.0,[[0,None,1,None,2,None,1,None],[2,None,1,None,3,None,2,None]],drums=False,g=.7)
S(squeak(.2,420,560),18.65,.18,-.3);S(squeak(.2,560,420),20.25,.18,-.3);S(np.sin(2*np.pi*392*T(.14))*env(.14,.01,3),20.8,.2,-.3);S(np.sin(2*np.pi*349*T(.2))*env(.2,.01,3),20.97,.2,-.3);S(bell(1046,.8),21.15,.18);S(bell(1318,.8),21.27,.18)
S(bell(520,.4),22.68,.4);S(thud(.15,260),22.7,.4)
t=23.2
while t<26.92:
    k=(t-23.2)/3.8;S(bell(480+rs.randint(120),.16),t,.05+.2*k,rs.uniform(-.4,.4));S(thud(.07,160),t,.1+.3*k);t+=.13-.07*k
x=sweep(70,420,3.9,1.6);M.s(x*np.linspace(0,1,len(x))**1.8,23.1,.3);x=noise(3.9);M.s(filt(x,200,2600)*np.linspace(0,1,len(x))**3,23.1,.25)
for i in range(5):S(squeak(.12,500,620),25.25+i*.14,.08,(-1)**i*.6)
M.s(snap(.6),27.0,1.4);M.s(thud(1.1,95),27.0,1.7);M.s(filt(noise(1.2),60,1400)*env(1.2,.002,5),27.0,1.0);S(boing(.7,120),27.1,.6);S(bell(700,.7),27.02,.25)
for i in range(34):
    q=rs.rand()**.7;S(pop(.06,300+rs.randint(500)),27.5+q*2.0,.16,rs.uniform(-.8,.8))
S(squeak(.15,900,1200),27.92,.25);S(squeak(.15,1200,1500),28.1,.22)
M.song(138,[(60,MAJ),(65,MAJ),(67,MAJ),(60,MAJ)],28.45,30.3,[[0,1,2,3,4,None,3,None],[4,None,5,4,3,None,4,None]],g=1.05)
for i in range(16):S(squeak(.1,700+rs.randint(700),1300),28.5+i*.1,.06,rs.uniform(-.8,.8))
S(sweep(1200,300,.38)*env(.38,.02,1.5),30.0,.16);S(click(),30.4,1);S(thud(.4,75),30.4,.9)
M.song(88,[(48,MIN)],30.4,31.55,[[0,None,None,2,None,1,None,None]],g=.95,hatg=.1,seed=3)
M.out('s_kernel','out/s_kernel_video.mp4','out/one-kernel-refused-to-pop.mp4')
