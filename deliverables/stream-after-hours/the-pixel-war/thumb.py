from shots import *
from shots import _r2
s=surf(1920,1080);c=s.getCanvas()
B0=_r2<np.clip((np.mgrid[0:100,0:100][1]-42)/34,0,1); a=np.where(B0[...,None],RC,DP[:,::-1])[8:76]; w=np.zeros((68,121,3),np.uint8); w[:]=PAL[0]; w[64:]=PAL[6]; w[:,:100]=a; n=np.random.default_rng(1).random((68,21))<.99; w[:,100:]=np.where(n[...,None],RC[:68,:21],w[:,100:]); img(c,w,0,0,1920)
r=random.Random(3)
for i in range(34): cur(c,r.uniform(1180,1880),r.uniform(20,1000),2.0)
def big(s_,x,y,z,cc):
    ft=font('big',z); W=ft.measureText(s_); c.drawString(s_,x-W/2,y,ft,stroke(INK,44)); txt(c,s_,x,y,z,'big',cc)
big('200',300,1015,210,LI); big('vs 230,000',1200,1015,190,'FFFFFF')
im=s.makeImageSnapshot(); o=surf(1280,720); o.getCanvas().drawImageRect(im,skia.Rect.MakeWH(1280,720),skia.SamplingOptions(skia.CubicResampler.Mitchell())); o.makeImageSnapshot().save('thumb.png')
from PIL import Image; Image.open('thumb.png').convert('RGB').save('thumb.jpg',quality=92)
for n,t,x in SE: print(f"{int(t//60)}:{int(t%60):02} {x}")
