from shots import *
s=surf(1920,1080);c=s.getCanvas(); bg(c,'red',1.05); c.drawPaint(fill('FF3A2A',.10))
pos=[(250,250),(250,545),(250,840),(1670,250),(1670,545),(1670,840)]
for i,(x,y) in enumerate(pos): circ(c,x,y,165,fill(CO,.35)); icon(c,i,x,y,122,CO if i<5 else AM)
char(c,'oduya',690,1000,1.45,.5,0,.5,'worry',(-1,-.4),False,0); char(c,'finn',1220,1000,1.45,.5,.5,.6,'shock',(1,-.4),True,0)
def big(s_,x,y,z,cc):
    ft=font('big',z); w=ft.measureText(s_); c.drawString(s_,x-w/2,y,ft,stroke(INK,40)); txt(c,s_,x,y,z,'big',cc)
big('6 ALARMS',960,215,200,AM); big('1 CAUSE',960,1035,190,CR)
im=s.makeImageSnapshot(); o=surf(1280,720); o.getCanvas().drawImageRect(im,skia.Rect.MakeWH(1280,720),skia.SamplingOptions(skia.CubicResampler.Mitchell())); o.makeImageSnapshot().save('thumb.png')
from PIL import Image; Image.open('thumb.png').convert('RGB').save('thumb.jpg',quality=92)
for n,t,x in SE: print(f"{int(t//60)}:{int(t%60):02} {x}")
