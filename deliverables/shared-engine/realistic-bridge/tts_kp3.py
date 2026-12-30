import soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L=dict(f1="One fork on a toothpick? Nope.",f2="So, add a second fork.",f3="Fall, or float?",f4="It just hangs there.",f5="You can even poke it.",f6="The heavy handles reach back around the glass.",f7="So the balance point hangs just below the rim.",f8="Tip it, and gravity swings it back.",f9="And the rest of the toothpick? Not needed.",
f10="Now, try it with just one.",
c1="Can you pull the tablecloth, and keep the dishes?",c2="First, nice and slow.",c3="Oops. They came along for the ride.",c4="Okay. Now, fast.",c5="Stay, or smash?",c6="They barely moved!",c7="The cloth does drag them forward, with friction.",c8="But only for about a tenth of a second.",c9="That's too short to get them going.",c10="Practice with plastic cups. Trust me.",c11="So, which would you pull first?")
for n,s in L.items():
    a,sr=k.create(s,voice='am_puck',speed=1.08,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
