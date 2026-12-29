# finish.py <scene> <slug> [thumb seconds] : score from out/<scene>.audio.json, mux, encode under 7 MB, check
import json,sys,os,subprocess as sp,numpy as np,soundfile as sf
sys.argv,av=[sys.argv[0]],sys.argv
exec(open('audio.py').read().split("def pip():")[0])
n,slug=av[1],av[2];A=json.load(open(f'out/{n}.audio.json'));M=Mix(A['dur'])
PR=dict(sneaky=([(50,MIN),(50,MIN),(46,MAJ),(45,MAJ)],[[0,None,None,1,None,None,2,None],[None,1,None,None,0,None,None,None]]),
 happy=([(60,MAJ),(57,MIN),(53,MAJ),(55,MAJ)],[[0,2,None,1,3,None,2,1],[1,None,2,3,None,2,0,None]]),
 dreamy=([(57,MIN),(53,MAJ),(48,MAJ),(55,MAJ)],[[0,None,1,2,None,1,3,None],[2,None,1,0,None,2,1,None]]),
 chase=([(57,MIN),(53,MAJ),(55,MAJ),(52,MAJ)],[[0,1,2,1,3,2,1,2],[3,2,1,0,1,2,3,None]]))
for m in A['music']:
    st,bpm,a,b=m[:4];g=m[4] if len(m)>4 else .8;P,p=PR[st];M.song(bpm,P,a,b,p,g=g,drums=(len(m)<6 or m[5]),hatg=.08)
def foot():return filt(noise(.13),200,2600)*env(.13,.002,10)*.9+sweep(150,70,.13)*env(.13,.002,7)*.5
def sneeze():return np.concatenate([swell(filt(noise(.45),900,5000),.9)*.4+sweep(500,900,.45)*.12*np.linspace(0,1,int(.45*SR)),filt(noise(.5),400,8000)*env(.5,.002,9)+sweep(900,200,.5)*env(.5,.002,7)*.6])
def chirp(a=700,b=1300,d=.16):return sweep(a,b,d)*env(d,.01,2.5)*.6
F=dict(foot=foot,sneeze=sneeze,chirp=chirp,chirpdown=lambda:chirp(1200,600,.2),thud=thud,soft=lambda:thud(.2,200),boing=boing,pop=pop,poplow=lambda:pop(.1,260),whoosh=whoosh,whooshlong=lambda:whoosh(1.0),bell=bell,bellhi=lambda:bell(1760),bells=lambda:sum(np.pad(bell(f,1.0),(int(i*.09*SR),int((3-i)*.09*SR))) for i,f in enumerate((1046,1318,1568,2093)))*.6,squeak=squeak,squeaklo=lambda:squeak(.3,400,650),snap=snap,click=click,fizz=lambda:fizz(.6),dust=lambda:fizz(.35,900,7000),hum=lambda:np.sin(2*np.pi*70*T(1.2))*swell(np.ones(int(1.2*SR))),sad=lambda:np.concatenate([pluck(hz(m),.28 if i<3 else .8) for i,m in enumerate((67,66,65,64))]),rise=lambda:sweep(200,900,1.0)*np.linspace(0,1,SR)**2*.5,fall=lambda:sweep(1100,250,.7)*env(.7,.03,1.5)*.5,creak=lambda:squeak(.5,220,330),crunch=lambda:filt(noise(.25),1200,9000)*env(.25,.001,8),splat=lambda:filt(noise(.3),150,2500)*env(.3,.002,10)+sweep(300,90,.3)*env(.3,.002,8),giggle=lambda:np.concatenate([chirp(800+60*i,1100+60*i,.1) for i in range(4)]),zap=lambda:np.sign(sweep(1800,200,.25))*env(.25,.001,5)*.3,roll=lambda:filt(noise(1.2),80,700)*swell(np.ones(int(1.2*SR))),drum=lambda:np.concatenate([thud(.12,150)[:int(.09*SR)]*(.4+.05*i) for i in range(12)]))
for e in A['ev']:
    if callable(F.get(e[1])):M.s(F[e[1]](),e[0],e[2] if len(e)>2 else .5,e[3] if len(e)>3 else 0)
    else:print('missing sfx',e[1])
d=A['dur'];M.s(filt(noise(d),80,420)*.5,0,.03)
for v in A.get('vo',[]):
    a,sr=sf.read(f"vo/{v[1]}.wav");M.put(M.vo,resample_poly(a,2,1)/abs(a).max(),v[0],.62)
M.out(n,f'out/{n}_video.mp4',f'out/{n}_final.mp4')
br=int(6.6e6*8/d/1000-165);os.makedirs(f'out/p_{n}',exist_ok=True);b=['ffmpeg','-y','-v','error','-i',f'out/{n}_final.mp4']
x=['-c:v','libx264','-preset','slow','-tune','animation','-b:v',f'{min(br,5000)}k','-passlogfile',f'out/p_{n}/l']
sp.run(b+['-an']+x+['-pass','1','-f','null','-'],check=True);os.makedirs('done',exist_ok=True)
sp.run(b+x+['-maxrate','7000k','-bufsize','9000k','-pass','2','-pix_fmt','yuv420p','-af','alimiter=limit=0.75:level=0:attack=2:release=60','-ar','48000','-c:a','aac','-b:a','160k','-movflags','+faststart',f'done/{slug}.mp4'],check=True)
sp.run(['ffmpeg','-y','-v','error','-ss',av[3] if len(av)>3 else '1','-i',f'out/{n}_final.mp4','-frames:v','1','-q:v','2',f'done/{slug}-thumbnail.jpg'],check=True)
print(sp.run(f"ffmpeg -v error -i done/{slug}.mp4 -f null - && echo decodes; ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 done/{slug}.mp4; ffmpeg -nostats -hide_banner -i done/{slug}.mp4 -af ebur128=peak=true:framelog=quiet,silencedetect=n=-50dB:d=0.7 -f null - 2>&1 | grep -E ' I:|Peak:|silence_'; ls -l done/{slug}.mp4; cd done; sha256sum {slug}*; cd ..; ffmpeg -y -v error -i done/{slug}.mp4 -vf fps=1.5,scale=180:-1,tile=12x5 -frames:v 1 out/{n}_c.jpg",shell=True,capture_output=True,text=True).stdout)
