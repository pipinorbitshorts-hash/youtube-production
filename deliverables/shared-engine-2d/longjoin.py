# join chapters into one long MP4: exact-length audio, one loudness pass
import subprocess as sp,json,numpy as np,soundfile as sf
n=[f'sub{i:02d}' for i in range(1,13)];o=sf.SoundFile('out/subathon.wav','w',48000,2,'PCM_16');off=0;lines={};k=0;ch=[]
for x in n:
    tl=json.load(open(f'out/{x}.tl.json'));f=round(tl['dur']*30);N=f*1600;a,_=sf.read(f'out/{x}.wav');b=np.zeros((N,2));b[:min(N,len(a))]=a[:N];o.write(b);ch.append(off)
    for i,l in tl['lines'].items():lines[i]={'t0':l['t0']+off,'t1':l['t1']+off,'cap':True,'words':[[w,t+off] for w,t in l['words']]}
    off+=f/30
o.close();json.dump({'dur':off,'lines':lines},open('out/subathon.tl.json','w'));json.dump(ch,open('out/subathon.ch.json','w'))
open('out/subathon.txt','w').write('\n'.join(f"file '{x}_small.mp4'" for x in n))
sp.run('ffmpeg -y -v error -f concat -i out/subathon.txt -i out/subathon.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-2:LRA=11,aresample=48000,alimiter=limit=0.68:level=false -ar 48000 -c:a aac -b:a 160k -movflags +faststart -shortest out/subathon_final.mp4',shell=True,check=True);print('joined',off)
