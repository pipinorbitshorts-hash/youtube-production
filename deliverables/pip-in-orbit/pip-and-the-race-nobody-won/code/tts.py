import json,os,hashlib,re,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
from kokoro_onnx import Kokoro
from story import S
K=Kokoro('/root/tts/kokoro-v1.0.onnx','/root/tts/voices-v1.0.bin')
V={'B':('af_heart',.92,'en-us',1),'W':('bm_fable',1.0,'en-gb',1),'D':('am_puck',.98,'en-us',1),'M':('af_sky',.9,'en-us',1.2),'O':('am_echo',.86,'en-us',1.28),'G':('bf_emma',.92,'en-gb',1),'P':('bm_lewis',1.0,'en-gb',1),'F':('bf_isabella',.94,'en-gb',1)}
SR=24000;FPS=24
def say(sp,s):
    v,spd,lang,p=V[sp];h=hashlib.md5(f'{V[sp]}{s}'.encode()).hexdigest()[:12];f=f'vo/{h}.wav'
    if not os.path.exists(f):
        a,_=K.create(s,voice=v,speed=spd,lang=lang)
        if p!=1:a=resample_poly(a,100,int(100*p))
        i=np.where(abs(a)>.012)[0];a=a[max(0,i[0]-300):i[-1]+1800];a=a*np.minimum(1,np.arange(len(a))[::-1]/1200)
        r=np.sqrt(np.mean(a[abs(a)>.02]**2));sf.write(f,np.clip(a*.11/r,-1,1),SR)
    return sf.read(f)[0]
t=.35;items=[];tot=0
for e in S:
    if e[1] in'*#':items.append(dict(id=e[0],sp=e[1],t0=round(t,3),t1=round(t+e[2]*(.86 if e[1]=='*' and e[0]!='title' and e[0]!='end' else 1),3),title=e[3] if len(e)>3 else None));t+=e[2]*(.86 if e[1]=='*' and e[0]!='title' and e[0]!='end' else 1);continue
    parts=[p.strip() for p in re.findall(r'.+?(?:\.\.\.|[.?!:](?=\s|$))',e[2])] or [e[2]]
    # join tiny fragments so they are spoken naturally
    a=[];caps=[];T=0
    for i,p in enumerate(parts):
        x=say(e[1],p);caps.append([round(t+T,3),round(t+T+len(x)/SR,3),p]);a.append(x);T+=len(x)/SR
        if i<len(parts)-1:g=.2 if e[1]!='T' else .1;a.append(np.zeros(int(g*SR)));T+=g
    a=np.concatenate(a);sf.write(f'vo/{e[0]}.wav',a,SR)
    n=int(np.ceil(T*FPS));env=[round(float(min(1,np.sqrt(np.mean(a[int(i*SR/FPS):int((i+1)*SR/FPS)+1]**2))*6)),2) for i in range(n)]
    items.append(dict(id=e[0],sp=e[1],text=e[2],t0=round(t,3),t1=round(t+T,3),caps=caps,env=env));tot+=T;t+=T+e[3]
json.dump(dict(dur=round(t,3),fps=FPS,items=items),open('timeline.json','w'))
print('dur',t,t/60,'speech',tot)
for i in items:
    if i['sp']=='#':print(i['id'],i['t0'])
