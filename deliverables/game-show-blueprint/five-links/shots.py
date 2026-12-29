from eng import *
import pickle
IT,SH,EV,SE,TOT,MO,WD,CP=pickle.load(open('tl.pkl','rb'))
# ---- game state (checked by check.py) ----
R=dict(juno=[8,10,3,10,8],baxter=[10,8,7,4,8],wren=[7,9,7,7,6],mags=[9,9,9,10,1],theo=[1,7,5],otis=[1,10,3])
FG=dict(juno=[8,7,6,7,8],baxter=[10,6,7,5,8],wren=[7,7,7,7,7],mags=[6,7,7,7,6])
F4=['juno','mags','baxter','wren']
RN=['SHELF','FLASH','SHAKE','VAULT','FUSE']
def tot(w,n): return sum(R[w][:n])
def e(n): return EV[n]
def pr(t,n,d=.5,o=0): return max(0,min(1,(t-EV[n]-o)/d))
def spk(t):
    for i in IT:
        if i['t0']-.02<=t<i['t1']: return i
    return None
def cur(t):
    L=None
    for i in IT:
        if i['t0']<=t+.02: L=i
        else: break
    return L
_M={}
def who(c,w,x,y,s,t,look=(0,0),gest=None,mood=None,flip=False,arms=True):
    sp=spk(t); f=min(len(MO)-1,int(t*30+.5)); tk=sp is not None and sp['who']==w
    m=mood
    if m is None:
        m='flat' if w=='wren' else 'smile'
        cu=cur(t)
        if cu and cu['who']==w and t<cu['t1']+1.2: m=cu['mood']
    g=0
    if gest is None and tk and w!='wren': g=.55+.45*math.sin(sp['t0']*3+(t-sp['t0'])*1.1); g*=min(1,(t-sp['t0'])/.35)*min(1,(sp['t1']+.0-t)/.3+.0)
    elif gest: g=gest
    char(c,w,x,y,s,t,MO[f] if tk else 0,WD[f],m,look,tk,g,flip,arms)
def slam(c,s,x,y,size,k,color='FFFFFF',f='big',al='c',shadow=True):
    if k<=0: return
    z=pop(k)
    with at(c,x,y,max(.01,z)):
        if shadow: txt(c,s,5,size*.36+6,size,f,'1A1016',al,.55)
        txt(c,s,0,size*.36,size,f,color,al)
def plate(c,x,y,w,h,colr='2A1A22',a=.94,r=14,edge=None):
    rr(c,x+7,y+9,w,h,r,fill('0A0508',.35)); rr(c,x,y,w,h,r,fill(colr,a))
    if edge: rr(c,x+3,y+3,w-6,h-6,r-3,stroke(edge,5))
def token(c,w,x,y,r=34,t=0,ring=True):
    c.save(); p=skia.Path(); p.addCircle(x,y,r); 
    circ(c,x,y,r+5,fill(CH[w]['c'])); circ(c,x,y,r,fill('123B44')); c.clipPath(p,skia.ClipOp.kIntersect,True)
    char(c,w,x,y+r*(1.62 if w!='mags' else 1.72),r/(158 if w!='mags' else 180),t=0,mood='smile' if w!='wren' else 'flat',arms=False); c.restore()
# ---- rounds progress ----
BDS=['bd1','bd2','bd3','bd4','bd5']
def done(t): return sum(1 for b in BDS if t>=EV[b]+1.2)
def alive(t): return F4 if t>=EV['cut']+1.5 else PL
def hud(c,t):
    n=done(t)
    if n==0 or t>EV['bmin']: return
    P_=sorted(alive(t),key=lambda w:(-tot(w,n),PL.index(w))); w=236; x0=960-len(P_)*w/2
    plate(c,x0-18,14,len(P_)*w+36,66,'1D1219',.86,33)
    for i,p in enumerate(P_):
        x=x0+i*w; token(c,p,x+34,47,24); nw=txt(c,CH[p]['name'],x+66,60,37,'cb','F3E6CF','l'); txt(c,str(tot(p,n)),x+76+nw,61,37,'big',CH[p]['c'],'l')
def caption(c,t):
    for a,b,w,x in CP:
        if a<=t<b:
            sz=47; ws=tw(x,sz,'b'); lines=[x]
            if ws>1240:
                h=len(x)//2; q=min((i for i,ch in enumerate(x) if ch==' '),key=lambda i:abs(i-h)); lines=[x[:q],x[q+1:]]
            ws=max(tw(l,sz,'b') for l in lines); hh=62*len(lines)+22; y=1040-hh
            nm=CH[w]['name'].upper(); nw=tw(nm,30,'cb')+34
            rr(c,960-ws/2-34,y,ws+68,hh,16,fill('150D12',.88))
            rr(c,960-ws/2-34,y-36,nw,42,9,fill(CH[w]['c'])); txt(c,nm,960-ws/2-17,y-5,30,'cb','1A1016','l')
            for i,l in enumerate(lines): txt(c,l,960,y+58+i*62,sz,'b','FFFFFF')
            return
# ================= SHOTS =================
def s_close(c,t,st,w):
    u=t-st; z=1.06+u*.006; i=(hash_(w)+int(st*10))%3; dx=[-160,0,150][i]
    bg(c,'stageb',z,dx*.5,0)
    n=done(t); reveal=t>EV['bmin']
    if w in PL and n>0 :
        ks=FG[w] if t>EV['hang'] and w in FG else R[w][:n]
        cx=960+(560 if dx<=0 else -600)
        rr(c,cx-120,96,300,70+len(ks)*103,24,fill('0E2429',.6)); chain(c,cx,112,ks,1.12,labels=True,sway=math.sin(t*1.2)*.6,hi=[ks.index(min(ks))] if reveal else None)
    who(c,w,960+dx*.55,790,1.42+u*.008,t)
def hash_(w): return list(CH).index(w)
def podium(c,x,y,w,s,t,score):
    with at(c,x,y,s):
        c.drawPath(path([(-190,0),(190,0),(160,420),(-160,420)]),fill(CH[w]['c'],1,lin((-190,0),(190,0),[col(lt(CH[w]['c'],.2)),col(CH[w]['c']),col(dk(CH[w]['c'],.35))])))
        rr(c,-206,-22,412,40,12,fill('F3E6CF')); rr(c,-120,56,240,130,16,fill('1D1219')); 
        txt(c,str(score) if score is not None else '-',0,154,92,'big','FFE9A8'); txt(c,CH[w]['name'].upper(),0,256,58,'cb','1A1016')
def s_wide(c,t,st):
    u=t-st; c.save(); z=1.0+u*.006; c.translate(960,540); c.scale(z,z); c.translate(-960,-540); bg(c,'stage')
    n=done(t); who(c,'ellis',215,760,.72,t,look=(1,0))
    P_=alive(t)
    for i,w in enumerate(P_):
        x=530+i*245 if len(P_)==6 else 640+i*330; k=pop(min(1,max(0,(u-.2-i*.08)/.4)))
        who(c,w,x,650+(1-k)*500,.52,t,look=(-1,0)); podium(c,x,715+(1-k)*500,w,.56,t,tot(w,n) if n else 0)
    c.restore()
def s_teaser(c,t,st):
    bg(c,'shopb'); u=t-st
    for i,(w,x) in enumerate(zip(['baxter','mags','juno','wren'],[330,750,1170,1590])):
        sw=math.sin(t*1.5+i)*8; sh=math.sin(t*40)*min(1,max(0,(u-4.6)))*4
        bot=chain(c,x+sh,-60,[6]*5,1.35,sway=math.sin(t*1.3+i)*.7); weight(c,bot[0],bot[1]+58,'?',1.25,CH[w]['c'],True)
    k=ease((t-EV['teaser2'])/.6)
    if k>0:
        c.drawPaint(fill('0A0508',.62*k)); slam(c,'CAN YOU SEE IT COMING?',960,470,120,(t-EV['teaser2'])/.5,'FFE9A8')
def s_title(c,t,st):
    u=t-st; bg(c,'stage',1.0+u*.012)
    trophy(c,960,300+(1-pop(min(1,u/.6)))*-700,.95)
    for i,ch in enumerate('FIVE'): slam(c,ch,590+i*245+(20 if i==3 else 0),560,230,(u-.5-i*.1)/.35,'FFF1D0')
    for i,ch in enumerate('LINKS'): slam(c,ch,500+i*230,790,230,(u-.95-i*.1)/.35,CH[PL[i]]['c'])
    k=(u-1.9)/.4
    if k>0: plate(c,560,925,800,78,'1D1219',.95*min(1,k),39); txt(c,'6 PLAYERS   5 ROUNDS   1 SEALED RULE',960,980,48,'cb','FFE9A8',a=min(1,k))
def s_trophy(c,t,st):
    u=t-st; bg(c,'stageb',1.1)
    for i in range(16):
        a=i*math.pi/8+u*.12; c.drawPath(path([(960,440),(960+math.cos(a)*1300,440+math.sin(a)*1300),(960+math.cos(a+.16)*1300,440+math.sin(a+.16)*1300)]),fill('FFE9A8',.10))
    trophy(c,960,500-(1-eout(u/.6))*200,1.9+u*.02)
def s_howlink(c,t,st):
    u=t-st; bg(c,'shopb'); plate(c,130,150,820,640,'1D1219',.9,20,'F2AE2E'); txt(c,'SCOREBOARD',540,240,64,'cb','F2AE2E')
    ks=[1,4,7,10]
    for i,k in enumerate(ks):
        a=ease((u-.4-i*.9)/.4); y=350+i*110
        if a>0:
            txt(c,f'{k} KILO'+('S' if k>1 else ''),230,y,76,'big','FFF1D0','l',a); line(c,640,y-26,640+a*250,y-26,stroke('F2AE2E',8)); 
            gl=max(0,1-(u-.8-i*.9)/1.6); 
            linkring(c,1090+i*205,470,k,1.45,glow=min(1,max(0,gl)) if u>.8+i*.9 else 0) if u>.6+i*.9 else None
            if u>.6+i*.9: txt(c,str(k),1090+i*205,680,80,'big','FFE9A8')
def s_howcut(c,t,st):
    u=t-st; bg(c,'stageb'); 
    for i in range(5):
        k=pop(min(1,max(0,(u-.1-i*.12)/.35))); x=360+i*300
        if k>0:
            with at(c,x,330,k): circ(c,0,0,96,fill('1D1219')); circ(c,0,0,96,stroke('F2AE2E',8)); txt(c,str(i+1),0,40,110,'big','FFF1D0')
        if i<4: line(c,x+110,330,x+110+80*min(1,max(0,(u-.3-i*.12)/.3)),330,stroke('F2AE2E',10))
    k=ease((u-1.2)/.4); line(c,1110,190,1110,190+330*k,stroke('D9472F',12)); 
    out=ease((u-2.2)/.6)
    for i,w in enumerate(PL): 
        q=ease((u-.6)/.4); o=out if i>3 else 0
        token(c,w,410+i*220,640+o*60+(1-q)*500,80)
        if o>0: c.save(); circ(c,410+i*220,640+o*60,86,fill('0A0508',.6*o)); line(c,410+i*220-60*o,640,410+i*220+60*o,760,stroke('E2401F',16)); c.restore()
    if u>3.2: slam(c,'4 PLAY FOR THE TROPHY',760,850,64,(u-3.2)/.4,'FFE9A8')
def boxd(c,x,y,s,op=0,t=0):
    with at(c,x,y,s):
        if op>0:
            circ(c,0,-120,460,fill('FFE9A8',.8*op,rad((0,-120),460,[col('FFE9A8',.85*op),col('FFE9A8',0)])))
        with at(c,-230,-130,1,-108*op): rr(c,0,-64,460,70,10,fill('8A2C22')); rr(c,0,-64,460,18,8,fill('D9472F')); 
        rr(c,-230,-130,460,300,14,fill('D9472F',1,lin((0,-130),(0,170),[col('D9472F'),col('8A2C22')])))
        for q in(-1,1): rr(c,q*170-22,-130,44,300,0,fill('F0B434'))
        circ(c,0,0,62,fill('F0B434')); circ(c,0,0,62,stroke('A8681A',8)); circ(c,0,-10,14,fill('3A2228')); c.drawPath(path([(-9,-4),(9,-4),(15,32),(-15,32)]),fill('3A2228'))
        txt(c,'FINAL RULE',0,136,52,'big','FFF1D0')
def s_box(c,t,st):
    u=t-st; op=ease((t-EV['boxopen']-1.2)/.8) if EV['boxopen']<=t<EV['card1']+1 else 0
    if t>=EV['boxend']: op=0
    bg(c,'stageb',1.15); boxd(c,960,560,1.45+u*.012+math.sin(t*30)*.004*(1 if 0<t-EV['boxopen']<1.3 else 0),op,t)
    if op>0:
        k=pop(op); rr(c,960-150,560-190-330*k,300,210,10,fill('FFF6E0'))
def s_hint(c,t,st):
    u=t-st; bg(c,'stageb',1.1); c.drawPaint(fill('0A0508',.45))
    slam(c,'POINTS GET YOU TO THE FINAL.',960,350,92,u/.35,'FFF1D0'); slam(c,'THE CHAIN WINS IT.',960,560,128,(u-1.75)/.35,'F2AE2E')
def s_meet(c,t,st,w):
    u=t-st; cc=CH[w]['c']; c.drawPaint(fill(dk(cc,.35)))
    for i in range(18): c.drawPath(path([(1250,520),(1250+math.cos(i*math.pi/9+u*.05)*1700,520+math.sin(i*math.pi/9+u*.05)*1700),(1250+math.cos(i*math.pi/9+.17+u*.05)*1700,520+math.sin(i*math.pi/9+.17+u*.05)*1700)]),fill(cc,.55))
    k=eout(u/.4); who(c,w,1290+(1-k)*900,780,1.45+u*.008,t,look=(-.6,0))
    j=dict(juno=['FIXES','MOTORBIKES'],baxter=['RUNS','TWO GYMS'],mags=['CRUISE SHIP','CARD PLAYER'],theo=['STATISTICS','STUDENT'],otis=['NIGHT BUS','DRIVER, RETIRED'],wren=['CLOCK','RESTORER'])[w]
    slam(c,CH[w]['name'].upper(),110,330,190,(u-.1)/.4,'FFFFFF',al='l')
    for i,l in enumerate(j): 
        a=ease((u-.5-i*.15)/.3); txt(c,l,116+(1-a)*-200,520+i*100,96,'cb','1A1016','l',a)
def s_roundcard(c,t,st,n):
    u=t-st; cc=['D9472F','2A6FA8','5E8F2F','7A3F8F','C5531E'][n-1]; k=eout(u/.35)
    bg(c,'stage'); c.drawPath(path([(-400,0),(-400+2700*k,0),(-700+2700*k,1080),(-700,1080)]),fill(cc)); 
    for i in range(7): c.drawPath(path([(i*360-200-u*50,1080),(i*360+100-u*50,0),(i*360+190-u*50,0),(i*360-110-u*50,1080)]),fill('FFFFFF',.06*k))
    nm=['THE CROWDED SHELF','THE FLASH','THE HANDSHAKE','THE HONEST VAULTS','THE FUSE'][n-1]
    slam(c,f'ROUND {n}',960,350,120,(u-.2)/.35,'FFE9A8'); slam(c,nm,960,560,150 if len(nm)<14 else 126,(u-.4)/.35)
    for i in range(5):
        x=760+i*100
        linkring(c,x,800,7,.62,tint='F0B434' if i<n else '4A3238')
CD=[]
def s_countdown(c,t,st,n,lab):
    u=t-st; bg(c,'stageb',1.1); r=max(0,n-u); num=math.ceil(r-.2) if r>.2 else 0; fr=(u)%1
    circ(c,960,470,260,fill('1D1219',.92)); c.drawArc(skia.Rect.MakeLTRB(720,230,1200,710),-90,360*min(1,r/n),False,stroke('F2AE2E',30))
    with at(c,960,470,1+.12*(1-ease(fr/.3))): txt(c,str(max(0,num)) if num else 'GO',0,95,260 if num else 170,'big','FFF1D0')
    txt(c,lab,960,860,72,'cb','FFFFFF')
PK1=dict(wren=7,juno=8,mags=9,baxter=10,theo=6,otis=6)
def s_shelf(c,t,st):
    bg(c,'shopb'); u=t-EV['shelf']
    txt(c,'THE CROWDED SHELF',960,190,72,'big','FFE9A8')
    for i in range(10):
        x=150+i*180; k=pop(min(1,max(0,(u-i*.05)/.35))) if st==EV['shelf'] else 1
        hot=False
        with at(c,x,560,max(.01,k)):
            rr(c,-82,-250,164,310,12,fill('1D1219',.82)); rr(c,-82,-250,164,310,12,stroke('8A5A3A',7))
            txt(c,str(i+1),0,190,90,'big','F2AE2E')
    rr(c,40,622,1840,34,6,fill('8A5A3A')); rr(c,40,650,1840,14,4,fill('4A2C22'))
    if t<EV['cd1']:
        v=t-EV['shelf_ex']
        if v>.8: # example
            if v<3.6: circ(c,150+3*180,520,52,fill('F3E6CF')); txt(c,'YOU',690,534,40,'cb','1A1016'); slam(c,'+4',690,360,70,(v-1.2)/.3,'9FE07A')
            else:
                for q in(-1,1): circ(c,690+q*36,520,40,fill('F3E6CF')); 
                txt(c,'YOU',654,532,30,'cb','1A1016'); txt(c,'?',726,534,40,'cb','1A1016'); slam(c,'1 EACH',690,360,50,(v-3.9)/.3,'FF8A6A')
    for w,n in PK1.items():
        q=pr(t,'pl_'+w,.45)
        if q>0:
            x=150+(n-1)*180; off=0
            if w=='theo': off=-38*pr(t,'pl_otis',.3)
            if w=='otis': off=38
            y=560-(1-eout(q))*600; rad_=62-20*(pr(t,'pl_otis',.3) if n==6 else 0)
            token(c,w,x+off,y+(5 if n==6 else 0),rad_)
            if n!=6 and q>=1: slam(c,f'+{n}',x,365,70,(t-EV['pl_'+w]-.5)/.3,'9FE07A')
    slam(c,'1 EACH',150+5*180,365,38,(t-EV['pl_otis']-.7)/.3,'FF8A6A')
FA=0
def s_forge1(c,t,st,a):
    u=t-st; bg(c,'shop'); 
    P_=PL
    for i,w in enumerate(P_):
        x=230+i*292; g=max(0,1-(u-.6-i*.12)/2); token(c,w,x,240,64); 
        linkring(c,x,480,R[w][0],1.45,glow=min(1,g)); txt(c,f"{R[w][0]} KG",x,720,64,'big','FFE9A8')
        sparks(c,x,400,u-.3-i*.12,i)
def sparks(c,x,y,u,seed,n=16,s=1):
    if u<0 or u>1: return
    r=random.Random(seed)
    for i in range(n):
        a=r.uniform(-math.pi,0); v=r.uniform(200,620)*s; px=x+math.cos(a)*v*u; py=y+math.sin(a)*v*u+700*u*u; line(c,px,py,px-math.cos(a)*18,py-math.sin(a)*18-u*20,stroke('FFD27A',5*(1-u)+1,1-u))
def s_board(c,t,st,n):
    u=t-st; bg(c,'stageb',1.05)
    allp=PL if n<=3 else F4
    P1=sorted(allp,key=lambda w:(-tot(w,n-1) if n>1 else 0,PL.index(w))); P2=sorted(allp,key=lambda w:(-tot(w,n),PL.index(w)))
    rowh=112 if len(allp)==6 else 150; y0=226; plate(c,150,96,1620,150+rowh*len(allp),'1D1219',.94,24,'F2AE2E')
    for i in range(5): txt(c,RN[i],770+i*150,176,42,'cb','F2AE2E' if i<n else '6A5058')
    txt(c,'TOTAL',1610,176,48,'cb','FFF1D0')
    mv=ease((u-1.4)/.7)
    cutk=pr(t,'cut',.6) if n==3 else 0
    if n==3 and u>1.9:
        k=ease((u-1.9)/.4); line(c,180,y0+4*rowh-6,180+1560*k,y0+4*rowh-6,stroke('E2401F',10)); 
    for w in allp:
        y=y0+(P1.index(w)*(1-mv)+P2.index(w)*mv)*rowh; h=rowh-14
        dim=cutk if w not in F4 else 0
        rr(c,180,y,1560,h,14,fill(mix(dk(CH[w]['c'],.45),'2A1A22',dim))); rr(c,180,y,16,h,6,fill(CH[w]['c']))
        token(c,w,256,y+h/2,h*.40); txt(c,CH[w]['name'].upper(),330,y+h/2+20,60,'cb','FFFFFF','l')
        for i in range(n):
            z=1 if i<n-1 else pop(min(1,max(0,(u-.35-P1.index(w)*.1)/.35)))
            if z>0:
                with at(c,770+i*150,y+h/2,z): linkring(c,-42,0,R[w][i],.40*(h/98)); txt(c,str(R[w][i]),32,18,46,'big','FFF1D0' if R[w][i]>3 else 'FF8A6A')
        a=tot(w,n-1); b=tot(w,n); q=ease((u-.9)/.5); txt(c,str(int(round(a+(b-a)*q))),1610,y+h/2+28,76,'big','FFE9A8')
        if dim>0: rr(c,180,y,1560,h,14,fill('0A0508',.55*dim))
# lamps
def lamps():
    r=random.Random(11); pts=[]
    zones=[((170,640),19),((690,1230),26),((1280,1750),22)]
    cl={0:[(290,320),(520,640)],1:[(820,300),(1090,420),(860,640)],2:[(1420,330),(1610,600)]}
    for z,((a,b),n) in enumerate(zones):
        k=0
        while k<n:
            cx,cy=r.choice(cl[z]); x,y=r.gauss(cx,95),r.gauss(cy,95)
            if a<x<b and 215<y<765 and all((x-p[0])**2+(y-p[1])**2>50**2 for p in pts): pts.append((x,y,z)); k+=1
    return pts
LP=lamps(); ORD=sorted(range(67),key=lambda i:(LP[i][2],LP[i][0]))
def s_flash(c,t,st):
    bg(c,'shopb'); plate(c,110,150,1700,680,'120C12',.97,26,'8A5A3A')
    on=EV['fl_on']<=t<EV['fl_off']; cnt=t>=EV['fl_count']
    q=(t-EV['fl_count']-.9)/5.2; nshow=int(max(0,min(1,q))*67) if cnt else 0
    rk={i:k for k,i in enumerate(ORD)}
    for i,(x,y,z) in enumerate(LP):
        lit=on or cnt
        circ(c,x,y,19,fill('3A2C30' if not lit else 'FFE27A')); 
        if lit:
            c2='FFD257'; 
            if cnt: c2=[ 'F2AE2E','6DB7E0','8FBF52','EE5A32','B56BB8','F4F0E6','6E86E8'][rk[i]//10] if rk[i]<nshow else '7A5A3A'
            circ(c,x,y,44,fill(c2,1,rad((x,y),44,[col(c2,.55),col(c2,0)]))); circ(c,x,y,19,fill(c2)); circ(c,x-5,y-6,6,fill('FFFFFF',.85))
    if t<EV['fl_ready'] :
        slam(c,'HOW MANY LAMPS?',960,440,120,(t-st-.3)/.4,'FFE9A8')
        if t>EV['flash_ex']: slam(c,'LOSE 1 KILO FOR EVERY 3 YOU MISS BY',960,620,60,(t-EV['flash_ex'])/.4,'FFFFFF')
    elif t<EV['fl_on']: slam(c,'READY',960,490,190,(t-EV['fl_ready'])/.3,'FFE9A8')
    elif on:
        k=1-(t-EV['fl_on'])/3; rr(c,180,850,1560*k,16,8,fill('F2AE2E'))
    if cnt: plate(c,820,846,280,110,'1D1219',.97,20,'F2AE2E') if t<EV['fl_done'] and not spk(t) else None; 
    if cnt and not spk(t): txt(c,str(nshow),960,930,86,'big','FFE9A8')
    if t>=EV['fl_done']: plate(c,730,330,460,300,'1D1219',.95,30,'F2AE2E'); slam(c,'67',960,490,230,(t-EV['fl_done'])/.35,'FFE9A8')
GU=dict(mags=63,baxter=75,theo=57,otis=69,wren=72,juno=66)
def s_six(c,t,st,mode=0):
    u=t-st; bg(c,'stageb',1.05)
    for i,w in enumerate(PL):
        x=390+(i%3)*570; y=300+(i//3)*400; k=pop(min(1,max(0,(u-i*.05)/.3))); 
        c.save(); r=skia.Rect.MakeXYWH(x-260,y-185,520,370); c.clipRect(r); c.drawRect(r,fill(dk(CH[w]['c'],.35))); who(c,w,x-60,y+165+(1-k)*200,.78,t,arms=False,gest=0)
        c.restore(); c.drawRect(r,stroke('1D1219',10))
        if mode:
            plate(c,x+60,y-160,186,230,'1D1219',.94,14); txt(c,str(GU[w]),x+153,y-84,78,'big','FFF1D0'); q=(u-.6-i*.35)/.3
            d=abs(GU[w]-67); txt(c,f'{d} off',x+153,y-34,40,'cs','C9B4A0'); slam(c,f'+{10-d//3}',x+153,y+25,74,q,'9FE07A')
def s_guesses(c,t,st): s_six(c,t,st,1)
def slate(c,x,y,n,k,colr,s=1):
    with at(c,x,y,s,-4+3*math.sin(x)):
        sx=abs(math.cos(math.pi*min(1,k))); 
        c.save(); c.scale(max(.03,sx),1); face=k>.5
        rr(c,-120,-150,240,300,16,fill('8A5A3A')); rr(c,-102,-132,204,264,8,fill('22302E' if face else dk(colr,.2)))
        if face: txt(c,str(n),0,62,180,'big','FFFFFF')
        else: txt(c,'?',0,62,180,'big','FFFFFF',a=.35)
        c.restore()
def kilopile(c,x,y,n,s=1,k=1):
    for i in range(int(n*k)): 
        r=i//5; q=i%5; rr(c,x-150*s+q*62*s,y-r*42*s,56*s,36*s,6,fill('9DB0B6',1,lin((0,y-r*42*s),(0,y-r*42*s+36*s),[col('DCE6E8'),col('74868C')])))
def s_hsrule(c,t,st):
    u=t-st; bg(c,'stageb',1.05)
    who(c,'mags',330,760,.95,t,look=(1,0),gest=0); who(c,'theo',1590,760,.95,t,look=(-1,0),gest=0,mood='worry')
    slam(c,'14 KILOS',960,190,110,(u-2.2)/.4,'FFE9A8'); kilopile(c,960,380,14,1,ease((u-2.2)/.8))
    a=t-EV['hs2']
    if a>0: slate(c,850,560,9,0,'B56BB8',.6) ; slate(c,1070,560,5,0,'6DB7E0',.6)
    b=t-EV['hs3']
    if b>.5:
        plate(c,560,672,800,76,'1D1219',.95,16); txt(c,'14 OR LESS: BOTH GET PAID',960,732,60,'cb','9FE07A')
        if b>4.0: plate(c,560,764,800,76,'1D1219',.95,16); txt(c,'OVER 14: 3 EACH',960,824,60,'cb','FF8A6A')
WR=dict(sl_a=(9,5),sl_b=(7,7),sl_c=(9,6))
def s_pair(c,t,st,a,b):
    u=t-st; bg(c,'stage',1.12,0,-40); key={'mags':'sl_a','baxter':'sl_b','juno':'sl_c'}[a]
    who(c,a,520,700,1.0,t,look=(1,0)); who(c,b,1400,700,1.0,t,look=(-1,0))
    c.drawPath(path([(180,800),(1740,800),(1860,1100),(60,1100)]),fill('7A3A28',1,lin((0,800),(0,1080),[col('A85436'),col('5A2A20')]))); rr(c,170,786,1580,26,10,fill('F0B434'))
    v=t-EV[key]
    if v>0:
        x=WR[key]; k1=(v-.9)/.45; k2=(v-1.35)/.45
        slate(c,800,600,x[0],max(0,k1),CH[a]['c'],1.05*pop(min(1,v/.3))+.01); slate(c,1120,600,x[1],max(0,k2),CH[b]['c'],1.05*pop(min(1,v/.3))+.01)
        s=sum(x)
        if v>2.0: 
            ok=s<=14; plate(c,770,205,380,180,'1D1219',.95,24,'9FE07A' if ok else 'E2401F'); slam(c,str(s),960,268,110,(v-2)/.3,'9FE07A' if ok else 'FF8A6A'); txt(c,'BOTH PAID' if ok else 'OVER BY 1: 3 EACH',960,364,44,'cb','FFF1D0')
    else: kilopile(c,960,760,14,.8)
def s_pairclose(c,t,st,a,b):
    u=t-st; left=a in('mags','baxter','juno'); d=1 if left else -1; bg(c,'stageb',1.15,-d*80,0)
    who(c,b,960+d*660,810,1.2,t,look=(-d,0),gest=0,arms=False)
    who(c,a,960-d*250,800,1.42+u*.01,t,look=(d,0))
def s_chains(c,t,st,n):
    u=t-st; bg(c,'shop'); P_=F4 if n<5 else ['juno','mags','baxter','wren']
    call=EV['callit']<=t<EV['boxopen'] and n==5
    for i,w in enumerate(P_):
        x=370+i*390; token(c,w,x,160,54); txt(c,CH[w]['name'].upper(),x+76,180,56,'cb','FFFFFF','l')
        ks=R[w][:n]; s=1.3 if n==3 else 1.12
        chain(c,x,262,ks,s,labels=True,sway=math.sin(t*1.2+i)*.5)
    if call:
        k=t-EV['callit']; rr(c,360,885,1200,110,55,fill('1D1219',.95)); rr(c,372,897,1176*max(0,1-k/5.5),86,43,fill('F2AE2E')); txt(c,'WHO WINS, AND WHY?',960,962,64,'big','1D1219' if k<2.2 else 'FFF1D0')
VW=dict(A=10,B=4,C=7,D=1); VC=dict(A='D9472F',B='2A6FA8',C='5E8F2F',D='7A3F8F')
SG=dict(A=['D is lighter','than B.'],B=['The ten is','in here.'],C=['I am not','the ten.'],D=['B is telling','the truth.'])
def vaultd(c,L_,x,y,s,op,sign=1,t=0):
    with at(c,x,y,s):
        rr(c,-190,-190,380,380,26,fill(dk(VC[L_],.45))); rr(c,-190,-190,380,380,26,stroke('F0B434',8))
        circ(c,0,0,160,fill('140D12')); 
        if op>0:
            kg=VW[L_]
            linkring(c,-46,0,kg,.95); txt(c,str(kg),68,38,104,'big','FFE9A8')
        c.save(); k=ease(op); c.translate(-160*0,0)
        if k<1:
            c.translate(-160,0); c.scale(max(.02,1-k),1); c.translate(160,0)
            circ(c,0,0,160,fill(VC[L_],1,rad((-50,-50),260,[col(lt(VC[L_],.3)),col(dk(VC[L_],.2))]))); circ(c,0,0,160,stroke('F0B434',10))
            for i in range(8): circ(c,math.cos(i*math.pi/4)*132,math.sin(i*math.pi/4)*132,10,fill('F0B434'))
            for i in range(3):
                a=i*math.pi/3+op*3; line(c,-math.cos(a)*74,-math.sin(a)*74,math.cos(a)*74,math.sin(a)*74,stroke('F3E6CF',13))
            circ(c,0,0,54,fill('F0B434')); txt(c,L_,0,28,76,'big','1D1219')
        c.restore()
        if sign>0:
            with at(c,0,300,pop(min(1,sign))):
                rr(c,-196,-74,392,150,10,fill('F3E6CF')); rr(c,-186,-64,372,130,7,stroke('8A5A3A',4)); 
                for i,l in enumerate(SG[L_]): txt(c,l,0,-12+i*56,56,'cb','2A1A22')
PK4=dict(baxter='B',juno='A',mags='A',wren='C')
def s_vault(c,t,st):
    bg(c,'shopb'); t0=EV['vault']; X=dict(A=300,B=740,C=1180,D=1620); ops=dict(D='op_d',B='op_b',C='op_c',A='op_a')
    y=430
    for i,l in enumerate('ABCD'):
        k=pop(min(1,max(.01,(t-t0-i*.1)/.4))); vaultd(c,l,X[l],y,.96*k,pr(t,ops[l],.8,.4),(t-EV['v_'+l.lower()])/.3 if t<e('four') else 1,t)
    if EV['v_rule']<=t<EV['cd4']+99 and t<EV['four']:
        a=ease((t-EV['v_rule'])/.4); rr(c,330,112,1260,92,20,fill('1D1219',.92*a)); txt(c,'10 AND 7: TRUE SIGNS',650,178,58,'cb','9FE07A',a=a); txt(c,'4 AND 1: FALSE SIGNS',1270,178,58,'cb','FF8A6A',a=a)
    if t>=EV['four']:
        off=dict(A=0,B=0,C=0,D=0)
        for w,l in PK4.items(): token(c,w,X[l]-(52 if l=='A' else 0)+off[l]*104,178,50); off[l]+=1
    if EV['cd4']<=t<EV['four'] and t-EV['cd4']<15.2:
        r=max(0,15-(t-EV['cd4'])); rr(c,300,880,1320,100,50,fill('1D1219',.95)); rr(c,312,892,1296*r/15,76,38,fill('F2AE2E')); txt(c,str(math.ceil(r)),960,957,72,'big','FFFFFF' if r<7 else '1D1219')
        if t-EV['cd4']<4: txt(c,'PAUSE FOR MORE TIME',960,862,46,'cb','FFF1D0')
def s_chains4p(c,t,st):
    u=t-st; bg(c,'stage',1.05)
    for i,w in enumerate(F4): who(c,w,330+i*420,760,.95,t,mood='worry' if w!='wren' else 'flat',look=(math.sin(t*2+i),-.4))
def bead(c,x,y,r,black,a=1):
    b='241820' if black else 'CFEFF2'; circ(c,x,y,r+3,fill('F3E6CF' if black else '2A4A50',.8*a)); circ(c,x,y,r,fill(b,a,rad((x-r*.35,y-r*.4),r*1.5,[col('FFFFFF' if not black else '8A7078',a),col(b,a),col(dk(b,.4),a)],[0,.35,1])))
def bag(c,x,y,s,t,sh=0):
    with at(c,x+math.sin(t*38)*7*sh,y,s,math.sin(t*31)*3*sh):
        c.drawPath(path([(-110,-150),(-250,40,-190,210),(0,280,190,210),(250,40,110,-150)]),fill('7A3F8F',1,lin((-220,0),(220,0),[col('9A5AB0'),col('7A3F8F'),col('4A2358')])))
        c.drawPath(path([(-150,-215),(-70,-190,0,-205),(70,-190,150,-215),(110,-150),(-110,-150)]),fill('9A5AB0')); rr(c,-124,-168,248,30,14,fill('F0B434'))
        txt(c,'?',0,120,190,'big','FFE9A8',a=.9)
DR=[('dr1',False),('dr2',False),('dr3',False),('dr4',True)]
def s_fuse(c,t,st):
    bg(c,'shopb'); 
    drawn=[(n,b) for n,b in DR if t>=EV[n]+(1.35 if n!='dr4' else 3.1)]; act=[n for n,b in DR if EV[n]<=t<EV[n]+(1.35 if n!='dr4' else 3.1)]
    bag(c,960,620,1.0,t,1 if act else 0)
    pot=2+2*sum(1 for _,b in drawn if not b); bust=any(b for _,b in drawn)
    # pot
    if t>EV['fz_pot']:
        k=pop(min(1,(t-EV['fz_pot'])/.4)); plate(c,1290,200,460,330,'1D1219',.94*k,26,'E2401F' if bust else 'F2AE2E'); txt(c,'POT',1520,270,62,'cb','F2AE2E'); txt(c,'1' if bust else str(pot),1520,475,210,'big','FF8A6A' if bust else 'FFE9A8')
    # remaining beads tray
    if t>EV['fz_bag']:
        plate(c,170,200,460,330,'6A4650',.97,26,'F3E6CF'); txt(c,'IN THE BAG',400,268,56,'cb','F3E6CF')
        cl=8-sum(1 for _,b in drawn if not b); bk=2-(1 if bust else 0)
        for i in range(10):
            x=236+(i%5)*82; yy=350+(i//5)*98; g=(t-EV['fz_bag']-.5-i*.08)/.25
            if g<=0: continue
            isb=i>=8; gone=(i>=8 and i-8>=bk) or (i<8 and i>=cl)
            bead(c,x,yy,33*pop(min(1,g)),isb,.16 if gone else 1)
    # drawn bead reveal
    for i,(n,b) in enumerate(DR):
        d=1.35 if n!='dr4' else 3.1; v=t-EV[n]-d
        if n!='dr4' and 0<=v<2.6 or n=='dr4' and v>=0:
            k=pop(min(1,v/.4)); yy=420-190*k; circ(c,960,yy,150*k,fill('FFE9A8' if not b else 'E2401F',.5,rad((960,yy),150*max(.1,k),[col('FFE9A8' if not b else 'E2401F',.7),col('FFE9A8' if not b else 'E2401F',0)]))); bead(c,960,yy,70*k,b)
            slam(c,'BLACK' if b else 'CLEAR',960,400,86,(v-.1)/.3,'FF8A6A' if b else '9FE07A')
    inn=[w for w in ['juno','mags','baxter','wren'] if t<{'juno':EV['pot8']+2,'baxter':EV['pot8']+3,'wren':EV['dr3']-2,'mags':1e9}[w]]
    if t>EV['dr1']-3:
        txt(c,'STILL IN',1520,640,50,'cb','F3E6CF')
        for i,w in enumerate(inn): token(c,w,1520-(len(inn)-1)*56+i*112,730,48)
        o=[w for w in ['wren','juno','baxter'] if w not in inn]
        if o: txt(c,'BANKED',400,640,50,'cb','9FE07A')
        for i,w in enumerate(o): token(c,w,400-(len(o)-1)*60+i*120,730,48); txt(c,f'+{R[w][4]}',400-(len(o)-1)*60+i*120,830,48,'big','9FE07A')
def s_duel(c,t,st):
    u=t-st; bg(c,'stageb',1.1); who(c,'ellis',560,780,1.25,t,look=(1,0)); who(c,'mags',1400,780,1.25,t,look=(-1,0),mood='smile')
def card(c,k,lines,y=430,h=560,small=None):
    with at(c,960,y,max(.01,pop(k)),-1.5):
        rr(c,-700+12,-h/2+16,1400,h,22,fill('0A0508',.4)); rr(c,-700,-h/2,1400,h,22,fill('FFF6E0')); rr(c,-676,-h/2+24,1352,h-48,14,stroke('D9472F',7))
        n=len(lines); 
        for i,(l,sz,cc) in enumerate(lines): txt(c,l,0,-(n-1)*62+i*128+30,sz,'big',cc)
def s_card1(c,t,st):
    u=t-st; bg(c,'stageb',1.1); c.drawPaint(fill('0A0508',.35)); card(c,u/.5,[('HANG THE TROPHY',104,'2A1A22'),('FROM EVERY CHAIN.',104,'2A1A22'),('LAST ONE HOLDING WINS.',84,'D9472F')])
def s_card2(c,t,st):
    u=t-st; bg(c,'stageb',1.1); c.drawPaint(fill('0A0508',.35)); v=t-EV['card2b']
    L_=[('ONE VISIT TO THE FORGE',84,'2A1A22')]
    if v>0: L_+=[('SHAVE OFF 2 KILOS',88,'D9472F'),('ADD BACK 1',104,'2E7D4F')]
    card(c,u/.5,L_)
def s_thin(c,t,st):
    u=t-st; bg(c,'shop'); snap=5.2; g=max(0,(u-snap)); gp=min(700,g*g*1400) if g>0 else 0
    b=chain(c,620,-50,[10,10,10],1.6,labels=True); 
    weight(c,b[0],b[1]+75,10,1.35)
    ks=[10,3,10]; b=chain(c,1300,-50,ks,1.6,labels=True,hi=[1],gap_at=1 if g>0 else None,gap=gp)
    w=min(4,1+int(max(0,u-2.6)/.85)); weight(c,1300+(math.sin(t*50)*3 if 4<u<snap else 0),b[1]+75,w,1.35)
    slam(c,'HOLDS 10',620,860,80,(u-1)/.3,'9FE07A') if not spk(t) else None
    sparks(c,1300,250,g if g>0 else -1,5,24,1.6)
def s_boardmin(c,t,st):
    u=t-st; bg(c,'stageb',1.05); rowh=150; y0=226; plate(c,150,96,1620,750,'1D1219',.94,24,'E2401F')
    for i in range(5): txt(c,RN[i],770+i*150,176,42,'cb','F2AE2E')
    txt(c,'THINNEST' if u>1.2 else 'TOTAL',1610,176,44,'cb','FFF1D0'); k0=ease((u-.5)/.5); v=t-EV['bmin2']
    P1=F4; P2=['wren','baxter','juno','mags']; mv=ease((v-3.6)/.8); od=dict(mags=.2,juno=1.0,baxter=1.9,wren=2.7)
    for w in F4:
        y=y0+(P1.index(w)*(1-mv)+P2.index(w)*mv)*rowh; h=136; rr(c,180,y,1560,h,14,fill(dk(CH[w]['c'],.45))); rr(c,180,y,16,h,6,fill(CH[w]['c']))
        token(c,w,256,y+h/2,54); txt(c,CH[w]['name'].upper(),330,y+h/2+20,60,'cb','FFFFFF','l'); hit=v>od[w]; mi=R[w].index(min(R[w]))
        for i in range(5):
            a=.28 if hit and i!=mi else 1
            with at(c,770+i*150,y+h/2,1.15 if hit and i==mi else 1):
                if hit and i==mi: rr(c,-72,-56,144,112,14,fill('E2401F'))
                linkring(c,-40,0,R[w][i],.5); txt(c,str(R[w][i]),34,18,46,'big','FFF1D0')
                if a<1: rr(c,-74,-58,148,116,10,fill(dk(CH[w]['c'],.45),.72))
        if not hit:
            txt(c,str(tot(w,5)),1610,y+h/2+28,76,'big','FFE9A8',a=1-.75*k0); line(c,1610-70*k0,y+h/2,1610+70*k0,y+h/2,stroke('E2401F',10)) if k0>0 else None
        else: slam(c,str(min(R[w])),1610,y+h/2,96,(v-od[w])/.3,'FFE9A8')
FGE=dict(baxter=('fx_go',2.2),mags=('fm_go',3.6),juno=('fj_go',4.6),wren=('fw_go',1.4))
def s_forge(c,t,st,w):
    u=t-st; bg(c,'shop'); qz=EV['fj_q']<=t<EV['fx']; n,o=FGE[w]; v=(t-EV[n]-o) if not qz else -1
    a,b=R[w],FG[w]; k1=ease(v/.9); k2=ease((v-1.0)/.8)
    ks=[x+(min(x,y)-x)*k1+(max(x,y)-x)*k2 if y>x else x+(y-x)*k1 for x,y in zip(a,b)]
    gl=[0 if x==y else max(0,min(1,(v+.6)/.5))*max(0,1-(v-2.2)/1.2) for x,y in zip(a,b)]
    who(c,w,440,760,1.25,t,look=(1,-.2))
    x=1130; pitch=92
    if v>-.6: 
        for i in range(5):
            if a[i]!=b[i]: sparks(c,x,100+i*pitch*1.5,(v-(0 if b[i]<a[i] else 1.0)),i,20)
    chain(c,x,10+0,ks,1.5,labels=True,hi=[i for i,q in enumerate(ks) if round(q)==min(round(z) for z in ks)] if len(set(map(round,ks)))>1 else None)
    for i in range(5):
        d=b[i]-a[i]
        if d and v>0: slam(c,f'{d:+d}',x+330,100+i*pitch*1.5,84,(v-(0 if d<0 else 1.0))/.3,'9FE07A' if d>0 else 'FF8A6A')
    if qz:
        plate(c,1440,240,400,360,'1D1219',.94,24,'F2AE2E'); txt(c,'SHAVE 2',1640,350,64,'big','FF8A6A'); txt(c,'ADD 1',1640,450,64,'big','9FE07A'); txt(c,'Raise the thinnest link',1640,545,40,'cs','F3E6CF')
        if t>EV['fj_wait']:
            r=1-(t-EV['fj_wait'])/7; rr(c,560,885,1000,90,45,fill('1D1219',.95)); rr(c,570,895,980*r,70,35,fill('F2AE2E')); txt(c,'PAUSE TO WORK IT OUT',1060,950,56,'big','FFF1D0' if r<.5 else '1D1219')
    else:
        m=min(round(q) for q in ks); plate(c,1560,560,270,220,'1D1219',.94,22,'F2AE2E'); txt(c,'THINNEST',1695,626,52,'cb','F2AE2E'); txt(c,str(m),1695,745,120,'big','FFE9A8')
SNP=dict(baxter=('snapB',.5,3),juno=('snapJM',.35,2),mags=('snapJM',.95,4))
def load(t):
    for n,k in (('load8',8),('load7',7),('load6',6),('load5',5)):
        if t>=EV[n]+(1.2 if n in('load8',) else .3): return k
    v=t-EV['load4']-.3; return max(0,min(4,1+int(v/.75))) if v>0 else 0
def s_hang(c,t,st):
    bg(c,'shop'); n=load(t); X=dict(juno=330,mags=750,baxter=1170,wren=1590)
    ten=0
    for a,b in(('load7','snapJM'),('load6','snapB')):
        if EV[a]<t<EV[b]+.5: ten=min(1,(t-EV[a])/1.2)
    for i,w in enumerate(F4):
        x=X[w]; ks=FG[w]; gap=0; gi=None; br=0
        if w in SNP:
            en,o,gi_=SNP[w]; g=t-EV[en]-o
            if g>0: gi=gi_; gap=min(1500,g*g*1900); br=g
        sh=math.sin(t*47+i)*4*ten if br==0 else 0
        b=chain(c,x+sh,60,ks,1.0,labels=True,sway=math.sin(t*1.2+i)*.5,gap_at=gi,gap=gap)
        if n>0: weight(c,b[0],b[1]+48,(n if not br else dict(baxter=6,juno=7,mags=7)[w]),1.15,dk(CH[w]['c'],.35))
        if br: sparks(c,x,60+(60+gi*92),br,i,26,1.4); 
        token(c,w,x-122,140,46)
        txt(c,CH[w]['name'].upper(),x-122,228,42,'cb','FFFFFF')
        if br: slam(c,'OUT',x,470 if w!='juno' else 470,100,(br-.35)/.3,'FF6B4A')
def s_wrenchain(c,t,st):
    u=t-st; bg(c,'shopb'); br=t-EV['load8']-1.9 if t>=EV['load8'] else -1
    for q in(420,1500):
        for i in range(10): a=i*math.pi/5+t*.1
    if br<=0:
        sh=math.sin(t*47)*5 if t>EV['load8']+1.2 else 0
        b=chain(c,960+sh,-20,[7]*5,1.35,labels=True,sway=math.sin(t*1.2)*.4); weight(c,b[0],b[1]+64,load(t),1.3,dk(CH['wren']['c'],.35))
        if t<EV['load8']: who(c,'wren',400,790,1.3,t,look=(1,-.2)); slam(c,'STILL',1530,330,110,(u-1.0)/.3,'9FE07A'); slam(c,'HOLDING',1530,460,110,(u-1.2)/.3,'9FE07A')
    else:
        for i in range(5):
            y=61+i*124; r=random.Random(i)
            for q in(-1,1):
                vx=q*r.uniform(260,620); px=960+vx*br; py=y+r.uniform(-300,-60)*br+1100*br*br
                with at(c,px,py,1,q*br*r.uniform(120,320)):
                    c.save(); c.clipRect(skia.Rect.MakeLTRB(-120,-140,0,140) if q<0 else skia.Rect.MakeLTRB(0,-140,120,140)); linkring(c,0,0,7,1.35); c.restore()
            sparks(c,960,y,br,i,18,1.6)
        weight(c,960,620+1500*br*br,8,1.3,dk(CH['wren']['c'],.35))
CONF=[(random.Random(i).uniform(0,1920),random.Random(i+500).uniform(-900,0),random.Random(i+900).uniform(260,520),PL[i%6],random.Random(i+99).uniform(0,6)) for i in range(170)]
def conf(c,t,u):
    for x,y,v,w,p in CONF:
        yy=y+v*u; 
        if -20<yy<1090:
            with at(c,x+math.sin(u*2+p)*40,yy,1,u*160+p*60): c.drawRect(skia.Rect.MakeLTRB(-11,-7*math.cos(u*5+p),11,7*math.cos(u*5+p)),fill(CH[w]['c']))
def s_champ(c,t,st):
    u=t-st; bg(c,'stage',1.05); who(c,'wren',1040,860,1.2,t,mood='smile'); trophy(c,1510,640,1.15); slam(c,'WREN',450,420,190,(u-.1)/.35,CH['wren']['c']); slam(c,'CHAMPION',450,590,92,(u-.4)/.35,'FFF1D0'); conf(c,t,u)
def s_champ2(c,t,st,w):
    bg(c,'stageb',1.1); who(c,'ellis',600,800,1.25,t,look=(1,0)); who(c,'wren',1290,800,1.25,t,look=(-1,0)); trophy(c,1700,720,.9); conf(c,t,t-EV['champ'])
def s_outro(c,t,st):
    u=t-st; bg(c,'stage',1.03); who(c,'ellis',560,800,1.3,t); boxd(c,1370,560,1.0); slam(c,"WHAT'S IN YOUR BOX?",1310,230,74,(u-3.6)/.4,'FFE9A8')
def s_end(c,t,st):
    u=t-st; bg(c,'stage'); c.drawPaint(fill('0A0508',.5)); chain(c,960,-160,[7]*5,1.0)
    slam(c,'FIVE LINKS',960,470,170,(u-.1)/.4,'FFE9A8'); txt(c,'THE SCOREBOARD ADDS. THE CHAIN DOESN\'T.',960,640,62,'cb','FFFFFF')
    txt(c,'All six players, the host and the tournament are fictional.',960,770,42,'m','F3E6CF'); txt(c,'Original games, animation and music. Voices are synthetic.',960,828,42,'m','F3E6CF'); txt(c,'GAME SHOW BLUEPRINT',960,950,58,'big','F2AE2E')
# ---- blueprint ----
WH='EAF2FF'; YL='FFD257'; GN='9FF0B0'; RD='FF9A8A'
def bpb(c,t,st,title):
    bg(c,'blue'); rr(c,40,40,1840,1000,8,stroke(WH,3,.5)); txt(c,title,90,130,66,'cb',YL,'l'); line(c,90,156,90+ease((t-st)/.6)*700,156,stroke(YL,5)); txt(c,'BLUEPRINT NOTES',1830,120,40,'cs',WH,'r',.8)
    c.save(); c.clipRect(skia.Rect.MakeLTRB(43,160,520,1037)); who(c,'nico',270,790,.98,t,look=(.8,-.1)); c.restore()
def s_bp1(c,t,st):
    bpb(c,t,st,'THE CROWDED SHELF'); PRB=[0,0,0,3.0,8.4,12.4,15.6,18.1,20.3,22.1]; b=t-EV['bp1b']; k=t-EV['bp1c']
    for i in range(10):
        x=640+i*125; line(c,x-50,760,x+50,760,stroke(WH,5)); txt(c,str(i+1),x,830,56,'big',WH)
    if k<0:
        for j,n in enumerate([10,9,8,7]):
            a=ease((b-.8-j*.55)/.4)
            if a>0: x=640+(n-1)*125; p=path([(x,690),(x-62,690-150*a,x-125*a,690-8)],False); c.drawPath(p,stroke(YL,7))
        if b>.3: 
            j=min(4,max(0,(b-.8)/.55)); token(c,'theo',640+9*125-j*125,640-abs(math.sin(j*math.pi))*50,46)
            if b>3: token(c,'otis',640+5*125,540-0*pop(min(1,(b-3)/.3)),46); slam(c,"OTIS'S BUS",640+5*125,420,60,(b-3.2)/.3,RD)
        elif b<0: slam(c,'UNDER THE LID',1200,460,110,(t-st-.5)/.4,WH)
    else:
        txt(c,'How often perfect players would pick each number',1200,230,46,'m',WH)
        for i in range(10):
            h=PRB[i]*18*ease((k-.5-i*.06)/.6); x=640+i*125
            if PRB[i]>0: rr(c,x-46,756-h,92,h,4,fill(YL if i==9 else 'BFD4FF')); txt(c,f'{PRB[i]:.0f}%',x,740-h,42,'cb',WH,a=ease((k-1)/.4))
            else: txt(c,'never',x,735,40,'cs',RD,a=ease((k-6)/.4))
        if t>EV['bp1d']: token(c,'baxter',640+9*125,300+0,1+44*pop(min(1,(t-EV['bp1d'])/.4)))
def s_bp2(c,t,st):
    bpb(c,t,st,'COUNT A PATCH, THEN MULTIPLY'); b=t-EV['bp2b']; k=t-EV['bp2c']
    X=lambda x:560+(x-110)*.735; Y=lambda y:240+(y-150)*.80
    rr(c,560,240,1250,544,6,stroke(WH,4))
    for i,(x,y,z) in enumerate(LP): circ(c,X(x),Y(y),12,fill([YL,WH,WH][z] if b<0 else [YL,'9AD0FF',GN][z]))
    bx=[X(110),X(665),X(1255),X(1810)]
    for q in bx[1:3]: line(c,q,240,q,784,stroke(RD,4)) if t-st>1.5 else None
    if b<0: slam(c,'19 x 3 = 57',1185,850,80,(t-st-3)/.4,YL)
    else:
        for i,n in enumerate((19,26,22)): slam(c,str(n),(bx[i]+bx[i+1])/2,850,96,(b-1.6-i*1.1)/.3,[YL,'9AD0FF',GN][i])
    if k>0:
        for x in(bx[0]+60,bx[2]+100): rr(c,x,330,210,210,8,stroke(YL,8,ease(k/.5)))
def s_bp3(c,t,st):
    bpb(c,t,st,'PICK A NUMBER AND MEAN IT'); b=t-EV['bp3b']; k=t-EV['bp3c']; d=t-EV['bp3d']
    if b<0:
        token(c,'baxter',760,400,80); token(c,'wren',760,640,80)
        seq=[(10,0),(4,1),(7,2)]; 
        line(c,900,400,1700,400,stroke(WH,4)); line(c,900,640,1700,640,stroke(WH,4))
        for i,(n,_) in enumerate([('10',0),('10?',0),('7',0)]): slam(c,n,1000+i*300,400,96,(t-st-1-i*.8)/.3,CH['baxter']['c'])
        for i in range(3): slam(c,'7',1000+i*300,640,96,(t-st-1.2-i*.8)/.3,CH['wren']['c'])
    elif k<0:
        txt(c,'If Wren writes 7, Baxter gets:',1180,260,52,'m',WH)
        for i in range(10):
            n=i+1; h=(n if n<=7 else 3)*42*ease((b-.4-i*.07)/.4); x=640+i*125; rr(c,x-44,750-h,88,h,4,fill(GN if n==7 else ('BFD4FF' if n<7 else RD))); txt(c,str(n if n<=7 else 3),x,735-h,46,'big',WH); txt(c,str(n),x,810,46,'cb',YL)
        txt(c,'number Baxter writes',1200,862,40,'cs',YL)
    elif d<0:
        for i,(a,b_,w1,w2,ok) in enumerate([('baxter','wren',7,7,1),('juno','otis',9,6,0)]):
            y=390+i*250; token(c,a,720,y,72); txt(c,str(w1),860,y+34,96,'big',WH); token(c,b_,1080,y,72); txt(c,str(w2),1220,y+34,96,'big',WH); slam(c,'BELIEVED' if ok else 'NOT ENOUGH',1540,y,58,(k-1-i*3)/.3,GN if ok else RD)
    else:
        slam(c,'14 AVAILABLE',1180,360,84,d/.3,WH); slam(c,'6 PAID OUT',1180,520,84,(d-.7)/.3,YL); slam(c,'8 LOST, OVER ONE',1180,680,96,(d-1.5)/.3,RD)
def s_bp4(c,t,st):
    bpb(c,t,st,'START WITH B AND D'); b=t-EV['bp4b']; k=t-EV['bp4c']; d=t-EV['bp4d']
    X=dict(A=690,B=990,C=1290,D=1590)
    ver={}; val={}
    if 0<=b and k<0:
        ver={'B':b>1.2,'D':b>1.2}; val={'B':10} if b>2.2 else {}
        if b>3.6: val['D']=7
        if b>2.2: val['B']=10
        if b>7.2: ver['A']=True
        ver={a:'T' for a,v in ver.items() if v}
    elif k>=0:
        ver={'B':'F','D':'F'} if k>3.0 else {'A':'T','B':'T','D':'T'}
        if k<3.0: val={'B':10,'D':7}
        if k>5.2: ver.update(A='T',C='T')
        if d>3.6: val['A']=10
        if d>4.2: val['C']=7; 
        if d>4.4: val['B']=4; val['D']=1
    for l,x in X.items():
        v=ver.get(l); cc={'T':GN,'F':RD}.get(v,WH)
        rr(c,x-135,230,270,270,16,stroke(cc,7)); txt(c,l,x,300,60,'big',cc)
        if l in val: txt(c,str(val[l]),x,430,130,'big',YL)
        rr(c,x-135,530,270,130,8,fill('F3E6CF'))
        for i,s_ in enumerate(SG[l]): txt(c,s_,x,586+i*48,47,'cb','2A1A22')
        if v: slam(c,'TRUE' if v=='T' else 'LYING',x,720,60,1,cc)
    if b<0:
        p=path([(X['B'],225),(1290,120,X['D'],225)],False); 
        if t-st>1.5: c.drawPath(p,stroke(YL,7))
    if 0<k<3: slam(c,'3 TRUE. ONLY 2 ALLOWED.',1140,830,72,k/.3,RD)
    elif k>5.2 and d<0: slam(c,'A AND C ARE HEAVY',1140,830,72,(k-5.2)/.3,GN)
def s_bp5(c,t,st):
    b=t-EV['bp5b']; k=t-EV['bp5c']; bpb(c,t,st,'STAY OR GO?'); u=t-st
    if k<0:
        m=b<0; hold,win,nc,tb,av=(8,10,5,7,'7.4') if m else (6,8,6,8,'6.25'); v=u if m else b
        token(c,'mags' if m else 'wren',700,300,70); txt(c,f'holding {hold}',800,320,70,'cb',WH,'l')
        for i in range(tb): bead(c,680+i*130,470,48,i>=nc); 
        for i in range(tb): txt(c,str(win if i<nc else 1),680+i*130,580,56,'big',GN if i<nc else RD,a=ease((v-1-i*.1)/.3))
        slam(c,f'STAY: {av} on average',1180,700,76,(v-(6.5 if m else 1.8))/.3,YL); slam(c,f'LEAVE: {hold}',1180,820,76,(v-(8 if m else 2.6))/.3,WH)
    else:
        txt(c,'WREN, SO FAR',1480,330,64,'cb',YL)
        chain(c,860,230,R['wren'],1.05,labels=True,lcol='FFFFFF'); slam(c,'VAULTS: 7',1480,470,70,(k-.5)/.3,GN); slam(c,'FUSE: 6',1480,610,70,(k-1.2)/.3,GN)
def s_bp6(c,t,st):
    bpb(c,t,st,"JUNO'S MISSING KILO"); b=t-EV['bp6b']; k=t-EV['bp6c']
    a=[8,10,3,10,8]; g=[7,7,7,7,7]; tm=[1.0,2.4,6.4,2.4,4.4]
    ks=[x+(y-x)*ease((b-q)/.5) for x,y,q in zip(a,g,tm)]
    for i in range(5):
        x=650+i*265; linkring(c,x,380,ks[i],1.3,tint='BFD4FF'); txt(c,str(int(round(ks[i]))),x,590,90,'big',YL if round(ks[i])==7 else WH)
        if b>tm[i]: slam(c,f'{g[i]-a[i]:+d}',x,660,64,(b-tm[i])/.3,GN if g[i]>a[i] else RD)
        if k>1 and i in(0,4): rr(c,x-115,240,230,470,16,stroke(YL,8))
    if b>5: slam(c,'8 OFF BUYS 4 BACK',1180,800,74,(b-5)/.3,WH) if k<0 else slam(c,'1 + 1 = 2 SPARE',1180,800,74,(k-1)/.3,YL)
def s_bp7(c,t,st):
    b=t-EV['bp7b']; k=t-EV['bp7c']; d=t-EV['bp7d']; bpb(c,t,st,'WAS THE RULE FAIR?')
    if k<0:
        for i,(l,o) in enumerate([('SAME HINT FOR EVERYONE',.2),('CHAINS IN PLAIN SIGHT',1.6),('RULE SEALED BEFORE ROUND ONE',3.4)]):
            y=350+i*170; rr(c,600,y-56,90,90,12,stroke(WH,6))
            if b>o: q=ease((b-o)/.3); c.drawPath(path([(616,y-14),(640,y+14)] + ([(640+60*q,y+14-84*q)]),False),stroke(GN,14))
            txt(c,l,740,y+16,66,'cb',WH,'l',.35+.65*(1 if b>o else 0))
    elif d<0:
        for j,(ti,o) in enumerate([('EARNED THE MOST',['juno','mags','baxter','wren']),('NEVER HAD A BAD ROUND',['wren','baxter','juno','mags'])]):
            x=870+j*600; txt(c,ti,x,270,50,'cb',YL)
            for i,w in enumerate(o):
                q=pop(min(1,max(0,(k-.4-j*1.8-i*.12)/.3)))
                if q>0: token(c,w,x-120,360+i*125,50*q); txt(c,CH[w]['name'],x-40,380+i*125,60,'cb',WH,'l'); txt(c,str(tot(w,5) if j==0 else min(R[w])),x+190,382+i*125,60,'big',YL,'r')
        if k>2.6: line(c,1170,230,1170,800,stroke(WH,4,.6))
    else:
        slam(c,'QUESTION FIRST.',1180,440,120,d/.3,YL); slam(c,'SCOREBOARD SECOND.',1180,620,104,(d-1.6)/.3,WH)
F={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
def frame(c,t,fi):
    st,sh=[x for x in SH if x[0]<=t+1e-6][-1]; n=sh[0]
    c.save(); F[n](c,t,st,*sh[1:]); c.restore()
    if n not in('board','boardmin','chains','roundcard','title','teaser','champ','champ2','end','hang','wrenchain','meet','thin','card1','card2','box','trophy','outro','forge','six','guesses','forge1') and not n.startswith('bp'): hud(c,t)
    if not n.startswith('bp'): vignette(c)
    grain(c,fi//2,.10); caption(c,t)
    if TOT-t<.8: c.drawPaint(fill('0A0508',1-(TOT-t)/.8))
