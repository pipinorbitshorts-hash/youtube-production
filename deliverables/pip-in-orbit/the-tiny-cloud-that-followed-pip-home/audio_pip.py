# Sound for the later Pip Shorts. Usage: python3 audio_pip.py <scene>
import sys
_a=sys.argv[1:];sys.argv=sys.argv[:1]
from audio import *
def chirp(kind='hm',base=620):
    # Pip's wordless robot voice
    k={'hm':[(1,1.1,.09)],'q':[(1,1,.07),(1.1,1.7,.13)],'yay':[(1,1.2,.07),(1.25,1.5,.07),(1.6,2.1,.14)],'aah':[(2,1.1,.42)],'no':[(1.2,1,.1),(1,.75,.16)],'oh':[(.9,1.25,.16)],'eek':[(1.5,2.6,.16)],'sigh':[(1.2,.6,.4)],'laugh':[(1.3,1.6,.06),(1.2,1.5,.06),(1.3,1.6,.06),(1.2,1.5,.08)]}[kind]
    out=[]
    for a,b,d in k:
        x=sweep(base*a,base*b,d);x=np.tanh(1.8*(x+.35*sweep(base*2*a,base*2*b,d)));t=T(d)
        out+=[x*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.02)*(1+.2*np.sin(2*np.pi*38*t)),np.zeros(int(.018*SR))]
    return filt(np.concatenate(out),250,6500)*.5
def voice(f0,f1,d,f=(500,900,2400),r=.004):
    # buzzy source through formants, for creatures
    n=int(d*SR);t=T(d);fr=f0*(f1/f0)**(t/d);ph=np.cumsum(fr)/SR;src=2*(ph%1)-1
    x=sum(g*sosfilt(butter(2,[max(60,c*.82),c*1.2],'bp',fs=SR,output='sos'),src) for c,g in zip(f,(1,.8,.4)))
    return x*np.minimum(1,t/r)*np.minimum(1,(d-t)/.015)*1.3
def hic(f=170,g=1):return np.concatenate([voice(f,f*2.5,.13,(420,1100,2500)),np.zeros(int(.02*SR)),.5*voice(f*2.2,f*1.9,.05,(500,1000,2300))])*g
def pad(M,t0,t1,notes,g=.03):
    d=t1-t0;t=T(d);x=sum(np.sin(2*np.pi*hz(n)*t+i)+.4*np.sin(2*np.pi*hz(n)*1.003*t) for i,n in enumerate(notes));M.s(x*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.6),t0,g)
def step(f=190):return thud(.12,f)*.8
def slidewh(a,b,d):t=T(d);return (sweep(a,b,d)+.15*sweep(2*a,2*b,d))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)*(1+.06*np.sin(2*np.pi*6*t))
def fin(M,n):M.out(n,f'out/{n}_video.mp4',f'out/{n}_final.mp4')
C1=[(60,MAJ),(65,MAJ),(57,MIN),(55,MAJ)];PT=[[0,None,1,None,2,1,None,1],[None,2,None,1,0,None,1,None]]
def hiccup():
    M=Mix(33);S=M.s
    M.song(112,C1,1.6,4.5,PT,g=.7,hatg=.06);M.song(112,C1,5.9,7.2,PT,g=.7,hatg=.06);M.song(112,C1,9.6,13.0,PT,g=.7,hatg=.06,seed=2);M.song(112,C1,15.5,19.2,PT,g=.7,hatg=.06);M.song(66,[(57,MIN)],21.4,23.5,[[0,None,None,1,None,None,2,None]],drums=False,g=.6)
    M.song(126,C1,25.4,27.4,PT,g=.75,hatg=.07);M.song(140,[(57,MIN),(56,MAJ)],30.5,33,PT,g=.75,hatg=.08);pad(M,0,33,(36,43,48),.018)
    for i,(h,a,d) in enumerate([(.12,2,1.5),(4.6,2.6,1.7),(7.3,3.3,1.9),(13.1,4.3,2.1),(19.3,3,1.8)]):
        if h>1:S(voice(120,190,.3,(300,600,1500),.2)*.5,h-.36,.35)
        S(hic(185-i*9),h,.95);S(boing(.5,150+20*i),h+.02,.4);S(thud(.4,90),h,.8);S(slidewh(500,1300+150*a,d*.45),h+.1,.12);S(slidewh(1300+150*a,450,d*.45),h+d*.52,.12)
        S(chirp('aah'),h+.25,.28);S(thud(.25,130),h+d,.9);S(chirp('no'),h+d+.15,.2)
        for j in range(4):S(step(230+30*j),h+d*(.62+.09*j),.3,(-1)**j*.5)
    S(chirp('q'),2.3,.3);S(chirp('hm'),9.8,.3);S(voice(110,260,3.0,(300,500,1400),.5)*np.linspace(.2,1,int(3*SR)),9.95,.16)
    for i in range(10):S(squeak(.1,300+30*i,360+34*i),10.8+i*.21,.12)
    S(pop(.12,320),15.5,.45);S(fizz(1.7,500,5000,.4),17.0,.3)
    for i in range(6):S(pop(.1,190+15*(i%3)),17.6+i*.26,.5)
    S(chirp('q'),21.45,.3);S(whoosh(.6),21.9,.45);S(pop(.12,260),22.95,.45);S(click(),23.1,.4)
    S(snap(.4),23.7,.45);S(voice(300,170,.6,(700,1200,2600)),23.7,.7);S(voice(330,760,.8,(800,1400,2800)),23.95,.5);S(thud(.4,100),23.7,.8)
    S(whoosh(.6),25.3,.4);S(bell(1046),25.3,.3);S(bell(1318),25.42,.3);S(bell(1568),25.54,.35);S(chirp('yay'),26.2,.4)
    S(hic(520),27.6,.6);S(step(),28.1,.5);S(chirp('q'),28.3,.3);S(hic(520),29,.6);S(step(),29.5,.5)
    for i in range(3):S(voice(200,260,.12,(500,1000,2400)),29.45+i*.17,.35)
    S(snap(.4),30.25,.5);S(voice(190,95,1.2,(500,900,2200)),30.3,.9);S(thud(.5,80),30.28,1);S(chirp('aah'),30.4,.45);S(chirp('eek'),31.2,.35);fin(M,'hiccup')
def shadow():
    M=Mix(34);S=M.s;P=[(57,MIN),(53,MAJ),(60,MAJ),(55,MAJ)];pad(M,0,34,(33,45,52),.022)
    M.song(100,P,0,9.4,PT,g=.62,hatg=.06);M.song(92,[(57,MIN),(56,MAJ)],12.6,18.3,[[0,None,None,2,None,1,None,None]],drums=False,g=.7);M.song(112,C1,26.4,31.4,PT,g=.75,hatg=.07);M.song(132,C1,32.5,34,PT,g=.75,hatg=.08)
    for i in range(5):S(whoosh(.16,1500),.15+i*.24,.22,.4)
    S(chirp('hm'),1.2,.35)
    for i in range(3):S(whoosh(.16,2200),1.35+i*.24,.2,-.3)
    S(chirp('q'),2.6,.35)
    for t in(3.2,4.1,4.9,6.5,7.1,7.7,8.3):S(pop(.1,250),t,.35,.35);
    for t in(3.82,4.72,5.52,7.0,7.75,8.4,8.95):S(pop(.1,430),t,.35,-.35)
    S(chirp('laugh'),6.3,.35);S(slidewh(900,300,.35),9.25,.2);S(thud(.3,140),9.62,.9);S(chirp('no'),9.95,.35)
    for i in range(6):S(step(260),10.65+i*.31,.4,.4)
    S(chirp('q'),12.9,.3);S(pop(.14,300),13.5,.5);S(slidewh(500,900,.3),13.5,.18)
    for i in range(5):S(pop(.06,600),14+i*.75,.15,.3)
    S(chirp('hm'),15.0,.3);S(chirp('yay'),16.25,.4);S(bell(1318,.6),16.3,.25);S(chirp('laugh'),17.6,.35)
    x=sweep(38,74,4.6);S((x+.4*filt(noise(4.6),None,220)*3)*np.linspace(.1,1,len(x))**1.5,18.5,.5);S(slidewh(400,160,.6),18.8,.15)
    for i in range(7):S(thud(.18,62),19.5+i*.5,.5);S(thud(.14,55),19.65+i*.5,.35)
    for i in range(9):S(squeak(.06,700+(i%2)*120,760),20.5+i*.12,.08)
    S(chirp('eek'),23.0,.3);S(whoosh(.9),23.5,.5);S(voice(700,980,.09,(1200,2300,3500)),24.75,.5);S(bell(1760,.5),24.75,.2);S(voice(800,1150,.1,(1200,2300,3500)),25.4,.5);S(pop(.1,500),25.4,.3)
    S(chirp('oh'),25.8,.35);S(chirp('yay'),27.3,.45);S(bell(1046),26.4,.25);S(bell(1568),26.55,.25)
    for t in(29.7,30.1):S(pop(.1,380),t,.4);S(step(260),t+.02,.35)
    for i in range(3):S(whoosh(.16,1500),30.2+i*.24,.24,.4)
    S(chirp('hm'),30.5,.3);S(chirp('q'),31.65,.35);S(voice(700,1000,.12,(1200,2300,3500)),31.85,.4);S(snap(.3),32.45,.35);S(chirp('eek'),32.5,.5);S(chirp('aah',700),32.7,.4);S(voice(900,1500,.4,(1300,2500,3600)),32.5,.35);S(thud(.3,120),32.95,.7);fin(M,'shadow')
def bottle():
    M=Mix(33);S=M.s;P=[(57,MIN),(60,MAJ),(53,MAJ),(55,MAJ)];pad(M,0,33,(33,45,48),.02)
    bonk=lambda t,g=1:(S(sweep(520,300,.22)*env(.22,.001,6),t,.55*g),S(bell(1900,.5),t,.3*g),S(thud(.12,300),t,.7*g))
    bonk(.1);S(chirp('eek'),.2,.35);S(bell(2300,.4),1.12,.25);S(chirp('q'),.9,.3)
    M.song(100,P,1.4,6.4,PT,drums=False,g=.7);S(pop(.1,420),1.4,.4);S(chirp('hm'),2.6,.3);S(chirp('q'),3.8,.35);S(chirp('hm'),5.4,.3)
    S(slidewh(300,1500,.6)*np.linspace(.1,1,int(.6*SR)),6.35,.25);S(whoosh(.9,7000),6.6,1.1);S(thud(.7,90),6.95,1);S(snap(.4),7.18,.8);S(bell(420,.8),7.2,.4)
    for i in range(5):S(bell(500-40*i,.3),7.5+i*.22,.12,-.6)
    S(chirp('sigh'),8.45,.3);S(pop(.1,420),8.4,.4)
    M.song(108,P,10,16,PT,g=.72,hatg=.06);S(chirp('hm'),10.4,.3)
    for i in range(34):S(filt(noise(.07),1500,5500)*env(.07,.02,3),11.6+i*.128,.2+.08*(i%2),.1)
    S(chirp('laugh'),13.7,.25)
    for i in range(8):S(squeak(.1,500+40*i,640+40*i),17+i*.23,.24)
    S(pop(.12,300),18.45,.55);S(chirp('no'),18.6,.35)
    M.song(144,[(57,MIN),(56,MAJ)],19,25.2,PT,g=.72,hatg=.1)
    for i in range(13):S(click(.03),19+i*.5,.4);S(sweep(900,860,.05)*env(.05,.002,3),19+i*.5,.12)
    S(chirp('eek'),19.1,.35)
    for t in(19.4,20.2,20.9):S(fizz(.18,1500,7000),t,.25);S(whoosh(.25),t+.15,.3)
    for i in range(9):S(filt(noise(.09),1200,6000)*env(.09,.02,3),21.8+i*.105,.35)
    S(chirp('yay'),22.8,.4);S(pop(.12,240),23.55,.5);S(slidewh(300,800,.35),25.0,.2);S(whoosh(.6),25.35,.9);S(slidewh(700,1900,.8),25.45,.18)
    S(sweep(200,900,.6)*env(.6,.02,3),26.2,.3);S(bell(1318),26.35,.35);S(bell(1760),26.5,.3);M.song(100,P,26.7,29.4,PT,g=.7,hatg=.05);S(chirp('yay'),28.2,.4)
    S(whoosh(1.2,2500),29.4,.5);S(chirp('q'),30.3,.35);S(chirp('hm',900),31.2,.25);S(slidewh(1600,700,.6),32.2,.15);bonk(32.85,1);fin(M,'bottle')
def button():
    M=Mix(34);S=M.s;P=[.12,3.6,5.6]
    t=8.6
    while t<12.3:P.append(t);t+=.21
    t=12.6;O=[]
    while t<21:O.append(t);t+=.42
    pad(M,0,12.5,(36,43),.02)
    for x in(.12,3.6,5.6):S(click(.06),x,.9);S(thud(.16,170),x,.9);S(chirp('q'),x+.55,.3)
    S(squeak(.15,500,420),1.9,.15);S(chirp('hm'),2.6,.25);S(chirp('no'),6.8,.3);S(chirp('hm'),7.7,.3)
    for i,x in enumerate(P[3:]):S(click(.05),x,.6,(-1)**i*.25);S(thud(.18,[120,190,150,190][i%4]),x,.75,(-1)**i*.25);(S(hat(),x+.105,.25) if i>5 else None);(S(clap(),x,.3) if i%4==2 else None)
    S(chirp('laugh'),9.6,.3);S(chirp('yay'),11.2,.35)
    for i,x in enumerate(O):
        S(filt(thud(.3,95),None,2500),x,1.0);S(click(.07),x,.55)
        if i%2:S(np.sin(2*np.pi*120*T(.4))*env(.4,.02,2),x,.07)
        for j,m in enumerate(((57,60,64),(53,57,60))[(i//4)%2]):S(pluck(hz(m+12),.25),x+.21,.09,(j-1)*.4)
        if i%2:S(bass(hz((45,41)[(i//4)%2])),x,.3)
    S(filt(noise(8.6),None,400),12.6,.05)
    for x,f in((13.0,330),(13.45,300),(14.3,420)):S(voice(f,f*1.5,.16,(600,1300,2500)),x,.4,-.4)
    for x in(13.45,14.3):S(fizz(.2,400,3000),x,.35,-.3)
    for i in range(9):S(step(230),14.5+i*.262,.35)
    S(bell(620,1.2),16.6,.6);S(thud(.3,140),16.6,.9);S(voice(260,170,.5,(500,900,2300)),16.75,.4)
    for i in range(3):S(voice(380+60*(i%2),520,.16,(700,1500,2700)),17.9+i*.42,.4,.3)
    S(voice(420,620,.5,(800,1500,2800)),19.8,.35,-.3);S(voice(500,760,.5,(800,1600,2900)),20.0,.35,.3)
    pad(M,21.6,30,(36,43),.02);S(chirp('hm'),21.9,.3);S(click(),22.65,.5);S(slidewh(300,1400,.35),22.95,.25);S(thud(.12,300),23.35,.5)
    S(chirp('oh'),24.4,.4);S(bell(392,1.4),24.45,.3);S(bell(370,1.4),25.05,.3);S(chirp('eek'),27.6,.45);S(chirp('no'),28.5,.35)
    for i in range(4):S(step(240),29.1+i*.2,.4,.2)
    S(click(.06),30,1.0);S(thud(.2,180),30,.9);S(chirp('aah'),30.15,.35);S(sweep(120,900,.4)*env(.4,.05,1),30.1,.2)
    M.song(125,C1,30.5,34,[[0,1,2,1,3,2,1,2],[2,3,4,3,2,1,0,1]],g=1.15,hatg=.13);S(chirp('q'),31.5,.35);S(chirp('yay'),32.5,.45);fin(M,'button')
def blinked():
    M=Mix(33);S=M.s;P=[(50,MIN),(46,MAJ),(53,MAJ),(48,MAJ)];pad(M,0,33,(38,45,50),.022)
    S(thud(.4,130),.12,1.1);S(boing(.4,240),.14,.35);S(chirp('yay'),.35,.35);S(voice(60,48,.9,(200,420,900),.2),.6,.3)
    S(filt(squeak(.2,260,170),None,1500),.98,.7);S(chirp('eek'),1.2,.35)
    M.song(88,[(50,MIN),(49,MAJ)],2.4,10.4,[[0,None,None,1,None,None,2,None],[None,0,None,None,2,None,None,1]],drums=False,g=.75)
    for t in(4.45,5.45,6.5,7.0):S(step(320),t,.4);S(squeak(.12,500,380),t+.06,.16)
    S(squeak(.6,300,420),8.75,.12);S(squeak(.6,340,500),9.45,.15);S(squeak(.5,420,700),10.05,.18)
    S(pop(.2,170),10.6,1.0);S(boing(.6,130),10.62,.55);S(chirp('aah'),10.65,.3)
    S(pop(.1,420),11.95,.4);S(squeak(.08,700,650),12.25,.2);S(squeak(.08,700,650),12.45,.2);S(chirp('no'),12.7,.35);S(chirp('sigh'),13.5,.2)
    x=sweep(32,46,4.4);S((x+filt(noise(4.4),None,260)*2.2)*np.minimum(1,T(4.4)/.6)*np.minimum(1,(4.4-T(4.4))/.4),15.0,.55);S(voice(75,140,1.1,(260,600,1500),.2),15.0,.5)
    M.song(152,P,15.3,19.5,PT,g=.75,hatg=.1)
    for i in range(23):S(step(260+40*(i%2)),15.4+i*.185,.3)
    S(chirp('aah'),15.5,.3);S(chirp('aah',700),17.4,.25);S(thud(.5,70),19.5,1)
    S(voice(95,170,.5,(350,800,1900),.05),20.5,.8);S(chirp('hm'),20.9,.35)
    M.song(92,P,21,25,PT,drums=False,g=.7);S(voice(90,80,.7,(300,700,1500),.1),22.6,.4);S(voice(85,120,.6,(300,750,1600),.1),24.0,.4)
    S(bell(880),25.05,.35);S(bell(1318),25.2,.35);S(voice(110,240,.6,(400,1000,2300),.05),25.1,.8);S(chirp('q'),25.9,.3)
    M.song(116,P,26.2,33,PT,g=.75,hatg=.07);S(whoosh(.9,1200),27.7,.6);S(chirp('eek'),28.3,.25)
    S(thud(.4,130),28.9,1.1);S(bell(420,.7),28.92,.35);S(whoosh(.7,1200),29.3,.45)
    for i,m in enumerate((62,65,69,74)):S(pluck(hz(m),.5),30.3+[0,.14,.28,.42][i],.4)
    S(voice(120,260,.5,(420,1000,2300),.05),29.4,.7);S(chirp('hm'),31.2,.35);fin(M,'blinked')
def globe():
    M=Mix(34);S=M.s;P=[(60,MAJ),(64,MIN),(65,MAJ),(67,MAJ)];pad(M,0,34,(48,55,60),.016)
    box=lambda t0,t1,g=.3,bpm=84,sd=1:[S(bell(hz(n),1.1),t0+i*30/bpm,g*(.8 if i%2 else 1),(-1)**i*.25) for i,n in enumerate((76,79,84,83,79,76,74,79,77,81,84,86,84,81,79,74)*4) if t0+i*30/bpm<t1]
    box(2.7,9.6,.13);box(14.9,18.2,.13);box(20,24.6,.13,92)
    for i in range(9):S(hat(.09),.08+i*.262,.3,(-1)**i*.4);S(thud(.14,150+20*(i%2)),.08+i*.262,.55);S(bell(1500+90*(i%3),.25),.1+i*.262,.1,(-1)**i*.5)
    S(chirp('laugh'),.7,.3);S(thud(.2,170),2.72,.6);S(chirp('eek'),2.75,.4);S(chirp('q'),5.5,.35);S(chirp('hm',1500),7.2,.18);S(chirp('oh'),8.6,.35)
    for t in(10.52,10.78,11.02):S(bell(2100,.25),t,.35,.3)
    for t in(12.7,13.2):S(thud(.6,75),t,1.2);S(filt(bell(260,1.0),None,2000),t,.9);S(thud(.25,160),t+.0,.6)
    S(chirp('aah'),12.8,.35);S(chirp('q'),13.9,.3);x=sweep(40,58,1.4);S(x*swell(np.ones(len(x)),.7),14.6,.5)
    S(chirp('hm',210),15.8,.6);S(chirp('yay'),16.5,.35);S(chirp('yay',230),17.0,.6);S(chirp('yay',1500),17.4,.2,.4);S(chirp('eek'),18.35,.35);S(chirp('oh',220),18.5,.5)
    S(pop(.12,380),19.95,.5);S(chirp('yay'),20.6,.35);S(chirp('hm'),23.0,.3);S(bell(1318),23.9,.35);S(bell(1760),24.05,.35);S(chirp('laugh'),24.2,.35)
    S(slidewh(500,900,.5),25.25,.15);S(slidewh(900,1900,.5),26.25,.2);S(bell(2400,.3),26.75,.3)
    x=slidewh(1400,180,1.2);S(x*np.linspace(.2,1,len(x)),26.95,.35);S(chirp('q'),27.2,.35)
    S(thud(.7,70),28.15,1.4);S(boing(.7,110),28.17,.6);S(fizz(.4,400,5000),28.15,.5);S(chirp('aah'),28.2,.35);S(thud(.15,300),28.4,.12,.4)
    M.song(128,P,29.4,34,PT,g=.85,hatg=.1);S(chirp('yay'),29.5,.45);S(chirp('yay',230),30.8,.55);S(chirp('yay',1500),31.3,.2,.4);S(chirp('laugh'),32.4,.35);fin(M,'globe')
def flutet(f,d):
    t=T(d);v=1+.006*np.sin(2*np.pi*5.2*t)*np.minimum(1,t/.3);ph=2*np.pi*np.cumsum(f*v)/SR
    return (np.sin(ph)+.22*np.sin(2*ph)+.07*np.sin(3*ph)+filt(noise(d),f*.8,f*4)*.22)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.09)
def flute():
    M=Mix(32);S=M.s;L=[(.12,2.2,72),(3.0,4.1,76),(5.0,6.2,69),(7.0,8.2,79),(9.0,10.3,74),(11.2,12.6,81)];pad(M,0,32,(36,43),.016)
    # every open leak whistles its own flute note
    for i,(a,b,n) in enumerate(L):
        S(flutet(hz(n),b-a),a,.26,(-1)**i*.35);S(fizz(b-a+.05,900,9000),a,.16);S(pop(.14,300),a,.7);S(thud(.2,170),a,.7);S(chirp('eek'),a+.12,.35);S(squeak(.1,260,330),b-.1,.35);S(thud(.14,240),b,.6);S(chirp(['hm','q','no','oh','hm','sigh'][i]),b+.2,.28)
    for i in range(6):S(step(260),1.12+i*.16,.4)
    M.song(132,[(57,MIN),(53,MAJ)],3.0,12.6,PT,g=.55,hatg=.08)
    for t,f in((3.4,240),(5.6,220),(7.7,210),(9.8,200)):S(squeak(.45,f,f*1.7),t,.12)
    S(bell(1046),13.9,.3);S(bell(1318),14.02,.3);S(chirp('yay'),14.2,.35);S(squeak(.25,300,240),17.2,.2);S(squeak(.25,260,330),17.7,.2);S(chirp('no'),18.0,.35)
    for i in range(14):S(click(.03),18.6+i*.5,.22)
    S(chirp('hm'),19.8,.3);S(chirp('q'),21.1,.35);S(squeak(.5,300,520),22.4,.18);S(squeak(.5,320,560),23.3,.18);S(chirp('no'),23.9,.3)
    S(slidewh(300,620,.9),24.65,.1);S(fizz(1.0,1500,6000),24.65,.12);S(fizz(.3,700,5000),25.7,.6)
    S(click(.07),26.0,1.1);S(thud(.15,220),26.0,.7)
    for j,n in enumerate((60,72,76,79,84)):S(flutet(hz(n),1.0),26.1+.03*j,.13,(j-2)*.25)
    S(slidewh(900,300,.5),26.35,.2);S(boing(.4,170),26.85,.45);S(thud(.35,120),26.9,1);S(chirp('aah',500),26.95,.2)
    S(squeak(.3,700,900),27.65,.15);S(bell(900,.6),27.95,.4);S(chirp('sigh'),28.6,.35)
    for i,n in enumerate((72,76,79,76,74,79,84)):S(flutet(hz(n),.24 if i<6 else .9),29.4+i*.24,.22)
    S(pop(.1,420),30.3,.4);S(chirp('laugh'),30.9,.35);fin(M,'flute')
def mimic():
    M=Mix(35);S=M.s;pad(M,0,35,(45,52,57),.02)
    mb=lambda f,d=.5:(lambda t:(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2*f*t)*np.exp(-t*9))*np.exp(-t*4.5)*np.minimum(1,t/.02))(T(d))
    # Pip's tune on plucks, the copy's soft echo behind it; the gap shrinks as it learns
    tune=(69,72,76,74,72,69,67,69,72,76,79,76,74,72,74,69);b=60/104/1
    for i in range(27):
        t=2.4+i*b/1
        if t>17.4:break
        n=tune[i%16];lag=np.interp(t,[0,4,8,11,13],[.45,.4,.29,.1,.05]);S(pluck(hz(n),.5),t,.2,-.4);S(mb(hz(n)),t+lag,.16,.4)
        if i%2==0:S(bass(hz((45,41,48,43)[(i//4)%4])),t,.28)
        S(hat(),t+b/2,.1,.2)
    S(slidewh(180,700,.3),.0,.3);S(pop(.16,200),.1,.9);S(boing(.5,220),.12,.35);S(chirp('eek'),.3,.4);S(chirp('eek',480),1.0,.35,.3)
    act=[(2.65,'hm'),(3.95,'yay'),(5.0,'q'),(7.7,'yay'),(9.0,'laugh'),(11.0,'aah')]
    for t,k in act:
        l=np.interp(t,[0,4,8,11,13],[.75,.6,.32,.12,.1]);S(chirp(k),t,.35,-.3);S(chirp(k,480),t+l,.3,.3)
    for t in(3.9,4.3,7.7,9.0):
        l=np.interp(t,[0,4,8,11],[.75,.6,.32,.12]);S(whoosh(.35),t,.35,-.3);S(whoosh(.35,2000),t+l,.3,.3);S(step(),t+.45,.35,-.3);S(step(150),t+l+.45,.35,.3)
    S(thud(.35,120),11.72,1,-.3);S(thud(.35,95),11.84,.9,.3);S(chirp('sigh'),12.9,.3,-.2);S(chirp('sigh',480),13.0,.25,.2)
    S(pop(.12,400),15.05,.45,-.3);S(chirp('yay'),15.3,.35);S(slidewh(260,520,.25),16.2,.2,.3);S(pop(.14,240),16.4,.5,.3)
    for i in range(5):S(filt(squeak(.09,240,200),None,1200),18.15+i*.24,.35,.2)
    S(chirp('no',480),19.45,.35);S(chirp('sigh',480),20.1,.22);S(chirp('oh'),20.9,.25)
    S(snap(.12),21.55,.5);S(thud(.1,300),21.55,.4);S(chirp('hm'),22.4,.35);S(chirp('q',480),23.0,.35)
    for i,n in enumerate((69,72,76)):S(pluck(hz(n),.9),23.6+i*.45,.16)
    S(pop(.1,420),24.6,.35)
    for i in range(4):S(filt(noise(.06),800,5000)*env(.06,.004,4),25.42+i*.22,.35)
    for i,n in enumerate((60,64,67,72,76,79,84,88)):S(bell(hz(n),1.4),26.3+i*.1,.26,(i%3-1)*.4)
    S(slidewh(300,1500,.9),26.3,.15);S(chirp('yay',480),26.7,.45,.2);S(chirp('laugh'),27.4,.3,-.2)
    for t in(28.5,28.8,29.1,29.4):S(filt(noise(.16),300,2500)*env(.16,.01,4),t,.4,.4)
    S(pop(.14,300),29.6,.6);S(bell(1568),29.75,.35);S(snap(.12),30.75,.45);S(bell(1318,.8),30.8,.3);S(chirp('oh'),31.05,.4);S(chirp('hm',480),31.4,.35)
    for i in range(4):S(filt(noise(.06),800,5000)*env(.06,.004,4),32.4+i*.22,.3)
    # now the second voice plays its own part
    for i in range(12):
        t=30.9+i*.3
        if t>34.6:break
        S(pluck(hz(tune[i%16]),.5),t,.2,-.4);S(mb(hz((76,79,84,81,79,76,84,88,86,84,81,88)[i])),t,.17,.4)
        if i%2==0:S(bass(hz((45,48,41,43)[(i//2)%4])),t,.3)
        if t>33.3:S(hat(),t+.15,.14)
    S(chirp('yay'),33.45,.4,-.3);S(chirp('laugh',480),33.8,.35,.3);fin(M,'mimic')
def stare():
    M=Mix(33);S=M.s;pad(M,0,33,(38,45,50),.014)
    # spaghetti-western standoff, whistled
    wh=lambda n,d:(lambda t:np.sin(2*np.pi*np.cumsum(hz(n)*(1+.012*np.sin(2*np.pi*6*t)))/SR)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.12))(T(d))
    for t0 in(.25,16.2):
        for dt,n,d in((0,81,.16),(.17,86,.16),(.34,81,.16),(.51,86,.16),(.7,81,.9),(1.75,77,.35),(2.12,79,.35),(2.5,74,1.0)):S(wh(n,d),t0+dt,.17)
        for i in range(4):S(pluck(hz(38),.9),t0+i*.8,.3)
    for i in range(int((22.4-3)/.5)):
        x=3+i*.5
        if 8.2<x<11 or 16<x<19.4:continue
        S(click(.03),x,.3);S(sweep(700 if i%2 else 900,680,.04)*env(.04,.002,3),x,.08)
    S(pop(.12,320),2.75,.45);S(squeak(.35,500,620),5.6,.1);S(squeak(.35,520,660),7.0,.1)
    M.song(150,C1,8.3,10.9,PT,g=.8,hatg=.1)
    for i in range(9):S(step(330),8.3+i*.3,.35)
    for t in(11.7,12.6,13.5):S(boing(.35,300),t,.6);S(thud(.14,260),t,.7);S(chirp('hm'),t+.15,.2)
    for t in(11.1,12.15,13.05):S(pop(.08,500),t,.35)
    S(pop(.12,240),15.65,.45)
    for i in range(3):S(voice(110,85,.8,(300,700,1500),.25),16.9+i*1.7,.13)
    for i in range(8):S(bell(1900+80*(i%3),.15),17+i*.62,.09)
    x=sweep(180,760,3.4);S(x*np.linspace(0,1,len(x))**2,19.2,.12);S(squeak(1.2,420,900),21.3,.1)
    for i in range(10):S(thud(.12,70),19.6+i*.3*(1-.02*i),.35+.03*i)
    S(pop(.07,700),22.6,.8);S(bell(2100,.4),22.6,.35);S(slidewh(900,250,.45),22.92,.25);S(thud(.4,110),23.35,1.1);S(chirp('aah'),23.0,.35)
    for i in range(5):S(thud(.1,240),23.5+i*.17,.4)
    for i,n in enumerate((67,67,67,72,76,72,76,79)):S(pluck(hz(n),.35 if i<7 else .9),24.75+[0,.12,.24,.36,.6,.84,.96,1.08][i],.42);S(bell(hz(n),.5),24.75+[0,.12,.24,.36,.6,.84,.96,1.08][i],.12)
    S(voice(620,900,.2,(1000,2100,3300)),24.8,.4);S(fizz(1.2,2500,9000),24.95,.1);S(chirp('sigh'),25.9,.25)
    S(thud(.15,220),27.6,.6);S(pop(.12,280),27.95,.45);S(chirp('q'),28.4,.4)
    for i in range(3):S(voice(95,70,1.0,(280,650,1400),.35),28.0+i*2.42,.6);S(voice(420,300,.5,(500,1200,2200),.1),29.25+i*2.42,.12)
    S(chirp('no'),30.0,.3);S(snap(.2),31.2,.25);S(chirp('eek'),31.3,.5);S(chirp('aah',700),31.6,.4)
    for i,n in enumerate((57,56,55,54)):S(pluck(hz(n),.5),31.3+i*.2,.35)
    fin(M,'stare')
def plant():
    M=Mix(35);S=M.s;pad(M,0,35,(45,52,57),.013)
    dig=lambda t,g=.4:(S(fizz(.16,500,2600),t,g*.5),S(thud(.1,130),t,g))
    S(pop(.1,260),.46,.7);S(thud(.2,120),.48,.7);S(chirp('hm'),.1,.3)
    for t in(.95,1.25,1.55,15.1,15.35,29.6,29.8):S(thud(.12,150),t,.6)
    M.song(112,C1,0,4.5,PT,g=.55,hatg=.05)
    x=fizz(1.45,2500,9000);S(x,2.8,.11)
    for i in range(12):S(pop(.04,900+150*(i%4)),2.95+i*.11,.1)
    for t in(4.6,6.6,9.0):S(bell(1050,.8),t,.3);S(sweep(300,900,.25)*env(.25,.05,2),t-.2,.09)
    for i in range(3):S(click(.03),5.0+i*.5,.35)
    S(chirp('sigh'),5.9,.28)
    # singing at the soil
    for i,n in enumerate((72,76,79,76,81,79)):S(voice(hz(n),hz(n),.34,(700,1300,2700)),6.7+i*.4,.3);S(pluck(hz(n-12),.4),6.7+i*.4,.3)
    S(chirp('sigh'),9.5,.4)
    for i in range(3):S(voice(230,170,.18,(400,900,2000)),10.1+i*.35,.08)
    for i in range(9):dig(11.25+i*.12,.4)
    S(pop(.12,420),12.05,.6);S(boing(.4,260),12.45,.45);S(chirp('q'),12.7,.4);S(chirp('no'),13.6,.35);dig(14.92,.8)
    # night
    for i,n in enumerate((76,72,67,64)):S(bell(hz(n),1.2),16.0+i*.28,.15)
    for i in range(3):S(voice(150,115,.8,(300,700,1500),.2),16.8+i*2.2,.14)
    for a,b in((16.85,17.4),(17.85,18.6),(20.75,22.2)):
        k=a
        while k<b:S(step(420),k,.3);S(pluck(hz(52 if int((k-a)/.14)%2 else 55),.12),k,.22);k+=.14
    S(voice(620,760,.12,(1000,2100,3300)),17.5,.2);dig(18.7,.3);dig(18.85,.3);S(pop(.12,420),19.02,.55)
    for i,n in enumerate((79,84,88,91)):S(bell(hz(n),1.0),19.55+i*.09,.22)
    dig(19.95,.35);S(voice(700,980,.2,(1000,2100,3300)),20.3,.3)
    # morning
    S(bell(1050,.8),23.0,.3);S(chirp('q'),23.45,.45)
    for i,n in enumerate((67,72,76,79,84)):S(pluck(hz(n),.7),24.05+i*.09,.4);S(bell(hz(n+12),.8),24.05+i*.09,.14)
    S(chirp('yay'),24.15,.5);M.song(150,C1,24.2,26.4,PT,g=.75,hatg=.09)
    for i in range(6):S(boing(.18,380),24.1+i*.419,.18)
    S(squeak(.3,900,420),26.5,.3);S(chirp('hm'),26.95,.4)
    for i in range(4):S(pluck(hz(52+(i%2)*3),.25),27.2+i*.3,.3)
    S(chirp('hm'),28.3,.35);S(pop(.1,500),28.98,.5);S(pop(.1,260),29.33,.6);dig(29.36,.6)
    for i,n in enumerate((76,72,67)):S(bell(hz(n),1.0),30.35+i*.2,.14)
    k=30.72
    while k<31.35:S(step(460),k,.42);k+=.09
    S(pop(.12,340),31.4,.7);S(voice(560,820,.45,(1000,2100,3300)),31.5,.4);S(voice(500,430,.5,(900,1900,3100)),31.95,.18)
    S(snap(.2),32.15,.35);S(bell(1500,1.0),32.2,.35);S(voice(900,1100,.12,(1100,2300,3300)),32.55,.4)
    for i,n in enumerate((67,71,72)):S(pluck(hz(n),.6),33.0+i*.18,.4)
    S(chirp('hm'),33.7,.4)
    fin(M,'plant')
def nolanding():
    M=Mix(35);S=M.s;pad(M,0,14.6,(43,50,55),.012);pad(M,22,35,(43,50,57),.012)
    def land(t,g=1.,f=150):
        x=fizz(.95,150,1500);x=x*np.linspace(.15,1,len(x))**1.6
        S(x,max(0,t-.95),.45*g);S(sweep(900,240,.9)*np.linspace(0,1,int(.9*SR))[:len(sweep(900,240,.9))],max(0,t-.92),.07*g);S(thud(.3,f),t,1.*g);S(boing(.25,f*1.6),t+.03,.22*g);S(fizz(.3,400,2500),t+.02,.13*g)
    for t,f in((.6,130),(2.0,160),(2.9,120),(6.45,140),(9.7,170),(10.3,125)):land(t,.95,f)
    S(voice(150,110,.4,(300,700,1500),.2),.0,.3)
    S(chirp('eek'),.68,.55);S(chirp('oh'),2.1,.4);S(chirp('aah'),3.0,.4);S(chirp('sigh'),3.7,.35)
    for t in(4.75,8.05,11.9,23.4):S(thud(.14,240),t+.1,.75);S(pop(.1,300),t,.35);S(chirp('hm'),t+.7,.35)
    S(squeak(.3,1100,300),6.47,.5);S(chirp('oh',520),6.9,.4);S(chirp('sigh'),7.2,.25)
    S(chirp('no'),10.6,.4);S(chirp('q'),11.2,.35)
    # little visitors murmur, read the word chores, and leave
    for i in range(6):S(voice(520+70*i,600+60*i,.12,(900,2000,3200)),12.7+i*.09,.16)
    S(voice(700,380,.35,(800,1700,3000)),13.35,.3)
    for i in range(6):
        t=13.87+i*.13;x=fizz(1.2,180,1700);S(x*np.exp(-np.arange(len(x))/SR*2),t,.4);S(sweep(260,1100,1.0)*env(1.0,.05,3),t,.07)
    S(chirp('yay'),14.2,.45)
    # quiet: only breath, a cricket and the wind
    w=filt(noise(7.2),120,500);S(w*np.minimum(1,np.minimum(np.arange(len(w)),np.arange(len(w))[::-1])/SR),14.9,.1)
    S(voice(150,110,.7,(300,700,1500),.2),16.0,.25);S(voice(150,110,.7,(300,700,1500),.2),17.2,.2)
    for t in(18.5,19.6,20.7):
        for j in range(3):S(bell(4100,.05),t+j*.06,.07)
    for t in(19.0,20.0):S(squeak(.12,600,680),t,.12)
    S(chirp('sigh'),21.0,.4);S(chirp('q'),22.1,.35);S(bell(1500,.9),22.7,.35)
    B=[25.9+i*.15 for i in range(32)]
    for i,t in enumerate(B):
        if i%2==0:land(t,.4,120+37*(i%5))
        S(pluck(hz((60,64,67,72,76,79)[i%6]),.3),t,.16)
    M.song(140,C1,25.7,30.6,PT,g=.75,hatg=.09)
    S(chirp('yay'),26.0,.45);S(chirp('laugh'),27.4,.45);S(chirp('yay',700),29.0,.4)
    for i in range(9):S(voice(420+61*(i*5%9),520+50*(i*3%7),.14,(900,1900,3100)),27.6+i*.3,.12)
    S(pop(.12,420),30.8,.55);S(bell(1900,.5),31.45,.35);S(squeak(.3,700,300),30.65,.2)
    S(chirp('hm',520),32.0,.35)
    for i in range(3):S(voice(480+90*i,760+90*i,.18,(1000,2000,3200)),32.9+i*.22,.16)
    S(chirp('oh',480),33.75,.45)
    for i,n in enumerate((60,57,54)):S(pluck(hz(n),.6),34.0+i*.25,.35)
    fin(M,'nolanding')
def doorbell():
    M=Mix(35);S=M.s;pad(M,0,16.2,(48,55,60),.012);pad(M,20.7,35,(48,52,55),.013)
    def ding(t,b=1,g=.5):S(bell(1318*b,1.4),t,g);S(bell(1046*b,1.8),t+.5,g)
    def door(t,b=1,g=.6):S(click(.05),t,g*.9);S(squeak(.28,380*b,620*b),t+.04,g*.3);S(thud(.14,170*b),t+.3,g*.8)
    ding(.12);S(chirp('oh'),.35,.35);S(chirp('q'),1.75,.45)
    for k,t in enumerate((1.15,3.1,4.55,5.35,6.0,7.9)):door(t,1+.32*k,.65-.04*k);S(pluck(hz(60+k*3),.6),t+.25,.35)
    S(thud(.08,260),2.75,.4);S(thud(.08,260),2.9,.4);S(chirp('hm'),3.6,.35);S(chirp('oh'),4.75,.3);S(chirp('eek'),6.4,.3)
    S(squeak(.1,1500,1700),8.45,.12)
    for i in range(5):S(click(.03),8.5+i*.11,.25)
    tiny=lambda t,n=3,g=.4:[S(voice(980+170*(i%2),1250+90*i,.1,(1700,3000,4300)),t+i*.14,g) for i in range(n)]
    tiny(9.05,3,.5);S(chirp('oh'),9.8,.4);S(pop(.07,900),10.05,.4);tiny(10.95,5);S(chirp('yay'),11.9,.4)
    S(pop(.08,700),12.6,.4);S(bell(2093,.9),13.0,.25);S(chirp('hm'),13.6,.4)
    for i,n in enumerate((72,76,79)):S(pluck(hz(n),.6),13.2+i*.15,.35)
    S(chirp('aah',500),15.5,.35)
    # the big one
    S(bell(330,2.2),16.2,1.0);S(bell(165,2.2),16.2,.7);S(thud(.6,70),16.2,.9);S(bell(262,2.6),16.75,1.0);S(bell(131,2.6),16.75,.7);S(thud(.6,60),16.75,.9)
    S(chirp('eek'),16.35,.45);S(chirp('q',520),17.3,.35)
    x=filt(noise(1.5),40,240);S(x*np.minimum(1,np.arange(len(x))/SR*2),17.65,1.0);S(squeak(1.2,140,230),17.7,.4);S(thud(.7,55),18.9,1.3)
    S(voice(80,120,.9,(260,600,1300),.2),19.2,.9);S(chirp('oh',480),19.7,.4);S(chirp('aah'),20.75,.45);S(chirp('hm'),21.8,.4)
    for i,n in enumerate((60,64,67)):S(pluck(hz(n),.7),22.5+i*.2,.4)
    S(chirp('q'),23.3,.45);S(whoosh(1.1,900),24.9,.45);S(pop(.12,240),25.95,.6);S(whoosh(.7,1500),26.0,.35)
    S(squeak(.1,500,300),26.75,.3)
    S(voice(90,170,.5,(300,750,1500),.1),26.95,1.0);S(voice(170,130,.6,(330,800,1600),.1),27.5,.9)
    for i,n in enumerate((67,72,76,79)):S(bell(hz(n),.9),26.95+i*.1,.24)
    S(sweep(1100,200,.75),28.2,.12);S(thud(.7,52),28.95,1.5);S(boing(.6,120),28.98,.5);S(fizz(.5,300,2200),28.97,.2);S(chirp('eek'),29.0,.5);S(chirp('yay'),30.0,.45)
    M.song(128,C1,29.7,34.3,PT,g=.85,hatg=.08)
    for i in range(9):S(filt(noise(.07),900,4500)*env(.07,.002,4),31.3+i*.33,.4)
    tiny(31.6,4,.35);S(voice(110,170,.4,(300,750,1500),.1),32.5,.7);S(chirp('laugh'),33.0,.4);tiny(33.6,3,.35)
    ding(33.9,1,.22)
    fin(M,'doorbell')
def fishing():
    M=Mix(35);S=M.s;pad(M,0,35,(36,43,48),.02)
    d=filt(noise(35),60,260);S(d*(1+.5*np.sin(2*np.pi*.4*np.arange(len(d))/SR)),0,.13)
    M.song(100,C1,1.2,12,PT,g=.42,hatg=.04)
    reel=lambda t0,t1,g=.3:[S(click(.03),t0+i*.055,g) for i in range(int((t1-t0)/.055))]
    plop=lambda t,g=.7:(S(pop(.16,170),t,g),S(sweep(160,60,.4)*env(.4,.01,4),t,g*.8),S(fizz(.35,700,5000),t,g*.18))
    S(squeak(.9,300,460),.05,.22);reel(.1,1.1);plop(1.1);S(chirp('eek'),1.15,.4);S(chirp('q'),1.9,.4);S(squeak(.2,700,500),2.72,.2);S(whoosh(.4,2500),2.8,.3);plop(3.25,.4)
    S(squeak(.3,320,470),3.9,.25);reel(3.95,4.2);plop(4.2);S(bell(1760,.8),4.75,.3);S(chirp('yay'),4.9,.45);S(whoosh(.4,2500),5.65,.3);plop(6.2,.4)
    S(squeak(1.6,240,520),7.0,.28);reel(7.0,8.6,.35);S(chirp('no'),7.5,.35);S(chirp('aah',520),8.0,.35);plop(8.6,1.1);S(whoosh(.9,1800),8.7,.4);S(chirp('eek'),8.7,.45);S(thud(.5,75),9.6,1.4);S(boing(.5,150),9.62,.5);S(chirp('yay'),9.95,.45)
    S(whoosh(.4,2500),10.35,.3);plop(10.8,.4)
    for i in range(6):S(pluck(hz(48+(i%2)*3),.25),10.9+i*.22,.28)
    S(squeak(.15,500,640),12.2,.25);plop(12.5,.5);S(fizz(.18,2500,9000),13.1,.25);S(chirp('q'),13.3,.45)
    # it opens its eyes
    S(pop(.08,300),14.95,.5);S(pop(.08,340),15.05,.5);S(voice(58,48,1.1,(220,520,1200),.25),15.05,1.2);S(voice(62,70,.5,(260,560,1200),.25),16.2,1.0);S(chirp('eek'),16.9,.5)
    for t,g in((17.6,1),(18.6,.7),(19.4,.6)):S(chirp('hm'),t-.15,.25);S(whoosh(.6,1700),t,.4);plop(t+.72,g)
    S(chirp('hm'),20.3,.35);S(voice(70,95,.5,(300,650,1300),.2),20.6,.9);plop(21.4,.8)
    for i,n in enumerate((67,71,74,79,83)):S(bell(hz(n),1.0),21.5+i*.1,.26)
    S(chirp('yay'),22.15,.5);M.song(112,C1,22.2,25.4,PT,g=.7,hatg=.07)
    for i in range(3):S(pop(.05,900+200*i),23.2+i*.4,.25)
    # its turn
    S(squeak(.12,300,420),25.55,.3);plop(25.6,.5)
    for i in range(8):S(pluck(hz(45+(i%2)*3),.25),25.7+i*.14,.35)
    S(bell(700,.4),26.76,.55);S(click(.05),26.76,.8);reel(27.0,28.1,.4);S(squeak(1.0,200,620),27.0,.3);S(whoosh(1.1,1500),27.05,.5);plop(28.15,1.3);S(boing(.4,110),28.2,.5)
    S(chirp('q'),28.5,.5);S(chirp('sigh'),29.4,.45);S(fizz(.25,3000,9000),30.3,.2);S(pop(.12,380),30.77,.6);S(chirp('no',560),31.1,.45)
    # innocent whistling from the hole
    for i,(n,dd) in enumerate(((60,.25),(64,.25),(67,.4),(65,.2),(62,.5))):
        t=T(dd);S(np.sin(2*np.pi*np.cumsum(hz(n+12)*(1+.015*np.sin(2*np.pi*6*t)))/SR)*np.minimum(1,t/.04)*np.minimum(1,(dd-t)/.08),32.0+[0,.28,.56,1.05,1.3][i],.22)
    S(voice(60,50,.6,(240,540,1200),.25),34.1,.8)
    fin(M,'fishing')
def photobomb():
    M=Mix(34);S=M.s;pad(M,0,34,(46,53,58),.012)
    def shot(t,g=1):S(click(.05),t-.02,1.0*g);S(snap(.18),t,.5*g);S(fizz(.35,3000,12000),t+.01,.2*g);S(sweep(2600,5200,.6)*env(.6,.2,2),t+.15,.03);S(squeak(.3,260,330),t+.35,.1)
    def count(ts):
        for i,t in enumerate(ts):S(bell(880 if i<2 else 1320,.25),t,.35)
    count((.05,.3,.55));S(chirp('yay'),.2,.35)
    for t,g in((.75,1),(6.2,1),(11.7,1),(15.35,1),(24.9,1)):shot(t,g)
    M.song(116,C1,3.2,5.0,PT,g=.5,hatg=.05)
    S(chirp('q'),1.5,.45);S(chirp('eek'),3.15,.4);S(whoosh(.35,1800),3.45,.25);S(chirp('hm'),4.0,.35);S(chirp('sigh'),4.9,.3);count((5.1,5.45,5.8))
    S(pop(.12,260),5.72,.35);S(chirp('eek'),6.75,.35);S(chirp('q'),7.4,.4)
    # nothing to see here
    S(chirp('eek'),8.25,.4);S(whoosh(.35,1800),8.55,.25)
    for i in range(5):S(pluck(hz(50+(i%2)*3),.25),8.8+i*.25,.35)
    for i,(n,dd) in enumerate(((67,.16),(71,.16),(74,.3))):
        t=T(dd);S(np.sin(2*np.pi*hz(n+12)*t)*np.minimum(1,t/.03)*np.minimum(1,(dd-t)/.05),9.35+i*.19,.13)
    S(chirp('hm'),9.9,.3);count((10.5,10.85,11.3))
    for i in range(3):S(thud(.12,90),11.05+i*.15,.45)
    S(voice(150,240,.25,(350,800,1700),.1),12.1,.7);S(chirp('eek'),12.5,.45);S(chirp('no'),13.2,.4)
    for i in range(3):S(pluck(hz(43+i),.3),13.65+i*.22,.4)
    S(chirp('aah',760),14.42,.8);S(voice(330,210,.85,(700,1500,2700),.15),14.45,1.0);S(thud(.3,80),14.86,.8);S(boing(.4,170),14.5,.35)
    S(chirp('laugh'),16.2,.4)
    # it only wanted to be in one
    S(voice(170,90,.8,(320,750,1500),.2),17.8,.7)
    for i in range(6):S(thud(.18,75),18.4+i*.37,.45)
    for i,n in enumerate((69,65,62,57)):S(pluck(hz(n),1.0),18.4+i*.6,.4)
    S(chirp('sigh'),19.4,.35);S(chirp('q'),20.75,.45);S(chirp('yay'),21.45,.5);S(voice(140,280,.3,(350,850,1800),.1),21.6,.8)
    for i in range(6):S(thud(.14,95),21.75+i*.16,.5)
    M.song(132,C1,21.7,24.9,PT,g=.75,hatg=.08);count((23.5,23.95,24.4))
    for i,n in enumerate((72,76,79,84)):S(bell(hz(n),1.0),25.2+i*.1,.24)
    S(chirp('yay'),25.7,.45);S(voice(160,250,.3,(350,850,1800),.1),26.2,.6)
    x=filt(noise(2.8),60,300);S(x*np.linspace(0,1,len(x))**2,28.0,.8);S(sweep(300,900,2.6)*np.linspace(0,1,int(2.6*SR))[:len(sweep(300,900,2.6))]**2,28.0,.05)
    S(pluck(hz(45),1.2),30.45,.7);S(pluck(hz(46),1.2),30.7,.6);S(chirp('q'),31.0,.5)
    for t in(31.6,32.0):S(pop(.06,700),t,.45)
    S(voice(75,95,.6,(260,620,1300),.2),32.5,.9)
    fin(M,'photobomb')
def vacuum():
    M=Mix(34.5);S=M.s;pad(M,0,16.9,(48,55,60),.01);pad(M,17.6,23.9,(41,48,53,57),.022);pad(M,30.4,34.5,(41,48,53),.018)
    def suck(a,b,f=95,g=.3):
        d=b-a;t=T(d);e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.12);n=filt(noise(d),250,4200)*(1+.15*np.sin(2*np.pi*23*t))
        S(n*e,a,g*.55);h=np.sign(np.sin(2*np.pi*np.cumsum(f*(.6+.4*np.minimum(1,t/.4)))/SR));S(filt(h,80,1400)*e,a,g*.28)
    gulp=lambda t,g=.7:(S(pop(.13,190),t,g),S(sweep(420,120,.16)*env(.16,.004,4),t-.04,g*.5))
    beep=lambda t,ns,g=.22:[S(np.sign(np.sin(2*np.pi*hz(n)*T(.09)))*env(.09,.004,2)*.4+bell(hz(n),.09),t+i*.11,g) for i,n in enumerate(ns)]
    S(click(.04),1.3,.9);beep(1.4,(72,76,79,84));S(chirp('yay'),1.75,.45)
    M.song(126,C1,2.3,11.1,PT,g=.6,hatg=.06)
    suck(2.5,3.9)
    for i in range(16):S(click(.03),2.8+i*.075,.4)
    beep(4.0,(84,88));S(chirp('yay'),4.1,.35);suck(4.7,5.3,110);S(chirp('eek'),4.8,.45);gulp(5.25);S(chirp('q'),5.7,.35);beep(5.6,(79,84),.18)
    suck(6.4,7.1,100,.35);S(slidewh(400,1100,.5),6.4,.22);S(chirp('eek'),6.45,.45);S(thud(.25,120),6.95,1.0);S(boing(.35,190),6.97,.4);gulp(7.05,.8);S(chirp('sigh'),7.35,.35)
    suck(7.9,10.4,92,.36)
    for i in range(5):S(whoosh(.35,2200),7.95+i*.12,.22);S(pop(.08,260+30*i),8.32+i*.12,.5)
    gulp(9.0,.8);gulp(9.7,.8);S(bell(900,.5),9.7,.2);gulp(10.3,.8);S(chirp('aah'),9.0,.35);beep(10.55,(60,64,67,72),.22);S(chirp('no'),10.75,.35)
    suck(11.2,12.5,72,.45);S(slidewh(1500,300,1.0),11.35,.2);S(chirp('eek'),11.5,.45);gulp(12.4,1.2);S(bell(523,1.8),12.42,.4);S(sweep(90,45,.8),12.4,.4)
    S(chirp('oh',500),12.95,.35);S(squeak(.6,140,180),13.0,.35);beep(13.3,(48,49),.4);S(chirp('q',560),13.65,.4)
    suck(14.0,17.05,60,.55);S(chirp('aah',780),14.1,.55);S(chirp('aah',760),15.2,.45)
    for i in range(12):S(squeak(.09,500+20*i,560+25*i),14.4+i*.16,.13)
    S(pop(.09,500),16.35,.6);S(slidewh(1300,250,.55),16.4,.35);S(chirp('eek'),16.45,.5);gulp(16.98,1.4);S(thud(.4,60),17.0,1.0)
    S(slidewh(900,300,.4),17.55,.15);S(thud(.28,110),18.0,.9);S(boing(.3,210),18.02,.3)
    S(chirp('hm'),18.6,.35);S(chirp('q'),19.3,.35);S(chirp('oh'),19.9,.4);S(chirp('hm'),21.6,.35)
    for i,n in enumerate((65,69,72,76,74,72,69,65,67,72)):S(pluck(hz(n),1.0),19.8+i*.4,.33);S(bell(hz(n+12),.8),19.8+i*.4,.06)
    # outside: spotless and silent
    w=filt(noise(5),150,600);S(w*np.minimum(1,np.minimum(np.arange(len(w)),np.arange(len(w))[::-1])/SR),24.1,.06)
    beep(24.5,(72,76,79),.25);beep(25.4,(72,),.18);beep(26.6,(67,64),.2);S(squeak(.5,420,260),27.0,.1);beep(27.9,(60,),.18)
    for i,n in enumerate((69,65,62)):S(pluck(hz(n),1.2),26.5+i*.6,.3)
    beep(28.75,(72,79,84),.25);suck(29.1,30.0,80,.5);S(slidewh(300,1900,.6),29.45,.3);S(pop(.1,700),29.99,1.1);S(bell(1760,.7),30.0,.3)
    S(slidewh(900,300,.3),30.4,.15);S(thud(.2,150),30.75,.9);beep(30.95,(76,79,84),.24);S(chirp('yay'),31.05,.45);S(chirp('hm'),31.6,.35);beep(32.2,(84,88,91),.26)
    suck(32.75,34.5,78,.6);S(chirp('eek'),32.85,.5);S(chirp('no'),33.4,.5);gulp(33.5,.8)
    for i in range(14):S(click(.03),33.0+i*.1,.35)
    fin(M,'vacuum')
def comet():
    M=Mix(35);S=M.s;pad(M,0,35,(45,52,57,64),.014)
    twk=lambda t,g=.2:[S(bell(hz(n),.6),t+i*.05,g) for i,n in enumerate((84,88,91))]
    S(slidewh(1500,500,.42),.06,.2);S(thud(.16,240),.5,1.0);S(boing(.35,300),.5,.4);S(chirp('eek'),.55,.45);S(thud(.1,300),1.05,.5);twk(1.06,.12);S(chirp('q'),1.4,.45)
    M.song(118,C1,2.0,10.2,PT,g=.5,hatg=.05)
    for a in(2.45,5.55,8.65):
        for i in range(3):S(thud(.07,300+40*i),a+.05+i*.12,.4)
    for t,n in((3.3,0),(6.15,2),(9.2,4)):S(click(.04),t,.7);S(bell(hz(84+n),.8),t,.3);S(chirp('hm'),t+.35,.35)
    for i in range(2):S(filt(noise(.22),1500,9000)*env(.22,.02,2),6.27+i*.3,.3)
    S(squeak(.35,220,150),9.2,.25);S(pop(.15,150),9.5,.3)
    for a,b in((3.7,4.3),(6.8,7.5),(9.8,10.5)):
        k=a
        while k<b:S(squeak(.05,900,1000),k,.09+.1*(k-a));k+=.09
    for a in(4.3,7.5):S(slidewh(1400,400,.42),a,.2);S(thud(.14,230),a+.45,.9);twk(a+.46,.1)
    S(chirp('oh'),4.45,.4);S(chirp('sigh'),5.0,.3);S(chirp('no'),7.65,.4)
    S(snap(.15),10.5,.5);S(chirp('aah'),10.52,.6);S(slidewh(1000,300,.45),10.52,.2);S(thud(.4,90),11.0,1.3);S(chirp('sigh'),11.3,.3)
    for i in range(6):S(squeak(.09,300+30*i,420+30*i),11.6+i*.13,.25)
    S(pop(.12,300),12.45,.8);S(chirp('hm'),12.7,.3)
    for i in range(18):S(squeak(.08,260+25*(i%5),330),13.4+i*.15,.13);S(step(380),13.4+i*.15,.3)
    S(whoosh(2.7,2200),13.4,.4);S(chirp('aah'),13.5,.5);S(chirp('eek'),14.9,.45)
    # eyes
    S(pop(.07,800),16.87,.45);S(pop(.07,900),16.95,.45);S(chirp('eek'),17.0,.4);S(voice(780,560,.35,(1200,2300,3300),.05),17.5,.4);S(voice(720,480,.45,(1100,2200,3300),.05),18.05,.35)
    for i,n in enumerate((69,72,76,81)):S(pluck(hz(n),1.2),18.8+i*.4,.35);S(bell(hz(n+12),1.2),18.8+i*.4,.12)
    S(fizz(2.4,3000,11000),18.9,.035);S(voice(700,1050,.3,(1200,2400,3400),.05),19.9,.4);S(chirp('oh'),20.3,.4);S(chirp('hm'),21.3,.35)
    S(thud(.16,180),21.65,.7);S(pop(.1,420),22.2,.4);S(voice(900,1100,.14,(1300,2400,3400)),22.4,.35)
    for i in range(8):S(thud(.07,120),22.45+i*.06,.2+.05*i)
    S(chirp('yay'),22.95,.4);S(thud(.35,100),23.6,1.3);S(boing(.4,220),23.6,.5);S(slidewh(400,2400,1.2),23.62,.28);S(whoosh(1.4,3500),23.6,.4);S(voice(700,1300,.6,(1200,2400,3400),.05),23.75,.4)
    S(chirp('yay'),24.4,.5);M.song(132,C1,24.6,30,PT,g=.7,hatg=.08);twk(25.3,.25)
    S(whoosh(2.4,4200),26.3,.75)
    for i,n in enumerate((72,76,79,84,79,84,88,91)):S(bell(hz(n),1.0),26.5+i*.2,.17)
    S(voice(850,1200,.2,(1300,2400,3400),.05),27.5,.35);S(chirp('yay'),28.3,.4)
    S(click(.04),31.2,.7);S(thud(.08,300),31.2,.5);S(chirp('hm'),31.6,.4);S(chirp('laugh'),32.1,.35)
    k=32.8
    while k<33.4:S(squeak(.05,700,800),k,.12+.1*(k-32.8));k+=.09
    S(slidewh(1200,500,.33),33.42,.2);S(thud(.18,200),33.75,1.1);S(boing(.35,260),33.75,.45);S(chirp('oh',480),34.05,.45);S(thud(.1,260),34.7,.4)
    fin(M,'comet')
def turtle():
    M=Mix(35);S=M.s;pad(M,0,35,(43,50,55,59),.012)
    x=filt(noise(1.75),200,2400);S(x*np.linspace(.7,1,len(x)),0,.35);t=T(1.7);S(filt(np.sign(np.sin(2*np.pi*np.cumsum(95+25*t)/SR)),80,900),0,.16);M.song(170,C1,0,1.6,PT,g=.7,hatg=.1)
    S(filt(squeak(.55,1500,900),600,6000),1.6,.4);S(chirp('aah',760),1.62,.6);S(thud(.2,120),2.1,.4)
    honk=lambda t,f=330,g=.3,d=.22:S(filt(np.sign(np.sin(2*np.pi*f*T(d)))+np.sign(np.sin(2*np.pi*f*1.26*T(d))),200,3000)*env(d,.01,1.5),t,g)
    honk(2.9,440,.35);S(chirp('hm'),3.3,.3)
    # the turtle plods, always on the beat
    def plod(a,b):
        k=a
        while k<b:S(thud(.2,72),k,.6);S(squeak(.12,170,150),k+.5,.05);k+=1.047
    plod(2.4,18.3);plod(28.5,35)
    for i,n in enumerate((48,52,55,52)*4):
        if 2.4+i*1.047<18:S(pluck(hz(n),.7),2.4+i*1.047,.4);S(pluck(hz(n+12),.4),2.92+i*1.047,.25)
    S(voice(105,85,1.0,(300,700,1500),.15),4.1,.7);S(chirp('q'),5.8,.4);S(chirp('sigh'),7.0,.4)
    S(whoosh(.45,2000),8.95,.35);S(chirp('eek'),9.95,.35);S(whoosh(.6,2000),10.3,.35);S(chirp('eek'),11.3,.35);S(chirp('no'),11.9,.4)
    for i in range(16):honk(12.7+i*.15,(262,330,392,440,294)[i%5],.2+.05*(i%2),.12)
    S(chirp('sigh'),14.8,.3);S(pop(.1,380),15.3,.5)
    for i in range(13):S(step(330),15.7+i*.13,.45)
    for i in range(4):S(step(260),17.5+i*.22,.5)
    S(chirp('laugh'),17.4,.35)
    # rocks
    S(slidewh(2200,350,.55),18.2,.35);S(thud(.55,60),18.75,1.6);S(fizz(.5,300,2600),18.76,.25);S(chirp('aah',780),18.8,.6)
    S(voice(120,190,.4,(320,750,1600),.1),19.2,.9);S(slidewh(220,520,.45),19.25,.2)
    R=np.random.RandomState(4)
    for i in range(46):
        t0=19.9+i/46*4.7;S(thud(.28,60+R.randint(60)),t0,.55+.35*R.rand());S(fizz(.18,400,3500),t0,.07)
        if i%3==0:S(slidewh(1900,500,.3),t0-.3,.08);S(bell(210+R.randint(60),.35),t0,.18)
    d=filt(noise(5.6),40,220);S(d*np.minimum(1,np.minimum(np.arange(len(d)),np.arange(len(d))[::-1])/SR),19.5,.9)
    S(chirp('oh'),22.3,.4);S(chirp('sigh'),24.5,.35);S(slidewh(520,220,.45),25.5,.2);S(thud(.25,80),26.0,.7)
    S(chirp('q'),26.0,.3);S(chirp('yay'),26.55,.5);S(voice(110,150,.5,(320,750,1600),.1),27.1,.8)
    for i,n in enumerate((60,64,67,72)):S(pluck(hz(n),1.0),26.4+i*.18,.36);S(bell(hz(n+12),.8),26.4+i*.18,.1)
    for i,n in enumerate((60,64,67,64,65,69,72,69,67,71,74,71)):S(pluck(hz(n),.8),28.5+i*.52,.33)
    S(chirp('hm'),29.6,.35);S(filt(noise(.25),1200,5000)*env(.25,.08,2),30.4,.1)
    honk(31.6,660,.25,.1);honk(31.75,660,.25,.1);S(squeak(1.6,520,760),31.9,.06);S(voice(1000,1250,.14,(1500,2600,3800)),32.6,.35);S(chirp('q'),32.9,.4);S(voice(105,85,.8,(300,700,1500),.15),33.7,.6)
    fin(M,'turtle')
def snowman():
    M=Mix(35);S=M.s;pad(M,0,24,(45,52,57,61),.011);pad(M,24,35,(48,55,60,64),.014)
    pat=lambda t,g=.4:S(filt(noise(.09),300,1800)*env(.09,.003,2),t,g)
    def melt(a,b):
        n=int((b-a)/.16)
        for i in range(n):S(pop(.06,900-i*28+200*(i%2)),a+i*.16,.16)
        S(slidewh(620,190,b-a),a,.13);S(fizz(b-a,300,1500),a,.06)
    def build(t):
        for i in range(3):S(pop(.12,300+i*110),t+i*.13,.5);pat(t+.02+i*.13)
        S(bell(hz(79),.5),t+.45,.2)
    M.song(124,C1,0,1.5,PT,g=.55,hatg=.08);S(chirp('yay'),.05,.6);pat(.25);pat(.5);S(bell(hz(79),.5),.02,.2)
    S(filt(noise(1.2),4000,9000)*env(1.2,.3,1),1.5,.05);melt(1.6,3.5);S(chirp('eek'),2.0,.45);S(thud(.12,160),3.55,.4);S(chirp('sigh'),3.75,.35)
    build(4.35);S(whoosh(.3,1800),5.15,.35);S(pop(.14,240),5.45,.6);S(chirp('yay'),5.6,.4);melt(7.0,8.4);S(chirp('no'),7.6,.4)
    build(8.75);S(pop(.14,240),9.65,.5);S(chirp('yay'),9.9,.35)
    x=np.concatenate([slidewh(90,250,1.4),np.zeros(0)]);S(x,10.35,.16);S(filt(noise(2.8),300,1600)*np.minimum(1,np.linspace(0,3,int(2.8*SR))),10.4,.22);melt(11.2,12.6)
    S(chirp('aah',780),11.75,.6);S(slidewh(420,1200,.35),11.76,.25);S(slidewh(1200,300,.4),12.05,.2);S(thud(.2,110),12.4,.7);S(squeak(.15,500,300),12.42,.15);S(chirp('sigh'),12.75,.35)
    build(13.2);S(thud(.35,75),14.1,.9);S(chirp('yay'),14.3,.4);S(whoosh(.3,900),14.92,.3);S(thud(.2,95),15.22,.8)
    S(filt(np.sign(np.sin(2*np.pi*60*T(1.35))),60,500),15.6,.14)
    for i in range(9):S(thud(.07,140),15.6+i*.15,.22)
    S(chirp('hm'),16.1,.35);S(thud(.2,120),17.0,.6);w=filt(noise(1.5),250,2600)*env(1.5,.02,1.6);S(w,17.05,.95);S(chirp('aah',760),17.1,.5)
    for i in range(8):S(pop(.07,500+90*(i%3)),17.7+i*.13,.18)
    S(chirp('sigh'),18.9,.4)
    for i,n in enumerate((64,60,57,52)):S(pluck(hz(n),1.0),19.0+i*.5,.35)
    S(fizz(3.4,1500,6000),20.9,.07)
    for i in range(9):S(pop(.06,420+i*60),21.1+i*.24,.13);S(bell(hz(60+(0,4,7,12,16,19,24,28,31)[i]),.8),21.2+i*.36,.1)
    S(chirp('q'),22.6,.45);S(slidewh(180,520,1.6),22.9,.09);S(chirp('oh'),24.7,.45)
    # snow falls
    for i in range(26):S(bell(hz((84,88,91,96,95,91)[i%6]),.7),25.25+i*.33,.075)
    S(filt(noise(9.7),2500,7000)*np.minimum(1,np.linspace(0,8,int(9.7*SR))),25.25,.012)
    S(chirp('yay'),25.95,.6)
    for i,n in enumerate((60,64,67,72,71,67,69,72,76,74,72,67,65,69,72,77,76,72,71,74)):S(pluck(hz(n),.9),25.9+i*.42,.33)
    for i in range(4):S(pop(.12,340+i*70),27.3+i*.3,.6);S(voice(420+i*70,560+i*70,.16,(700,1500,2800)),27.5+i*.3,.45)
    for i in range(6):S(voice(480+60*(i%4),640,.12,(700,1500,2800)),28.6+i*.23,.28)
    for i in range(8):pat(29.7+i*.16,.5);S(pop(.08,300+i*40),29.7+i*.16,.25)
    S(whoosh(.35,1800),30.75,.3);S(pop(.12,300),31.4,.6);S(chirp('oh'),31.1,.5)
    for i,n in enumerate((72,76,79,84)):S(bell(hz(n),1.2),31.5+i*.1,.24)
    S(chirp('yay'),32.0,.6)
    for i in range(4):S(voice(440+i*60,700,.3,(700,1500,2800)),32.35+i*.07,.35)
    S(chirp('laugh'),33.3,.4)
    fin(M,'snowman')
def gravity():
    M=Mix(35);S=M.s;pad(M,0,35,(43,50,57,62),.012)
    M.song(112,C1,0,1.2,PT,g=.6,hatg=.09);S(chirp('yay'),.1,.55)
    def click(t):S(pop(.08,900),t-.32,.5);S(thud(.12,150),t-.3,.5)
    def fall(t,up,g=1.):
        click(t);S(slidewh(*((300,1100) if up else (1100,280)),.55),t,.3*g);S(whoosh(.6,1500),t,.45*g)
        for i,(d,f) in enumerate(((.55,70),(.6,120),(.66,180),(.7,95),(.74,240))):S(thud(.2,f),t+d,(.95,.6,.45,.6,.35)[i]*g)
        S(squeak(.14,700,480),t+.68,.1);S(bell(1450,.35),t+.72,.1)
    for t,u in((1.25,1),(5.1,0),(8.2,1),(10.4,0),(11.25,1),(12.0,0),(12.75,0),(19.3,1),(20.2,0),(32.4,1)):fall(t,u)
    for t in(1.3,5.15,8.25,10.45,11.3,12.05,19.35):S(chirp('aah',700+int(t*13)%160),t,.45)
    S(chirp('q'),2.4,.45);S(chirp('hm'),3.2,.35);S(chirp('sigh'),6.3,.35);S(chirp('q'),9.0,.45);S(chirp('no'),13.6,.45)
    # sneaky theme between flips
    for a,b in((2.0,4.9),(5.9,7.9),(9.0,10.2)):
        k=a;i=0
        while k<b:S(pluck(hz((48,55,51,55,48,54,51,43)[i%8]),.4),k,.4);k+=.27;i+=1
    # wheel
    def wheel(a,b,r=.105,g=.16):
        k=a;i=0
        while k<b:S(squeak(.05,900+120*(i%2),1000+120*(i%2)),k,g*.5);S(thud(.04,260),k,g*1.6);k+=r;i+=1
    wheel(13.4,14.9,g=.09);S(slidewh(260,520,.6),14.95,.16);S(chirp('oh'),15.3,.45);wheel(14.9,16.95,g=.24);S(squeak(.35,1100,500),16.95,.22)
    S(voice(900,1150,.13,(1500,2700,3900)),17.05,.45)
    for i,n in enumerate((67,71,74,79)):S(bell(hz(n),1.0),17.2+i*.09,.2)
    S(voice(1000,1250,.12,(1500,2700,3900)),18.0,.35);S(chirp('hm'),18.4,.35);wheel(19.0,20.9,.075,.24)
    S(chirp('no'),20.85,.5);S(whoosh(.35,1300),21.0,.35);S(pop(.12,420),21.42,.5);S(chirp('hm'),21.6,.3)
    S(slidewh(520,90,.7),21.75,.25)
    for i,n in enumerate((60,67,72,76,79,84,79,76,72,79,83,88)):S(bell(hz(n),1.6),22.1+i*.33,.12)
    S(chirp('q'),22.3,.4);S(chirp('sigh'),24.0,.4);S(whoosh(.5,1500),25.3,.4);S(voice(900,1200,.2,(1500,2700,3900)),25.35,.4);S(pop(.12,380),25.95,.55);fall(26.3,0,1.05);S(chirp('eek'),26.35,.5)
    S(chirp('hm'),27.6,.35);S(whoosh(.3,1500),27.95,.25);S(voice(1000,1300,.14,(1500,2700,3900)),28.35,.45)
    for i in range(20):S(filt(noise(.05),900,4200)*env(.05,.003,1.5),28.6+i*.165,.16)
    for i in range(11):S(filt(noise(.08),500,2600)*env(.08,.004,1.5),30.0+i*.2,.3)
    for i,n in enumerate((60,64,67,72,71,67,64,65,69,72,76,72,71,74)):S(pluck(hz(n),.8),27.9+i*.29,.33)
    S(chirp('yay'),29.0,.45);wheel(31.9,34.8,.08,.22);S(chirp('oh'),32.5,.5);S(whoosh(.5,1200),33.0,.35);S(thud(.3,75),33.6,.9);S(chirp('sigh'),33.95,.5)
    fin(M,'gravity')
def cloud():
    M=Mix(35);S=M.s;pad(M,0,11.6,(48,55,60,64),.012);pad(M,11.6,27.9,(45,52,57,60),.011);pad(M,27.9,35,(48,55,60,64),.014)
    R=np.random.RandomState(6)
    def rain(a,b,g=.05,dens=16):
        n=int((b-a)*SR);x=filt(noise(b-a+.01)[:n],1800,8500);e=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/(.12*SR));S(x*e,a,g)
        for i in range(int((b-a)*dens)):S(pop(.04,700+R.randint(900)),a+R.rand()*(b-a-.05),g*1.5)
    def cl(t,f=620,g=.4,d=.2):S(voice(f,f*1.25,d,(600,1500,2700)),t,g)
    rain(0,5.75);rain(6.2,8.3);S(chirp('q'),.55,.55);S(pop(.12,300),.02,.5);S(chirp('hm'),1.7,.35);cl(1.3)
    for a,b in((2.0,2.55),(2.95,3.75),(4.3,4.9),(7.6,8.35)):
        k=a
        while k<b:S(step(330),k,.45);k+=.125
        S(slidewh(420,640,.3),a+.32,.14)
    cl(2.75,560);S(chirp('eek'),4.35,.4)
    k=0
    for i,n in enumerate((60,64,67,64,60,65,69,65,59,62,67,62,60,64,67,72,60,64,67,64,60,65,69,72,71,67,62,59)):S(pluck(hz(n),.6),.2+i*.31,.32)
    S(whoosh(.25,1700),5.05,.4);S(pop(.16,230),5.3,.7);S(chirp('yay'),5.35,.45);S(slidewh(700,300,.45),5.8,.2);S(chirp('aah',760),6.25,.45);cl(6.5,640);S(chirp('sigh'),7.0,.35)
    S(whoosh(.4,1500),8.35,.4);S(thud(.18,140),8.95,.6);cl(9.0,480,.4,.4)
    n=int(2.4*SR);x=filt(noise(2.41)[:n],50,900);S(x*np.minimum(1,np.arange(n)/(.3*SR))*np.linspace(1,.25,n),9.3,1.0);S(chirp('laugh'),9.5,.4);S(slidewh(300,900,.5),9.85,.2);cl(10.5,650)
    S(pop(.12,260),11.6,.4)
    for i in range(5):S(step(300),11.65+i*.13,.4)
    S(thud(.25,85),12.4,.8);S(chirp('sigh'),12.55,.5);S(slidewh(260,420,.6),12.95,.12);cl(13.45,640);rain(13.6,16.9);S(chirp('eek'),14.0,.45);S(thud(.18,120),14.65,.5);S(chirp('no'),16.3,.55);S(chirp('no'),16.95,.4)
    S(voice(560,330,.7,(500,1200,2400)),17.4,.4);S(slidewh(420,200,1.2),17.7,.1)
    for i,n in enumerate((69,67,64,60,57)):S(pluck(hz(n),1.2),17.8+i*.5,.34)
    S(chirp('sigh'),19.6,.45);S(pop(.12,520),20.3,.6);S(fizz(.8,900,4000),20.3,.1)
    n=int(3.6*SR);x=filt(noise(3.61)[:n],150,1500);S(x*np.minimum(1,np.arange(n)/(.9*SR))*np.minimum(1,np.arange(n)[::-1]/(.9*SR)),20.8,.5)
    for i in range(30):S(filt(noise(.03),1500,6000)*env(.03,.002,1.5),20.9+R.rand()*3.2,.3)
    for i in range(9):S(np.sin(2*np.pi*(880 if i%2 else 1100)*T(.13))*env(.13,.005,.6),21.05+i*.18,.1)
    S(chirp('aah',800),21.1,.7);S(chirp('eek'),22.0,.5)
    for i in range(16):S(step(330),21.5+i*.135,.4)
    S(slidewh(300,900,.4),22.45,.25);cl(22.6,700,.6,.35);S(whoosh(.6,1700),22.85,.6);rain(23.35,25.0,.11,26);S(fizz(1.4,1800,7000),23.9,.28);S(pop(.12,300),25.0,.4)
    S(chirp('oh'),25.15,.45);S(chirp('yay'),25.95,.6);cl(26.2,700,.45,.3)
    for i,n in enumerate((60,64,67,72,76,79)):S(pluck(hz(n),1.0),25.7+i*.2,.36);S(bell(hz(n+12),.8),25.7+i*.2,.1)
    M.song(116,C1,27.9,31.4,PT,g=.55,hatg=.08);rain(27.9,34.95,.05);S(squeak(.14,900,1300),28.6,.3);S(chirp('laugh'),29.3,.45);S(squeak(.14,900,1300),30.3,.3)
    for i in range(6):S(slidewh(420,760,.3),31.4+i*.42,.13);S(pop(.12,380+i*60),31.75+i*.42,.4);cl(31.95+i*.42,560+i*70,.32,.16)
    rain(32,34.95,.08,30);S(chirp('q'),32.2,.5);S(filt(noise(2.9),60,500)*np.linspace(.2,1,int(2.9*SR)),32.0,.5)
    for i in range(6):S(voice(560+i*70,(560+i*70)*1.3,.3,(600,1500,2700)),33.9+i*.03,.18)
    S(chirp('sigh'),33.4,.45)
    fin(M,'cloud')
def mailplanet():
    M=Mix(34);S=M.s;pad(M,0,34,(43,50,55,59),.012)
    S(slidewh(1500,300,.36),0,.35);S(thud(.35,70),.34,1.4);S(filt(noise(.25),200,1600)*env(.25,.004,1.5),.36,.4);S(chirp('eek'),.4,.5);S(chirp('yay'),.85,.55)
    for i in range(6):S(filt(noise(.1),900,4500)*env(.1,.01,1.2),1.5+i*.14,.25)
    S(pop(.16,260),2.4,.8);S(whoosh(.35,1700),2.42,.4)
    for i,n in enumerate((67,71,74,79,83)):S(bell(hz(n),.9),2.45+i*.07,.2)
    S(slidewh(500,900,.4),2.75,.15);S(chirp('hm'),3.5,.4);S(pluck(hz(55),.6),3.45,.4);S(pluck(hz(54),.6),3.75,.4);S(pluck(hz(53),1.0),4.05,.4);S(chirp('sigh'),4.3,.35)
    S(whoosh(.35,1500),5.12,.45);S(squeak(.2,500,800),5.3,.14);S(chirp('q'),5.7,.5);S(whoosh(.3,1500),7.1,.3);S(thud(.1,300),7.4,.5)
    S(pop(.12,420),7.6,.5);S(pop(.07,1300),8.12,.45);S(pop(.12,640),8.44,.6)
    def grow(t,f,g=.5):S(slidewh(f,f*2.4,.3),t,g*.5);S(pop(.2,f),t+.02,g*1.2);[S(bell(hz(n),.9),t+.1+i*.06,.18) for i,n in enumerate((72,76,79,84))]
    grow(8.46,240,.7);S(chirp('yay'),8.75,.6);S(pop(.07,1300),10.5,.45);grow(10.85,200,.8);S(chirp('laugh'),11.2,.45)
    for i in range(16):S(pop(.05,700+i*45),10.95+i*.055,.2)
    tune=(55,59,62,67,64,62,59,62,57,60,64,69,67,64,60,57)
    for i,n in enumerate(tune*2):
        if 5.8+i*.3<15.2:S(pluck(hz(n),.6),5.8+i*.3,.3)
    S(chirp('hm'),12.0,.4);S(whoosh(.3,1300),12.85,.3)
    n=int(1.75*SR);x=filt(noise(1.76)[:n],900,6000);S(x*np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/(.1*SR)),13.35,.22)
    for i in range(16):S(pop(.06,500+i*30),13.45+i*.1,.22)
    S(slidewh(180,360,1.8),13.5,.14);S(chirp('oh'),15.2,.45)
    n=int(5.2*SR);x=filt(noise(5.21)[:n],35,260);e=np.minimum(1,np.arange(n)/(.8*SR))*np.minimum(1,np.arange(n)[::-1]/(.7*SR));S(x*e,15.5,1.3);S(slidewh(140,640,4.6),15.8,.13)
    for i in range(15):S(squeak(.16,200+i*24,260+i*26),15.8+i*.31,.1)
    S(chirp('aah',760),15.75,.7);S(thud(.25,95),16.35,.8);S(slidewh(900,300,.4),15.6,.2);S(bell(330,.4),16.75,.2);S(chirp('eek'),17.6,.5);S(chirp('aah',820),19.3,.45)
    S(thud(.4,55),20.7,1.1);S(chirp('sigh'),20.95,.4)
    for i,n in enumerate((55,62,67,71,74,71,67,74,79,76,74,71,67,64,67,71,72,71,69,67,74,71,67,62,60,64,67,72)):S(pluck(hz(n),.9),21.3+i*.29,.33)
    S(chirp('oh'),21.6,.5);S(chirp('yay'),22.7,.45);S(slidewh(300,520,1.6),23.0,.07)
    for i,n in enumerate((79,83,86)):S(bell(hz(n),1.4),24.1+i*.2,.15)
    S(chirp('q'),24.6,.5)
    for i in range(3):S(pop(.12,340+i*70),26.6+i*.22,.6);S(voice((420,640,520)[i],(560,820,700)[i],.18,(700,1500,2800)),26.8+i*.22,.5)
    S(chirp('eek'),26.65,.35)
    for i in range(8):S(voice(480+70*(i%4),660+70*(i%4),.11,(700,1500,2800)),27.6+i*.21,.27)
    S(chirp('laugh'),28.3,.4);S(slidewh(1700,400,.35),29.18,.3);S(thud(.3,85),29.53,1.3);S(chirp('oh'),29.75,.5);S(chirp('no'),30.45,.55)
    S(pop(.14,300),31.0,.7);S(pop(.1,520),31.32,.5);S(voice(640,900,.25,(700,1500,2800)),31.4,.45);S(chirp('no'),31.9,.5)
    for i in range(12):S(pop(.05,800+i*40),31.9+i*.1,.25)
    S(slidewh(160,900,1.5),32.45,.22);n=int(1.55*SR);S(filt(noise(1.56)[:n],40,300)*np.linspace(.1,1,n),32.44,1.1);S(chirp('aah',800),32.65,.7)
    fin(M,'mailplanet')
def sunslept():
    M=Mix(34);S=M.s;pad(M,0,22.5,(41,48,53,56),.012);pad(M,22.5,29.4,(48,55,60,64),.014);pad(M,29.4,34,(41,48,53,57),.012)
    R=np.random.RandomState(9)
    for i in range(34):S(np.sin(2*np.pi*(4200+R.randint(300))*T(.05))*env(.05,.01,1),.4+R.rand()*21,.02)
    def alarm(a,b,g=.2):
        k=a
        while k<b:
            for j in range(3):S(bell(1560+220*(j%2),.12),k+j*.055,g);S(bell(2080,.08),k+j*.055+.02,g*.5)
            k+=.26
    alarm(.02,1.6);S(chirp('yay'),.15,.5);S(thud(.1,300),2.3,.5);S(chirp('q'),2.4,.5);S(chirp('hm'),3.2,.35)
    def snore(t,g=.4):
        x=filt(noise(.75),90,520)*env(.75,.25,.9);x=x*(1+.8*np.sin(2*np.pi*27*np.arange(len(x))/SR));S(x,t,g*1.5);S(slidewh(620,900,.45),t+.95,g*.18)
    for t in(3.4,5.4,7.4,10.4,14.6,19.3,31.7,33.0):snore(t,.42 if t<30 else .3)
    S(chirp('oh'),4.45,.45);S(chirp('sigh'),5.6,.35)
    for i,n in enumerate((53,56,60,56,53,58,61,58)):S(pluck(hz(n),.7),4.5+i*.27,.28)
    alarm(6.75,8.45,.24);S(whoosh(.4,1100),8.15,.45);S(thud(.4,58),8.6,1.6);S(squeak(.2,800,250),8.63,.3);S(pop(.2,220),9.6,.6);S(slidewh(200,700,.25),9.55,.2);S(chirp('sigh'),9.95,.45)
    S(pop(.14,300),10.78,.6);S(chirp('hm'),11.0,.35);t=T(1.4);h=np.sign(np.sin(2*np.pi*233*t+.6*np.sin(2*np.pi*6*t)))+np.sign(np.sin(2*np.pi*292*t));S(filt(h,180,2600)*np.minimum(1,np.minimum(t,1.4-t)/.05),11.55,.3)
    S(whoosh(.35,900),12.6,.45);S(thud(.2,110),12.95,.7);S(chirp('oh'),13.15,.45);S(chirp('sigh'),14.2,.4)
    S(pop(.12,520),14.87,.5)
    for i in range(13):S(filt(noise(.09),2500,8000)*env(.09,.02,1.2),15.2+i*.14,.13);S(pluck(hz((72,75,72,77)[i%4]),.25),15.2+i*.14,.18)
    S(chirp('laugh'),15.4,.4)
    for i in range(3):S(voice(150+i*30,190+i*45,.24,(400,900,2000),.25),16.75+i*.3,.45+.1*i)
    S(chirp('eek'),17.1,.4);S(filt(noise(.7),200,5000)*env(.7,.004,1.6),17.68,1.0);S(thud(.7,45),17.68,1.6);S(voice(260,120,.45,(500,1100,2300),.2),17.68,.8);S(chirp('aah',820),17.75,.6);S(slidewh(400,1200,.55),17.8,.2);S(slidewh(1200,250,.6),18.35,.2);S(thud(.3,85),18.95,1.1);S(chirp('sigh'),19.2,.4)
    S(pop(.12,420),19.72,.5);S(fizz(1.9,2500,8000),19.8,.13)
    for i,n in enumerate((60,64,67,71,72)):S(bell(hz(n),.9),20.2+i*.32,.13)
    S(chirp('q'),20.2,.35);S(voice(120,190,.5,(400,900,2000),.15),21.25,.55);S(pop(.1,700),22.0,.4);S(pop(.1,820),22.1,.4);S(chirp('oh'),22.25,.45)
    for i,n in enumerate((48,55,60,64,67,72,76,79,84)):S(pluck(hz(n),1.2),22.6+i*.16,.36);S(bell(hz(n+12),1.2),22.6+i*.16,.13)
    S(slidewh(180,520,1.5),22.6,.14);S(chirp('yay'),23.3,.6);M.song(120,C1,24.1,26.2,PT,g=.6,hatg=.09)
    for i in range(3):S(whoosh(.25,1700),23.7+i*.22,.22);S(pop(.12,300+i*50),24.14+i*.22,.5)
    S(voice(170,230,.5,(400,900,2000),.12),24.95,.5);S(pop(.1,300),26.15,.3);S(voice(150,120,.45,(400,900,2000),.15),26.35,.5);S(thud(.2,140),26.98,1.0);S(bell(900,.5),27.02,.3);S(pop(.1,200),27.05,.6)
    for i,n in enumerate((55,54,53,52)):S(pluck(hz(n),.9),27.4+i*.24,.42)
    S(voice(120,85,.8,(350,800,1800),.2),28.0,.7);S(chirp('eek'),27.45,.4);S(slidewh(520,160,1.3),29.4,.15);S(chirp('sigh'),30.0,.5)
    S(whoosh(.45,900),30.95,.3);S(pop(.12,380),31.6,.5);S(chirp('hm'),31.65,.3)
    for i in range(3):S(thud(.1,170),31.95+i*.33,.45)
    for i,n in enumerate((72,67,64,60,67,64,60)):S(bell(hz(n),1.2),31.4+i*.36,.14)
    S(chirp('sigh'),32.7,.35)
    fin(M,'sunslept')
def moonroll():
    M=Mix(34);S=M.s;pad(M,0,34,(43,50,55,59),.011)
    for i in range(7):S(squeak(.14,900+80*(i%2),1250-60*(i%2)),.05+i*.22,.28)
    S(chirp('hm'),.3,.4);S(filt(noise(.5),60,260),1.6,.6);S(squeak(.3,300,180),1.65,.3);S(chirp('oh'),1.8,.5);S(chirp('aah',780),2.3,.55)
    def roll(a,b,g=.8,f0=60,f1=300):
        n=int((b-a)*SR);x=filt(noise(b-a+.01)[:n],f0,f1);u=np.arange(n)/SR;w=1+.5*np.sin(2*np.pi*5.5*u);S(x*w*np.minimum(1,np.minimum(u,(n/SR)-u)/.15),a,g)
    roll(2.0,8.45,.9);roll(10.2,14.2,1.0);roll(14.3,19.3,.8);roll(21.9,29.2,.9)
    def chase(a,b,tr=0):
        L=(43,55,46,55,48,55,46,50);U=(67,70,74,70,72,67,65,62,67,74,79,77,74,72,70,74);k=a;i=0
        while k<b-.05:
            S(pluck(hz(L[i%8]+tr),.35),k,.45);S(filt(noise(.03),3000,9000)*env(.03,.001,1.5),k+.09,.08)
            if i%2==0:S(thud(.12,70),k,.5)
            else:S(filt(noise(.08),900,5000)*env(.08,.002,1.5),k,.14)
            S(pluck(hz(U[i%16]+tr),.4),k,.26);k+=.18;i+=1
    chase(2.5,8.4);chase(10.25,14.1,2);chase(15.3,18.3,0);chase(22.3,29.1,3)
    def steps(a,b):
        k=a
        while k<b:S(step(330),k,.3);k+=.15
    steps(2.5,9.3);steps(10.7,14.3);steps(15.6,19.6);steps(22.3,25.2)
    S(whoosh(.35,2200),5.95,.55);S(pop(.16,340),6.05,.8);S(squeak(.2,500,900),6.1,.2);S(chirp('q'),6.3,.4)
    S(slidewh(320,1150,.8),8.45,.25);S(slidewh(1150,300,.85),9.3,.25);S(chirp('aah',800),8.7,.5);S(slidewh(500,1300,.5),9.35,.12);S(thud(.55,48),10.15,1.7);S(filt(noise(.3),200,1800)*env(.3,.003,1.5),10.15,.4);S(thud(.2,130),10.65,.7)
    for i in range(6):S(voice(900+60*(i%3),1150,.1,(1500,2600,3800)),12.4+i*.22,.28)
    S(voice(1000,1500,.35,(1500,2600,3800)),13.7,.4)
    S(thud(.4,60),14.2,1.4)
    for i in range(16):S(filt(noise(.06),700,3500)*env(.06,.001,1.8),14.2+i*.032+(i%3)*.012,.75);S(bell(420+(i*97)%500,.12),14.2+i*.035,.22)
    for i,n in enumerate((67,71,74,79,83,86)):S(bell(hz(n),1.0),14.42+i*.08,.22);S(pluck(hz(n),.8),14.42+i*.08,.3)
    S(chirp('yay'),14.5,.6);S(filt(noise(1.2),700,4000)*env(1.2,.15,1.2),14.5,.13)
    S(slidewh(380,150,2.2),17.0,.1);S(chirp('eek'),17.1,.4);S(squeak(.5,260,200),19.2,.25);S(chirp('sigh'),19.7,.6);S(chirp('sigh'),20.6,.35)
    for i in range(3):S(squeak(.35,220+i*40,300+i*50),20.9+i*.36,.25)
    S(chirp('q'),21.5,.4);S(chirp('aah',820),22.2,.65);S(chirp('eek'),23.6,.45);S(slidewh(400,900,.35),25.2,.25);S(thud(.2,120),25.85,.9);S(squeak(.2,400,700),25.86,.2);S(chirp('hm'),26.1,.35);S(chirp('yay'),27.5,.5)
    S(slidewh(260,1500,1.5),29.2,.24);S(whoosh(1.2,1500),29.2,.4);S(chirp('aah',860),29.4,.45);S(pop(.2,300),30.72,.9)
    for i,n in enumerate((72,76,79,84,88,91)):S(bell(hz(n),1.8),30.75+i*.07,.22)
    for i,n in enumerate((60,64,67,72,71,67,64,67,72)):S(pluck(hz(n),1.0),31.0+i*.33,.34)
    S(chirp('sigh'),31.2,.4);S(chirp('laugh'),32.4,.45)
    fin(M,'moonroll')
if __name__=='__main__':
    for n in _a:globals()[n]()
