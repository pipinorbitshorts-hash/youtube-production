import json,chess.pgn,io,re,pickle
g=[json.loads(l) for l in open('/home/user/jamie1377/chess-positional-complexity/Data/Data_xQcow1_chess_games.json') if l.strip()]
g.sort(key=lambda x:x['end_time']); o=[]
for x in g:
    h=chess.pgn.read_game(io.StringIO(x['pgn'])).headers; w='xqc' in h['White'].lower(); r=h['Result']
    o.append(('D' if r=='1/2-1/2' else 'W' if (r=='1-0')==w else 'L',w,re.sub(r'^\S+ (won|drawn)','',h['Termination']).split()[-1],h['Date'],len(list(chess.pgn.read_game(io.StringIO(x['pgn'])).mainline())),h['Round'],x['fen']))
pickle.dump(o,open('dots.pkl','wb')); print([(q[0],q[2],q[4],q[6][:22]) for q in o if q[3]=='2026.04.08'])
