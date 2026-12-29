from snd import *
M=Mix(34.2);S=M.s
def uke(m,t,g=.2,d=.7,bend=0,p=0):
    x=T(d);f=hz(m)*2**(bend*np.minimum(1,x/d)/12);ph=2*np.pi*np.cumsum(f)/SR
    S((np.sin(ph)+.5*np.sin(2*ph)*np.exp(-x*6)+.25*np.sin(3*ph)*np.exp(-x*10))*np.exp(-x*5.5)*np.minimum(1,x/.003),t,g,p)
# beachy strum that sinks in pitch as Choco softens
prog=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]]
def strum(t0,t1,drop0,drop1,step=.3,g=.13,tr=0):
    t=t0;i=0
    while t<t1-.02:
        k=(t-t0)/(t1-t0);dr=drop0+(drop1-drop0)*k;ch=prog[(i//8)%4]
        if i%8 in(0,2,3,5,6):
            o=ch if i%4!=3 else ch[::-1]
            for j,m in enumerate(o):uke(m+tr-dr,t+j*.018,g*(1.1 if i%8==0 else .8),.75,-dr*.12,(-1)**j*.15)
            if i%8 in(0,5):S(bass(hz(ch[0]-24+tr-dr),.4),t,.2)
        S(filt(noise(.05),6000)*env(.05,.004,5),t,.05);t+=step*(1+.35*k*(drop1>1));i+=1
strum(.0,8.7,0,1.2);strum(8.7,16.8,1.2,4.5,.31)
def goo(d,f0,f1,t,g=.3,p=0):x=T(d);y=filt(noise(d),120,1100)*(1+.8*np.sin(2*np.pi*11*x))*env(d,.03,2.5);S(y,t,g*.7,p);S(sweep(f0,f1,d)*env(d,.03,3)*(1+.5*np.sin(2*np.pi*17*x)),t,g,p)
goo(.85,140,260,.45,.45,.2);S(squeak(.18,600,900),.55,.25);S(pop(.12,260),1.92,.6,.3)
for a in(2.7,6.2):
    S(squeak(.15,700,1000),a-.05,.2)
    for i in range(4):S(pop(.08,240),a+.24+i*.25,.4,(i-1.5)*.25*(1 if a<5 else -1));goo(.18,170,120,a+.26+i*.25,.25)
S(np.sin(2*np.pi*392*T(.35))*env(.35,.05,2),3.95,.1)
S(sweep(300,900,1.2)*swell(np.ones(int(1.2*SR)),.6),3.75,.09);S(sweep(300,900,1.0)*swell(np.ones(SR),.6),7.45,.09);S(bell(1760,1.),4.75,.13);S(bell(1760,1.),8.3,.13)
for i in range(3):S(pop(.08,330+40*i),8.75+i*.2,.3,.4)
S(whoosh(.4),9.45,.4);S(pop(.1,420),9.7,.4)
S(filt(noise(1.5),250,1400)*swell(np.ones(int(1.5*SR)),.45),10.25,.55);S(whoosh(.8),10.55,.6,.4)
S(whoosh(.35),11.7,.4);S(pop(.1,380),11.95,.4);goo(1.4,330,120,12.35,.3);S(pop(.12,220),13.75,.4)
S(whoosh(.35),14.3,.4);S(bell(900,1.0),14.6,.4)
x=T(1.75);S(np.sin(2*np.pi*2100*x+2*np.sin(2*np.pi*31*x))*np.minimum(1,x/.05)*np.minimum(1,(1.75-x)/.1),15.02,.055);S(filt(noise(1.75),3000,10000)*np.minimum(1,x/.1)*np.minimum(1,(1.75-x)/.1),15.02,.17)
goo(1.6,190,70,15.6,.35)
for i,m in enumerate((64,62,60,55)):uke(m-4,17.2+i*.33,.22,.9,-1)
goo(1.6,90,130,18.3,.2)
for i in range(3):S(squeak(.12,650,900),18.75+i*.4,.18,.3)
S(sweep(1100,240,1.1)*env(1.1,.03,1),20.05,.2);S(whoosh(.9),20.2,.45)
S(thud(.4,85),21.15,1.2);goo(.7,260,70,21.15,.9);S(pop(.2,150),21.32,.7);S(pop(.12,260),21.62,.4)
for i,p in enumerate((-.5,.5,-.4)):S(pop(.1,330),22.3+i*.04,.4,p)
x=T(1.6);S(filt(noise(1.6),150,900)*np.minimum(1,x/.1)*np.minimum(1,(1.6-x)/.1)*(1+.7*np.sin(2*np.pi*6*x)),22.6,.45)
for i in range(3):S(squeak(.16,300,420),22.75+i*.5,.17,-.4)
for i in range(13):S(click(),24.7+i*.115,.35,.1*(-1)**i)
S(bell(1568,1.),26.18,.35)
for t in(26.35,26.75,27.1,27.4):S(thud(.14,170),t,1);S(click(),t,.4)
S(whoosh(.55),27.72,.7);S(boing(.4,240),27.75,.4);S(thud(.35,105),28.35,1.2);S(pop(.16,380),28.44,.8);S(whoosh(.4),28.45,.6,.4)
for m in(72,76,79,84):S(bell(hz(m),1.2),28.88,.17)
def quack(t,g=.5,f=330):x=T(.17);y=np.sign(np.sin(2*np.pi*np.cumsum(f*(1.25-1.6*x))/SR));S(filt(y,650,2600)*env(.17,.01,2.5),t,g)
quack(29.3,.3);
for i in range(4):S(squeak(.07,900,1200),29.68+i*.1,.16)
quack(30.42,.45);quack(30.62,.45,360)
strum(28.95,31.0,0,0,.24,.13);strum(31.0,34.15,0,0,.24,.15,2)
for i in range(4):S(boing(.22,360+40*i),31.12+i*.16,.25,.1+.15*i)
quack(33.0,.35);S(click(),33.4,.0)
M.out('s_choco','out/s_choco_video.mp4','out/choco-sat-in-the-sun-too-long.mp4')
