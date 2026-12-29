# opens the finished MP4: full decode, loudness, narration timing vs. captions, contact sheet from the MP4 itself
import sys,json,subprocess as sp,numpy as np,soundfile as sf
from scipy.signal import resample_poly,fftconvolve
for n in sys.argv[1:]:
    f=f'out/{n}_final.mp4'
    e=sp.run(['ffmpeg','-v','error','-i',f,'-f','null','-'],capture_output=True,text=True).stderr
    p=json.loads(sp.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,duration,r_frame_rate','-of','json',f],capture_output=True,text=True).stdout)['streams']
    l=sp.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1]
    lu=[x.split(':')[1].strip() for x in l.splitlines() if x.strip().startswith(('I:','Peak:'))]
    sp.run(['ffmpeg','-y','-v','error','-i',f,'-ac','1','-ar','24000',f'/tmp/{n}.wav']);a,sr=sf.read(f'/tmp/{n}.wav');T=json.load(open(f'tl/{n}.json'));off=[]
    for i,x in T['L'].items():
        v,_=sf.read(f'vo/{n}_{i}.wav');s=max(0,int((x['t0']-.4)*sr));w=a[s:s+len(v)+int(.8*sr)];c=fftconvolve(w,v[::-1],'valid');off.append((s+int(np.argmax(c)))/sr-x['t0'])
    D=float(p[0]['duration']);k=15;ts=[D*(i+.35)/k for i in range(k-1)]+[D-.06]
    for i,t in enumerate(ts):sp.run(['ffmpeg','-y','-v','error','-ss',f'{t:.2f}','-i',f,'-frames:v','1','-vf','scale=288:-1',f'/tmp/{n}_{i:02d}.jpg'])
    sp.run(['ffmpeg','-y','-v','error','-i',f'/tmp/{n}_%02d.jpg','-vf','tile=8x2',f'out/{n}_qc.jpg'])
    print(n,'decode errors:',repr(e[:100]),[(q['codec_name'],q.get('width'),q.get('height'),q['duration'],q['nb_frames']) for q in p],'LUFS/peak',lu,'max narration offset ms',round(1000*max(map(abs,off)),1))
