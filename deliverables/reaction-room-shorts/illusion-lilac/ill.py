import sys,os,subprocess,json,numpy as np
args=sys.argv[1:];sys.argv=['x'];exec(open('make.py').read());from PIL import Image,ImageDraw,ImageFilter
S=dict(
feet=dict(top='WHO IS\\NWINNING?',lines=["Quick, who is winning?","Yellow jumps ahead, but then blue answers back.","So one of them has to reach the flag first.","Lock in your color now. Three, two, one.","A tie? But you saw them take turns.","Now watch what happens without the stripes.","Same speed the whole time. So why were they racing?","On dark stripes, yellow stands out. On white stripes, it almost fades.","Dark blue does the opposite, so your brain thinks they take turns.","Look again. Quick, who is winning?"],
 title="Which Block Is Winning? Look Closely 👀 #Shorts",tags='illusion,opticalillusion,puzzle,brain',desc="The stepping feet illusion: a yellow block and a dark blue block move at exactly the same speed, but over stripes they seem to take turns. Animation made for this channel. Narration is a computer voice."),
lilac=dict(top='SEE THE\\nGREEN DOT?',lines=["Stare at the cross, right now.","A dot seems to run around the ring. What color is it?","Keep your eyes still, because the pink ones may start to vanish.","Do not move. Keep staring at the middle.","Ten more seconds can make it stronger.","Guess the runner's color.","There is no runner. It is an empty space.","Your eyes painted it green. It can work differently for different people.","Do not believe me? Stare at the cross, right now."],
 title="A Green Dot Will Appear. It Isn't There 🟢 #Shorts",tags='illusion,opticalillusion,eyes,brain',desc="The lilac chaser illusion: a gap moving around a ring of pink dots can look green, and the pink dots may fade while you stare at the center. Effects vary from person to person. Animation made for this channel. Narration is a computer voice."))
for key in args:
    s=S[key];t=0;st=[];vo=[];ev=[]
    for text in s['lines']:
        x,sr=k.create(text,voice='am_michael',speed=1.0,lang='en-us');i=np.where(abs(x)>.01)[0];x=x[max(0,i[0]-200):i[-1]+2000]
        d=len(x)/sr+.3
        if key=='lilac' and text.startswith('Do not move'):d+=3.5
        if key=='feet' and text.startswith('Lock'):d+=.6
        st.append((t,t+d));vo.append((t+.05,resample_poly(x,2,1)));caps(text,t+.05,t+len(x)/sr,ev);t+=d
    D=round(t*FPS)/FPS;N=int(round(D*FPS))
    ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},T,,0,0,0,,{s['top']}")
    head=open('make.py').read().split('"""[Script Info]')[1].split('"""')[0]
    open(f'out/{key}.ass','w').write('[Script Info]'+head.replace('60,60,400','60,60,250')+'\n'.join(ev))
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-vf',f'ass=out/{key}.ass','-c:v','libx264','-crf','20','-pix_fmt','yuv420p',f'out/{key}_v.mp4'],stdin=subprocess.PIPE)
    if key=='lilac':
        yy,xx=np.mgrid[0:1920,0:1080]
        bg=np.full((1920,1080,3),186.0)
        dots=[]
        for j in range(12):
            a=j*np.pi/6;cx,cy=540+390*np.sin(a),940-390*np.cos(a)
            al=np.exp(-(((xx-cx)**2+(yy-cy)**2)/(52.0**2))**2)[...,None];dots.append(al*(np.array([236,120,236])-186.0))
        ring=bg+sum(dots);frames=[]
        for gap in range(12):
            im=Image.fromarray((ring-dots[gap]).clip(0,255).astype(np.uint8));d=ImageDraw.Draw(im)
            d.line([(510,940),(570,940)],fill=(20,20,20),width=10);d.line([(540,910),(540,970)],fill=(20,20,20),width=10);frames.append(im)
    for n in range(N):
        now=n/FPS
        if key=='lilac':
            gap=(n//3)%12;im=frames[gap]
            if st[6][0]<=now<st[7][0]:
                # freeze on the gap at 12 o'clock and zoom in
                z=min(1,(now-st[6][0])/.8);w=1080-340*z;h=w*1920/1080;cx,cy=540,940-390*z
                x0=min(max(cx-w/2,0),1080-w);y0=min(max(cy-h/2*(1-.05*z),0),1920-h)
                im=frames[0].crop((int(x0),int(y0),int(x0+w),int(y0+h))).resize((1080,1920),Image.LANCZOS)
        else:
            im=Image.new('RGB',(1080,1920),(245,245,245));d=ImageDraw.Draw(im)
            # stripe strength and block travel
            t1=st[4][0];t2=st[5][0];t3=st[6][0]
            if now<t2: x=60+min(now,t1)*(720/t1);alpha=1.0
            elif now<t3: u=(now-t2)/(t3-t2);x=60+u*720;alpha=max(0,1-(now-t2)/.8)
            else: x=60+((now-t3)*(720/t1))%720;alpha=min(1,(now-t3)/.8)
            col=int(245-235*alpha)
            for sx in range(0,1080,80):d.rectangle([sx,600,sx+39,1300],fill=(col,)*3)
            xi=int(round(x))
            d.rectangle([xi,760,xi+159,850],fill=(255,225,40));d.rectangle([xi,1050,xi+159,1140],fill=(15,25,110))
            d.line([(940,620),(940,1280)],fill=(230,40,40),width=10)
            d.polygon([(940,620),(1040,655),(940,690)],fill=(230,40,40))
        p.stdin.write(im.tobytes())
    p.stdin.close();assert p.wait()==0
    M=Mix(D)
    for at,x in vo:M.put(M.vo,x/abs(x).max(),at,.8)
    if key=='feet':
        for i in (3,):
            for j in range(3):M.s(click(.06),st[i][1]-1.9+j*.5,.35)
        M.s(bell(990),st[4][0]-.05,.25);M.s(whoosh(.5),st[5][0],.3);M.s(whoosh(.5),st[6][0],.3)
    else:M.s(whoosh(.6),st[6][0],.3);M.s(bell(880),st[6][0]+.9,.2)
    M.song(92,[(48,MAJ),(45,MIN),(53,MAJ),(55,MAJ)],0,D,[[0,None,1,None,2,None,1,None]],drums=False,g=.4,hatg=.04)
    M.out(key,f'out/{key}_v.mp4',f'out/{key}.mp4',duck=.4,mg=.35)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','1.0','-i',f'out/{key}.mp4','-frames:v','1','-q:v','2',f'out/{key}.jpg'],check=True)
    d=f'pkg/{key}';os.makedirs(d,exist_ok=True)
    open(d+'/description.txt','w').write(s['desc']+'\n');open(d+'/script.md','w').write('\n'.join(s['lines'])+'\n\nSource of idea: research/2026-12-31/RESEARCH-HANDOFF.md\n')
    json.dump(dict(ch='Reaction Room Shorts',title=s['title'],tags=s['tags']),open(d+'/meta.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{key}.mp4','-vf',f'fps=12/{D},scale=240:-2,tile=6x2','-frames:v','1',f'out/{key}_sheet.jpg'],check=True)
    print(key,D)
