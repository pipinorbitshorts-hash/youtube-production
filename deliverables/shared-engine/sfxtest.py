import sys;N=sys.argv[1:];sys.path.insert(0,'.');sys.argv=['']
import sfx
sfx.Mix.out=lambda self,*a:print(a[0],'ok')
for n in N:getattr(sfx,n)()
