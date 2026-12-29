import sys,json,soundfile as sf,numpy as np
sys.path.insert(0,'scripts');from lines import S
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
for n in sys.argv[1:] or S:
    dv,sp,L,tail=S[n];t=0;o={}
    for g,v,say,cap,i in L:
        a,sr=k.create(say,voice=v or dv,speed=sp,lang='en-gb' if (v or dv)[0]=='b' else 'en-us')
        w=np.where(abs(a)>.012)[0];a=a[max(0,w[0]-300):w[-1]+1800];a=a/abs(a).max()
        sf.write(f'vo/{n}_{i}.wav',a,sr);t+=g;d=len(a)/sr;h=sr//30;e=[round(float(min(1,3.2*np.sqrt(np.mean(a[j:j+h]**2)))),2) for j in range(0,len(a),h)];o[i]=dict(e=e,t0=round(t,3),t1=round(t+d,3),s=cap,v=v or dv);t+=d
    json.dump(dict(dur=round(t+tail,2),L=o),open(f'tl/{n}.json','w'));print(n,round(t+tail,1),{i:x['t0'] for i,x in o.items()})
