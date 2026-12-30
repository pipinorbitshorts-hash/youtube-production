# python3 mix2d.py <scene...> : music + effects + narration, mixed under the rendered picture
import json,sys,re,numpy as np,soundfile as sf
from synth import *
from scipy.signal import resample_poly
def start(n):
    global M,TL,Ln,D
    TL=json.load(open(f'out/{n}.tl.json'));Ln=TL['lines'];D=TL['dur'];M=Mix(D)
    a,_=sf.read(f'out/{n}.vo.wav');M.put(M.vo,resample_poly(a,2,1),0,.68)
nm=lambda s:re.sub('[^a-z0-9]','',s.lower())
def at(i,w,n=0):return [x[1] for x in Ln[i]['words'] if nm(x[0])==nm(w)][n]
t0=lambda i:Ln[i]['t0'];t1=lambda i:Ln[i]['t1']
def S(x,t,g=.5,p=0):M.s(x,max(0,t),g,p)
def stampfx(t,g=.8):S(thud(.3,130),t+.1,g);S(snap(.2),t+.1,g*.3)
def tick(t,g=.3):S(click(),t,g);S(pop(.04,900),t,g*.4)
def drone(a,b,m=38,g=.12):
    d=b-a;t=T(d);x=sum(np.sin(2*np.pi*hz(m+k)*t+s) for k,s in((0,0),(.07,1),(7,2),(12,3)))*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.6);M.put(M.mus,x,a,g)
def rewind(t,d=.5):S(sweep(1800,200,d)*env(d,.02,1.5),t,.25);S(whoosh(d),t,.6)
P1=[(57,MIN),(53,MAJ),(48,MAJ),(55,MAJ)];P2=[(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)];P3=[(50,MIN),(46,MAJ),(53,MAJ),(48,MAJ)]
pa=[[0,None,1,2,None,1,3,None],[2,None,1,0,None,2,1,None]];pb=[[0,2,None,1,3,None,2,1],[1,None,2,3,None,2,0,None]];pc=[[0,None,None,2,None,None,1,None]]
def brief():
    M.song(112,P1,0,D,pa,g=.7,hatg=.07);S(whoosh(.7),0,.7);S(thud(),.72,1);S(bell(880,.6),.75,.25);stampfx(at('b1','fixed')-.1)
    S(whoosh(.4),t0('b2')-.1,.5);S(sweep(420,60,.9)*env(.9,.02,2),at('b2','shut')-.05,.5)
    for i in range(2):S(np.sin(2*np.pi*660*T(.16))*env(.16,.01,2),at('b2','shut')+.35+i*.3,.16)
    S(bell(1046,.7),at('b3','safe'),.22);S(whoosh(.35),t0('b4')-.1,.5)
    for i in range(4):S(squeak(.1,300,420),at('b4','stuck')+i*.11,.2)
    stampfx(at('b4','blocked')-.1);S(whoosh(.35),t0('b5')-.1,.5);S(squeak(.2,500,1100),at('b5','freed'),.25);S(whoosh(.9),at('b5','pulled')-.1,.7);S(whoosh(.5),at('b5','installed')-.4,.5);S(thud(),at('b5','installed')+.25,.9);S(bell(880,.6),at('b5','installed')+.3,.25)
    for i in range(4):S(pop(.1,360+i*60),at('b6','connected')+.2+i*.28,.4,-.5+.33*i)
    S(whoosh(.6),at('b6','started')-.2,.5);S(bell(880,.8),at('b6','started'),.25)
    S(whoosh(.35),t0('b7')-.1,.5)
    for i,x in enumerate((t0('b7'),t0('b7')+.25,at('b7','back')-.1,at('b7','question')-.2)):S(pop(.09,480 if i<3 else 340),x,.35)
def xqc():
    M.song(96,P1,0,t0('x3'),pc,g=.8,hatg=.06);M.song(128,P1,t0('x4'),t0('x6')-.05,pa,g=.75,hatg=.06);M.song(110,P2,t0('x6')+.5,D,pb,g=.8,hatg=.07)
    mv=lambda t,g=.6:(S(thud(.12,260),t+.2,g),S(click(),t+.2,g*.8))
    for i in range(5):S(pop(.08,420+i*70),.17+i*.09,.35)
    S(thud(.4,90),at('x1','Four'),.7);S(whoosh(.5),at('x2','racing')-.05,.45)
    for i in range(3):S(bell(660,.4),t1('x3')+.05+i,.3)
    S(bell(990,.6),t1('x3')+3.02,.25)
    y=at('x4','run',1)+.45
    for i in range(6):mv(y+i*.5)
    S(sweep(600,90,.9)*env(.9,.01,2),y+2.75,.4);S(whoosh(.4),at('x5','covers'),.6);stampfx(at('x5','Race'));rewind(t0('x6'))
    k=at('x6','stepped');mv(k,1);S(bell(1046,.8),k+.25,.35)
    for i in range(8):mv(t0('x7')+i*.56)
    for i in range(4):mv(t0('x8')+i*.6)
    for i,f in enumerate((784,988,1175)):S(bell(f,.9),t0('x8')+2.05+i*.08,.3)
    q=at('x9','checkmate')-.15;stampfx(q+.15,1);[S(bell(f,1.1),q+.3+i*.07,.28) for i,f in enumerate((784,988,1175,1568))]
def destiny():
    M.song(100,P2,0,D,pc,g=.75,hatg=.06);S(pop(.12,300),.1,.5,-.4);S(pop(.12,420),.3,.5,.4);stampfx(at('d1','one')-.1);S(whoosh(.35),t0('d2')-.05,.5)
    S(whoosh(.35),t0('d3')-.05,.5,-.5);S(pop(),at('d3','goal'),.4,-.4)
    for i in range(8):S(pluck(hz(60+[0,2,4,7,9,12,14,16][i]),.4),t0('d4')+i*.275,.4,-.4)
    S(whoosh(.35),t0('d5')-.05,.5,.5);S(pop(),at('d5','preserve')-.1,.4,.4)
    for i in range(10):S(thud(.12,240+i*12),t0('d6')+i*.18,.45,.4)
    for i in range(3):S(squeak(.15,400,700),t0('d6')+1.75+i*.45,.12,.4)
    [S(bell(f,.9),at('d7','share')-.1+i*.07,.25) for i,f in enumerate((784,988,1175))];S(pop(),at('d8','one')-.1,.4);stampfx(at('d8','help')-.1,.6);stampfx(at('d8','overreach')-.1,.7);S(pop(.12,350),at('d9','Ladder')-.1,.5,-.4);S(pop(.12,480),at('d9','fence')-.1,.5,.4)
def context():
    r=at('c1','rewind');drone(0,r,36,.16);S(snap(.3),.1,.6);S(pop(.12,250),.15,.5);S(thud(.4,80),.1,.7);rewind(r,.8);M.song(98,P3,t0('c2')-.1,t0('c6'),pc,g=.85,hatg=.06)
    q=at('c3','same')
    k=q-.3
    while k<t0('c4'):S(pop(.05,620),k,.16);k+=.36
    for i in range(3):S(pop(.1,480),q+.1+i*1.08,.4)
    S(pop(.12,300),at('c4','spam')-.1,.45);S(pop(),at('c5','whether'),.35,-.3);S(pop(),at('c5','how'),.35,.3)
    o,n=at('c7','Without'),at('c7','With');S(click(),o,1);S(sweep(400,90,.5)*env(.5,.02,2),o,.4);drone(o,n,36,.18);stampfx(at('c7','yelling')-.1,.6);S(click(),n,1);[S(bell(f,.7),n+i*.06,.22) for i,f in enumerate((784,1175))];stampfx(at('c7','refusing')-.1,.6);M.song(98,P2,n,D,pc,g=.85,hatg=.06)
def ludwig():
    z=t1('s5')+3.45;s=at('s6','landed');d=at('s4','clock')
    S(np.sin(2*np.pi*880*T(.12))*env(.12,.004,2),.0,.25)
    for i in range(3):S(np.sin(2*np.pi*880*T(.1))*env(.1,.004,2),.02+i*.25,.25)
    stampfx(.75,1);drone(.8,t0('s2'),33,.2);M.song(116,P1,t0('s2'),d,pa,g=.75,hatg=.07)
    for i in range(3):S(pop(.09,500+i*90),at('s2','sub')-.1+i*.4,.4)
    S(sweep(600,60,1)*env(1,.02,1.5),d,.5);drone(d,s,33,.22)
    span=z-d-1
    for i in range(18):
        x=d+1+span*i/18;S(np.sin(2*np.pi*(700+i*14)*T(.08))*env(.08,.003,3),x,.12+.012*i)
    k=d+1;b=.8
    while k<s-.1:S(kick(),k,.7);S(kick(),k+.16,.45);k+=b;b=max(.42,b*.95)
    stampfx(at('s4','room')-.1,.5);x=sweep(120,520,2.2);S(x*np.linspace(0,1,len(x))**2,z-2.2,.22)
    S(snap(.4),s,.9);S(thud(.6,120),s,1);[S(bell(f,1.2),s+i*.06,.35) for i,f in enumerate((784,988,1175,1568,1976))];S(whoosh(.8),s,.7);M.song(132,P2,s,t0('s8'),pb,g=1,hatg=.09)
    for i in range(20):tick(at('s7',"Ninja's")+i*.1,.12)
    S(bell(1568,1),at('s7','Three'),.2);S(sweep(500,60,.9)*env(.9,.02,2),t0('s8'),.4);drone(t0('s8'),t0('s9'),33,.2);stampfx(at('s8','ends')-.1,.9);M.song(132,P2,t0('s9'),D,pb,g=1);stampfx(at('s9','Saved'),.7)
def opening():
    at7=at('w7','attacks');drone(0,at7-.9,38,.17);w=filt(noise(D),200,700);tt=T(D);w=w*(.5+.4*np.sin(2*np.pi*.13*tt))*np.where((tt>at7-1)&(tt<at7),.05,1);M.put(M.mus,w[:int(D*SR)],0,.22)
    S(pop(.15,180),at('w1','already')-.1,.7);S(bell(311,2),.1,.4)
    k=1.2
    while k<at7-1.2:S(filt(noise(.12),150,900)*env(.12,.01,5),k,.18+.25*k/at7);k+=.98
    for t,f in((t0('w2'),220),(t0('w3'),247),(t0('w5'),208)):S(bell(f,1.8),t,.35)
    S(pop(.12,260),at('w3',"They're"),.4);S(pop(.12,230),at('w4','There'),.4);stampfx(at('w5','threat'),.5)
    for i,x in enumerate(('man','joke','relax')):S(thud(.15,220-30*i),at('w6',x)-.1,.6)
    sc=sum(np.sign(sweep(f,f*1.03,1.5)) for f in(622,659,932,988))/4;S(filt(sc,400,6000)*env(1.5,.004,2.2),at7,.55);S(thud(.8,90),at7,1.3);S(snap(.3),at7,.7);drone(at7,t0('w8'),32,.25);M.song(84,P1,t0('w8'),D,pc,g=.8,drums=False)
def court():
    v=t1('j3')+.1;r=t0('j4');g=at('j9','guilty')-.1;M.song(120,P3,0,v,pa,g=.8,hatg=.07);S(thud(.25,300),0,.9);S(snap(.15),0,.4)
    for a in(.1,3.5):S(fizz(2.2,700,9000,.3),a,.3)
    for i in range(9):tick(v+i*.24,.4)
    S(pop(.1,300),v,.4,-.4);S(pop(.1,420),v+.1,.4,.4);rewind(r-.05);S(snap(),r+1.1,.7);M.song(92,P1,r+.3,t0('j7'),pc,g=.8,hatg=.05);S(whoosh(.35),t0('j5')+.4,.5)
    for i in range(3):S(np.sin(2*np.pi*880*T(.1))*env(.1,.004,2),t0('j5')+.1+i*.5,.14)
    S(pop(.14,300),at('j6','soda'),.6);rewind(t0('j7')-.05,.35);a=t0('j7')+(16.1-14.2)/4.4*(t0('j8')-t0('j7'))
    for i in range(12):S(filt(noise(.07),900,5000)*env(.07,.01,4),t0('j7')+.2+i*.14,.3)
    S(snap(.3),a,.8);S(fizz(t0('j8')-a+.6,700,9000,.3),a,.4);M.song(140,P2,a,g,pb,g=1);stampfx(at('j8','rocket')-.1,.9)
    S(thud(.25,300),g,1.2);S(snap(.2),g,.6);S(thud(.2,320),g+.28,.7);[S(bell(f,1.1),g+.3+i*.07,.3) for i,f in enumerate((784,988,1175,1568))];M.song(120,P2,g+.3,D,pb,g=.85)
def nx(*ids):
    for i in ids:S(whoosh(.35),t0(i)-.08,.45)
def ding(t,g=.25,f=(784,988,1175)):[S(bell(x,.9),max(0,t)+i*.07,g) for i,x in enumerate(f)]
def artemis():
    M.song(92,P1,0,t0('a5')-.05,pc,g=.8,hatg=.05);drone(0,D,33,.1);S(thud(.6,70),0,1);x=filt(noise(t0('a4')),60,240);M.put(M.mus,x,0,.5)
    for i in range(10):tick(.1+i*.2,.2)
    S(pop(),at('a3','You')-.1,.4);nx('a2','a4');S(pop(.12,300),at('a4','upper')-.1,.45);S(pop(.12,260),at('a4','capsule')-.2,.45);stampfx(at('a4','launch')-.4,.6)
    S(fizz(t0('a6')-t0('a5'),900,8000,.3),t0('a5'),.45);stampfx(at('a5','leaked')-.1);stampfx(at('a5','again')-.1);M.song(110,P3,t0('a5'),D,pa,g=.75,hatg=.07)
    S(click(),at('a6','redesigned')+.4,1);S(thud(.2,200),at('a6','redesigned')+.4,.6);S(sweep(120,420,2.2)*env(2.2,.3,1),at('a6','fill')-.1,.16);S(bell(440,1),t0('a7')+.2,.25);nx('a8')
    k=t0('a8')
    while k<D-.6:tick(k,.25);k+=.5
def hubble():
    drone(0,D,38,.13);M.song(88,P3,0,D,pc,g=.85,hatg=.04);S(whoosh(1.2),0,.5);S(sweep(700,120,1.4)*env(1.4,.1,1),.1,.16);stampfx(at('h1','wrong')-.1);nx('h2','h5')
    S(whoosh(1.4),t0('h3'),.6);S(whoosh(1.2),at('h3','outward')-.4,.5);rewind(t0('h4')-.1);S(sweep(200,1200,1.6)*env(1.6,.4,.6),at('h4','60')-.1,.14)
    S(sweep(110,220,1.2)*env(1.2,.2,1),at('h5','magnetic')-.2,.25);[S(bell(660+i*220,.8),at('h5','poles')-.2+i*.1,.25) for i in range(2)]
    for i in range(4):S(pop(.1,360+i*70),at('h6','four')-.1+i*.16,.45)
    S(pop(),at('h7','whether')-.1,.4);S(pop(),at('h7','how')-.1,.4);S(whoosh(.7),t0('h8'),.6);stampfx(D-1.1,.6)
def chips():
    M.song(108,P1,0,D,pa,g=.7,hatg=.07);S(pop(.1,300),.05,.5)
    for i in range(4):S(filt(noise(.12),1500,7000)*env(.12,.03,2),.1+i*.4,.25)
    stampfx(at('p1',"won't"),1);nx('p2','p5','p6');stampfx(at('p2','sign')-.1,.7);stampfx(at('p2','veto')-.1,.7)
    e=at('p3','January')-t0('p3')+.1
    for i in range(1,5):S(filt(noise(.18),800,6000)*env(.18,.02,2),t0('p3')+.4+e*i/5,.35);S(click(),t0('p3')+.4+e*i/5,.5)
    stampfx(at('p3','January')+.1);S(bell(784,.7),at('p4','House'),.3);S(bell(988,.7),at('p4','Senate'),.3);S(thud(.3,150),at('p5','harder')+.15,.9);stampfx(at('p5','harder')+.3,.7)
    b=at('p5','penalties')-.3;S(sweep(200,400,.5)*env(.5,.05,1),b,.2);S(sweep(250,800,.6)*env(.6,.05,1),b+.5,.25);S(pop(),at('p6','Supporters')-.1,.4);S(pop(),at('p7','how')-.1,.4);S(pop(),at('p7','strictly')-.3,.4)
def pour(a,n=9):
    for i in range(n):S(bell(1500+90*(i%4),.25),a+i*.1,.14);S(click(),a+i*.1,.2)
def retire():
    M.song(116,P2,0,D,pb,g=.75,hatg=.07);S(pop(.12,420),0,.5);S(pop(.12,620),1,.5);pour(1.0);nx('r2','r3','r4','r5','r7');pour(at('r2','to')-.1);pour(at('r3','add')-.1);pour(at('r4','jumps')-.1,12)
    for i in range(4):S(pop(.07,500+i*70),at('r4','60')+i*.35,.3)
    S(sweep(700,120,.6)*env(.6,.03,1.4),at('r5','disappears')-.2,.35);stampfx(at('r5','disappears'),.7);S(pop(),t0('r6'),.4);S(pop(),t0('r6')+.25,.4);S(bell(784,.6),at('r6','stays'),.25);ding(D-1.3)
def gas():
    M.song(104,P1,0,D,pa,g=.7,hatg=.07);S(sweep(700,200,.9)*env(.9,.03,1),0,.35);S(thud(),.05,.6);S(sweep(220,760,.7)*env(.7,.03,1),at('g1','And')-.1,.3);nx('g2','g3','g5','g6');stampfx(at('g2','same')-.1,.7)
    a=at('g3','climbed')-.6;d=t1('g3')-a;x=sum(np.sign(sweep(70*k,120*k,d)) for k in(1,2.01))/2;S(filt(x,60,500)*env(d,.2,.4),a,.2);S(whoosh(1),at('g4','slid')-.1,.8);S(squeak(.3,900,500),at('g4','slid')+.6,.15);S(pop(),at('g4','nowhere')-.1,.4)
    for i in range(8):S(pop(.08,320+i*50),t0('g5')+i*.28,.35)
    stampfx(Ln['g5']['words'][4][1],.6);stampfx(at('g5','and'),.6);S(sweep(500,350,.3)*env(.3,.02,1),at('g6','dipped')-.1,.25);S(sweep(220,800,.7)*env(.7,.03,1),at('g6','rose')-.1,.25);S(pop(.12,400),t0('g7'),.5);stampfx(at('g7','Since')-.1)
def social():
    M.song(100,P2,0,t0('o4')-.05,pb,g=.75,hatg=.07);M.song(100,P1,t0('o4'),t0('o7')-.05,pa,g=.7,hatg=.07);M.song(100,P2,t0('o7'),D,pb,g=.8);S(thud(.2,300),0,.6);pour(.35,10);nx('o2','o3','o4','o5','o6');ding(1.4,.22);pour(at('o2','to')-.1,7)
    stampfx(at('o4',"doesn't"),.7);S(squeak(.8,200,380),at('o5','2027')-.1,.2);S(thud(.2,200),at('o5','2027')+.75,.6);S(pop(),t0('o6'),.4);S(sweep(200,640,.8)*env(.8,.03,1),at('o6','Earn',1)-.1,.25);stampfx(at('o6','nothing')-.1,.6);stampfx(at('o6','48360')-.1,.7)
    for i,w in enumerate(('Same','Higher','Bigger')):S(pop(.1,380+i*90),at('o7',w)-.1,.5)
    ding(D-1.1)
def fed():
    M.song(96,P1,0,D,pc,g=.8,hatg=.06);S(sweep(180,620,1.5)*env(1.5,.05,.8),0,.28);S(thud(.3,120),.12,.25);nx('f2','f3','f7','f8')
    for i in range(6):tick(at('f2','raised')-.1+i*.14,.35)
    for i in range(12):S(pop(.05,420+i*25),at('f2','12')-.2+i*.05,.25)
    for i in range(5):S(thud(.1,300),t0('f3')+.3+i*.12,.5)
    for i,x in enumerate((at('f4','up')-.35,at('f4','more')-.5,at('f5','less')-.1,at('f6','harder')-.1,at('f6','cools')-.3)):S(thud(.25,240-20*i),x+.38,1);S(click(),x+.38,.8)
    ding(at('f6','cools')+.2);S(sweep(200,700,1)*env(1,.05,1),at('f7','November')-.1,.22);s=at('f8','falls')-.2
    for i,x in enumerate((0,1.1,2.3,3.6)):S(thud(.25,220-20*i),s+x+.38,.9)
    S(squeak(.5,240,200),s+4.2,.15);stampfx(at('f8',"doesn't")-.1,.7);stampfx(at('f9','first')-.2,.6);stampfx(at('f9','relief')-.1,.6)
def agree():
    M.song(104,P1,0,t0('a6')-.05,pa,g=.7,hatg=.06);M.song(104,P2,t0('a6'),D,pb,g=.75,hatg=.06);S(pop(.12,300),.05,.5,-.4);S(pop(.12,420),.3,.5,.4);stampfx(at('a1','disagree')-.1);nx('a2','a3','a4','a5','a6','a7')
    for i,w in (('a3','One'),('a4','Two'),('a5','Three')):ding(at(i,w)-.1,.3);S(click(),at(i,w)-.1,.8)
    S(whoosh(.8),at('a6','split')-.2,.6);S(sweep(500,200,.3)*env(.3,.01,1),at('a7','insults'),.3);S(pop(),at('a7','agreements')-.2,.5);stampfx(at('a7','real')-.2,.7)
def velada():
    M.song(118,P1,0,t0('v5')-.05,pa,g=.75,hatg=.08);S(swell(noise(3.2),.3)*.5,0,.2);z=at('v1','To')-.1;x=sweep(200,900,2.6)*env(2.6,.3,.5);S(x,z,.15)
    for i in range(22):S(click(),z+i*.11,.25)
    nx('v2','v3','v4','v5','v6','v7');S(bell(988,.8),at('v2','25'),.3)
    k=t0('v3')+.3
    while k<t0('v4')-.2:S(thud(.12,190),k,.7);k+=.52
    for i,f in enumerate((.02,.36,.69)):S(sweep(200,380+80*i,.5)*env(.5,.02,1),t0('v4')+(t1('v4')-t0('v4'))*f,.25)
    f=at('v5','77')-.2;S(sweep(200,1100,.7)*env(.7,.03,.8),f,.3);ding(f+.6,.35,(784,988,1175,1568));S(swell(noise(3),.3)*.6,f,.3);M.song(132,P2,f+.1,D,pb,g=.9,hatg=.08);stampfx(t0('v6')+.3)
    for a,b in(('v6','movie'),('v6','TV')):S(snap(.2),at(a,b),.4)
    for i in(0,1):S(pop(),t0('v7')+.3+i*.7,.4)
    ding(at('v7','Which')-.1,.25)
def emily():
    M.song(82,P2,0,D,pc,g=.85,hatg=.04);drone(0,D,38,.05);nx('e2','e3','e4','e5','e6','e7')
    k=.1
    while k<t0('e2'):tick(k,.25);k+=1
    for i in range(5):S(pop(.08,500+i*60),at('e2','adds')-.3+i*.3,.3)
    S(sweep(600,80,1.1)*env(1.1,.02,1.4),at('e2','runs')-.2,.35);stampfx(at('e2','runs')+.8,.7)
    for w in('plays','talks','sleeps'):S(pop(),at('e3',w)-.1,.4)
    S(click(),at('e4','clicked')+.05,1);
    for i in range(12):tick(at('e5','1116')-.2+i*.1,.2)
    for i in range(2):S((np.sin(2*np.pi*440*T(.35))+np.sin(2*np.pi*480*T(.35)))*env(.35,.01,.6),at('e5','called')-.2+i*.55,.12)
    S(swell(noise(2),.4)*.4,at('e5','viewers')-.3,.25)
    for i in range(20):tick(at('e6','1850')-1+i*.1,.2)
    ding(at('e6','1850')+1.05);S(pop(),at('e7','most')-.2,.4);S(pop(.1,300),at('e7','Or')-.1,.5)
def general():
    # ragtime-like piano, no drums
    M.song(150,P2,0,t0('g5')-.1,pb,drums=False,g=1.05);a=at('g5','send')+1.6
    def chug(x,y,g=.35):
        k=x
        while k<y:S(filt(noise(.13),200,2500)*env(.13,.01,4),k,g);k+=.24
    def whis(x,g=.16):S(sum(np.sin(2*np.pi*f*T(.9)) for f in(523,659,784))*env(.9,.05,.8),x,g)
    chug(0,t0('g2'));whis(.15);nx('g2','g3','g4','g6','g7');S(thud(),t0('g2'),.4);stampfx(t0('g3')+.6,.6);f=at('g3','fire')-.2
    S(fizz(t0('g6')-f,300,5000,.5),f,.13);whis(a-1.5,.2);chug(a-1.8,a,.5);S(squeak(.6,300,140),a+.1,.3);S(thud(1.2,70),a+1.1,1.6);S(filt(noise(1.6),100,4000)*env(1.6,.01,2),a+1.2,.6);S(snap(.4),a+.5,.7);ding(at('g5','42000')-.2,.2)
    M.song(110,P1,a+2.6,at('g7','Today')-.2,pc,drums=False,g=1);M.song(150,P2,at('g7','Today')-.2,D,pb,drums=False,g=1.1);b=at('g6','still')+.6;chug(b-1.5,b,.25);S(thud(1,70),b+1.1,.7);stampfx(at('g7','Yes')-.1,1)
def six():
    M.song(100,P1,0,t0('x4')-.05,pc,g=.75,hatg=.06);M.song(110,P2,tR_()+.3,D,pb,g=.8,hatg=.07);mv=lambda t,g=.6:(S(thud(.12,260),t+.2,g),S(click(),t+.2,g*.8))
    stampfx(at('x1','six')-.15,.55);T0=t0('x2')+.3;d=(t0('x3')-.3-T0)/10
    for i in range(10):mv(T0+i*d)
    S(whoosh(.4),at('x3','bishop')-.1,.5);S(whoosh(.4),at('x3','queen')-.1,.5);S(sweep(200,600,.4)*env(.4,.02,1),at('x3','Same')-.1,.3)
    for i in range(3):S(bell(660,.4),t1('x4')+.05+i,.3)
    mv(at('x5','takes'),.7);q=at('x6','takes')-.1;mv(q,.6);stampfx(q+.15,.6);S(sweep(500,70,1)*env(1,.01,2),q+.3,.35)
    for i in(0,1):S(snap(.15),at('x6','run')-.5+i*.15,.35)
    rewind(tR_());mv(at('x7','Bishop')-.1,.7);ding(at('x7','Bishop')+.2);nx('x8','x9');S(pop(),at('x8','Grandmaster')-.2,.4)
def tR_():return t0('x7')-.05
def tpp():
    M.song(126,P2,0,t0('p4')-.05,pb,g=.75,hatg=.08);M.song(112,P3,t0('p4'),t0('p6')-.05,pa,g=.75,hatg=.07);M.song(126,P2,t0('p6'),D,pb,g=.85,hatg=.08);nx('p2','p3','p4','p5','p6','p7')
    k=.0;i=0
    while k<t0('p4'):S(click(),k,.22,(-1)**i*.5);k+=.13 if k<t0('p2') or k>t0('p3') else .22;i+=1
    for a,b in(('p2','up'),):S(sweep(300,600,.15)*env(.15,.01,1),at(a,b),.25)
    S(pop(),at('p3','menu')-.4,.5);l=at('p3','jumping')-.3;k=l+.35
    while k<t0('p4'):S(sweep(700,250,.25)*env(.25,.01,1),k,.25);S(thud(.12,200),k+.3,.5);k+=1/.85
    stampfx(at('p4','revolts')-.2);k=at('p4','pausing')-.2
    while k<t0('p5')-.1:S(pop(.06,520),k,.35);k+=.2
    a=at('p5','let')-.4
    for i in range(12):S(sweep(300+i*40,900+i*40,.2)*env(.2,.01,1),a+i*.11,.2,(i%3-1)*.4)
    S(sweep(400,80,.9)*env(.9,.01,2),a+1.4,.3);b=at('p6','beats')-.2
    ding(b,.35,(784,988,1175,1568));S(swell(noise(3),.3)*.6,b,.3);S(pop(),at('p7','teamwork')-.2,.45);S(pop(.1,300),at('p7','Or')-.1,.5)
def nosf():
    M.song(72,P3,0,D-1.5,pc,drums=False,g=1);drone(0,t0('n7'),33,.09);S(fizz(at('n1','You')-.1,300,5000,.5),0,.13);stampfx(at('n1','destroyed')-.3);nx('n2','n3','n4','n5','n6','n7')
    S(whoosh(.35),at('n2','change')-.1,.5);S(pop(),at('n2','Nosferatu')-.1,.5);stampfx(at('n2','without')-.2,.6);ding(at('n3','wins')-.1,.25);S(sweep(300,70,.8)*env(.8,.01,2),at('n3','bankrupt')-.6,.35);o=at('n3','1925')-.2;stampfx(o);S(fizz(t0('n4')-o,300,5000,.5),o,.13)
    for i in range(5):S(whoosh(.4),t0('n4')+.3+i*.22,.3,(i%3-1)*.5)
    S(whoosh(.8),at('n5','pieced')-.4,.6);ding(at('n5','pieced')+.6,.2);k=at('n6','shadow')-.4;S(sweep(55,75,3)*env(3,1,.5),k,.3)
    while k<t0('n7')-.2:S(thud(.2,90),k,.8);S(squeak(.12,200,150),k+.05,.08);k+=.62
    stampfx(at('n7','Yes')-.1,1);S(click(),at('n7','light')-.3,1)
def neck():
    def chug(x,y,g=.35):
        k=x
        while k<y:S(filt(noise(.13),200,2500)*env(.13,.01,4),k,g);k+=.24
    g=at('k2','grabs')-.1;o=at('k3','opens')-.2;h=at('k3','hits',1)-.05
    S(fizz(2,300,4000,.6),0,.16);S(thud(.8,80),1.35,1.2);M.song(150,P2,t0('k2'),o,pb,drums=False,g=1);chug(at('k2','He')-.3,o,.4);S(whoosh(.5),g,.5);S(squeak(.4,300,200),g+.1,.25);S(filt(noise(h+1.2-o),200,5000)*env(h+1.2-o,.1,.6),o,.45);S(sweep(700,150,h-at('k3','loses')+.1)*env(h-at('k3','loses')+.1,.02,.5),at('k3','loses')-.1,.2);S(thud(.8,80),h,1.5);S(bell(1800,.5),h,.25);nx('k5','k6','k7')
    M.song(90,P1,t0('k4'),t0('k6'),pc,drums=False,g=.9);M.song(150,P2,t0('k6'),D,pb,drums=False,g=1.05)
    for i in range(11):tick(t0('k5')+i*.12,.25)
    S(np.sin(2*np.pi*120*T(.8))*env(.8,.05,.8),at('k5','X-ray')-.3,.2);S(snap(.25),at('k5','old')-.1,.5);S(whoosh(.8),at('k6','And')-.1,.5);stampfx(at('k7','Yes')-.1,.9);stampfx(at('k7','No')-.1,.9)
def crowd():
    M.song(108,P1,0,t0('c5')-.05,pa,g=.75,hatg=.07);M.song(108,P2,t0('c5'),D,pb,g=.8,hatg=.07);nx('c2','c3','c4','c5','c6','c7')
    for i in range(10):tick(i*.07,.2)
    stampfx(at('c1','missing')-.1);S(pop(),at('c2','Congresswoman')-.2,.5);stampfx(at('c2',"She's")-.1,.6)
    for w in('Pokimane','DrLupo','HasanAbi'):S(pop(),at('c3',w)-.1,.5)
    ding(at('c4','435000')+.5,.25);e=at('c5','every')-.2;S(whoosh(.8),e,.6)
    for i in range(3):S(pop(.1,400+i*90),e+.4+i*.25,.45)
    stampfx(at('c6','much')-.4,.7);stampfx(at('c6','twice')-.9,.7);S(pop(),at('c7','ask')-.1,.5)
def goal():
    M.song(118,P1,0,t0('j3'),pa,g=.75,hatg=.08);M.song(100,P2,t0('j4'),t0('j8'),pb,g=.75,hatg=.06);S(whoosh(.6),.05,.7);S(thud(.2,150),.05,1);S(swell(noise(3),.3)*.6,.6,.3);nx('j2','j4','j5','j6')
    for i in range(3):S(bell(660,.4),t1('j3')+.1+i*.75,.3)
    S(snap(.2),at('j4','Not')+.35,.4);ding(at('j4','All')+.3,.25);S(click(),t0('j5'),1);S(click(),t0('j6'),1);S(pop(),at('j5','Part')-.2,.4);S(whoosh(1.6),t0('j7'),.6);w=at('j8','no')-.1;stampfx(w,1)
    for q in(0,.22):S((np.sin(2*np.pi*2100*T(.18))+.6*np.sin(2*np.pi*2180*T(.18)))*env(.18,.01,.4),w-.55+q,.14)
    ding(w+.4,.2);M.song(118,P1,w+.2,D,pa,g=.75,hatg=.07);stampfx(at('j8','camera')-.2,.7)
EV={'a':[('a1','clock','riser'),('a2','zero','stamp'),('a4','jumps','win'),('a4','breaks','stamp')],'b':[('b2','hits','fall'),('b4','ten','pop'),('b5','360','count'),('b6','8640','count'),('b7','bathtub','splash'),('b9','holding','up')],
'c':[('c3','600000','count'),('c4','269154','count'),('c6','40000','fall'),('c8','stop','fall'),('c9','Ninety','stamp'),('c11','way','splash')],'d':[('d1','postpone','stamp'),('d3','twenty','pop'),('d3','far','stamp'),('d4','72','count'),('d5','one','count'),('d8','216','count'),('d10','paid','stamp'),('d12','fell','fall'),('d12','five','win'),('d13','passed','up'),('d13','peak','win'),('d14','Records','bell')],
'e':[('e2','143','count'),('e3','442000','stamp'),('e4','177000','stamp'),('e5','Humane','pop'),('e5','St','pop'),('e6','around','pop'),('e8','taking','stamp')],'f':[('f2','100000','count'),('f8',"Who's",'creak'),('f9','passes','up'),('f9','306621','win'),('f10','eight','pop')],
'g':[('g1','face','stamp'),('g5','172000','up'),('g6','205000','up'),('g7','counter','up'),('g7','306621','win'),('g8','326000','bell'),('g10','Records','bell')],'h':[('h1','month','stamp'),('h3','takes','win'),('h5','Snoop','pop'),('h5','Serena','pop'),('h5','Kevin','pop'),('h7','twenty','pop'),('h8','728535','win'),('h9','Five','pop'),('h9','Eight','pop'),('h9','Six','pop'),('h10','cliff','stamp')],
'i':[('i1','phone','ring'),('i4','without','stamp'),('i7','1116','count'),('i8','10000','win'),('i9','1850','count'),('i10','door','creak')],'j':[('j1','last','stamp'),('j2','million','count'),('j3','LeBron','pop'),('j4','breaks','win'),('j5','One','win'),('j6','comes','buzz'),('j7','1112947','win'),('j9','128','count'),('j10','chose','stamp')],
'k':[('k2','third','stamp'),('k3','talks','pop'),('k3','sings','bell'),('k3','argues','pop'),('k4','343000','count'),('k6','126','win'),('k7','hard','stamp'),('k10','remove','fall')],'l':[('l3','460000','count'),('l6','9100','up'),('l6','24000','up'),('l6','37000','up'),('l7','urgency','stamp'),('l9','Ludwig','bell'),('l10','Ironmouse','bell'),('l11','Cenat','bell'),('l13','1112947','count'),('l14','Records','bell')]}
def fx(k,t):
    if k=='stamp':stampfx(t-.1,.6)
    elif k=='pop':S(pop(),t-.1,.4)
    elif k=='count':
        for i in range(14):S(click(),t-.1+i*.1,.16);S(pop(.04,700+i*40),t-.1+i*.1,.1)
        S(bell(988,.7),t+1.35,.16)
    elif k=='win':[S(bell(x,1),t-.1+i*.07,.2) for i,x in enumerate((784,988,1175,1568))];S(whoosh(.7),t-.15,.4)
    elif k=='bell':[S(bell(x,1.3),t-.1+i*.05,.16) for i,x in enumerate((523,784))]
    elif k=='fall':S(sweep(600,90,.9)*env(.9,.02,1.5),t-.1,.28)
    elif k=='up':S(sweep(200,640,1)*env(1,.05,.9),t-.1,.16)
    elif k=='riser':x=sweep(120,520,2);S(x*np.linspace(0,1,len(x))**2,t,.2);S(thud(),t+2,.7)
    elif k=='splash':S(fizz(1.4,400,4000,.4),t-.1,.22)
    elif k=='creak':S(squeak(.9,130,260),t-.1,.2)
    elif k=='ring':
        for i in range(2):S((np.sin(2*np.pi*440*T(.4))+np.sin(2*np.pi*480*T(.4)))*env(.4,.01,.6),t+.4+i*.8,.09)
    elif k=='buzz':S(filt(np.sign(sweep(118,122,1.6)),80,2500)*env(1.6,.05,.4),t-.3,.12)
SONG=[(84,P3,pc),(92,P2,pc),(88,P1,pc),(96,P2,pb),(80,P3,pc),(98,P1,pa),(86,P2,pc),(102,P1,pb),(76,P3,pc),(104,P2,pa),(90,P3,pb),(94,P1,pc)]
EVR={'a':[('a1','two','riser'),('a3','broken','win'),('a4','245000','count'),('a5','boxing','stamp'),('a6','smaller','fall')],'b':[('b1','Not','stamp'),('b2','fullest','bell'),('b4','record','stamp'),('b5','one','bell')],
'c':[('c3','245000','count'),('c4','most','stamp'),('c6','taken','stamp'),('c7','opened','creak'),('c9','Be','bell')],'d':[('d1','Be','bell'),('d4','92000','count'),('d5',"isn't",'stamp'),('d6','lifted','creak'),('d7','blocks','buzz'),('d8','382000','win'),('d10','messy','stamp')],
'e':[('e2','388000','count'),('e3','prove','stamp'),('e6','between','pop'),('e7','window','splash'),('e9','arm','stamp'),('e11','Instagram','ring')],'f':[('f2',"doesn't",'pop'),('f3','true','stamp'),('f6','Travis','pop'),('f6','JuJu','pop'),('f7','628000','win'),('f8','four','bell'),('f10',"Don't",'bell')],
'g':[('g1','purpose','stamp'),('g3','667000','win'),('g4','one','pop'),('g4','two','pop'),('g4','three','pop'),('g7','surprise','bell'),('g9','435000','count')],'h':[('h2','gone','fall'),('h4','23','count'),('h6','door','stamp'),('h7','650000','count'),('h9','door','creak')],
'i':[('i3','passes','win'),('i5','waiting','buzz'),('i6','2468668','win'),('i10','still','bell')],'j':[('j2','silly','pop'),('j3','World','win'),('j4','boxed','stamp'),('j5','15','count'),('j7','33','win'),('j8','hand','bell'),('j10',"Don't",'bell')],
'k':[('k1','34','count'),('k2','live','buzz'),('k3','3846256','win'),('k5','93','count'),('k7','changed','stamp'),('k8','7675621','fall'),('k10','disappeared','fall')],'l':[('l1','survives','stamp'),('l4','87','win'),('l8','agreement','bell'),('l9','surprise','bell'),('l10','manners','bell'),('l10','show','bell'),('l12','million','win')]}
def subch(n,EV=EV):
    b,q,pt=SONG[n-1];c=chr(96+n);sh=[(r+[0,2,-2,3,0,-3,1,2,-2,0,3,0][n-1],h) for r,h in q];ids=list(Ln);h=t0(ids[len(ids)//2])
    M.song(b,sh,0 if n==1 else 1.3,h,pt,seed=n,g=.55,hatg=.04,drums=n not in(9,3));M.song(b,sh[2:]+sh[:2],h,D,pc if pt is pa else pa,seed=n+20,g=.5,hatg=.035,drums=n not in(9,));drone(0,D,33+n%5,.05)
    if n>1:S(whoosh(.8),0,.5);S(thud(),.25,.5);S(bell(660,1.2),.3,.14)
    for i in ids[1:]:S(whoosh(.32,2200),t0(i)-.22,.2)
    for i,w,k in EV[c]:fx(k,at(i,w))
    if n==1:
        for k in range(8):S(np.sin(2*np.pi*880*T(.09))*env(.09,.004,2),t0('a2')+k*.45,.07)
def vsh(song,evs):
    M.song(song[0],song[1],0,D,song[2],g=.6,hatg=.05);S(thud(),0,.5)
    for i in list(Ln)[1:]:S(whoosh(.3,2200),t0(i)-.2,.22)
    for i,w,k in evs:fx(k,at(i,w))
def banned():vsh((108,P1,pb),[('n1',"wasn't",'stamp'),('n2','banned','stamp'),('n4','92000','count'),('n5','200000','count'),('n6','lifted','creak'),('n6','blocked','buzz'),('n7','382000','win')])
def arena():vsh((116,P2,pc),[('r1','phone','pop'),('r2','nothing','fall'),('r3','Champagne','stamp'),('r4','poster','stamp'),('r5','628000','win'),('r6','667000','count'),('r7','up','fall'),('r8','surprise','bell')])
def checks():vsh((100,P3,pc),[('k2','388000','count'),('k3','other','stamp'),('k5','never','buzz'),('k6','exact','pop'),('k8','Ninja','win'),('k8','Doc','bell')])
def cref(r):
    import re
    if not isinstance(r,str):return r
    i,e,w,o=re.match(r'^(\w+?)(\$)?(?::([^+-]+))?([+-][\d.]+)?$',r).groups()
    return (at(i,w) if w else t1(i) if e else t0(i))+float(o or 0)
def chessmix(n):
    C=json.load(open(f'scripts/{n}.board.json'));cd=cref(C['cd']);r=[g for g in C['segs'] if g.get('rewind')];rt=cref(r[0]['t']) if r else cd+3
    a,b,q=C.get('tempo',[96,124,110]);M.song(a,P1,0,cd,pc,g=.8,hatg=.06);M.song(b,P1,cd+3,rt,pa,g=.75,hatg=.06);M.song(q,P2,rt+.4,D,pb,g=.8,hatg=.07);S(thud(),0,.5)
    for i in range(3):S(bell(660,.4),cd+i,.3)
    S(bell(990,.6),cd+2.98,.25)
    for g in C['segs']:
        if g.get('rewind'):rewind(cref(g['t']))
        for m in g.get('moves',[]):t=cref(m[0]);S(thud(.12,260),t+.2,.7);S(click(),t+.2,.55)
    for m in C.get('stamps',[]):stampfx(cref(m[0]),.8)
    for m in C.get('arrows',[]):S(whoosh(.35),cref(m[0])-.05,.3)
    for m in C.get('win',[]):[S(bell(f,1.1),cref(m)+i*.07,.26) for i,f in enumerate((784,988,1175,1568))]
def recch(n):
    global SONG;o=SONG;SONG=o[7:]+o[:7]
    try:subch(n,EVR)
    finally:SONG=o
for _n in range(1,13):globals()[f'cx{_n}']=lambda _n=_n:chessmix(f'cx{_n}')
for _n in range(1,13):globals()[f'sub{_n:02d}']=lambda _n=_n:subch(_n)
if __name__=='__main__':
    for n in sys.argv[1:]:start(n);globals()[n]();M.out(n,f'out/{n}_video.mp4',f'out/{n}_final.mp4',duck=.5,mg=.5);print(n,'mixed')
