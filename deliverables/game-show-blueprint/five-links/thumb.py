from shots import *
s=surf(1920,1080);c=s.getCanvas(); bg(c,'shopb')
c.drawPaint(fill('FF8A3A',1,rad((960,560),900,[col('FFB04A',.55),col('FF6A2A',0)])))
char(c,'juno',350,830,1.75,1.5,.75,.4,'shock',(1,-.1),False,0); char(c,'wren',1580,850,1.75,1.0,0,.5,'flat',(-1,0),False,0)
ks=[10,3,10]; chain(c,960,-60,ks,2.3,gap_at=1,gap=210); sparks(c,960,300,.28,4,60,1.8); sparks(c,960,340,.18,8,60,1.6)
def tag(x,y,big,sub,cc):
    rr(c,x-215+8,y+10,430,230,28,fill('000000',.4)); rr(c,x-215,y,430,230,28,fill('1D1219')); rr(c,x-207,y+8,414,214,22,stroke(cc,9)); txt(c,big,x,y+140,140,'big','FFFFFF'); txt(c,sub,x,y+204,62,'cb',cc)
tag(350,800,'39','1ST PLACE','EE5A32'); tag(1580,800,'36','LAST PLACE','A9DB63')
for q,cc in((10,'1D1219'),(0,'FFE27A')): txt(c,'WHO WINS?',960+q,985+q,100,'big',cc)
vignette(c); im=s.makeImageSnapshot(); o=surf(1280,720); o.getCanvas().drawImageRect(im,skia.Rect.MakeWH(1280,720),skia.SamplingOptions(skia.CubicResampler.Mitchell())); o.makeImageSnapshot().save('thumb.png')
