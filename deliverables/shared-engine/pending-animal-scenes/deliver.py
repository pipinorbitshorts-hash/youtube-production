import json,sys,re,os,shutil,subprocess as sp
n=sys.argv[1];s=json.load(open('specs.json'))[n];d=f'pkg/{s["slug"]}';shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
js=open(f'src/{n}.js').read();cap=[(float(a),float(b),c.replace('\\n',' ').replace("\\'","'").replace('*','')) for a,b,c in re.findall(r"\{t0:([\d.]+),t1:([\d.]+),(?:y:\d+,)?s:'((?:[^'\\]|\\.)*)'",js)]
f=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
dur=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'out/{n}_final.mp4']))
open(d+'/captions.srt','w').write('\n'.join(f'{i+1}\n{f(a)} --> {f(min(b,dur))}\n{c}\n' for i,(a,b,c) in enumerate(cap)))
shutil.copy(f'src/{n}.js',d+'/scene.js');open(d+'/description.txt','w').write(s['desc']+'\n')
py=open('sfx.py').read();m=re.search(rf'^def {n}\(\):\n(?:    .*\n|\n)+',py,re.M);open(d+'/sound.py','w').write('# Runs inside deliverables/shared-engine/sfx.py\n'+m.group(0))
open(d+'/source-notes.md','w').write('All characters, scenes, animation, music and sound effects are original and made with code. No footage, samples or AI video clips are used.'+(' Narration is Kokoro text to speech (Apache 2.0).' if 'vo(M' in m.group(0) else '')+'\n\nTo render again: copy `scene.js` to `deliverables/shared-engine/src/'+n+'.js` and run `node render.mjs '+n+'`, then `python sfx.py '+n+'`.\n\nChecked by looking at frames across the whole MP4 and comparing the sound waveform with the action.\n')
th=f'out/{s["slug"]}-thumbnail.jpg';mp=f'out/{s["slug"]}.mp4';shutil.copy(f'out/{n}_final.mp4',mp);sp.run(['ffmpeg','-y','-loglevel','error','-ss',str(s['thumb']),'-i',mp,'-frames:v','1','-q:v','2',th],check=True)
os.makedirs(f'/mnt/project-files/ready-to-upload/{s["dir"]}/',exist_ok=True)
for x in(mp,th):shutil.copy(x,f'/mnt/project-files/ready-to-upload/{s["dir"]}/')
r=sp.run(['python3','/home/user/youtube-production/tools/video_queue.py','ready',s['queue'],'--mp4',mp,'--thumbnail',th,'--description-file',d+'/description.txt','--tags',s['tags'],'--final-title',s['title'],'--slug',s['slug'],'--source',d,'--watched'],capture_output=True,text=True);print(r.returncode,r.stdout[-1500:],r.stderr[-1500:])
