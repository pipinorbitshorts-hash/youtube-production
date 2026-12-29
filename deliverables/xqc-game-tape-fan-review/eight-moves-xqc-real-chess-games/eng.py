import skia, math, random, numpy as np
W_,H_=1920,1080
FD='/home/user/work/fonts/'
_fm=skia.FontMgr()
def _tf(f):
    try: return skia.Typeface.MakeFromFile(FD+f)
    except Exception: return _fm.makeFromFile(FD+f)
TF=dict(big=_tf('BowlbyOne-Regular.ttf'),cb=_tf('BarlowCondensed-Bold.ttf'),cs=_tf('BarlowCondensed-SemiBold.ttf'),b=_tf('Barlow-SemiBold.ttf'),m=_tf('Barlow-Medium.ttf'))
_fc={}
def font(n,s):
    k=(n,round(s,1))
    if k not in _fc:
        f=skia.Font(TF[n],s); f.setEdging(skia.Font.Edging.kAntiAlias); f.setSubpixel(True); _fc[k]=f
    return _fc[k]
def col(h,a=1.0):
    if isinstance(h,tuple): r,g,b=h
    else: r,g,b=int(h[0:2],16),int(h[2:4],16),int(h[4:6],16)
    return skia.ColorSetARGB(int(max(0,min(1,a))*255),int(r),int(g),int(b))
def rgb(h): return h if isinstance(h,tuple) else (int(h[0:2],16),int(h[2:4],16),int(h[4:6],16))
def mix(a,b,k):
    a,b=rgb(a),rgb(b); return tuple(a[i]+(b[i]-a[i])*k for i in range(3))
def dk(h,k=.25): return mix(h,'1A1016',k)
def lt(h,k=.25): return mix(h,'FFF6E0',k)
def fill(h,a=1,sh=None):
    p=skia.Paint(AntiAlias=True,Color=col(h,a))
    if sh is not None: p.setShader(sh)
    return p
def stroke(h,w,a=1,cap=True,sh=None):
    p=skia.Paint(AntiAlias=True,Color=col(h,a),Style=skia.Paint.kStroke_Style,StrokeWidth=w)
    if cap: p.setStrokeCap(skia.Paint.kRound_Cap); p.setStrokeJoin(skia.Paint.kRound_Join)
    if sh is not None: p.setShader(sh)
    return p
def lin(p0,p1,cs,pos=None): return skia.GradientShader.MakeLinear([skia.Point(*p0),skia.Point(*p1)],cs,pos)
def rad(c,r,cs,pos=None): return skia.GradientShader.MakeRadial(skia.Point(*c),r,cs,pos)
def rr(c,x,y,w,h,r,p): c.drawRoundRect(skia.Rect.MakeXYWH(x,y,w,h),r,r,p)
def circ(c,x,y,r,p): c.drawCircle(x,y,r,p)
def oval(c,x,y,rx,ry,p): c.drawOval(skia.Rect.MakeLTRB(x-rx,y-ry,x+rx,y+ry),p)
def line(c,x0,y0,x1,y1,p): c.drawLine(x0,y0,x1,y1,p)
def tw(s,size,f): return font(f,size).measureText(s)
def txt(c,s,x,y,size,f='cb',color='FFFFFF',al='c',a=1.0,paint=None):
    ft=font(f,size); w=ft.measureText(s)
    if al=='c': x-=w/2
    elif al=='r': x-=w
    c.drawString(s,x,y,ft,paint or fill(color,a)); return w
def pop(k): # overshoot ease 0..1
    if k<=0: return 0
    if k>=1: return 1
    s=1.7; k-=1; return k*k*((s+1)*k+s)+1
def ease(k): k=max(0,min(1,k)); return k*k*(3-2*k)
def eout(k): k=max(0,min(1,k)); return 1-(1-k)**3
def path(pts,close=True):
    p=skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        if len(q)==2: p.lineTo(*q)
        elif len(q)==4: p.quadTo(*q)
        else: p.cubicTo(*q)
    if close: p.close()
    return p
class at:
    def __init__(s,c,x=0,y=0,sc=1,rot=0,sy=None): s.c=c;s.a=(x,y,sc,rot,sy)
    def __enter__(s):
        x,y,sc,rot,sy=s.a; s.c.save(); s.c.translate(x,y)
        if rot: s.c.rotate(rot)
        s.c.scale(sc,sy if sy is not None else sc); return s.c
    def __exit__(s,*a): s.c.restore()
def surf(w=W_,h=H_): return skia.Surface(w,h)
def blurred(img,sig):
    s=surf(img.width(),img.height()); p=skia.Paint(ImageFilter=skia.ImageFilters.Blur(sig,sig,skia.TileMode.kClamp))
    s.getCanvas().drawImage(img,0,0,skia.SamplingOptions(),p); return s.makeImageSnapshot()
LINR=skia.SamplingOptions(skia.FilterMode.kLinear)
rng=np.random.default_rng(3)
GR=[]
for i in range(6):
    n=np.clip(rng.normal(128,26,(540,960)),0,255).astype(np.uint8)
    a=np.dstack([n,n,n,np.full_like(n,255)]); GR.append(skia.Image.fromarray(np.ascontiguousarray(a)))
def grain(c,f,a=.10):
    p=skia.Paint(Alphaf=a,BlendMode=skia.BlendMode.kSoftLight)
    c.drawImageRect(GR[f%6],skia.Rect.MakeWH(W_,H_),skia.SamplingOptions(),p)
_vg=rad((960,520),1250,[col('000000',0),col('000000',0),col('0A0508',.5)],[0,.55,1])
def vignette(c): c.drawPaint(fill('000000',1,_vg))

# ---------- characters ----------
CH=dict(
 ellis=dict(name='Ellis',c='D9472F',skin='9A5B3C',hair='F3E6CF',w=100,h=128,jaw=.86),
 juno=dict(name='Juno',c='EE5A32',skin='7A4630',hair='2A1A20',w=98,h=122,jaw=.9),
 baxter=dict(name='Baxter',c='F2AE2E',skin='F0B892',hair='C4562A',w=122,h=126,jaw=.98),
 wren=dict(name='Wren',c='8FBF52',skin='F3CBA9',hair='33232B',w=92,h=116,jaw=.82),
 mags=dict(name='Mags',c='B56BB8',skin='EDBE9F',hair='C9CDD6',w=94,h=126,jaw=.84),
 theo=dict(name='Theo',c='6DB7E0',skin='F2C6A0',hair='7A4A2C',w=88,h=138,jaw=.84),
 otis=dict(name='Otis',c='6E86E8',skin='5E3727',hair='DAD7D2',w=112,h=120,jaw=.98),
 sam=dict(name='Sam',c='E2A33B',skin='8A5638',hair='1D1620',w=100,h=124,jaw=.92),
 eng=dict(name='Depth',c='7FE0B8',skin='7FE0B8',hair='7FE0B8',w=100,h=120,jaw=.9),
 nico=dict(name='Nico',c='F4F0E6',skin='D79F74',hair='1F1B2B',w=96,h=124,jaw=.88))
PL=['juno','baxter','wren','mags','theo','otis']
MOOD=dict(talk=(0,0,.25),smile=(-6,.0,1.0),flat=(3,0,0.0),worry=(-6,-.32,-.45),sad=(-2,-.35,-.8),shock=(-20,-.1,-.3))
def headpath(w,h,j):
    p=skia.Path(); t=-h; b=h
    p.moveTo(0,t); p.cubicTo(w*.78,t,w,t*.55,w,-h*.05); p.cubicTo(w,h*.45,w*j*.82,b*.98,0,b); p.cubicTo(-w*j*.82,b*.98,-w,h*.45,-w,-h*.05); p.cubicTo(-w,t*.55,-w*.78,t,0,t); return p
def blink(t,seed):
    per=3.1+(seed%5)*.37; u=(t+seed*1.13)%per
    return max(0,1-abs(u-.09)/.09) if u<.18 else 0
def arm(c,x0,y0,x1,y1,x2,y2,colr,skin,w=70):
    p=path([(x0,y0),(x1,y1),(x2,y2)],False)
    c.drawPath(p,stroke(dk(colr,.22),w+8)); c.drawPath(p,stroke(colr,w))
    a=math.atan2(y2-y1,x2-x1)
    with at(c,x2+math.cos(a)*30,y2+math.sin(a)*30,1,math.degrees(a)+90):
        rr(c,-w*.46,8,w*.92,22,8,fill(lt(colr,.5)))
        for i in range(4): rr(c,-31+i*16,-62+abs(i-1.4)*7,14,52,7,fill(skin))
        rr(c,-32,-26,64,44,18,fill(skin))
        with at(c,-28,-6,1,-38): rr(c,-9,-34,17,42,8,fill(skin))
def char(c,who,x,y,s=1,t=0,mouth=0,wide=.5,mood='flat',look=(0,0),talk=False,gest=0,flip=False,arms=True):
    d=CH[who]; seed=list(CH).index(who); sk=d['skin']; hr=d['hair']; w,h=d['w'],d['h']; cc=d['c']
    br=math.sin(t*1.7+seed)*3
    act=1 if talk else .35
    tilt=(math.sin(t*1.3+seed*2)*1.6+math.sin(t*2.9+seed)*1.4*act); nod=-mouth*7*act+math.sin(t*2.3+seed)*2*act
    if mood=='shock': nod-=12
    by,ba,bs=MOOD[mood]
    c.save(); c.translate(x,y); c.scale(-s if flip else s,s)
    hy=-238+br+nod
    # hair back
    with at(c,0,hy,1,tilt):
        hp=fill(dk(hr,.18))
        if who=='juno':
            for i in range(13):
                a=math.pi*(-.18+1.36*i/12); circ(c,-math.cos(a)*(w+26),-math.sin(a)*(h+10)+4,52,hp)
            circ(c,0,-40,w+38,hp)
        elif who=='wren': c.drawPath(path([(-w-20,-20),(-w-26,-h-26,0,-h-26),(w+26,-h-26,w+20,-20),(w+30,92),(w-6,112),(-w+6,112),(-w-30,92)]),hp)
        elif who=='mags':
            c.drawPath(path([(-w-14,10),(-w-40,-h-150,0,-h-158),(w+40,-h-150,w+14,10),]),hp)
        elif who=='nico': circ(c,34,-h-24,38,hp)
        elif who=='ellis': pass
    # torso
    sw=dict(baxter=265,wren=178,theo=186,mags=190,otis=232,juno=200,ellis=208,nico=200,sam=222)[who]
    tor=path([(-70,-78+br*.6),(-sw*.75,-62,-sw,18),(-sw-22,120,-sw-14,520),(sw+14,520),(sw+22,120,sw,18),(sw*.75,-62,70,-78+br*.6)])
    c.drawPath(tor,fill(cc if who!='nico' else 'EDE7DA',1,lin((-sw,0),(sw,120),[col(lt(cc,.10)),col(cc),col(dk(cc,.28))],[0,.45,1])))
    nw=52 if who!='baxter' else 80
    # neck
    c.drawPath(path([(-nw,-150),(-nw-6,-70),(0,-22+br*.5),(nw+6,-70),(nw,-150)]),fill(dk(sk,.26)))
    c.save(); 
    if who=='ellis':
        c.drawPath(path([(-62,-82),(0,150),(62,-82),(0,-20)]),fill('F6EBD6'))
        c.drawPath(path([(-15,-34),(15,-34),(24,120),(0,150),(-24,120)]),fill('1F7A78'))
        for q in(-1,1): c.drawPath(path([(q*58,-86),(q*128,-46),(q*112,40),(q*142,52),(0,190)]),fill(dk(cc,.32)))
        rr(c,96,66,58,12,3,fill('F6EBD6'))
    elif who=='juno':
        for q in(-1,1): c.drawPath(path([(q*56,-88),(q*124,-60),(q*70,30),(0,-14)]),fill(dk(cc,.25)))
        line(c,0,-10,0,500,stroke('F6D9A0',7)); rr(c,-10,18,20,30,5,fill('F6D9A0')); rr(c,70,70,84,70,8,fill(dk(cc,.2))); rr(c,60,60,104,20,6,fill(dk(cc,.3)))
    elif who=='baxter':
        c.drawPath(path([(-84,-84),(0,20),(84,-84),(60,-110),(0,-50),(-60,-110)]),fill('2A6F78'))
        line(c,0,10,0,500,stroke('FFFFFF',8)); 
        for q in(-1,1): line(c,q*(sw-34),30,q*(sw-10),500,stroke('2A6F78',22))
        circ(c,120,96,34,fill('2A6F78')); txt(c,'2G',120,110,38,'big','FFFFFF')
    elif who=='wren':
        c.drawPath(path([(-54,-84),(0,120),(54,-84),(0,-20)]),fill('FBF3E3'))
        for q in(-1,1): c.drawPath(path([(q*52,-92),(q*92,-58),(q*40,14),(0,-22)]),fill('FFFFFF')); line(c,q*56,-60,q*4,140,stroke(dk(cc,.35),12))
        line(c,0,140,0,500,stroke(dk(cc,.35),10))
        for i in range(3): circ(c,22,190+i*80,10,fill('F6EBD6'))
    elif who=='mags':
        c.drawPath(path([(-90,-74),(0,96),(90,-74),(0,-16)]),fill(dk(sk,.08)))
        for i in range(11):
            a=math.pi*i/10; circ(c,-math.cos(a)*74,-46+math.sin(a)*58,12,fill('FFF7EA')); circ(c,-math.cos(a)*74-3,-49+math.sin(a)*58,4,fill('FFFFFF'))
    elif who=='theo':
        for q in(-1,1): c.drawPath(path([(q*50,-92),(q*96,-62),(q*44,2),(0,-24)]),fill('FFFFFF'))
        for i in range(3): line(c,-sw-8,150+i*60,sw+8,150+i*60,stroke('FFFFFF',14,.75))
    elif who=='otis':
        c.drawPath(path([(-60,-84),(0,170),(60,-84),(0,-24)]),fill('F6EBD6')); c.drawPath(path([(-14,-30),(14,-30),(22,120),(0,156),(-22,120)]),fill('B53B31'))
        for q in(-1,1): line(c,q*62,-70,0,180,stroke(dk(cc,.35),14))
    elif who=='sam':
        c.drawPath(path([(-80,-86),(0,34),(80,-86),(56,-112),(0,-44),(-56,-112)]),fill(dk(cc,.3)))
        for i in range(5): line(c,-sw-12,150+i*58,sw+12,150+i*58,stroke(dk(cc,.22),7,.55))
        [c.drawPath(path([(q*78,-84),(q*150,-60,q*112,64)],False),stroke('241A2E',17)) for q in(-1,1)]
        for q in(-1,1): rr(c,q*108-31,46,62,92,24,fill('241A2E')); rr(c,q*108-20,58,40,68,16,fill('FF5A36'))
    elif who=='nico':
        for q in(-1,1): c.drawPath(path([(q*52,-92),(q*100,-62),(q*46,8),(0,-24)]),fill('FFFFFF'))
        line(c,0,0,0,500,stroke('B9B2A4',4)); rr(c,64,64,76,80,6,fill('DDD6C6')); rr(c,84,34,10,60,3,fill('F2AE2E')); rr(c,104,42,10,52,3,fill('D9472F'))
    c.restore()
    with at(c,0,hy,1,tilt):
        # ears
        if who not in('wren',):
            for q in(-1,1): oval(c,q*(w+4),6,20,28,fill(dk(sk,.12)))
        hp=headpath(w,h,d['jaw'])
        c.drawPath(hp,fill(sk,1,lin((-w,-h),(w,h*.8),[col(lt(sk,.14)),col(sk),col(dk(sk,.20))],[0,.5,1])))
        c.save(); c.clipPath(hp,skia.ClipOp.kIntersect,True)
        for q in(-1,1): circ(c,q*56,34,30,fill('E0503A',.13))
        c.restore()
        lx,ly=look[0]*9,look[1]*7
        ex=40 if who!='baxter' else 46; ey=-8
        bl=blink(t,seed) if not(who=='wren' and mood=='flat') else 0
        if who=='baxter' : pass
        # eyes
        rx,ry=(19,23) if mood!='shock' else (22,29)
        for q in(-1,1):
            X=q*ex+lx*.35
            c.save(); e=skia.Path(); e.addOval(skia.Rect.MakeLTRB(X-rx,ey-ry,X+rx,ey+ry)); c.clipPath(e,skia.ClipOp.kIntersect,True)
            c.drawPaint(fill('FFFBF2')); circ(c,X+lx,ey+ly+1,12.5,fill('2A1A1E')); circ(c,X+lx+4,ey+ly-4,4,fill('FFFFFF'))
            lid=(.16 if mood not in('shock',) else 0)+(.18 if who in('mags',) else 0)+(.12 if mood in('sad','flat') else 0); lid=max(lid,bl)
            c.drawRect(skia.Rect.MakeLTRB(X-rx-2,ey-ry-2,X+rx+2,ey-ry+lid*ry*2.05),fill(dk(sk,.16)))
            if mood=='smile': oval(c,X,ey+ry+17,rx+8,20,fill(sk))
            c.restore()
            c.drawArc(skia.Rect.MakeLTRB(X-rx,ey-ry+lid*ry*2,X+rx,ey+ry),200,140,False,stroke('2A1A1E',5 if who in('mags','juno','ellis','wren') else 3.5)) if bl<.5 else line(c,X-rx,ey+ry*.7,X+rx,ey+ry*.7,stroke('2A1A1E',5))
            # brow
            byy=ey-42+by-(mouth*5 if talk else 0); dd=ba*q*24
            bc=dk(hr,.15) if who not in('ellis',) else 'C9B48F'
            line(c,X-22,byy+dd*.5,X+22,byy-dd*.5,stroke(bc,11 if who in('baxter','otis') else 8))
        # nose
        c.drawPath(path([(2,ey+18),(16+lx*.3,46,2,48)],False),stroke(dk(sk,.32),6))
        # beard under mouth
        my=78 if who!='theo' else 84
        if who=='baxter':
            c.save(); c.clipPath(headpath(w+10,h+22,1),skia.ClipOp.kIntersect,True)
            b=path([(-w-12,8),(-w+22,22),(-54,56,-30,50),(0,40,30,50),(54,56,w-22,22),(w+12,8),(w+14,h+30),(-w-14,h+30)])
            c.drawPath(b,fill(hr)); c.restore()
        # mouth
        mw=30+wide*12+(6 if bs>.5 else 0); mo=mouth*34*(1.2 if mood=='shock' else 1)
        if mood=='shock': mo=max(mo,16)
        lipc=dict(mags='C22F45',ellis='7E2E2A',juno='8E3328').get(who,dk(sk,.45))
        if mo<3:
            c.drawPath(path([(-mw,my-bs*7),(0,my+bs*13,mw,my-bs*7)],False),stroke(lipc,8 if who in('mags','ellis','juno') else 6))
        else:
            mw*=1-.22*(1-wide)*min(1,mouth*1.4); up=my-6-bs*4
            m=path([(-mw,up),(0,up-4-mo*.15,mw,up),(mw*.9,up+mo*1.5+6,0,up+mo*1.55+6),(-mw*.9,up+mo*1.5+6,-mw,up)])
            c.drawPath(m,fill('4A141C')); c.save(); c.clipPath(m,skia.ClipOp.kIntersect,True)
            rr(c,-mw*.75,up-10,mw*1.5,10+min(9,mo*.45),4,fill('FFF8EC')); oval(c,0,up+mo*1.5+10,mw*.6,11+mo*.1,fill('D8606A')); c.restore()
            c.drawPath(m,stroke(lipc,7 if who in('mags','ellis','juno') else 4))
        hf=fill(hr)
        if who=='juno':
            for i in range(9):
                a=math.pi*(.12+.76*i/8); circ(c,-math.cos(a)*(w-4),-math.sin(a)*(h-10)-8,33,hf)
            for q in(-1,1): circ(c,q*(w+8),58,20,stroke('F6C75A',6))
            c.drawPath(path([(-w-10,-52),(0,-h-34,w+10,-52),(w+2,-86),(0,-h-66,-w-2,-86)]),fill('F6C75A'))
        elif who=='baxter':
            c.drawPath(path([(-w-2,-46),(-w-8,-h-34,-20,-h-30),(70,-h-44,w+4,-46),(w-20,-78),(0,-104,-w+20,-78)]),hf)
            c.drawPath(path([(-w-3,-40),(0,-84,w+3,-40),(w+2,-74),(0,-118,-w-2,-74)]),fill('D9472F')); 
        elif who=='wren':
            c.drawPath(path([(-w-14,70),(-w-20,-h-16,0,-h-16),(w+20,-h-16,w+14,70),(w-14,60),(w-16,-44),(0,-62,-w+16,-44),(-w+14,60)]),hf)
            for q in(-1,1): circ(c,q*41,ey+1,33,stroke('B8862D',6)); circ(c,q*41,ey+1,33,fill('FFFFFF',.08))
            line(c,-8,ey-2,8,ey-2,stroke('B8862D',6))
        elif who=='mags':
            c.drawPath(path([(-w-6,0),(-w-34,-h-130,0,-h-140),(w+34,-h-130,w+6,0),(w-10,-66,20,-84),(-50,-92,-w-6,0)]),hf)
            for k in range(3): c.drawPath(path([(-w+4-k*2,-60-k*44),(0,-h-10-k*36,w-4+k*2,-70-k*44)],False),stroke(dk(hr,.2),6))
            for q in(-1,1):
                c.drawPath(path([(q*10,ey-14),(q*44,ey-26,q*86,ey-36),(q*78,ey+26,q*42,ey+28),(q*12,ey+26,q*10,ey-14)]),stroke('7A2F86',8))
            circ(c,-w-2,44,11,fill('FFF7EA')); circ(c,w+2,44,11,fill('FFF7EA'))
        elif who=='theo':
            c.drawPath(path([(-w-4,-34),(-w-22,-h+10),(-w+2,-h-16),(-w+14,-h-46),(-24,-h-22),(6,-h-56),(26,-h-22),(62,-h-44),(60,-h-8),(w+16,-h+6),(w+4,-34),(w-20,-84),(10,-66),(-20,-92),(-w+22,-70)]),hf)
            for q in(-1,1):
                for i in range(3): circ(c,q*(44+i*12),28+(i%2)*9,3.4,fill('C0784A'))
            with at(c,w+6,-22,1,-62): rr(c,-52,-6,104,12,3,fill('F2AE2E')); c.drawPath(path([(52,-6),(70,0),(52,6)]),fill('3A2A22'))
        elif who=='otis':
            c.drawPath(path([(-w-6,-62),(-w-26,-h-34,0,-h-36),(w+26,-h-34,w+6,-62)]),fill('2C3564'))
            c.drawPath(path([(-w-10,-52),(0,-86,w+10,-52),(w+8,-76),(0,-108,-w-8,-76)]),fill('1C2347'))
            c.drawPath(path([(-78,-66),(0,-94,78,-66),(60,-36),(0,-60,-60,-36)]),fill('0F1430'))
            circ(c,0,-h-2,15,fill('F6C75A'))
            c.drawPath(path([(-58,my-14),(-30,my-42,0,my-30),(30,my-42,58,my-14),(30,my-6,0,my-14),(-30,my-6,-58,my-14)]),hf)
        elif who=='ellis':
            c.drawPath(path([(-w-6,-20),(-w-22,-h-10,-30,-h-34),(60,-h-78,w+14,-h-4),(w+16,-70,w+4,-22),(w-8,-70,50,-86),(-40,-70,-w+14,-74),(-w+4,-50,-w-6,-20)]),hf)
            c.drawPath(path([(-60,-h-4),(10,-h-46,78,-h-10)],False),stroke(dk(hr,.15),7))
            for q in(-1,1): circ(c,q*(w+6),44,10,fill('F6C75A'))
        elif who=='sam':
            c.drawPath(path([(-w-5,-14),(-w-12,-h-10),(-w+6,-h-40),(-20,-h-52),(40,-h-50),(w-4,-h-38),(w+12,-h-8),(w+5,-14),(w-9,-66),(0,-82,-w+9,-66)]),hf)
            for q in(-1,1): rr(c,q*41-33,ey-29,66,58,17,stroke('F4EAD5',8)); rr(c,q*41-33,ey-29,66,58,17,fill('FFFFFF',.07))
            line(c,-8,ey-6,8,ey-6,stroke('F4EAD5',8))
            c.drawPath(path([(-30,my-20),(0,my-34,30,my-20)],False),stroke(hr,11))
        elif who=='nico':
            c.drawPath(path([(-w-4,-20),(-w-16,-h-20,0,-h-22),(w+16,-h-20,w+4,-20),(w-10,-74),(0,-98,-w+10,-74)]),hf)
    if arms and gest>0:
        g=ease(gest); k=math.sin(t*3.1+seed)*14*act; k2=math.sin(t*2.2+seed*3)*12*act
        arm(c,sw-34,52,sw+44,330-g*30,sw+6+k,350-g*225+k2,cc if who!='nico' else 'EDE7DA',sk,64 if who!='baxter' else 84)
    c.restore()

# ---------- steel ----------
def linkring(c,x,y,kg,s=1,w=46,h=60,tint=None,glow=0):
    th=(3+kg*3.5)*s; r=skia.Rect.MakeXYWH(x-w*s,y-h*s,2*w*s,2*h*s)
    if glow>0:
        c.drawRoundRect(r,w*s,w*s,stroke('FF7A2A',th+16*s,glow*.35)); c.drawRoundRect(r,w*s,w*s,stroke('FF9A3A',th,1)); c.drawRoundRect(r,w*s,w*s,stroke('FFE9A8',th*.4,glow)); 
        if glow>.6: return
    base=tint or '9DB0B6'; a=1 if glow<=0 else 1-glow
    c.drawRoundRect(r,w*s,w*s,stroke(dk(base,.72),th+7*s,a))
    c.drawRoundRect(r,w*s,w*s,stroke(base,th,a,sh=lin((x-w*s-th,0),(x+w*s+th,0),[col(lt(base,.55)),col(base),col(dk(base,.45)),col(lt(base,.3))],[0,.35,.7,1]) if a==1 else None))
    r2=skia.Rect.MakeXYWH(x-w*s-th*.22,y-h*s-th*.22,2*w*s+th*.44,2*h*s+th*.44)
    c.drawArc(r2,190,70,False,stroke('FFFFFF',max(1.5,th*.14),.75*a))
def chain(c,x,y,kgs,s=1,pitch=92,tint=None,sway=0,gap_at=None,gap=0,glow=None,labels=False,lab_dx=112,hi=None,lcol='FFFFFF'):
    """x,y = top centre. returns bottom y"""
    pos=[]
    for i,k in enumerate(kgs):
        yy=y+(60+i*pitch)*s; xx=x+math.sin(sway)*((i+1)*pitch*s)*.05
        if gap_at is not None and i>gap_at: yy+=gap
        pos.append((xx,yy))
    for i,k in enumerate(kgs):
        if gap_at==i and gap>0:
            c.save(); c.clipRect(skia.Rect.MakeLTRB(-5000,-5000,5000,pos[i][1])); linkring(c,*pos[i],k,s,tint=tint); c.restore()
            c.save(); c.translate(0,gap); c.clipRect(skia.Rect.MakeLTRB(-5000,pos[i][1]+6*s,5000,5000)); linkring(c,*pos[i],k,s,tint=tint); c.restore(); continue
        linkring(c,*pos[i],k,s,tint=tint,glow=(glow[i] if glow else 0))
        if i>0 and not(gap_at==i-1 and gap>0):
            px,py=pos[i-1]; c.save(); c.clipRect(skia.Rect.MakeLTRB(px-90*s,py+20*s,px,py+100*s)); linkring(c,px,py,kgs[i-1],s,tint=tint,glow=(glow[i-1] if glow else 0)); c.restore()
    if labels:
        for i,k in enumerate(kgs):
            big=hi is not None and i in hi
            r=(40 if big else 34)*s; circ(c,pos[i][0]+lab_dx*s,pos[i][1],r,fill('E2401F' if big else '241820',.95)); txt(c,str(int(round(k))),pos[i][0]+lab_dx*s,pos[i][1]+r*.42,r*1.15,'big',lcol)
    return (pos[-1] if pos else (x,y))
def weight(c,x,y,kg,s=1,color='2B2328',label=True):
    with at(c,x,y,s):
        c.drawCircle(0,18,20,stroke('8FA0A6',11)); 
        c.drawPath(path([(-62,40),(62,40),(92,190),(92,206,76,206),(-76,206),(-92,206,-92,190)]),fill(color,1,lin((-90,0),(90,0),[col(lt(color,.28)),col(color),col(dk(color,.4))])))
        rr(c,-62,34,124,16,6,fill(lt(color,.25)))
        if label: txt(c,str(kg),0,146,84,'big','FFF1D0'); txt(c,'KILOS',0,184,30,'cb','FFF1D0')
def trophy(c,x,y,s=1):
    with at(c,x,y,s):
        g=lin((-120,0),(120,0),[col('FFE9A0'),col('F0B434'),col('A8681A'),col('F6CC5C')],[0,.35,.75,1])
        for q in(-1,1): c.drawArc(skia.Rect.MakeLTRB(q*100-58,-180,q*100+58,-50),0,360,False,stroke('C98A22',20))
        c.drawPath(path([(-112,-210),(112,-210),(104,-20,24,10),(24,70),(-24,70),(-24,10),(-104,-20,-112,-210)]),fill('F0B434',1,g))
        rr(c,-124,-224,248,26,10,fill('FFDF86')); rr(c,-82,64,164,30,8,fill('F0B434',1,g)); rr(c,-118,92,236,74,8,fill('3A2228')); rr(c,-84,108,168,42,5,fill('F0B434'))
        txt(c,'FIVE LINKS',0,138,23,'big','3A2228')
        linkring(c,0,-112,6,.62,tint='FFF1C0')

# ---------- backgrounds ----------
def mk_stage():
    s=surf(); c=s.getCanvas()
    c.drawPaint(fill('0',1,None) if 0 else fill('17474D',1,lin((0,0),(0,860),[col('0E2E36'),col('1D5C5F'),col('2A7672')])))
    for i in range(33): rr(c,i*60-10,0,46,860,0,fill('FFFFFF' if i%2 else '000000',.035))
    for i,(r,h) in enumerate([(620,'D9472F'),(500,'F2AE2E'),(385,'F3E6CF'),(275,'1F6A6C')]):
        c.drawCircle(960,820,r,fill(h,.92,rad((960,820),r,[col(dk(h,.30)),col(h)])))
    for i in range(24):
        a=math.pi*(1+i/23); line(c,960+math.cos(a)*660,820+math.sin(a)*660,960+math.cos(a)*(720+(i%2)*60),820+math.sin(a)*(720+(i%2)*60),stroke('F2AE2E',10,.9))
    c.drawRect(skia.Rect.MakeLTRB(0,800,1920,1080),fill('5A2A26',1,lin((0,800),(0,1080),[col('8C3E2E'),col('45201F')])))
    for i in range(-12,24): line(c,960+(i-6)*90,800,960+(i-6)*330,1080,stroke('2A1416',3,.4))
    c.drawRect(skia.Rect.MakeLTRB(0,792,1920,806),fill('F2AE2E'))
    for x in(180,520,1400,1740):
        line(c,x,0,x,110,stroke('0A1A1E',6)); c.drawPath(path([(x-64,176),(x-52,108,x,104),(x+52,108,x+64,176)]),fill('D9472F')); oval(c,x,177,56,12,fill('FFF0B8'))
        c.drawPath(path([(x-54,180),(x+54,180),(x+230,860),(x-230,860)]),fill('FFE9A8',1,lin((0,180),(0,860),[col('FFE9A8',.24),col('FFE9A8',0)])))
    return s.makeImageSnapshot()
def mk_shop():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('2A1A1E',1,lin((0,0),(0,1080),[col('2E1B22'),col('572B2A'),col('2A1519')])))
    for r in range(18):
        for k in range(17):
            x=k*124-(r%2)*62; rr(c,x,r*54,116,46,3,fill(['7A3A32','6C332E','84423A','713630'][(r*7+k*3)%4],.42))
    c.drawPaint(fill('FF8A3A',1,rad((960,1150),900,[col('FF9A3A',.55),col('FF6A2A',.18),col('FF6A2A',0)],[0,.5,1])))
    c.drawRect(skia.Rect.MakeLTRB(0,56,1920,92),fill('151015')); 
    for i in range(32): circ(c,30+i*62,74,6,fill('5B4A4C'))
    return s.makeImageSnapshot()
def mk_blue():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('1B3F8F',1,rad((960,480),1300,[col('2450AC'),col('142F70')])))
    for i in range(0,1920,40): line(c,i,0,i,1080,stroke('BFD4FF',2 if i%200==0 else 1,.22 if i%200==0 else .10,False))
    for i in range(0,1080,40): line(c,0,i,1920,i,stroke('BFD4FF',2 if i%200==0 else 1,.22 if i%200==0 else .10,False))
    return s.makeImageSnapshot()

def mk_room():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('241B38',1,lin((0,0),(0,1080),[col('1B152C'),col('37224C'),col('1D1530')])))
    for i in range(25): rr(c,i*80,0,3,1080,0,fill('000000',.16))
    r=random.Random(4); cs=['FF5A36','F2C14E','7FE0B8','F4EAD5','8C6BD8','4F8FC9']
    for side in(0,1540):
        for k in range(3):
            y=120+k*250; rr(c,side-20,y+176,420,20,4,fill('120C1C')); x=side+4
            while x<side+360:
                w=r.choice([34,40,46]); h=r.choice([150,160,168]); q=r.choice(cs); rr(c,x,y+176-h,w,h,4,fill(dk(q,.55))); rr(c,x+7,y+176-h+22,w-14,h*.45,2,fill(q,.55)); x+=w+4
    c.drawPaint(fill('FFE9A8',1,rad((960,380),1000,[col('FFD98A',.30),col('FF8A5A',.08),col('000000',0)],[0,.5,1])))
    c.drawRect(skia.Rect.MakeLTRB(0,930,1920,1080),fill('150F20'))
    return s.makeImageSnapshot()
def mk_desk():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('2B2140',1,rad((1450,420),1500,[col('4A2F63'),col('2A1F40'),col('171124')],[0,.5,1])))
    for x in(956,1884):
        rr(c,x-4,0,40,1080,0,fill('0E0A16',.75))
        for i in range(23): rr(c,x+6,i*48+10,20,28,5,fill('F4EAD5',.13))
    return s.makeImageSnapshot()
def mk_paper():
    s=surf(); c=s.getCanvas(); c.drawPaint(fill('F4EAD5',1,lin((0,0),(0,1080),[col('F7EFDC'),col('E9DBBE')])))
    for i in range(0,1920,48): line(c,i,0,i,1080,stroke('5C7F86',1.5,.18))
    for i in range(0,1080,48): line(c,0,i,1920,i,stroke('5C7F86',1.5,.18))
    return s.makeImageSnapshot()
BG=dict(room=mk_room(),desk=mk_desk(),paper=mk_paper()); BG['roomb']=blurred(BG['room'],9)
def bg(c,n,z=1,dx=0,dy=0):
    w,h=W_*z,H_*z; c.drawImageRect(BG[n],skia.Rect.MakeXYWH((W_-w)/2+dx,(H_-h)/2+dy,w,h),LINR)
def robot(c,x,y,s,t,mouth=0,mood='flat',look=(0,0)):
    g='7FE0B8'; b=math.sin(t*1.4)*3
    with at(c,x,y,s):
        c.drawPath(path([(-150,20),(-190,40,-196,120),(-206,520),(206,520),(196,120),(190,40,150,20)]),fill('CFC4AE',1,lin((-190,0),(200,100),[col('EFE6D2'),col('CFC4AE'),col('8D8272')],[0,.45,1])))
        rr(c,-110,110,220,150,16,fill('2A2140')); 
        for i in range(5):
            h=22+70*abs(math.sin(t*2.1+i*1.3))*(.35+.65*min(1,mouth*1.5)); rr(c,-84+i*36,240-h,24,h,5,fill([g,'F2C14E','FF5A36',g,'F2C14E'][i]))
        rr(c,-46,-70,92,110,10,fill('6E6458'))
        for i in range(4): line(c,-46,-52+i*24,46,-52+i*24,stroke('463E3A',6))
        with at(c,0,-215+b-mouth*5,1,math.sin(t*.9)*1.8):
            line(c,60,-140,104,-226,stroke('6E6458',10)); circ(c,104,-230,15,fill('FF5A36')); circ(c,104,-230,15+8*abs(math.sin(t*2)),fill('FF5A36',.25))
            rr(c,-172,-140,344,290,38,fill('6E6458')); rr(c,-172,-148,344,286,38,fill('CFC4AE',1,lin((-170,-140),(170,140),[col('F4ECDA'),col('CFC4AE'),col('9A8F7E')],[0,.5,1])))
            rr(c,-138,-116,276,206,30,fill('10231F')); rr(c,-138,-116,276,206,30,fill(g,1,rad((0,-20),190,[col(g,.30),col(g,.03)])))
            bl=blink(t,3); lx,ly=look[0]*12,look[1]*9
            for q in(-1,1):
                h=52*(1-bl)+5
                if mood=='smile': c.drawArc(skia.Rect.MakeLTRB(q*62-28+lx,-68+ly,q*62+28+lx,-8+ly),190,160,False,stroke(g,13))
                else: rr(c,q*62-19+lx,-44-h/2+ly,38,h,10,fill(g)); 
            n=13
            for i in range(n):
                h=5+mouth*46*(.45+.55*abs(math.sin(t*23+i*1.9)))*(1-abs(i-6)/8); rr(c,-84+i*13.4,42-h/2,8,h,4,fill(g))
            for i in range(9): line(c,-132,-104+i*24,132,-104+i*24,stroke('000000',3,.16))
            for i in range(3): circ(c,92+i*24,114,7,fill(['FF5A36','F2C14E','7A6F60'][i]))
            txt(c,'DEPTH',-146,122,26,'big','4A4038','l')
