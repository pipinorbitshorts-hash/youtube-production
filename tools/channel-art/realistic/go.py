import sys,time,importlib
from kit import *
mod,slug,mode,scale,smp,out=sys.argv[1:7];reset();t=time.time();importlib.import_module(mod).S[slug](mode);render(out,*((1000,1000) if mode=='a' else(2560,1440)),int(smp),float(scale));print(slug,mode,round(time.time()-t),'s')
