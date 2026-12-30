# Makes the review sheets: python3 check.py <out folder>
import sys,os
from PIL import Image,ImageDraw
o=sys.argv[1];L=[l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'order.txt'))]
L=[s for s in L if os.path.exists(f'{o}/{s}/banner.jpg')]
def circ(s,z):
    p=Image.open(f'{o}/{s}/profile.png').convert('RGB').resize((z,z),Image.LANCZOS);m=Image.new('L',(z*4,z*4));ImageDraw.Draw(m).ellipse((0,0,z*4-1,z*4-1),fill=255);return p,m.resize((z,z),Image.LANCZOS)
W=Image.new('RGB',(6*310,3*370),'white')
for i,s in enumerate(L):
    x,y=i%6*310+5,i//6*370+5
    for z,dx,dy in((290,0,0),(98,10,264),(48,130,300),(24,200,312)):
        p,m=circ(s,z);W.paste(p,(x+dx,y+dy),m)
W.save(f'{o}/pictures.jpg',quality=90)
B=Image.new('RGB',(3*620,6*350),'white')
for i,s in enumerate(L):
    B.paste(Image.open(f'{o}/{s}/banner.jpg').resize((610,343),Image.LANCZOS),(i%3*620+5,i//3*350+3))
B.save(f'{o}/banners-tv.jpg',quality=90)
D=Image.new('RGB',(1880,9*172),'white')
for i,s in enumerate(L):
    D.paste(Image.open(f'{o}/{s}/banner.jpg').crop((0,509,2560,932)).resize((935,155),Image.LANCZOS),(i%2*942,i//2*172+5))
D.save(f'{o}/banners-computer.jpg',quality=92)
for s in L:
    b=Image.open(f'{o}/{s}/banner.jpg');p=Image.open(f'{o}/{s}/profile.png');sz=os.path.getsize(f'{o}/{s}/banner.jpg');assert b.size==(2560,1440) and p.size==(1000,1000) and sz<6e6,(s,b.size,sz)
print(len(L),'channels, sizes fine')
