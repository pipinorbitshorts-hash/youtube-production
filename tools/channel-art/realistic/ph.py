import csv,collections,io,urllib.request,concurrent.futures as cf
from PIL import Image,ImageDraw
I='/home/user/inat/'
tax={}
for l in open(I+'obs.tsv'):
    a=l.rstrip('\n').split('\t')
    if len(a)==3 and a[2]=='research' or len(a)==3 and a[1] in('118552','47144'):tax[a[0]]=a[1]
G={'cat':['118552'],'dog':['47144'],'oct':['49315','49056','48863','47456'],'clown':['132688']}
got=collections.defaultdict(list)
for l in open(I+'ph.tsv'):
    a=l.rstrip('\n').split('\t')
    if len(a)==5 and a[0] in tax:
        for k,v in G.items():
            if tax[a[0]] in v and len(got[k])<12:got[k].append((a[1],a[2]))
print({k:len(v) for k,v in got.items()})
def get(x):
    k,(i,e)=x
    try:
        d=urllib.request.urlopen(f'https://inaturalist-open-data.s3.amazonaws.com/photos/{i}/large.{e}',timeout=20).read();open(f'/home/user/real/p/{k}-{i}.jpg','wb').write(d);return k,i,Image.open(io.BytesIO(d)).convert('RGB')
    except Exception as ex:return None
with cf.ThreadPoolExecutor(8) as ex:R=[r for r in ex.map(get,[(k,p) for k in G for p in got[k]]) if r]
W=Image.new('RGB',(12*200,4*215),'white');D=ImageDraw.Draw(W);n=collections.Counter()
for k,i,im in R:
    r=list(G).index(k);im.thumbnail((196,196));W.paste(im,(n[k]*200,r*215+16));D.text((n[k]*200+2,r*215+2),f'{k}-{i}',fill='black');n[k]+=1
W.save('p/ph.jpg',quality=80)
