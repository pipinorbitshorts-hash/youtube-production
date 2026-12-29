import sys,importlib,eng,skia,time
M=importlib.import_module(sys.argv[1]);S=M.build();n=int(sys.argv[2]);W=int(sys.argv[3]);out=sys.argv[4]
ts=[]
for a in sys.argv[5:]:
    i,r=a.split(':');s=S[int(i)]
    if '/' in r:k=int(r[1:]);ts+=[(s,s.t*(j+.5)/k) for j in range(k)]
    elif '-' in r:x,y,st=map(float,r.split('-'));ts+=[(s,x+st*j) for j in range(int((y-x)/st)+1)]
    else:ts.append((s,float(r)))
h=W*9//16;R=(len(ts)+n-1)//n;sh=skia.Surface(n*W,R*h);c=sh.getCanvas();sf=skia.Surface(1920,1080);t0=time.time()
for i,(s,t) in enumerate(ts):
    eng.draw(s,t,sf);c.drawImageRect(sf.makeImageSnapshot(),skia.Rect.MakeXYWH(i%n*W,i//n*h,W,h),eng.LIN);eng.text(c,f'{s.name} {t:.1f}',i%n*W+4,i//n*h+18,18,'#ff0',0,.2)
print((time.time()-t0)/len(ts),'s/frame');sh.makeImageSnapshot().save(out,skia.kJPEG,88)
