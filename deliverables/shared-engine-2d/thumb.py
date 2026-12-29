import json,subprocess as sp,sys
def at(n,i,w):return next(t for x,t in json.load(open(f'out/{n}.tl.json'))['lines'][i]['words'] if ''.join(c for c in x if c.isalnum()).lower()==w.lower())
for a in sys.argv[1:]:
    n,i,w,o=a.split(',');sp.run(['ffmpeg','-y','-v','error','-ss',str(at(n,i,w)+float(o)),'-i',f'out/{n}_final.mp4','-frames:v','1','-q:v','3',f'out/{n}_thumb.jpg'],check=True)
