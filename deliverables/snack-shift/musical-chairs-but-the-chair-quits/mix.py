"""python3 mix.py voices plan.json   -> makes narration files, writes durations to plan.vo.json
   python3 mix.py mix plan.json video.mp4 final.mp4"""
import sys,json,os,hashlib,subprocess
cmd,args=sys.argv[1],sys.argv[2:];sys.argv=sys.argv[:1]
import numpy as np,soundfile as sf
import audio as A
from audio import *
TTS=os.environ.get('KOKORO',os.path.expanduser('~/tts'));VC=os.path.expanduser('~/.cache/shorts-vo');os.makedirs(VC,exist_ok=True)
def vpath(l):return f"{VC}/{hashlib.sha1(json.dumps([l['text'],l.get('voice','am_puck'),l.get('speed',1.08)]).encode()).hexdigest()[:16]}.wav"
def voices(plan):
    P=json.load(open(plan));todo=[l for l in P['lines'] if not os.path.exists(vpath(l))];k=None
    for l in todo:
        if k is None:
            from kokoro_onnx import Kokoro
            k=Kokoro(f'{TTS}/kokoro-v1.0.onnx',f'{TTS}/voices-v1.0.bin')
        v=l.get('voice','am_puck');a,sr=k.create(l.get('say',l['text']),voice=v,speed=l.get('speed',1.08),lang='en-gb' if v[0]=='b' else 'en-us')
        i=np.where(abs(a)>.01)[0];sf.write(vpath(l),a[max(0,i[0]-300):i[-1]+1500],sr)
    json.dump({l['text']:sf.info(vpath(l)).duration for l in P['lines']},open(plan.replace('.json','.vo.json'),'w'))
SUS=[0,5,7];DIM=[0,3,6];M7=[0,4,7,11];m7=[0,3,7,10]
# tempo, chords, melody, gain, hat, drums
ST={'playful':(116,[(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)],[[0,None,1,2,None,1,3,None],[2,None,1,0,None,2,1,None]],.8,.07,1),
'sneaky':(98,[(45,MIN),(45,MIN),(50,MIN),(52,MAJ)],[[0,None,None,1,None,2,None,None],[3,None,2,None,None,1,None,None]],.8,.05,1),
'chase':(152,[(57,MIN),(53,MAJ),(48,MAJ),(55,MAJ)],[[0,1,2,1,3,2,1,2],[2,1,0,1,2,3,2,1]],1.0,.1,1),
'space':(84,[(53,M7),(57,m7),(50,m7),(55,SUS)],[[0,None,2,None,3,None,1,None],[2,None,None,1,None,3,None,None]],.75,.03,0),
'calm':(76,[(48,M7),(53,M7),(50,m7),(55,MAJ)],[[0,None,None,2,None,None,1,None],[None,None,3,None,None,2,None,None]],.75,0,0),
'spooky':(72,[(45,MIN),(44,DIM),(45,MIN),(41,MAJ)],[[0,None,None,None,2,None,None,1],[None,None,3,None,None,None,1,None]],.8,.02,0),
'show':(128,[(60,MAJ),(65,MAJ),(67,MAJ),(60,MAJ)],[[0,0,1,2,None,2,1,None],[3,None,2,1,2,None,0,None]],.95,.1,1),
'news':(104,[(50,MIN),(46,MAJ),(53,MAJ),(48,MAJ)],[[0,None,0,None,1,None,0,None],[2,None,2,None,1,None,1,None]],.6,.08,1),
'lofi':(82,[(50,m7),(55,[0,4,7,10]),(48,M7),(57,m7)],[[None,2,None,1,None,None,3,None],[0,None,None,2,None,1,None,None]],.8,.06,1),
'triumph':(132,[(53,MAJ),(55,MAJ),(57,MIN),(48,MAJ)],[[0,2,3,None,2,3,4,None],[4,None,3,2,3,None,2,None]],1.0,.09,1),
'sad':(66,[(57,MIN),(53,MAJ),(50,MIN),(52,MIN)],[[2,None,None,1,None,None,0,None],[1,None,None,None,0,None,None,None]],.7,0,0),
'island':(110,[(55,MAJ),(60,MAJ),(62,MAJ),(60,MAJ)],[[0,None,2,1,None,2,None,3],[2,None,1,None,0,1,None,None]],.8,.09,1)}
def tada():
    o=np.zeros(int(1.3*SR))
    for i,f in enumerate((523,659,784,1047)):x=pluck(f,.9)*.6;j=int((.07*i)*SR);o[j:j+len(x)]+=x[:len(o)-j]
    return o
def seq(fs,dt,d,fn=pluck):
    o=np.zeros(int((dt*len(fs)+d)*SR)+9)
    for i,f in enumerate(fs):x=fn(f,d);j=int(i*dt*SR);o[j:j+len(x)]+=x
    return o
def roll_(d):d=max(d or 1,.2);x=filt(noise(d),80,700);t=T(d);return x*(.7+.3*np.sin(2*np.pi*9*t))*np.minimum(1,t/.05)*np.clip((d-t)/.08,0,1)
def meow():d=.55;t=T(d);f=np.interp(t,[0,.12,.3,d],[520,820,760,430])*(1+.02*np.sin(2*np.pi*6*t));p=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(p*k)/k**1.1 for k in range(1,9));return filt(x,400,4200)*np.interp(t,[0,.05,.35,d],[0,1,.8,0])*.35
def bark():d=.17;t=T(d);f=np.interp(t,[0,.03,d],[380,620,260]);p=2*np.pi*np.cumsum(f)/SR;x=np.tanh(2*sum(np.sin(p*k)/k for k in range(1,8)))+.5*noise(d);return filt(x,250,3200)*np.interp(t,[0,.01,.08,d],[0,1,.7,0])*.5
def slurp(d):
    d=d or .8;t=T(d);x=filt(noise(d),500,3800);am=(.35+.65*np.abs(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,d],[13,30]))/SR)))
    w=np.sin(2*np.pi*np.cumsum(np.interp(t,[0,d],[260,900])+90*np.sin(2*np.pi*23*t))/SR)*.35
    return (x*1.3+w)*am*np.minimum(1,t/.04)*np.clip((d-t)/.05,0,1)
def shutter():return np.concatenate([click(.03),np.zeros(1800),filt(noise(.05),900,7000)*env(.05,.002,8),np.zeros(400),click(.03)])
def motor(d):d=d or 1;t=T(d);return filt(np.sign(np.sin(2*np.pi*95*t))+.4*np.sign(np.sin(2*np.pi*190.7*t)),90,1100)*.35*np.minimum(1,t/.05)*np.clip((d-t)/.06,0,1)
S={'slurp':slurp,'shutter':lambda d:shutter(),'motor':motor,'raspberry':lambda d:filt(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(T(d or 1),[0,d or 1],[150,70])*(1+.25*np.sin(2*np.pi*31*T(d or 1))))/SR)),70,1700)*np.clip(((d or 1)-T(d or 1))/.1,0,1)*.5,'step':lambda d:thud(.09,190+rs.randint(50))*.7+filt(noise(.09),900,4000)*env(.09,.001,14)*.25,'step2':lambda d:thud(.08,230+rs.randint(60))*.8+filt(noise(.08),1200,5000)*env(.08,.001,14)*.3,'thud':lambda d:thud(),'bigthud':lambda d:thud(.6,85)*1.3,'boing':lambda d:boing(.4,260),'pop':lambda d:pop(.09,400+rs.randint(160)),'click':lambda d:click(),'snap':lambda d:snap(),'whoosh':lambda d:whoosh(d or .4),'fall':lambda d:sweep(1300,280,d or .6)*env(d or .6,.04,1.2)*.5,'rise':lambda d:sweep(260,1100,d or .6)*env(d or .6,.04,1.2)*.5,'roll':roll_,'alert':lambda d:seq((880,1320),.07,.22),'tada':lambda d:tada(),'sparkle':lambda d:seq((1568,2093,2637,3136),.06,.3,lambda f,q:bell(f,q)*.5),'ding':lambda d:bell(1320),'wrong':lambda d:filt(np.sign(sweep(170,130,.45)),60,1500)*env(.45,.01,1.5)*.4,'splash':lambda d:fizz(.6,500,7000)+np.pad(thud(.25,140),(0,len(T(.6))-len(T(.25))))*.5,'fizz':lambda d:fizz(d or .7),'puff':lambda d:swell(filt(noise(.35),200,1800),.2)*.8,'squeak':lambda d:squeak(),'meow':lambda d:meow(),'bark':lambda d:bark(),'purr':lambda d:filt(noise(d or 1.2),30,240)*(.5+.5*np.sin(2*np.pi*25*T(d or 1.2)))*2.2,'tick':lambda d:click(.03)*.7,'drum':lambda d:np.concatenate([thud(.075,150+i)*(.35+.03*i) for i in range(int((d or 1.2)/.075))]),'sadtrombone':lambda d:seq((311,294,277,262),.32,.4,lambda f,q:filt(np.sign(np.sin(2*np.pi*f*T(q)+3*np.sin(2*np.pi*5.5*T(q))*.1)),80,1400)*env(q,.03,2)*.45),'engine':lambda d:filt(noise(d or 1.5),40,420)*1.6*np.minimum(1,T(d or 1.5)/.1)*np.clip(((d or 1.5)-T(d or 1.5))/.25,0,1),'bubble':lambda d:seq((500,700,620,860),.07,.09,lambda f,q:pop(q,f)),'heart':lambda d:np.concatenate([thud(.16,70),np.zeros(4000),thud(.2,62)*.7]),'laser':lambda d:sweep(1800,300,.22)*env(.22,.002,3)*.6,'zip':lambda d:squeak(.25,400,2200)}
def mixdown(plan,video,final):
    P=json.load(open(plan));M=Mix(P['dur']);seed=int(hashlib.sha1(P['id'].encode()).hexdigest()[:6],16);A.rs.seed(seed%99991)
    for m in P['music']:
        b,pr,pat,g,h,dr=ST[m['style']];key=seed%7-3;b*=1+(seed//7%9-4)*.012;pt=pat if seed//63%2 else pat[::-1];M.song(b,[(r+key,c) for r,c in pr],m['t0'],min(m['t1'],P['dur']),pt,seed=seed%999,drums=bool(dr),g=g*m['g'],hatg=h)
    for e in P['sfx']:
        if e['name'] not in S:sys.exit(f"unknown sound {e['name']}. Use: {', '.join(S)}")
        if 0<=e['t']<P['dur']:x=S[e['name']](e.get('d'));M.s(x/max(1,abs(x).max()),e['t'],e['g'],e.get('pan',0))
    for l in P['lines']:
        a,sr=sf.read(vpath(l));M.put(M.vo,resample_poly(a,2,1)/abs(a).max(),l['t'],l.get('g',.62))
    os.makedirs('out',exist_ok=True);M.out(P['id'],video,final)
{'voices':voices,'mix':mixdown}[cmd](*args)
