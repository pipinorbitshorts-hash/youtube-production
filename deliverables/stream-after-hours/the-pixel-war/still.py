import sys
from shots import *
def sheet(ts,out,cols=3,z=640):
    s=surf(); cc=s.getCanvas(); rows=-(-len(ts)//cols); o=surf(cols*z,rows*(z*9//16)); oc=o.getCanvas()
    import time
    for i,t in enumerate(ts):
        a=time.time(); cc.save(); frame(cc,t,int(t*30)); cc.restore(); im=s.makeImageSnapshot(); d=time.time()-a
        oc.drawImageRect(im,skia.Rect.MakeXYWH(i%cols*z,i//cols*(z*9//16),z,z*9/16),skia.SamplingOptions(skia.CubicResampler.Mitchell()))
        txt(oc,f'{t:.1f} {d*1000:.0f}ms',i%cols*z+8,i//cols*(z*9//16)+24,22,'cb','00FF66','l')
    o.makeImageSnapshot().save(out)
if __name__=='__main__': sheet([float(x) for x in sys.argv[2:]],sys.argv[1])
