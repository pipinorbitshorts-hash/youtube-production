import sys,os,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('/tmp/k.onnx','/tmp/v.bin')
L={'p1':"Keep your eye on the pearl.",'p2':"Round one. Nice and easy.",'p3':"Left, middle, or right?",'p4':"It's on the right!",'p5':"Round two. Eleven moves. No blinking.",'p6':"Okay. Where is it now?",'p7':"Not the middle.",'p8':"It's on the left!",'p9':"Here's the path it took.",'p10':"So, how many did you get?",
'c1':"Somebody took the pearl. And exactly one of these crabs is lying.",'c2':"Red says, Blue has it!",'c3':"Blue says, no, Yellow has it!",'c4':"And Yellow says, not me!",'c5':"One liar. Who has the pearl?",'c6':"Say it's Red. Then Red is lying, and so is Blue. That's two liars. Nope.",'c7':"Say it's Yellow. Then Red is lying, and so is Yellow. Two again.",'c8':"But if it's Blue, only Blue is lying. Busted!",'c9':"And look back. Blue was sitting taller the whole time.",
't1':"This baby turtle wants to go home to Mom.",'t2':"But only one of these currents goes there.",'t3':"Pink, yellow, or green? Follow it with your eyes.",'t4':"Lock it in.",'t5':"Pink goes to the bubble vent. Whee! Back to the top.",'t6':"Yellow goes to the jellyfish disco. Fun, but not home.",'t7':"Green goes under, over, and straight to Mom!",'t8':"Did you follow the right one?"}
for n,s in L.items():
    a,sr=k.create(s,voice='af_heart',speed=1.12,lang='en-us');i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2),end=' | ')
