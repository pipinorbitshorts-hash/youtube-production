"""Run with Python and Pillow. Press 1, 2 or 3 to race. R resets."""
import random,math,sys,functools,time
from PIL import Image,ImageDraw,ImageFont
colors=['#28bdff','#ffce43','#ff4159']
@functools.lru_cache(None)
def font(n):return ImageFont.truetype(__import__('os').environ.get('GAME_FONT','DejaVuSans-Bold.ttf'),n)
def hole(beat):
 b=beat%4
 return min(b,4-b)
def race(lane,b):
 assert lane in (0,1,2)
 x=hole(min(2,b))
 hit=b>=2 and lane!=hole(2)
 return x,min(b,2) if hit else b,('BLOCKED' if hit else 'CLEAR' if b>=2 else '')
random.seed(61)
sky=Image.new('RGB',(540,960));d=ImageDraw.Draw(sky)
for i in range(960):
 a=math.exp(-((i-363)/118)**2);d.line((0,i,540,i),fill=(int(8+108*a),int(13+36*a),int(36+126*a)))
for i in range(140):
 x=random.randrange(540);y=random.randrange(340);d.point((x,y),'#bdaefd')
for i in range(3):
 for x in range(-5,540,20):
  y=random.randrange(220+32*i,353);d.rectangle((x,y,x+19,400),fill=['#523e91','#342862','#191b42'][i])
  for h in range(y+6,360,8):
   if random.random()<.55:d.line((x+3,h,x+9,h),'#8870bd')
def frame(t,lane,b,cap,label,shot,preview=False):
 im=sky.copy();d=ImageDraw.Draw(im)
 def txt(x,y,s,n,c='white'):
  while font(n).getlength(s)>470:n-=1
  d.text((x,y),s,font=font(n),anchor='mm',fill=c,stroke_width=2,stroke_fill='#090c22')
 g,pos,state=race(lane,b)
 opening=g
 if preview:pos=0;state="";opening=hole(b)
 zoom=[1,.95,1.04,1.02][shot%4]+.012*math.sin(3*t)
 cam=[0,.86,-.87,0][shot%4]+.09*math.sin(t*2)
 def P(x,z,y=0):
  s=zoom*460/(z+4.7)
  return (270+(x-cam)*s+cam*59,310+(4.55-y)*s)
 def poly(points,c):d.polygon([P(*v) for v in points],fill=c)
 def box(x,z,w,h,depth,c,top,side):
  l=x-w/2;r=x+w/2
  poly([(l,z,0),(r,z,0),(r,z,h),(l,z,h)],c)
  u=l if x>cam else r
  poly([(u,z,0),(u,z+depth,0),(u,z+depth,h),(u,z,h)],side)
  poly([(l,z,h),(r,z,h),(r,z+depth,h),(l,z+depth,h)],top)
 for i in range(3):
  a=i*1.6-2.4
  poly([(a,-2),(a+1.6,-2),(a+1.6,80),(a,80)],['#0b3659','#413333','#451837'][i])
  for x in [a+.04,a+1.56]:d.line([P(x,-2),P(x,75)],colors[i],3)
  for n in range(28):
   z=n*1.5-(t*2)%1.5
   d.line([P(a+.1,z),P(a+1.5,z)],['#185484','#755337','#872644'][i],1)
  for z in [.18,2.48,4.78]:
   d.line([P(a+.54,z),P(a+.8,z+.36),P(a+1.06,z)],colors[i],4)
 for n in range(14,0,-1):
  z=n*2-(t*2)%2
  for sign in [-1,1]:
   x=sign*2.58;box(x,z,.16,.95,.2,'#383863','#e2ffff','#151530');d.line([P(x,z,.12),P(x,z,.88)],'#8effff',2)
 def gate():
  for i in range(3):
   x=(i-1)*1.6;h=2.23*min(1,abs(i-opening))
   if h>.02:
    box(x,6,1.54,h,.4,'#3d4163','#b4c3d9','#171830')
    for n in range(1,5):
     d.line([P(x-.73,6,h*n/5),P(x+.73,6,h*n/5)],'#151830',3)
    d.line([P(x-.7,6,h),P(x+.7,6,h)],'#ff8062',4)
   d.line([P(x-.74,6,2.32),P(x+.74,6,2.32)],colors[i],6)
   txt(*P(x,6,2.78),str(i+1),26,colors[i])
  for x in [-2.4,-.8,.8,2.4]:box(x,6,.07,2.32,.34,'#a6aec0','white','#686891')
 def car():
  x=(lane-1)*1.6;z=1+pos*2.5
  def p(u,v,h):return P(x+u,z+v,h)
  poly([(x-.53,z-.76),(x+.53,z-.76),(x+.51,z),(x-.51,z)],'#090e20')
  for s in [-1,1]:
   box(x+s*.39,z-.73,.23,.28,.61,'#141526','#343a55','#0c0e19')
   d.line([p(.39*s,-.77,.14),p(.39*s,-.8-.14*math.sin(30*t),.13)],'#55ffff',6)
  box(x,z-.7,.68,.34,.69,'#bec6df','#ffffff','#5c6890')
  box(x,z-.5,.46,.49,.36,'#192348','#344071','#000917')
  d.line([p(-.39,-.73,.25),p(.39,-.73,.25)],'#ff3654',4)
  d.line([p(-.48,-.79,.44),p(.48,-.79,.44)],'#fff2cc',5)
 if pos>2.28:car();gate()
 else:gate();car()
 txt(253,64,'CHECKPOINT   /   CHAOS',19,'#a4ecff')
 txt(253,118,label,37,'#ffdd74' if not state else '#79ffbe')
 for i in range(3):
  x=148+i*112;d.rounded_rectangle((x-48,174,x+48,209),9,fill='#0f1831',outline=colors[i],width=2)
  txt(x,190,['1   BLUE','2   GOLD','3   RED'][i].replace('GOLD','YELLOW'),19,colors[i])
 txt(250,791,cap,39)
 d.rectangle((0,0,int(540*t/38),4),fill='#61ffde')
 return im
if __name__=='__main__':
 import tkinter as tk
 from PIL import ImageTk
 win=tk.Tk();panel=tk.Label(win);panel.pack();start=None;lane=1
 def key(e):
  global start,lane
  if e.char=='r':start=None
  if e.char in ['1','2','3'] and start==None:lane=int(e.char)-1;start=time.monotonic()
 def loop():
  b=min(2.35,(time.monotonic()-start)/1.25) if start else 0
  img=ImageTk.PhotoImage(frame(b,lane,b,'R to reset' if start else 'Press 1, 2 or 3',race(lane,b)[2] or 'TWO BEATS',0))
  panel.configure(image=img);panel.img=img;win.after(25,loop)
 win.bind('<Key>',key);loop();win.mainloop()
