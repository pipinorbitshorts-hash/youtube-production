import sys,importlib,subprocess,os
from multiprocessing import Process
MOD=sys.argv[1];NP=4
def fr(S):
    import eng
    L=[];T=0.;ends=[]
    for s in S:ends.append((T,T+s.t,s));T+=s.t
    return ends,int(T*eng.FPS)
def work(w,NP=NP,tag=''):
    import eng,skia
    S=importlib.import_module(MOD).build();E,N=fr(S);a,b=N*w//NP,N*(w+1)//NP;sf=skia.Surface(1920,1080)
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgra','-s','1920x1080','-r',str(eng.FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-threads','1',f'out/{MOD}_{tag}{w}.mp4'],stdin=subprocess.PIPE)
    import numpy as np;buf=np.zeros((1080,1920,4),np.uint8);info=skia.ImageInfo.Make(1920,1080,skia.kBGRA_8888_ColorType,skia.kPremul_AlphaType)
    for i in range(a,b):
        t=i/eng.FPS;q=next((e for e in E if e[0]<=t<e[1]),E[-1]);eng.draw(q[2],t-q[0],sf);sf.readPixels(info,buf,1920*4,0,0);p.stdin.write(buf.tobytes())
        if (i-a)%600==0:open(f'out/{MOD}_{tag}{w}.prog','w').write(f'{i-a}/{b-a}')
    p.stdin.close();p.wait();open(f'out/{MOD}_{tag}{w}.prog','w').write('done')
if __name__=='__main__':
    if len(sys.argv)>2: # redo one quarter: render.py <mod> <quarter>, split over 4 processes
        q=int(sys.argv[2]);P=[Process(target=work,args=(q*4+w,16,'r')) for w in range(4)];[p.start() for p in P];[p.join() for p in P];assert all(p.exitcode==0 for p in P);open(f'out/{MOD}.txt','w').write(''.join(''.join(f"file '{MOD}_r{q*4+k}.mp4'\n" for k in range(4)) if w==q else f"file '{MOD}_{w}.mp4'\n" for w in range(4)));print('rendered');sys.exit()
    P=[Process(target=work,args=(w,)) for w in range(NP)];[p.start() for p in P];[p.join() for p in P]
    assert all(p.exitcode==0 for p in P);open(f'out/{MOD}.txt','w').write(''.join(f"file '{MOD}_{w}.mp4'\n" for w in range(NP)));print('rendered')
