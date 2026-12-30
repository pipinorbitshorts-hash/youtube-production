# python3 deliver.py <scene...> : build each upload package and hand it over with the queue tool
import sys,json,os,shutil,subprocess as sp
from meta import V
CH={}
ts=lambda t:'%02d:%02d:%06.3f'%(t//3600,t%3600//60,t%60)
for k in sys.argv[1:]:
    m=V[k];d=f'pkg/{k}';shutil.rmtree(d,ignore_errors=True);os.makedirs(d);tl=json.load(open(f'out/{k}.tl.json'))
    cues=[]
    for l in tl['lines'].values():
        w=l['words'];g=[w[i:i+7] for i in range(0,len(w),7)]
        for i,q in enumerate(g):cues.append((q[0][1],g[i+1][0][1] if i+1<len(g) else l['t1'],' '.join(x[0] for x in q)))
    open(f'{d}/captions.srt','w').write('\n'.join(f"{i+1}\n{ts(a).replace('.',',')} --> {ts(b).replace('.',',')}\n{s}\n" for i,(a,b,s) in enumerate(cues)))
    open(f'{d}/script.md','w').write(f"# {m['title']}\n\n"+'\n\n'.join(' '.join(x[0] for x in l['words']) for l in tl['lines'].values())+'\n')
    open(f'{d}/sources.md','w').write('# Sources\n\n'+'\n'.join('- '+s for s in m['sources'])+f"\n\nNotes: {m['notes']}\n\nMusic and sound effects are synthesized by our own code. Narration: Kokoro (Apache 2.0). Fonts: OFL.\n")
    for f in(f'src2d/{k}.js',f'scripts/{k}.json',f'out/{k}.tl.json'):
        if os.path.exists(f):shutil.copy(f,d)
    if k=='subathon':
        import glob
        for f in ['subscript.py','longmix.py','longjoin.py','longqc.py','shrink.py']+glob.glob('src2d/sub*.js')+glob.glob('scripts/sub*.json'):shutil.copy(f,d)
    if k in('banned','arena','checks'):
        for f in('src2d/vkit.js','src2d/subkit.js'):shutil.copy(f,d)
    if k[:2]=='cx':
        for f in('src2d/chesskit.js',f'scripts/{k}.board.json','cxcheck.py'):shutil.copy(f,d)
        n_pos=['--position',str({'cx2':7,'cx3':10,'cx4':13,'cx5':16,'cx6':19,'cx7':20,'cx8':23,'cx9':26,'cx10':29,'cx11':32,'cx12':35}[k])] if k!='cx1' else []
    else:n_pos=[]
    if k=='record':
        import glob
        for f in ['recscript.py','longmix.py','longjoin.py','longqc.py','shrink.py','src2d/subkit.js']+glob.glob('src2d/rec*.js')+glob.glob('scripts/rec*.json'):shutil.copy(f,d)
    open(f'pkg/{k}.txt','w').write(m['desc'])
    n=['--notes',m['qnote']] if m.get('qnote') else ([])
    r=sp.run(['python3','/home/user/youtube-production/tools/video_queue.py','ready',m['queue'],'--channel',m['channel'],'--mp4',f'out/{k}_final.mp4','--thumbnail',f'out/{k}_thumb.jpg','--description-file',f'pkg/{k}.txt','--tags',m['tags'],'--final-title',m['title'],'--source',d,'--watched',*n_pos,*n],capture_output=True,text=True);print(k,r.returncode,(r.stdout+r.stderr).strip()[-300:])
