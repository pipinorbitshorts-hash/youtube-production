import soundfile as sf, numpy as np, os, pickle, re
from script import B
from tts import key
FPS=30
def build():
    t=0; items=[]; shots=[]; ev={}; secs=[]
    for b in B:
        if b['k']=='S': secs.append((b['name'],t,b['title'])); continue
        if b['shot']: shots.append((t,b['shot']))
        if b['ev']: assert b['ev'] not in ev,b['ev']; ev[b['ev']]=t
        if b['k']=='P': t+=b['d']; continue
        f=f"vo/{key(b)[0]}.wav"; d=sf.info(f).duration
        items.append(dict(who=b['who'],t0=t,t1=t+d,f=f,cap=b['cap'],mood=b['mood'])); t+=d+b['gap']
    return items,shots,ev,secs,t
def mouths(items,total):
    n=int(total*FPS)+2; M=np.zeros(n); Wd=np.full(n,.5)
    for it in items:
        a,sr=sf.read(it['f']); h=sr//FPS; k=len(a)//h+1; a=np.pad(a,(0,h*2)); f0=int(round(it['t0']*FPS))
        r=[];w=[]
        for i in range(k):
            x=a[i*h:i*h+int(h*1.4)]; e=np.sqrt(np.mean(x**2)); r.append(e)
            S=np.abs(np.fft.rfft(x*np.hanning(len(x)))); fr=np.fft.rfftfreq(len(x),1/sr); b=(fr>200)&(fr<4000); w.append((S[b]*fr[b]).sum()/(S[b].sum()+1e-6))
        r=np.array(r); r=np.clip(r/(np.percentile(r,92)+1e-6),0,1.1)**.8; r[r<.12]=0
        r=np.convolve(np.pad(r,1,mode='edge'),[.2,.6,.2],'valid'); w=np.clip((np.array(w)-600)/1300,0,1); w=np.convolve(np.pad(w,1,mode='edge'),[.25,.5,.25],'valid')
        for i in range(k):
            if f0+i<n: M[f0+i]=r[i]; Wd[f0+i]=w[i]
    return M,Wd
def chunks(s,mx=62):
    parts=re.findall(r'(?:[^,.?!]|[,.?!](?=\S))+[,.?!]*\s*',s); out=[]; cur=''
    for p in parts:
        if len(cur)+len(p.strip())<=mx and not re.search(r'[.?!]\s*$',cur) or (cur and len(cur)<14 and len(cur)+len(p)<=mx): cur+=p
        else:
            if cur: out.append(cur.strip())
            cur=p
    if cur: out.append(cur.strip())
    r=[]
    for o in out:
        while len(o)>mx:
            half=o.rfind(' ',0,min(mx,len(o)//2+8)); r.append(o[:half]); o=o[half+1:]
        r.append(o)
    return r
def caps(items):
    out=[]
    for it in items:
        ch=chunks(it['cap']); n=[len(x)+4 for x in ch]; T=sum(n); t=it['t0']
        for x,k in zip(ch,n):
            d=(it['t1']-it['t0'])*k/T; out.append((t,t+d,it['who'],x)); t+=d
    return out
if __name__=='__main__':
    it,sh,ev,se,t=build(); M,Wd=mouths(it,t); cp=caps(it)
    # hold captions through small gaps
    cp=[(a,min(b+.25,cp[i+1][0]) if i+1<len(cp) else b+.25,w,x) for i,(a,b,w,x) in enumerate(cp)]
    pickle.dump((it,sh,ev,se,t,M,Wd,cp),open('tl.pkl','wb')); print(t,len(sh),max(len(c[3]) for c in cp))
    def ts(x): m=int(x*1000); return f"{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}"
    from eng import CH
    open('one-controller.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{CH[w]['name']}: {x}\n" for i,(a,b,w,x) in enumerate(cp)))
