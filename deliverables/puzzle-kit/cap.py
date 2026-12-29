# cap.py scene id "caption" : change a caption in the timing file and the script
import json,sys,glob
s,i,c=sys.argv[1:4];c=c.replace('\\n','\n');p=f'tl/{s}.json';d=json.load(open(p));o=d['L'][i]['s'];d['L'][i]['s']=c;json.dump(d,open(p,'w'))
for f in glob.glob('scripts/lines*.py'):
    x=open(f).read()
    for a in(json.dumps(o,ensure_ascii=False),):
        if a in x: open(f,'w').write(x.replace(a,json.dumps(c,ensure_ascii=False)));print(f)
