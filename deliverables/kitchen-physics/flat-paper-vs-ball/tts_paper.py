import soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L=dict(p1="Same paper. Same weight. Not even close.",p2="I didn't add anything. I only changed the shape.",p3="Now, I take the air away.",p4="Which one lands first?",p5="It's a tie!",p6="Gravity was never the difference. The air was.",p7="On Apollo fifteen, David Scott tried it on the Moon, with a hammer and a feather.",p8="Also a tie.")
for n,s in L.items():
    a,sr=k.create(s,voice='am_puck',speed=1.08,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
