import sys,importlib,os,shutil
MOD,slug,desc=sys.argv[1:4];import eng
S=importlib.import_module(MOD).build();D=f'del/{slug}';os.makedirs(D,exist_ok=True)
f=lambda t:f'{int(t//3600):02d}:{int(t//60)%60:02d}:{int(t)%60:02d},{int(t*1000)%1000:03d}'
srt=[];scr=[];T=0;C=[]
for s in S:
    scr.append(f'\n## {s.name} ({int(T//60)}:{int(T%60):02d})\n')
    for c in s.cards+[(a,d,x1,x2) for a,d,x1,x2 in getattr(s,'credit',[])]:scr.append(f'*On screen at {int((T+c[0])//60)}:{int((T+c[0])%60):02d}:* {c[2]} {c[3]}'.replace('\n',' ')+'\n')
    for a,b,n,q in s.caps:srt.append((T+a,T+b,q));scr.append(f'**{n}:** {q}  ')
    T+=s.t
srt.sort();open(D+'/captions.srt','w').write('\n'.join(f'{i+1}\n{f(a)} --> {f(b)}\n{q}\n' for i,(a,b,q) in enumerate(srt)))
open(D+'/script.md','w').write(f'# Script\n\nEvery spoken line in order, taken from the render code ({MOD}.py).\n'+'\n'.join(scr)+'\n');shutil.copy(f'{MOD}.py',D)
open(D+'/sources.md','w').write('''# Sources and rights

- Story, dialogue, staging and jokes: original, written for this video.
- Characters: the Snack Shift snack designs from `deliverables/shared-engine/src/snack.js`, plus props modelled for this video. No brands or logos.
- Pictures: every frame is drawn by our own code (`deliverables/snack-shift/long-video-engine`). No stock footage or images.
- Voices: synthetic, made with Kokoro 82M (Apache 2.0). No real person is imitated.
- Music and sound effects: synthesised by our own code (`mix.py`, `synth.py`). No samples or recordings.
- Font: Lilita One (SIL Open Font License).
''')
print(D,T/60,len(srt))
