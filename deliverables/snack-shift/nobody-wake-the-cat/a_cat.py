from snd import *
import json
M=Mix(35.6);S=M.s
def bw(t,p=0,g=.6):f=520+rs.randint(380);S(pop(.05,f),t,g,p);S(click(.03),t,g*.5,p);S(thud(.06,200),t,g*.3,p)
def purr(d,g,t,f=25):x=T(d);S(filt(noise(d),50,420)*(.5+.5*np.sin(2*np.pi*f*x))**2*np.minimum(1,x/.4)*np.minimum(1,(d-x)/.4),t,g)
def snore(t,g=.25):
    x=T(1.0);S(filt(noise(1.0),90,500)*(.5+.5*np.sin(2*np.pi*31*x))*swell(np.ones(SR),.6),t,g);S(filt(noise(.9),700,2600)*swell(np.ones(int(.9*SR)),.3),t+1.15,g*.13)
for t in(1.0,3.3,5.6):snore(t,.32)
for t in(11.3,13.6,15.3):snore(t,.3)
for t in(20.9,23.2,25.5):snore(t,.3)
for t,p,n in json.load(open('out/s_cat.events.json')):bw(t,p,.95 if n==3 or n==5 else .55)
S(squeak(.15,900,1300),.35,.2,-.4)
# sneaking music: soft plucks on tiptoe, no drums
P=[(45,MIN),(45,MIN),(50,MIN),(52,MAJ)];pat=[[0,None,None,1,None,None,2,None],[1,None,None,0,None,None,None,None]]
M.song(112,P,2.6,5.9,pat,drums=False,g=.8,seed=3);M.song(112,P,11.1,17.0,pat,drums=False,g=.85,seed=4);M.song(112,P,20.7,22.5,pat,drums=False,g=.85,seed=5)
S(sweep(300,900,.7)*env(.7,.05,1),5.9,.08);S(whoosh(.5),6.85,.5,-.4)
x=T(.75);S(filt(np.sign(np.sin(2*np.pi*np.cumsum(170+90*np.sin(np.pi*x/.75))/SR)),150,1100)*swell(np.ones(len(x)),.4),8.95,.28);purr(1.0,.6,9.5)
for i in range(6):S(thud(.1,70),9.3+i*.24,.5)
S(filt(noise(.8),500,2500)*env(.8,.05,2),10.2,.1);S(bell(1318,.5),11.0,.15,.5);S(bell(1760,.5),11.1,.15,.5)
S(bell(1568,.6),11.6,.25);S(whoosh(.4),12.1,.4,-.4);S(thud(.2,200),12.88,.6,-.4);S(fizz(.25,2500,8000),12.88,.25,-.4)
for t in(13.58,13.93):S(thud(.14,240),t,.45,-.4);S(fizz(.12,2500,8000),t,.2,-.4)
for a,b in((14.0,17.2),(20.4,22.2)):d=b-a;S(filt(noise(d),1500,6000)*swell(np.ones(int(d*SR)),.5),a,.14,-.2)
def inh(d,t,g):x=filt(noise(d),600,3000)*np.linspace(.2,1,int(d*SR))**1.5;S(x,t,g);S(sweep(260,420,d)*np.linspace(0,1,int(d*SR))**2,t,g*.35)
inh(.55,17.15,.25);inh(.75,18.05,.42);inh(.25,19.0,.3);S(squeak(.2,500,950),19.05,.35);S(pop(.1,300),19.33,.6)
S(filt(noise(1.0),250,1600)*env(1.0,.05,2.5),19.6,.28);S(np.sin(2*np.pi*300*T(.3))*env(.3,.05,2),20.45,.12)
for i in range(3):S(pop(.08,340+30*i),22.8+i*.14,.3,.5)
S(np.sin(2*np.pi*220*T(.5))*env(.5,.02,2),23.3,.18);S(np.sin(2*np.pi*208*T(.6))*env(.6,.02,2),23.75,.18)
t=24.9;i=0
while t<27.6:S(squeak(.07,500+20*i,620+24*i),t,.1+.006*i,-.4);t+=.24-.012*min(i,12);i+=1
for i in range(34):
    t=[26.5,26.75,26.95,27.08,27.2,27.3,27.38,27.45,27.52,27.58,27.65][i%11]+.01*i/11
    if i<22:S(pop(.07,300+rs.randint(400)),t,.55,-.4+rs.uniform(-.2,.2));S(snap(.06),t,.25,-.4)
S(thud(.6,60),27.78,1.2);S(bell(180,1.6),27.78,.35);S(sweep(1400,1300,.9)*env(.9,.02,1.5),27.8,.05)
for i in range(5):S(thud(.12,62),28.3+i*.42,.55)
S(filt(noise(.8),200,900)*swell(np.ones(int(.8*SR)),.6),28.6,.18);S(whoosh(.2),30.15,.5);S(thud(.2,120),30.35,.8)
S(bell(1568,1),30.72,.35);S(bell(2093,1),30.85,.3)
x=T(.5);S((np.sin(2*np.pi*np.cumsum(620+380*np.sin(np.pi*x/.5))/SR)+.4*np.sin(4*np.pi*np.cumsum(620+380*np.sin(np.pi*x/.5))/SR))*swell(np.ones(len(x)),.35),30.95,.22)
purr(4.0,.5,31.4,27)
M.song(140,[(60,MAJ),(65,MAJ),(67,MAJ),(60,MAJ)],31.7,35.5,[[0,1,2,None,4,None,3,None],[4,None,5,4,3,None,4,3]],g=1.0)
M.out('s_cat','out/s_cat_video.mp4','out/nobody-wake-the-cat.mp4')
