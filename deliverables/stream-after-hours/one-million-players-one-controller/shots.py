from eng import *
import pickle, bisect
from demos import M,O
T=pickle.load(open('demos.pkl','rb')); IT,SH,EV,SE,TOT,MO,WD,CP=pickle.load(open('tl.pkl','rb'))
INK,NV,LI,CO,SK,CR,OR,YE='0B1126','1C2B5E','C6F24E','FF6B5E','6FD3FF','FFF4DC','F08A3C','FFD84A'
SHT=[s[0] for s in SH]
def itt(s): return next(i for i in IT if i['cap'].startswith(s))
def pr(t,n,d=.5,o=0): return max(0,min(1,(t-(EV[n] if isinstance(n,str) else n)-o)/d))
def spk(t):
    for i in IT:
        if i['t0']-.02<=t<i['t1']: return i
def who(c,w,x,y,s,t,look=(0,0),mood=None):
    sp=spk(t); f=min(len(MO)-1,int(t*30+.5)); tk=sp is not None and sp['who']==w; cu=None
    for i in IT:
        if i['t0']<=t: cu=i
        else: break
    m=mood or 'smile'
    if cu and cu['who']==w and t<cu['t1']+1: m=cu['mood']
    g=(.55+.45*math.sin(sp['t0']*3+(t-sp['t0'])*1.1))*min(1,(t-sp['t0'])/.35)*max(0,min(1,(sp['t1']-t)/.3)) if tk else 0
    char(c,w,x,y,s,t,MO[f] if tk else 0,WD[f],m,look,tk,g)
def slam(c,s,x,y,size,k,color='FFFFFF',f='big',al='c',sh=True):
    if k<=0: return
    with at(c,x,y,max(.01,pop(k))):
        if sh: txt(c,s,5,size*.36+6,size,f,INK,al,.6)
        txt(c,s,0,size*.36,size,f,color,al)
def plate(c,x,y,w,h,colr=INK,a=.94,r=14,edge=None):
    rr(c,x+7,y+9,w,h,r,fill('050810',.35*a)); rr(c,x,y,w,h,r,fill(colr,a))
    if edge: rr(c,x+3,y+3,w-6,h-6,r-3,stroke(edge,5,a))
def fit(s,size,f,w):
    while tw(s,size,f)>w: size-=1
    return size
def caption(c,t):
    for a,b,w,x in CP:
        if a<=t<b:
            sz=44; lines=[x]
            if tw(x,sz,'b')>1100:
                h=len(x)//2; q=min((i for i,ch in enumerate(x) if ch==' '),key=lambda i:abs(i-h)); lines=[x[:q],x[q+1:]]
            ws=max(tw(l,sz,'b') for l in lines); hh=54*len(lines)+20; y=1062-hh; cc=CH[w]['c']; nm=CH[w]['name'].upper(); nw=tw(nm,30,'cb')+34
            rr(c,960-ws/2-30,y,ws+60,hh,16,fill('060A18',.93)); rr(c,960-ws/2-30-nw+8,y,nw,46,9,fill(cc)); txt(c,nm,960-ws/2-26-nw/2,y+34,30,'cb',INK)
            for i,l in enumerate(lines): txt(c,l,960,y+50+i*54,sz,'b','FFFFFF')
            return
# ---------- Dot and the map ----------
def dot(c,x,y,s,t=0,mood='ok',ghost=0,face=1,walk=0):
    with at(c,x,y,s):
        if ghost:
            circ(c,0,-4,30,stroke(SK,5,.9)); 
            for i in range(8): 
                a=i*math.pi/4+t; circ(c,math.cos(a)*38,-4+math.sin(a)*38,3,fill(SK,.8))
            return
        oval(c,0,34,26,7,fill('000000',.28)); b=abs(math.sin(walk*math.pi))*7
        for q in(-1,1): line(c,q*11,20-b*.4,q*11,33-(b if q>0 else 7-b)*.6,stroke('B5792A',8))
        c.translate(0,-b); circ(c,0,-2,29,fill(YE,1,rad((-9,-12),44,[col('FFF1A8'),col(YE),col('E5A52C')],[0,.5,1]))); 
        line(c,-20,-24,-6,-44,stroke('6B4A1C',4)); circ(c,-4,-47,8,fill(LI)); circ(c,-4,-47,14,fill(LI,.3))
        for q in(-1,1):
            X=q*10+5*face; circ(c,X,-6,7.5,fill('FFFFFF')); circ(c,X+2.5*face,-5,4,fill('2A1A10'))
        if mood=='oh': circ(c,5*face,11,5.5,fill('6B2A1C'))
        else: c.drawArc(skia.Rect.MakeLTRB(5*face-9,1,5*face+9,15),20,140,False,stroke('6B2A1C',4))
def lamp(c,x,y,s,t,on=0):
    with at(c,x,y,s):
        r=70+10*math.sin(t*3)+90*on; circ(c,0,-20,r,fill(YE,.5,rad((0,-20),r,[col('FFF1A8',.75),col('FFD84A',0)])))
        line(c,0,32,0,0,stroke('3A4A80',8)); rr(c,-18,28,36,8,4,fill('3A4A80')); c.drawPath(path([(-20,-2),(20,-2),(14,-40),(-14,-40)]),fill('FFF1A8' if on else 'FFD84A')); rr(c,-18,-48,36,10,4,fill('3A4A80'))
_mc={}
def tilemap(c,m,x,y,S,t=0,glow=0,extra=None):
    key=(tuple(m),S)
    if key not in _mc:
        s=skia.Surface(int(len(m[0])*S+8),int(len(m)*S+20)); cc=s.getCanvas()
        for r,row in enumerate(m):
            for k,ch in enumerate(row):
                X,Y=k*S,r*S
                if ch=='#': continue
                if ch=='v':
                    cc.drawRect(skia.Rect.MakeXYWH(X,Y,S,S),fill(OR)); cc.drawRect(skia.Rect.MakeXYWH(X,Y+S*.72,S,S*.28),fill('9C4A1E')); 
                    cc.drawPath(path([(X+S*.28,Y+S*.22),(X+S*.5,Y+S*.46),(X+S*.72,Y+S*.22)],False),stroke('FFE3BD',S*.09))
                else: cc.drawRect(skia.Rect.MakeXYWH(X,Y,S,S),fill('8FD8C2' if (r+k)%2 else '7FCBB4'))
        for r,row in enumerate(m):
            for k,ch in enumerate(row):
                X,Y=k*S,r*S
                if ch=='#': 
                    cc.drawRect(skia.Rect.MakeXYWH(X,Y,S+.6,S+.6),fill('2B3C7C')); 
                    if r+1<len(m) and m[r+1][k]!='#': cc.drawRect(skia.Rect.MakeXYWH(X,Y+S*.62,S+.6,S*.38),fill('182456'))
                    else: rr(cc,X+S*.14,Y+S*.14,S*.72,S*.72,S*.12,fill('33478F'))
        _mc[key]=s.makeImageSnapshot()
    rr(c,x-10,y-10,len(m[0])*S+20,len(m)*S+20,16,fill('060A18')); c.drawImage(_mc[key],x,y)
    if glow>0:
        for r,row in enumerate(m):
            for k,ch in enumerate(row):
                if ch=='v': c.drawRect(skia.Rect.MakeXYWH(x+k*S,y+r*S,S,S),stroke('FFFFFF',5,glow))
    gs=[(r,k) for r,row in enumerate(m) for k,ch in enumerate(row) if ch=='G']
    return gs
def xy(p,x,y,S): return x+(p[1]+.5)*S,y+(p[0]+.5)*S
AR=[(0,-1),(0,1),(-1,0),(1,0)]
def arrowhead(c,x,y,a,r,color,al=1):
    dx,dy=AR[a]; c.drawPath(path([(x+dx*r,y+dy*r),(x-dx*r*.5-dy*r*.8,y-dy*r*.5+dx*r*.8),(x-dx*r*.5+dy*r*.8,y-dy*r*.5-dx*r*.8)]),fill(color,al))
def hero(c,tr,f,x,y,S,t,ghost=3):
    """f = float step index"""
    n=len(tr)-1; f=max(0,min(n,f)); i=int(f); k=f-i; p=tr[i][0]; q=tr[min(n,i+1)][0]; e=ease(min(1,k*1.35))
    X0,Y0=xy(p,x,y,S); X1,Y1=xy(q,x,y,S); fall=abs(q[0]-p[0])==2; face=-1 if X1<X0 else 1
    if ghost and i>0: gx,gy=xy(tr[max(0,i-ghost)][0],x,y,S); dot(c,gx,gy-S*.06,S/72,t,ghost=1)
    a=tr[min(n,i+1)][1]
    if p==q and a and not tr[min(n,i+1)][2] and f<n: b=math.sin(min(1,k*1.35)*math.pi)*S*.13; X0+=AR[a[0]][0]*b; Y0+=AR[a[0]][1]*b; X1,Y1=X0,Y0
    dot(c,X0+(X1-X0)*e,Y0+(Y1-Y0)*e-S*.06-(math.sin(math.pi*e)*S*.3 if fall else 0),S/72,t,'oh' if fall or tr[i][0][0]==6 and i>0 and tr[i-1][0][0]==4 else 'ok',0,face,f if p!=q else 0)
    return i
def falls(tr,i): return sum(1 for k in range(1,i+1) if tr[k][0][0]==6 and tr[k-1][0][0]==4)
KC={'h':SK,'r':CO,'t':'B06BFF'}
def crowd(c,x,y,mix,tr,i,t,step=36,r=13):
    """10x10 heads; mix=(n_random,n_troll)"""
    a=tr[min(len(tr)-1,i+1)][1] if tr else None; rn=random.Random(i*7+3); pick=None
    kinds=['r']*mix[0]+['t']*mix[1]+['h']*(100-mix[0]-mix[1]); random.Random(5).shuffle(kinds)
    if a: 
        L=[j for j in range(100) if kinds[j]==a[1]]; pick=rn.choice(L) if L else rn.randrange(100)
    for j in range(100):
        X=x+(j%10)*step+step/2; Y=y+(j//10)*step+step/2; cc=KC[kinds[j]]
        if j==pick: continue
        circ(c,X,Y,r,fill(cc,.85)); circ(c,X-4,Y-2,2,fill(INK)); circ(c,X+4,Y-2,2,fill(INK))
    if pick is not None:
        X=x+(pick%10)*step+step/2; Y=y+(pick//10)*step+step/2; circ(c,X,Y,r*2.1,fill('FFFFFF')); circ(c,X,Y,r*1.8,fill(KC[kinds[pick]])); arrowhead(c,X,Y,a[0],r*1.1,INK)
S0=72; MX,MY=30,40
def demo(c,t,tr,f,mix=(0,0),ghost=3,title='',m=M,moves=True,crowd_=True,menu_=False):
    bg(c,'lab'); g=tilemap(c,m,MX,MY,S0,t); i=int(max(0,min(len(tr)-1,f))); won=f>=len(tr)-1 and tr[-1][0] in g
    for r,k in g[:1]: X,Y=xy((r,k),MX,MY,S0); lamp(c,X,Y,1,t,1 if won else 0)
    hero(c,tr,f,MX,MY,S0,t,0 if won else ghost)
    if m is not M and m!=M:
        pass
    x=1500
    if crowd_: 
        plate(c,x,40,390,470,INK,.9,16); crowd(c,x+15,60,mix,tr,i if 0<=f<len(tr)-1 else 0,t) if f>0 else crowd(c,x+15,60,mix,[],0,t)
        l=[(SK,f'{100-sum(mix)} steady')]+([(CO,f'{mix[0]} random')] if mix[0] else [])+([('B06BFF',f'{mix[1]} trolls')] if mix[1] else []); 
        xx=x+22
        for cc,s in l: circ(c,xx+8,468,10,fill(cc)); xx+=30+txt(c,s,xx+24,480,34 if len(l)<3 else 24,'cb','FFFFFF','l')+14
    if moves:
        plate(c,x,540,390,190,INK,.9,16); txt(c,'MOVES',x+24,592,36,'cs',SK,'l'); txt(c,str(i),x+366,600,58,'big','FFFFFF','r'); txt(c,'FALLS',x+24,680,36,'cs',OR,'l'); txt(c,str(falls(tr,i)),x+366,694,58,'big',OR,'r')
    # button tape
    plate(c,30,722,1440,92,INK,.9,16); 
    if f>0:
        for j in range(18):
            q=i-j
            if q<1: break
            a=tr[q][1]; X=1420-(j+(f-i if f<len(tr)-1 else 0))*78
            if X<70: break
            held=tr[q][2]; rr(c,X-32,736,64,64,12,fill(KC[a[1]],.25 if held else (.95 if j==0 else .7))); arrowhead(c,X,768,a[0],18,INK if not held else CR,1 if not held else .6)
    if title: plate(c,30,836,tw(title,40,'cb')+52,60,LI,1,12); txt(c,title,56,880,40,'cb',INK,'l')
    if ghost and not won and f>0: 
        circ(c,1530,776,18,stroke(SK,5)); txt(c,'what the crowd sees',1560,790,34,'cs',SK,'l')
    return won
def blockmap(): b=[list(r) for r in M]; b[5][6]='#'; return [''.join(r) for r in b]
BM=blockmap()
def bubble(c,s,x,y,color=CO,size=44):
    w=tw(s,size,'cb')+40; rr(c,x-w/2,y-34,w,60,14,fill(color)); txt(c,s,x,y+12,size,'cb',INK)
def s_demo(c,t,st,n):
    u=t-st
    if n=='cold':
        demo(c,t,T['perfect'],(t-st)*7 if t<60 else (t-st)*9+200,(0,0),3,'100 PERFECT PLAYERS'); 
        if t<60 and t>EV['cold3']: 
            for k in(6,): X,Y=xy((5,k),MX,MY,S0); circ(c,X,Y,60+8*math.sin(t*6),stroke('FFFFFF',7))
    elif n=='ledge':
        g=EV['ledge2']-st; k=(u-1.5)*2.2; P_=[(4,6+j) for j in range(12)]
        bg(c,'lab'); gl=max(0,math.sin((u-1)*4))*(1 if u<4.5 else 0); tilemap(c,M,MX+200,MY,S0,t,gl); X,Y=xy((4,18),MX+200,MY,S0); lamp(c,X,Y,1,t)
        if u<g: j=min(6,max(0,k*.45)); X,Y=xy((4,7+j),MX+200,MY,S0); dot(c,X,Y-4,1,t,walk=k if 0<j<6 else 0)
        else:
            v=u-g; j=6+min(3,v*2.4); fl=ease((v-1.6)/.35); back=ease((v-2.3)/1.5); X,Y=xy((4+2*fl,7+j-9.0*back*(j/9)*1.55),MX+200,MY,S0); dot(c,X,Y-4-math.sin(math.pi*fl)*26,1,t,'oh' if fl>0 else 'ok',0,-1 if back>0 else 1,t*3 if (v<1.3 or 0<back<1) else 0)
        plate(c,230,730,1440,84,INK,.92,16); txt(c,'A one-way step. Drawn for this video, not the real map.',950,786,46,'cs',CR)
    elif n=='rules':
        f=(u-1)*1.6; demo(c,t,T['perfect'],f,(0,0),3 if t>EV['rule2'] else 0,'OUR TOY CROWD',moves=False)
        if EV['rule1']<t<EV['rule2']: rr(c,1496,36,398,478,18,stroke(LI,9)); 
        if EV['rule3']<t<EV['rule3']+5: tilemap(c,M,MX,MY,S0,t,.5+.5*math.sin(t*7)); hero(c,T['perfect'],f,MX,MY,S0,t); X,Y=xy((4,18),MX,MY,S0); lamp(c,X,Y,1,t)
        for i,(s,e_) in enumerate([('1  One person per move','rule1'),('2  Three moves late','rule2'),('3  Orange is a drop','rule3')]):
            k=eout(pr(t,e_,.4)); 
            if k>0: plate(c,1500+(1-k)*400,540+i*92,390,80,INK,.95,14,[LI,SK,OR][i]); txt(c,s,1522+(1-k)*400,593+i*92,40,'cb','FFFFFF','l')
    elif n=='solo': demo(c,t,T['solo'],(u-.6)*5.2,(0,0),0,'NO DELAY, ONE GOOD PLAYER',crowd_=False)
    elif n=='perfect': demo(c,t,T['perfect'],(u-.8)*5.5,(0,0),3,'3 MOVES LATE, 100 PERFECT PLAYERS')
    elif n=='freeze':
        i=next(i for i in range(1,99) if T['perfect'][i][0]==(4,6)); demo(c,t,T['perfect'],i+.001,(0,0),3,'STOP THE TAPE'); X,Y=xy((4,6),MX,MY,S0); k=pr(t,st+2.0,.4); gx,gy=xy(T['perfect'][i-3][0],MX,MY,S0)
        if k>0: bubble(c,'Dot is here',X+190,Y,YE)
        if u>4.2: bubble(c,'They see Dot here',gx+230,gy,SK)
        if u>6.5: 
            for j in range(3): arrowhead(c,gx,gy+50+j*34+6*math.sin(t*5),1,17,SK)
    elif n=='perfect2': demo(c,t,T['perfect'],40+u*10,(0,0),3,'100 PERFECT PLAYERS')
    elif n=='noise': N=len(T['noise'])-1; won=demo(c,t,T['noise'],N-(EV['noise_win']-.1-t)*6.2,(40,0),3,'60 STEADY, 40 RANDOM')
    elif n=='troll': demo(c,t,T['troll'],30+u*8,(5,15),3,'OUR TOY, WITH TROLLS')
    elif n=='menu':
        e_=itt("That's it? They just")['t0']; N=len(T['menu'])-1; f=N-(e_-.7-t)*4.6; demo(c,t,T['menu'],f,(0,0),3,'100 PERFECT PLAYERS, 1 MENU'); i=int(max(0,min(N,f)))
        if 0<i<N and (T['menu'][i][2] or T['menu'][i+1][2]): menu(c,760,150,1,t)
    elif n=='puzzle':
        bg(c,'lab'); tilemap(c,M,230,MY,S0,t); X,Y=xy((4,18),230,MY,S0); lamp(c,X,Y,1,t); X,Y=xy((7,1),230,MY,S0); dot(c,X,Y-4,1,t)
        k=(t-EV['puzzle_wait'])/6 if t>EV['puzzle_wait'] else 0
        SP=[(6,9),(1,5),(4,10),(7,4),(3,1),(6,16),(1,2)]; q=SP[int(u*1.1)%7]; X,Y=xy(q,230,MY,S0); rr(c,X-36,Y-36,72,72,8,stroke(LI,8,.6+.4*math.sin(t*8)))
        plate(c,560,730,800,92,INK,.95,20,LI); txt(c,'WHERE DOES THE BLOCK GO?',960,794,60,'cb',LI); 
        if k>0: rr(c,560,836,800,18,9,fill(INK)); rr(c,560,836,800*(1-k),18,9,fill(LI))
    elif n=='puzzle2':
        bg(c,'lab'); k=eout((u-2.4)/.4); tilemap(c,BM if k>=1 else M,230,MY,S0,t); X,Y=xy((4,18),230,MY,S0); lamp(c,X,Y,1,t); X,Y=xy((7,1),230,MY,S0); dot(c,X,Y-4,1,t); X,Y=xy((5,6),230,MY,S0)
        if 0<k<1: rr(c,X-36,Y-36-(1-k)*300,72,72,8,fill('2B3C7C')); 
        if k>0: rr(c,X-42,Y-42-(1-k)*300,84,84,12,stroke(LI,9)); 
        if k>=1: circ(c,X,Y,70+10*math.sin(t*6),stroke(LI,6)); bubble(c,'The only square that works',X+330,Y+70,LI)
    elif n=='block': demo(c,t,T['block'],(u-1.2)*4.6,(0,0),3,'SAME CROWD, 1 BLOCK',m=BM)
def menu(c,x,y,k,t,sel=0):
    with at(c,x,y,k):
        rr(c,8,10,430,400,20,fill('000000',.4)); rr(c,0,0,430,400,20,fill(CR)); rr(c,10,10,410,380,14,stroke('2B3C7C',7)); txt(c,'PAUSED',215,76,58,'big',NV)
        for i,s in enumerate(['Bag','Team','Save','Close']): 
            if i==sel: rr(c,34,106+i*68,362,60,10,fill(SK))
            txt(c,s,84,150+i*68,46,'cb',INK,'l')
            if i==sel: arrowhead(c,58,136+i*68,3,13,INK)
def s_title(c,t,st):
    u=t-st; bg(c,'night',1.02+u*.01)
    r=random.Random(9)
    for i in range(90):
        a=r.randrange(4); x=r.randrange(60,1860); y=(r.randrange(0,1080)+u*r.choice([60,90,130]))%1080; arrowhead(c,x,y,a,r.choice([12,16,22]),r.choice([LI,SK,CO]),.35)
    slam(c,'1 MILLION PLAYERS',960,300,150,(u-.1)/.35,LI); slam(c,'1 CONTROLLER',960,490,190,(u-.8)/.35,CR); k=(u-1.6)/.4
    if k>0: k=min(1,k); plate(c,560,650,800,92,CO,k,22); txt(c,'HOW A CROWD BEAT A GAME',960,716,62,'cb',INK,a=k)
    X=300+u*330; dot(c,X,870,2.1,t,walk=t*3)
def s_duo(c,t,st): u=t-st; bg(c,'night',1.03+u*.003); who(c,'vee',610,790,1.18,t,(1,0)); who(c,'gus',1320,790,1.18,t,(-1,0))
def s_vee(c,t,st): u=t-st; bg(c,'nightb',1.1+u*.004); who(c,'vee',960,770,1.45+u*.006,t)
def s_gus(c,t,st): u=t-st; bg(c,'nightb',1.1+u*.004,40); who(c,'gus',960,770,1.45+u*.006,t)
def s_cal(c,t,st):
    u=t-st; bg(c,'cream'); ev=[k for k in('cal0','cal3','cal6','cal16') if abs(EV[k]-st)<.1][0]; D={'cal0':1,'cal3':3,'cal6':6,'cal16':18}[ev]; txt(c,'FEBRUARY AND MARCH 2014',960,150,64,'big',INK)
    lab={1:'START',3:'LEDGE',6:'MAZE',18:'WIN'}
    for i in range(18):
        x=70+(i%9)*200; y=230+(i//9)*300; now=i+1==D; past=i+1<D; k=pop(min(1,max(0,(u-.3)/.35))) if now else 1; dn=12+i if i<17 else 1
        with at(c,x+90,y+125,1+.10*k if now else 1):
            rr(c,-88,-122,176,250,16,fill(LI if now else 'FFFFFF')); rr(c,-88,-122,176,250,16,stroke(INK,6 if now else 3)); rr(c,-88,-122,176,52,16,fill(INK if now else '8FA0C8')); txt(c,'FEB' if i<17 else 'MAR',0,-84,36,'cb','FFFFFF'); txt(c,str(dn),0,30,100,'big',INK)
            if (past or now) and i+1 in lab: rr(c,-78,56,156,52,10,fill(CO)); txt(c,lab[i+1],0,97,42,'cb',INK)
            elif past: c.drawPath(path([(-22,78),(-6,94),(26,60)],False),stroke('8FA0C8',9))
NM=['lamp_fan','kix22','moss','dee_dee','bo99','tin_owl','perry','quill','sun7','otter5','ravi_k','mako']
def chat(c,x,y,w,h,t,rate=7,force=None,title='CHAT (recreated)'):
    plate(c,x,y,w,h,INK,.95,18); rr(c,x,y,w,58,18,fill(NV)); txt(c,title,x+24,y+42,36,'cb',CR,'l'); n=int(t*rate); c.save(); c.clipRect(skia.Rect.MakeXYWH(x,y+60,w,h-66)); L=int((h-66)/48)+1; o=(t*rate-n)*48
    for j in range(L+1):
        i=n-j; r=random.Random(i*13+1); s=force(r,i) if force else r.choice(['up','down','left','right','a','b','right','up','start','right']); yy=y+h-24-j*48-o+48
        txt(c,r.choice(NM),x+24,yy,34,'cs',r.choice([SK,LI,'FFB08A','D6A8FF']),'l'); txt(c,s,x+w-24,yy,38,'cb','FFFFFF','r')
    c.restore()
def pad(c,x,y,s,a=None):
    with at(c,x,y,s):
        rr(c,-250,-150,500,300,60,fill('0A1024',.5)); rr(c,-256,-160,512,300,60,fill('E9E2D0',1,lin((0,-160),(0,140),[col('F7F1E0'),col('B9B09A')])))
        for q in range(4):
            dx,dy=AR[q]; X,Y=-130+dx*56,-10+dy*56; on=q==a; rr(c,X-29,Y-29,58,58,8,fill(LI if on else '2B3C7C')); arrowhead(c,X,Y,q,16,INK if on else CR)
        rr(c,-158,-38,56,56,4,fill('2B3C7C')); circ(c,90,30,42,fill('C9483C')); circ(c,180,-30,42,fill('C9483C')); txt(c,'b',90,46,50,'cb',CR); txt(c,'a',180,-14,50,'cb',CR)
def s_flow(c,t,st):
    u=t-st; bg(c,'lab'); chat(c,60,120,480,640,t,2.2 if t<EV['flow2'] else 14); n=int(t*2.2 if t<EV['flow2'] else t*9); a=random.Random(n).randrange(4); pad(c,960,440,.95,a if (t*2.2)%1<.7 or t>EV['flow2'] else None); 
    for i in(560,1230): 
        for j in range(3): arrowhead(c,i+30+j*34+((t*60)%34),440,3,16,LI,.8)
    S=30; m=[r[:18] for r in O[:7]]; tilemap(c,['#'*18]+m[1:6]+['#'*18],1330,330,30,t); r=random.Random(4); X=1600+110*math.sin(t*1.3); Y=440+44*math.sin(t*2.3); dot(c,X,Y,.8,t,walk=t*3,face=1 if math.cos(t*1.3)>0 else -1)
    for x,s in((300,'YOU TYPE'),(960,'IT PRESSES'),(1600,'IT MOVES')): txt(c,s,x,90 if x==300 else 230,60,'cb',CR)
def s_nums(c,t,st):
    u=t-st; bg(c,'nightb',1.1); r=random.Random(2)
    for i in range(int(min(420,max(0,u*70)))):
        x=r.randrange(20,1900); y=r.randrange(20,1060); circ(c,x,y,7,fill(r.choice([LI,SK,CO,YE]),.45))
    for i,(e_,n,l,cc,d) in enumerate([('num1',1165140,'people typed a command',LI,3.5),('num2',122000000,'commands, and then some',SK,2.5),('num3',86,'every second',CO,.6)]):
        k=eout(pr(t,e_,d,.3)); y=130+i*262
        if t>EV[e_]: plate(c,360,y-70,1200,224,INK,.92,24); txt(c,f'{int(n*k):,}'+('+' if i==1 and k>=1 else ''),960,y+62,142 if i<2 else 150,'big',cc); txt(c,l,960,y+126,52,'cs',CR)
    if t<EV['num1']: slam(c,'THEN IT WASN’T QUIET',960,440,110,u/.3,CR)
def s_groups(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'HOW MUCH DID PEOPLE TYPE?',960,120,70,'big',INK); txt(c,'Players around day 3, from a study of the chat logs',960,176,40,'cs','4A5688')
    D=[('1 or 2',46,CO),('3 or 4',18,OR),('5 to 7',13,YE),('8 to 14',12,'8FD8C2'),('15 to 25',6,SK),('over 25',5,LI)]; j=0
    for l,n,cc in D:
        for k in range(n):
            q=pop(min(1,max(0,(u-1-j*.03)/.25))); x=130+(j//10)*76+0; y=250+(j%10)*58; hi=(u>5.5 and u<9 and n==46) or (u>=9.3 and n==5); 
            if q>0: circ(c,x,y,25*q*(1.12 if hi else 1),fill(cc)); circ(c,x-8,y-4,3.4,fill(INK)); circ(c,x+8,y-4,3.4,fill(INK)); 
            if hi: circ(c,x,y,31,stroke(INK,5))
            j+=1
    for i,(l,n,cc) in enumerate(D):
        q=eout((u-1.2-i*.35)/.4); y=250+i*92
        if q>0: rr(c,960,y-34,72,72,12,fill(cc)); txt(c,l,1060,y+20,58,'cb',INK,'l',q); txt(c,f'{n}%',1800,y+22,70,'big',INK,'r',q)
    txt(c,'commands',1240,800,40,'cs','4A5688')
def plank(c,x,y,w,t,X,fall=0,col_=None,label='',cc=LI):
    rr(c,x,y,w,440,20,fill('0A1230')); c.save(); c.clipRect(skia.Rect.MakeXYWH(x,y,w,440)); 
    for i in range(12): circ(c,x+(i*97)%w,y+30+(i*53)%200,3,fill('FFFFFF',.4))
    c.drawRect(skia.Rect.MakeXYWH(x,y+280,w*.66,200),fill('7FCBB4')); c.drawRect(skia.Rect.MakeXYWH(x,y+280,w*.66,20),fill('A6E8D4')); line(c,x+w*.66,y+280,x+w*.66,y+440,stroke('2E7F6C',8)); 
    dot(c,x+X*w,y+232+fall*fall*330,1.7,t,'oh' if fall>0 else 'ok',walk=t*3 if X<.98 and fall==0 else 0); c.restore(); rr(c,x,y,w,440,20,stroke(cc,8)); rr(c,x+20,y-34,tw(label,42,'cb')+40,62,12,fill(cc)); txt(c,label,x+40,y+11,42,'cb',INK,'l')
def s_lag(c,t,st):
    bg(c,'lab'); g=EV['gus_go']
    if st<g-2 and t<EV['lag2']: ph=(t-st)*.09%1.2
    def pos(tt):
        if t<EV['lag2']: u=((tt-EV['lag'])%5)/5; return (.08+u*.46,0)
        v=tt-g-.3
        if v<0: return .10,0
        X=.10+min(v*.185,.8); fl=max(0,v-3.2); return X if X<.70 else .70+(X-.70)*.4,min(1.3,fl*1.1) if fl>0 else 0
    d=1.6; plank(c,70,150,860,t,*pos(t),label='THE GAME, RIGHT NOW',cc=CO); plank(c,990,150,860,t,*pos(t-d),label='WHAT YOU SEE',cc=SK)
    if t<EV['lag2']: plate(c,510,640,900,130,INK,.95,20,SK); txt(c,'20 to 30 seconds late',960,728,82,'cb',CR)
    else:
        L=[.9,1.75,2.6]; v=t-g; 
        for i in range(3):
            if v>.5+i*.72: rr(c,640+i*170,640,150,110,18,fill(LI)); arrowhead(c,715+i*170,695,3,34,INK)
        if v>3.0: rr(c,1150,640,190,110,18,fill(CO)); txt(c,'STOP',1245,718,66,'cb',INK)
        if t>EV['gus_fell']: plate(c,430,780,1060,100,INK,.95,18,CO); txt(c,'He stopped when he saw the edge',960,848,64,'cb',CR)
def s_open(c,t,st):
    u=t-st; bg(c,'lab')
    if t<EV['open2']:
        c.drawRect(skia.Rect.MakeLTRB(0,520,1920,1080),fill('7FCBB4')); c.drawRect(skia.Rect.MakeLTRB(0,520,1920,540),fill('A6E8D4'))
        for i in range(14): x=(i*170-u*260)%2380-200; c.drawPath(path([(x,520),(x+18,470),(x+36,520)]),fill('4FA48E')); 
        dot(c,900,440,3,t,walk=t*4); dot(c,620,440,3,t,ghost=1)
        for i in range(6): arrowhead(c,1200+i*100+(t*120)%100,300,3,30,LI,.8)
    else:
        v=t-EV['open2']; c.drawRect(skia.Rect.MakeLTRB(0,560,1920,590),fill('7FCBB4')); c.drawRect(skia.Rect.MakeLTRB(0,590,1920,1080),fill('9C4A1E',1,lin((0,590),(0,1080),[col('9C4A1E'),col('0A1230')]))); dot(c,700+v*110,480,3,t,'oh',walk=t*2); dot(c,430+v*110,480,3,t,ghost=1)
def s_delay(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'AVERAGE MOVES TO REACH THE LAMP',960,130,68,'big',INK); txt(c,'Our toy map. 95 steady players, 5 random.',960,184,42,'cs','4A5688')
    for i,(l,n,t0,cc) in enumerate([('No delay',32,EV['delay1']+2.2,LI),('1 move late',1335,EV['delay1']+4.6,SK),('2 moves late',33570,EV['delay2']+.8,CO)]):
        y=250+i*190; txt(c,l,470,y+92,62,'cb',INK,'r'); rr(c,510,y+20,1340,110,14,fill(INK,.07)); k=eout((t-t0)/.9)
        if k>0: w=max(6,900*n/33570*k); rr(c,510,y+20,w,110,min(14,w/2),fill(cc)); rr(c,510,y+20,w,110,min(14,w/2),stroke(INK,4)); txt(c,f'{int(n*k):,}',510+w+24,y+104,84,'big',INK,'l')
def s_clock(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'CLEARING THE LEDGE',960,140,80,'big',INK); k=eout((u-2)/.5)
    txt(c,'One good player',120,300,60,'cb',INK,'l'); rr(c,120,330,1680,90,12,fill(INK,.07)); 
    if k>0: rr(c,120,330,4,90,1,fill(CO)); txt(c,'under 2 minutes',150,400,72,'big',INK,'l',k)
    txt(c,'The crowd',120,560,60,'cb',INK,'l'); rr(c,120,590,1680,90,12,fill(INK,.07)); q=ease((t-EV['clock2'])/2.0)
    if q>0: rr(c,120,590,max(8,1680*q),90,min(12,840*q),fill(CO)); 
    if q>=1: txt(c,'over 15 hours',960,662,72,'big',INK)
    txt(c,'Both bars are drawn to the same scale.',960,780,40,'cs','4A5688')
def head(c,x,y,r,cc,t,i,a=None):
    circ(c,x,y,r,fill(cc)); circ(c,x-r*.3,y-r*.15,r*.13,fill(INK)); circ(c,x+r*.3,y-r*.15,r*.13,fill(INK)); c.drawArc(skia.Rect.MakeLTRB(x-r*.35,y-r*.1,x+r*.35,y+r*.5),20,140,False,stroke(INK,r*.1))
def s_trolls(c,t,st):
    u=t-st; bg(c,'lab'); two=t>EV['trolls2']
    for i in range(100):
        x=250+(i%20)*75; y=230+(i//20)*110; bad=(i==47) if two else random.Random(i).random()<.3; head(c,x,y,31,'B06BFF' if bad else SK,t,i)
        if bad and (two or (t*1.5+i*.37)%2<1.2): arrowhead(c,x,y-52+5*math.sin(t*8+i),1,17,'B06BFF')
    if two: slam(c,'ABOUT 1 IN 100',960,790,100,(t-EV['trolls2']-.8)/.3,CR); txt(c,'typed "down" more than half the time',960,880,46,'cs',SK)
    else: slam(c,'BLAME THE TROLLS?',960,800,100,(u-2.5)/.3,CR)
def s_dial(c,t,st):
    u=t-st; bg(c,'lab'); n=int(50+50*math.sin(u*1.1-1.5)) if t<EV['dial3'] else [0,10,40,100][min(3,int((t-EV['dial3'])/.62))] if t<EV['guess'] else None
    if t>EV['gusguess']: n=10
    kinds=list(range(100)); random.Random(5).shuffle(kinds); bad=set(kinds[:n or 0])
    for i in range(100): head(c,110+(i%10)*66,150+(i//10)*66,26,CO if i in bad else SK,t,i)
    x=1330; txt(c,'RANDOM PLAYERS',x,150,64,'cb',CR); txt(c,'?' if n is None else str(n),x,370,240,'big',CO); txt(c,'out of 100',x,440,52,'cs',CR)
    for i,o in enumerate(['None','10','40','All 100']):
        k=pop(min(1,max(0,(t-EV['dial3']-i*.62)/.3))); X=930+i*220+70
        if k>0: 
            with at(c,X,590,k): on=t>EV['gusguess'] and i==1; rr(c,-98,-60,196,120,20,fill(YE if on else CR)); txt(c,o,0,20,58,'big' if len(o)<4 else 'cb',INK)
    if EV['guess']<t<EV['gusguess']: k=(t-EV['guess'])/5.6; rr(c,900,700,860,26,13,fill(INK)); rr(c,900,700,860*(1-k),26,13,fill(LI)); txt(c,'YOUR GUESS?',x,810,72,'big',LI)
    elif t>EV['gusguess']: txt(c,'Gus says 10',x,780,72,'cb',YE)
CB=[('0','never',None,'c0'),('1','still going',3e6,'c1'),('10','169 thousand',168667,'c10'),('20','32 thousand',32481,'c20'),('40','14 thousand',13929,'c40'),('60','31 thousand',30567,'c80'),('80','333 thousand',333368,'c80'),('100','still going',3e6,'c80')]
def s_chart(c,t,st):
    u=t-st; full=st>=EV['chart2']-.1; bg(c,'cream'); txt(c,'AVERAGE MOVES TO REACH THE LAMP',960,110,66,'big',INK); base=770; top=250
    for v,l in((1e4,'10 thousand'),(1e5,'100 thousand'),(1e6,'1 million')): y=base-60-(math.log10(v)-4)/2.6*(base-60-top); line(c,250,y,1850,y,stroke('8FA0C8',2)); txt(c,l,235,y+12,34,'cs','4A5688','r')
    for i,(n,l,v,e_) in enumerate(CB):
        t0=EV[e_]+(.3 if e_!='c80' else 2.6+(i-5)*1.1); k=1 if full else eout((t-t0)/.6); x=300+i*195; txt(c,n,x+75,base+62,64,'big',INK)
        if k<=0: continue
        h=(60+(math.log10(v)-4)/2.6*(base-60-top)) if v else base-top+20; cc=LI if n=='40' else CO if l in('never','still going') else SK
        rr(c,x,base-h*k,150,h*k,10,fill(cc,1 if l not in('never','still going') else .85)); rr(c,x,base-h*k,150,h*k,10,stroke(INK,4)); 
        if k>=1: a,b=(l.split() if ' ' in l else (l,'')); txt(c,a,x+75,base-h+50 if h>140 else base-h-52,48,'cb',INK); txt(c,b,x+75,base-h+92 if h>140 else base-h-14,38,'cs',INK)
    line(c,250,base,1850,base,stroke(INK,6)); txt(c,'random players out of 100',1050,base+112,44,'cs','4A5688'); txt(c,'up to 1,000 runs each, stopped at 3 million moves',1050,162,36,'cs','4A5688')
    if full:
        for x,s in((400,'same mistake'),(1690,'nobody steering')):
            if u>2.2+(x>999)*1.6: bubble(c,s,x+20,215,YE,42)
def s_paper(c,t,st):
    u=t-st; bg(c,'lab'); 
    with at(c,960,440,1,-1.2):
        rr(c,-690,-360,1400,760,14,fill('000000',.35)); rr(c,-700,-370,1400,760,14,fill('FFFFFF')); txt(c,'The dynamics of collective social behavior in a crowd controlled game',-640,-290,43,'cb',INK,'l'); txt(c,'A. Aleta and Y. Moreno, EPJ Data Science, 2019',-640,-236,38,'cs','4A5688','l'); line(c,-640,-206,640,-206,stroke(INK,4))
        if t>EV['paper3']-.1:
            for i in range(28): head(c,-560+(i%14)*86,-90+(i//14)*96,34,'B06BFF' if i in(9,18) else SK,t,i)
            txt(c,'Very little noise + a few trolls',0,180,72,'cb',INK); txt(c,'can be faster, in their model',0,260,58,'cs','4A5688')
        else:
            txt(c,'A different map, and a delay of about 25 seconds',-560,-130,50,'cs','4A5688','l',eout((u-1)/.5)); k=eout((u-3.6)/.5); k2=eout((u-7.6)/.5)
            if k>0: txt(c,'1% noise',-560,-40,56,'cb',CO,'l',k); txt(c,'almost 3,000 hours',-560,60,94,'big',INK,'l',k2)
            q=eout(pr(t,'paper2',.5,1.4)); 
            if q>0: txt(c,'Best noise level',-560,180,56,'cb','3C8F2E','l',q); txt(c,'around 40%',-560,280,94,'big',INK,'l',q)
def s_menu(c,t,st):
    u=t-st; bg(c,'lab'); S=60; tilemap(c,M,180,130,S,t); X,Y=xy((4,6),180,130,S); dot(c,X,Y-4,S/72,t); k=pop(min(1,max(0,(u-1.4)/.3))); 
    if k>0: menu(c,1130-0,180,k*1.12,t,int(t*3)%4 if t>EV['menu2'] else 0)
    if t>EV['menu2']+2:
        for i in range(6):
            p=((t*1.1+i/6)%1); X=200+p*900; hit=p>.93; rr(c,X-34,730-34,68,68,12,fill(SK,.9*(1-max(0,(p-.85)/.15)))); arrowhead(c,X,730,1,20,INK,1-max(0,(p-.85)/.15))
        txt(c,'late button presses do nothing',620,830,50,'cb',CR)
def s_doc(c,t,st):
    u=t-st; bg(c,'lab'); rr(c,90,150,830,610,20,fill('0A1230')); c.drawRect(skia.Rect.MakeXYWH(90,560,830,200),fill('7FCBB4')); rr(c,300,210,400,350,12,fill('2B3C7C')); c.drawPath(path([(260,230),(500,110),(740,230)]),fill(CO)); rr(c,440,400,120,160,8,fill('0B1126'))
    k=(u%2.6)/2.6; dot(c,500,520+k*170,1.4,t,walk=t*3); 
    for i in range(3): arrowhead(c,500,600+i*50,1,16,LI,.8)
    txt(c,'Door as a funnel',505,840,54,'cb',CR)
    q=eout((u-5.2)/.5)
    if q>0:
        with at(c,1420,440+(1-q)*600,1,2): rr(c,-300,-310,600,640,12,fill('FFFFFF')); txt(c,'THE PLAN',0,-220,78,'big',INK); [ (rr(c,-240,-150+i*88,46,46,8,stroke(INK,5)), rr(c,-170,-140+i*88,[380,300,340,260,320][i],26,8,fill('C3CCE6'))) for i in range(5)]; c.drawPath(path([(-232,-128),(-220,-114),(-196,-146)],False),stroke('3C8F2E',9))
        txt(c,'Shared document (recreated)',1420,840,46,'cb',CR,a=q)
def s_tree(c,t,st):
    u=t-st; bg(c,'cream'); D=['Stand in front','Face it','Open the menu','Pick the teammate','Pick the move']; T0=[4.6,5.9,6.7,7.7,9.3]; rst=t>EV['tree2']+4.0
    for i,s in enumerate(D):
        on=u>T0[i]*.98 and not(rst and i>0 and t<EV['tree2']+20); k=pop(min(1,max(0,(u-T0[i])/.3))) if u>T0[i] else 0; x=200+i*380
        rr(c,x-170,250,340,330,24,fill('FFFFFF')); rr(c,x-170,250,340,330,24,stroke('8FA0C8',5)); 
        if k>0:
            wrong=t>EV['tree2']+3.6 and i==2; cc=CO if wrong else LI if not(t>EV['tree2']+3.6 and i>2) else 'D7DDEE'; rr(c,x-170,250,340,330,24,fill(cc)); rr(c,x-170,250,340,330,24,stroke(INK,7)); txt(c,'×' if wrong else str(i+1),x,430,150,'big',INK); txt(c,s,x,530,fit(s,50,'cb',310),'cb',INK)
    txt(c,'CUTTING DOWN ONE TREE',960,160,76,'big',INK)
    c.drawPath(path([(900,840),(960,640),(1020,840)]),fill('2FA36B')); c.drawPath(path([(915,760),(960,600),(1005,760)]),fill('41BE82')); rr(c,948,838,24,34,3,fill('7A4A2C')); X=760; dot(c,X,820,1.5,t)
def s_bottle(c,t,st):
    u=t-st; bg(c,'night',1.05); c.drawRect(skia.Rect.MakeLTRB(0,520,1920,1080),fill('1F6FB0',1,lin((0,520),(0,1080),[col('2B86C9'),col('123A74')]))); c.drawPath(path([(1500,1080),(1560,640,1920,600),(1920,1080)]),fill('F1D9A0'))
    for r in range(4): 
        p=skia.Path(); y=560+r*110; p.moveTo(-20,y)
        for x in range(0,1960,40): p.lineTo(x,y+math.sin(x/90+t*(1.6+r*.3)+r)*18)
        c.drawPath(p,stroke('BFE6FF',7,.5))
    k=min(1,u/9.5); X=200+k*1330+math.sin(t*1.9)*60*(1-k); Y=600+math.sin(t*2.2)*26-k*10
    with at(c,X,Y,1.5,70+math.sin(t*1.7)*16): rr(c,-34,-60,68,130,22,fill('8FE3C4',.75)); rr(c,-13,-104,26,50,6,fill('8FE3C4',.75)); rr(c,-15,-118,30,24,5,fill('A06A3A')); rr(c,-16,-34,32,80,6,fill(CR))
    txt(c,'Sidney Carr, to Kotaku, 2014 (paraphrased)',960,120,44,'cs',CR)
MZ=random.Random(12)
MZT=[[MZ.choice([0,1,2,3,None,None]) for _ in range(12)] for _ in range(8)]
def s_maze(c,t,st):
    u=t-st; bg(c,'lab'); S=84
    rr(c,90,70,12*S+20,8*S+20,14,fill(INK))
    for r in range(8):
        for k in range(12):
            a=MZT[r][k]; X,Y=100+k*S,80+r*S; rr(c,X+3,Y+3,S-6,S-6,8,fill('33478F' if a is None else OR)); 
            if a is not None: arrowhead(c,X+S/2,Y+S/2,a,20,INK)
    P_=[(1,7),(1,4),(5,4),(5,6),(8,6),(8,2),(3,2),(3,5),(1,5),(1,7)]; v=(u*1.1)%(len(P_)-1); i=int(v); e=ease((v-i)*1.3); X=100+(P_[i][0]+(P_[i+1][0]-P_[i][0])*e+.5)*S; Y=80+(P_[i][1]+(P_[i+1][1]-P_[i][1])*e+.5)*S
    with at(c,X,Y,1,360*e if 0<e<1 else 0): dot(c,0,0,1.15,t,'oh')
    plate(c,1190,150,660,460,INK,.95,24,CO); h=min(23.6,u*4.2); circ(c,1520,310,110,fill(CR)); circ(c,1520,310,110,stroke(CO,12)); a=h/12*2*math.pi; line(c,1520,310,1520+math.sin(a)*58,310-math.cos(a)*58,stroke(INK,12)); line(c,1520,310,1520+math.sin(a*12)*86,310-math.cos(a*12)*86,stroke(INK,7)); txt(c,'almost 24 hours',1520,540,82,'cb',CR); txt(c,'Not the real map',1520,680,38,'cs',SK)
def s_ballot(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'NEW RULE: COUNT THE VOTES',960,140,76,'big',INK); w=(u%4)/4; r=random.Random(int(u/4)+2); V_=[r.randrange(8,30) for _ in range(4)]; V_[3 if int(u/4)%2 else 0]=52
    for i,s in enumerate(['up','down','left','right']):
        y=230+i*130; n=int(V_[i]*min(1,w*1.4)); win=w>.75 and V_[i]==max(V_); txt(c,s,400,y+70,70,'cb',INK,'r'); rr(c,440,y,1200,96,14,fill(INK,.07)); rr(c,440,y,max(14,1200*n/60),96,14,fill(LI if win else SK)); rr(c,440,y,max(14,1200*n/60),96,14,stroke(INK,5)) if win else None; txt(c,str(n),440+max(14,1200*n/60)+20,y+74,70,'big',INK,'l')
    rr(c,440,780,1200,24,12,fill(INK,.12)); rr(c,440,780,1200*(1-w),24,12,fill(CO))
def s_tweet(c,t,st):
    u=t-st; bg(c,'nightb',1.1); k=pop(min(1,max(0,(u-.5)/.35)))
    if k>0:
        with at(c,960,420,k): rr(c,-560,-190,1120,400,34,fill('FFFFFF')); circ(c,-450,-90,52,fill('7B5BD6')); arrowhead(c,-447,-90,3,24,'FFFFFF'); txt(c,'Twitch’s official account',-370,-90,54,'cb',INK,'l'); txt(c,'February 18, 2014 (recreated)',-370,-44,38,'cs','4A5688','l'); u>2.2 and slam(c,'ANARCHY OR RIOT',0,90,96,(u-2.2)/.25,INK,sh=False)
def s_riot(c,t,st):
    u=t-st; bg(c,'lab'); f=(lambda r,i:'start9') if t>EV['riot2'] else (lambda r,i:r.choice(['start9','start9','right2','up3'])); chat(c,60,110,470,700,t,3 if t<EV['riot2'] else 13,f)
    if t<EV['riot3']:
        op=(t*3.2)%2<1 if u>5.5 else True; S=44
        if op: menu(c,640,190,1.0,t,int(t*2)%4)
        else: rr(c,640,190,430,400,20,stroke('5C6FB0',5))
        txt(c,'open. shut. open. shut.',855,680,46,'cb',CR)
        q=pr(t,'riot2',3.2,1.0); n=int(4+(300-4)*q**2) if t>EV['riot2'] else 4; plate(c,1140,150,720,560,INK,.95,24,CO); txt(c,'"start9" per minute',1500,230,54,'cb',CR); txt(c,str(n)+('+' if q>=1 else ''),1500,420,200,'big',CO)
        if t>EV['riot2']+6: txt(c,'game stalled',1500,540,58,'cb',CR); txt(c,'more than 8 minutes',1500,620,66,'cb',YE)
    else: plate(c,640,220,1200,420,INK,.95,24,LI); slam(c,'VOTING: OFF',1240,360,120,(t-EV['riot3'])/.3,LI); t>EV['riot3']+2.4 and slam(c,'...then back, with a lever',1240,530,56,(t-EV['riot3']-2.4)/.3,CR)
def s_tug(c,t,st):
    u=t-st; bg(c,'lab'); x0,x1=260,1660; y=420; v=.5+.32*math.sin(u*.9)+.05*math.sin(u*3.7); th=.75+.05*ease((t-EV['tug2']-3.6)/.6) if t>EV['tug2'] else .75
    rr(c,x0,y-40,x1-x0,80,40,fill(INK)); rr(c,x0,y-40,(x1-x0),80,40,stroke('5C6FB0',6)); X=x0+(x1-x0)*v; dem=v>th
    if t>EV['tug2']: tx=x0+(x1-x0)*th; rr(c,tx,y-34,x1-tx-6,68,30,fill(SK,.6)); line(c,tx,y-90,tx,y+90,stroke(YE,10)); txt(c,f'{int(round(th*100))}%',tx,y-110,74,'big',YE)
    circ(c,X,y,62,fill(SK if dem else CO)); circ(c,X,y,62,stroke(CR,8)); txt(c,'ANARCHY',x0,y+180,92,'big',CO,'l'); txt(c,'DEMOCRACY',x1,y+180,92,'big',SK,'r'); txt(c,'every button counts',x0,y+240,46,'cs',CR,'l'); txt(c,'only the winner counts',x1,y+240,46,'cs',CR,'r')
    for i in range(6): head(c,x0-40-i%2*70-20,y-120+i*52,28,CO,t,i); head(c,x1+60+i%2*70,y-120+i*52,28,SK,t,i)
def s_split(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'NEARLY 400,000 PEOPLE PULLED THE LEVER',960,140,62,'big',INK); x=120
    for s,n,cc,t0 in(('only democracy',54,SK,3.4),('both',18,YE,9.6),('only anarchy',28,CO,6.8)):
        w=1680*n/100; k=eout((u-t0)/.5)
        if k>0: rr(c,x+3,300,w-6,260*k,16,fill(cc)); rr(c,x+3,300,w-6,260*k,16,stroke(INK,6)); txt(c,f'{n}%',x+w/2,470,110 if n>20 else 92,'big',INK,a=k); txt(c,s,x+w/2,640,56,'cb',INK,a=k)
        x+=w
    sp=spk(t)
    if t>itt('More people did.')['t0']+1.8: bubble(c,'The ones who typed the most leaned this way',1330,740,CO,48)
def s_habit(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'THE PROTEST COMES BACK, ABOUT 10 DAYS LATER',960,140,58,'big',INK)
    for i in range(60):
        x=205+(i%15)*108; y=270+(i//15)*120; old=i in(7,22,38,51,14); q=pop(min(1,max(0,(u-.4-i*.03)/.25))); 
        if q>0: head(c,x,y,42*q,CO if old else SK,t,i)
    if u>5: circ(c,560,790,24,fill(CO)); txt(c,'there the first time: fewer than 1 in 10',600,808,54,'cb',INK,'l')
def s_race(c,t,st):
    u=t-st; bg(c,'lab'); S=46; two=t>EV['race2']-.1; m=M if two else O; a,v=(T['ledgeA'],T['ledgeV']) if two else (T['openA'],T['openV']); t0=EV['race2']+.2 if two else EV['race1']+.3; f=max(0,(t-t0)*(20 if two else 10))
    for x,tr,s,cc,gh in((26,a,'ANARCHY',CO,3),(974,v,'VOTING',SK,0)):
        ff=min(f,len(tr)-1) if not(two and tr is a) else f%380; plate(c,x-4,60,928,86,INK,.95,14,cc); txt(c,s,x+30,124,64,'big',cc,'l'); txt(c,f'{int(min(f,len(tr)-1)) if not(two and tr is a) else int(f)} turns',x+890,122,56,'cb',CR,'r'); g=tilemap(c,m,x,170,S,t); won=ff>=len(tr)-1
        if two: X,Y=xy((4,18),x,170,S); lamp(c,X,Y,S/72,t,won)
        else: c.drawRect(skia.Rect.MakeXYWH(x+18*S,170+S,S,7*S),fill(YE,.8))
        hero(c,tr,ff,x,170,S,t,0)
        if won: slam(c,'THERE!',x+460,370,110,1,LI)
    txt(c,'Both crowds: 60 steady, 40 random, 3 moves late',960,650,48,'cs',CR); txt(c,'ROOM 2: THE LEDGE' if two else 'ROOM 1: WIDE OPEN. REACH THE FAR SIDE.',960,740,66,'cb',LI)
def s_ox(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'GUESS THE WEIGHT OF THE OX, 1907',960,130,66,'big',INK)
    with at(c,420,480,1.25):
        for q in(-120,-60,70,130): rr(c,q-14,70,30,130,8,fill('6E4426'))
        rr(c,-190,-80,380,180,80,fill('8A5A34')); circ(c,220,-60,74,fill('8A5A34')); oval(c,262,-30,42,34,fill('D8A67C')); circ(c,250,-34,6,fill(INK)); circ(c,276,-34,6,fill(INK)); circ(c,206,-78,8,fill(INK)); circ(c,244,-84,8,fill(INK))
        for q in(-1,1): c.drawPath(path([(212+q*40,-120),(212+q*90,-170,212+q*70,-200)],False),stroke(CR,16)); c.drawPath(path([(212+q*40,-120),(212+q*90,-170,212+q*70,-200)],False),stroke('B9A27A',5))
        line(c,-190,-30,-230,70,stroke('6E4426',12))
    r=random.Random(4); n=int(170*ease((t-EV['ox2'])/2.5)) if t>EV['ox2'] else 0; H={}
    for i in range(n):
        b=round(max(-8,min(8,r.gauss(0,2.9)))); H[b]=H.get(b,0)+1; x=1340+b*56; y=690-H[b]*11; ex=t>EV['ox3']+3 and abs(b)>=4; circ(c,x,y,10,fill(CO if ex else SK))
    if t>EV['ox2']: line(c,860,695,1840,695,stroke(INK,5)); txt(c,'too low',900,750,46,'cs',INK); txt(c,'too high',1790,750,46,'cs',INK); txt(c,'787 guesses (picture is a sketch)',1340,810,40,'cs','4A5688')
    if t>EV['ox2']+5.2: line(c,1340,250,1340,695,stroke(INK,8)); bubble(c,'middle guess: within about 1%',1340,236,LI,48)
def s_park(c,t,st):
    u=t-st; bg(c,'lab'); c.drawRect(skia.Rect.MakeLTRB(0,560,1920,1080),fill('5FBF8F'))
    for i in range(24): rr(c,i*84,470,20,130,6,fill(CR)); 
    rr(c,0,500,1920,18,4,fill(CR)); rr(c,0,550,1920,18,4,fill(CR)); n=max(0,500-int(max(0,u-1.5)*48)); plate(c,560,120,800,280,INK,.95,24,LI if n>100 else CO); txt(c,str(n),960,300,200,'big',LI if n>100 else CO); txt(c,'steps left',960,366,54,'cs',CR); b=abs(math.sin(t*5))*26; dot(c,1180-b,690,2.6,t,'oh' if n<100 else 'ok',walk=t*3,face=1)
def s_release(c,t,st):
    u=t-st; bg(c,'nightb',1.1); v=t-EV['release2']; 
    rr(c,260,560,1400,250,24,fill('2B3C7C')); rr(c,260,560,1400,60,24,fill('3A4F9E')); txt(c,'STORAGE',960,606,44,'cb',CR)
    CS=[LI,SK,CO,YE,'D6A8FF','8FD8C2']
    for i in range(12):
        x=330+(i%12)*115; g=max(0,v-.2-i*.17); y=720-g*150-(g*g*30); x+=math.sin(g*2+i)*30*min(1,g)
        if y>-60: 
            cc=CS[i%6]; circ(c,x,y,40,fill(cc)); circ(c,x-12,y-6,5,fill(INK)); circ(c,x+12,y-6,5,fill(INK)); c.drawArc(skia.Rect.MakeLTRB(x-14,y+4,x+14,y+26),200 if g>0 else 20,140,False,stroke(INK,5)); 
            for q in(-1,1): 
                if g>0: oval(c,x+q*48,y-6-10*abs(math.sin(t*14)),16,10,fill('FFFFFF',.8))
    if v>.3: slam(c,'12 GONE',960,250,190,(v-2.4)/.3 if v>2.4 else 0,CR)
    if t>EV['release3']+4.6: n=int(min(12,(t-EV['release3']-4.6)*4)); txt(c,'n'+'o'*(1+n),960,440,110,'cb',CO)
def shell(c,x,y,s,t):
    with at(c,x,y,s,math.sin(t*.8)*5):
        circ(c,0,0,150,fill('E9C98F',1,rad((-40,-50),220,[col('FFF0CC'),col('E0B873'),col('A97A3C')],[0,.5,1]))); p=skia.Path()
        for i in range(150):
            a=i*.13; r=146*math.exp(-i*.0165); q=(math.cos(a)*r,math.sin(a)*r); p.moveTo(*q) if i==0 else p.lineTo(*q)
        c.drawPath(p,stroke('7A4F22',11))
        for i in range(20): a=i*.33; r=146*math.exp(-i*2.54*.0165); r2=146*math.exp(-(i*2.54+48)*.0165); line(c,math.cos(a)*r,math.sin(a)*r,math.cos(a)*r2,math.sin(a)*r2,stroke('7A4F22',4,.55))
def s_shell(c,t,st):
    u=t-st; adv=t>itt('So the crowd decided')['t0']; bg(c,'nightb',1.1)
    if adv:
        for i in range(18): a=i*math.pi/9+t*.1; c.drawPath(path([(960,430),(960+math.cos(a)*1300,430+math.sin(a)*1300),(960+math.cos(a+.17)*1300,430+math.sin(a+.17)*1300)]),fill(YE,.13))
        shell(c,960,430,1.7,t); 
        for i in range(9): dot(c,300+i*165,800+6*math.sin(t*2+i),1.2,t)
        txt(c,'Go right?',420,250,72,'cb',CR); txt(c,'The shell knows.',1510,250,72,'cb',CR)
    else:
        shell(c,520,430,1.6,t); plate(c,1000,130,700,620,CR,1,24); txt(c,'BAG',1350,220,80,'big',NV)
        for i,s in enumerate(['Rope','Old shell fossil','Snacks','Ticket','Medicine']):
            on=(i==1 if (t*2.2)%3<2.2 else i==int(t*2)%5) and t>EV['shell2']; rr(c,1040,256+i*92,620,80,12,fill(SK if on else 'EADFC0')); txt(c,s,1070,314+i*92,54,'cb',INK,'l')
        if t>EV['shell2']+3: txt(c,'can’t be used here',520,790,56,'cb',CO)
def s_five(c,t,st):
    u=t-st; bg(c,'lab'); cyc=5.2 if t<EV['five2'] else 3.6; w=(u%cyc)/cyc*6.2; lose=[3,1,4,2,4,3][int(u/cyc)%6]; i=min(lose,int(w)); lost=w>lose+.7; lv=int(u/cyc)
    for k in range(5):
        x=300+k*330; rr(c,x-120,220,240,330,20,fill('2B3C7C' if k>=i or lost else '3C8F6E')); rr(c,x-120,220,240,330,20,stroke(CO if k==i and lost else '5C6FB0',9)); txt(c,str(k+1),x,440,170,'big',CR,a=.9)
        if k<i and not lost: c.drawPath(path([(x-34,500),(x-8,526),(x+44,470)],False),stroke(LI,14))
        if k==i and lost: slam(c,'LOST',x,500,80,1,CO)
    X=300+(i if not lost else i*(1-ease((w-lose-1.1)/.9)))*330; dot(c,X,690,2+.12*lv,t,'oh' if lost else 'ok',walk=t*3,face=-1 if lost else 1)
    if t>EV['five2']+3: plate(c,560,800,800,82,INK,.95,16,LI); txt(c,f'team strength  +{lv}',960,860,60,'cb',LI)
    txt(c,'FIVE FIGHTS IN A ROW',960,140,80,'big',CR)
def s_finish(c,t,st):
    u=t-st
    if t<EV['finish2']:
        bg(c,'nightb',1.1)
        r=random.Random(6)
        for i in range(120): x=r.randrange(1920); y=(r.randrange(1080)+u*r.randrange(120,260))%1120-20; rr(c,x,y,14,22,3,fill(r.choice([LI,SK,CO,YE]),.8))
        for i,(n,l,t0) in enumerate([('16','days',.2),('7','hours',1.3),('45','minutes',2.1),('30','seconds',3.0)]):
            k=pop(min(1,max(0,(u-t0)/.3))); x=330+i*420
            if k>0:
                with at(c,x,420,k): rr(c,-180,-190,360,380,28,fill(INK)); rr(c,-180,-190,360,380,28,stroke(LI,8)); txt(c,n,0,60,190,'big',CR); txt(c,l,0,140,62,'cb',LI)
    elif t<EV['finish3']:
        bg(c,'cream'); txt(c,'TIME TO FINISH THE GAME',960,150,76,'big',INK); k=eout((t-EV['finish2']-1)/.5); q=ease((t-EV['finish2']-2.4)/1.4); txt(c,'Average player',130,320,58,'cb',INK,'l'); rr(c,130,345,166*k+1,110,12,fill(SK)); txt(c,'The crowd',130,560,58,'cb',INK,'l'); rr(c,130,585,max(4,1660*q),110,min(12,800*q),fill(CO)); txt(c,'about 10 times as long',960,665,76,'big',INK,a=q)
    else:
        bg(c,'cream'); txt(c,'THE NEXT GAME',960,150,80,'big',INK); k=eout((t-EV['finish3']-.4)/.6); q=eout((t-EV['finish3']-2.0)/.6)
        for y,l,n,cc,z in((260,'First game',16,CO,k),(520,'Second game',13,LI,q)): txt(c,l,130,y+60,58,'cb',INK,'l'); rr(c,130,y+90,max(4,1500*n/16*z),110,min(12,700*z),fill(cc)); txt(c,f'{n} days',170,y+172,80,'big',INK,'l',z)
def s_record(c,t,st):
    u=t-st; bg(c,'nightb',1.1); k=pop(min(1,u/.4)); 
    with at(c,960,430,k): rr(c,-640,-270,1280,560,24,fill(CR)); rr(c,-615,-245,1230,510,14,stroke('C99A2E',9)); txt(c,'GUINNESS WORLD RECORDS ENTRY',0,-150,58,'cb','8A6516'); txt(c,'1,165,140',0,20,180,'big',INK); txt(c,'"The most users to input a command',0,110,54,'cs',INK); txt(c,'to play a live streamed videogame"',0,172,54,'cs',INK)
def s_lessons(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'STUCK IN A LOOP? TRY ONE:',960,140,76,'big',INK); J=itt('Stop for a moment'); L=J['t1']-J['t0']
    for i,(h,s,cc,t0) in enumerate([('PAUSE','Let the picture catch up',SK,J['t0']),('WRONG BUTTON','Let somebody try it',CO,J['t0']+L*.55)]):
        k=pop(min(1,max(0,(t-t0)/.35))); x=500+i*920
        rr(c,x-410,230,820,560,30,stroke('8FA0C8',5))
        if k>0:
            with at(c,x,510,k):
                rr(c,-410,-280,820,560,30,fill(cc)); rr(c,-410,-280,820,560,30,stroke(INK,8)); txt(c,h,0,130,86 if i else 110,'big',INK); txt(c,s,0,210,56,'cb',INK)
                if i==0: rr(c,-80,-200,56,200,12,fill(INK)); rr(c,24,-200,56,200,12,fill(INK))
                else: circ(c,0,-100,110,fill(INK)); circ(c,0,-108,96,fill(YE)); txt(c,'?',0,-60,140,'big',INK)
def s_end(c,t,st):
    u=t-st; bg(c,'night'); slam(c,'ANARCHY OR DEMOCRACY?',960,170,104,(u-.1)/.35,LI); who(c,'vee',290,810,1.0,t,(1,0)); who(c,'gus',1640,810,1.0,t,(-1,0),'sad' if u<2 else 'smile'); plate(c,560,280,800,560,INK,.95,24,SK)
    for i,l in enumerate(['Sources: Twitch blog, March 1, 2014','Aleta and Moreno, EPJ Data Science, 2019','Kotaku, February 2014, and others below','','The crowd simulation is our own toy model.','No game or stream footage is used.','Fan-made. Not affiliated with Twitch,','Nintendo or The Pokémon Company.','Vee and Gus have synthetic voices.']): txt(c,l,960,346+i*56,40,'cs',CR if i<3 else 'C3D0F5')
F={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
def frame(c,t,fi):
    i=max(0,bisect.bisect_right(SHT,t+1e-6)-1); st,s=SH[i]; F[s[0]](c,t,st,*s[1:]); caption(c,t)
    if t>TOT-.8: c.drawPaint(fill('000000',(t-TOT+.8)/.8))
