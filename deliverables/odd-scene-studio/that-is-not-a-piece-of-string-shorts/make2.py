# python3 make.py <name>: narrate, check by speech-to-text, cut NASA footage to 9:16, caption, mix.
import sys,subprocess,re,difflib,json,numpy as np,soundfile as sf,sherpa_onnx
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
from videos import V
R='/home/user/rf/';A=R+'asr/sherpa-onnx-whisper-base.en/'
name=sys.argv[1];v=V[name];O=R+'out/'+name+'/';subprocess.run(['mkdir','-p',O],check=True)
k=Kokoro('/root/tts/kokoro-v1.0.onnx','/root/tts/voices-v1.0.bin')
asr=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=A+'base.en-encoder.int8.onnx',decoder=A+'base.en-decoder.int8.onnx',tokens=A+'base.en-tokens.txt')
norm=lambda s:re.sub('[^a-z]','',s.lower())
t=0.1;parts=[];lines=[]
for text,src,mode,cx in v['lines']:
    a,sr=k.create(text,voice='am_michael',speed=1.08,lang='en-us')
    i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-200):i[-1]+1500];a=a/abs(a).max()*.85
    s=asr.create_stream();s.accept_waveform(16000,resample_poly(a,2,3).astype('float32'));asr.decode_stream(s)
    r=difflib.SequenceMatcher(None,norm(text),norm(s.result.text),autojunk=False).ratio()
    print(f'{r:.2f} {text}'+('' if r>.93 else f'  HEARD: {s.result.text}'))
    d=len(a)/sr;parts.append((t,a));lines.append((t,t+d,text,src,mode,cx));t+=d+.18
D=t+.5;buf=np.zeros(int(D*24000)+1)
for t0,a in parts:i=int(t0*24000);buf[i:i+len(a)]+=a
# soft chord pad, made here
x=np.arange(len(buf))/24000;pad=np.zeros_like(buf)
for n,ch in enumerate([(220,261.6,329.6),(174.6,220,261.6),(261.6,329.6,392),(196,246.9,293.7)]*12):
    m=(x>=n*3)&(x<n*3+3);u=x[m]-n*3
    env=np.minimum(1,u/.5)*np.minimum(1,(3-u)/.5)
    for f in ch:pad[m]+=env*np.sin(2*np.pi*f*x[m])*.014
    for j in range(6):
        w=(u>=j*.5)&(u<j*.5+.4);q=u[w]-j*.5;y=pad[m];y[w]+=np.sin(2*np.pi*ch[j%3]*2*q)*np.exp(-q*9)*.04;pad[m]=y
rs=np.random.RandomState(len(name))
for ln in lines[1:]:
    m=int(.25*24000);w=np.convolve(rs.randn(m),np.ones(6)/6,'same')*np.hanning(m)*.07;i=max(0,int((ln[0]-.14)*24000));pad[i:i+m]+=w[:len(pad[i:i+m])]
sf.write(O+'a.wav',np.clip(buf+pad,-.98,.98),24000)
files=[]
for n,(a,b,text,src,mode,cx) in enumerate(lines):
    a=0 if n==0 else a;b=lines[n+1][0] if n+1<len(lines) else D
    N=round(b*30)-round(a*30)
    zoom=f"scale=w='trunc(1080*(1+0.07*{n%2 and 1 or 0}+0.06*n/{N})/2)*2':h=-2:eval=frame:flags=lanczos,crop=1080:1920"
    if mode=='full':  # fill the screen
        vf=f"crop=ih*9/16:ih:(iw-ow)*{cx}:0,scale=1080:1920,fps=30,{zoom},unsharp=5:5:0.5"
    else:             # near-square crop over a blurred copy
        vf=(f"fps=30,split[p][q];[p]crop=ih*9/16:ih,scale=270:480,boxblur=10:2,scale=1080:1920,eq=brightness=-0.18[bg];"
            f"[q]crop=ih*{mode}:ih:(iw-ow)*{cx}:0,scale=1080:-2:flags=lanczos,unsharp=5:5:0.5[fg];[bg][fg]overlay=0:(H-h)/2")
    f=f'{O}s{n:02d}.mp4';files.append(f)
    subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-ss',str(src),'-i',f"{R}src/{v['src']}.mp4",'-an','-filter_complex',vf+',setsar=1','-frames:v',str(N),'-c:v','libx264','-crf','17','-preset','fast',f],check=True)
open(O+'list.txt','w').write(''.join(f"file '{f}'\n" for f in files))
def ts(t):return f"0:{int(t//60):02d}:{t%60:05.2f}"
ev=[]
for a,b,text,*_ in lines:
    g=[];groups=[]
    for w in text.split():
        g.append(w)
        if len(g)==3 or w[-1] in ',.?!' or len(' '.join(g))>13:groups.append(g);g=[]
    if g:groups.append(g)
    tot=sum(len(' '.join(g))+2 for g in groups);c=a
    for g in groups:
        e=c+(b-a)*(len(' '.join(g))+2)/tot
        ev.append(f"Dialogue: 0,{ts(c)},{ts(e)},C,,0,0,0,,{' '.join(g).upper()}");c=e
ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},K,,0,0,0,,{v['credit']}")
ev.append(f"Dialogue: 1,{ts(0)},{ts(3.2)},H,,0,0,0,,{v['hook']}")
MV=420 if v['lines'][0][2]=='full' else 290
open(O+'c.ass','w').write("""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV
Style: C,Inter ExtraBold,96,&H00FFFFFF,&H00000000,&H80000000,-1,1,8,3,2,60,60,{MV}
Style: K,Inter,40,&H40FFFFFF,&H80000000,&H80000000,0,1,2,0,8,40,40,110
Style: H,Inter ExtraBold,104,&H0000F0FF,&H00000000,&H80000000,-1,1,9,3,8,60,60,230
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
""".replace('{MV}',str(MV))+'\n'.join(ev))
out=O+name+'.mp4'
subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-f','concat','-safe','0','-i',O+'list.txt','-i',O+'a.wav','-vf',f'ass={O}c.ass','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-c:v','libx264','-crf','22','-maxrate','7M','-bufsize','14M','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest',out],check=True)
subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',out,'-vf',f'fps=20/{D},scale=216:384,tile=10x2','-frames:v','1',O+'sheet.jpg'],check=True)
subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-ss','1','-i',out,'-frames:v','1',O+'thumb.jpg'],check=True)
print('duration',round(D,2),out)
