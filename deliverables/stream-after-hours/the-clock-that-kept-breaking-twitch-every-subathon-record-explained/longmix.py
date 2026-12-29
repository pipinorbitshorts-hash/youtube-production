# python3 longmix.py 01 02.. : chapter audio only -> out/subNN.wav
import sys,subprocess,mix2d as m
for n in sys.argv[1:]:
    m.start('sub'+n)
    try:m.subch(int(n));m.M.out('sub'+n,'/nonexistent.mp4','/tmp/x.mp4',duck=.4,mg=.34)
    except subprocess.CalledProcessError:pass
    print(n,'wav')
