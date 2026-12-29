"""Replays every rule against the scores used on screen."""
from shots import *
import itertools
from script import B
S1={w:(n if list(PK1.values()).count(n)==1 else 1) for w,n in PK1.items()}; assert all(R[w][0]==S1[w] for w in PL)
assert len(LP)==67 and [sum(1 for p in LP if p[2]==z) for z in range(3)]==[19,26,22]; assert all(R[w][1]==10-abs(GU[w]-67)//3 for w in PL)
for a,b,k in(('mags','theo','sl_a'),('baxter','wren','sl_b'),('juno','otis','sl_c')):
    x=WR[k]; p=x if sum(x)<=14 else (3,3); assert (R[a][2],R[b][2])==tuple(p)
assert sorted(sorted(PL,key=lambda w:-tot(w,3))[:4])==sorted(F4) and [tot(w,3) for w in('mags','baxter','wren','juno','otis','theo')]==[27,25,23,21,14,13]
sol=[p for p in itertools.permutations([10,7,4,1]) if (lambda A,B_,C,D:all(s==(v>=7) for s,v in zip([D<B_,B_==10,C!=10,B_==10],p)))(*p)]; assert sol==[(VW['A'],VW['B'],VW['C'],VW['D'])]
assert all(R[w][3]==VW[PK4[w]] for w in F4); assert R['wren'][4]==6 and R['juno'][4]==R['baxter'][4]==8 and R['mags'][4]==1
assert abs(10*5/7+2/7-7.43)<.01 and 8*6/8+2/8==6.25
assert [tot(w,5) for w in F4]==[39,38,37,36] and [min(R[w]) for w in F4]==[3,1,4,6]
for w in F4:
    off=sum(max(0,a-b) for a,b in zip(R[w],FG[w])); on=sum(max(0,b-a) for a,b in zip(R[w],FG[w])); assert off==2*on,(w,off,on)
def best(ch): return max(m for m in range(1,11) if sum(max(0,x-m) for x in ch)>=2*sum(max(0,m-x) for x in ch))
assert {w:best(R[w]) for w in F4}=={'juno':7,'mags':6,'baxter':6,'wren':7}; assert {w:min(FG[w]) for w in F4}=={'juno':6,'mags':6,'baxter':5,'wren':7}
assert not any(R['wren'][i]==max(R[w][i] for w in R if len(R[w])>i) for i in range(5))
print('ALL RULES CHECK OUT', TOT/60,'min')
