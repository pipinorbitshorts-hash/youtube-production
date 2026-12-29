import soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L=dict(i1="This glass can't hold one more drop.",i2="And all of that ice is about to melt.",i3="So, does the napkin get wet?",i4="Spills, or stays?",i5="The ice is gone. And the napkin? Still dry.",i6="Floating ice pushes aside its own weight in water.",i7="So when it melts, it only fills the space it was already pushing aside.",i8="So, nothing spills.",i9="Well. Almost nothing.")
for n,s in L.items():
    a,sr=k.create(s,voice='am_puck',speed=1.08,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
