import sys,glob
from PIL import Image,ImageDraw
d,out,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]); w=int(sys.argv[4]) if len(sys.argv)>4 else 270
fs=sorted(glob.glob(d+'/*.png')); h=w*16//9; R=-(-len(fs)//cols)
S=Image.new('RGB',(cols*w,R*h))
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB').resize((w,h)); ImageDraw.Draw(im).text((4,4),f'{int(f[-9:-4])/24:.2f}',fill='yellow'); S.paste(im,(i%cols*w,i//cols*h))
S.save(out)
