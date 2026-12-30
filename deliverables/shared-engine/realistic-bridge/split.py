"""cut.js ending: the whole picture is sliced in two and slides open on the first frame, so it loops"""
import subprocess as sp,numpy as np
from PIL import Image,ImageFilter,ImageDraw
V='out/cut_video.mp4';FT=5*5.5-1.75;T0=FT+2.45;W,H=1080,1920;n0=round(T0*24)
r=sp.Popen(['ffmpeg','-v','error','-i',V,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=sp.PIPE);w=sp.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','out/cut_v2.mp4'],stdin=sp.PIPE)
i=0;first=None;hold=None
while True:
    b=r.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    im=Image.frombytes('RGB',(W,H),b)
    if i==0: first=im
    if i>=n0:
        if hold is None: hold=im
        t=(i-n0)/24;k=min(1,max(0,(t-.22)/1.0));k=k*k*(3-2*k);dx=int(8*min(1,t/.08)+600*k);ang=3.2*k
        S=first.resize((int(W*(1.06-.06*k)),)*1+(int(H*(1.06-.06*k)),)).crop((0,0,W,H)) if False else first.copy()
        if k<1:
            for s in(-1,1):
                L=Image.new('RGBA',(W,H));p=hold.crop((0,0,540,H) if s<0 else (540,0,W,H)).convert('RGBA');L.paste(p,(0 if s<0 else 540,0));d=ImageDraw.Draw(L);x=536 if s<0 else 540;d.rectangle((x,0,x+4,H),fill=(255,250,240,255))
                L=L.rotate(-s*ang,center=(540,H),resample=Image.BICUBIC);m=L.split()[3].filter(ImageFilter.GaussianBlur(26));sh=Image.new('RGBA',(W,H),(0,0,0,0));sh.putalpha(m.point(lambda v:int(v*.55)));S.paste(sh,(s*dx,10),sh);S.paste(L,(s*dx,0),L)
        im=S
    w.stdin.write(im.tobytes());i+=1
w.stdin.close();w.wait();import os;os.replace('out/cut_v2.mp4',V);print(i)
