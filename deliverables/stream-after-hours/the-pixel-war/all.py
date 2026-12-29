import sys; from still import *
T_=[]
for i,(a,s) in enumerate(SH):
    if s[0] in('solo','duo'): continue
    b=SH[i+1][0] if i+1<len(SH) else TOT
    ev=[e for e in EV.values() if a+.5<e<b]; cuts=[a]+sorted(ev)+[b]; T_+= [cuts[j]+(cuts[j+1]-cuts[j])*.85 for j in range(len(cuts)-1)]
P=[T_[j:j+24] for j in range(0,len(T_),24)]
if sys.argv[1]=='n': print(len(T_),len(P)); sys.exit()
j=int(sys.argv[1]); sheet(P[j],f'k{j}.png',4,480)
