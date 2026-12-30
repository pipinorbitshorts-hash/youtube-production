import json,chess,chess.pgn,chess.engine,io
P='/home/user/jamie1377/chess-positional-complexity/Data/Data_xQcow1_chess_games.json'
raw=open(P).read()
try: G=json.loads(raw); G=G if isinstance(G,list) else list(G.values())
except Exception: G=[json.loads(l) for l in raw.splitlines() if l.strip()]
D={g['url'].split('/')[-1]:g for g in G}
e=chess.engine.SimpleEngine.popen_uci('/home/user/work/sf.sh',timeout=60)
for k,mv,me in[('168189837674',30,0),('168189837674',29,0),('168664973432',29,1),('168888246668',10,1),('166169314928',30,0),('167276792288',45,1),('167263185342',61,1)]:
    gm=chess.pgn.read_game(io.StringIO(D[k]['pgn']));h=gm.headers;n=gm;S=[];pos=None
    while n.variations:
        nx=n.variation(0);b=n.board()
        if b.fullmove_number==mv and b.turn==bool(me):pos=n
        S.append((b.fullmove_number,'w' if b.turn else 'b',b.san(nx.move),nx.clock()));n=nx
    b=pos.board();i=(mv-1)*2+(0 if me else 1)
    print('\n==',k,h['Date'],h['TimeControl'],h['Result'],h['Termination'].replace(h['White'],'W').replace(h['Black'],'B'),'total',len(S))
    print(b);print(b.fen(),'legal',[b.san(m) for m in b.legal_moves] if b.legal_moves.count()<23 else b.legal_moves.count())
    print('prev',S[i-3:i]);print('next',S[i:i+14],'...',S[-4:])
    for x in e.analyse(b,chess.engine.Limit(depth=24,time=8),multipv=4):print(x['score'].pov(bool(me)),x['depth'],b.variation_san(x['pv'][:12]))
e.quit()
