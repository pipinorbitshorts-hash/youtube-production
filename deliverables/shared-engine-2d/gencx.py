import json,chess
G=[.3,.25,3.1,.5,.5,.45,.55,.4,.2]
def mk(n,date,flip,fen,lines,segs,marks,arrows,heads,stamps,flash,win,tempo):
    L=[]
    for i,t in enumerate(lines,1):
        d={'id':f'x{i}','text':t,'gap':G[i-1]}
        if 'xQc' in t:d['say']=t.replace("xQc's","X Q C's").replace('xQc','X Q C')
        L.append(d)
    json.dump({'voice':6,'speed':1.1,'tail':1.0,'lines':L},open(f'scripts/cx{n}.json','w'),indent=1)
    S=[{'t':0,'fen':fen}]
    for t,rw,f,mv in segs:
        s={'t':t,'fen':f or fen,'moves':mv}
        if rw:s['rewind']=1
        S.append(s)
    C={'date':date,'cd':'x3$+.05','tempo':tempo,'segs':S,'marks':marks,'arrows':arrows,'heads':heads,'stamps':stamps,'flash':flash,'win':win}
    if flip:C['flip']=1
    json.dump(C,open(f'scripts/cx{n}.board.json','w'))
def after(f,ms):
    b=chess.Board(f)
    for m in ms.split():b.push_san(m)
    return b.fen()
A='r3kb1r/pp3p1p/3p2pn/1Qp1p3/3nP2q/2N2P1P/PPPP1P2/R1B1KBR1 b Qkq - 3 11'
mk(7,'April 13, 2026',1,A,["xQc can win a queen in one move. And he misses it.","He's Black, at the bottom, and he's in check. He has four legal moves.","Find the one that wins.","xQc blocked with the knight. So White's queen took a pawn, then the knight, then a rook.","Rewind. Look at that same knight.","It doesn't have to block. It can just take the queen.","White's bishop takes back. But a queen for a knight? Every time.","Instead, that queen lived. And seven moves later, she gave checkmate.","In check? Look for a capture first."],
 [('x4:blocked-.1',0,0,[['x4:blocked','d4c6'],['x4:took','b5b7'],['x4:then-.3','h4d8'],['x4:then+.05','b7c6'],['x4:rook-.4','d8d7'],['x4:rook','c6a8']]),('x5',1,0,[['x6:take','d4b5'],['x7:takes','f1b5']]),('x8',0,after(A,'Nc6 Qxb7 Qd8 Qxc6+ Qd7 Qxa8+ Ke7 Bb5 Qxh3 Qxa7+ Kf6 Nd5+ Ke6'),[['x8:gave','a7d7']])],
 [['x2:check-.2','x3','e8','r'],['x5:knight-.2','x6:take','d4','y'],['x6:take+.3','x7','b5','g'],['x8:checkmate','x9$+2','e6','r']],[['x2:check-.3','x3','b5','e8','r'],['x6:just-.2','x6:take+.1','d4','b5','g']],
 [[0,'WIN A QUEEN','w'],['x1:misses-.2','HE MISSED IT','p'],['x2','BLACK TO MOVE','w'],['x3','1 OF 4 WINS','y'],['x4','WHAT xQc PLAYED','p'],['x5','THE ANSWER','g'],['x8','7 MOVES LATER...','p'],['x9','LOOK FOR CAPTURES','y']],
 [['x6:queen','x7','QUEEN WON',1010,'g'],['x8:checkmate','x9','CHECKMATE',430,'r']],[['x6:take+.2','g']],['x6:queen'],[96,124,112])
B='2k5/ppp5/3b4/8/3Q4/3P3P/PP4KP/2R5 w - - 3 24'
mk(8,'April 9, 2026',0,B,["xQc had two queens in this game, and still lost. This is the move he missed.","He's White, in a one-minute game, with 19 seconds left.","Find the move that forces checkmate.","xQc gave check in the corner. The king just steps up.","Rewind. The answer? Queen takes the bishop.","That pawn looks like it takes back. It can't. The rook pins it to the king.","So the rook slides over, the queen breaks in, and that's checkmate.","Instead, the game dragged on. He got up to two queens, and his clock hit zero.","Did you see the pin?"],
 [('x4:gave-.1',0,0,[['x4:gave','d4h8'],['x4:steps','c8d7']]),('x5',1,0,[['x5:takes','d4d6'],['x7-.1','c7c6'],['x7:slides','c1e1'],['x7:over+.25','b7b6'],['x7:breaks','d6c6'],['x7:in+.2','c8d8'],['x7:checkmate-.2','e1e8']]),('x8',0,'8/8/1p6/pP6/P2bQ3/2kP1Q2/6KP/8 w - - 15 46',[])],
 [['x5:takes+.3','x6','d6','g'],['x6:pawn','x7-.1','c7','y'],['x6:king-.1','x7-.1','c8','r'],['x7:checkmate','x8','d8','r'],['x8:two','x9$+2','e4','y'],['x8:two+.2','x9$+2','f3','y']],[['x6:rook','x7-.1','c1','c8','g']],
 [[0,'2 QUEENS. STILL LOST.','p'],['x1:move-.3','THE MOVE HE MISSED','y'],['x2','WHITE TO MOVE','w'],['x3','FORCE CHECKMATE','y'],['x4','WHAT xQc PLAYED','p'],['x5','THE ANSWER','g'],['x8','21 MOVES LATER...','p'],['x9','DID YOU SEE IT?','y']],
 [['x7:checkmate','x8','CHECKMATE',900,'g'],['x8:zero-.2','x9','OUT OF TIME',430,'r',110]],[['x5:takes+.2','g']],['x7:checkmate'],[104,132,116])
C='r1bq1rk1/pp1pbppp/5n2/2B1Q3/4P3/2N5/PPP2PPP/R3KB1R b KQ - 0 9'
mk(9,'April 9, 2026',1,C,["One quiet move here wins a whole bishop. And xQc misses it.","He's Black, at the bottom. White's bishop just grabbed a pawn.","Find the move. Hint: it isn't a capture.","xQc traded bishops. It's not terrible. But he's still a pawn down.","Rewind. The answer is a pawn. One square, to d6.","Look what it hits. The queen, and the bishop, at the same time.","White can only save one. The queen runs, and the pawn eats the bishop.","That's a fork. xQc went on to lose this game.","Did you spot the little guy?"],
 [('x4:traded-.1',0,0,[['x4:traded','e7c5'],['x4:bishops+.2','e5c5']]),('x5',1,0,[['x5:one','d7d6'],['x7:runs-.1','e5g3'],['x7:eats','d6c5']])],
 [['x1:bishop-.1','x2','c5','y'],['x2:bishop','x3','c5','r'],['x5:pawn','x5:one','d7','y'],['x6:queen','x7:runs','e5','r'],['x6:bishop','x7:eats','c5','r'],['x7:eats+.2','x8','c5','g']],[['x6:queen-.1','x7:runs','d6','e5','g'],['x6:bishop-.1','x7:runs','d6','c5','g']],
 [[0,'WIN A BISHOP','w'],['x1:misses-.2','HE MISSED IT','p'],['x2','BLACK TO MOVE','w'],['x3','NOT A CAPTURE','y'],['x4','WHAT xQc PLAYED','p'],['x5','THE ANSWER','g'],['x9','DID YOU SEE IT?','y']],
 [['x7:bishop','x8','BISHOP WON',900,'g']],[['x5:one+.2','g']],['x7:bishop'],[96,124,112])
D='r2qk1nr/pQp2pp1/4p2p/4b3/2Pp4/P2P3P/1P3PP1/RN2KB1R w KQkq - 0 12'
mk(10,'June 1, 2026',0,D,["xQc has two checks here. One wins a bishop. After the other, he loses his queen.","He's White, and Black's king is stuck in the middle.","Which check do you play?","xQc checked on c6. The king steps aside.","So he checks again, and takes a pawn. And then, this.","Bishop check. And behind it, Black's queen is staring right at his. She's gone.","Rewind. The right check was b5.","It hits the king and the bishop together. Black has to save the king, so the bishop is free.","Two squares, side by side. Which one did you pick?"],
 [('x4:checked-.1',0,0,[['x4:checked','b7c6'],['x4:steps','e8f8'],['x5:checks','c6c5'],['x5:again+.1','e5d6'],['x5:takes','c5d4'],['x5:this-.1','d6b4']]),('x7',1,0,[['x7:b5-.2','b7b5'],['x8:save','c7c6'],['x8:bishop+3.1','b5e5']])],
 [['x1:two','x2','b5','y'],['x1:two+.2','x2','c6','y'],['x2:king','x3','e8','r'],['x3','x3$+3','b5','y'],['x3','x3$+3','c6','y'],['x6:check','x7','e1','r'],['x6:staring','x7','d4','r'],['x8:king','x8:save','e8','r'],['x8:bishop','x8:save','e5','r'],['x9:squares','x9$+2','b5','g'],['x9:squares','x9$+2','c6','r']],[['x6','x7','b4','e1','r'],['x6:staring-.2','x7','d8','d4','r'],['x8:king-.1','x8:save','b5','e8','g'],['x8:bishop-.1','x8:save','b5','e5','g']],
 [[0,'2 CHECKS','w'],['x1:one','1 WINS A BISHOP','g'],['x1:after','1 GOES VERY BADLY','p'],['x2','WHITE TO MOVE','w'],['x3','WHICH CHECK?','y'],['x4','WHAT xQc PLAYED','p'],['x7','THE ANSWER','g'],['x9','WHICH DID YOU PICK?','y']],
 [['x6:gone-.1','x7','QUEEN LOST',560,'r'],['x8:free','x9','BISHOP WON',1010,'g']],[['x7:b5','g'],['x5:this','r']],['x8:free'],[96,124,112])
E_='rnb1kbnr/pp1p1ppp/2p1p3/4P3/8/2NB1N1P/PPPP1Pq1/R1BQK2R w KQkq - 0 7'
W=['g6','g5','g4','g3','h3','f3','f2','f1','g1','h1','h2']
mk(11,'May 26, 2026',0,E_,["Black's queen is attacking xQc's rook. But she's the one in trouble.","He's White, and it's only move seven.","Find the move that traps her.","The obvious move is rook to the side. But she grabs a pawn, and she's out.","Rewind. xQc went up instead. Rook to h2.","Now count her moves. She has eleven. And White can capture her after every single one.","So she took the rook, and the knight took her.","A queen for a rook, before move nine. And xQc won the game.","Did you see the trap?"],
 [('x4',0,0,[['x4:rook','h1g1'],['x4:grabs','g2h3']]),('x5',1,0,[['x5:Rook','h1h2'],['x7:took','g2h2'],['x7:knight+.2','f3h2']])],
 [['x1:queen','x2','g2','r'],['x1:rook','x2','h1','y'],['x4:out-.2','x5','h3','r'],['x6:count','x7','g2','y']]+[[f'x6:she+{.0+i*.11:.2f}','x7',s,'r',.6] for i,s in enumerate(W)]+[['x7:knight+.4','x8','h2','g']],[['x1:attacking','x2','g2','h1','r']],
 [[0,'TRAP THE QUEEN','w'],['x2','WHITE TO MOVE','w'],['x3','TRAP THE QUEEN','y'],['x4','THE OBVIOUS MOVE','p'],['x5','WHAT xQc PLAYED','g'],['x6','11 WAYS OUT?','y'],['x6:capture-.2','ZERO WAYS OUT','g'],['x9','DID YOU SEE IT?','y']],
 [['x4:out-.1','x5','ESCAPED',900,'r'],['x7:her-.1','x8','QUEEN WON',650,'g']],[['x5:Rook+.2','g']],['x7:her'],[96,124,112])
F='r6r/pp2Q1p1/1k1p3p/8/3NP3/3P4/PPP2PPP/R4RK1 w - - 1 19'
mk(12,'May 3, 2026',0,F,["xQc has checkmate in three moves. And this time, he finds it.","He's White, and Black's king is way out in the open.","Find the first move. Hint: it is a check.","Careful. Take this pawn, and the king just takes your queen.","Rewind. xQc took the other pawn. The king has one square, and goes there.","Knight in, check. The king runs again.","And now the smallest piece on the board. Pawn to a4. Checkmate.","The queen covers one side. The knight covers another. And the rook guards that little pawn.","Did you find all three?"],
 [('x4',0,0,[['x4:Take','e7b7'],['x4:takes','b6b7']]),('x5',1,0,[['x5:took','e7d6'],['x5:goes','b6a5'],['x6:in','d4b3'],['x6:runs','a5b5'],['x7:a4-.3','a2a4']])],
 [['x2:king','x3','b6','r'],['x5:one','x5:goes','a5','y'],['x7:Checkmate','x9$+2','b5','r'],['x8:queen+.2','x8:knight','a6','g'],['x8:queen+.2','x8:knight','b6','g'],['x8:queen+.2','x8:knight','c6','g'],['x8:queen+.2','x8:knight','c5','g'],['x8:queen+.2','x8:knight','b4','g'],['x8:knight+.2','x8:rook','a5','g']],[['x7:smallest','x7:a4-.3','a2','a4','y'],['x8:queen','x8:knight','d6','a6','g'],['x8:knight','x8:rook','b3','a5','g'],['x8:rook','x9','a1','a4','g']],
 [[0,'MATE IN THREE','w'],['x1:this-.1','HE FOUND IT','g'],['x2','WHITE TO MOVE','w'],['x3','START WITH A CHECK','y'],['x4','THIS PAWN?','p'],['x5','WHAT xQc PLAYED','g'],['x9','DID YOU FIND IT?','y']],
 [['x4:queen-.1','x5','OOPS',900,'r'],['x7:Checkmate','x8','CHECKMATE',430,'g']],[['x7:a4','g']],['x7:Checkmate'],[96,124,112])
