"""Compile board ops to a keyframe list, validating every move."""
import chess, chess.pgn, io, json
from script import G
PG=None
def rest_moves(k):
    g=[json.loads(l) for l in open('/home/user/jamie1377/chess-positional-complexity/Data/Data_xQcow1_chess_games.json') if l.strip()][7]
    n=chess.pgn.read_game(io.StringIO(g['pgn'])); b=n.board(); out=[]
    for x in n.mainline():
        if b.fullmove_number>41: out.append(x.move)
        b.push(x.move)
    return out
def compile(beats_with_t):
    """returns list of states: (t, dict(fen,flip,mv,t_mv,arrows,rings,hl,last))"""
    ops=[]
    for t,op in beats_with_t:
        for o in op: ops.append((t+o[0],)+tuple(o[1:]))
    ops.sort(key=lambda o:o[0]); S=[]; b=chess.Board(); st=dict(fen=b.fen(),flip=False,mv=None,ar=[],ring=[],hl=[],last=[],clock=None)
    snd=[]
    def push(t): S.append((t,{**st,'ar':list(st['ar']),'ring':list(st['ring'])}))
    def domove(t,m,d=.42):
        cap=b.is_capture(m); st.update(fen=b.fen(),mv=(m.from_square,m.to_square,m.promotion),t_mv=t,d_mv=d,last=[m.from_square,m.to_square]); b.push(m); snd.append((t+d*.8,'cap' if cap else 'mv')); 
        if b.is_checkmate(): snd.append((t+d,'mate'))
        elif b.is_check(): snd.append((t+d,'chk'))
        push(t)
    for o in ops:
        t,k=o[0],o[1]
        if k=='nop': continue
        if k=='fen': b=chess.Board(o[2]); st.update(fen=o[2],flip=o[3]=='b',mv=None,ar=[],ring=[],hl=[],last=[],clock=None)
        elif k=='clr': st.update(ar=[],ring=[],hl=[])
        elif k=='mv': domove(t,b.parse_san(o[2])); continue
        elif k=='mvq':
            for x in o[2].split(): b.push_san(x)
            st.update(fen=b.fen(),mv=None,last=[])
        elif k=='rest':
            ms=rest_moves(7); assert ms[0]==b.parse_san('Kd4'),ms[0]
            for i,m in enumerate(ms): domove(t+i*8.6/len(ms),m,.13)
            assert b.is_checkmate(); continue
        elif k=='ar': st['ar'].append((t,chess.parse_square(o[2][:2]),chess.parse_square(o[2][2:])))
        elif k=='ring': st['ring']+=[(t+i*.25,chess.parse_square(q)) for i,q in enumerate(o[2].split())]
        elif k=='hl': st['hl']=[chess.parse_square(q) for q in o[2].split()]
        elif k=='clock': st['clock']=(o[2],o[3])
        else: raise Exception(k)
        push(t)
    return S,snd

def beats():
    import soundfile as sf,os
    from script import B
    from tts import key
    t=0; r=[]
    for b in B:
        if b['k']=='S': continue
        if b['op']: r.append((t,b['op']))
        if b['k']=='P': t+=b['d']; continue
        f=f"vo/{key(b)[0]}.wav"; d=sf.info(f).duration if os.path.exists(f) else .32*len(b['text'].split()); 
        for o in b['op']:
            if o[0]>d+b['gap']+.05: print('LATE',round(o[0]-d,1),o,b['text'][:50])
        t+=d+b['gap']
    return r,t
if __name__=='__main__':
    r,t=beats(); S,snd=compile(r); print(len(S),len(snd),t,t/60)
