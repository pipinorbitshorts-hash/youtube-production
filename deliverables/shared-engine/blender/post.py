"""Captions + original synthesized audio + encode. Usage: make(name, frames_dir, dur, caps, build_audio)"""
import numpy as np, subprocess, os, glob
from PIL import Image, ImageDraw, ImageFont
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR=44100
FONT='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
class Mix:
    def __init__(s,dur): s.n=int(dur*SR); s.b=np.zeros((s.n,2)); s.r=np.random.default_rng(7)
    def add(s,t,x,g=1,pan=0):
        i=int(t*SR)
        if i>=s.n or i<0: return
        x=x[:s.n-i]; s.b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.2; s.b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.2
def T(d): return np.arange(int(d*SR))/SR
def env(d,a=.005,k=5): t=T(d); return np.minimum(1,t/a)*np.exp(-k*t/d)*np.minimum(1,(d-t)/.01)
def filt(x,lo=None,hi=None):
    if lo and hi: s=butter(2,[lo,hi],'band',fs=SR,output='sos')
    elif lo: s=butter(2,lo,'high',fs=SR,output='sos')
    else: s=butter(2,hi,'low',fs=SR,output='sos')
    return sosfilt(s,x)
R=np.random.default_rng(3)
def nz(d): return R.standard_normal(int(d*SR))
def hz(m): return 440*2**((m-69)/12)
def sweep(f0,f1,d,k=4,sq=0):
    t=T(d); f=f0*(f1/f0)**(t/d); p=2*np.pi*np.cumsum(f)/SR; x=np.sin(p); 
    if sq: x=np.tanh(x*sq)
    return x*env(d,k=k)
def pluck(m,d=.6): t=T(d);f=hz(m); return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-6*t)+.15*np.sin(6*np.pi*f*t)*np.exp(-12*t))*env(d,k=6)
def bell(m,d=1.4): t=T(d);f=hz(m); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-k*t) for r,a,k in ((1,1,3),(2.76,.4,5),(5.4,.2,9)))*np.minimum(1,(d-t)/.05)
def pad(ms,d,a=.6,cut=900):
    t=T(d); x=sum(np.sin(2*np.pi*hz(m)*(1+dt)*t+m)+.35*np.sin(4*np.pi*hz(m)*(1-dt)*t) for m in ms for dt in (-.002,.0025)); return filt(x,hi=cut)*np.minimum(1,t/a)*np.minimum(1,(d-t)/a)/len(ms)/2
def bass(m,d=.35): t=T(d); return np.tanh(1.6*np.sin(2*np.pi*hz(m)*t))*env(d,k=4)
def kick(): return sweep(130,42,.22,5)
def hat(): return filt(nz(.05),lo=7000)*env(.05,.001,6)
def snap(): return filt(nz(.12),1200,4200)*env(.12,.001,7)
def thud(): return sweep(110,45,.28,6)+.3*filt(nz(.28),hi=500)*env(.28,k=9)
def click(): return filt(nz(.03),2000,6000)*env(.03,.0005,6)+.5*sweep(900,500,.03)
def zap(d=.5): x=nz(d)*(R.random(int(d*SR))>.985)*6; return (filt(x,lo=1500)+.4*np.sign(np.sin(2*np.pi*60*T(d)))*filt(nz(d),2000,7000)*.6)*env(d,.002,4)
def poof(d=.6): return filt(nz(d),hi=900)*env(d,.01,5)*1.6
def whoosh(d=.6,lo=300,hi=1800): t=T(d); return filt(nz(d),lo,hi)*np.sin(np.pi*t/d)**2
def blip(f=880,d=.09): t=T(d); return np.sin(2*np.pi*f*t)*env(d,.002,4)
def boing(d=.4): t=T(d); return np.sin(2*np.pi*(220*t+18*np.sin(2*np.pi*9*t)*np.exp(-5*t)))*env(d,k=5)
def finish(m,path,duck=None):
    b=m.b.copy(); d=int(.043*SR)      # small room reverb
    for g,k in ((.16,1),(.10,2.3),(.06,3.9)):
        q=int(d*k); b[q:,0]+=g*m.b[:-q,1]; b[q:,1]+=g*m.b[:-q,0]
    b=np.tanh(b/np.max(np.abs(b))*1.5); b*=.89/np.max(np.abs(b)); wavfile.write(path,SR,(b*32767).astype(np.int16))
def fnt(s): return ImageFont.truetype(FONT,s)
def cap_img(txt,hi=(),y=300,size=76,W=1080,H=1920):
    im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im); f=fnt(size); lines=txt.split('\n')
    while max(d.textlength(l,font=f) for l in lines)>W-130: size-=2; f=fnt(size)
    for i,l in enumerate(lines):
        x=(W-d.textlength(l,font=f))/2; yy=y+i*size*1.16
        for w in l.split(' '):
            c='#ffd93b' if w.strip('.,!?…').lower() in hi else 'white'
            d.text((x+3,yy+6),w,font=f,fill=(0,0,0,150),stroke_width=9,stroke_fill=(0,0,0,150)); d.text((x,yy),w,font=f,fill=c,stroke_width=7,stroke_fill='#10131a'); x+=d.textlength(w+' ',font=f)
    return im
def srt(caps,path):
    ts=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,int(t)%60,round(t%1*1000)%1000)
    open(path,'w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{c[0]}\n" for i,(a,b,*c) in enumerate(caps)))
def make(name,frames,dur,caps,audio,outdir,y=230,thumb=None):
    os.makedirs(outdir,exist_ok=True); m=Mix(dur); audio(m); wav=f'{outdir}/{name}.wav'; finish(m,wav); srt(caps,f'{outdir}/{name}.srt')
    imgs=[(a,b,cap_img(c[0],c[1] if len(c)>1 else (),y)) for a,b,*c in caps]
    out=f'{outdir}/{name}.mp4'; n=int(dur*24)
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-i',wav,'-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
    for i in range(n):
        t=i/24; im=Image.open(f'{frames}/{i:05d}.png').convert('RGB').resize((1080,1920),Image.LANCZOS)
        for a,b,c in imgs:
            if a<=t<b:
                k=min(1,(t-a)/.12); s=.86+.14*k
                if s<.999: q=c.resize((int(1080*s),int(1920*s)),Image.BILINEAR); im.paste(q,(int(540-540*s),int((y+60)*(1-s))),q)
                else: im.paste(c,(0,0),c)
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait(); os.remove(wav)
    if thumb:
        t,txt,hi=thumb; im=Image.open(f'{frames}/{int(t*24):05d}.png').convert('RGB').resize((1080,1920),Image.LANCZOS); c=cap_img(txt,hi,y,size=118); im.paste(c,(0,0),c); im.save(f'{outdir}/{name}-thumbnail.jpg',quality=92)
    print(out)
