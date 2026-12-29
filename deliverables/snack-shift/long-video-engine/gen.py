import sys,importlib,eng,os,numpy as np,soundfile as sf
from multiprocessing import Pool
def init():
    global K
    import onnxruntime as o
    from kokoro_onnx import Kokoro
    so=o.SessionOptions();so.intra_op_num_threads=1;K=Kokoro.from_session(o.InferenceSession('/home/user/models/kokoro-v1.0.onnx',so),'/home/user/models/voices-v1.0.bin')
def one(j):
    from scipy.signal import resample
    f,(v,sp,p,t)=j;a,sr=K.create(t,voice=v,speed=max(.5,sp/p),lang='en-gb' if v[0]=='b' else 'en-us');i=np.where(abs(a)>.012)[0];a=a[max(0,i[0]-300):i[-1]+1200]
    a=resample(a,int(len(a)/p));a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.13;a=np.tanh(a*1.1);sf.write(f+'.tmp.wav',a,sr);os.replace(f+'.tmp.wav',f)
if __name__=='__main__':
    M=importlib.import_module(sys.argv[1]);S=M.build();N=list(eng.NEED.items());print('lines to voice',len(N))
    if N:
        with Pool(4,init) as p:p.map(one,N,chunksize=4)
    eng.NEED.clear();S=M.build();T=0
    for s in S:print(f'{s.name:8s} {T:7.1f} {s.t:6.1f} lines {len(s.caps)}');T+=s.t
    print('TOTAL',T/60,'min')
