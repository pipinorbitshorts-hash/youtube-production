import sys,json,os,subprocess
args=sys.argv[1:];sys.argv=['x']
s=open('/home/user/nasa/make.py').read()
exec(s[:s.index('V={')]);exec(s[s.index('def ts'):s.index('for key in sys.argv[1:]:')])
Y=(8,0,304,240);S=(4,0,312,240)
def vo(text,src,*t):return ('vo',text,[(src,x,Y if src=='ybyl' else S) for x in t])
def clip(a,b,caps_,box=Y,src='ybyl'):return ('clip',src,a,b,caps_,box)
YC='You Bet Your Life, 1950s, archive.org public domain copy';SC='All American Soap Box Derby, 1936, public domain'
V={
'secret':dict(ch='Game Show Blueprint',top='DON\'T SAY\\NTHE WORD',credit=YC,prog=[(45,MIN),(50,MAJ),(43,MAJ),(48,MAJ)],segs=[
 vo('This old quiz show hid a hundred dollars inside normal conversation.','ybyl',40,43,74),
 clip(38.6,49.5,[(38.6,44.6,'Here I am again with two thousand dollars for one of our couples.'),(44.6,47.5,'This duck will fly down and pay a hundred dollars.'),(47.5,49.5,'The word tonight is food.')]),
 vo('Only the audience knows. The players have no idea.','ybyl',66,69),
 clip(66.4,74.3,[(66.4,69.0,'Welcome, welcome.'),(69.0,74.3,"Say the secret word and you'll divide a hundred dollars. It's a common word, something you find around the house.")]),
 vo('So every sentence they say is a risk, and they do not even know it.','ybyl',72,74.5),
 vo('Could you chat for five minutes and never say food? Try it. Your time starts','ybyl',43,46)],
 title="A Secret Word, A Duck, And $100 🦆 #Shorts",tags='gameshow,groucho,classictv,secretword,quiz',desc="The secret word from You Bet Your Life with Groucho Marx, a 1950s quiz show. Original audio with narration. Footage from a copy marked public domain on the Internet Archive."),
'tune':dict(ch='Game Show Blueprint',top='CAN YOU NAME\\nTHE SONG?',credit=YC,prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('Pick your risk. These questions run from ten dollars to a hundred.','ybyl',382,386),
 clip(396.0,408.0,[(396.0,399.8,"What do you want to start with? 10, 20, all the way to 100?"),(399.8,403.7,"Fifty? Seventy."),(403.7,408.0,"This song is from the score of Knickerbocker Holiday. Give me the title.")]),
 vo('Lock in your guess. Three. Two. One. The answer was September Song.','ybyl',405,407,416),
 vo('A few questions later, the stakes go up.','ybyl',470,474),
 clip(478.0,486.9,[(478.0,482.3,"340 dollars. Last chance to beat the other couple. What are you going to go for?"),(483.7,486.9,"A hundred dollars. This song was written by Rodgers and Hammerstein.")]),
 vo('Would you risk the big one, or play it safe? Decide before you','ybyl',460,464)],
 title="Would You Risk The $100 Question? 🎵 #Shorts",tags='gameshow,groucho,classictv,music,quiz',desc="A music round from You Bet Your Life with Groucho Marx, a 1950s quiz show. Original dialogue with narration; the songs themselves are left out. Footage from a copy marked public domain on the Internet Archive."),
'english':dict(ch='Argument Clinic',top='DO YOU EVEN\\nSPEAK IT?',credit=YC,prog=[(45,MIN),(43,MAJ),(48,MAJ),(50,MIN)],segs=[
 vo('Watch Groucho turn a normal answer into a tease.','ybyl',112,118),
 clip(124.3,149.2,[(124.3,128.1,"Well, tell me, do you go to school, or do you have a job,"),(128.1,130.4,"or are you sustaining, self-supporting, or what?"),(130.4,133.6,"No, I go to school. I go to UCLA, and I'm majoring in English."),(135.4,137.1,"Oh, it's pretty good."),(137.1,139.4,"Do you speak it at all?"),(139.8,145.4,"Why did you come to California to learn English? Don't they speak English in Albany?"),(146.0,149.2,"Yes, I prefer the climate here in California.")]),
 vo('The trick is taking plain words and bending them. The calm reply keeps its dignity.','ybyl',150,152,154),
 vo('What would your comeback be?','ybyl',137,141)],
 title="Groucho Asks: Do You Even Speak English? 😅 #Shorts",tags='groucho,comeback,argument,classictv,comedy',desc="A quick exchange from You Bet Your Life with Groucho Marx, a 1950s show, with a short note on how the tease works. Footage from a copy marked public domain on the Internet Archive."),
'things':dict(ch='Argument Clinic',top='IS THIS A\\nGOOD EXCUSE?',credit=YC,prog=[(41,MIN),(48,MAJ),(46,MAJ),(43,MAJ)],segs=[
 vo('A contestant met someone great, then waited two weeks to ask them out.','ybyl',290,294),
 clip(296.6,315.0,[(296.6,299.6,"That's it. You've been going out ever since."),(299.6,302.6,"You were so crazy about it. Why did you wait two weeks?"),(302.6,304.9,"Are you saving up a dime for the phone?"),(304.9,307.1,"Doing other things."),(308.3,315.0,"My boy, take it from an old hand in these matters, there are no other things.")]),
 vo('Notice the move. Groucho does not weigh the excuse. He says it cannot exist.','ybyl',318,321),
 vo('It is very funny, but it is not proof. People really do have other things.','ybyl',330,334),
 vo('So who wins this one? Vote, and then ask','ybyl',300,303)],
 title="\"There Are No Other Things\" 😂 #Shorts",tags='groucho,argument,excuses,classictv,comedy',desc="Groucho Marx rejects an excuse on You Bet Your Life, a 1950s show, and we look at why it is funny but not a real argument. Footage from a copy marked public domain on the Internet Archive."),
'race':dict(ch='Bend Review',top='PICK A LANE\\nBEFORE THE DROP',credit=SC,prog=[(45,MIN),(48,MAJ),(41,MAJ),(43,MAJ)],segs=[
 vo('Nineteen thirty six. No engines. Just kids, wheels, and a long hill.','soap',221,232),
 vo('Pick a car before they drop. Left, middle, or right.','soap',246,251),
 vo('The starters let go, and gravity does all the work.','soap',256,261),
 vo('With no motor, every wobble can cost you speed.','soap',276,281),
 vo('So the smart line is smooth and straight.','soap',286,291),
 vo('Here they come to the finish. Did your lane hold on?','soap',296,301,305),
 vo('Huge crowds lined the track to watch them go by.','soap',346,367),
 vo('Some corners of the course went past in a blur.','soap',351,361,381),
 vo('Would you trust your own build at that speed? Then pick again, because','soap',436,441)],
 title="No Engine. Pick Your Lane Before The Drop 🏁 #Shorts",tags='soapboxderby,racing,vintage,1936,driving',desc="Gravity racers at the 1936 All American Soap Box Derby in Akron, Ohio. Public domain film from the Internet Archive."),
'build':dict(ch='Bend Review',top='KIDS BUILT\\nTHESE CARS',credit=SC,prog=[(48,MAJ),(45,MIN),(50,MAJ),(43,MAJ)],segs=[
 vo('Would you ride down a hill in something you built yourself?','soap',260,116),
 vo('There is no motor to help you. Only the hill.','soap',246,256),
 vo('In nineteen thirty six, kids did exactly that.','soap',80,90),
 vo('Some worked in a garage. Some worked on the front lawn.','soap',86,92),
 vo('Wheels, axles, and whatever could make a body.','soap',101,108),
 vo('Then the champions headed to Akron, Ohio, and signed in.','soap',141,152),
 vo('Their cars went on show, and each one looked different.','soap',157,161),
 vo('Up onto the scale they went, to be weighed.','soap',171,176),
 vo('Then came race day, and a very big crowd.','soap',231,241,216),
 vo('So look at that hill again, and tell me,','soap',221,225)],
 title="Would You Ride A Car You Built At 12? 🛠️ #Shorts",tags='soapboxderby,vintage,diy,1936,driving',desc="How young racers built and checked their gravity cars for the 1936 All American Soap Box Derby in Akron, Ohio. Public domain film from the Internet Archive."),
}
V['build']['title']="Would You Ride A Car You Built Yourself? 🛠️ #Shorts"
for key in args:
    S_=V[key];shots=[];ev=[];vos=[];orig=[];t=0.0;lines=[]
    for seg in S_['segs']:
        if seg[0]=='vo':
            _,text,sh=seg;x,sr=k.create(text,voice='am_michael',speed=1.02,lang='en-us');i=np.where(abs(x)>.01)[0];x=x[max(0,i[0]-200):i[-1]+2000];d=len(x)/sr+.14
            vos.append((t+.04,resample_poly(x,2,1)));caps(text,t+.04,t+d-.06,ev);lines.append(text)
            for n,s in enumerate(sh):shots.append((t+d*n/len(sh),t+d*(n+1)/len(sh),*s))
        else:
            _,src,a,b,cp,box=seg;d=b-a;orig.append((t,src,a,b));shots.append((t,t+d,src,a,box))
            for c0,c1,text in cp:caps(text,t+c0-a,t+c1-a-.05,ev);lines.append('[original audio] '+text)
        t+=d
    D=round(t*FPS)/FPS;files=[]
    for n,(a,b,src,ss,(x,y,w,h)) in enumerate(shots):
        N=round(b*FPS)-round(a*FPS);fh=int(1080*h/w/2)*2;z=.05
        vf=(f"fps={FPS},split[a][b];[a]crop={w}:{h}:{x}:{y},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.16[bg];"
            f"[b]crop={w}:{h}:{x}:{y},scale=w='trunc(1080*(1+{z}*n/{N})/2)*2':h=-2:eval=frame:flags=lanczos,crop=1080:{fh},unsharp=5:5:0.7[fg];[bg][fg]overlay=0:{max(480,960-fh//2)},setsar=1,format=yuv420p")
        f=f'out/{key}_{n:02d}.mp4';files.append(f)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(ss),'-i',src+'.mp4','-an','-filter_complex',vf,'-frames:v',str(N),'-c:v','libx264','-crf','17','-preset','veryfast',f],check=True)
    open(f'out/{key}.list','w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in files))
    ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},T,,0,0,0,,{S_['top']}");ev.append(f"Dialogue: 0,{ts(0)},{ts(D)},K,,0,0,0,,Footage: {S_['credit']}")
    head=s_=open('/home/user/nasa/make.py').read().split('"""[Script Info]')[1].split('"""')[0]
    open(f'out/{key}.ass','w').write('[Script Info]'+head+'\n'.join(ev))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'out/{key}.list','-vf',f'ass=out/{key}.ass','-c:v','libx264','-crf','21','-maxrate','6M','-bufsize','12M','-pix_fmt','yuv420p',f'out/{key}_v.mp4'],check=True)
    M=Mix(D)
    for at,x in vos:M.put(M.vo,x/abs(x).max(),at,.8)
    for at,src,a,b in orig:
        o=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-ss',str(a),'-to',str(b),'-i',src+'.mp4','-ac','1','-ar','48000','-af','highpass=f=80,dynaudnorm=f=200:g=9','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
        fade=np.minimum(1,np.minimum(np.arange(len(o)),np.arange(len(o))[::-1])/2400);M.put(M.vo,o*fade/abs(o).max(),at,.8)
    M.s(thud(.5),0,.4)
    for n,(a,*_) in enumerate(shots[1:]):
        if n%3==0:M.s(whoosh(.3),max(0,a-.13),.1,.2)
    M.song(96,S_['prog'],0,D,[[0,None,1,None,2,None,1,None]],drums=False,g=.4,hatg=.04)
    M.out(key,f'out/{key}_v.mp4',f'out/{key}.mp4',duck=.4,mg=.3)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','1.2','-i',f'out/{key}.mp4','-frames:v','1','-q:v','2',f'out/{key}.jpg'],check=True)
    d=f'pkg/{key}';os.makedirs(d,exist_ok=True)
    open(d+'/description.txt','w').write(S_['desc']+' Narration is a computer voice.\n')
    open(d+'/script.md','w').write('\n'.join(lines)+'\n\n'+'\n'.join(f'- {q[2]} at {q[3]:.1f}' for q in shots)+'\n')
    json.dump(dict(ch=S_['ch'],title=S_['title'],tags=S_['tags']),open(d+'/meta.json','w'))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{key}.mp4','-vf',f'fps=12/{D},scale=240:-2,tile=6x2','-frames:v','1',f'out/{key}_sheet.jpg'],check=True)
    print(key,round(D,1),len(shots))
