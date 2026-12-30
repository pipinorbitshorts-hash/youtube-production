import soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L=dict(k1="Everything here has the wrong inside.",k2="Eight ball?",k3="Coffee mug?",k4="Tennis ball?",k5="Last one. A rock?",k6="One more cut.")
for n,s in L.items():
    a,sr=k.create(s,voice='am_puck',speed=1.05,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
