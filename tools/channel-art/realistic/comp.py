import sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
F='/home/user/brand/node_modules/@fontsource/'
def font(n,f,s):return ImageFont.truetype(F+n+'/files/'+f+'.woff2',s)
def cover(im,w,h,cx=.5,cy=.5,zoom=1):
    k=max(w/im.width,h/im.height)*zoom;im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    x=min(max(0,int(im.width*cx-w/2)),im.width-w);y=min(max(0,int(im.height*cy-h/2)),im.height-h);return im.crop((x,y,x+w,y+h))
def load(n):return Image.open('p/'+n+'.jpg').convert('RGB')
def pop(im):return ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(1.08)).enhance(1.1)
def text(b,title,sub,tfont,note=None):
    d=ImageDraw.Draw(b);z=160
    while d.textlength(title,font=font(*tfont,z))>860:z-=4
    sh=Image.new('L',b.size,0);s=ImageDraw.Draw(sh);items=[(title,font(*tfont,z),690),(sub,font('fredoka','fredoka-latin-600-normal',48),690+z*.72)]
    if note:items.append((note,font('fredoka','fredoka-latin-600-normal',26),690+z*.72+64))
    for t,f,y in items:s.text((1280,y),t,font=f,fill=255,anchor='mm',stroke_width=10,stroke_fill=255)
    b.paste((0,0,0),(0,0),sh.filter(ImageFilter.GaussianBlur(20)).point(lambda v:int(v*.62)))
    d=ImageDraw.Draw(b)
    for t,f,y in items:d.text((1280,y),t,font=f,fill='white',anchor='mm')
def out(slug,p,b):
    p.resize((1000,1000),Image.LANCZOS).save(f'o/{slug}-profile.png');b.save(f'o/{slug}-banner.jpg',quality=92)
def feathered(b,im,x,y,w,h):
    m=Image.new('L',(w,h),0);ImageDraw.Draw(m).ellipse((w*.07,h*.07,w*.93,h*.93),fill=255);b.paste(im,(x,y),m.filter(ImageFilter.GaussianBlur(w*.05)))
def photo(slug,bg,left,right,prof,title,sub):
    b=ImageEnhance.Brightness(cover(load(bg[0]),2560,1440,*bg[1:]).filter(ImageFilter.GaussianBlur(28))).enhance(.72)
    feathered(b,pop(cover(load(left[0]),760,760,*left[1:])),230,340,760,760);feathered(b,pop(cover(load(right[0]),760,760,*right[1:])),1570,340,760,760)
    text(b,title,sub,('lilita-one','lilita-one-latin-400-normal'));out(slug,pop(cover(load(prof[0]),1000,1000,*prof[1:])),b)
import os;os.makedirs('o',exist_ok=True)
for a in sys.argv[1:]:
    if a=='paws':photo('pocket-paws-cinema',('cat-7969190',.5,.7),('dog-2309910',.56,.47,1.9),('cat-5069209',.37,.4,1.15),('cat-5069209',.36,.34,1.35),'Pocket Paws Cinema','Tiny animal movies, big feelings')
    if a=='reef':photo('reef-riddles',('clown-108878879',.6,.6),('clown-108878879',.18,.2,1.5),('oct-87323496',.42,.45,1.4),('clown-108878879',.2,.22,2.1),'Reef Riddles','Can you beat the octopus?')
    if a in('chess','kitchen'):
        slug,t,s,f,n={'chess':('xqc-game-tape-fan-review','GAME TAPE REPLAY','Chess moments, replayed move by move',('chakra-petch','chakra-petch-latin-700-normal'),'Independent fan review. Not affiliated with any player.'),'kitchen':('kitchen-physics','Kitchen Physics','Guess the winner, then see why',('lilita-one','lilita-one-latin-400-normal'),None)}[a]
        b=Image.open(f'p/{slug}-b.png').convert('RGB').resize((2560,1440),Image.LANCZOS);text(b,t,s,f,n);out(slug,Image.open(f'p/{slug}-a.png').convert('RGB'),b)
