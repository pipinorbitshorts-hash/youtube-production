# python3 cfg.py <name> : resolve word refs in cfg/<name>.json and write the scene + asset list
import json,sys,re
n=sys.argv[1];C=json.load(open(f'cfg/{n}.json'));tl=json.load(open(f'out/{n}.tl.json'))
def T(r):
    i,w,o=re.match(r'^(\w+?)(?::([^+-]+))?([+-][\d.]+)?$',r).groups();l=tl['lines'][i]
    return (next(t for x,t in l['words'] if re.sub('[^a-z0-9]','',x.lower())==w.lower()) if w else l['t0'])+float(o or 0)
S=C['segs'];ts=[0 if k==0 else T(s['t']) for k,s in enumerate(S)]+[tl['dur']]
for k,s in enumerate(S):
    s['t0'],s['t1']=ts[k],ts[k+1]
    for m in s.get('items',[]):m['t']=T(m['t'])
names=sorted({p for s in S for p in s['photos']})
json.dump([x+'.jpg' for x in names],open(f'src2d/{n}.assets.json','w'))
open(f'src2d/{n}.js','w').write("import {run} from './photo.js';\nrun("+json.dumps(C)+");\n")
