from eng import *
import pickle, bisect
IT,SH,EV,SE,TOT,MO,WD,CP=pickle.load(open('tl.pkl','rb'))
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
def xy(p,x,y,S): return x+(p[1]+.5)*S,y+(p[0]+.5)*S
AR=[(0,-1),(0,1),(-1,0),(1,0)]
def arrowhead(c,x,y,a,r,color,al=1):
    dx,dy=AR[a]; c.drawPath(path([(x+dx*r,y+dy*r),(x-dx*r*.5-dy*r*.8,y-dy*r*.5+dx*r*.8),(x-dx*r*.5+dy*r*.8,y-dy*r*.5-dx*r*.8)]),fill(color,al))
def pad(c,x,y,s,a=None):
    with at(c,x,y,s):
        rr(c,-250,-150,500,300,60,fill('0A1024',.5)); rr(c,-256,-160,512,300,60,fill('E9E2D0',1,lin((0,-160),(0,140),[col('F7F1E0'),col('B9B09A')])))
        for q in range(4):
            dx,dy=AR[q]; X,Y=-130+dx*56,-10+dy*56; on=q==a; rr(c,X-29,Y-29,58,58,8,fill(LI if on else '2B3C7C')); arrowhead(c,X,Y,q,16,INK if on else CR)
        rr(c,-158,-38,56,56,4,fill('2B3C7C')); circ(c,90,30,42,fill('C9483C')); circ(c,180,-30,42,fill('C9483C')); txt(c,'b',90,46,50,'cb',CR); txt(c,'a',180,-14,50,'cb',CR)
def head(c,x,y,r,cc,t,i,a=None):
    circ(c,x,y,r,fill(cc)); circ(c,x-r*.3,y-r*.15,r*.13,fill(INK)); circ(c,x+r*.3,y-r*.15,r*.13,fill(INK)); c.drawArc(skia.Rect.MakeLTRB(x-r*.35,y-r*.1,x+r*.35,y+r*.5),20,140,False,stroke(INK,r*.1))
import json
HI={k:{int(a):b for a,b in v.items()} for k,v in json.load(open('data/hist.json')).items()}; PX=json.load(open('data/pics.json'))
def on(t,a): return t>=EV[a]-.01
def at_st(st,a): return abs(EV[a]-st)<.01
def label(c,s,x,y,size=48,color=INK,tc='FFFFFF',a=1):
    if a<=0: return
    w=tw(s,size,'cb')+40; rr(c,x-w/2,y-size*.8,w,size*1.32,12,fill(color,a)); txt(c,s,x,y+size*.24,size,'cb',tc,a=a)
def comma(n): return f'{int(n):,}'
def head_(c,s,color=INK): txt(c,s,960,130,fit(s,74,'big',1700),'big',color)
def coin(c,x,y,r,side='H',ph=0,a=1,mark=None):
    """ph spin phase in radians"""
    k=math.cos(ph); w=max(.06,abs(k)); s=side if k>=0 else ('T' if side=='H' else 'H')
    with at(c,x,y,1): 
        c.save(); c.scale(w,1); circ(c,5/w if w>.3 else 0,6,r,fill('8A5A12',a)); circ(c,0,0,r,fill(YE,a,lin((-r,-r),(r,r),[col('FFF3B0',a),col('FFD84A',a),col('D99A22',a)],[0,.45,1]))); circ(c,0,0,r*.82,stroke('C98A1E',max(2,r*.06),a)); 
        if w>.25: txt(c,s,0,r*.40,r*1.12,'big','8A5A12',a=a)
        c.restore()
def pearl(c,x,y,r,a=1): circ(c,x+3,y+4,r,fill('083A44',.4*a)); circ(c,x,y,r,fill('2FC6B8',a,rad((x-r*.3,y-r*.4),r*1.5,[col('D8FFF4',a),col('2FC6B8',a),col('0E5F6E',a)],[0,.45,1]))); oval(c,x-r*.3,y-r*.42,r*.22,r*.14,fill('FFFFFF',.9*a))
def rod(c,x,y,r,rot=28,a=1):
    with at(c,x,y,r/50,rot): circ(c,0,0,64,fill('FF9A3A',.25*a)); rr(c,-13,-58,26,116,11,fill('F08A3C',a,lin((-13,0),(13,0),[col('FFE58A',a),col('F08A3C',a),col('B5481E',a)]))); [rr(c,-13,-34+i*30,26,8,3,fill('FFF1A8',a)) for i in range(3)]
def junk(c,x,y,r,i):
    with at(c,x,y,r/50,i*37%60-30):
        q=i%4
        if q==0: c.drawPath(path([(-40,20),(-22,-28),(18,-34),(42,0),(26,30)]),fill('8C94A8')); c.drawPath(path([(-22,-28),(18,-34),(6,-6)]),fill('B4BBCB'))
        elif q==1: c.drawPath(path([(-40,-10),(-10,-50,10,0),(30,40,42,-14)],False),stroke('A89672',9))
        elif q==2: c.drawPath(path([(-26,-40),(6,-40),(6,8),(40,14),(42,36),(-26,36)]),fill('8A5A3A')); rr(c,-30,30,74,10,4,fill('4A2E1E'))
        else: rr(c,-32,-26,64,52,8,fill('A8784A')); line(c,-32,0,32,0,stroke('7A5230',6)); line(c,0,-26,0,26,stroke('7A5230',6))
def trader(c,x,y,s,t,talk=0):
    with at(c,x,y+math.sin(t*2)*4,s):
        c.drawPath(path([(-150,300),(-140,40),(-110,-60,0,-70),(110,-60,140,40),(150,300)]),fill('5B3F8C',1,lin((-150,0),(150,0),[col('7F5FBE'),col('5B3F8C'),col('3C2866')])))
        c.drawPath(path([(-118,-40),(-140,-260,0,-280),(140,-260,118,-40),(60,0,0,4),(-60,0,-118,-40)]),fill('6D4EA8')); rr(c,-84,-216,168,168,50,fill('1A1230')); 
        for q in(-1,1): bl=blink(t,2); rr(c,q*36-15,-162+15*bl,30,34*(1-bl)+3,10,fill(YE))
        rr(c,-30,-94,60,10+talk*16,5,fill(YE,.8)); circ(c,0,40,20,fill(LI)); circ(c,0,40,10,fill('5B3F8C'))
def chest(c,x,y,s,title,n,exp,cc,ic,k):
    pass
def bg_(c,n,u=0): bg(c,n,1.03+u*.002)
# ---- people
def s_solo(c,t,st,w): u=t-st; bg(c,'nightb',1.1+min(u,12)*.004,0 if w=='vee' else 40); who(c,w,960,770,1.45+min(u,12)*.006,t,(0,0))
def s_duo(c,t,st):
    u=t-st; bg(c,'night',1.03+u*.003); who(c,'vee',610,790,1.18,t,(1,0)); who(c,'gus',1320,790,1.18,t,(-1,0))
    if on(t,'back') and t<EV['end']: coin(c,1000,470+math.sin(t*2)*14,80,'H',math.sin(t*1.4)*1.1)
def s_title(c,t,st):
    u=t-st; bg(c,'night',1.02+u*.01); r=random.Random(3)
    for i in range(46): x=r.uniform(0,1920); y=(r.uniform(0,1200)+u*r.uniform(120,320))%1200-60; coin(c,x,y,r.uniform(18,44),'H',t*r.uniform(2,6)+i,.55)
    slam(c,'1 IN 7.5 TRILLION',960,360,178,(u-.1)/.35,LI); k=min(1,max(0,(u-1.1)/.4))
    if k>0: plate(c,430,540,1060,110,CO,k,22); txt(c,'THE LUCK THAT ENDED A SPEEDRUN',960,618,70,'cb',INK,a=k)
def s_coin(c,t,st):
    u=t-st; bg(c,'nightb',1.08); who(c,'gus',560,820,1.25,t,(1,-.2)); f=(u*1.7)%1; y=560-math.sin(f*math.pi)*330; coin(c,1000,y,92,'H',f*math.pi*4)
    plate(c,1250,180,520,560,INK,.93,24,YE); k=pr(t,'coin2',1.6,.3); n=int(6+u*1.7) if not on(t,'coin2') else int(14+291*k); h=int(5+u*1.5) if not on(t,'coin2') else int(12+199*k); txt(c,'FLIPS',1510,260,54,'cb',SK); txt(c,str(min(305,n)),1510,390,140,'big',CR); txt(c,'HEADS',1510,500,54,'cb',YE); txt(c,str(min(211,h)),1510,640,150,'big',YE)
    if on(t,'coin3'): label(c,'Fair coin: about 152',1510,830,60,CO,INK,pr(t,'coin3',.3,1.2))
# ---- the run
def ground(c,u,sp=260):
    c.drawPaint(fill('8FD4F5',1,lin((0,0),(0,900),[col('5FB4E8'),col('CDEFFF')]))); circ(c,1560,190,90,fill('FFF1A8'))
    for i in range(6): x=(i*420-u*sp*.25)%2520-300; rr(c,x,150+(i%3)*70,260,56,28,fill('FFFFFF',.9)); rr(c,x+50,120+(i%3)*70,140,60,30,fill('FFFFFF',.9))
    for i in range(9): x=(i*330-u*sp*.5)%2970-400; h=180+(i*73)%130; c.drawPath(path([(x,740),(x+60,740-h),(x+200,740-h-40),(x+330,740)]),fill('7CC48C'))
    c.drawRect(skia.Rect.MakeLTRB(0,730,1920,1080),fill('5FAE6B')); c.drawRect(skia.Rect.MakeLTRB(0,790,1920,1080),fill('7A5A3E'))
    for i in range(16): x=(i*150-u*sp)%2400-200; rr(c,x,745,60,14,6,fill('4A9157')); rr(c,x+40,850+(i%3)*50,54,30,6,fill('654830'))
def s_race(c,t,st):
    u=t-st; ground(c,u,420); dot(c,700,690,3.2,t,walk=t*4)
    for i in range(4): line(c,480-i*50-((u*700)%120),620+i*30,560-i*50-((u*700)%120),620+i*30,stroke('FFFFFF',8,.7))
    m=min(1164,u*95); plate(c,60,50,420,130,INK,.92,18); txt(c,f'{int(m//60):02}:{int(m%60):02}',270,150,104,'big',LI)
    plate(c,1330,50,530,130,INK,.92,18); txt(c,'DREAM, OCTOBER 2020',1595,135,56,'cb',CR); txt(c,'Drawn for this video',1850,905,36,'cs','FFFFFF','r')
    if on(t,'race2'):
        k=eout(pr(t,'race2',.5,1.0)); plate(c,480,230,960,300,CR,k,24,CO); txt(c,'ABOUT 19 MINUTES',960,350,72,'big',INK,a=k); txt(c,'5th fastest in the world at the time',960,440,56,'cb',CO,a=pr(t,'race2',.4,3.6))
def s_items(c,t,st):
    u=t-st; bg(c,'lab'); 
    for i,(n,f,x) in enumerate([('PEARLS',pearl,560),('RODS',rod,1360)]):
        k=pop(min(1,max(0,(u-1.2-i*.7)/.4)))
        if k>0:
            with at(c,x,450,k): rr(c,-300,-300,600,620,34,fill(INK,.9)); rr(c,-294,-294,588,608,30,stroke([ '2FC6B8',OR][i],8)); f(c,0,-50,130+6*math.sin(t*3)); txt(c,n,0,220,100,'big',CR)
def stall(c,t,u,rate=.047,big=1):
    bg(c,'lab'); rr(c,1040,560,700,330,24,fill('3C2866')); trader(c,1390,520,1.35,t); rr(c,1000,610,780,60,18,fill('8A5A3A')); dot(c,330,760,3.4,t)
def s_trade(c,t,st):
    u=t-st; stall(c,t,u); f=(u*.85)%1; i=int(u*.85); good=(st>EV['may1']-20 and i%6==4) or (st<EV['guess' if 'guess' in EV else 'pick'] and i==5)
    if f<.45: k=f/.45; rr(c,430+k*740-34,640-math.sin(k*math.pi)*260-18,68,36,8,fill(YE)); rr(c,430+k*740-26,640-math.sin(k*math.pi)*260-12,52,10,4,fill('FFF3B0'))
    else:
        k=(f-.45)/.55; x=1170-k*600; y=640-math.sin(k*math.pi)*280
        pearl(c,x,y,52) if good else junk(c,x,y,56,i)
    if at_st(st,'trade1') and on(t,'trade2'): plate(c,430,60,1060,150,INK,.95,22,'2FC6B8'); pearl(c,520,135,46); txt(c,'20 in 423  =  4.7%',1025,163,78,'big',CR)
    if at_st(st,'trade9'): label(c,'THE TRADER DOESN\'T KNOW WHO YOU ARE',960,140,64,INK,LI,pr(t,st,.4,2.6))
def s_rod(c,t,st):
    u=t-st; bg(c,'lab'); 
    with at(c,700,470+math.sin(t*3)*14,1.4):
        for i in range(8): a=t*1.6+i*math.pi/4; rod(c,math.cos(a)*170,math.sin(a)*60+60*(i%2),38,10)
        circ(c,0,-20,120,fill('FF9A3A',.3)); rr(c,-74,-94,148,148,30,fill(YE,1,lin((0,-94),(0,54),[col('FFE58A'),col('F08A3C')]))); [circ(c,q*32,-26,14,fill(INK)) for q in(-1,1)]; c.drawArc(skia.Rect.MakeLTRB(-26,4,26,40),200,140,False,stroke(INK,7))
    f=(u*1.1)%1; coin(c,1390,430-math.sin(f*math.pi)*150,130,'H' if int(u*1.1)%2 else 'T',f*math.pi*4); label(c,'1 in 2',1390,720,92,INK,OR)
ROW1='HTTHTHHHHHTTHTHTTTHT'; ROW2='HTHHTHTTHTHHTHTTTHTH'
def s_rows(c,t,st):
    u=t-st; bg(c,'cream'); head_(c,'WHICH ROW IS REAL?' if not on(t,'rows3') else 'THE TOP ROW IS REAL'); J=itt('And we')['t0']
    for j,(R,y) in enumerate([(ROW1,340),(ROW2,640)]):
        for i,ch in enumerate(R):
            k=pop(min(1,max(0,(u-3.0-i*.09-j*.3)/.2)))
            if k<=0: continue
            x=130+i*87.4; five=j==0 and 5<=i<=9 and on(t,'rows3'); circ(c,x+3,y+5,39*k,fill('000000',.18)); circ(c,x,y,39*k,fill(YE if ch=='H' else '9FB2E8')); circ(c,x,y,39*k,stroke(INK,4)); txt(c,ch,x,y+17*k,46*k,'big',INK)
            if five: circ(c,x,y,46+3*math.sin(t*6),stroke(CO,8))
        txt(c,['TOP','BOTTOM'][j],130-39,y-72,46,'cb',INK,'l')
    if on(t,'rows3'): label(c,'5 IN A ROW',130+7*87.4,440,56,CO,INK); label(c,'GUS MADE THIS ONE UP',480,760,56,'5B6FB0','FFFFFF')
    if on(t,'rows4'): label(c,'20 flips: 5 the same in a row, 46% of the time',1230,850,54,INK,LI,pr(t,'rows4',.4,3.5))
    if on(t,'rowswait') and not on(t,'rows3'): k=(t-EV['rowswait'])/5; rr(c,560,790,800,20,10,fill('C9BEA2')); rr(c,560,790,800*(1-k),20,10,fill(CO))
def s_count(c,t,st):
    u=t-st; bg(c,'lab'); 
    for i in range(6):
        k=pop(min(1,max(0,(u-.6-i*.18)/.3))); x=330+(i%3)*630; y=280+(i//3)*330
        if k>0:
            with at(c,x,y,k): rr(c,-260,-140,520,280,20,fill(INK)); rr(c,-252,-132,504,220,14,fill('26407A')); dot(c,-90+((t*60+i*70)%180),30,1.6,t,walk=t*3); txt(c,f'STREAM {i+1}',-240,126,38,'cb',CR,'l'); circ(c,220,112,10,fill(CO)); [rr(c,-240+q*52,-122,36,36,8,fill(LI if (q*7+i)%5 else CO)) for q in range(int(min(9,max(0,(t-EV['count2'])*3-i*.4))))]
    if on(t,'count2'): x=300+((t-EV['count2'])*330)%1400; y=300+140*math.sin(t*1.7); circ(c,x,y,120,fill('CDEFFF',.25)); circ(c,x,y,120,stroke(CR,18)); line(c,x+86,y+86,x+190,y+190,stroke(CR,30))
def s_bars(c,t,st):
    bg(c,'cream'); head_(c,'SIX STREAMS, COUNTED')
    for j,(n,tot,ex,got,e1,e2,cc,mx) in enumerate([('PEARLS from 262 trades',262,12,42,'bar1','bar2','2FA89A',46),('RODS from 305 monsters',305,152,211,'bar3','bar4',OR,230)]):
        y=230+j*340; 
        if not on(t,e1): continue
        txt(c,n,120,y+20,60,'cb',INK,'l'); k=eout(pr(t,e1,.8,1.6)); q=eout(pr(t,e2,.9)); W=1150
        rr(c,120,y+50,max(6,W*ex/mx*k),76,12,fill('9FB2E8')); txt(c,f'expected: {ex}',140+W*ex/mx*k,y+108,58,'cb','5B6FB0','l',k)
        if q>0: rr(c,120,y+146,W*got/mx*q,90,12,fill(cc)); txt(c,str(int(got*q)),145+W*got/mx*q,y+226,110,'big',INK,'l')
def s_traces(c,t,st):
    u=t-st; bg(c,'cream'); head_(c,'PEARL RATE, TRADE BY TRADE'); X0,Y0,W,H=220,800,1450,600; fx=lambda i:X0+W*i/262; fy=lambda v:Y0-H*min(.22,v)/.22
    for v in(0,.05,.10,.15,.20): line(c,X0,fy(v),X0+W,fy(v),stroke('C9BEA2',3)); txt(c,f'{int(v*100)}%',X0-24,fy(v)+16,44,'cb','7A6F58','r')
    for i in(0,100,200): txt(c,str(i),fx(i),Y0+56,44,'cb','7A6F58')
    txt(c,'trades',X0+W,Y0+56,44,'cb','7A6F58','r'); n=int(min(262,262*max(0,(u-3)/9))); line(c,X0,fy(.0473),X0+W,fy(.0473),stroke('3F9B55',8)); 
    for j,tr in enumerate(PX['tr']):
        if n>2: c.drawPath(path([(fx(i+1),fy(tr[i])) for i in range(1,n)],False),stroke(['6FA0E8','8E7BD8','D88BB8','6BB8B0','B0A060'][j],7))
    if n>=262: label(c,'5 pretend fair players',1180,fy(.0473)+75,44,'5B6FB0','FFFFFF')
    if on(t,'tr3'): k=pop(pr(t,'tr3',.4,.8)); circ(c,fx(262),fy(.1603),30*max(.01,k),fill(CO)); circ(c,fx(262),fy(.1603),46+6*math.sin(t*6),stroke(CO,7,k)); label(c,'DREAM: 42 of 262, 16%',1240,fy(.1603)-10,64,CO,INK,min(1,k))
def s_twenty(c,t,st):
    u=t-st; bg(c,'lab'); txt(c,'20 TRADES. NEED 2 PEARLS.',960,120,76,'big',CR); r=np.random.default_rng(77)
    for j,(n,p,e,cc) in enumerate([('NORMAL RATE',20/423,'tw2',SK),('THE RATE HE GOT',42/262,'tw3',CO)]):
        y=190+j*350
        if not on(t,e): continue
        q=pr(t,e,2.6,.2); txt(c,n,120,y+50,56,'cb',cc,'l'); K=24 if j==0 else 85; order=np.random.default_rng(j+3).permutation(100); good=set(order[:K]); 
        for i in range(int(100*q)):
            x=140+(i%25)*46; yy=y+100+(i//25)*50; ok=i in good; circ(c,x,yy,19,fill(cc if ok else '3A4A80')); ok and line(c,x-8,yy,x-2,yy+8,stroke(INK,5)); ok and line(c,x-2,yy+8,x+9,yy-8,stroke(INK,5))
        if q>=1: txt(c,f'{K}',1530,y+200,190,'big',cc); txt(c,'runs in 100',1530,y+265,50,'cb',CR)
    if not on(t,'tw2'): [rr(c,300+(i%10)*136,330+(i//10)*200,96,54,10,fill(YE,min(1,max(0,(u-1.6-i*.08)/.2)))) for i in range(20)]
# ---- histogram
R=HI['R']; RM=max(R.values())
def hx(k): return 150+(k-118)*(1620/(216-118))
def s_hist(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'HEADS IN 305 FAIR FLIPS',960,110,64,'big',INK); Y=830; line(c,130,Y,1800,Y,stroke(INK,6)); 
    for k in range(120,216,10): txt(c,str(k),hx(k),Y+54,46,'cb','7A6F58')
    g=ease(pr(t,'hist2',5.5,.2)); r=random.Random(2)
    if g<.03:
        n=int(min(305,u*48)); h=sum(1 for i in range(n) if r.random()<.5)
        for i in range(n): x=250+(i%51)*28; y=230+(i//51)*46; circ(c,x,y,11,fill(YE if random.Random(i*7).random()<.5 else '9FB2E8')); circ(c,x,y,11,stroke(INK,2))
        n>=305 and label(c,'149 heads: one try',960,620,64,INK,YE)
    else:
        for k,v in R.items():
            H=620*v/RM*g
            if H>1: rr(c,hx(k)-7,Y-H,14,H,3,fill('6FA0E8' if k not in(140,160,175) or not on(t,'hist3') else CO))
        if g<1:
            for i in range(26): k=int(random.Random(i+int(u*3)*31).gauss(152.5,8.7)); q=(u*1.6+i*.13)%1; circ(c,hx(k),200+q*560,8,fill(CO))
    if on(t,'hist3') and not on(t,'hist4'): z=pr(t,'hist3',.3,5.4); label(c,'175',hx(175),Y-90,64,CO,INK,z)
    if on(t,'hist4'): z=pop(pr(t,'hist4',.35)); xx=hx(211); line(c,xx,Y,xx,Y-330,stroke(CO,10)); c.drawPath(path([(xx-26,Y-46),(xx+26,Y-46),(xx,Y-6)]),fill(CO)); slam(c,'211',min(1700,xx),Y-410,150,pr(t,'hist4',.35),CO)
def s_pick(c,t,st):
    u=t-st; bg(c,'night'); txt(c,'HOW MANY TRIES TO SEE 211?',960,190,84,'big',CR); L=itt('So how many tries')
    for i,s in enumerate(['A THOUSAND','A MILLION','A BILLION','EVEN MORE']): k=pop(min(1,max(0,(u-1.8-i*.6)/.3))); x=510+(i%2)*900; y=400+(i//2)*240; (k>0) and [rr(c,x-390*k,y-90*k,780*k,180*k,26,fill(CR)),txt(c,s,x,y+34,96*k,'big',INK)]
    if on(t,'pickwait'): k=(t-EV['pickwait'])/5; rr(c,460,850,1000,24,12,fill('0A1024')); rr(c,460,850,1000*(1-k),24,12,fill(LI))
def logbars(c,H,x0,x1,k0,k1,Y,HH,g,cc,step,mark,size=44,bw=.7,lab=True):
    f=lambda k:x0+(k-k0)*(x1-x0)/(k1-k0); w=(x1-x0)/(k1-k0)*bw; L=math.log10(max(H.values()))+.25
    if lab:
        for e,s in((0,'1'),(3,'1 thousand'),(6,'1 million'),(9,'1 billion')):
            y=Y-30-HH*e/L; line(c,x0-14,y,x1+14,y,stroke('C9BEA2',3)); txt(c,s,x0-28,y+13,36,'cb','7A6F58','r')
    line(c,x0-14,Y,x1+14,Y,stroke(INK,6))
    for k,v in H.items():
        if k0<=k<=k1 and f(k)<x0+(x1-x0)*g+1: h=30+HH*math.log10(v)/L; rr(c,f(k)-w/2,Y-h,w,h,3,fill(CO if k==mark else cc))
    for k in range(-(-k0//step)*step,k1+1,step): txt(c,str(k),f(k),Y+size+8,size,'cb','7A6F58')
    return f
def s_machine(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'305 FLIPS, 30 BILLION TIMES',960,95,60,'big',INK); g=ease((u-.4)/6.5); g=g if on(t,'mach2') and u>9.5 else min(.955,g); f=logbars(c,R,330,1800,90,214,820,560,g,'6FA0E8',10,211)
    n=3e10*min(1,max(0,(u-.4)/6.5)); plate(c,1130,150,670,120,INK,.95,18); txt(c,comma(n),1465,234,64,'big',LI)
    txt(c,'Each step up is ten times more tries',340,170,38,'cs','7A6F58','l')
    if on(t,'mach2'): z=pr(t,'mach2',.4,3.6); x=f(211); line(c,x,770,x-60,540,stroke(CO,8,z)); label(c,'211: ONCE',x-110,480,78,CO,INK,z)
    if on(t,'mach3'): label(c,'Expected wait: about 114 billion tries',1230,370,52,INK,YE,pr(t,'mach3',.4,3.0))
def s_machine2(c,t,st):
    u=t-st; bg(c,'cream'); P=HI['P']
    if not on(t,'mach5'):
        txt(c,'262 TRADES, 10 BILLION TIMES',960,95,60,'big',INK); g=ease((u-.3)/4.2); f=logbars(c,P,330,1800,0,44,820,560,g,'2FA89A',5,-1); z=pr(t,st,.4,6.2); label(c,'OUR BEST: 40',f(40)-60,600,60,'2FA89A',INK,z); z=pr(t,st,.4,7.4); x=f(42); line(c,x,815,x,480,stroke(CO,10,z)); label(c,'HIM: 42',x-30,430,76,CO,INK,z)
    else:
        txt(c,'TWO PILES, SAME SIX STREAMS',960,95,60,'big',INK)
        for j,(H,k0,k1,m,cc,s) in enumerate([(R,90,214,211,'6FA0E8','RODS'),(P,0,44,42,'2FA89A','PEARLS')]): x0=130+j*930; f=logbars(c,H,x0,x0+780,k0,k1,790,470,1,cc,20 if j==0 else 10,-1,40,.7,False); txt(c,s,x0+20,250,76,'big',cc,'l'); x=f(m); line(c,x,785,x,430,stroke(CO,10)); circ(c,x,410,24+5*math.sin(t*6),fill(CO)); txt(c,str(m),x-40,395,84,'big',CO,'r')
# ---- four tricks
def num(c,n,s): plate(c,70,50,tw(s,64,'cb')+190,110,INK,.95,20,LI); circ(c,135,105,40,fill(LI)); txt(c,str(n),135,128,64,'big',INK); txt(c,s,200,128,64,'cb',CR,'l')
def s_darts(c,t,st):
    u=t-st; bg(c,'lab'); rr(c,520,190,1220,700,24,fill('D9CBA6')); r=random.Random(12); pts=[(1290+r.gauss(0,60),500+r.gauss(0,52)) for _ in range(6)]+[(r.uniform(590,1680),r.uniform(260,820)) for _ in range(9)]; r.shuffle(pts)
    if on(t,'dart2'):
        k=pop(pr(t,'dart2',.6,.5)); [circ(c,1290,500,max(1,R_*k),fill(cc)) for R_,cc in((230,'FFFFFF'),(180,CO),(130,'FFFFFF'),(80,CO),(34,INK))]
    for i,(x,y) in enumerate(pts):
        k=min(1,max(0,(u-2.2-i*.13)/.16)); 
        if k>0: xx=300+(x-300)*k; yy=620+(y-620)*k; line(c,xx-54,yy+14,xx,yy,stroke(INK,8)); c.drawPath(path([(xx-54,yy+14),(xx-82,yy+4),(xx-74,yy+34)]),fill(SK)); circ(c,xx,yy,6,fill('FFFFFF'))
    who(c,'gus',290,850,.95,t,(1,-.2),'smile'); num(c,1,'PAINT THE TARGET AFTERWARDS')
def s_coupon(c,t,st,n):
    u=t-st; bg(c,'cream'); F_=[None,('66 ways to pick the streams','ODDS CUT BY 66'),('1,000 streamers it could have been','ODDS CUT BY 1,000'),('Quitting on a win','ODDS CUT TOO'),('10 kinds of luck, in pairs','ODDS CUT BY 90')][n]
    if n==1 and u<8.5:
        txt(c,'11 STREAMS. WHICH RUN DO YOU PICK?',960,150,66,'big',INK); sp=[(a,b) for a in range(11) for b in range(a,11)]; i=int(min(65,max(0,(u-2.2)*12))); a,b=(5,10) if u<2.2 else sp[i]
        for j in range(11): ins=a<=j<=b; rr(c,130+j*152,330,136,170,16,fill(CO if ins else 'C9BEA2')); txt(c,str(j+1),198+j*152,445,76,'big',INK)
        rr(c,118+a*152,310,(b-a+1)*152+8,210,22,stroke(INK,10)); u>2.2 and txt(c,f'{i+1} ways',960,720,150,'big',INK); return
    k=pop(min(1,(u-(8.5 if n==1 else 0))/.35)); 
    with at(c,960,480,max(.01,k),-3):
        rr(c,-620+10,-260+14,1240,520,30,fill('000000',.25)); rr(c,-620,-260,1240,520,30,fill(LI)); [circ(c,q*620,0,56,fill('F3E9CF')) for q in(-1,1)]; [line(c,-360,-250+i*42,-360,-228+i*42,stroke(INK,6)) for i in range(12)]; txt(c,str(n),-470,70,220,'big',INK); txt(c,'DISCOUNT',130,-130,76,'cb','4F7A12'); txt(c,F_[1],130,0,fit(F_[1],98,'big',760),'big',INK); txt(c,F_[0],130,120,fit(F_[0],58,'cb',780),'cb',INK)
def s_crowdflip(c,t,st):
    u=t-st; bg(c,'lab'); 
    if not on(t,'cf2'):
        [coin(c,265+i*155,440,64,'H',0 if u>1.6+i*.2 else t*12) for i in range(10) if u>.9+i*.12]; label(c,'1 in 1,024',960,680,96,INK,YE,pr(t,st,.4,4.6))
    else:
        v=t-EV['cf2']; r=random.Random(1)
        for i in range(1000):
            x=170+(i%50)*32.2; y=210+(i//50)*33; w=i==637; 
            if v*420>i: circ(c,x,y,12,fill(YE if w and v>2.6 else SK,1 if not v>3.4 or w else .22))
        if v>2.6: x=170+(637%50)*32.2; y=210+(637//50)*33; circ(c,x,y,34+6*math.sin(t*6),stroke(YE,8)); label(c,'10 HEADS!',x,y-80,64,YE,INK)
    num(c,2,'FORGET EVERYBODY ELSE')
def s_stop(c,t,st):
    u=t-st; bg(c,'lab'); r=random.Random(3); y0=300; seq=[]; 
    pat=['..p...p','.........p......p','...p.p']; n=int(max(0,(u-.5)*(3.2 if at_st(st,'st1') else 5))); k=0
    for j,s in enumerate(pat):
        y=y0+j*190; txt(c,f'SESSION {j+1}',120,y+20,50,'cb',CR,'l')
        for i,ch in enumerate(s):
            k+=1
            if k>n: break
            x=440+i*72
            if ch=='p': pearl(c,x,y,32)
            else: junk(c,x,y,30,i+j)
        if k<=n: label(c,'STOP',440+len(s)*72+40,y,50,CO,INK)
    at_st(st,'st1') and num(c,3,"QUIT WHILE YOU'RE WINNING"); at_st(st,'st9') and num(c,3,'THE QUITTING PROBLEM, AGAIN')
def s_stopsim(c,t,st):
    u=t-st; bg(c,'cream'); head_(c,'100,000 PLAYERS WHO QUIT ON A WIN'); s9=at_st(st,'ss9'); k=1 if s9 else 0; a=eout(pr(t,st,.8,1.0)) if s9 else eout(pr(t,'ss2',.8,.6)); b=eout(pr(t,st,.8,3.6)) if s9 else eout(pr(t,'ss2',.8,4.0))
    if not s9 and not on(t,'ss2'):
        r=random.Random(5); 
        for i in range(260): x=140+(i%40)*42; y=260+(i//40)*82; circ(c,x,y,16,fill(SK)); z=int(u*2.2+r.random()*9)%9; z>7 and pearl(c,x,y-22,11)
        return
    for j,(n,v,cc,g) in enumerate([('Real chance',4.73,'9FB2E8',a),('Quit on a win',4.76,CO,b)]): y=260+j*250; txt(c,n,120,y,62,'cb',INK,'l'); rr(c,120,y+30,max(6,1200*v/4.76*g),110,14,fill(cc)); txt(c,f'{v:.1f}%',1350,y+120,120,'big',INK,'l',g)
    if on(t,'ss3') and not s9: label(c,'The boost only comes from your very last win',960,810,58,INK,LI,pr(t,'ss3',.4,3.4))
def s_weird(c,t,st):
    u=t-st; bg(c,'lab'); N_=['Pearls','Rods','Flint','Eyes','Food','Iron','String','Spawns','Maps','Chests']
    for i in range(10): k=pop(min(1,max(0,(u-.8-i*.16)/.25))); x=290+(i%5)*335; y=370+(i//5)*270; (k>0) and [rr(c,x-145*k,y-105*k,290*k,210*k,22,fill(CR if i>1 else LI)),(pearl(c,x,y-24,42) if i==0 else rod(c,x,y-24,40) if i==1 else junk(c,x,y-24,46,i)),txt(c,'LUCKY '+str(i+1),x,y+80,42,'cb',INK)]
    num(c,4,'ONLY REPORT THE WEIRD BIT')
def s_which(c,t,st):
    u=t-st; bg(c,'night'); txt(c,'WHICH DISCOUNT WAS BIGGEST?',960,130,76,'big',CR); O_=[('THE STREAMS','x 66',.61),('OTHER PEOPLE','x 1,000',1),('QUITTING','about x 2',.1),('KINDS OF LUCK','x 90',.65)]; rv=on(t,'wh2')
    for i,(n,f,w) in enumerate(O_):
        y=200+i*170; k=pop(min(1,max(0,(u-.6-i*.3)/.3))); q=eout(pr(t,'wh2',.8,.2+i*.1)) if rv else 0; hot=rv and i==1
        if k>0: rr(c,200,y,1520,146,22,fill('33478F')); q>0 and rr(c,200,y,max(40,1520*w*q),146,22,fill(LI if hot else '5B78D0')); txt(c,n,240,y+98,76,'cb',INK if hot else CR,'l'); q>.9 and txt(c,f,1690,y+100,80,'big',INK if hot else CR,'r')
    if on(t,'whichwait') and not rv: k=(t-EV['whichwait'])/4; rr(c,460,895,1000,20,10,fill('0A1024')); rr(c,460,895,1000*(1-k),20,10,fill(LI))
def s_left(c,t,st):
    bg(c,'cream'); a=pr(t,st,.4,2.5); txt(c,'BEFORE THE DISCOUNTS',960,180,58,'cb','7A6F58'); txt(c,'1 in 20,000,000,000,000,000,000,000',960,300,fit('1 in 20,000,000,000,000,000,000,000',90,'big',1700),'big',INK,a=a)
    on(t,'left2') and [line(c,140,275,140+1640*eout(pr(t,'left2',.6)),275,stroke(CO,16)),txt(c,'AFTER EVERY DISCOUNT',960,480,58,'cb','7A6F58'),slam(c,'1 in 7,500,000,000,000',960,600,130,pr(t,'left2',.35,2.2),CO)]
def s_years(c,t,st):
    u=t-st; bg(c,'night'); k=ease((u-1)/5); txt(c,'ONE GO EVERY SECOND',960,170,70,'big',CR); txt(c,comma(240000*k),960,500,260,'big',LI); txt(c,'YEARS',960,640,110,'big',CR); rr(c,260,740,1400,28,14,fill('0A1024')); rr(c,260,740,max(8,1400*k),28,14,fill(LI)); X=260+1400*k; dot(c,X,712,1.4,t,walk=t*4)
def s_notsay(c,t,st):
    u=t-st; bg(c,'cream'); 
    for i,(s,sub,cc,x) in enumerate([('THE CHANCE HE\'S INNOCENT','1 in 7.5 trillion',CO,510),('HOW OFTEN NORMAL DICE DO THIS','1 in 7.5 trillion','3F9B55',1410)]):
        k=pop(min(1,max(0,(u-.3)/.35))) if i==0 else pop(pr(t,'ns2',.35,1.4))
        if k>0:
            with at(c,x,450,k): rr(c,-410,-250,820,500,30,fill('FFFFFF')); rr(c,-404,-244,808,488,26,stroke(cc,10)); txt(c,sub,0,-60,82,'big',INK); txt(c,s,0,60,fit(s,58,'cb',740),'cb',INK); 
            if i==0 and u>2.6: line(c,x-330,250,x+330,650,stroke(CO,26)); line(c,x+330,250,x-330,650,stroke(CO,26))
            if i==1: circ(c,x,620,56,fill(cc)); line(c,x-26,620,x-6,642,stroke('FFFFFF',14)); line(c,x-6,642,x+30,598,stroke('FFFFFF',14))
def s_lotto(c,t,st):
    u=t-st; bg(c,'lab')
    if not on(t,'lt2'):
        circ(c,960,430,300,fill('CDEFFF',.25)); circ(c,960,430,300,stroke(CR,16)); r=random.Random(3)
        for i in range(34): a=t*(1.2+r.random())+i; d=r.uniform(40,235); x=960+math.cos(a)*d; y=460+math.sin(a*1.3)*d*.85; circ(c,x,y,36,fill([CO,SK,YE,LI][i%4])); txt(c,str(i+1),x,y+14,38,'big',INK)
        label(c,'SOMEBODY WINS',960,840,72,YE,INK,pr(t,st,.4,3.2))
    else:
        for i,(s,x) in enumerate([('STORY 1','a',),('STORY 2','b')] and [('STORY 1',560),('STORY 2',1360)]): rr(c,x-300,240,600,440,30,fill(CR)); txt(c,s,x,360,100,'big',INK); txt(c,'?',x,600,230,'big',[SK,CO][i])
        label(c,'WHICH ONE FITS BETTER?',960,820,76,INK,LI)
def s_two(c,t,st):
    u=t-st; bg(c,'cream'); k=on(t,'two2') and ease(pr(t,'two2',1.5,1.4)) or 0; ang=-14*k+math.sin(t*1.3)*1.2*(1-k); cx,cy=960,330
    c.drawPath(path([(cx-26,860),(cx+26,860),(cx+12,cy),(cx-12,cy)]),fill('5B6FB0')); rr(c,cx-190,850,380,40,16,fill('5B6FB0'))
    a=math.radians(-ang); 
    for q,(h,s1,s2,cc) in((-1,('STORY 1','Normal game,','1 in trillions luck',SK)),(1,('STORY 2','Something changed','the drop rates',CO))):
        x=cx+q*560*math.cos(a); y=cy+q*560*math.sin(a); line(c,cx,cy,x,y,stroke('5B6FB0',24)); line(c,x,y,x-180,y+130,stroke('5B6FB0',6)); line(c,x,y,x+180,y+130,stroke('5B6FB0',6)); rr(c,x-290,y+130,580,250,24,fill(cc)); txt(c,h,x,y+212,68,'big',INK); txt(c,s1,x,y+285,54,'cb',INK); txt(c,s2,x,y+345,54,'cb',INK)
    circ(c,cx,cy,34,fill(INK))
def s_score(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'HOW WELL DOES "LOADED" FIT?',960,110,64,'big',INK); X0,Y0,W,H=330,820,1400,600; S_=PX['score']; L=math.log(6000); fx=lambda i:X0+W*i/110; fy=lambda v:Y0-120-(H-120)*v/L
    for v,s in((1,'even'),(10,'10 times'),(100,'100 times'),(1000,'1,000 times')): y=fy(math.log(v)); line(c,X0,y,X0+W,y,stroke('3F9B55' if v==1000 else 'C9BEA2',8 if v==1000 else 4)); txt(c,s,X0-24,y+16,44,'cb','3F9B55' if v==1000 else '7A6F58','r')
    for i in(1,20,40,60,80,100): txt(c,str(i),fx(i),Y0+44,44,'cb','7A6F58')
    n=1+9*pr(t,'sc2',2.2)+70*ease(pr(t,'sc3',2.2,.2))+1*pr(t,'sc3',.5,2.4) if on(t,'sc2') else 1; n=min(109,n); 
    pts=[(fx(0),fy(0))]+[(fx(i+1),fy(max(-1,min(L,S_[i])))) for i in range(int(n))]; c.drawPath(path(pts,False),stroke(CO,11)); circ(c,*pts[-1],20,fill(CO)); txt(c,'flips',X0+W+30,Y0+44,44,'cb','7A6F58','r'); on(t,'sc3') and t>EV['sc3']+2.6 and label(c,'about 80 flips',fx(62),fy(math.log(1000))-60,64,'3F9B55','FFFFFF')
def s_report(c,t,st):
    u=t-st; bg(c,'lab'); 
    with at(c,960,470,1,-2): rr(c,-560+12,-380+14,1120,780,18,fill('000000',.35)); rr(c,-560,-380,1120,780,18,fill('FFFFFF')); txt(c,'Dream Investigation Results',0,-270,72,'b',INK); txt(c,'Minecraft Speedrunning Team, December 11, 2020',0,-205,42,'m','5B6FB0'); line(c,-480,-165,480,-165,stroke('C9D2E8',5)); q=['"The only sensible conclusion','that can be drawn after this','analysis is that Dream\'s game','was modified..."']; [txt(c,s,0,-70+i*78,64,'cb',INK,a=pr(t,st,.3,.8+i*.5)) for i,s in enumerate(q)]
    if u>5.6:
        with at(c,1280,730,pop(min(1,(u-5.6)/.3)),-10): rr(c,-330,-80,660,150,18,fill('FFFFFF')); rr(c,-330,-80,660,150,18,stroke(CO,12)); txt(c,'RUN REMOVED',0,24,70,'big',CO)
def s_folder(c,t,st):
    u=t-st; bg(c,'cream')
    if on(t,'fo2'): k=1; rr(c,360,170,1200,680,30,fill(INK)); rr(c,390,200,1140,560,14,fill('26407A')); dot(c,700+((t*120)%500),620,3,t,walk=t*3); pearl(c,1330,300,46); rod(c,1440,300,44); circ(c,450,260,18,fill(CO)); txt(c,'RECORDED LIVE',490,280,60,'cb','FFFFFF','l'); return
    for i in range(10): k=pop(min(1,max(0,(u-2.0-i*.2)/.2))); x=180+i*173; (k>0) and [rr(c,x-74*k,200,148*k,150,14,fill('FFFFFF')),rr(c,x-74*k,200,148*k,44,14,fill(CO)),txt(c,str(i+1),x,325,74*k,'big',INK)]
    txt(c,'10 DAYS',960,150,72,'big',INK); c.drawPath(path([(600,480),(850,480),(900,530),(1320,530),(1320,860),(600,860)]),fill('E5A52C')); rr(c,600,570,720,290,18,fill(YE)); txt(c,'MODS',960,755,110,'big',INK); a=pr(t,st,.4,7); a>0 and txt(c,'?',1430,790,240,'big',CO,a=a)
def s_reply(c,t,st):
    u=t-st; bg(c,'lab')
    if not on(t,'rp2'):
        for i,(h,s,x) in enumerate([('VIDEO','23 minutes',560),('SECOND OPINION','19 pages, author not named',1360)]):
            k=pop(min(1,max(0,(u-(.9 if i==0 else 3.4))/.35))); (k>0) and [rr(c,x-360*k,230*1,720*k,480,28,fill(CR)),txt(c,h,x,610,60*k,'big',INK),txt(c,s,x,670,48*k,'cb','5B6FB0')]
            if k>=1: 
                if i==0: rr(c,x-200,280,400,240,20,fill(CO)); c.drawPath(path([(x-40,340),(x-40,460),(x+70,400)]),fill('FFFFFF'))
                else: rr(c,x-110,270,220,270,10,fill('FFFFFF')); [line(c,x-80,310+j*36,x+80-(j%3)*30,310+j*36,stroke('9FB2E8',10)) for j in range(6)]; circ(c,x+110,300,44,fill(INK)); circ(c,x+110,300,30,fill(YE)); oval(c,x+110,300,62,14,stroke(CR,7))
    else:
        txt(c,'THE ODDS',960,160,80,'big',CR); 
        for i,(n,v,cc,o) in enumerate([('First report','1 in 7,500,000,000,000',CO,.2),('His side, at the most','1 in 100,000,000',SK,5.2),('His side, at the least','1 in 10,000,000',LI,3.4)]): a=pr(t,'rp2',.3,o); y=270+i*200; a>0 and [rr(c,170,y,1580,160,22,fill(INK,.9*a)),txt(c,n,220,y+102,60,'cb',CR,'l',a),txt(c,v,1700,y+108,80,'big',cc,'r',a)]
def s_tenm(c,t,st):
    u=t-st; bg(c,'night'); r=random.Random(5); n=int(min(2600,u*700))
    for i in range(n): x=100+(i%74)*23.6; y=170+(i//74)*20; circ(c,x,y,7,fill(SK,.6))
    X,Y=100+37*23.6,170+17*20; u>4.2 and [circ(c,X,Y,20,fill(YE)),circ(c,X,Y,46+8*math.sin(t*6),stroke(YE,9)),label(c,'1',X,Y-90,80,YE,INK)]; txt(c,'10,000,000 PEOPLE',960,120,76,'big',CR); on(t,'tm2') and label(c,'NOBODY SAID "ORDINARY"',960,820,80,INK,LI,pr(t,'tm2',.4,3.2))
def s_eleven(c,t,st):
    u=t-st; bg(c,'cream'); e2=at_st(st,'el2'); txt(c,'DREAM\'S 11 STREAMS',960,150,72,'big',INK)
    for j in range(11): k=pop(min(1,max(0,(u-.1*j)/.2))); x=198+j*152+(0 if j<5 else 0); l=j>=5; (k>0) and [rr(c,x-68*k,300,136*k,190,16,fill(CO if l else '9FB2E8')),txt(c,str(j+1),x,425,80*k,'big',INK)]
    z=pr(t,st,.4,2.4); line(c,130,530,866,530,stroke('5B6FB0',10,z)); line(c,890,530,1790,530,stroke(CO,10,z)); txt(c,'earlier',498,600,62,'cb','5B6FB0',a=z); txt(c,'the six they counted',1340,600,62,'cb',CO,a=z)
    if e2: z=pr(t,st,.4,3.2); line(c,878,260,878,700,stroke(INK,10,z)); label(c,'A BREAK',878,760,70,INK,LI,z)
def die(c,x,y,s,n,cc,rot=0):
    with at(c,x,y,s,rot):
        rr(c,-56,-50,120,120,24,fill('000000',.25)); rr(c,-60,-60,120,120,24,fill(cc)); D={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(1,1),(-1,1),(1,-1),(-1,0),(1,0)]}[n]; [circ(c,a*30,b*30,11,fill(INK)) for a,b in D]
def s_dice(c,t,st):
    u=t-st; bg(c,'lab'); r=random.Random(4); txt(c,'GUS HAS TWO DICE',960,130,76,'big',CR)
    for j in range(11): k=pop(min(1,max(0,(u-4.5-j*.45)/.25))); x=198+j*152; l=j>=5; v=r.randint(1,6); v=6 if l and j!=8 else v; (k>0) and [die(c,x,350,k*1.05,v,CO if l else 'FFFFFF',(j*37)%16-8),txt(c,f'DAY {j+1}',x,470,40,'cb',CR)]
    if u<4.5: die(c,700,420,2.0,4,'FFFFFF',-8); die(c,1220,420,2.0,6,CO,8); label(c,'NORMAL',700,640,64,'FFFFFF',INK,pr(t,st,.3,2)); label(c,'LOADED',1220,640,64,CO,INK,pr(t,st,.3,2.7))
    if on(t,'dc2') and not on(t,'dc3'): label(c,'AVERAGE ALL 11 DAYS?',960,640,80,INK,LI); on(t,'dcwait') and [rr(c,560,740,800,20,10,fill('0A1024')),rr(c,560,740,800*(1-(t-EV['dcwait'])/5),20,10,fill(LI))]
    if on(t,'dc3'): z=pr(t,'dc3',.4,.6); line(c,882,250,882,560,stroke(LI,12,z)); label(c,'LOOK HERE',498,640,64,'FFFFFF',INK,z); label(c,'THEN HERE',1340,640,64,CO,INK,z)
def s_stuck(c,t,st):
    u=t-st; bg(c,'night'); plate(c,420,160,1080,330,CR,1,30); txt(c,'December 31, 2020',480,240,46,'cs','5B6FB0','l'); txt(c,'He respects the decision.',480,335,72,'cb',INK,'l',pr(t,st,.3,2.6)); txt(c,"He doesn't agree with it.",480,430,72,'cb',INK,'l',pr(t,st,.3,4.6)); txt(c,'(paraphrased)',1460,240,40,'cs','5B6FB0','r')
    for i in range(24): q=i<12; x=200+(i%12)*60 if q else 1060+(i%12)*60; head(c,x,720+(i*37%5)*18+math.sin(t*3+i)*6,28,SK if q else CO,t,i)
    label(c,'BELIEVED HIM',530,880,50,SK,INK,pr(t,st,.4,7)); label(c,"DIDN'T",1390,880,50,CO,INK,pr(t,st,.4,7.3))
def s_may(c,t,st):
    u=t-st; bg(c,'cream'); 
    with at(c,960,440,pop(min(1,u/.35))): rr(c,-330+12,-300+14,660,640,34,fill('000000',.25)); rr(c,-330,-300,660,640,34,fill('FFFFFF')); rr(c,-330,-300,660,150,34,fill(CO)); c.drawRect(skia.Rect.MakeLTRB(-330,-200,330,-150),fill(CO)); txt(c,'MAY 2021',0,-195,92,'big','FFFFFF'); txt(c,'30',0,210,360,'big',INK)
    on(t,'may2') and [plate(c,330,770,1260,150,INK,min(1,pr(t,'may2',.35,1.4)),24,CO),slam(c,'THE GAME WAS CHANGED',960,845,80,pr(t,'may2',.35,1.4),CR)]
def s_mod(c,t,st):
    u=t-st; bg(c,'lab'); s2=on(t,'mod2')
    def box(x,h,s,k,cc): k>0 and [rr(c,x-300,250,600,470,28,fill(CR,k)),txt(c,h,x,340,fit(h,64,'big',540),'big',INK,a=k),txt(c,s,x,400,46,'cb','5B6FB0',a=k)]
    box(480,'CHALLENGE VIDEOS','higher drop rates, on purpose',pr(t,st,.3,2.0),CO); box(1440,'RECORDING TOOL','also running in speedruns',pr(t,'mod2',.3,.6),SK)
    pearl(c,420,560,60); rod(c,560,560,60); [c.drawPath(path([(x-26,665),(x+26,665),(x,625)]),fill('3F9B55')) for x in(420,560)]
    if s2: k=ease(pr(t,'mod2',1.2,1.8)); k>0 and [line(c,800,480,800+320*k,480,stroke(YE,18)),pearl(c,560+k*800,560-math.sin(k*math.pi)*200,50),rod(c,680+k*840,560-math.sin(k*math.pi)*200,50)]; label(c,'BY HIS ACCOUNT',960,830,60,INK,YE)
def s_backward(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'THE RATES THAT FIT BEST',960,130,72,'big',INK); 
    for j,(n,a,b,cc,f) in enumerate([('PEARLS','1 in 21','1 in 6','2FA89A',pearl),('RODS','5 in 10','7 in 10',OR,rod)]): y=220+j*340; k=pr(t,st,.4,2.0+j*3); f(c,240,y+140,80); txt(c,n,360,y+165,80,'big',INK,'l'); txt(c,'normal',1010,y+50,46,'cb','7A6F58'); txt(c,a,1010,y+165,92,'big','7A6F58'); txt(c,'best fit',1550,y+50,46,'cb',CO,a=k); txt(c,b,1550,y+165,100,'big',CO,a=k); k>0 and arrowhead(c,1275,y+140,3,34,INK,k)
def s_knew(c,t,st):
    u=t-st; bg(c,'night'); die(c,560,400,2.4,6,CO,math.sin(t)*6); txt(c,'LOADED?',560,680,90,'big',CR); circ(c,560,790,50,fill('3F9B55')); line(c,536,790,554,810,stroke('FFFFFF',13)); line(c,554,810,588,768,stroke('FFFFFF',13))
    k=pr(t,st,.4,2.4); circ(c,1360,400,190,fill('33478F',k)); txt(c,'?',1360,490,270,'big',YE,a=k); txt(c,'WHO KNEW?',1360,680,90,'big',CR,a=k); k>0 and label(c,"CAN'T SAY",1360,800,64,CO,INK,k)
def s_log(c,t,st):
    u=t-st; bg(c,'lab'); rr(c,170,190,740,620,22,fill('0A1024')); rr(c,170,190,740,70,22,fill('33478F')); txt(c,'THE LOG (recreated)',200,242,46,'cb',CR,'l'); [txt(c,s,210,350+i*90,54,'m',LI,'l',pr(t,st,.2,.5+i*.5)) for i,s in enumerate(['loading the game','loading 1 basic tool','anything else?  no'])]; u>5 and label(c,'WRONG',540,720,80,CO,INK)
    rr(c,1010,190,740,620,22,fill(CR)); txt(c,'WHAT CAME OUT',1380,270,60,'big',INK); n=int(max(0,(t-EV['lg2'])*9)) if on(t,'lg2') else 0; r=random.Random(3)
    for i in range(min(40,n)): x=1080+(i%8)*86; y=350+(i//8)*92; (pearl(c,x,y,30) if i%6==2 else rod(c,x,y,30) if i%3==0 else junk(c,x,y,30,i))
def s_sorry(c,t,st):
    u=t-st; bg(c,'nightb')
    if not on(t,'so2'): plate(c,300,190,1320,560,CR,1,30); txt(c,'From his statement, May 2021',370,280,48,'cs','5B6FB0','l'); [txt(c,s,370,400+i*96,72,'cb',INK,'l',pr(t,st,.3,4.8+i*.5)) for i,s in enumerate(['"I\'m sorry to anyone that','I let down or disappointed."'])]; txt(c,'Quoted by PC Gamer, June 1, 2021',370,690,42,'cs','5B6FB0','l')
    else:
        txt(c,'OLDER RUNS: REMOVED TOO',960,200,72,'big',CR); [head(c,x,480,120,cc,t,1) for x,cc in((720,SK),(1200,CO))]; rr(c,820,560,280,60,30,fill(YE,pr(t,'so2',.4,4))); label(c,'"cool again"',960,740,96,LI,INK,pr(t,'so2',.4,6.0))
def s_edge(c,t,st):
    u=t-st; bg(c,'cream'); k=ease(u/1.2); 
    with at(c,960,450,1,-8+math.sin(t)*2):
        rr(c,-560,-96,1120,220,40,fill('8A5A12')); c.drawPath(path([(-560,-60),(-560,60),(-540,100),(540,60),(560,40),(560,-30),(540,-50),(-540,-100)]),fill(YE,1,lin((0,-100),(0,100),[col('FFF3B0'),col('FFD84A'),col('C98A1E')]))); [line(c,-530+i*36,-84+i*.9,-530+i*36,84-i*.9,stroke('C98A1E',5)) for i in range(30)]
        if on(t,'ed2'): z=pr(t,'ed2',.4,1.6); circ(c,-420,0,56,fill('55617F',z)); circ(c,-420,0,56,stroke(INK,8,z)); circ(c,-420,0,92+8*math.sin(t*6),stroke(CO,10,z))
    on(t,'ed2') and label(c,'A LITTLE WEIGHT',500,740,76,CO,INK,pr(t,'ed2',.4,2.0))
def list3(c,t,st,h,L,T0):
    bg(c,'cream'); txt(c,h,960,150,78,'big',INK)
    for i,(s,o) in enumerate(zip(L,T0)): k=pop(min(1,max(0,(t-st-o)/.35))); y=230+i*(660/len(L)); hh=660/len(L)-30; (k>0) and [rr(c,960-720*k,y,1440*k,hh,26,fill([LI,SK,YE][i])),circ(c,350,y+hh/2,58*k,fill(INK)),txt(c,str(i+1),350,y+hh/2+27,76*k,'big',CR),txt(c,s,450,y+hh/2+26,fit(s,74,'cb',1180),'cb',INK,'l',min(1,k))]
def s_proper(c,t,st): list3(c,t,st,'HOW TO TEST A COIN',['Pick the number of flips first','Count every single one','Let somebody else hold the coin'],[.2,2.9,5.6])
def s_checks(c,t,st): list3(c,t,st,'TOO LUCKY?',['Check your tools','Keep a copy of what you were using'],[3.4,4.6])
def s_answer(c,t,st):
    u=t-st; bg(c,'night'); txt(c,'TRIES TO SEE 211 HEADS OR MORE',960,170,72,'big',CR); k=ease((u-2.4)/2.6); txt(c,comma(114e9*k),960,470,fit('114,000,000,000',210,'big',1700),'big',LI); txt(c,'on average',960,580,64,'cb',CR); L=[('A THOUSAND',CO),('A MILLION',CO),('A BILLION',CO),('EVEN MORE',LI)]; [(rr(c,170+i*400,690,380,130,20,fill(cc if u>5.4 else '33478F')),txt(c,s,360+i*400,778,60,'cb',INK if u>5.4 else CR)) for i,(s,cc) in enumerate(L)]
def s_end(c,t,st):
    u=t-st; bg(c,'night'); slam(c,'WOULD YOU HAVE TAKEN IT DOWN?',960,150,84,(u-.1)/.35,LI); who(c,'vee',270,850,1.0,t,(1,0)); who(c,'gus',1660,850,1.0,t,(-1,0),'sad' if u<2.5 else 'smile'); coin(c,960,300,60,'T',t*3 if u<1.6 else 0); plate(c,520,400,880,510,INK,.95,24,SK)
    for i,l in enumerate(['Sources: Minecraft Speedrunning Team, Dec. 11, 2020','PC Gamer, Jan. 7 and June 1, 2021','Know Your Meme, GINX TV, and others below','','The simulations are our own.','No game or stream footage is used.','Fan-made. Not affiliated with Dream,','Mojang or Microsoft.','Vee and Gus have synthetic voices.']): txt(c,l,960,458+i*52,38,'cs',CR if i<3 else 'C3D0F5')
F={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
def frame(c,t,fi):
    i=max(0,bisect.bisect_right(SHT,t+1e-6)-1); st,s=SH[i]; F[s[0]](c,t,st,*s[1:]); caption(c,t)
    if t>TOT-.8: c.drawPaint(fill('000000',(t-TOT+.8)/.8))
