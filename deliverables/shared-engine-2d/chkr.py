import re,json,glob
nm=lambda s:re.sub('[^a-z0-9]','',s.lower())
W={}
for f in glob.glob('out/rec[01]*.tl.json'):
    for k,l in json.load(open(f))['lines'].items():W[k]=[nm(w[0]) for w in l['words']]
s=open('src2d/recmap.js').read()
for a,_,b in re.findall(r"(?:at|w)\('(\w+)',(['\"])(.*?)\2",s):
    if a not in W or nm(b) not in W[a]:print(a,b,"|"," ".join(W.get(a,[])))
print([k for k in W if f'V.{k}=' not in s])
for l in re.findall(r"\['[^\]]*?','([a-zA-Z']+)',",s):pass
