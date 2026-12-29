import sys,subprocess,numpy as np
from shots import *
i,n=int(sys.argv[1]),int(sys.argv[2]); NF=int(TOT*30); a,b=NF*i//n,NF*(i+1)//n
p=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgra -s 1920x1080 -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset veryfast -crf 19 -g 60 -threads 1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 seg/{i:02}.mp4',shell=True,stdin=subprocess.PIPE)
arr=np.zeros((1080,1920,4),np.uint8); s=skia.Surface(arr,colorType=skia.kBGRA_8888_ColorType)
for f in range(a,b):
    c=s.getCanvas(); c.save(); frame(c,f/30,f); c.restore(); s.flushAndSubmit(); p.stdin.write(arr.tobytes())
p.stdin.close(); sys.exit(p.wait())
