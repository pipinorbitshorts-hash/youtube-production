import os,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
k=Kokoro(os.path.expanduser('~/tts/kokoro-v1.0.onnx'),os.path.expanduser('~/tts/voices-v1.0.bin'))
L={'snow':[(.15,'His first snow day.'),(5.3,'Where did he go?'),(8.7,'Look out. Snow shark.'),(13.1,'It is circling.'),(17.65,'Boo!'),(21.7,'Now it is his turn.'),(25.3,'Now there are two.'),(31.5,'Much better view.')],
'photo':[(.15,'One nice photo. That is all.'),(2.95,'Bless you!'),(7.8,'Who invited the goat?'),(12.55,'Look at the camera.'),(17.25,'He saw a ball.'),(22.95,'Is it even on?'),(27.6,'So close.'),(29.6,'Okay. We give up.'),(33.5,'Perfect.')]}
for n,lines in L.items():
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'out/{n}_final.mp4','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
    vo=np.zeros(len(a),np.float32);duck=np.ones(len(a),np.float32);end=0
    for t,text in lines:
        x,sr=k.create(text,voice='am_michael',speed=1.0,lang='en-us');x=resample_poly(x,2,1).astype(np.float32);x*=.8/max(abs(x).max(),1e-6)
        i=int(t*48000);assert t>=end,(n,text,end);end=t+len(x)/48000;x=x[:len(a)-i];vo[i:i+len(x)]+=x;duck[max(0,i-4800):i+len(x)+4800]=.4
    duck=np.convolve(duck,np.ones(4800)/4800,'same')
    m=a*duck[:,None]+vo[:,None];sf.write(f'out/{n}_mix.wav',m,48000,subtype='FLOAT')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{n}_final.mp4','-i',f'out/{n}_mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k',f'out/{n}.mp4'],check=True)
    open(f'out/{n}.lines.txt','w').write('\n'.join(f'{t}\t{s}' for t,s in lines))
