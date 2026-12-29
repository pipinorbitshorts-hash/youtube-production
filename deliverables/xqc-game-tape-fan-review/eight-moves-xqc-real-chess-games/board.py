from eng import *
import chess
LS,DS='E9DCC3','5C7F86'
WP,BP=('FBF4E4','4A3A38'),('2A2430','E8D9C0')
def piece(c,sym,x,y,s):
    """original flat pieces, 100-unit box centred at x,y"""
    f,o=WP if sym.isupper() else BP; k=sym.lower()
    with at(c,x,y,s/100):
        oval(c,0,38,33,7,fill('000000',.22))
        def body(p):
            c.drawPath(p,stroke(o,6)); c.drawPath(p,fill(f,1,lin((-30,0),(34,0),[col(lt(f,.15)),col(f),col(dk(f,.16 if sym.isupper() else .35))],[0,.5,1])))
        base=path([(-31,38),(-31,28),(-24,24),(24,24),(31,28),(31,38)])
        if k=='p':
            body(path([(-20,26),(-9,4),(-14,-4),(14,-4),(9,4),(20,26)])); body(base); p=skia.Path(); p.addCircle(0,-17,16); body(p)
        elif k=='r':
            body(path([(-20,26),(-16,-10),(16,-10),(20,26)])); body(base); body(path([(-25,-10),(-25,-36),(-13,-36),(-13,-28),(-6,-28),(-6,-36),(6,-36),(6,-28),(13,-28),(13,-36),(25,-36),(25,-10)]))
        elif k=='n':
            body(path([(-20,26),(-18,4,-2,-4),(-10,2,-20,4),(-30,2,-28,-8),(-20,-22,-10,-32),(-8,-40,-2,-44),(2,-36),(26,-26,22,26)])); body(base); circ(c,-6,-20,3.4,fill(o)); line(c,10,-28,14,8,stroke(o,3.5))
        elif k=='b':
            body(path([(-20,26),(-8,8),(8,8),(20,26)])); body(base); body(path([(0,-38),(24,-16,10,8),(-10,8),(-24,-16,0,-38)])); circ(c,0,-41,5.5,fill(f)); circ(c,0,-41,5.5,stroke(o,3)); line(c,3,-25,-5,-10,stroke(o,4))
        elif k=='q':
            body(path([(-22,26),(-31,-22),(-15,-6),(-10,-33),(0,-10),(10,-33),(15,-6),(31,-22),(22,26)])); body(base)
            for a,b in((-31,-25),(-10,-36),(10,-36),(31,-25)): circ(c,a,b,6,fill(o)); circ(c,a,b,4,fill(f))
        elif k=='k':
            line(c,0,-44,0,-22,stroke(o,13)); line(c,-9,-36,9,-36,stroke(o,13)); line(c,0,-44,0,-22,stroke(f,6)); line(c,-9,-36,9,-36,stroke(f,6))
            body(path([(-20,26),(-34,-6,-26,-20),(-12,-28,0,-14),(12,-28,26,-20),(34,-6,20,26)])); body(base)
def sq_xy(sq,x,y,S,flip):
    f,r=chess.square_file(sq),chess.square_rank(sq)
    if flip: f,r=7-f,7-r
    return x+(f+.5)*S,y+(7-r+.5)*S
def draw_board(c,fen,x,y,S,flip=False,move=None,k=1,hl=(),hlc='F2C14E',ghost=None,coords=True,shake=0):
    """move=(from,to,promo) animating with progress k from position fen"""
    rr(c,x-26,y-26,8*S+52,8*S+52,14,fill('0A0508',.35)) ; rr(c,x-20,y-20,8*S+40,8*S+40,10,fill('3A2A2C'))
    for r in range(8):
        for f in range(8): c.drawRect(skia.Rect.MakeXYWH(x+f*S,y+r*S,S,S),fill(LS if (r+f)%2==0 else DS))
    for q in hl:
        X,Y=sq_xy(q,x,y,S,flip); c.drawRect(skia.Rect.MakeXYWH(X-S/2,Y-S/2,S,S),fill(hlc,.62))
    if coords:
        for i in range(8):
            fl='abcdefgh'[7-i if flip else i]; rk=str(i+1 if flip else 8-i)
            txt(c,fl,x+i*S+S-13,y+8*S-8,24,'cb',LS if i%2==0 else DS); txt(c,rk,x+12,y+i*S+26,24,'cb',DS if i%2==0 else LS)
    b=chess.Board(fen); 
    if move:
        a,t=move[0],move[1]; e=ease(k); pc=b.piece_at(a); X0,Y0=sq_xy(a,x,y,S,flip); X1,Y1=sq_xy(t,x,y,S,flip)
        cap=b.piece_at(t); ep=None
        if pc and pc.piece_type==chess.PAWN and chess.square_file(a)!=chess.square_file(t) and not cap: ep=chess.square(chess.square_file(t),chess.square_rank(a))
        cas=None
        if pc and pc.piece_type==chess.KING and abs(chess.square_file(a)-chess.square_file(t))==2:
            r=chess.square_rank(a); cas=(chess.square(7 if t>a else 0,r),chess.square(5 if t>a else 3,r))
    for sq,p in b.piece_map().items():
        X,Y=sq_xy(sq,x,y,S,flip); al=1
        if move:
            if sq==move[0]: continue
            if (sq==move[1] or sq==ep) and k>.75: continue
            if cas and sq==cas[0]: X2,Y2=sq_xy(cas[1],x,y,S,flip); X,Y=X+(X2-X)*e,Y+(Y2-Y)*e
        piece(c,p.symbol(),X,Y,S*.98)
    if move and pc:
        s=pc.symbol()
        if len(move)>2 and move[2] and k>=.95: s=chess.piece_symbol(move[2]); s=s.upper() if pc.color else s
        piece(c,s,X0+(X1-X0)*e,Y0+(Y1-Y0)*e-math.sin(math.pi*e)*S*.12,S*(.98+.14*math.sin(math.pi*e)))
def arrow(c,a,t,x,y,S,flip,color='FF5A36',k=1,w=15,al=.92):
    X0,Y0=sq_xy(a,x,y,S,flip); X1,Y1=sq_xy(t,x,y,S,flip); d=math.hypot(X1-X0,Y1-Y0); ux,uy=(X1-X0)/d,(Y1-Y0)/d; k=eout(k); L=(d-6)*k
    bx,by=X0+ux*max(0,L-34),Y0+uy*max(0,L-34); 
    if k>.05:
        line(c,X0+ux*S*.18,Y0+uy*S*.18,bx,by,stroke(color,w,al)); hx,hy=X0+ux*L,Y0+uy*L
        c.drawPath(path([(hx,hy),(bx-uy*26,by+ux*26),(bx+uy*26,by-ux*26)]),fill(color,al))
def ring(c,sq,x,y,S,flip,color='FF5A36',k=1,seed=0):
    X,Y=sq_xy(sq,x,y,S,flip); p=skia.Path(); n=int(44*min(1,k))
    for i in range(n+1):
        a=-1.9+i/44*2*math.pi*1.06; r=S*.47*(1+.035*math.sin(a*2+seed)+.0006*i); q=(X+math.cos(a)*r,Y+math.sin(a)*r)
        p.moveTo(*q) if i==0 else p.lineTo(*q)
    c.drawPath(p,stroke(color,9))
