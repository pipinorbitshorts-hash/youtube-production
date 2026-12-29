# join chapters into one long MP4: exact-length audio, one loudness pass
import os,subprocess as sp,json,numpy as np,soundfile as sf
P=os.environ.get('PRE','sub');F={'sub':'subathon','rec':'record'}[P]
n=[f'{P}{i:02d}' for i in range(1,13)];o=sf.SoundFile(f'out/{F}.wav','w',48000,2,'PCM_16');off=0;lines={};k=0;ch=[]
for x in n:
    tl=json.load(open(f'out/{x}.tl.json'));f=round(tl['dur']*30);N=f*1600;a,_=sf.read(f'out/{x}.wav');b=np.zeros((N,2));b[:min(N,len(a))]=a[:N];o.write(b);ch.append(off)
    for i,l in tl['lines'].items():lines[i]={'t0':l['t0']+off,'t1':l['t1']+off,'cap':True,'words':[[w,t+off] for w,t in l['words']]}
    off+=f/30
o.close();json.dump({'dur':off,'lines':lines},open(f'out/{F}.tl.json','w'));json.dump(ch,open(f'out/{F}.ch.json','w'))
open(f'out/{F}.txt','w').write('\n'.join(f"file '{x}_small.mp4'" for x in n))
sp.run(f'ffmpeg -y -v error -f concat -i out/{F}.txt -i out/{F}.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-2:LRA=11,aresample=48000,alimiter=limit=0.68:level=false -ar 48000 -c:a aac -b:a 160k -movflags +faststart -shortest out/{F}_final.mp4',shell=True,check=True);print('joined',off)
