from shots import *
s=surf(1920,1080);c=s.getCanvas(); bg(c,'roomb',1.1)
st=dict(fen=chess.Board(G[5]['fen']).fen(),mv=None,flip=False,hl=[],last=[])
c.save(); c.translate(-10,0); c.rotate(-3); S=122
b=chess.Board(G[8]['fen']); st=dict(fen=b.fen(),mv=None,flip=True,hl=[chess.D4],last=[])
draw_board(c,st['fen'],60,70,S,True,None,1,hl=[chess.D4],coords=False); arrow(c,chess.C2,chess.D4,60,70,S,True,CO,1,24); ring(c,chess.D1,60,70,S,True,CO,1); c.restore()
who_=char(c,'sam',1450,975,1.72,1.5,.8,.5,'shock',(-1,.1),False,0)
rr(c,1070,30,790,170,30,fill(INK)); rr(c,1080,40,770,150,24,stroke(CO,9)); txt(c,'xQc PLAYED THIS',1465,150,100,'cb','FFFFFF'); rr(c,30,660,1010,400,34,fill(INK,.96)); rr(c,42,672,986,376,26,stroke(AM,9))
for q,cc in((9,INK),(0,AM)): txt(c,'1 MOVE.',95+q,845+q,172,'big',cc,'l'); txt(c,'NO WIN.',95+q,1015+q,172,'big',cc,'l')
vignette(c); im=s.makeImageSnapshot(); o=surf(1280,720); o.getCanvas().drawImageRect(im,skia.Rect.MakeWH(1280,720),skia.SamplingOptions(skia.CubicResampler.Mitchell())); o.makeImageSnapshot().save('thumb.png')
