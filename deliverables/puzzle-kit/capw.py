import json,glob,re,sys
from PIL import ImageFont
F='/home/user/youtube-production/deliverables/snack-shift/long-video-engine/lilita.ttf'
f=ImageFont.truetype(F,100)
for p in sorted(glob.glob('tl/*.json')):
    n=p[3:-5]
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    try: L=json.load(open(p))['L']
    except Exception: continue
    for i,x in L.items():
        for l in x['s'].split('\n'):
            w=f.getlength(l.replace('*',''))
            if w>980: print(n,i,round(w),l)
