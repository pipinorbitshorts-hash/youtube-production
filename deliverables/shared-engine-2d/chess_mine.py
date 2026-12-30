import json,chess,chess.pgn,chess.engine,io,sys
from concurrent.futures import ThreadPoolExecutor
P='/home/user/jamie1377/chess-positional-complexity/Data/Data_xQcow1_chess_games.json'
raw=open(P).read()
try: G=json.loads(raw); G=G if isinstance(G,list) else list(G.values())
except Exception: G=[json.loads(l) for l in raw.splitlines() if l.strip()]
USED={'169067771500','169266889516','168593649586','167050636130','167051001566','168952781472','169335414830'}
G=[g for g in G if g['url'].split('/')[-1] not in USED and g.get('rules','chess')=='chess']
def work(gs):
    e=chess.engine.SimpleEngine.popen_uci('/home/user/work/sf.sh',timeout=60);out=[]
    for g in gs:
        gm=chess.pgn.read_game(io.StringIO(g['pgn']))
        if gm is None: continue
        h=gm.headers; me=h['White'].lower()=='xqcow1'; n=gm
        while n.variations:
            nx=n.variation(0); b=n.board()
            if b.turn==me and b.fullmove_number>5 and b.legal_moves.count()>2:
                r=e.analyse(b,chess.engine.Limit(nodes=60000),multipv=2)
                s=[x['score'].pov(me).score(mate_score=10000) for x in r]
                m0=r[0]['score'].pov(me).mate()
                cl='MATE' if m0 and 0<m0<=4 and s[1]<9000 else 'ONLY' if s[0]-s[1]>350 and s[0]>-60 and s[1]<120 else None
                if cl:
                    hit=r[0]['pv'][0]==nx.move
                    q=b.san(r[0]['pv'][0])
                    out.append((cl,'HIT' if hit else 'MISS',m0,h['Date'],g['url'],h['Result'],'W' if me else 'B',b.fullmove_number,'best',q,'played',b.san(nx.move),s,'cap' if b.is_capture(r[0]['pv'][0]) else 'quiet',b.legal_moves.count(),len(b.piece_map()),g.get('time_class'),b.fen()))
            n=nx
        for o in out: print(*o,sep=' | ',flush=True)
        out=[]
    e.quit()
if __name__=='__main__':
    print(len(G),{g.get('time_class') for g in G},min(g['url'] for g in G),flush=True)
    with ThreadPoolExecutor(4) as ex: list(ex.map(work,[G[i::4] for i in range(4)]))
    print('DONE')
