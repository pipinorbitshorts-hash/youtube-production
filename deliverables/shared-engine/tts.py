import sys,json,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('tts/kokoro-v1.0.onnx','tts/voices-v1.0.bin')
L={'kr':"One more time, slowly.",'k1':"Same ramp, same height. Who wins?",'k2':"Meatball?",'k3':"Cookie dough?",'k4':"Empty can?",'k5':"Or chicken broth?",'k6':"Lock it in. Go!",'k7':"Empty can is already in trouble.",'k8':"And the broth takes it!",'k9':"Here's why. The can spins, but the broth inside barely does. It just slides along for the ride.",'k10':"So almost all its energy goes into speed.",'k11':"The empty can is all rim. Half its energy gets wasted on spinning.",'k12':"Chicken broth. Undefeated."}
for n,s in L.items():
    a,sr=k.create(s,voice='am_puck',speed=1.12,lang='en-us');a=np.trim_zeros(a);i=np.where(abs(a)>.01)[0];a=a[max(0,i[0]-400):i[-1]+1500];sf.write(f'vo/{n}.wav',a,sr);print(n,round(len(a)/sr,2))
