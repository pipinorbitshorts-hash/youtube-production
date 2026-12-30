import soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L=dict(g1="Don't tap the snow globe.",g2="Something taps back.",g3="Wait. What's in there?",g4="It's this forest.",g5="So, what's tapping us?",g6="And don't shake it.",g7="Too late.")
for n,s in L.items():
    a,sr=k.create(s,voice='am_michael',speed=.98,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
