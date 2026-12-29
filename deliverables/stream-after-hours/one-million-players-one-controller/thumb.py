from shots import *
s=surf(1920,1080);c=s.getCanvas(); bg(c,'lab')
r=random.Random(5)
for i in range(330):
    a=r.random()*2*math.pi; d=430+r.random()*900; x=960+math.cos(a)*d; y=560+math.sin(a)*d*.75
    if 380<x<1540 and 250<y<860: continue
    head(c,x,y,30,r.choice([SK,SK,LI,CO,YE]),0,i)
circ(c,960,560,560,fill('FFE9A8',1,rad((960,560),560,[col('FFE9A8',.55),col('FFE9A8',0)])))
pad(c,960,560,2.05,1); dot(c,1175,250,4.6,1,'oh')
def big(s_,x,y,z,cc):
    ft=font('big',z); w=ft.measureText(s_); c.drawString(s_,x-w/2,y,ft,stroke(INK,34)); txt(c,s_,x,y,z,'big',cc)
big('1,165,140 PLAYERS',960,150,142,LI); big('1 CONTROLLER',960,1035,190,CR)
im=s.makeImageSnapshot(); o=surf(1280,720); o.getCanvas().drawImageRect(im,skia.Rect.MakeWH(1280,720),skia.SamplingOptions(skia.CubicResampler.Mitchell())); o.makeImageSnapshot().save('thumb.png')
