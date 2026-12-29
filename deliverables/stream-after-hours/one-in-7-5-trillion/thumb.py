from shots import *
s=surf(1920,1080);c=s.getCanvas(); bg(c,'nightb',1.05)
r=random.Random(4)
for i in range(16): coin(c,120+(i%8)*240,250 if i<8 else 860,92,'T' if i in(3,13) else 'H',0,.95)
rr(c,-50,360,2020,400,0,fill(INK,.93)); 
def big(s_,x,y,z,cc):
    ft=font('big',z); w=ft.measureText(s_); c.drawString(s_,x-w/2,y,ft,stroke(INK,36)); txt(c,s_,x,y,z,'big',cc)
big('LUCK?',600,645,250,YE); rod(c,1270,560,150); pearl(c,1650,560,140)
im=s.makeImageSnapshot(); o=surf(1280,720); o.getCanvas().drawImageRect(im,skia.Rect.MakeWH(1280,720),skia.SamplingOptions(skia.CubicResampler.Mitchell())); 
o.makeImageSnapshot().save('thumb.png')
from PIL import Image; Image.open('thumb.png').convert('RGB').save('thumb.jpg',quality=92)
