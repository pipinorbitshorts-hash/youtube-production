from eng import *
import pickle, bisect, chess, opsim
from board import draw_board,arrow,ring,sq_xy,LS,DS
from script import G,B
IT,SH,EV,SE,TOT,MO,WD,CP=pickle.load(open('tl.pkl','rb'))
_r,_=opsim.beats(); ST,SND=opsim.compile(_r); STT=[s[0] for s in ST]; DOT=pickle.load(open('dots.pkl','rb'))
CO,AM,MI,CR,INK,BL,PK='FF5A36','F2C14E','7FE0B8','F4EAD5','1B152C','5AB0FF','FF7FB0'
OC=[AM,BL,PK]; ME={i:G[i]['me'] for i in range(1,9)}
def _q(b): return b.get('shot') and b['shot'][0]=='quiz' and b['shot'][1:]
QZ={q[0]:q[1] for q in map(_q,B) if q}
TT={b['shot'][1]:b['shot'][2] for b in B if b.get('shot') and b['shot'][0]=='tape'}
ANS={1:0,2:1,3:0,4:0,5:1,6:2,7:2,8:0}; ALSO={3:[2],4:[2],8:[1]}
PICK={1:(1,'xQc took about five'),2:(1,'xQc spent eight'),3:(1,'xQc thought for ten'),4:(1,'And he played the knight'),5:(1,'xQc found it in six'),6:(2,'xQc played it in about'),7:(2,"And here's my favorite part"),8:(2,'xQc had fifty seconds')}
EVAL={1:['about even','gets mated','gets mated'],2:['roughly level','+3.9','−4.1'],3:['+5.3','−4.9','+4.7'],4:['+5.7','−5.6','+3.6'],5:['−9','about level','−9'],6:['draw','draw','winning'],7:['about even','about even','winning'],8:['forced mate','forced mate','draw']}
EVAL[2]=['−4.1','+3.9','−0.8']
HIT=[0,1,0,0,1,1,1,0]
def itt(s): return next(i for i in IT if i['cap'].startswith(s))
PT={n:itt(p[1])['t0']+(4.2 if n==8 else 0) for n,p in PICK.items()}
ASK={n:max(i['t0'] for i in IT if i['t0']<EV[f'q{n}']) for n in QZ}
def pr(t,n,d=.5,o=0): return max(0,min(1,(t-(EV[n] if isinstance(n,str) else n)-o)/d))
def spk(t):
    for i in IT:
        if i['t0']-.02<=t<i['t1']: return i
def who(c,w,x,y,s,t,look=(0,0),mood=None,gest=True):
    sp=spk(t); f=min(len(MO)-1,int(t*30+.5)); tk=sp is not None and sp['who']==w; cu=None
    for i in IT:
        if i['t0']<=t: cu=i
        else: break
    m=mood or ('smile' if w=='sam' else 'flat')
    if cu and cu['who']==w and t<cu['t1']+1: m=cu['mood']
    if w=='eng': return robot(c,x,y,s,t,MO[f] if tk else 0,'flat' if m!='smile' else 'smile',look)
    g=0
    if gest and tk: g=(.55+.45*math.sin(sp['t0']*3+(t-sp['t0'])*1.1))*min(1,(t-sp['t0'])/.35)*max(0,min(1,(sp['t1']-t)/.3))
    char(c,w,x,y,s,t,MO[f] if tk else 0,WD[f],m,look,tk,g)
def slam(c,s,x,y,size,k,color='FFFFFF',f='big',al='c',sh=True):
    if k<=0: return
    with at(c,x,y,max(.01,pop(k))):
        if sh: txt(c,s,5,size*.36+6,size,f,INK,al,.55)
        txt(c,s,0,size*.36,size,f,color,al)
def plate(c,x,y,w,h,colr=INK,a=.94,r=14,edge=None):
    rr(c,x+7,y+9,w,h,r,fill('0A0508',.35)); rr(c,x,y,w,h,r,fill(colr,a))
    if edge: rr(c,x+3,y+3,w-6,h-6,r-3,stroke(edge,5))
def caption(c,t):
    for a,b,w,x in CP:
        if a<=t<b:
            sz=44; lines=[x]
            if tw(x,sz,'b')>1100:
                h=len(x)//2; q=min((i for i,ch in enumerate(x) if ch==' '),key=lambda i:abs(i-h)); lines=[x[:q],x[q+1:]]
            ws=max(tw(l,sz,'b') for l in lines); hh=54*len(lines)+20; y=1066-hh; cc=CH[w]['c']; nm=CH[w]['name'].upper(); nw=tw(nm,30,'cb')+34
            rr(c,960-ws/2-30,y,ws+60,hh,16,fill('120C1C',.92)); rr(c,960-ws/2-30-nw+8,y,nw,46,9,fill(cc)); txt(c,nm,960-ws/2-30-nw/2+8,y+34,30,'cb',INK)
            for i,l in enumerate(lines): txt(c,l,960,y+50+i*54,sz,'b','FFFFFF')
            return
# ---------- board ----------
_bc={}
def cboard(c,x,y,S,st,k=1,coords=True):
    mv=st['mv']; key=(st['fen'],mv,st['flip'],tuple(st['hl']),tuple(st['last']),S)
    def d(cc,kk): draw_board(cc,st['fen'],x,y,S,st['flip'],mv,kk,hl=list(st['last'])+list(st['hl']),coords=coords)
    if k<1: d(c,k); return
    if key not in _bc:
        if len(_bc)>14: _bc.pop(next(iter(_bc)))
        m=30; s=skia.Surface(int(8*S+2*m),int(8*S+2*m)); cc=s.getCanvas(); cc.translate(m-x,m-y); d(cc,1); _bc[key]=s.makeImageSnapshot()
    c.drawImage(_bc[key],x-30,y-30)
def state(t):
    i=bisect.bisect_right(STT,t)-1; return ST[max(0,i)][1]
def live(c,x,y,S,t,n=None,ann=True):
    st=state(t); k=min(1,max(0,(t-st['t_mv'])/st['d_mv'])) if st['mv'] else 1
    cboard(c,x,y,S,st,k); q=S/104
    if not ann: return
    ask=n and ASK[n]<=t<EV[f'a{n}']
    for i,(t0,a,b) in enumerate(st['ar']):
        cc=OC[i] if ask and i<3 else CO; kk=min(1,(t-t0)/.35)
        if kk<=0: continue
        arrow(c,a,b,x,y,S,st['flip'],cc,kk,15*q)
        if ask and i<3 and kk>=1:
            X,Y=sq_xy(b,x,y,S,st['flip']); X0,Y0=sq_xy(a,x,y,S,st['flip']); X+=(X0-X)*0+30*q; Y-=30*q
            circ(c,X,Y,25*q,fill(INK)); circ(c,X,Y,21*q,fill(cc)); txt(c,'ABC'[i],X,Y+11*q,31*q,'big',INK)
    for t0,sq in st['ring']:
        if t>t0: ring(c,sq,x,y,S,st['flip'],CO,(t-t0)/.35)
def strip(c,x,y,t,w=88,h=54):
    for i in range(8):
        X=x+i*(w+10); d=t>=EV[f'st{i+1}']+.35 if f'st{i+1}' in EV else False; hit=HIT[i]
        rr(c,X,y,w,h,8,fill((MI if hit else CO) if d else '3A2E52'))
        if d:
            p=stroke(INK,8); cx,cy=X+w/2,y+h/2
            if hit: c.drawPath(path([(cx-17,cy),(cx-5,cy+13),(cx+19,cy-14)],False),p)
            else: line(c,cx-13,cy-13,cx+13,cy+13,p); line(c,cx+13,cy-13,cx-13,cy+13,p)
        else: txt(c,str(i+1),X+w/2,y+h/2+12,34,'cb','A79BC0')
def panel(c,t,n):
    g=G[n]; x=1008; w=860
    plate(c,x,34,w,128,CR,1,12); rr(c,x,34,150,128,12,fill(CO)); txt(c,'MOVE',x+75,74,32,'cb',INK); txt(c,str(n),x+75,148,76,'big',INK)
    ts=54
    while tw(TT[n],ts,'cb')>w-190: ts-=1
    txt(c,TT[n],x+172,92,ts,'cb',INK,'l'); txt(c,g['date']+'   ·   xQc is '+('White' if g['me']=='w' else 'Black')+' (bottom)',x+172,140,34,'cs','5A4A60','l')
    txt(c,'xQc',x+4,218,38,'cb',CR,'l'); strip(c,x+80,182,t,86,48)
    st=state(t); q=EV[f'q{n}']; a=EV[f'a{n}']
    if t<ASK[n]:
        k=1
        if st['clock']: 
            for i,(nm,cl,cc) in enumerate([('xQc',st['clock'][0],CO),('Opponent',st['clock'][1],'4A3D66')]): plate(c,x+i*440,262,420,150,'120C1C',.95,14,cc); txt(c,nm.upper(),x+210+i*440,306,34,'cb',CR); txt(c,cl,x+210+i*440,392,84,'big','FFFFFF')
        return
    ords=[0,1.0,2.0]
    for i,o in enumerate(QZ[n]):
        ar=[s for s in _asks[n]]; t0=ar[i] if i<len(ar) else ASK[n]; k=ease((t-t0+.1)/.3)
        if k<=0: continue
        y=250+i*88; X=x+(1-k)*300; win=t>=a and i==ANS[n]; also=t>=a and i in ALSO.get(n,[]); los=t>=a and not win and not also; picked=t>=PT[n] and i==PICK[n][0]
        rr(c,X,y,w,78,12,fill(MI if win else dk(MI,.45) if also else '3A2E52',1 if not los else .8)); 
        if picked: rr(c,X+3,y+3,w-6,72,10,stroke(CO,7))
        rr(c,X,y,78,78,12,fill(OC[i])); txt(c,'ABC'[i],X+39,y+58,54,'big',INK)
        txt(c,o,X+100,y+55,46,'cb',INK if win else 'FFFFFF' if not los else 'C4B9D6','l')
        if t>=a: 
            e=EVAL[n][i]; txt(c,e,X+w-22-(110 if picked else 0),y+53,38,'cb',INK if win else CR,'r')
        if picked: rr(c,X+w-114,y+14,98,50,10,fill(CO)); txt(c,'xQc',X+w-65,y+53,40,'cb',INK)
    if q<=t<a:
        k=(t-q)/6.2; X,Y=1444,655
        circ(c,X,Y,112,fill(INK,.85)); c.drawArc(skia.Rect.MakeLTRB(X-96,Y-96,X+96,Y+96),-90,360*(1-k),False,stroke(AM,20)); txt(c,str(max(1,6-int(t-q))),X,Y+36,104,'big','FFFFFF'); 
        slam(c,'YOUR MOVE',1444,820,60,(t-q)/.3,AM)
    if t>=a and t<a+30 : txt(c,'Engine score for xQc',x+w-4,540,28,'cs','BDB0D2','r')
_asks={}
for b_t,op in _r:
    for n in ASK:
        if abs(b_t-ASK[n])<.01: _asks[n]=[b_t+o[0] for o in op if o[1]=='ar']
def tapeof(t): 
    n=0
    for i in range(1,9):
        if t>=EV[f'tp{i}']: n=i
    return n
def s_board(c,t,st,n,cold=False):
    bg(c,'desk'); q=EV[f'q{n}']; a=EV[f'a{n}']; inq=q<=t<a; cold=t<EV['title']
    if cold:
        live(c,88,34,104,t); plate(c,1008,34,860,150,CR,1,12); txt(c,'65 GAMES. ONE DRAW.',1438,134,80,'cb',INK)
        for i,(nm,cl,cc) in enumerate([('xQc (Black)','0:50',CO)]): plate(c,1008,214,860,150,'120C1C',.95,14,cc); txt(c,nm,1050,310,56,'cb',CR,'l'); txt(c,cl,1828,326,104,'big','FFFFFF','r')
        who(c,'sam',1230,820,.66,t,(-1,0)); who(c,'eng',1660,800,.6,t,(-1,0)); return
    live(c,88,34,104,t,n); panel(c,t,n)
    if not inq:
        c.save(); c.clipRect(skia.Rect.MakeLTRB(996,540 if t>=ASK[n] else 236,1884,1080)); y=870 if t>=ASK[n] else 850; s=.62 if t>=ASK[n] else .8
        if t<ASK[n] and state(t)['clock']: y,s=880,.7
        who(c,'sam',1225,y-20,s,t,(-1,-.2)); who(c,'eng',1670,y-20,s*.92,t,(-1,-.2)); c.restore()
def s_stamp(c,t,st,n,hit):
    s_board(c,t,st,n); u=t-st; k=min(1,u/.22)
    if k>0:
        with at(c,504,440,1+(1-k)*1.6,-9):
            cc=MI if hit else CO; s='FOUND IT' if hit else 'MISSED'; w=tw(s,120,'big')/2+50
            rr(c,-w,-100,2*w,200,24,fill(INK,.93*k)); rr(c,-w+10,-90,2*w-20,180,18,stroke(cc,11,k)); txt(c,s,0,44,120,'big',cc,a=k)
def screen(c,t,x=960,y=120,S=70):
    rr(c,x-4*S-60,y-46,8*S+120,8*S+92,18,fill('0D0916')); rr(c,x-4*S-60,y-46,8*S+120,8*S+92,18,stroke('5C4A7A',7)); live(c,x-4*S,y,S,t,ann=False)
def s_two(c,t,st):
    u=t-st; c.save(); z=1.0+min(u,20)*.0035; c.translate(960,540); c.scale(z,z); c.translate(-960,-540); bg(c,'room')
    n=tapeof(t)
    if n>0:
        screen(c,t); plate(c,960-400,730,800,74,INK,.95,14); txt(c,'xQc',960-380,783,42,'cb',CR,'l'); strip(c,960-300,744,t,74,46)
    else:
        rr(c,620,74,680,652,18,fill('0D0916')); rr(c,620,74,680,652,18,stroke('5C4A7A',7)); 
        k=pop(min(1,u/.5)); 
        with at(c,960,330,k): txt(c,'8',0,130,360,'big',AM)
        txt(c,'REAL GAMES' if 0 else 'REAL MOVES',960,560,84,'cb',CR); txt(c,'redrawn from public records',960,630,42,'cs','BDB0D2')
    who(c,'sam',330,800,1.16,t,(1,0)); who(c,'eng',1590,790,1.02,t,(-1,0)); c.restore()
    if t<EV['how'] and u>1: fan(c,40)
def fan(c,y): 
    s='Fan review. Not affiliated with xQc or Chess.com.'; w=tw(s,32,'cs')+44; rr(c,960-w/2,y-34,w,48,12,fill(INK,.9)); txt(c,s,960,y,32,'cs',CR)
def s_sam(c,t,st): u=t-st; bg(c,'roomb',1.1+u*.004); who(c,'sam',960,770,1.5+u*.006,t)
def s_robot(c,t,st): u=t-st; bg(c,'roomb',1.12); who(c,'eng',960,730,1.5+u*.01,t)
def s_title(c,t,st):
    u=t-st; bg(c,'roomb',1.05+u*.01)
    for i,(p,sq) in enumerate([('n',0),('q',1),('b',2),('r',3),('N',4),('Q',5),('B',6),('R',7)]):
        from board import piece
        k=pop(min(1,max(0,(u-.05-i*.06)/.35))); 
        if k>0: rr(c,180+i*200,70,160,160,14,fill(LS if i%2 else DS,k)); piece(c,p,260+i*200,150,150*k)
    slam(c,'8 MOVES',960,390,230,(u-.5)/.35,AM); slam(c,"FROM xQc'S REAL GAMES",960,590,104,(u-1.0)/.35,CR); k=(u-1.6)/.35
    if k>0: plate(c,460,690,1000,110,CO,min(1,k),22); txt(c,'CAN YOU BEAT HIM?',960,772,82,'big',INK,a=min(1,k))
    if u>2.2: fan(c,900)
def s_how(c,t,st):
    u=t-st; bg(c,'paper'); 
    for i,(h,l1,l2) in enumerate([('1','The tape stops','before a big moment'),('2','You pick','A, B or C'),('3','We check','engine, then xQc')]):
        tt=[.5,4.0,EV['how2']-st+.2][i]; k=pop(min(1,max(0,(u-tt)/.4)))
        if k>0:
            with at(c,360+i*600,400,k):
                rr(c,-260,-290,520,620,26,fill(INK)); rr(c,-250,-280,500,600,20,stroke(OC[i],8)); circ(c,0,-150,88,fill(OC[i])); txt(c,h,0,-104,130,'big',INK); txt(c,l1,0,60,76,'cb','FFFFFF'); txt(c,l2,0,130,52,'cs','CFC4E0')
                if i==1:
                    for j in range(3): rr(c,-190+j*135,190,110,90,14,fill(OC[j])); txt(c,'ABC'[j],-135+j*135,258,66,'big',INK)
                if i==0: rr(c,-60,180,40,100,8,fill(CR)); rr(c,20,180,40,100,8,fill(CR))
                if i==2: c.drawPath(path([(-70,230),(-20,280),(80,170)],False),stroke(MI,26))
    if t>EV['how2']+3.4: plate(c,560,790,800,84,CO,1,20); txt(c,'1 POINT FOR EACH GOOD MOVE',960,850,58,'cb',INK)
def s_hist(c,t,st):
    u=t-st; bg(c,'roomb',1.1); txt(c,'xQc AT POGCHAMPS',960,130,88,'big',CR); txt(c,'Chess.com’s tournament for streamers',960,188,42,'cs','BDB0D2')
    D=[('PogChamps 1','June 2020','0','points in the group',CO,EV['hist']+5.5),('PogChamps 2','2020','0','points in the group',CO,EV['hist2']),('PogChamps 3','2021','1st','in his group',MI,EV['hist3']),('PogChamps 5','2023','1st','in his group',MI,EV['hist3']+4.6)]
    for i,(a,b,n,s,cc,t0) in enumerate(D):
        k=pop(min(1,max(0,(t-t0)/.4))); x=270+i*460
        rr(c,x-205,240,410,520,22,fill('2B2140',.6)); 
        if k>0:
            with at(c,x,500,k): rr(c,-205,-260,410,520,22,fill(CR)); rr(c,-205,-260,410,100,22,fill(cc)); txt(c,a,0,-190,58,'cb',INK); txt(c,b,0,-108,44,'cs','5A4A60'); txt(c,n,0,90,170,'big',INK); txt(c,s,0,190,44,'cs','5A4A60')
    k=(t-EV['hist1'])/.4
    if 0<k and t<EV['hist2']+.3: 
        plate(c,480,780,960,90,INK,.96,18,CO); txt(c,'One loss took just 6 moves',960,844,60,'cb','FFFFFF')
def s_tape(c,t,st,n,title):
    u=t-st; bg(c,'roomb',1.15); k=eout(u/.4); x=960-(1-k)*1500; k2=max(0,(u-2.15)/.35); x+=k2*k2*1700
    with at(c,x,450,1.12,-3+u*.8):
        rr(c,-510,-280,1040,600,40,fill('000000',.4)); rr(c,-520,-300,1040,600,40,fill('241D30',1,lin((0,-300),(0,300),[col('4A3F5C'),col('1A1424')]))); rr(c,-440,-262,880,250,16,fill(CR)); rr(c,-440,-262,880,70,16,fill(CO)); txt(c,'xQc GAME TAPE',-410,-208,52,'cb',INK,'l'); txt(c,G[n]['date'],410,-208,46,'cb',INK,'r')
        ts=92
        while tw(title,ts,'cb')>640: ts-=2
        txt(c,str(n),-350,-40,150,'big',INK); txt(c,title,-240,-64,ts,'cb',INK,'l')
        rr(c,-330,40,660,190,95,fill('0E0A16'))
        for q in(-1,1):
            with at(c,q*230,135,1,u*150):
                circ(c,0,0,78,fill(CR)); circ(c,0,0,56,fill('241D30'))
                for j in range(6): a=j*math.pi/3; circ(c,math.cos(a)*48,math.sin(a)*48,9,fill(CR))
        rr(c,-100,75,200,120,8,fill('3A2D22')); 
    txt(c,'Fan review. Not affiliated with xQc or Chess.com.',960,1000,34,'cs','BDB0D2')
WCOL={'W':MI,'L':CO,'D':AM}
def dotpos(ph):
    P=[]; cnt={}
    for i,(r,w,h,*_) in enumerate(DOT):
        if ph==0: P.append((330+(i%13)*105,190+(i//13)*125)); continue
        key=(r,) if ph in(1,3) else (w,r); j=cnt.get(key,0); cnt[key]=j+1
        if ph in(1,3): 
            x0,cl={'W':(170,7),'D':(900,1),'L':(1080,7)}[r]; P.append((x0+(j%cl)*104,250+(j//cl)*104))
        else:
            x0=200 if r=='W' else 1120 if r=='L' else 960; y0=210 if w else 650; P.append((x0+(j%(7 if r!='D' else 1))*96,y0+(j//7)*96))
    return P
DP=[dotpos(k) for k in range(4)]
def s_dots(c,t,st):
    bg(c,'paper'); seq=[(EV['dots'],0),(EV['dots1'],1),(EV['dots2'],2),(EV['dots3'],3)]; ph=0;t0=EV['dots'];prev=0
    for i,(a,p) in enumerate(seq):
        if t>=a: prev=ph;ph=p;t0=a
    if ph==0: prev=0
    if ph==3: prev=3
    e=ease((t-t0)/.8); k0=(t-EV['dots'])
    hd=['65 PUBLIC GAMES, MARCH TO JUNE 2026','29 WINS   1 DRAW   35 LOSSES','','17 WINS ENDED IN CHECKMATE'][ph]
    if hd: txt(c,hd,960,120,72,'big',INK)
    for i,(r,w,h,*_) in enumerate(DOT):
        a=pop(min(1,max(0,(k0-.2-i*.03)/.25))) if ph==0 else 1
        if a<=0: continue
        x=DP[prev][i][0]+(DP[ph][i][0]-DP[prev][i][0])*e; y=DP[prev][i][1]+(DP[ph][i][1]-DP[prev][i][1])*e
        dim=ph==3 and not(r=='W' and h=='checkmate'); circ(c,x,y,41*a,fill(WCOL[r],.22 if dim else 1)); txt(c,r,x,y+17,48,'cb',INK,a=.3 if dim else 1)
        if ph==3 and not dim: circ(c,x,y,44,stroke(INK,6))
    if ph==2:
        for y,s,a,b in[(70,'WITH WHITE','18 wins','16 losses'),(515,'WITH BLACK','11 wins','19 losses')]:
            txt(c,s,960,y+48,56,'big',INK,a=e); txt(c,a,160,y+48,58,'cb','2C7A5C','l',e); txt(c,b,1760,y+48,58,'cb','B53A1C','r',e)
def s_e4(c,t,st):
    u=t-st; bg(c,'paper'); S=88; stt=dict(fen=chess.STARTING_FEN,mv=(12,28,None),flip=False,hl=[],last=[12,28]); cboard(c,150,110,S,stt,min(1,max(0,(u-5.0)/.6)))
    txt(c,'GAMES WITH WHITE',1380,210,62,'cb',INK); slam(c,'34',1380,340,210,(u-.8)/.4,INK,sh=False); 
    if u>5.0: txt(c,'STARTED WITH PAWN TO e4',1380,540,62,'cb',INK); n=min(34,int((u-5)*20)); txt(c,str(n),1380,730,210,'big',CO)
def s_loss(c,t,st):
    bg(c,'paper'); txt(c,'HOW THE 35 LOSSES ENDED',960,130,76,'big',INK); D=[('Checkmate',9,EV['loss']+2.4,CO),('Ran out of time',3,EV['loss']+6.0,'B9A3DE'),('Resigned',12,EV['loss2']+2.4,AM),('Marked abandoned',11,EV['loss2']+4.5,BL)]
    for i,(l,n,t0,cc) in enumerate(D):
        y=220+i*160; k=ease((t-t0)/.7); txt(c,l,600,y+88,60,'cb',INK,'r'); rr(c,640,y+20,12*88+4,100,14,fill(INK,.07))
        if k>0:
            for j in range(n):
                q=pop(min(1,max(0,k*n*1.0-j))); 
                if q>0: circ(c,640+48+j*88,y+70,38*q,fill(cc)); txt(c,'L',640+48+j*88,y+86,44,'cb',INK,a=q)
            txt(c,str(n),640+n*88+44 if n<10 else 1775,y+100,84,'big',INK,a=k)
    if t>EV['loss2']+7.5: 
        k=min(1,(t-EV['loss2']-7.5)/.3); rr(c,626,526,1240,316,22,stroke(INK,8,k)); 
def s_apr(c,t,st):
    bg(c,'paper'); txt(c,'APRIL 8, 2026',960,140,84,'big',INK); g=[q for q in DOT if q[3]=='2026.04.08']
    for i,q in enumerate(g):
        t0=EV['apr']+(2.4+i*.4 if i<2 else 5.6+(i-2)*.6); k=pop(min(1,max(0,(t-t0)/.35))); x=280+i*340
        if k>0:
            with at(c,x,460,k):
                rr(c,-150,-230,300,460,24,fill(WCOL[q[0]])); txt(c,q[0],0,30,230,'big',INK); txt(c,'LOSS' if q[0]=='L' else 'WIN',0,120,66,'cb',INK); txt(c,f'Game {i+1}',0,-165,44,'cs',INK)
                l={2:('Moves 4 and 5',EV['apr2']),3:('Moves 6 and 7',EV['apr2']+2.2)}.get(i)
                if l and t>l[1]: rr(c,-150,246,300,78,18,fill(INK)); txt(c,l[0],0,300,48,'cb',CR); rr(c,-160,-240,320,480,30,stroke(INK,10))
def s_tally(c,t,st):
    u=t-st; bg(c,'roomb',1.1); slam(c,'4 / 8',960,240,260,(u-.2)/.4,AM)
    for i in range(8):
        k=pop(min(1,max(0,(u-.5-i*.1)/.3))); x=225+i*210
        if k>0:
            with at(c,x,600,k):
                cc=MI if HIT[i] else CO; rr(c,-95,-150,190,300,18,fill(CR)); rr(c,-95,-150,190,80,18,fill(cc)); txt(c,f'MOVE {i+1}',0,-94,50,'cb',INK)
                p=stroke(cc,24)
                if HIT[i]: c.drawPath(path([(-46,30),(-10,68),(54,-20)],False),p)
                else: line(c,-40,-14,40,72,p); line(c,40,-14,-40,72,p)
def _post(n,ms):
    b=chess.Board(G[n]['fen'])
    for m in ms: mv=b.parse_san(m); b.push(mv)
    return dict(fen=b.fen(),mv=None,flip=G[n]['me']=='b',hl=[],last=[mv.from_square,mv.to_square])
F4=[(1,_post(1,['Nd4']),'f3f7','Queen takes f7, mate'),(3,_post(3,['Qxd3']),'g6d3','Queen takes queen'),(4,_post(4,['Ne4']),'f3h3','Rook to h3, check'),(8,_post(8,['Nd4']),None,'No legal move')]
def s_four(c,t,st):
    bg(c,'desk') if 0 else bg(c,'paper'); txt(c,"WHAT CAME NEXT" if t>=EV['four1'] else 'THE FOUR MISSES',960,120,76,'big',INK); S=52
    I=itt('He attacked a queen'); L=I['t1']-I['t0']
    for i,(n,s,a,l) in enumerate(F4):
        x=52+i*462; k=ease((t-EV['four']-.1-i*.15)/.3); 
        if k<=0: continue
        c.save(); c.translate(0,(1-k)*400); rr(c,x-6,170,428,72,12,fill(INK)); txt(c,f'MOVE {n}',x+208,222,50,'cb',CR); cboard(c,x,266+10,S,s,1,False)
        T0=[I['t0']+L*.13,I['t0']+L*.46,I['t0']+L*.86,EV['four2']+2.4][i]; kk=(t-T0)/.4
        if kk>0:
            if a: arrow(c,chess.parse_square(a[:2]),chess.parse_square(a[2:]),x,276,S,s['flip'],CO,min(1,kk),12)
            else:
                for q in('c1','c2','e1','e2'): ring(c,chess.parse_square(q),x,276,S,s['flip'],CO,min(1,kk))
            rr(c,x-6,734,428,76,12,fill(CO)); 
            ts=46
            while tw(l,ts,'cb')>404: ts-=1
            txt(c,l,x+208,788,ts,'cb',INK)
        c.restore()
def s_ask(c,t,st):
    u=t-st; bg(c,'roomb',1.1+u*.004); I=itt("So here's something"); k=(t-I['t1']+2.0)/.35; 
    slam(c,'BEFORE YOU LET GO, ASK:',960,190,66,(u-1.5)/.35,CR); slam(c,'WHAT WILL',960,360,170,k,AM); slam(c,'THEY DO NEXT?',960,530,170,k-.3,AM)
    J=itt("If they've got a check")
    for i,(s,cc,t0) in enumerate([('A check? Look again.',BL,J['t0']+.2),('Nothing at all? Definitely look again.',CO,J['t0']+(J['t1']-J['t0'])*.45)]):
        q=min(1,max(0,(t-t0)/.3))
        if q>0: plate(c,480,650+i*110,960,94,INK,.95*q,18,cc); txt(c,s,960,718+i*110,58,'cb','FFFFFF',a=q)
def s_end(c,t,st):
    u=t-st; bg(c,'room'); slam(c,'YOUR SCORE?',960,170,130,(u-.1)/.35,AM); rr(c,620,270,680,330,30,fill(INK,.95)); rr(c,628,278,664,314,24,stroke(CO,8)); txt(c,'xQc',960,370,80,'cb',CR); txt(c,'4 / 8',960,540,170,'big','FFFFFF')
    who(c,'sam',250,800,.98,t,(1,0),'smile'); who(c,'eng',1670,790,.9,t,(-1,0),'smile')
    plate(c,510,690,900,220,INK,.96,20)
    for i,l in enumerate(['Fan review. Not affiliated with xQc or Chess.com.','Positions, moves and clocks: public Chess.com game records.','Answers checked with the Stockfish engine.','Sam and Depth are characters with synthetic voices.']): txt(c,l,960,742+i*46,36,'cs',CR)
F={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
F['quiz']=lambda c,t,st,n,o: s_board(c,t,st,n)
SHT=[s[0] for s in SH]; _seen=set()
def frame(c,t,fi):
    i=max(0,bisect.bisect_right(SHT,t+1e-6)-1); st,s=SH[i]; F[s[0]](c,t,st,*s[1:]); caption(c,t); vignette(c) if s[0] in('sam','robot','title','two','tape','end') else None
    if t>TOT-.8: c.drawPaint(fill('000000',(t-TOT+.8)/.8))
