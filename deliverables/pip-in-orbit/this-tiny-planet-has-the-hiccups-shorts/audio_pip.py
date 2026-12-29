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
if __name__=='__main__':
    for n in _a:globals()[n]()
