"""Y and B move empty tiles, Space steps forward, R resets."""
from gate import *
def act(state,key):
 p,a,b=state
 if key==' ' and p<7 and p+1 in (a,b,7):p+=1
 elif key in ['y','b']:
  i=int(key=='b');z=[a,b]
  if z[i]!=p and p+1<=6 and p+1 not in z:z[i]=p+1
  a,b=z
 return p,a,b
moves=[(0,1,' '),(6,7,'y'),(14,15,' '),(17,19,'y'),(20,21,' '),(22,23,'b'),(23,24,' '),(24,25,'y'),(25,26,' '),(26,27,'b'),(27,28,' '),(30,31,' ')]
initial=(0,1,2)
caps='Six gaps • Two tiles|Can you cross?|No jumping|Lift yellow?|Locked!|Keep your feet supported|Blue is free|Step onto blue|Yellow is free|Swing it forward|Step onto yellow|Bring blue around|What’s missing?|No bridge behind us|Six gaps • Two tiles|Step onto land|Try going back'.split('|')
def state(t):
 s=initial
 for lo,hi,k in moves:
  if t<lo:return (*s,0,0,0)
  n=act(s,k)
  if t<hi:
   f=(t-lo)/(hi-lo);u=.5-.5*math.cos(f*math.pi)
   return (*[x+(y-x)*u for x,y in zip(s,n)],math.sin(f*math.pi)*(n[0]-s[0]),1.32*math.sin(f*math.pi)*(n[1]!=s[1]),-1.32*math.sin(f*math.pi)*(n[2]!=s[2]))
  s=n
 return (*s,0,0,0)
assert state(32)[:3]==(7,5,6) and act((1,1,2),'y')==(1,1,2)
def view(t,st,caption,tag):
 p,a,b,step,dy,db=st
 im=sky.copy();d=ImageDraw.Draw(im)
 for row in range(360,960,4):
  c=int(34+18*math.sin(row/34+t));d.rectangle((0,row,540,row+3),(9,c,85))
 for i in range(95):
  x=(i*197+24*t)%560-10;y=360+(i*677)%600;d.line((x,y,x+11+6*math.sin(i+t),y),'#186696',2)
 j=int(t//2)%4
 scale=[1,1.22,1.04,1.18][j] if t<28 else 1
 sign=[1,-1,1,-1][j]
 def P(n,x=0,h=0):
  rel=n-3.5
  return (270+scale*(sign*rel*38+x*78)-sign*(scale-1)*(p-3.5)*38,524-scale*(rel*50-x*sign*24+h*74)+(scale-1)*(p-3.5)*50)
 def block(n,x,w,l,h,bot,top,side):
  def face(u,v,y):return P(n+u*l/2,x+v*w/2,y)
  pts=[face(-1,-1,h),face(-1,1,h),face(1,1,h),face(1,-1,h)]
  d.polygon(pts+[face(1,-1,bot),face(-1,-1,bot)],side)
  for u,v,r,s in [(-1,-1,-1,1),(-1,sign,1,sign)]:
   d.polygon([face(u,v,h),face(r,s,h),face(r,s,bot),face(u,v,bot)],side,outline='#12264b')
  d.polygon(pts,top,outline='#e2fcff',width=2)
 def tx(x,y,s,n,c='white'):
  while font(n).getlength(s)>466:n-=1
  d.text((x,y),s,font=font(n),fill=c,stroke_width=2,stroke_fill='#071733',anchor='mm')
 for i in range(1,7):
  d.line([P(i+u,v) for u,v in [(-.46,-.45),(-.46,.45),(.46,.45),(.46,-.45),(-.46,-.45)]],'#4382a2',2)
 for n in [7,0]:block(n,0,1.52,1,0,-.96,'#7be7b6','#226f63')
 tx(*P(7,0,.16),'END',18)
 for n,x,col,s in [(a,dy,'#ffc941','#c66422'),(b,db,'#31baff','#1d488d')]:
  block(n,x,.99,.96,.18*abs(x),.18*abs(x)-.24,col,s)
  tx(*P(n,x,.18*abs(x)+.1),('Y' if col=='#ffc941' else 'B'),18)
 cx,cy=P(p);d.ellipse((cx-24,cy-9,cx+24,cy+6),'#253448')
 for m in [-1,1]:
  block(p+m*.22*step,.17*m,.23,.35,.2+.08*step,0,'#faf6f0','#617291')
 h=.035*math.sin(4*t)+.13*step
 block(p,0,.48,.39,.68+h,.19+h,'#efeae3','#c3d7de')
 block(p,0,.72,.56,1.15+h,.62+h,'#ffffff','#cde1fb')
 x,y=P(p-.28,0,.85+h);w=scale*25
 d.rounded_rectangle((x-w,y-13,x+w,y+13),10,'#16233e')
 for m in [-1,1]:
  d.ellipse((x+m*w*.44-3,y-5,x+m*w*.44+3,y+5),'#4affef')
  x1,y1=P(p-step*m*.31,m*.36,.44+h);d.ellipse((x1-7,y1-8,x1+7,y1+8),'#ff7854','#fff1bc',2)
 tx(246,72,'CHECKPOINT   /   CHAOS',20,'#87fff4')
 tx(246,134,tag,36,'#ffda70')
 tx(246,822,caption,39)
 return im
if __name__=='__main__':
 if '--record' in sys.argv:
  for i in range(1020):
   t=i/30;st=state(t);p=st[0];tag='TILE LOCKED' if 6<=t<10 else 'CLEAR!' if p==7 else 'GAP    '+str(int(p))+'  /  6'
   sys.stdout.buffer.write(view(t,st,caps[i//60],tag).tobytes())
 else:
  import tkinter as tk
  from PIL import ImageTk
  root=tk.Tk();panel=tk.Label(root);panel.pack();s=initial
  def key(e=None):
   global s
   if e:s=initial if e.char=='r' else act(s,e.char)
   img=ImageTk.PhotoImage(view(0,(*s,0,0,0),'Y • B • Space   /   R resets','CLEAR!' if s[0]==7 else 'Cross six gaps'))
   panel.configure(image=img);panel.img=img
  key();root.bind('<Key>',key);root.mainloop()
