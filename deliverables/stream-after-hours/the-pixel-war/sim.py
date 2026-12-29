"""Our own canvas model. 1 step = 1 s. Everyone gets one pixel per 300 s (+0-20 s of being human).
Attackers colour a random spot inside the picture. Defenders fix a random spot that looked wrong 3 s ago."""
import numpy as np, json
def run(W,groups,T,seed=0,bad0=None,snap=0,lag=3):
    """groups: list of (n,kind 'a'|'d',t_on,t_off,ready0) ; returns broken share per s, snapshots"""
    r=np.random.default_rng(seed); N=W*W; bad=np.zeros(N,bool) if bad0 is None else bad0.copy(); hist=[bad.copy()]*(lag+1); out=np.zeros(T); S=[]; waste=0; used=0
    nx=[(on+r.uniform(0,20 if rd else 300,n)) for n,k,on,off,rd in groups]
    for t in range(T):
        old=hist[0]; wrong=np.flatnonzero(old)
        for g,(n,k,on,off,rd) in enumerate(groups):
            if not on<=t<off: continue
            m=nx[g]<=t; c=int(m.sum())
            if not c: continue
            if k=='a': p=r.integers(0,N,c); bad[p]=True; nx[g][m]=t+300+r.uniform(0,20,c)
            elif len(wrong):
                p=r.choice(wrong,c); used+=c; waste+=c-len(np.unique(p[bad[p]])); bad[p]=False; nx[g][m]=t+300+r.uniform(0,20,c)
        hist=hist[1:]+[bad.copy()]; out[t]=bad.mean()
        if snap and t%snap==0: S.append(np.packbits(bad))
    return out,S,(waste/max(used,1)),bad
if __name__=='__main__':
    R={}; H=3600
    o,S,_,b=run(100,[(10000,'a',0,600,1)],620,1,snap=2); np.save('data/raid.npy',np.array(S)); R['raid']={str(k):round(float(o[k]),4) for k in(5,10,20,60,300,340,599)}
    o,S,w,_=run(100,[(200,'d',0,9*H,0)],9*H,2,bad0=np.ones(10000,bool),snap=60); np.save('data/rebuild.npy',np.array(S)); R['rebuild_done_h']=float(np.argmax(o==0)/H); R['rebuild_half_h']=float(np.argmax(o<.5)/H); R['waste']=w
    o,S,w,_=run(25,[(200,'d',0,2*H,0)],2*H,2,bad0=np.ones(625,bool),snap=10); np.save('data/small.npy',np.array(S)); R['small_done_min']=float(np.argmax(o==0)/60)
    o2,_,_,_=run(100,[(10000,'a',0,600,1),(200,'d',0,9*H,0)],9*H,3); R['fight_during_done_h']=float(np.argmax(o2[700:]==0)+700)/H; R['fight_during_at_600']=float(o2[599])
    R['tip']={}
    for a in(50,100,150,180,200,220,250,300,400,600,800):
        o,S,_,_=run(100,[(a,'a',0,48*H,0),(200,'d',0,48*H,0)],48*H,4,snap=600); R['tip'][a]=[round(float(o[24*H:].mean()),4),round(float(o[-1]),4)]
        if a in(100,180,200,220,400): np.save(f'data/tip{a}.npy',np.array(S))
    def night(shift,k=40,D=2):
        g=[(k,'a',0,24*H*D,0)]
        for d in range(D):
            g.append((200,'d',d*24*H,d*24*H+16*H,0))
            if shift: g.append((100,'d',d*24*H+16*H,d*24*H+24*H,0))
        return run(100,g,24*H*D,5,snap=300)
    o,S,_,_=night(0); np.save('data/night0.npy',np.array(S)); R['night_alone']=float(o[24*H-1])
    o,S,_,_=night(1); np.save('data/night1.npy',np.array(S)); R['night_ally']=float(o[24*H-1]); R['night_ally_max']=float(o.max())
    print(json.dumps(R,indent=0)); json.dump(R,open('data/res.json','w'))
