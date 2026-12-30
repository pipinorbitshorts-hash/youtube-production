import json,subprocess,numpy as np
from synth import *
tl=json.load(open('out/wtr.tl.json'));L=tl['lines'];D=tl['dur'];FPS=30
S='/home/user/short/src/'
def t0(i):return 0 if i=='a' else L[i]['t0']-.08
ids=list(L)
def span(i):
    k=ids.index(i);return t0(i),(t0(ids[k+1]) if k+1<len(ids) else D)
# line: [(src, source start, speed, center x, center y, crop height, zoom drift, share)]
P={'a':[('flu',64.15,.85,1030,540,1080,.10,2),('flu',60.3,1,1030,520,850,.06,1.2)],
'b':[('art',1.0,1,940,540,1080,.08,1),('art',4.6,1,900,480,780,.08,1)],
'c':[('mov',55.3,1,520,480,960,.06,1),('mov',59.6,1,500,450,900,.08,1)],
'd':[('art',20.4,1,975,480,900,.14,1),('art',35.3,1,985,520,680,.10,1)],
'e':[('mov',52.0,1,640,470,900,.06,1),('mov',62.0,1,520,440,960,.08,1)],
'f':[('art',7.0,1,930,540,1080,.06,1),('flu',0.4,1,950,665,830,.05,1.3)],
'g':[('flu',55.6,1,1040,540,900,.20,1)],
'h':[('flu',63.0,1,1030,540,1080,.05,1)],
'r':[('flu',64.1,.42,1030,500,900,.12,1)],
'i':[('flu',59.0,1,1030,520,900,.10,1)]}
size={'art':(1920,1080),'mov':(1920,960),'flu':(1920,1080)}
shots=[]
for i in ids:
    a,b=span(i);tot=sum(s[-1] for s in P[i]);t=a
    for s in P[i]:
        e=t+(b-a)*s[-1]/tot;shots.append((t,e,s,i));t=e
files=[]
for n,(a,b,(src,ss,sp,cx,cy,h,z,_),lid) in enumerate(shots):
    N=round(b*FPS)-round(a*FPS);W,H=size[src];w=h*9/16
    x=min(max(cx-w/2,0),W-w);y=min(max(cy-h/2,0),H-h)
    vf=(f"crop={int(w)//2*2}:{h//2*2}:{int(x)}:{int(y)},setpts=(PTS-STARTPTS)/{sp},fps={FPS},"
        f"scale=w='trunc(1080*(1+{z}*n/{N})/2)*2':h=-2:eval=frame:flags=lanczos,crop=1080:1920,unsharp=5:5:0.6,eq=contrast=1.06:saturation=1.12,setsar=1")
    f=f'out/s{n:02d}.mp4';files.append(f)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(ss),'-i',S+src+'.mp4','-an','-vf',vf,'-frames:v',str(N),'-c:v','libx264','-crf','17','-preset','fast',f],check=True)
open('out/list.txt','w').write(''.join(f"file '{f[4:]}'\n" for f in files))
# captions
def ts(t):return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
ev=[]
for i,l in L.items():
    ws=l['words'];groups=[];g=[]
    for w,t in ws:
        g.append((w,t))
        if len(g)==3 or w[-1] in ',.?!' or len(' '.join(x for x,_ in g))>13:groups.append(g);g=[]
    if g:groups.append(g)
    flat=[x for g in groups for x in g];n=0
    for g in groups:
        for k,(w,t) in enumerate(g):
            end=flat[n+1][1] if n+1<len(flat) else l['t1'];n+=1
            txt=' '.join((r'{\c&H00E8FF&}'+x.upper()+r'{\c&HFFFFFF&}') if j==k else x.upper() for j,(x,_) in enumerate(g))
            ev.append(f"Dialogue: 0,{ts(t)},{ts(end)},C,,0,0,0,,{txt}")
a,b=span('r');ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},T,,0,0,0,,SLOW MOTION")
ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},K,,0,0,0,,Footage: NASA")
open('out/c.ass','w').write("""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV
Style: C,Inter ExtraBold,132,&H00FFFFFF,&H00000000,&H80000000,-1,1,9,3,2,50,50,500
Style: T,Inter ExtraBold,54,&H00FFFFFF,&H00000000,&H80000000,-1,1,6,2,8,60,60,230
Style: K,Inter,44,&H50FFFFFF,&H80000000,&H80000000,0,1,2,0,2,40,40,170
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""+'\n'.join(ev))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','out/list.txt','-vf','ass=out/c.ass','-c:v','libx264','-crf','23','-maxrate','5M','-bufsize','10M','-preset','medium','-pix_fmt','yuv420p','out/v.mp4'],check=True)
# sound
M=Mix(D)
v,sr=sf.read('out/wtr.vo.wav');v=resample_poly(v,2,1);M.put(M.vo,v,0,1)
for n,(a,b,s,lid) in enumerate(shots[1:]):M.s(whoosh(.32),max(0,a-.14),.22,(-1)**n*.3)
def splash(t,g,slow=1):
    M.s(thud(.4*slow),t,.55*g);M.s(fizz(.7*slow,900,9000),t,.5*g)
    for k,dt in enumerate((.08,.17,.3,.42)):M.s(pop(.08,500+170*k),t+dt*slow,.25*g,(-1)**k*.5)
splash(max(0,(64.35-64.15)/.85),1)
splash(span('h')[0]+(64.35-63.0),1)
a,b=span('r');splash(a+(64.35-64.1)/.42,.8,2)
for i in 'bcde':M.s(bell(1760,.5),L[i]['t0'],.06)
prog=[(45,MIN),(41,MAJ),(48,MAJ),(43,MAJ)];pat=[[0,None,1,None,2,None,1,None]]
M.song(108,prog,0,D,pat,drums=True,g=.55,hatg=.08)
M.out('wtr','out/v.mp4','out/short.mp4',duck=.4,mg=.45)
print(D,len(shots),[(round(a,2),s[0]) for a,b,s,_ in shots])
