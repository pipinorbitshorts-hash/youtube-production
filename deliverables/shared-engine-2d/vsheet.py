# contact sheets from the rendered chapters themselves, at 88% of each line
import json,sys,subprocess as sp
from concurrent.futures import ThreadPoolExecutor as X
def go(n):
    l=json.load(open(f'out/{n}.tl.json'))['lines'];fs=sorted({round((v['t0']+(v['t1']-v['t0'])*.88)*30) for v in l.values()})
    sel='+'.join(f'eq(n\\,{f})' for f in fs);sp.run(['ffmpeg','-y','-v','error','-i',f'out/{n}_video.mp4','-vf',f"select='{sel}',scale=640:-1,tile=4x{-(-len(fs)//4)}",'-frames:v','1','-fps_mode','vfr',f'out/{n}_vs.jpg'],check=True);return n,len(fs)
with X(4) as e:
    for r in e.map(go,sys.argv[1:]):print(r)
