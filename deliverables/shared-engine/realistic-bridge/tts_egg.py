import soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L=dict(e1="One of these eggs is raw. Which one?",e2="A spins fast and smooth.",e3="B is slow, and wobbly.",e4="Lock in your guess.",e5="Now stop both, just for a moment.",e6="Whoa. B starts again!",e7="You stopped the shell, but not the liquid inside.",e8="So it drags the shell back around.",e9="A boiled egg is one solid piece.",e10="So, A is boiled, and B is raw.",e11="Two more eggs. Ready?")
for n,s in L.items():
    a,sr=k.create(s,voice='am_puck',speed=1.08,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
