# python3 audio7.py <scene>...  mixes narration, SFX and music from out/<scene>.sfx.json + tl/<scene>.json
import sys;names=sys.argv[1:];sys.argv=sys.argv[:1]
from audio import *
def tone(f,d,k=4,a=.004):return np.sin(2*np.pi*f*T(d))*env(d,a,k)
def pour(d):x=filt(noise(d),350,2600);t=T(d);return x*(.75+.25*np.sin(2*np.pi*(7+2*np.sin(3*t))*t))*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.2)*.7
def fill(d):return pour(d)*.8+.25*sweep(180,620,d)*np.minimum(1,(d-T(d))/.1)*(.5+.5*np.sin(2*np.pi*11*T(d)))
def quack(d=.24):
    def one(f):t=T(d);x=np.sign(np.sin(2*np.pi*np.cumsum(f*(1-.25*t/d))/SR+.0))*.5+filt(noise(d),800,3000)*.25;return filt(x,700,2600)*env(d,.012,3)*1.7
    return np.concatenate([one(330),np.zeros(int(.05*SR)),one(300)])
def engine(d,f=62):t=T(d);x=sum(np.sin(2*np.pi*f*k*t+.6*np.sin(2*np.pi*3.1*t))/k for k in(1,2,3,5));return (filt(x,40,700)*.45+filt(noise(d),60,900)*.5)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.1)
def skid(d):t=T(d);return (filt(noise(d),900,4200)*.7+.35*np.sin(2*np.pi*np.cumsum(1250+120*np.sin(2*np.pi*9*t))/SR))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.35)
def bubbles(d):
    x=np.zeros(int(d*SR));R=np.random.RandomState(4)
    for _ in range(int(d*7)):
        i=int(R.rand()*(len(x)-SR*.12));f=R.uniform(350,1100);b=sweep(f,f*1.7,.09)*env(.09,.004,4);x[i:i+len(b)]+=b*R.uniform(.2,.6)
    return x
def ratchet(d):
    x=np.zeros(int(d*SR));
    for i in range(0,len(x)-2400,int(.045*SR)):x[i:i+2400]+=click()
    return x
def rewind(d=.5):t=T(d);return filt(np.sin(2*np.pi*np.cumsum(700+500*np.sin(2*np.pi*22*t)+900*t/d)/SR)*.6+noise(d)*.3,400,6000)*np.minimum(1,(d-t)/.05)*np.minimum(1,t/.02)
def crowd(d=1.6):t=T(d);return filt(noise(d),500,3500)*(.6+.4*np.abs(np.sin(2*np.pi*6.5*t+2*np.sin(9*t))))*np.minimum(1,t/.15)*np.exp(-1.6*t/d)
F=dict(pop=lambda a:pop(.1,380+70*(a or 0)),bell=lambda a:bell(a or 1046),thud=lambda a:thud(.4,a or 120),tick=lambda a:np.concatenate([tone(880,.09)+.5*click(.09)]) ,squeak=lambda a:squeak(),pour=lambda a:pour(a),fill=lambda a:fill(a),
 clunk=lambda a:thud(.18,210)+np.pad(snap(.12)*.3,(0,int(.18*SR)-int(.12*SR))),droop=lambda a:sweep(460,170,.6)*env(.6,.02,2.5),creak=lambda a:squeak(.5,300,520)*.8,quack=lambda a:quack(),whoosh=lambda a:whoosh(a or .45),boing=lambda a:boing(),
 ratchet=lambda a:ratchet(a or .4),snap=lambda a:snap(),click=lambda a:click(),engine=lambda a:engine(a),skid=lambda a:skid(a or 1.2),bubbles=lambda a:bubbles(a),rewind=lambda a:rewind(a or .5),crowd=lambda a:crowd(a or 1.6),
 buzz=lambda a:filt(np.sign(np.sin(2*np.pi*(a or 130)*T(.55))),80,1800)*env(.55,.01,2)*.6,ding=lambda a:np.pad(bell(1318,.9),(0,int(.12*SR)))+np.concatenate([np.zeros(int(.12*SR)),bell(1760,.9)]),step=lambda a:thud(.09,190)*.8,jump=lambda a:sweep(260,620,.18)*env(.18,.01,2.5),
 fall=lambda a:sweep(900,140,.8)*env(.8,.02,1.2),respawn=lambda a:np.concatenate([pluck(hz(60+k),.09) for k in(0,4,7,12)]),coin=lambda a:np.concatenate([tone(988,.07,1.5),tone(1318,.4,5)]),bonk=lambda a:thud(.25,260)+np.pad(boing(.2,240)*.5,(0,int(.25*SR)-int(.2*SR))),reveal=lambda a:sum(np.pad(bell(f,1.0),(int(i*.07*SR),int((3-i)*.07*SR))) for i,f in enumerate((784,988,1175,1568)))*.6,

 horn=lambda a:filt(sum(np.sign(np.sin(2*np.pi*f*T(.7))) for f in(311,370,466))/3,150,1800)*np.minimum(1,T(.7)/.04)*np.minimum(1,(.7-T(.7))/.15),
 train=lambda a:(filt(noise(a),60,1400)*.6+.5*np.sin(2*np.pi*np.cumsum(90+120*T(a)/a)/SR))*(.6+.4*np.sign(np.sin(2*np.pi*np.cumsum(3+7*T(a)/a)/SR)))*np.minimum(1,T(a)/.2)*np.minimum(1,(a-T(a))/.4),
 truck=lambda a:swell(engine(a,44),.4)*1.3,beep=lambda a:np.concatenate([tone(520,.12,1.2)+tone(660,.12,1.2),np.zeros(3000),tone(520,.16,1.5)+tone(660,.16,1.5)])*.6,
 tape=lambda a:sweep(700,60,.45)*env(.45,.005,1.5),hush=lambda a:filt(noise(a or 1),200,1200)*.4,splash=lambda a:swell(filt(noise(.7),500,7000),.12)*.9)
A=[(57,MIN),(53,MAJ),(48,MAJ),(55,MAJ)];B=[(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)];C_=[(50,MIN),(50,MIN),(53,MAJ),(48,MAJ)]
p1=[[0,2,None,1,3,None,2,1],[1,None,2,3,None,2,0,None]];p2=[[0,None,None,2,None,None,1,None],[2,None,None,0,None,1,None,None]]
ST=dict(think=(104,A,p2,dict(hatg=.05)),run=(132,B,p1,{}),win=(120,B,p1,{}),calm=(84,C_,p2,dict(drums=False)),chill=(92,B,p2,dict(hatg=.05)),drive=(116,C_,p1,dict(hatg=.09)),funk=(108,C_,p1,dict(seed=2)))
def go(n):
    J=json.load(open(f'out/{n}.sfx.json'));L=json.load(open(f'tl/{n}.json'))['L'];M=Mix(J['dur'])
    for s,a,b,g in J['music']:
        if s=='tense':
            t=a
            while t<b-.02:M.s(kick(),t,.4*g);M.s(hat(),t+.25,.12);M.s(bass(hz(33),.4),t,.18);t+=.5
            continue
        bpm,P,pt,kw=ST[s];M.song(bpm,P,a,min(b,J['dur']),pt,g=g*.9,**kw)
    for t,s,g,p,a in J['sfx']:
        if t<J['dur']:M.s(F[s](a),t,g,p or 0)
    for i,x in L.items():a,sr=sf.read(f'vo/{n}_{i}.wav');M.put(M.vo,resample_poly(a,2,1),x['t0'],.62)
    M.out(n,f'out/{n}_video.mp4',f'out/{n}_final.mp4');print(n,'mixed')
for n in names:go(n)
