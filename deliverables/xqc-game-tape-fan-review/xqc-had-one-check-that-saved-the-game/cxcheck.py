# legal-move check of every line shown, and cue words, before rendering
import sys,json,chess,re
nm=lambda s:re.sub('[^a-z0-9]','',s.lower())
for n in sys.argv[1:]:
    C=json.load(open(f'scripts/{n}.board.json'));L=json.load(open(f'out/{n}.tl.json'))['lines']
    def chk(r):
        m=re.match(r'^(\w+?)(\$)?(?::([^+-]+))?([+-][\d.]+)?$',r) if isinstance(r,str) else None
        if m and m[3]:assert nm(m[3]) in [nm(w[0]) for w in L[m[1]]['words']],r
        if not m:return r
        l=L[m[1]];t=l['t1'] if m[2] else l['t0']
        if m[3]:t=next(x for w,x in l['words'] if nm(w)==nm(m[3]))
        return t+float(m[4] or 0)
    for g in C['segs']:
        b=chess.Board(g['fen']);last=chk(g['t'])
        for m in g.get('moves',[]):
            u=chess.Move.from_uci(m[1]);assert u in b.legal_moves,(n,m);print(n,f'{chk(m[0]):.2f}',b.san(u),'MATE' if (b.push(u) or b.is_checkmate()) else '');assert chk(m[0])>=last,(m,'out of order');last=chk(m[0])
    for k in('marks','arrows','stamps','notes'):
        for m in C.get(k,[]):assert chk(m[0])<chk(m[1]),m
    [chk(m[0]) for m in C['heads']+C.get('flash',[])];[chk(m) for m in C.get('win',[])]
