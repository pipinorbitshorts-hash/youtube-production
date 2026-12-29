# python3 longmix.py 01 02.. : chapter audio only -> out/subNN.wav
import sys,os,subprocess,mix2d as m
P=os.environ.get('PRE','sub')
for n in sys.argv[1:]:
    m.start(P+n)
    try:getattr(m,P+'ch')(int(n));m.M.out(P+n,'/nonexistent.mp4','/tmp/x.mp4',duck=.4,mg=.34)
    except subprocess.CalledProcessError:pass
    print(n,'wav')
