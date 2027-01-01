import json,os,subprocess,sys,numpy as np,soundfile as sf
sys.path.insert(0,'lib')
from synth import *
from kokoro_onnx import Kokoro
k=Kokoro(os.path.expanduser('~/tts/kokoro-v1.0.onnx'),os.path.expanduser('~/tts/voices-v1.0.bin'))
FPS=30
DIM=[0,3,6]
# crop boxes (x,y,w,h) in source pixels
FULL=(240,0,1440,1080);OLD=(250,40,1420,1000);SUN=(420,0,1080,1080);FL=(500,0,960,960);WIDE=(360,0,1200,1000);YO=(400,0,1120,690)
V={
'screws':dict(ch='Orbit Repair Live',top='111 SCREWS\\NIN SPACE',credit='NASA Goddard, Hubble Tool Time',prog=[(45,MIN),(41,MAJ),(48,MAJ),(43,MAJ)],
 lines=[('To fix this camera, an astronaut had to remove one hundred and eleven screws.',[('sm4b',148.2,WIDE),('sm4b',204.3,WIDE)]),
 ('In space. Wearing gloves like oven mitts.',[('sm4b',151.0,WIDE),('sm4b',236.0,OLD)]),
 ('The Hubble instrument was never designed to be opened up there.',[('sm4b',50.0,FULL),('sm4b',56.5,FULL)]),
 ('Lose one screw, and it could float into the telescope.',[('sm4b',160.5,OLD),('sm4b',206.0,WIDE)]),
 ('So engineers built a plate that trapped every single screw.',[('sm4b',164.0,OLD),('sm4b',200.0,FULL)]),
 ('In two thousand nine, Mike Massimino took them out one by one.',[('sm4b',242.0,OLD),('sm4b',247.0,OLD)]),
 ("And why be so careful? Listen to NASA's own team.",[('sm4b',236.5,OLD)])],
 orig=('sm4b',4.38,12.25,"you don't want to cut your glove, because then the oxygen will leak out, and then you die. So that's a bad day.",(240,0,1440,1080)),
 title="111 Screws, Space Gloves, No Dropping Any 🔩 #Shorts",
 desc="In May 2009, on the last Hubble servicing mission, astronaut Mike Massimino removed 111 tiny screws to repair the Space Telescope Imaging Spectrograph. The closing line is the original audio from NASA's Hubble Tool Time.\n\nFootage: NASA Goddard. Narration is a computer voice. This video is not made or endorsed by NASA.",tags='nasa,hubble,spacewalk,astronaut,space'),
'mirror':dict(ch='Orbit Repair Live',top='THE TELESCOPE\\NWAS BLURRY',credit='NASA Goddard, Hubble Tool Time',prog=[(50,MIN),(46,MAJ),(53,MAJ),(48,MAJ)],
 lines=[('NASA launched a giant space telescope, and the pictures came back blurry.',[('sm1',49.5,OLD),('sm1',40.0,FULL)]),
 ('The mirror was the wrong shape.',[('sm1',70.6,OLD)]),
 ('Too flat at the edge, by about one fiftieth of a human hair.',[('sm1',73.0,OLD),('sm1',75.5,OLD)]),
 ('That was enough to ruin the science.',[('sm1',41.0,FULL)]),
 ('You cannot bring Hubble down to the shop. So the shop went up.',[('sm1',78.5,OLD),('sm1',86.5,OLD)]),
 ('In nineteen ninety three, astronauts made five spacewalks.',[('sm1',140.8,OLD),('sm1',164.5,OLD),('sm1',180.5,OLD)]),
 ('They added corrective optics. Basically, glasses for a telescope.',[('sm1',211.5,OLD),('sm1',166.5,OLD)]),
 ('And every move was made in thick, stiff gloves.',[('sm1',182.0,OLD),('sm1',213.5,OLD)]),
 ('After the repair, the pictures came back sharp.',[('sm1',95.0,(660,80,1000,720)),('sm1',97.0,(660,80,1000,720))]),
 ('Hubble went from a famous mistake to a famous telescope.',[('sm1',49.0,OLD),('sm1',227.5,OLD)]),
 ('All because',[('sm1',42.0,FULL)])],
 title="Hubble Launched Blurry. Then Astronauts Went Up 🔭 #Shorts",
 desc="Hubble's mirror was too flat at the edge by a tiny fraction of a hair's width. In 1993, astronauts installed corrective optics during five spacewalks.\n\nFootage: NASA Goddard, Hubble Tool Time. Narration is a computer voice. This video is not made or endorsed by NASA.",tags='nasa,hubble,spacewalk,telescope,space'),
'yoyo':dict(ch='Kitchen Physics',top='YO-YO\\NIN SPACE',credit='NASA, filmed on the space station',prog=[(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)],
 lines=[('What does a yo-yo do with no up and no down?',[('spin',135.3,YO),('spin',138.0,YO)]),
 ('Astronaut Sultan Alneyadi swings it, and it circles his hand.',[('spin',141.0,YO),('spin',144.0,YO)]),
 ('The string is pulling it inward the whole time.',[('spin',147.0,YO)]),
 ('Let go of the string, and it does not keep circling.',[('spin',150.0,YO),('spin',153.0,YO)]),
 ('It flies off in a straight line.',[('spin',154.5,YO)]),
 ('With nothing pulling on it, it just keeps going.',[('spin',156.0,YO),('spin',158.5,YO)]),
 ('Now watch what happens when the string gets shorter.',[('spin',165.0,YO),('spin',169.0,YO)]),
 ('It speeds up. Smaller circle, faster spin.',[('spin',173.0,YO),('spin',177.0,YO)]),
 ('Give it more string, and it slows down again.',[('spin',214.0,YO),('spin',218.0,YO)]),
 ('Figure skaters do this when they pull their arms in.',[('spin',192.0,YO),('spin',195.0,YO)]),
 ('Physicists call it angular momentum.',[('spin',180.0,YO),('spin',186.0,YO)]),
 ('So try this question:',[('spin',136.5,YO)])],
 title="A Yo-Yo in Space Shows a Skater's Secret 🪀 #Shorts",
 desc="On the International Space Station, astronaut Sultan Alneyadi shows why a spinning object speeds up when its circle gets smaller.\n\nFootage: NASA STEMonstrations. Narration is a computer voice. This video is not made or endorsed by NASA.",tags='nasa,physics,science,space,yoyo'),
'bite':dict(ch='Odd Scene Studio',top='WHAT BIT\\NTHE SUN?',credit='NASA Solar Dynamics Observatory, false color',prog=[(45,MIN),(44,DIM),(45,MIN),(41,MAJ)],
 lines=[('Something just took a bite out of the Sun.',[('eclipse',1.3,SUN),('eclipse',3.0,SUN)]),
 ('It is perfectly round, and completely black.',[('eclipse',4.2,SUN),('eclipse',6.0,SUN)]),
 ('It is not a hole, and it is not a glitch.',[('eclipse',15.0,SUN),('eclipse',17.0,SUN)]),
 ('Make your guess before it leaves.',[('eclipse',18.5,SUN),('eclipse',20.0,SUN)]),
 ('Three. Two. One.',[('eclipse',27.0,SUN)]),
 ('It is our own Moon.',[('eclipse',29.5,SUN)]),
 ('A NASA spacecraft watched it pass in front of the Sun.',[('eclipse',31.5,SUN),('eclipse',33.5,SUN)]),
 ('The edge looks razor sharp because the Moon has no air.',[('eclipse',35.0,SUN),('eclipse',37.0,SUN)]),
 ('Nobody on Earth saw this one.',[('eclipse',38.0,SUN)]),
 ('Only the spacecraft was lined up just right.',[('eclipse',8.0,SUN),('eclipse',24.0,SUN)]),
 ('This happened in January of two thousand fourteen.',[('eclipse',2.0,SUN),('eclipse',5.0,SUN)]),
 ('Two and a half hours, squeezed into seconds. Then look,',[('eclipse',14.5,SUN),('eclipse',16.5,SUN)])],
 title="Something Took a Bite Out of the Sun 🌑 #Shorts",
 desc="NASA's Solar Dynamics Observatory saw the Moon cross the Sun on January 30, 2014. Colors are false color ultraviolet, and the footage is a time lapse.\n\nFootage: NASA SDO. Narration is a computer voice. This video is not made or endorsed by NASA.",tags='nasa,sun,moon,eclipse,space'),
'fire':dict(ch='Odd Scene Studio',top='THE SUN\\NTHREW THIS',credit='NASA Solar Dynamics Observatory, false color',prog=[(53,(0,4,7,11)),(57,(0,3,7,10)),(50,(0,3,7,10)),(55,MAJ)],
 lines=[('Watch the left side of the Sun.',[('flare',23.5,FL),('flare',29.8,FL)]),
 ('That red ribbon is solar material being thrown into space.',[('flare',24.5,FL),('flare',31.0,FL)]),
 ('The bright flash underneath it is a solar flare.',[('flare',29.5,FL),('flare',30.5,FL)]),
 ('This all happened about ninety three million miles away.',[('flare',25.5,FL),('flare',32.5,FL)]),
 ('This was filmed on July eighth, two thousand fourteen.',[('flare',13.8,FULL),('flare',16.0,FULL)]),
 ('Each color is a different kind of ultraviolet light.',[('flare',5.6,FL),('flare',8.3,FL),('flare',11.0,FL)]),
 ('A NASA spacecraft was watching the whole time.',[('flare',20.5,FL),('flare',27.0,FL)]),
 ('Your eyes could never see it like this.',[('flare',19.5,FL)]),
 ('After it left the Sun, it became a giant cloud,',[('flare',32.0,FL),('flare',34.0,FL)]),
 ('and that cloud was headed toward Mars.',[('flare',37.0,FL),('flare',38.5,FL)]),
 ('Now play it again, and',[('flare',22.0,FL)])],
 title="The Sun Threw Something Toward Mars ☀️ #Shorts",
 desc="A solar flare and eruption on July 8, 2014, seen by NASA's Solar Dynamics Observatory. The material became a coronal mass ejection headed toward Mars. Colors are false color ultraviolet.\n\nFootage: NASA SDO and Goddard. Narration is a computer voice. This video is not made or endorsed by NASA.",tags='nasa,sun,solarflare,mars,space'),
}
def ts(t):return f"0:{int(t//60):02d}:{t%60:05.2f}"
def caps(text,a,b,ev):
    ws=text.split();g=[]
    for w in ws:
        if g and len(g[-1])<3 and len(' '.join(g[-1]+[w]))<=15 and g[-1][-1][-1] not in ',.?!':g[-1].append(w)
        else:g.append([w])
    L=[len(w)+2 for w in ws];tot=sum(L);t=a;n=0
    for gr in g:
        for j,w in enumerate(gr):
            e=t+(b-a)*L[n]/tot
            txt=' '.join((r'{\c&H00E8FF&}'+x.upper()+r'{\c&HFFFFFF&}') if i==j else x.upper() for i,x in enumerate(gr))
            ev.append(f"Dialogue: 0,{ts(t)},{ts(e)},C,,0,0,0,,{txt}");t=e;n+=1
for key in sys.argv[1:]:
    S=V[key];shots=[];ev=[];vo=[];t=0.0
    for text,sh in S['lines']:
        x,sr=k.create(text,voice='am_michael',speed=1.02,lang='en-us');i=np.where(abs(x)>.01)[0];x=x[max(0,i[0]-200):i[-1]+2000];d=len(x)/sr+.14
        vo.append((t+.04,resample_poly(x,2,1),text));caps(text,t+.04,t+d-.06,ev)
        for n,s in enumerate(sh):shots.append((t+d*n/len(sh),t+d*(n+1)/len(sh),*s))
        t+=d
    orig=None
    if S.get('orig'):
        src,a,b,text,box=S['orig'];d=b-a;orig=(t,src,a,b);shots.append((t,t+d,src,a,box));caps(text,t,t+d,ev);t+=d
    D=round(t*FPS)/FPS;files=[]
    for n,(a,b,src,ss,(x,y,w,h)) in enumerate(shots):
        N=round(b*FPS)-round(a*FPS);fh=int(1080*h/w/2)*2;z=.06
        vf=(f"fps={FPS},split[a][b];[a]crop={w}:{h}:{x}:{y},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.16[bg];"
            f"[b]crop={w}:{h}:{x}:{y},scale=w='trunc(1080*(1+{z}*n/{N})/2)*2':h=-2:eval=frame:flags=lanczos,crop=1080:{fh},unsharp=5:5:0.5[fg];"
            f"[bg][fg]overlay=0:{max(480,960-fh//2)},setsar=1,format=yuv420p")
        f=f'out/{key}_{n:02d}.mp4';files.append(f)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(ss),'-i',src+'.mp4','-an','-filter_complex',vf,'-frames:v',str(N),'-c:v','libx264','-crf','17','-preset','veryfast',f],check=True)
    open(f'out/{key}.list','w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in files))
    ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},T,,0,0,0,,{S['top']}")
    ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},K,,0,0,0,,Footage: {S['credit']}")
    open(f'out/{key}.ass','w').write("""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV
Style: C,Inter ExtraBold,100,&H00FFFFFF,&H00000000,&H80000000,-1,1,8,3,2,60,60,400
Style: T,Inter ExtraBold,108,&H0000E8FF,&H00000000,&H80000000,-1,1,8,3,8,40,40,190
Style: K,Inter,34,&H40FFFFFF,&H80000000,&H80000000,0,1,2,0,2,40,40,240
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""+'\n'.join(ev))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'out/{key}.list','-vf',f'ass=out/{key}.ass','-c:v','libx264','-crf','21','-maxrate','6M','-bufsize','12M','-preset','medium','-pix_fmt','yuv420p',f'out/{key}_v.mp4'],check=True)
    M=Mix(D)
    for at,x,_ in vo:M.put(M.vo,x/abs(x).max(),at,.8)
    if orig:
        at,src,a,b=orig
        o=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-ss',str(a),'-to',str(b),'-i',src+'.mp4','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
        M.put(M.vo,o/abs(o).max(),at,.85)
    for n,(a,b,*_) in enumerate(shots[1:]):
        if n%2==0:M.s(whoosh(.3),max(0,a-.13),.16,(-1)**n*.3)
    M.s(thud(.5),0,.5)
    M.song(96,S['prog'],0,D,[[0,None,1,None,2,None,1,None]],drums=False,g=.5,hatg=.05)
    M.out(key,f'out/{key}_v.mp4',f'out/{key}.mp4',duck=.4,mg=.4)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','1.2','-i',f'out/{key}.mp4','-frames:v','1','-q:v','2',f'out/{key}.jpg'],check=True)
    d=f'pkg/{key}';os.makedirs(d,exist_ok=True)
    open(d+'/description.txt','w').write(S['desc']+'\n')
    open(d+'/script.md','w').write('# Script\n\n'+'\n'.join(l for l,_ in S['lines'])+(f"\n\nOriginal audio: {S['orig'][3]}" if orig else '')+'\n\n# Footage (source file, start second)\n\n'+'\n'.join(f'- {s[2]} at {s[3]:.1f}' for s in shots)+'\n')
    json.dump(dict(ch=S['ch'],title=S['title'],tags=S['tags']),open(d+'/meta.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{key}.mp4','-vf',f'fps=12/{D},scale=240:-2,tile=6x2','-frames:v','1',f'out/{key}_sheet.jpg'],check=True)
    print(key,round(D,1),len(shots))
