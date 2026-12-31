# python3 cut.py <name> <film> : cfg/<name>.json -> frames for the segments + src2d/<name>.js
import json,sys,os,subprocess as sp,re,shutil,math
n,film=sys.argv[1:3];C=json.load(open(f'cfg/{n}.json'));tl=json.load(open(f'out/{n}.tl.json'))
def T(r):
    if not isinstance(r,str):return r
    i,w,o=re.match(r'^(\w+?)(?::([^+-]+))?([+-][\d.]+)?$',r).groups();l=tl['lines'][i]
    t=next(t for x,t in l['words'] if re.sub('[^a-z0-9]','',x.lower())==w.lower()) if w else l['t0']
    return t+float(o or 0)
S=C['segs'];ts=[T(s['t']) for s in S]+[tl['dur']];ts[0]=0
d=f'out/{n}_frames';shutil.rmtree(d,ignore_errors=True);os.makedirs(d);off=0
for k,s in enumerate(S):
    s['t0'],s['t1']=ts[k],ts[k+1];span=(ts[k+1]-ts[k])*s.get('rate',1)
    if 'stop' in s:span=min(span,s['stop']-s['src'])
    cnt=max(1,math.ceil(span*24)+1)
    sp.run(['ffmpeg','-v','error','-ss',str(s['src']),'-i',f'/home/user/work/film/'+s.get('film',film+('' if '.' in film else '.webm')),'-vf','fps=24,scale='+C.get('scale','640:480'),'-frames:v',str(cnt),'-q:v','3','-start_number',str(off),f'{d}/f%05d.jpg'],check=True)
    got=len(os.listdir(d))-off;s['off'],s['n']=off,got;off+=got
open(f'src2d/{n}.js','w').write("import {run} from './film.js';\nrun("+json.dumps(C)+");\n");print(n,off,'frames',len(S),'segments')
