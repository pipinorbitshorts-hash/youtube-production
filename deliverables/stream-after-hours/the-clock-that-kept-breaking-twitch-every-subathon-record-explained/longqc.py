# checks a joined long video: words and sync per chapter, loudness, black and frozen stretches
import json,sys,subprocess as sp,numpy as np,re,difflib,sherpa_onnx
from concurrent.futures import ThreadPoolExecutor as X
n=sys.argv[1];f=f'out/{n}_final.mp4';tl=json.load(open(f'out/{n}.tl.json'));ch=json.load(open(f'out/{n}.ch.json'))+[tl['dur']]
A='/tmp/tts/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
nm=lambda s:re.sub('[^a-z0-9]','',s.lower())
def scan(a):return sp.run(['ffmpeg','-hide_banner','-threads','2','-i',f]+a+['-f','null','-'],capture_output=True,text=True).stderr
ex=X(2);v=ex.submit(scan,['-an','-vf','scale=480:-1,freezedetect=n=0.0005:d=3,blackdetect=d=0.2']);l=scan(['-vn','-af','ebur128=peak=true'])
asr=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',joiner=A+'joiner.int8.onnx',tokens=A+'tokens.txt',num_threads=3,model_type='nemo_transducer')
x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype='float32')
C=[w for q in tl['lines'].values() for w in q['words']]
for i in range(len(ch)-1):
    a,b=ch[i],ch[i+1];s=asr.create_stream();s.accept_waveform(16000,x[int(a*16000):int(b*16000)]);asr.decode_stream(s);W=[]
    for k,t in zip(s.result.tokens,s.result.timestamps):
        if k.startswith((' ','▁')) or not W:W.append([k.strip(' ▁'),t+a])
        else:W[-1][0]+=k
    D=[w for w in C if a<=w[1]<b];m=difflib.SequenceMatcher(None,[nm(w[0]) for w in D],[nm(w[0]) for w in W],autojunk=False);d=[W[q.b+k][1]-D[q.a+k][1] for q in m.get_matching_blocks() for k in range(q.size)]
    print(i+1,f'{len(d)}/{len(D)} median {np.median(d):+.2f} max {max(map(abs,d)):.2f}',flush=True)
print(re.findall(r'I:\s+(-?[\d.]+) LUFS',l)[-1],'peak',re.findall(r'Peak:\s+(-?[\d.]+)',l)[-1]);e=v.result();print('freeze',re.findall(r'freeze_start: ([\d.]+)',e),re.findall(r'freeze_duration: ([\d.]+)',e),'black',re.findall('black_start:([\d.]+)',e),'errors',len(re.findall('(?i)error|corrupt',e)))
