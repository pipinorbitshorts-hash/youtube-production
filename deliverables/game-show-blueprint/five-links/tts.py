import hashlib,os,sys,json,numpy as np,soundfile as sf
os.environ['OMP_NUM_THREADS']='1'
import onnxruntime as ort
from script import B
VO=dict(ellis=('af_heart',1.0),juno=('af_bella',1.08),baxter=('am_fenrir',1.05),wren=('af_nicole',1.12),mags=('bf_emma',.95),theo=('am_puck',1.1),otis=('bm_george',.95),nico=('am_michael',1.04))
FIX={"kilos":"kilos"}
import re
VA=re.compile(r'(?<=Vault )A\b|\bA(?= and C)|\bA(?= has the ten)|(?<=look at )A\b|(?<=is in )A\b')
def key(b):
    v,s=VO[b['who']]; s=b['speed'] or s
    return hashlib.md5((f"{v}|{s}|{b['text']}"+('|vA' if VA.search(b['text']) else '')).encode()).hexdigest()[:12],v,s
if __name__=='__main__':
    from kokoro_onnx import Kokoro
    i,n=int(sys.argv[1]),int(sys.argv[2])
    so=ort.SessionOptions(); so.intra_op_num_threads=1
    k=Kokoro.from_session(ort.InferenceSession('/home/user/models/kokoro-v1.0.onnx',so,providers=['CPUExecutionProvider']),'/home/user/models/voices-v1.0.bin')
    os.makedirs('vo',exist_ok=True)
    for j,b in enumerate([b for b in B if b['k']=='L']):
        if j%n!=i: continue
        h,v,s=key(b); f=f'vo/{h}.wav'
        if os.path.exists(f): continue
        lg='en-gb' if v[0]=='b' else 'en-us'
        if VA.search(b['text']):
            ph=k.tokenizer.phonemize(VA.sub('Kay',b['text']),lg); assert re.search('k[ˈˌ]?eɪ',ph),ph
            a,sr=k.create(re.sub('k([ˈˌ]?)eɪ','ˈeɪ',ph),voice=v,speed=s,is_phonemes=True)
        else: a,sr=k.create(b['text'],voice=v,speed=s,lang=lg)
        nz=np.where(np.abs(a)>.01)[0]; a=a[max(0,nz[0]-600):nz[-1]+1800]
        r=np.sqrt(np.mean(a[np.abs(a)>.02]**2)); a=a*(.11/r); a=np.tanh(a*1.1)/1.1
        sf.write(f,a,sr)
