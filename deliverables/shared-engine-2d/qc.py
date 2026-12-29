# python3 qc.py <scene...> : decode the finished MP4, check the spoken words survive the mix and line up with the captions, measure loudness, build a dense contact sheet
import sys,json,subprocess as sp,numpy as np,re,difflib,sherpa_onnx
A='/tmp/tts/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
asr=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',joiner=A+'joiner.int8.onnx',tokens=A+'tokens.txt',num_threads=4,model_type='nemo_transducer')
nm=lambda s:re.sub('[^a-z0-9]','',s.lower())
for n in sys.argv[1:]:
    f=f'out/{n}_final.mp4';e=sp.run(['ffmpeg','-v','error','-i',f,'-f','null','-'],capture_output=True,text=True).stderr
    x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype='float32')
    s=asr.create_stream();s.accept_waveform(16000,x);asr.decode_stream(s);W=[]
    for k,t in zip(s.result.tokens,s.result.timestamps):
        if k.startswith((' ','▁')) or not W:W.append([k.strip(' ▁'),t])
        else:W[-1][0]+=k
    tl=json.load(open(f'out/{n}.tl.json'));C=[w for l in tl['lines'].values() for w in l['words']]
    m=difflib.SequenceMatcher(None,[nm(w[0]) for w in C],[nm(w[0]) for w in W],autojunk=False);d=[W[b.b+k][1]-C[b.a+k][1] for b in m.get_matching_blocks() for k in range(b.size)]
    l=sp.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-vf','freezedetect=n=0.0005:d=1.2,blackdetect=d=0.2','-f','null','-'],capture_output=True,text=True).stderr
    I=re.findall(r'I:\s+(-?[\d.]+) LUFS',l)[-1];P=re.findall(r'Peak:\s+(-?[\d.]+)',l)[-1]
    pr=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-of','json',f],capture_output=True,text=True).stdout)['streams']
    print(n,'decode',e.strip()[:80] or 'ok',[(q['codec_name'],q.get('width'),q.get('height'),q['duration'][:6]) for q in pr],f'words heard {len(d)}/{len(C)} offset median {np.median(d):+.2f}s max {max(map(abs,d)):.2f}s LUFS {I} peak {P} freeze {len(re.findall("freeze_start",l))} black {len(re.findall("black_start",l))}')
    D=tl['dur'];sp.run(['ffmpeg','-y','-v','error','-i',f,'-vf',f'fps=24/{D},scale=270:-1,tile=8x3','-frames:v','1',f'out/{n}_qc.jpg'])
