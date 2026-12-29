import random,pickle,collections
M=["####################","#......#############","#.####.#############","#.####.#############","#.####............G#","#.vvvvvvvvvvvvvvvvv#","#..................#","#S.................#","####################"]
O=["####################"]+["#..................#"]*7+["####################"]; O=[list(r) for r in O]
for _y in range(1,8): O[_y][18]='G'
O[4][1]='S'; O=[''.join(r) for r in O]
DD=[(-1,0),(1,0),(0,-1),(0,1)]
def step(m,p,a):
    y,x=p; y2,x2=y+DD[a][0],x+DD[a][1]; c=m[y2][x2]
    if c=='#': return p
    if c=='v': return (y2+1,x2) if a==1 else p
    return (y2,x2)
def solve(m):
    g=next((y,x) for y,r in enumerate(m) for x,c in enumerate(r) if c=='G'); s=next((y,x) for y,r in enumerate(m) for x,c in enumerate(r) if c=='S')
    G_={(y,x) for y,r in enumerate(m) for x,c in enumerate(r) if c=='G'}; d={q:0 for q in G_}
    for _ in range(300):
        for y,r in enumerate(m):
            for x,c in enumerate(r):
                if c in '#v': continue
                for a in range(4):
                    q=step(m,(y,x),a)
                    if q!=(y,x) and q in d and d[q]+1<d.get((y,x),999): d[(y,x)]=d[q]+1
    opt={}
    for p in d: 
        b=[(d[step(m,p,a)],a) for a in range(4) if step(m,p,a)!=p and step(m,p,a) in d]
        if b: opt[p]=min(b)[1] if p not in G_ else 3
    return s,g,opt,d
def run(m,lag,noise,seed,cap,menu=False,troll=0):
    r=random.Random(seed); s,g,opt,d=solve(m); H=[s]*(lag+1); out=[(s,None,False)]; p=s; hold=0; used=False
    for t in range(cap):
        old=H[-1-lag]; u=r.random(); a=r.randrange(4) if u<noise else 1 if u<noise+troll else opt.get(old,3); k='r' if u<noise else 't' if u<noise+troll else 'h'
        if menu and not used and p==(4,6): used=True; hold=3
        if hold>0: hold-=1; out.append((p,(a,k),True))
        else: p=step(m,p,a); out.append((p,(a,k),False))
        H.append(p)
        if m[p[0]][p[1]]=='G': break
    return out
if __name__=='__main__':
    T={}; s,g,opt,d=solve(M); print('dist',d[s],'open',solve(O)[3][solve(O)[0]])
    T['solo']=run(M,0,0,1,99); T['perfect']=run(M,3,0,1,400); T['menu']=run(M,3,0,1,400,True); print(len(T['solo'])-1,len(T['menu'])-1,T['perfect'][-1])
    B_=[list(r) for r in M]; B_[5][6]='#'; T['block']=run([''.join(r) for r in B_],3,0,1,99); T['solo2']=T['solo']
    best=None
    for sd in range(1,60):
        o=run(M,3,.4,sd,4000)
        if o[-1][0]==g:
            n=len(o)-1; f=sum(1 for i in range(max(1,n-70),n) if o[i][0][0]==6 and o[i-1][0][0]==4)
            if n>90 and f in(1,2): print(sd,n,f); best=o; break
    T['noise']=best; T['troll']=run(M,3,.05,5,400,troll=.15)
    L=[len(run(O,3,.4,i,9999))-1 for i in range(400)]; med=sorted(L)[200]; i=next(i for i in range(400) if L[i]==med); T['openA']=run(O,3,.4,i,9999); print('open anarchy median',med)
    T['ledgeA']=run(M,3,.4,77,400)
    for n,m in(('openV',O),('ledgeV',M)):
        o=run(m,0,0,1,99); T[n]=[x for q in o for x in [q]*4][3:]; print(n,(len(o)-1)*4)
    pickle.dump(T,open('demos.pkl','wb'))
