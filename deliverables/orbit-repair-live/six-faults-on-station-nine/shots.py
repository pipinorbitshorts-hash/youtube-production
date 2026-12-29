import eng
from eng import *
import pickle, bisect
IT,SH,EV,SE,TOT,MO,WD,CP=pickle.load(open('tl.pkl','rb'))
INK,NV,TE,CO,AM,CR,IC,GR_='0C1226','1D2B50','2FA89A','FF6B4A','FFB93B','FFF4DC','A9E4FF','8FD36A'
SHT=[s[0] for s in SH]
def itt(s): return next(i for i in IT if i['cap'].startswith(s))
def E(n): return EV[n]
def pr(t,n,d=.5,o=0): return max(0,min(1,(t-(EV[n] if isinstance(n,str) else n)-o)/d))
def on(t,a,b=None): return t>=EV[a]-.01 and (b is None or t<EV[b])
def spk(t):
    for i in IT:
        if i['t0']-.02<=t<i['t1']: return i
def st8(t,w):
    sp=spk(t); f=min(len(MO)-1,int(t*30+.5)); tk=sp is not None and sp['who']==w; cu=None
    for i in IT:
        if i['t0']<=t:
            if i['who']==w: cu=i
        else: break
    m=cu['mood'] if cu and t<cu['t1']+2.5 else 'talk'
    g=(.5+.5*math.sin(sp['t0']*3+(t-sp['t0'])*1.1))*min(1,(t-sp['t0'])/.35)*max(0,min(1,(sp['t1']-t)/.3)) if tk else 0
    return (MO[f] if tk else 0),WD[f],m,tk,g
def who(c,w,x,y,s,t,look=(0,0),mood=None,rot=0,gest=1,bob=8):
    mo,wd,m,tk,g=st8(t,w); q=list(CH).index(w)
    with at(c,x+math.sin(t*.55+q*2)*bob,y+math.sin(t*.8+q)*bob*1.3,1,rot+math.sin(t*.5+q)*1.6): char(c,w,0,0,s,t,mo,wd,mood or m,look,tk,g*gest)
def slam(c,s,x,y,size,k,color='FFFFFF',f='big',al='c'):
    if k<=0: return
    with at(c,x,y,max(.01,pop(k))): txt(c,s,5,size*.36+6,size,f,INK,al,.6); txt(c,s,0,size*.36,size,f,color,al)
def plate(c,x,y,w,h,colr=INK,a=.94,r=14,edge=None):
    rr(c,x+7,y+9,w,h,r,fill('050810',.35*a)); rr(c,x,y,w,h,r,fill(colr,a))
    if edge: rr(c,x+3,y+3,w-6,h-6,r-3,stroke(edge,5,a))
def label(c,s,x,y,size=44,color=INK,tc='FFFFFF',a=1):
    w=tw(s,size,'cb')+40; rr(c,x-w/2,y-size*.8,w,size*1.32,12,fill(color,a)); txt(c,s,x,y+size*.24,size,'cb',tc,a=a)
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
# ---------- backgrounds ----------
def interior(base,panel,acc,warm=None,win=1):
    s=surf(); c=s.getCanvas(); c.drawPaint(fill(base,1,lin((0,0),(0,1080),[col(dk(base,.25)),col(base),col(dk(base,.35))])))
    for i in range(5):
        x=-70+i*420
        rr(c,x,150,392,560,46,fill(panel,1,lin((0,150),(0,710),[col(lt(panel,.12)),col(panel),col(dk(panel,.22))]))); rr(c,x+12,162,368,536,38,stroke(lt(panel,.25),3,.5))
        for q in((30,180),(362,180),(30,680),(362,680)): circ(c,x+q[0],q[1],7,fill(dk(panel,.4)))
    for i in (1,3):
        x=-70+i*420; rr(c,x+70,230,252,150,18,fill(dk(panel,.28))); 
        for k in range(3): rr(c,x+92,252+k*40,150-(k*31)%60,14,7,fill(acc if k==1 else lt(panel,.4),.8))
        circ(c,x+284,305,20,fill(acc,.9))
    x=-70+2*420+196 if win else -900; circ(c,x,350,118,fill(dk(panel,.45))); circ(c,x,350,96,fill('0A1030')); r=random.Random(4)
    for k in range(26): a=r.random()*6.28; d=r.random()*88; circ(c,x+math.cos(a)*d,350+math.sin(a)*d,r.choice([1.5,2,3]),fill('FFFFFF',.9))
    c.drawArc(skia.Rect.MakeLTRB(x-104,246,x+104,454),200,70,False,stroke('FFFFFF',6,.35))
    rr(c,-20,60,1960,56,0,fill(dk(base,.45))); 
    for i in range(6): rr(c,60+i*330,74,230,26,13,fill(warm or 'FFF1C8',.95))
    for y,cc in((760,acc),(800,'6FB7D8'),(830,lt(base,.3))): line(c,-10,y,1930,y,stroke(dk(cc,.35),20)); line(c,-10,y-4,1930,y-4,stroke(cc,9))
    c.drawRect(skia.Rect.MakeLTRB(0,880,1920,1080),fill(dk(base,.4)))
    for i in range(9): rr(c,i*230-40,905,210,190,18,fill(dk(base,.25)))
    return s.makeImageSnapshot()
def mk_space():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('060A1E',1,lin((0,0),(1920,1080),[col('0A1030'),col('050717')]))); r=random.Random(8)
    for i in range(420): circ(c,r.random()*1920,r.random()*1080,r.choice([1,1.3,1.8,2.6]),fill('FFFFFF',r.uniform(.3,1)))
    circ(c,1050,2320,1560,fill('2C7FC4',.18)); circ(c,1050,2320,1520,fill('2C7FC4',1,rad((1050,2320),1520,[col('123E7A'),col('2C7FC4'),col('8FD3F2')],[0,.93,1])))
    c.save(); p=skia.Path(); p.addCircle(1050,2320,1518); c.clipPath(p,skia.ClipOp.kIntersect,True)
    for i in range(46): x=r.uniform(0,1920); y=r.uniform(830,1100); oval(c,x,y,r.uniform(60,220),r.uniform(6,20),fill('FFFFFF',r.uniform(.15,.5)))
    for x,y,w,h in((500,980,260,46),(1300,930,330,40),(1650,1010,200,40)): oval(c,x,y,w,h,fill('5FAE6B',.55))
    c.restore(); return s.makeImageSnapshot()
def mk_ground():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('E9DCC3',1,lin((0,0),(0,1080),[col('CDBD9E'),col('EFE4CD')])))
    rr(c,120,90,1680,520,26,fill('16264A')); 
    for i in range(12): line(c,120,130+i*42,1800,130+i*42,stroke('2C4478',2))
    pts=[(120+i*12,350+math.sin(i*.07)*150) for i in range(141)]; c.drawPath(path(pts,False),stroke('FFB93B',7)); circ(c,1100,350+math.sin(81.6*.07)*150,20,fill('FF6B4A'))
    for i in range(6): rr(c,40+i*320,720,270,180,20,fill('5B7196')); rr(c,60+i*320,738,230,110,10,fill('BFE3F0'))
    c.drawRect(skia.Rect.MakeLTRB(0,860,1920,1080),fill('8A6F52')); return s.makeImageSnapshot()
def mk_plain(a,b):
    s=surf(); s.getCanvas().drawPaint(fill(a,1,rad((960,440),1250,[col(a),col(b)]))); return s.makeImageSnapshot()
BG.clear(); BG.update(hall=interior('31507A','D9CFBE','FF8A5C'),red=interior('5A2438','9A4A52','FF6B4A','FF8A7A'),cold=interior('2F5F8C','B9D3E0','6FC7F0','DDF4FF'),coldw=interior('2F5F8C','B9D3E0','6FC7F0','DDF4FF',0),hallw=interior('31507A','D9CFBE','FF8A5C',None,0),night=interior('1E2A55','4C5C92','FFB93B','5A6AA8'),pink=interior('6B3A73','C99AC4','FFC24D','FFD6F6'),space=mk_space(),ground=mk_ground(),navy=mk_plain('26407A','101A3A'),cream=mk_plain('FFF6E2','EBDDBF'),ice=mk_plain('D9F3FF','8CC4E6'))
for k in('hall','red','cold','night','pink','ground','space'): BG[k+'b']=blurred(BG[k],9)
SETBG=dict(hall='hallb',red='redb',hatch='coldb',drip='coldb',camera='hallb',battery='hallb',garden='pinkb',wall='coldb')
def frost(c,a,seed=1):
    if a<=0: return
    c.drawPaint(fill('E8F8FF',1,rad((960,470),1180,[col('E8F8FF',0),col('E8F8FF',.10*a),col('F2FBFF',.85*a)],[0,.62,1]))); r=random.Random(seed)
    for i in range(46):
        q=r.randrange(4); x,y=[(r.uniform(0,1920),0),(r.uniform(0,1920),1080),(0,r.uniform(0,1080)),(1920,r.uniform(0,1080))][q]; an=math.atan2(470-y,960-x)+r.uniform(-.7,.7); L=r.uniform(60,210)*a
        x2,y2=x+math.cos(an)*L,y+math.sin(an)*L; line(c,x,y,x2,y2,stroke('FFFFFF',4,.8))
        for k in(.4,.65):
            X,Y=x+(x2-x)*k,y+(y2-y)*k
            for z in(-.7,.7): line(c,X,Y,X+math.cos(an+z)*L*.22,Y+math.sin(an+z)*L*.22,stroke('FFFFFF',3,.7))
# ---------- props ----------
def flake(c,x,y,r,cc='FFFFFF',a=1,w=5):
    for i in range(6):
        q=i*math.pi/3; X,Y=x+math.cos(q)*r,y+math.sin(q)*r; line(c,x,y,X,Y,stroke(cc,w,a))
        for z in(-.6,.6): line(c,x+math.cos(q)*r*.6,y+math.sin(q)*r*.6,x+math.cos(q)*r*.6+math.cos(q+z)*r*.35,y+math.sin(q)*r*.6+math.sin(q+z)*r*.35,stroke(cc,w*.8,a))
def nine(c,x,y,s,t,mood='ok'):
    mo,_,m,tk,_g=st8(t,'nine'); mo=mo if tk else 0
    with at(c,x,y,s):
        rr(c,-250,-170,500,340,60,fill('0A1024',.4)); rr(c,-260,-184,520,350,60,fill('EDE6D8',1,lin((0,-184),(0,166),[col('FFFDF4'),col('D3C9B6')]))); rr(c,-232,-156,464,294,44,fill('131C3C'))
        for q in(-1,1): 
            for k in range(3): circ(c,q*246,-40+k*40,6,fill('A99F8C'))
        lx=math.sin(t*.7)*16; circ(c,lx,-22,96,fill('FF7A5C',.16)); circ(c,lx,-22,82,fill('FF7A5C',1,rad((lx-20,-46),110,[col('FFD0B0'),col('FF7A5C'),col('B53D35')],[0,.45,1]))); circ(c,lx*1.5,-22,36+mo*8,fill('2A0E16')); circ(c,lx*1.5+14,-38,12,fill('FFFFFF'))
        bl=blink(t,3); lid=max(bl,.3 if m=='flat' else 0); c.save(); c.clipRect(skia.Rect.MakeLTRB(-100,-124,100,-124+lid*200)); circ(c,lx,-22,84,fill('24305C')); c.restore()
        for i in range(9): h=6+mo*46*abs(math.sin(i*1.7+t*13)); rr(c,-84+i*20,104-h/2,10,h,5,fill('FFB93B'))
def hatch(c,x,y,s,t,op=0,cold=0,warm=0):
    with at(c,x,y,s):
        circ(c,0,0,330,fill('5D7896')); circ(c,0,0,330,stroke('33475F',14)); 
        for i in range(12): a=i*math.pi/6; circ(c,math.cos(a)*302,math.sin(a)*302,12,fill('33475F'))
        circ(c,0,0,268,fill('0A1028')); circ(c,0,0,262,stroke(mix('2B2B33',IC,cold),30)); 
        with at(c,op*150,-op*20,1,op*9):
            circ(c,0,0,244,fill('E6DCC8',1,rad((-70,-90),420,[col('FFF8E8'),col('E0D3BA'),col('A89A80')],[0,.5,1]))); circ(c,0,0,180,stroke('BFB095',10)); circ(c,0,-60,62,fill('16264A')); circ(c,0,-60,62,stroke('8F8268',10))
            with at(c,0,66,1,(1-op)*90*0+op*60): rr(c,-110,-16,220,32,16,fill(CO)); circ(c,0,0,30,fill(dk(CO,.3)))
        if cold>0:
            for i in range(9): a=i*.698+.2; flake(c,math.cos(a)*262,math.sin(a)*262,24,'FFFFFF',cold,4)
        if warm>0: 
            c.drawArc(skia.Rect.MakeLTRB(-264,-264,264,264),-90,360*warm,False,stroke('FF9A3A',44)); 
def blob(c,x,y,s,t,k=1):
    if k<=0: return
    n=16; pts=[]
    for i in range(n): a=i/n*2*math.pi; r=150*k**.5*(1+.07*math.sin(a*3+t*3)+.05*math.sin(a*2-t*2.2)); pts.append((x+math.cos(a)*r*s*1.15,y+math.sin(a)*r*s))
    p=skia.Path(); mid=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2); p.moveTo(*mid(pts[-1],pts[0]))
    for i in range(n): p.quadTo(*pts[i],*mid(pts[i],pts[(i+1)%n]))
    c.drawPath(p,fill('5FC4F0',.8,rad((x-40*s,y-50*s),230*s,[col('E6FAFF',.95),col('6FD0F6',.8),col('2F86C0',.85)],[0,.5,1]))); oval(c,x-60*s*k**.5,y-70*s*k**.5,36*s,18*s,fill('FFFFFF',.9)); 
def fuse(c,x,y,s): 
    with at(c,x,y,s): rr(c,0,0,250,320,18,fill('C9D2DC')); rr(c,14,14,222,292,12,stroke('7E8CA0',5)); c.drawPath(path([(130,60),(80,160),(118,160),(100,250),(172,136),(130,136),(158,60)]),fill(AM)); 
def battery(c,x,y,s,ch=1,cold=0,t=0,face=None,lab=None):
    with at(c,x,y,s):
        rr(c,-56,-262,112,40,8,fill('8895A8')); rr(c,-150,-230,300,460,36,fill('24345F')); rr(c,-150,-230,300,460,36,stroke('101A38',10)); rr(c,-118,-196,236,340,20,fill('0E1530'))
        cc=GR_ if ch>.6 else (AM if ch>.3 else CO); h=316*ch; rr(c,-106,132-h,212,h,14,fill(cc)); 
        for q in(-1,1): 
            circ(c,q*44,-50,18,fill('FFFFFF')); circ(c,q*44,-48,8,fill(INK))
            if ch<.4: c.drawRect(skia.Rect.MakeLTRB(q*44-20,-72,q*44+20,-54),fill('0E1530'))
        c.drawArc(skia.Rect.MakeLTRB(-26,-14 if ch>.5 else 0,26,22 if ch>.5 else 36),20 if ch>.5 else 200,140,False,stroke('FFFFFF',7))
        txt(c,lab or f'{int(round(ch*100))}%',0,204,60,'big','FFFFFF')
        if cold>0: rr(c,-150,-230,300,460,36,fill('DDF4FF',.42*cold)); [flake(c,xx,yy,34,'FFFFFF',cold,5) for xx,yy in((-110,-190),(120,-120),(-120,120),(112,190))]
def kevin(c,x,y,s,t,sad=0,new=0,frosty=0):
    with at(c,x,y,s,math.sin(t*1.1)*2):
        g=mix('5DBB55','4A5238',sad); sw=math.sin(t*1.6)*4
        for i,(a,L) in enumerate([(-62,190),(62,190),(-32,250),(32,250),(0,290),(-84,120),(84,120)]):
            a2=a*(1+sad*.75)+sw*.5+(sad*55 if a>0 else -sad*55 if a<0 else sad*24); X=math.sin(math.radians(a2))*L; Y=-60-math.cos(math.radians(a2))*L*(1-sad*.15); c.drawPath(path([(0,-40),(X*.2,Y*.6,X,Y)],False),stroke(dk(g,.25),9))
            with at(c,X,Y,1-sad*.15,a2): 
                c.drawPath(path([(0,50),(-62,20,-40,-40),(-20,-78,0,-88),(20,-78,40,-40),(62,20,0,50)]),fill(g)); line(c,0,40,0,-66,stroke(dk(g,.25),5))
        if new>0:
            for q in(-1,1):
                with at(c,q*30,-120,max(.01,pop(new))*.6,q*30): c.drawPath(path([(0,50),(-62,20,-40,-40),(-20,-78,0,-88),(20,-78,40,-40),(62,20,0,50)]),fill('A8F06A'))
        c.drawPath(path([(-120,-50),(120,-50),(92,140),(90,156,70,156),(-70,156),(-90,156,-92,140)]),fill('E0714A')); rr(c,-134,-66,268,44,12,fill('F08A5E'))
        for q in(-1,1): circ(c,q*34,34,13,fill('FFFFFF')); circ(c,q*34,36,6.5,fill(INK))
        c.drawArc(skia.Rect.MakeLTRB(-22,50+sad*18,22,80+sad*18),20 if sad<.5 else 200,140,False,stroke(INK,6)); rr(c,-62,96,124,40,6,fill('FFF4DC')); txt(c,'KEVIN',0,128,34,'cb',INK)
FA=[('HATCH','HATCH'),('DRIP','DRIP'),('CAMERA','CAMERA'),('BATTERY','BATTERY'),('KEVIN','BASIL')]
def icon(c,i,x,y,r,cc=CO,k=1):
    if k<=0: return
    with at(c,x,y,r/50*max(.01,pop(k))):
        circ(c,3,5,50,fill('000000',.3)); circ(c,0,0,50,fill(cc)); circ(c,0,0,46,stroke('FFFFFF',4,.9)); w=fill('FFFFFF')
        if i==0: circ(c,0,0,26,stroke('FFFFFF',8)); line(c,-13,0,13,0,stroke('FFFFFF',8))
        elif i==1: c.drawPath(path([(0,-32),(28,4,24,14),(18,32,0,32),(-18,32,-24,14),(-28,4,0,-32)]),w)
        elif i==2: rr(c,-28,-18,40,36,6,w); c.drawPath(path([(14,-4),(30,-16),(30,16),(14,4)]),w)
        elif i==3: rr(c,-16,-26,32,54,6,w); rr(c,-8,-33,16,8,2,w)
        elif i==4: c.drawPath(path([(0,30),(-34,8,-18,-14),(-8,-28,0,-32),(8,-28,18,-14),(34,8,0,30)]),w); line(c,0,30,0,-14,stroke(cc,5))
        else: txt(c,'?',0,22,62,'big','FFFFFF')
MXs=[560,800,1040,1280,1520]
def stmap(c,t,pins=0,ln=0,cold=0,loop=0,names=True,y0=0):
    bg(c,'navy'); 
    with at(c,0,y0):
        rr(c,150,170,1620,640,70,fill('E9DFCB')); rr(c,150,170,1620,640,70,stroke('8C9BB8',16))
        c.save(); c.clipRect(skia.Rect.MakeLTRB(0,772,1920,900)); rr(c,150,170,1620,640,70,stroke(mix('8C9BB8','6FCBFF',cold),26)); c.restore()
        rr(c,190,420,1540,130,30,fill('C9BB9E')); txt(c,'MAIN HALL',960,505,50,'cb','8F7F60')
        for i,s in enumerate(['BUNKS','KITCHEN','WASHROOM','STORE','OFFICE']): x=206+i*306; rr(c,x,206,290,200,26,fill('F9F2E2')); txt(c,s,x+145,320,42,'cb','8F7F60')
        for i,s in enumerate(['MACHINES','AIRLOCK','FUSES','LENS BAY','BAY 2','GARDEN']): x=206+(0 if i==0 else 236+(i-1)*240); w=226; rr(c,x,566,w,206,26,fill(mix('F9F2E2','CDEEFF',cold if i else 0))); txt(c,s,x+w/2,618,36,'cb','8F7F60')
        if loop: c.drawPath(path([(300,740),(1600,740)],False),stroke('FF9A5C',10,loop))
        for i,X in enumerate(MXs):
            k=min(1,max(0,pins-i)) 
            if k>0: icon(c,i,X,720-(1-eout(k))*300,40,CO if ln<=0 else '2F86C0',k)
        if ln>0: a=520; b=520+1050*ln; line(c,a,778,b,778,stroke('FFFFFF',26)); line(c,a,778,b,778,stroke('2F9BE0',14))
        rr(c,560,60+0,800,80,20,fill(INK)); txt(c,'STATION NINE, FROM ABOVE',960,117,54,'cb',AM)
        txt(c,'OUTER WALL',960,872,40,'cb',IC if ln>0 else '8FA2D0')
STAGES=[('hatch1',0),('drip1',1),('cam1',2),('bat1',3),('bas1',4)]
CLK=[('alarms','3:56 AM'),('sw1','9:56 PM'),('lt1','11:58 PM'),('hatch1','12:11 AM'),('drip1','1:11 AM'),('bk3','1:50 AM'),('cam1','2:00 AM'),('eye6','2:20 AM'),('bat1','2:40 AM'),('map1','3:05 AM'),('bas1','3:30 AM'),('swap_in','3:52 AM'),('allback','3:56 AM'),('showme','4:05 AM'),('th1','4:20 AM'),('airlock','5:00 AM'),('th5','5:20 AM'),('g2','5:30 AM'),('clr','6:40 AM'),('tk6','8:00 AM'),('read','11:15 PM'),('mpe',None)]
def hud(c,t):
    cur=None
    for n,s in CLK:
        if t>=EV[n]: cur=s
    if cur and not(EV['title']<=t<EV['sw1']): w=tw(cur,46,'big')+44; rr(c,1890-w,28,w,70,14,fill(INK,.9)); txt(c,cur,1890-w/2,80,46,'big',AM)
    if EV['hatch1']<=t<EV['mpe'] and not EV['showme']<=t<EV['th1']:
        rr(c,30,28,412,70,18,fill(INK,.9))
        for i,(n,_) in enumerate(STAGES):
            onn=t>=EV[n]; closed=[('hatch_ok','allback'),('wipe','allback'),('cam_fan','allback'),('swap_in','allback'),('swap_in','allback')][i]
            fx=onn and closed[0]!='x' and EV[closed[0]]<=t<EV[closed[1]]; done=t>=EV[['tk6','clr_d','clr_c','clr_bt','clr_b'][i]] or (i==0 and t>=EV['clr_h'])
            cc='46557F' if not onn else (GR_ if done else ('3E7F8C' if fx else CO)); icon(c,i,70+i*66,63,25,cc)
        g=t>=EV['g4']; b=t>=EV['al6b']; icon(c,5,70+5*66,63,25,GR_ if g else (CO if b and int(t*3)%2 else '46557F' if not b else dk(CO,.3)))
# ---------- shots ----------
def s_alarms(c,t,st):
    u=t-st; p=.5+.5*math.sin(t*5); bg(c,'red'); c.drawPaint(fill('FF3A2A',.10+.12*p)); off=0
    if on(t,'al_off') and t<EV['sw1']: off=min(4,int((t-EV['al_off'])/ (itt('Hatch. Off')['t1']-itt('Hatch. Off')['t0'])*4)+1)
    six=st>=EV['al6']-.01; 
    if six and t<EV['sw1']: off=5
    for i in range(6):
        k=pop(min(1,max(0,(u-.08*i)/.25))) if st==EV['alarms'] else 1
        if k<=0: continue
        x=420+(i%3)*540; y=300+(i//3)*340; lit=not(i<off); q=st>=EV['al6b']-.01 if False else False
        big=1.12 if six and i==5 else (.94 if six else 1); 
        with at(c,x,y,k*big,math.sin(t*22+i)*(1.6 if lit else 0)):
            rr(c,-230,-140,460,280,34,fill(INK)); rr(c,-222,-132,444,264,28,stroke(CO if lit else '55617F',9)); 
            if lit: circ(c,-130,0,95+8*p,fill(CO,.25))
            icon(c,i,-130,0,66,CO if lit else '55617F'); s=['HATCH','WET WALL','CAMERA 4','BATTERY','KEVIN','HELP'][i]; txt(c,s,72,2 if lit else -2,60 if len(s)<8 else 52,'cb','FFFFFF' if lit else '8894B4'); txt(c,'NOW' if lit else 'OFF',72,60,44,'cb',CO if lit else '8894B4')
def extstation(c,x,y,s,t,lit=1,shade=0):
    with at(c,x,y,s,-4+math.sin(t*.3)):
        for q in(-1,1):
            for k in range(2):
                X=q*(520+k*210); rr(c,X-95,-250,190,500,10,fill('27408A')); 
                for a in range(5): line(c,X-95,-250+a*100+50,X+95,-250+a*100+50,stroke('7FA0E8',4))
                line(c,X,-250,X,250,stroke('7FA0E8',4)); rr(c,X-95,-250,190,500,10,stroke('C9D2E4',7))
            line(c,q*330,0,q*830,0,stroke('C9D2E4',22))
        rr(c,-360,-110,720,220,90,fill('EDE6D8',1,lin((0,-110),(0,110),[col('FFFFFF'),col('E3DAC8'),col('8F8AA0')]))); rr(c,-90,-230,180,460,70,fill('D9CFBE',1,lin((-90,0),(90,0),[col('FFFFFF'),col('CFC5B2'),col('8F8AA0')])))
        for i in range(5): circ(c,-280+i*140,-6,30,fill('1A2546')); circ(c,-280+i*140,-6,24,fill('FFD98A' if (i in(1,3)) and lit else '33457A')) if True else 0
        txt(c,'9',0,130,110,'big',CO)
        line(c,0,-230,0,-330,stroke('C9D2E4',10)); circ(c,0,-336,16,fill(CO if int(t*1.5)%2 else '7A3030'))
def s_stationwide(c,t,st):
    u=t-st; bg(c,'space',1.03+u*.004)
    if st==EV['back']:
        extstation(c,960,440,1,t); k=ease((u-.4)/2.6); cx,cy=960,430; circ(c,cx,cy,250,fill(INK,.92)); circ(c,cx,cy,250,stroke(AM,14))
        for i in range(12): a=i*math.pi/6; line(c,cx+math.cos(a)*205,cy+math.sin(a)*205,cx+math.cos(a)*228,cy+math.sin(a)*228,stroke('FFFFFF',9))
        h=-6*k*2*math.pi; a=-math.pi/2+h+math.radians(-24); line(c,cx,cy,cx+math.cos(a)*190,cy+math.sin(a)*190,stroke('FFFFFF',14)); a=-math.pi/2+h/12+math.radians(118); line(c,cx,cy,cx+math.cos(a)*125,cy+math.sin(a)*125,stroke(CO,20)); circ(c,cx,cy,18,fill('FFFFFF')); label(c,'6 HOURS EARLIER',960,770,72,AM,INK,k)
    else: extstation(c,860+u*12,430,1.05,t)
def s_title(c,t,st):
    u=t-st; bg(c,'space',1.05); extstation(c,960,350,.8+u*.012,t); slam(c,'SIX FAULTS',960,650,190,(u-.3)/.35,CR); slam(c,'ON STATION NINE',960,815,104,(u-.9)/.35,AM)
    for i in range(6): icon(c,i,710+i*100,950,38,CO,min(1,max(0,(u-1.5-i*.2)/.25)))
def s_bunk(c,t,st,w):
    u=t-st; bg(c,'night',1.05); x=960; y=520
    rr(c,x-420,y-420,840,900,120,fill('0E1534')); rr(c,x-390,y-390,780,840,100,fill('27345F')); aw=st==EV['bk3']
    circ(c,x-250,y-290,30,fill('FFD98A',.9 if aw else .3))
    if aw: circ(c,x-250,y-290,170,fill('FFD98A',.2))
    with at(c,x,y+math.sin(t*.9)*10,1.05,3 if w=='oduya' else -4):
        char(c,w,0,120,1.1,0 if not aw else t,0,.5,'smile' if not aw else 'worry',(0,-.6) if aw else (0,0),False,0)
        if not aw:
            for q in(-1,1): 
                X=q*44; rr(c,X-30,-180,60,58,24,fill(CH[w]['skin'])); c.drawArc(skia.Rect.MakeLTRB(X-22,-172,X+22,-142),20,140,False,stroke('2A1A1E',6))
        rr(c,-330,110,660,420,60,fill('5A74C0' if w=='oduya' else 'C0664E')); 
        for q in(-1,1): line(c,q*300,130,q*300,520,stroke('FFF4DC',12))
        rr(c,-330,110,660,50,25,fill('FFF4DC'))
    if not aw:
        for i in range(3): k=(u*.5+i*.33)%1; txt(c,'z',x+230+k*130,y-190-k*200,60+k*50,'big','C9D6FF',a=1-k)
        k=pop(min(1,max(0,(u-1.2)/.4)))
        if k>0:
            with at(c,440,360,k,-4): plate(c,-300,-120,600,250,CR,1,20); txt(c,'4,000' if w=='oduya' else '1',0,30,140,'big',INK); txt(c,'TICKETS CLOSED' if w=='oduya' else 'TICKET CLOSED',0,96,54,'cb',CO)
    else: 
        with at(c,1500,330,pop(min(1,max(.01,(u-.6)/.4)))): circ(c,0,0,170,fill('FFFFFF')); circ(c,-170,170,36,fill('FFFFFF')); circ(c,-235,235,18,fill('FFFFFF')); glass(c,0,20,.42,t,1)
def glass(c,x,y,s,t,k):
    with at(c,x,y,s):
        c.drawPath(path([(-170,-260),(170,-260),(130,260),(-130,260)]),fill('BFE9FF',.55)); c.drawPath(path([(-158,-130),(158,-130),(126,248),(-126,248)]),fill('58B9EE',.8)); 
        for a,b,r in((-60,-90,14),(50,-60,-20)): 
            with at(c,a,b,1,r): rr(c,-55,-55,110,110,18,fill('FFFFFF',.8)); rr(c,-55,-55,110,110,18,stroke('9FD4F0',6))
        c.drawPath(path([(-170,-260),(170,-260),(130,260),(-130,260)]),stroke('FFFFFF',12)); r=random.Random(3)
        for i in range(34):
            q=max(0,min(1,k*34-i)); X=r.uniform(-150,150); Y=r.uniform(-230,240); z=r.uniform(9,19)*q; e=1 if i%3==0 else 0; X=(160 if X>0 else -160) if e else X; Y=min(250,Y+(k*60 if i%4==0 else 0)); X*=1-.2*(Y+260)/520; oval(c,X,Y,z*.85,z*1.25,fill('2F86C0',.9)); oval(c,X-1,Y-2,z*.68,z*1.02,fill('D8F3FF')); oval(c,X-z*.25,Y-z*.4,z*.2,z*.3,fill('FFFFFF'))
def s_drawer(c,t,st):
    u=t-st; bg(c,'night',1.15); plate(c,460,180,1000,620,'8FA0C4',1,30); 
    for i in range(3):
        y=210+i*195; o=0; rr(c,500,y,920,170,18,fill('D9DFEC' if i!=1 else 'FFF0D0')); rr(c,860,y+70,200,28,14,fill('55617F'))
    with at(c,1390,490,1,8): rr(c,-60,-50,120,46,8,fill(CO)); rr(c,-60,-20,120,46,8,fill(dk(CO,.15))); rr(c,-60,10,120,46,8,fill(CO))
    k=pop(min(1,max(0,(u-.8)/.4))); 
    if k>0: 
        with at(c,1390,320,k): label(c,'FOLDED STRAP',0,0,48,INK,AM); c.drawPath(path([(-16,40),(16,40),(0,80)]),fill(INK))
    who(c,'finn',270,800,.95,t,(1,0))
def s_kevin(c,t,st):
    bg(c,'pinkb',1.05); kevin(c,1200,620,1.1,t); who(c,'finn',560,800,1.15,t,(1,.1)); 
def tick(c,x,y,n,h,b,k,k2,t,s=1,rot=-2,done=True):
    with at(c,x,y,s*max(.01,pop(k)),rot):
        rr(c,12,16,1000,560,24,fill('000000',.35)); rr(c,0,0,1000,560,24,fill(CR)); rr(c,0,0,1000,110,24,fill(CO if n!=6 else TE)); c.drawRect(skia.Rect.MakeLTRB(0,70,1000,110),fill(CO if n!=6 else TE)); txt(c,'REPAIR TICKET',40,78,60,'cb','FFFFFF','l'); txt(c,{0:'11:58 PM',5:'3:54 AM'}.get(n,'No. '+str(n)),960,80,56,'big','FFFFFF','r')
        z=84
        while tw(h,z,'cb')>900: z-=2
        txt(c,h,50,220,z,'cb',INK,'l'); line(c,50,260,950,260,stroke('C9BB9E',5)); txt(c,'WHAT WE DID',50,320,38,'cb','9A8B6C','l'); z=70
        while tw(b,z,'b')>880: z-=2
        m=int(len(b)*min(1,k2)); txt(c,b[:m],50,396,z,'b','2F4FA0','l')
        if k2>1.25 and done:
            with at(c,790,503,.9*pop(min(1,(k2-1.25)/.3)),-12): rr(c,-170,-58,340,110,14,stroke('3F9B55' if n!=7 else CO,10)); txt(c,'CLOSED' if n!=7 else 'OPEN',0,24,84,'big','3F9B55' if n!=7 else CO)
def s_ticket(c,t,st,n,h,b):
    u=t-st; bg(c,'hallb' if n not in(5,) else 'navy',1.1); c.drawPaint(fill(INK,.35))
    if n==5:
        for i in range(3): tick(c,430+i*26,120+i*30,n,h,b,min(1,u/.2),(u-.2)/.5,t,1,-5+i*3,i==2)
    elif st==EV['tk0b']:
        L=itt('Then Oduya did something'); k=(u/(L['t1']-L['t0'])); tick(c,430,150,0,h,"SENSOR'S WRONG. IGNORE.",1,1.0,t,1.05,-2,False)
        q=ease((k-.72)/.1); 
        with at(c,430,150,1.05,-2):
            if q>0: line(c,45,376,45+820*q,372,stroke(CO,14)); m="IT WAS RIGHT. I WASN'T."; txt(c,m[:int(len(m)*min(1,max(0,(k-.85)/.12)))],50,496,66,'b',CO,'l')
    else: tick(c,430,150,n,h,b,min(1,u/.25),(u-.35)/.6,t,1.05)
def s_lastticket(c,t,st):
    s_bunk(c,t,st-20,'oduya') if False else bg(c,'nightb',1.1); u=t-st; mo=0
    with at(c,560,560+math.sin(t)*8,1,5):
        char(c,'oduya',0,220,1.15,0,0,.5,'flat',(1,0),False,0); X=-46; rr(c,-46-30,-118,60,64,24,fill(CH['oduya']['skin'])); c.drawArc(skia.Rect.MakeLTRB(X-22,-100,X+22,-70),20,140,False,stroke('2A1A1E',6))
        rr(c,-330,230,660,420,60,fill('5A74C0')); rr(c,-330,230,660,50,25,fill('FFF4DC'))
    tick(c,980,250,0,'SENSOR 6','',min(1,u/.3),0 if u<2.2 else 1.25+(u-2.2),t,.78,3)
def s_hatch(c,t,st):
    u=t-st; bg(c,'cold',1.02); op=.35; cold=1; w=0
    if st==EV['hatch1']: 
        op=.3
        if on(t,'hatch_try'): v=t-EV['hatch_try']; op=.3-.24*abs(math.sin(v*4.2)) if v<1.6 else .3
    elif st==EV['hatch_warm']: w=ease((t-EV['hatch_warm'])/2.4); cold=1-w; op=.3; k=ease((t-EV['hatch_ok']-1.0)/.7); op=.3*(1-k); w=w*(1-ease((t-EV['hatch_ok']-2)/1))
    elif st==EV['clr_h']: cold=0; op=.5*(1-ease((u-.5)/.9))
    hatch(c,960,470,1.12,t,op,cold,w); frost(c,.35*cold)
    if op>.05 and cold>.5: label(c,'WON\'T SEAL',960,110,66,CO)
    if op<=.01: label(c,'SEALED',960,110,66,'3F9B55')
def s_sealdiag(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'THE SEAL, CUT IN HALF',960,110,64,'big',INK); slow=st==EV['sd2']; T0=2.6
    v=u%5.2; press=ease(v/.8)*(1-ease((v-1.9)/.5)); 
    if slow: rub=max(press,ease(v/.8)*(1-.42*ease((v-1.9)/3))) 
    else: rub=press
    by=690; h=210-90*rub
    rr(c,260,by,1400,150,14,fill('8C9BB8')); txt(c,'FRAME',960,by+100,64,'cb','FFFFFF'); 
    cc=mix('33343E','7FB9D8',.8 if slow else 0); c.drawPath(path([(760-30*rub,by),(700-40*rub,by-h*.5,800-20*rub,by-h),(960,by-h-24*(1-rub),1120+20*rub,by-h),(1220+40*rub,by-h*.5,1160+30*rub,by)]),fill(cc)); txt(c,'STIFF RUBBER' if slow else 'SOFT RUBBER',960,by-h*.38,52,'cb','FFFFFF')
    dy=by-(120+0)-170-(1-press)*230 ; rr(c,360,dy,1200,170,14,fill('E0714A')); txt(c,'DOOR',960,dy+112,72,'cb','FFFFFF')
    if not slow and press>.9:
        for q in(-1,1): 
            for k in range(2): X=960+q*(330+k*140); line(c,X,by-20,X,by-90,stroke('3F9B55',12)); c.drawPath(path([(X-24,by-84),(X+24,by-84),(X,by-118)]),fill('3F9B55'))
    if slow and v>2.4: label(c,'STILL SQUASHED',960,250,60,'2F86C0')
def s_two(c,t,st,b):
    bg(c,SETBG[b],1.05); 
    if st==EV['showme']: stm=skia; plate(c,1130,200,640,430,'E9DFCB',1,24); rr(c,1170,250,560,300,30,stroke('8C9BB8',12)); [icon(c,i,1230+i*108,500,34) for i in range(5)]; who(c,'finn',900,820,1.05,t,(1,0),'smile'); who(c,'oduya',420,820,1.1,t,(1,-.1)); return
    if st==EV['wd']: plate(c,1180,230,600,420,'E9DFCB',1,24); rr(c,1220,280,520,290,30,stroke('8C9BB8',12)); [icon(c,i,1310+i*110,520,34) for i in range(4)]; who(c,'finn',960,830,1.05,t,(1,0),'smile',rot=-3); who(c,'oduya',380,820,1.1,t,(1,0)); return
    if b=='hatch': hatch(c,1000,420,.7,t,.3,1); frost(c,.3)
    who(c,'oduya',420,830,1.15,t,(1,0),gest=1); who(c,'finn',1540,830,1.12,t,(-1,0),'worry')
def s_close(c,t,st,w,b):
    u=t-st; bg(c,SETBG[b],1.12+u*.004); q=1 if w=='oduya' else -1
    if b=='red': c.drawPaint(fill('FF3A2A',.10+.10*math.sin(t*5)**2))
    if b=='hatch': cl=st>EV['clr']; hatch(c,960+q*420,430,.95,t,.0 if st>EV['tk1'] else .3,0 if cl or EV['tk1']<st<EV['tk2'] else 1)
    if b=='drip': blob(c,960+q*400,400,1.0,t,1 if st<EV['wipe'] else .0); fuse(c,960+q*640,300,.8); 
    if b=='camera': camunit(c,960+q*430,420,.8,t,1 if st<EV['cam_fan'] else (0 if st<EV['swap'] or st>EV['clr'] else 1))
    if b=='battery': battery(c,960+q*430,460,1.0,{0:.12,1:.96,2:.08}[0 if st<EV['swap'] else 1 if st<EV['allback'] else 2],0 if EV['swap']<=st<EV['allback'] else .7,t)
    if b=='garden': kevin(c,960+q*420,600,1.05,t,1)
    if b=='wall': [flake(c,960+q*(200+i*160),220+(i%2)*330,70,'FFFFFF',.9,8) for i in range(4)]; frost(c,.8)
    if w=='finn' and b=='hall' and st<EV['hatch_warm']: pass
    who(c,w,960-q*300,850,1.42,t,(q*.6,0))
def s_nineeye(c,t,st):
    u=t-st; bg(c,'nightb' if st<EV['bas1'] else 'hallb',1.08); nine(c,960,450,1.5+u*.006,t)
    if st==EV['eye5']:
        plate(c,1430,280,380,330,INK,.95,20,CO); txt(c,'WALL LOOP',1620,350,54,'cb',AM); txt(c,'1%',1620,500,140,'big',CO); txt(c,'FLOW',1620,570,50,'cb','FFFFFF')
    if st==EV['eye1']: note(c,'"COLD"',t,u)
    if st==EV['eye2']: note(c,'NOT AN EXPLANATION',t,u)
    if st==EV['eye6']: note(c,'CAMERA 4: CAN\'T SEE',t,u)
    if st==EV['eye9']: note(c,'NEXT TIME: SAY WHERE',t,u)
def note(c,s,t,u):
    k=min(1,max(0,(u-1.6)/.35))
    if k>0: 
        w=tw(s,56,'cb')+80
        with at(c,960,820,pop(k),-3): rr(c,-w/2+8,-50,w,100,8,fill('000000',.3)); rr(c,-w/2,-58,w,100,8,fill('FFE07A')); txt(c,s,0,12,56,'cb',INK)
def s_drip(c,t,st):
    u=t-st; dry=st==EV['clr_d']; bg(c,'coldw' if not dry else 'hallw',1.25,0,60); fuse(c,1330,240,1.15); k=1
    if st==EV['drip1']: k=ease(u/3.2)
    elif st==EV['drip2']: k=1.15
    elif st==EV['wipe']: k=max(0,1-ease((u-.5)/1.1)); 
    elif dry: k=1.4*(1-ease((u-.1)/1.0)); 
    blob(c,900,470,1.35,t,k)
    if st==EV['wipe']:
        x=1500-ease(u/1.5)*900+ (max(0,u-1.5))*0; y=470+math.sin(u*9)*70; c.drawPath(path([(x-150,y-130),(x+150,y-150),(x+170,y+130),(x-140,y+150)]),fill('FFF4DC')); [line(c,x-140,y-90+i*70,x+155,y-105+i*70,stroke(CO,14)) for i in range(3)]
    if not dry: frost(c,.25)
    else: label(c,'DRY',900,470,90,'3F9B55',a=pr(t,st,.4,1.0))
def s_breath(c,t,st):
    u=t-st; bg(c,'coldb'); who(c,'oduya',430,850,1.2,t,(1,0)); r=random.Random(6)
    c.drawRect(skia.Rect.MakeLTRB(1560,0,1920,1080),fill('BFE3F5')); c.drawRect(skia.Rect.MakeLTRB(1545,0,1570,1080),fill('7FB9D8'))
    for i in range(46):
        q=(u*.28+i/46)%1; x=640+q*900; y=500+math.sin(i*2.4+u)*220*q+math.sin(i)*40; circ(c,x,y,9+5*math.sin(i),fill('FFFFFF',.85*(1-q*.2)))
    for i in range(24): 
        k=max(0,min(1,(u-1.5-i*.16)/.5)); circ(c,1575+r.uniform(0,90),180+r.uniform(0,640),r.uniform(12,30)*k,fill('5FC4F0',.9))
    label(c,'COLD WALL',1740,200,54,'2F86C0')
def s_outline(c,t,st):
    u=t-st; two=st==EV['ol2']; bg(c,'coldw',1.25,0,60); fuse(c,1400,240,1.1); X,Y=880,470
    if two: blob(c,X,Y,1.35,t,.4+1.5*ease(u/2.6))
    n=60; k=1 if two else ease((u-1.4)/3.4); pts=[(X+math.cos(i/n*2*math.pi)*(218+8*math.sin(i*.5)),Y+math.sin(i/n*2*math.pi)*(190+6*math.sin(i*.7))) for i in range(int(n*k)+1)]
    if len(pts)>1: c.drawPath(path(pts,False),stroke(CO,16))
    if not two and 0<k<1: 
        x,y=pts[-1]; 
        with at(c,x,y,1,35): rr(c,-18,-190,36,160,10,fill(CO)); c.drawPath(path([(-18,-32),(18,-32),(0,0)]),fill('5A2A1A'))
    if not two and k>=1: who(c,'finn',330,840,1.0,t,(1,0),'smile')
    if two: label(c,'IT GREW',880,130,72,CO,a=pr(t,st,.4,2.4)); frost(c,.4)
def s_glass(c,t,st):
    u=t-st; bg(c,'cream'); glass(c,960,470,1.35,t,min(1,(u-1.2)/6)); k=pr(t,st,.5,6.0)
    if k>0:
        for i in range(8): a=i*math.pi/4+.2; x=960+math.cos(a)*(620-150*((u*.6)%1)); y=470+math.sin(a)*(390-90*((u*.6)%1)); circ(c,x,y,16,fill('58B9EE',k))
        label(c,'WATER FROM THE AIR',960,120,62,'2F86C0',a=k)
def camunit(c,x,y,s,t,fog,fan=0):
    with at(c,x,y,s):
        rr(c,-330,-210,660,420,50,fill('EDE6D8',1,lin((0,-210),(0,210),[col('FFFFFF'),col('CFC5B2')]))); rr(c,-300,-180,150,44,12,fill(CO)); txt(c,'CAM 4',-225,-146,36,'cb','FFFFFF')
        circ(c,40,10,180,fill('2A3558')); circ(c,40,10,150,fill('0B1230')); circ(c,40,10,110,fill('29529A',1,rad((0,-40),170,[col('8FC8FF'),col('29529A'),col('0B1230')]))); circ(c,0,-40,24,fill('FFFFFF',.9))
        if fog>0:
            circ(c,40,10,150,fill('E8F4FA',.88*fog)); r=random.Random(2)
            for i in range(26): a=r.random()*6.28; d=r.random()*135; circ(c,40+math.cos(a)*d,10+math.sin(a)*d,r.uniform(4,10),fill('FFFFFF',fog))
def s_camera(c,t,st):
    u=t-st; bg(c,'hall' if st!=EV['cam1'] else 'cold',1.12); fog=1
    if st==EV['cam1']: fog=ease(u/2)
    elif st==EV['cam_fan']: fog=1-ease((u-1.4)/2.2)
    elif st==EV['clr_c']: fog=1-ease(u/1.6)
    camunit(c,960,490,1.25,t,fog)
    if st==EV['cam_fan']:
        with at(c,430,700,1): circ(c,0,0,150,fill('24345F')); circ(c,0,0,132,fill('BFE3F5')); [c.drawPath(path([(0,0),(math.cos(a)*120-math.sin(a)*40,math.sin(a)*120+math.cos(a)*40),(math.cos(a)*120+math.sin(a)*20,math.sin(a)*120-math.cos(a)*20)]),fill(CO)) for a in [t*20+i*2.094 for i in range(3)]]; circ(c,0,0,26,fill('24345F'))
        for i in range(5): q=(u*1.6+i*.2)%1; line(c,600+q*220,640-i*20-q*70,680+q*220,625-i*20-q*70,stroke('FFFFFF',8,1-q))
    if st==EV['cam1']: label(c,"CAN'T SEE",960,120,70,CO,a=pr(t,st,.3,1.8))
def s_camview(c,t,st):
    u=t-st; bg(c,'space'); hull(c,t,0,1,1); 
    if st==EV['cv2']: rr(c,0,0,0,0,0,fill(INK)); [circ(c,HX+dx,HY+dy,20,fill(AM)) or circ(c,HX+dx,HY+dy,20,stroke(INK,5)) for dx,dy in((-60,-90),(-20,-155))]
    for x,y,q,w in((60,60,1,1),(1860,60,-1,1),(60,900,1,-1),(1860,900,-1,-1)): line(c,x,y,x+q*110,y,stroke('FFFFFF',9)); line(c,x,y,x,y+w*110,stroke('FFFFFF',9))
    circ(c,120,180,16,fill(CO)); rr(c,90,150,190,64,12,fill(INK)); circ(c,120,182,14,fill(CO)); txt(c,'CAM 4',146,198,48,'cb','FFFFFF','l')
def s_battery(c,t,st):
    u=t-st
    if st==EV['bat1']: bg(c,'cold',1.12); k=max(.06,1-u/3.4); battery(c,960,480,1.45,k,.5,t); label(c,'9 HOURS' if u<2.6 else '2 HOURS',1450,460,90,INK if u<2.6 else CO); frost(c,.35)
    elif st==EV['swap']:
        bg(c,'hall',1.12); k=ease((u-.2)/1.2); q=ease((u-1.5)/1.4); battery(c,960-k*900,480+k*120,1.35,.08,.8,t); battery(c,2300-q*1340,520,1.22,.98,0,t)
        if on(t,'swap_in'): label(c,'FULL POWER',960,95,64,'3F9B55',a=pr(t,'swap_in',.4,1.5))
    elif st==EV['bat_dead']: bg(c,'red',1.12); battery(c,620,470,1.2,.06,.9,t,lab='OLD'); battery(c,1300,470,1.2,.07,.6,t,lab='NEW'); frost(c,.5)
    else: bg(c,'hall',1.12); k=ease(u/2); battery(c,620,470,1.2,.06+.9*k,1-k,t); battery(c,1300,470,1.2,.07+.9*k,1-k,t)
def s_ground(c,t,st):
    bg(c,'ground',1.02)
    if st==EV['gr2']:
        plate(c,150,110,900,600,INK,1,26,AM); c.save(); c.clipRect(skia.Rect.MakeLTRB(165,125,1035,695)); bg(c,'space',.55,-360,-140)
        with at(c,150,100,.48): hull(c,t,1,0,0,moon=False)
        c.restore(); circ(c,150+HX*.48+90,100+HY*.48+10,120+8*math.sin(t*4),stroke(CO,12)); label(c,'SHADOW',330,190,48,CO); who(c,'pell',1440,860,1.25,t,(-1,0)); return
    who(c,'pell',960,860,1.35,t,(0,0))
def s_map(c,t,st):
    u=t-st; m3=st==EV['map3']; p=0; ln=0; L=itt('Hatch. Drip. Camera. Battery.')
    if m3: q=itt('Hatch. Drip. Camera. Battery. Kevin'); p=(t-q['t0'])/(q['t1']-q['t0'])*5.4; ln=ease((t-EV['map_line'])/1.3) if on(t,'map_line') else 0
    elif on(t,'map_pins'): p=min(4,(t-L['t0'])/(L['t1']-L['t0'])*4.3) if L['t0']<=t else 0
    stmap(c,t,min(5,p),ln,ln)
    if on(t,'clues') and t<EV['map2']:
        q=itt("Here's everything"); 
        for i,(s,f_) in enumerate([('STIFF SEAL',.2),('WATER FROM THE AIR',.42),('FOGGY LENS',.62),('BATTERY RAN OUT EARLY',.78)]): label(c,s,[470,1010,1520,1330][i] if i<3 else 960,[245,245,245,345][i],50,CO,a=pr(t,q['t0']+(q['t1']-q['t0'])*f_,.3))
    if on(t,'guess','bas1'):
        v=t-EV['guess']; plate(c,560,430,800,120,INK,.95,24,AM); txt(c,'WHAT DO THEY SHARE?',960,512,72,'cb',AM); rr(c,580,560,760,16,8,fill(INK)); rr(c,580,560,760*(1-v/5),16,8,fill(AM))
    if ln>=1: label(c,'ONE WALL',960,300,96,'2F86C0',a=pr(t,'map_line',.3,1.4))
def s_basil(c,t,st):
    u=t-st
    if st==EV['clr_b']: bg(c,'pink',1.1); kevin(c,960,640,1.15,t,1-.8*ease(u/2.4),(u-3.4)/.5)
    else: bg(c,'pink',1.1); kevin(c,1150,600,1.4,t,ease((t-st)/2.0) if not on(t,'bas2') else 1); frost(c,.5); who(c,'finn',420,850,1.1,t,(1,0),'sad')
def s_wires(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,"ODUYA'S IDEA",960,100,70,'big',INK); battery(c,330,480,1.0,.1,0,t,lab='BAY 2'); bad=on(t,'wires2')
    for i,(n,y,o) in enumerate([(4,240,.34),(2,480,.62),(0,720,.80)]):
        L=itt("All right. Here's what"); k=ease((t-L['t0']-(L['t1']-L['t0'])*o)/.6); 
        if k>0: c.drawPath(path([(490,480),(800,480,900,y),(900+500*k,y)],False),stroke(CO if bad else '3F6FB8',18)); icon(c,n,1440,y,78,CO if bad else '3F6FB8',k); txt(c,['LAMP','CAMERA','HATCH MOTOR'][i],1550,y+20,56,'cb',INK,'l')
    if bad and t>EV['wires2']+3.4: label(c,'SWAP THE BATTERY',960,860,70,INK,AM)
def s_clock4(c,t,st):
    u=t-st; bg(c,'hallb',1.1); battery(c,480,480,1.15,.98 if not on(t,'clock_run') else max(.07,.98-.24*(t-EV['clock_run'])),0 if not on(t,'clock_run') else min(1,(t-EV['clock_run'])/3.6),t)
    v=min(4,(t-EV['clock_run'])/3.5*4) if on(t,'clock_run') else 0; plate(c,850,250,860,430,INK,.96,40,AM); s=int(v*60); txt(c,f'{s//60}:{s%60:02}',1280,540,260,'big',CO if v>=4 else CR); txt(c,'SINCE THE SWAP',1280,640,54,'cb',AM); frost(c,.5*v/4)
def s_swapdiag(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'WHAT THE TEST TOLD THEM',1000,110,54,'big',INK); c.drawRect(skia.Rect.MakeLTRB(960,170,1920,900),fill('BFE6F8')); c.drawRect(skia.Rect.MakeLTRB(0,170,960,900),fill('FFE2B0')); txt(c,'WARM SIDE',480,240,56,'cb','B5662A'); txt(c,'OUTER WALL',1440,240,56,'cb','2F6F9E')
    k=ease((u-1.6)/2.2); battery(c,480+960*k,540,1.05,.98-.9*ease((u-3.6)/2.2),ease((u-3.4)/2),t); 
    if u>5.8: label(c,'THE PLACE IS THE PROBLEM',960,860,64,CO)
def s_handwall(c,t,st):
    u=t-st; bg(c,'coldw',1.2); frost(c,.9); k=ease((u-1.8)/1.4); x=300+k*560
    with at(c,x,560,2.1,8):
        rr(c,-520,-60,470,130,40,fill(CH['oduya']['c'])); rr(c,-80,-66,40,142,14,fill('BFEDE6')); rr(c,-50,-56,150,120,40,fill('6B3F2A'))
        for i in range(4): rr(c,70,-62+i*31,120-abs(i-1.4)*14,26,13,fill('6B3F2A'))
        with at(c,10,-50,1,-50): rr(c,0,-16,90,32,16,fill('6B3F2A'))
    if k>=1:
        for i in range(8): a=i*math.pi/4; q=min(1,(u-3.2)/.5); flake(c,1080+math.cos(a)*230*q,540+math.sin(a)*230*q,46,'FFFFFF',1,7)
def s_recap(c,t,st):
    bg(c,'navy'); L=[('rc_a',0,'STIFF SEAL'),('rc_b',1,'WET WALL'),('rc_b2',2,'FOGGY LENS'),('rc_c',3,'WEAK BATTERY'),('rc_d',4,'SAD BASIL')]
    txt(c,'ONE WORD ADDED:',960,150,76,'big',CR); 
    for i,(e,n,s) in enumerate(L):
        x=250+i*355; t0=EV[e] if e!='rc_b2' else itt('The wall was cold, so')['t0']+4.6; k=pr(t,t0,.4,.3)
        with at(c,x,500): rr(c,-160,-250,320,520,28,fill(mix('31447A','CDEEFF',k))); icon(c,n,0,-90,88,mix('6A7AA8','2F86C0',k)); txt(c,s.split(' ')[1],0,66,60,'cb',mix('FFFFFF',INK,k)); 
        if k>0: slam(c,'COLD',x,670,84,k,'2F86C0'); flake(c,x+110,290,34,'FFFFFF',k)
def s_jacket(c,t,st):
    bg(c,'nightb',1.1); u=t-st; who(c,'oduya',960,760,1.35,t,(0,.2),'smile',gest=0); battery(c,960,800,.62,.1+.5*min(1,u/9),.6*max(0,1-u/8),t,lab=' '); 
    for q in(-1,1): 
        arm(c,960+q*285,780,960+q*330,960,960+q*60,900,CH['oduya']['c'],CH['oduya']['skin'],88)
    for i in range(4): k=(u*.5+i*.25)%1; txt(c,'~',730+i*150,560-k*170,90,'big','FF9A5C',a=(1-k)*.8)
    plate(c,1450,180,370,230,INK,.95,20,AM); v=min(10,u/8*10); txt(c,f'{int(v)}:{int(v*60)%60:02}',1635,310,110,'big',CR); txt(c,'MINUTES',1635,375,46,'cb',AM); circ(c,120,190,14,fill(CO)); txt(c,'NINE IS RECORDING',150,206,44,'cb','FFFFFF','l')
def s_jackettest(c,t,st):
    bg(c,'hall',1.12); k=ease((t-EV['jt2']+1.0)/1.0); battery(c,960,530,1.25,.08+.72*k,0,t); 
    if k>=1: label(c,'IT WAS ONLY COLD',960,100,72,'3F9B55')
def s_thermo(c,t,st):
    n={'th1':4,'th2':4,'th4':2,'th5':1,'th6':.5}; k=[x for x in n if abs(EV[x]-st)<.01][0]; v=n[k]; u=t-st; bg(c,'ice'); frost(c,.7)
    with at(c,480,470):
        rr(c,-70,-360,140,620,70,fill('FFFFFF')); rr(c,-70,-360,140,620,70,stroke(NV,12)); circ(c,0,290,110,fill('FFFFFF')); circ(c,0,290,110,stroke(NV,12)); circ(c,0,290,82,fill(CO)); y=180-v*90; rr(c,-30,y,60,290-y,20,fill(CO))
        for i in range(6): Y=180-i*90; line(c,80,Y,130,Y,stroke(NV,8)); txt(c,str(i),150,Y+20,56,'big',CO if i==0 else NV,'l')
    if k=='th2':
        q=ease((u-3.6)/1.6); rr(c,900,330,860,200,20,fill('8C9BB8')); rr(c,900,360,860,140,10,fill(mix('58B9EE','E8F8FF',q))); txt(c,'WATER' if q<.5 else 'ICE',1330,455,90,'big','FFFFFF' if q<.5 else '2F86C0'); 
        if q>.9: c.drawPath(path([(1280,310),(1330,350),(1300,390),(1360,440),(1320,480),(1370,550)],False),stroke(INK,16)); label(c,'BURST PIPE',1330,640,72,CO)
        else: label(c,'WATER PIPE',1330,640,72,NV)
        if on(t,'th3'): 
            z=pr(t,'th3',.4); plate(c,950,690,760,200,INK,z,26,AM); txt(c,'80:00' if True else '',1330,840,150,'big',AM,a=z)
    else:
        txt(c,{'th1':'4°','th4':'2°','th5':'1°','th6':'0.5°'}[k],1300,500,340,'big',NV); txt(c,{'th1':'DOWN 1° EVERY 20 MINUTES','th4':'40 MINUTES LEFT','th5':'20 MINUTES LEFT','th6':'AND HOLDING'}[k],1300,650,72,'cb','3F9B55' if k=='th6' else CO)
def s_feelwall(c,t,st):
    u=t-st; bg(c,'cream'); txt(c,'WHERE DOES THE COLD START?',1000,170,56,'big',INK); cd=EV['fw3'] if on(t,'fw3') else 1e9; X0=760; q=itt('Warm. Warm'); D=q['t1']-q['t0']; k=0 if t<EV['fw2'] else min(1,(t-EV['fw2'])/D); seen=k*.999
    c.drawRect(skia.Rect.MakeLTRB(0,250,1920,620),fill('FFD9A0')); c.drawRect(skia.Rect.MakeLTRB(X0,250,1920,620),fill(mix('FFD9A0','A9DDF8',pr(t,EV['fw2']+D*.75,.6)))); line(c,0,620,1920,620,stroke('8C9BB8',18)); line(c,0,250,1920,250,stroke('8C9BB8',18))
    for i in range(4):
        x=170+i*190+(60 if i==3 else 0); z=pr(t,EV['fw2']+D*i/4,.2); 
        if z>0: circ(c,x,420,40*pop(z),fill(CO if i<3 else '2F86C0')); label(c,'WARM' if i<3 else 'COLD',x,340,46,CO if i<3 else '2F86C0')
    if on(t,'fw3'):
        z=pr(t,'fw3',2.2,1.4); line(c,X0+80,520,X0+80+960*z,520,stroke('2F86C0',22)); [icon(c,i,960+i*200,420,44,'2F86C0',max(0,min(1,(z*5-i)))) for i in range(5)]
    hx=60+min(1,u/6)*100+k*650 if not on(t,'fw3') else 810; hx+=10; arm(c,hx+70,960,hx+150,720,hx+40,470,CH['finn']['c'],CH['finn']['skin'],60); who(c,'finn',hx-70,1030,.95,t,(1,-.6),gest=0)
def loopdraw(c,t,flow=1,shade=0,cold=0,phase=None):
    c.drawRect(skia.Rect.MakeLTRB(0,0,1920,1080),fill('0D1536')); r=random.Random(3); [circ(c,r.random()*1920,560+r.random()*520,2,fill('FFFFFF',.8)) for _ in range(120)]
    c.drawRect(skia.Rect.MakeLTRB(0,0,1920,560),fill('EFE4CD')); c.drawRect(skia.Rect.MakeLTRB(0,545,1920,585),fill('8C9BB8')); txt(c,'INSIDE',1780,520,50,'cb','9A8B6C'); txt(c,'OUTSIDE',1780,640,50,'cb','8FA2D0')
    rr(c,110,170,330,300,26,fill('E0714A')); txt(c,'MACHINES',275,330,58,'cb','FFFFFF'); [txt(c,'~',190+i*85,150-((t*40+i*17)%40),70,'big','FF9A5C') for i in range(3)]
    P_=[(440,400),(560,400),(560,760),(900,760),(900,470),(1700,470),(1700,220),(440,220)]; pp=path(P_,False); wc=mix('FFA05C','6FC7F0',cold)
    c.drawPath(pp,stroke('46557F',58)); c.drawPath(pp,stroke(wc,40)); 
    L=[(math.hypot(P_[i+1][0]-P_[i][0],P_[i+1][1]-P_[i][1])) for i in range(len(P_)-1)]; TT=sum(L); ph=(phase if phase is not None else t*160*flow)
    for k in range(26):
        d=(k*TT/26+ph)%TT; i=0
        while d>L[i]: d-=L[i]; i+=1
        x=P_[i][0]+(P_[i+1][0]-P_[i][0])*d/L[i]; y=P_[i][1]+(P_[i+1][1]-P_[i][1])*d/L[i]; circ(c,x,y,11,fill('FFFFFF',.9))
    circ(c,440,300,64,fill(NV)); a=t*6*flow; [line(c,440,300,440+math.cos(a+i*2.09)*46,300+math.sin(a+i*2.09)*46,stroke('FFFFFF',14)) for i in range(3)]; txt(c,'PUMP',440,400+20,0.1,'cb')
    # sun
    circ(c,220,900,110,fill('FFD24A')); circ(c,220,900,160,fill('FFD24A',.25)); 
    for i in range(4):
        x0,y0=320,870-i*16; x1,y1=560+i*95,790; e=1 if not shade else .52; line(c,x0,y0,x0+(x1-x0)*e,y0+(y1-y0)*e,stroke('FFD24A',12,.8))
    if shade: 
        with at(c,560,850,1,-18): rr(c,-190*0-120,-20,440,40,8,fill('C9D2E4')); 
        label(c,'LOOSE PANEL',760,900,48,CO)
def s_loop(c,t,st):
    k=[x for x in('loop1','loop3','loop5') if abs(EV[x]-st)<.01][0]; u=t-st
    if k=='loop1':
        loopdraw(c,t); label(c,'WALL LOOP',1300,120,66,NV,AM)
        if on(t,'loop2'): label(c,'SUNLIT STRETCH',860,860,58,AM,INK,pr(t,'loop2',.4,.6)); rr(c,520,700,420,120,40,stroke(AM,8,.5+.5*math.sin(t*5)))
    elif k=='loop3':
        q=ease((u-1)/4); loopdraw(c,t,0,1,q,160*(1.6*(1-math.exp(-u/1.6)))); label(c,'COLD AND THICK',1300,120,66,'2F86C0',a=q)
        if on(t,'loop4'): [flake(c,960+i*170,560,44,'2F86C0',1,7) for i in range(5)]
        if u>5.4 and t<EV['loop4']: circle3(c,['COLDER','THICKER','SLOWER'],'2F86C0',t,min(1,(u-5.4)/.4))
    else:
        q=ease(u/4); loopdraw(c,t,1,0,1-q,60*u*u*.6+40*u); circle3(c,['WARMER','THINNER','FASTER'],CO,t,pr(t,st,.4,2))
def circle3(c,L,cc,t,a):
    if a<=0: return
    cx,cy=1300,345
    rr(c,cx-330,cy-90,660,290,30,fill('FFFFFF',.95*a)); 
    for i,s in enumerate(L): x=cx-200+i*200; z=1.08 if int(t*1.6)%3==i else 1; txt(c,s,x,cy+66,46*z,'cb',cc if z>1 else INK,a=a); i<2 and txt(c,'>',x+100,cy+66,46,'cb','9A8B6C',a=a)
    c.drawPath(path([(cx+200,cy+95),(cx+200,cy+150),(cx-200,cy+150),(cx-200,cy+95)],False),stroke(cc,10,a)); c.drawPath(path([(cx-224,cy+104),(cx-176,cy+104),(cx-200,cy+76)]),fill(cc,a))
def s_pump(c,t,st):
    u=t-st; bg(c,'hallb',1.1); sp=min(1,u/2.4)
    with at(c,560,470,1,math.sin(t*50)*1.2*sp): circ(c,0,0,260,fill('24345F')); circ(c,0,0,215,fill('C9D2E4')); a=u*u*4 if u<2.6 else 27+(u-2.6)*20.8; [c.drawPath(path([(0,0),(math.cos(a+i*1.257)*190-math.sin(a+i*1.257)*60,math.sin(a+i*1.257)*190+math.cos(a+i*1.257)*60),(math.cos(a+i*1.257)*190,math.sin(a+i*1.257)*190)]),fill(CO)) for i in range(5)]; circ(c,0,0,48,fill('24345F'))
    for i,(n,v,s,cc) in enumerate([('PUMP',.5+.5*sp,f'{int(100+100*sp)}%',CO),('FLOW',.03,'1%','2F86C0')]): y=330+i*260; txt(c,n,930,y,64,'cb','FFFFFF','l'); rr(c,930,y+24,760,80,16,fill(INK)); rr(c,930,y+24,760*v,80,16,fill(cc)); txt(c,s,1690,y,80,'big',AM,'r')
def suitbig(c,w,t,x=960,y=900,s=1.35,look=(0,0),mood=None):
    eng.SUIT[0]=dict(oduya=CO,finn=AM)[w]
    try:
        mo,wd,m,tk,g=st8(t,w); q=0 if w=='oduya' else 2
        with at(c,x+math.sin(t*.5+q)*14,y+math.sin(t*.7+q)*16,1,math.sin(t*.4+q)*3):
            with at(c,0,0,s): rr(c,-190,-160,380,640,60,fill('AEB6C6')); circ(c,0,-238,226,fill('DDE3EC')); circ(c,0,-238,204,fill('18224A'))
            char(c,w,0,0,s,t,mo,wd,mood or m,look,tk,0)
            with at(c,0,0,s):
                rr(c,-150,-70,300,52,24,fill('C9CFD8')); circ(c,0,-238,204,stroke('F3F5F9',24)); circ(c,0,-238,190,fill('9FD8FF',.10)); c.drawArc(skia.Rect.MakeLTRB(-160,-400,160,-80),200,60,False,stroke('FFFFFF',16,.75)); circ(c,-190,-330,20,fill('FFE9A0' if int(t)%7 else 'FFFFFF'))
    finally: eng.SUIT[0]=None
def s_helmet(c,t,st,w):
    q=1 if w=='oduya' else -1; bg(c,'spaceb' if False else 'space',1.15,-q*80,-60); 
    if t<EV['sp1']: bg(c,'coldb')
    suitbig(c,w,t,960-q*180,890,1.45,(q*.5,0)); 
    if st>EV['sp2'] : 
        with at(c,960+q*640,420,.55,q*10): rr(c,-40,-600,300,1400,30,fill('C9D2E4')); [rr(c,-20,-560+i*230,260,200,20,fill('E9EDF4')) for i in range(6)]
def person(c,w,x,y,s,t,rot=0,reach=(1,0)):
    d=CH[w]; q=dict(oduya=CO,finn=AM)[w]
    with at(c,x,y+math.sin(t*.9)*6,s,rot+math.sin(t*.7)*3):
        rr(c,-62,-60,124,170,30,fill('AEB6C6')); 
        for z in(-1,1): line(c,z*30,100,z*40,190+z*8,stroke('EEF1F5',44)); line(c,z*40,190+z*8,z*44,236+z*8,stroke('EEF1F5',44)); rr(c,z*44-26,232+z*8,52,34,12,fill(q)); 
        rr(c,-56,-50,112,170,36,fill('FFFFFF')); rr(c,-56,40,112,18,0,fill(q)); rr(c,-26,-20,52,36,6,fill('24345F'))
        ax,ay=reach; 
        for z in(-1,1): X0,Y0=z*52,-24; X1,Y1=X0+ax*110,Y0+ay*110+z*14; line(c,X0,Y0,X1,Y1,stroke('EEF1F5',38)); circ(c,X1,Y1,22,fill(q))
        circ(c,0,-104,74,fill('EEF1F5')); oval(c,8 if ax>=0 else -8,-102,56,52,fill('18224A')); oval(c,8 if ax>=0 else -8,-98,40,42,fill(d['skin'])); [circ(c,(8 if ax>=0 else -8)+z*15+3*ax,-102,5,fill(INK)) for z in(-1,1)]; c.drawArc(skia.Rect.MakeLTRB(-60,-160,64,-40),200,50,False,stroke('FFFFFF',7,.8))
HX,HY=700,420
def hull(c,t,ang,sun=0,strap=0,ice=None,moon=True):
    """ang 1 = panel lying across the pipe, 0 = open"""
    c.drawRect(skia.Rect.MakeLTRB(0,0,1920,250),fill('E3DCCE',1,lin((0,0),(0,250),[col('8F8AA0'),col('F3ECDD')]))); 
    for i in range(8): rr(c,20+i*245,24,225,200,16,stroke('A9A294',6)); [circ(c,40+i*245+k*185,44,6,fill('8F8876')) for k in(0,1)]
    line(c,0,250,1920,250,stroke('6F7488',10)); line(c,0,215,1920,215,stroke(AM,14)); [line(c,90+i*250,215,90+i*250,250,stroke(dk(AM,.3),10)) for i in range(8)]
    I=ang if ice is None else ice; wc=mix('FFA05C','8FD0F0',I); p=path([(560,240),(560,470),(1360,470),(1360,240)],False); c.drawPath(p,stroke('46557F',66)); c.drawPath(p,stroke(wc,46)); c.drawPath(p,stroke('FFFFFF',8,.4))
    if I>0:
        r=random.Random(5)
        for i in range(34): x=600+i*22; circ(c,x,470+r.uniform(-34,34),r.uniform(16,34)*I,fill('EAF8FF',.95))
        for i in range(9): c.drawPath(path([(640+i*80,490),(666+i*80,490),(652+i*80,490+(40+r.random()*46)*I)]),fill('D5F1FF'))
    if sun>0: c.drawPath(path([(1920,1080),(1920,560),(1370,430),(570,430),(900,1080)]),fill('FFD24A',.22*sun))
    with at(c,HX-60,HY-90,1,-(1-ang)*74): 
        rr(c,-20,-20,860,190,16,fill('27408A',.97)); rr(c,-20,-20,860,190,16,stroke('DDE3F0',12)); [line(c,80+i*105,-14,80+i*105,164,stroke('7FA0E8',5)) for i in range(7)]; line(c,-14,75,834,75,stroke('7FA0E8',5))
    circ(c,HX-60,HY-90,34,fill('DDE3F0')); circ(c,HX-60,HY-90,16,fill('55617F'))
    if strap>0:
        with at(c,HX-10,HY-60,strap,24): [rr(c,-60,-40+i*28,130,30,6,fill(CO if i%2==0 else dk(CO,.2))) for i in range(3)]
def s_space(c,t,st):
    u=t-st; bg(c,'space',1.02+u*.003); k=[x for x in('sp1','clip1','sp2','push','spring','wedge') if abs(EV[x]-st)<.01][0]
    if k=='sp1': 
        with at(c,960,150,1.5): extstation(c,0,0,1,t)
        line(c,900,470,640,640,stroke('DDE3F0',5)); line(c,1000,470,1250,600,stroke('DDE3F0',5)); person(c,'finn',620,640+u*6,.95,t,-12,(.8,-.6)); person(c,'oduya',1290,590,.95,t,10,(-.8,-.5))
    elif k=='clip1':
        line(c,0,470,1920,470,stroke('B07A1E',64)); line(c,0,462,1920,462,stroke(AM,44)); [line(c,180+i*520,470,180+i*520,0,stroke('8C9BB8',50)) for i in range(4)]
        q=ease((u-.5)/.7); y=640-150*q; x=960; c.drawArc(skia.Rect.MakeLTRB(x-90,y-130,x+90,y+130),0,360,False,stroke('EEF1F5',30)); line(c,x,y+130,x-200,1080,stroke(CO,30)); 
        if q<1: circ(c,x+120,y+110,70,fill('EEF1F5'))
        else: label(c,'CLICK',1300,330,96,GR_,INK,min(1,(u-1.2)/.2))
    else:
        a=1; s=0; sn=0; ic=1; px=-1
        if k=='push': a=1-.8*ease((u-.6)/3.6); sn=1-a
        elif k=='spring': a=.2+.75*ease((u-.2)/1.0)+.05*math.sin(u*14)*max(0,1-u/2); sn=max(0,1-a)
        elif k=='wedge': a=.95*(1-ease((u-.2)/1.5)); s=pop(min(1,max(0,(u-2.1)/.4))); sn=1-a; ic=1-.55*ease((u-2.6)/2.4)
        hull(c,t,a,sn,s,ic); ph=math.radians(-(1-a)*74); ex=HX-60+math.cos(ph)*620+math.sin(-ph)*170; ey=HY-90+math.sin(ph)*620+math.cos(ph)*170
        if k=='sp2': person(c,'finn',330,760,1.0,t,-10,(.7,-.7)); person(c,'oduya',1620,720,1.0,t,8,(-.6,-.7)); circ(c,HX-60,HY-90,70+8*math.sin(t*5),stroke(CO,10))
        else: person(c,'finn',ex-90 if k!='wedge' or u<1.6 else HX-150,max(420,min(800,ey+150)) if k!='wedge' or u<1.6 else 650,1.0,t,-6,(.5,-.9)); person(c,'oduya',1660,760,1.0,t,8,(-.6,-.6))
        if k=='wedge' and u>3.2: label(c,'IN THE SUN',1500,380,70,AM,INK,min(1,(u-3.2)/.3))
def s_airlock(c,t,st):
    u=t-st; bg(c,'coldb'); suitbig(c,'oduya',t,560,900,1.15,(1,0),'smile'); suitbig(c,'finn',t,1360,900,1.15,(-1,0),'worry'); k=ease((u-.4)/3); plate(c,660,60,600,110,INK,.95,20,AM); txt(c,'AIR OUT',700,138,60,'cb',CR,'l'); rr(c,930,96,300,40,20,fill('33457A')); rr(c,930,96,max(4,300*(1-k)),40,20,fill(IC))
def s_gauge(c,t,st):
    u=t-st; k=[x for x in('g1','g2','g3') if abs(EV[x]-st)<.01][0]; v={'g1':1,'g2':2,'g3':1}[k]
    if k=='g3' and on(t,'g4'):
        w=t-EV['g4']; v=1 if w<0 else [5,11,30][min(2,int(w/.75))]+(max(0,w-2.2)*14); v=min(96,v)
    bg(c,'navy'); cx,cy=960,620; c.drawArc(skia.Rect.MakeLTRB(cx-430,cy-430,cx+430,cy+430),180,180,False,stroke('46557F',90,1,False)); c.drawArc(skia.Rect.MakeLTRB(cx-430,cy-430,cx+430,cy+430),180,180*v/100,False,stroke(CO if v<20 else GR_,90,1,False)); a=math.pi*(1+v/100)+math.sin(t*9)*.006; line(c,cx,cy,cx+math.cos(a)*350,cy+math.sin(a)*350,stroke('FFFFFF',20)); circ(c,cx,cy,40,fill('FFFFFF')); txt(c,f'{int(v)}%',cx,cy+200,190,'big',CR); txt(c,'WALL LOOP FLOW',cx,130,70,'cb',AM)
    if k=='g3' and not on(t,'g4'): label(c,'IT WAS 1%',1480,730,64,CO)
def s_waiting(c,t,st):
    u=t-st; bg(c,'space',1.1+u*.004,0,-40); c.drawRect(skia.Rect.MakeLTRB(0,0,1920,170),fill('CFC8BA')); line(c,0,170,1920,170,stroke('6F7488',10)); line(c,0,140,1920,140,stroke(AM,14)); person(c,'finn',740,470,1.25,t,-4,(.1,-1.1)); person(c,'oduya',1180,480,1.25,t+2,5,(-.1,-1.1)); sp=spk(t)
    if sp and sp['who'] in('oduya','finn'): x=740 if sp['who']=='finn' else 1180; [c.drawArc(skia.Rect.MakeLTRB(x-120-i*26,220-i*26,x+120+i*26,460+i*26),-60 if x>900 else 180,60,False,stroke(CH[sp['who']]['c'],9,.4+.6*abs(math.sin(t*8+i)))) for i in range(2)]
def s_clearing(c,t,st):
    u=t-st; bg(c,'hallb',1.1); 
    for i in range(5): icon(c,i,360+i*300,450,110,CO if u<1.5+(4-i)*.35 else GR_); txt(c,['HATCH','DRIP','CAMERA','BATTERY','KEVIN'][i],360+i*300,650,56,'cb','FFFFFF')
def s_boltdiag(c,t,st):
    u=t-st; bg(c,'cream'); day=math.sin(u*1.6)>0; k=.5+.5*math.sin(u*1.6); c.drawRect(skia.Rect.MakeLTRB(0,0,1920,1080),fill(mix('9FC4E8','FFE2B0',k))); (circ(c,300,240,110,fill('FFC23A',k)),circ(c,300,240,110,fill('33457A',1-k)))
    w=1000+90*k; rr(c,960-w/2,470,w,120,16,fill(mix('6FA0D8','E0714A',k))); txt(c,'PANEL',960,552,72,'cb','FFFFFF'); label(c,'HOT: STRETCHES' if k>.5 else 'COLD: SHRINKS',1100,250,72,INK,AM if k>.5 else IC); lo=0 if not on(t,'bd2') else ease((t-EV['bd2']-.3)/2.4)
    for q in(-1,1):
        with at(c,960+q*(w/2-90),470-(lo*230 if q>0 else 0),1,(lo*400 if q>0 else 0)): rr(c,-22,0,44,170,6,fill('8C9BB8')); rr(c,-58,-44,116,54,10,fill('55617F')); [line(c,-22,40+i*30,22,52+i*30,stroke('55617F',6)) for i in range(4)]
    if not on(t,'bd2'): label(c,'16 TIMES A DAY',960,800,84,CO)
    else: label(c,f'{int(1+10*min(1,(t-EV["bd2"])/2))} YEARS',960,800,84,CO)
def s_reading(c,t,st):
    u=t-st; bg(c,'nightb',1.1); circ(c,960,500,620,fill('FFD98A',.18)); who(c,'oduya',560,850,1.25,t,(1,.3),'talk',gest=0); 
    for i in range(6): 
        with at(c,1240+(i%2)*330,190+(i//2)*230+math.sin(t+i)*8,1,-6+i*3): rr(c,-150,-90,300,180,12,fill(CR)); rr(c,-150,-90,300,40,12,fill(CO)); txt(c,'WET WALL',0,0,44,'cb',INK); txt(c,['Wiped it.','Wiped it.','Wiped it.','Wiped it again.','Wiped it.','Wiped it.'][i],0,58,44,'b','2F4FA0')
def s_mapend(c,t,st):
    stmap(c,t,5,1,.6)
    if not on(t,'mpe2'): label(c,'WHAT DO THEY SHARE?',960,300,84,INK,AM,pr(t,st,.4,5.0))
    else:
        L=itt('The same wall'); [label(c,s,460+i*500,485,60,INK,AM,pr(t,L['t0']+(L['t1']-L['t0'])*[.02,.17,.32][i],.3)) for i,s in enumerate(['THE SAME WALL','THE SAME HOUR','THE SAME SUPPLIER'])]
def s_knock(c,t,st):
    u=t-st; bg(c,'hall',1.05); hatch(c,960,480,1.25,t,0,0); c.save(); p=skia.Path(); p.addCircle(960,405,74); c.clipPath(p,skia.ClipOp.kIntersect,True); c.drawPaint(fill('0A1030')); eng.SUIT[0]=AM; mo,wd,m,tk,g=st8(t,'finn'); char(c,'finn',960,505,.46,t,mo,wd,'shock' if on(t,'knock2') else 'smile',(0,0),tk,0); eng.SUIT[0]=None; c.restore(); circ(c,960,405,74,stroke('FFFFFF',7,.5))
    for i,o in enumerate((.3,.7,1.1,1.9,2.2)):
        if o<u<o+.35: slam(c,'KNOCK',[520,1420,600,1380,540][i],[260,300,640,680,420][i],90,(u-o)/.15,AM)
def s_end(c,t,st):
    u=t-st; bg(c,'space',1.1); extstation(c,960,210,.55,t); slam(c,'WHICH FAULT GAVE IT AWAY FOR YOU?',960,470,66,(u-.2)/.35,AM); who(c,'oduya',270,930,1.0,t,(1,0),'smile'); who(c,'finn',1650,930,1.0,t,(-1,0),'smile'); plate(c,520,600,880,330,INK,.95,24,TE)
    for i,l in enumerate(['An original story. Orbit Repair Live.','Everything here was drawn, animated and scored','for this video. Station Nine is fictional.','All the voices are synthetic.','Kevin is doing fine.']): txt(c,l,960,665+i*56,42,'cs',CR if i==0 else 'C3D0F5')
F={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
def frame(c,t,fi):
    i=max(0,bisect.bisect_right(SHT,t+1e-6)-1); st,s=SH[i]; F[s[0]](c,t,st,*s[1:]); 
    if s[0] not in('title','end'): hud(c,t)
    caption(c,t)
    if t>TOT-.8: c.drawPaint(fill('000000',(t-TOT+.8)/.8))
