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
    M.song(112,P1,0,D,pa,g=.7,hatg=.07);S(whoosh(.7),0,.7);S(thud(),.72,1);S(bell(880,.6),.75,.25);stampfx(at('b1',"isn't")-.15)
    S(whoosh(.4),t0('b2')-.1,.5);S(sweep(420,60,.9)*env(.9,.02,2),at('b2','shut')-.05,.5)
    for i in range(2):S(np.sin(2*np.pi*660*T(.16))*env(.16,.01,2),at('b2','shut')+.35+i*.3,.16)
    S(bell(1046,.7),at('b3','safe'),.22);S(whoosh(.35),t0('b4')-.1,.5)
    for i in range(4):S(squeak(.1,300,420),at('b4','stuck')+i*.11,.2)
    stampfx(at('b4','blocked')-.1);S(whoosh(.35),t0('b5')-.1,.5);S(squeak(.2,500,1100),at('b5','freed'),.25);S(whoosh(.9),at('b5','pulled')-.1,.7);S(whoosh(.5),at('b5','installed')-.4,.5);S(thud(),at('b5','installed')+.25,.9);S(bell(880,.6),at('b5','installed')+.3,.25)
    for i in range(12):tick(at('b5','six')-.1+i*.09,.18)
    for i in range(4):S(pop(.1,360+i*60),at('b6','four')-.1+i*.16,.4,-.5+.33*i)
    S(whoosh(.35),t0('b7')-.1,.5)
    for i,x in enumerate((0,.25,.6,.95)):S(pop(.09,480 if i<2 else 340),t0('b7')+x,.35)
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
if __name__=='__main__':
    for n in sys.argv[1:]:start(n);globals()[n]();M.out(n,f'out/{n}_video.mp4',f'out/{n}_final.mp4',duck=.5,mg=.5);print(n,'mixed')
