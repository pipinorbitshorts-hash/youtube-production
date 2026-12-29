# re-encode chapters so the whole video fits the 95 MB hand-over limit
import subprocess as sp,sys,os
from concurrent.futures import ThreadPoolExecutor as X
crf=sys.argv[1]
def go(i):
    n=f'{os.environ.get("PRE","sub")}{i:02d}';sp.run(['ffmpeg','-y','-v','error','-i',f'out/{n}_video.mp4','-c:v','libx264','-preset','fast','-tune','animation','-crf',crf,'-pix_fmt','yuv420p','-threads','2',f'out/{n}_small.mp4'],check=True);return os.path.getsize(f'out/{n}_small.mp4')
ids=[int(a) for a in sys.argv[2:]] or range(1,13)
with X(3) as e:s=list(e.map(go,ids))
print([round(a/1e6,1) for a in s],sum(s)/1e6)
