from lib import *
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
DUR=31.0
G={}
SUN=V((1,-.42,.80)).normalized()
A=V((-1.9,0,0)); B=V((1.35,.35,0))
rnd=random.Random(4)
def setup():
    g=G; s=bpy.context.scene
    world((.012,.017,.035),1.0)
    # stars + earth
    st=mat('star','#ffffff',emit='#dfe8ff',es=6)
    me=bpy.data.meshes.new('st'); vs=[];fs=[]
    for i in range(420):
        a=rnd.uniform(-1.3,1.3); e=rnd.uniform(-.1,1.3); d=V((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e)))*170; r=rnd.choice([.13,.16,.2,.32])
        x=d.cross(V((0,0,1))).normalized()*r; y=x.cross(d).normalized()*r; k=len(vs); vs+=[d-x,d-y,d+x,d+y]; fs.append((k,k+1,k+2,k+3))
    me.from_pydata(vs,[],fs); o=bpy.data.objects.new('st',me); s.collection.objects.link(o); me.materials.append(st)
    em=mat('earth','#1b4f9c',.35); nt=em.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links.new; N=nt.nodes.new
    tc=N('ShaderNodeTexCoord'); n1=N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=2.6; n1.inputs['Detail'].default_value=9; L(tc.outputs['Generated'],n1.inputs['Vector'])
    r1=N('ShaderNodeValToRGB'); r1.color_ramp.elements[0].position=.5; r1.color_ramp.elements[0].color=(*hexc('#0d3f8f'),1); r1.color_ramp.elements[1].position=.56; r1.color_ramp.elements[1].color=(*hexc('#4f8a4a'),1); L(n1.outputs[0],r1.inputs[0])
    n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=7; n2.inputs['Detail'].default_value=10; n2.inputs['Distortion'].default_value=1.2; L(tc.outputs['Generated'],n2.inputs['Vector'])
    r2=N('ShaderNodeValToRGB'); r2.color_ramp.elements[0].position=.48; r2.color_ramp.elements[1].position=.68; L(n2.outputs[0],r2.inputs[0])
    mx=N('ShaderNodeMixRGB'); L(r2.outputs[0],mx.inputs[0]); L(r1.outputs[0],mx.inputs[1]); mx.inputs[2].default_value=(1,1,1,1); L(mx.outputs[0],b.inputs['Base Color'])
    g['earth']=sph(60,(-14,104,-30),em,seg=128)
    at=bpy.data.materials.new('atm'); at.use_nodes=True; nt=at.node_tree; nt.nodes.clear(); N=nt.nodes.new; L=nt.links.new
    ou=N('ShaderNodeOutputMaterial'); mi=N('ShaderNodeMixShader'); tr=N('ShaderNodeBsdfTransparent'); e=N('ShaderNodeEmission'); e.inputs[0].default_value=(.18,.5,1,1); e.inputs[1].default_value=1.4
    lw=N('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; rr=N('ShaderNodeValToRGB'); el=rr.color_ramp.elements; el[0].position=.0; el[0].color=(0,0,0,1); el[1].position=.86; el[1].color=(.75,.75,.75,1); q=el.new(1.0); q.color=(0,0,0,1)
    L(lw.outputs[1],rr.inputs[0]); L(rr.outputs[0],mi.inputs[0]); L(tr.outputs[0],mi.inputs[1]); L(e.outputs[0],mi.inputs[2]); L(mi.outputs[0],ou.inputs[0])
    a=sph(62.2,(-14,104,-30),at,seg=128); a.visible_shadow=False
    light('SUN',SUN*20,5.2,(1,.95,.86),tgt=(0,0,0),angle=.008)
    light('AREA',(-5,-6,5),130,(.55,.72,1),6,tgt=(0,0,.7)); light('AREA',(-2,6,4),260,(.45,.65,1),5,tgt=(0,0,.5))
    # deck
    ms=[mat('d%d'%i,c,.55,.25,bump=(9,.06)) for i,c in enumerate(['#b9bec8','#aab0bc','#c6cad2','#9aa2b0'])]
    dk=mat('dk','#2c3340',.6,.5); yl=mat('yl','#f2b01e',.45,coat=.4); cu=mat('cu','#c96f3a',.35,.8)
    box((14,8,.5),(0,-.2,-.32),dk,bev=.05)
    for i in range(-8,8):
        for j in range(-4,4):
            box((.82,.82,.1),(i*.86+.4,j*.86+.35,-.05),rnd.choice(ms),bev=.02)
            if rnd.random()<.35:
                for u,v in ((-.33,-.33),(.33,-.33),(-.33,.33),(.33,.33)): cyl(.028,.03,(i*.86+.4+u,j*.86+.35+v,.005),dk,bev=.005,v=10)
    for y in (3.35,):
        for i in range(-7,8): cyl(.035,.6,(i*.95,y,.3),yl,bev=0,v=16)
        tube([(-7,y,.6),(0,y,.6),(7,y,.6)],.04,yl)
    for k,(x0,x1,y) in enumerate(((-5,-2.9,1.9),(-1,.6,2.3))): tube([(x0,y,.07),((x0+x1)/2,y,.07),(x1,y,.07),(x1,3.2,.07)],.05,cu)
    for (x,y,sz) in ((-3.6,2.2,.9),(-.3,2.9,.5),(3.9,2.3,.8)): box((sz,sz*.7,sz*.8),(x,y,sz*.4),ms[1],bev=.06); box((sz*.7,.03,sz*.16),(x,y-sz*.36,sz*.5),yl,bev=.01)
    # solar wing (casts the shade)
    pv=mat('pv','#0d2a6b',.18,.3,coat=1); fr=mat('fr','#e4e7ec',.4,.6)
    W=empty('wing',(3.1,-.1,0)); W.rotation_euler=(0,-.1,0)
    box((.07,3.6,2.5),(0,0,1.65),fr,W,bev=.02)
    for i in range(6):
        for j in range(4):
            for sx in (-1,1): box((.03,.54,.55),(sx*.035,-1.48+i*.59,.76+j*.595),pv,W,bev=.008)
    for y in (-1.2,1.2): cyl(.07,.5,(0,y,.22),fr,W)
    # sockets
    g['socks']=[]
    for p in (A,B):
        e=empty('sock',p); cyl(.36,.06,(0,0,.03),dk,e); tor(.33,.03,(0,0,.06),yl,e); g['socks'].append(e)
    # antenna
    wh=mat('white','#eef0f3',.4,coat=.3); hot=g['hot']=mat('dish','#eef0f3',.4,coat=.2)
    R=g['ant']=empty('ant'); box((.5,.44,.34),(0,0,.24),wh,R,bev=.05); cyl(.05,.75,(0,0,.75),fr,R)
    box((.36,.02,.2),(0,-.225,.24),dk,R,bev=.005)
    H=g['dishroot']=empty('dish',(0,0,1.12),R); H.rotation_euler=(math.radians(38),0,math.radians(-28))
    prof=[(.02,0)]+[(r,.42*r*r/.36) for r in [i*.62/14 for i in range(1,15)]]+[(.64,.45)]
    d=lathe(prof,(0,0,0),hot,H,solid=.025); tor(.635,.022,(0,0,.445),wh,H)
    for a in range(3): 
        x,y=math.cos(a*2.094)*.55,math.sin(a*2.094)*.55; tube([(x,y,.36),(x*.5,y*.5,.52),(0,0,.66)],.012,fr,H)
    g['feed']=mat('feed','#d8342c',.4,emit='#ff2a1a',es=0); sph(.065,(0,0,.66),g['feed'],H)
    # status sign
    S=g['sign']=empty('sign',(-.02,-.30,.0),R)
    g['bars']=[];g['barm']=[]
    BB=g['bb']=empty('bb',(0,0,1.95),R); box((.98,.06,.66),(0,.05,.29),dk,BB,bev=.05)
    for i in range(4):
        m=mat('bar%d'%i,'#20262e',.5); h=.14+i*.115; o=box((.15,.05,h),(-.31+i*.205,0,.06+h/2),m,BB,bev=.02); g['barm'].append(m)
    g['xm']=mat('x','#ff2020',emit='#ff1408',es=1.7); X=g['X']=empty('X',(0,-.05,.29),BB)
    box((.58,.04,.1),(0,0,0),g['xm'],X,rot=(0,.785,0)); box((.58,.04,.1),(0,0,0),g['xm'],X,rot=(0,-.785,0))
    cyl(.025,.5,(.0,.1,-.18),fr,BB,bev=0)
    # amplifier modules
    def amp(col,name):
        e=empty(name); box((.32,.16,.17),(0,0,0),mat(name,col,.35,coat=.5),e,bev=.025)
        for i in range(3): box((.05,.02,.1),(-.09+i*.09,-.082,0),dk,e,bev=.004)
        return e
    g['old']=amp('#4a4038','old'); g['new']=amp('#35c46a','new')
    # robot Patch
    og=mat('og','#ff7a1a',.38,coat=.6); cr=mat('cr','#fff1da',.42,coat=.4); bk=mat('bk','#10141b',.15,coat=1); gy=mat('gy','#6c7687',.45,.5)
    g['eyem']=mat('eye','#7ff3ff',emit='#22d8ff',es=1.6)
    r=g['bot']=empty('bot'); b=g['body']=empty('body',(0,0,.62),r)
    box((.6,.46,.52),(0,0,0),og,b,bev=.15,seg=6); box((.4,.06,.26),(0,-.22,.0),cr,b,bev=.03); cyl(.05,.04,(.1,-.26,.03),yl,b,rot=(1.57,0,0)); box((.14,.03,.035),(-.08,-.255,.05),gy,b,bev=.01); box((.14,.03,.035),(-.08,-.255,-.02),gy,b,bev=.01)
    box((.42,.16,.42),(0,.27,.03),cr,b,bev=.06)
    cyl(.17,.2,(0,0,-.32),gy,b,r2=.10,bev=.01); g['jet']=mat('jet','#9fe8ff',emit='#38b0ff',es=3); g['flame']=lathe([(.0,-.34),(.05,-.2),(.085,-.06),(.07,0),(0,.0)],(0,0,-.42),g['jet'],b)
    h=g['head']=empty('head',(0,0,.5),b); cyl(.09,.14,(0,0,-.2),gy,h); box((.74,.5,.5),(0,0,.1),cr,h,bev=.17,seg=7); box((.6,.08,.36),(0,-.235,.1),bk,h,bev=.1,seg=5)
    for sx in (-1,1): cyl(.1,.09,(sx*.39,0,.1),og,h,rot=(0,1.57,0),bev=.02)
    cyl(.014,.24,(.2,.05,.44),gy,h,bev=0); g['tip']=mat('tip','#ffcf3a',emit='#ffa000',es=.8); sph(.045,(.2,.05,.57),g['tip'],h)
    g['eyes']=[box((.105,.03,.17),(sx*.13,-.275,.1),g['eyem'],h,bev=.05,seg=5) for sx in (-1,1)]
    g['mouth']=box((.12,.03,.025),(0,-.275,-.02),g['eyem'],h,bev=.012)
    g['smile']=tube([(-.13,-.285,.0),(-.07,-.285,-.065),(.07,-.285,-.065),(.13,-.285,.0)],.016,g['eyem'],h)
    g['soot']=[sph(.09,(x,y,z),mat('soot','#0c0a09',1),h,scale=(1,.35,.7)) for x,y,z in ((-.27,-.22,.27),(.25,-.23,-.03),(.05,-.2,.33))]
    g['arm']=[tube([(0,0,0)]*4,.05,gy) for _ in range(2)]
    g['hand']=[]
    for i in range(2):
        e=empty('hand'); sph(.085,(0,0,0),og,e); 
        for a in (-1,0,1): box((.035,.12,.04),(a*.045,-.09,0),cr,e,bev=.015,rot=(0,0,-a*.35))
        g['hand'].append(e)
    # cargo pod (visible) + shadow caster (hidden to camera)
    c=g['pod']=empty('pod'); cyl(.7,2.2,(0,0,0),wh,c,rot=(0,1.57,0),bev=.12); cyl(.72,.25,(-.3,0,0),og,c,rot=(0,1.57,0)); cyl(.35,.4,(1.25,0,0),gy,c,rot=(0,-1.57,0),r2=.2); 
    for sy in (-1,1): box((.9,1.6,.05),(0,sy*1.5,0),pv,c,bev=.01)
    k=g['caster']=box((2.6,2.6,.1),(0,0,0),dk,bev=.2); k.visible_camera=False; k.visible_diffuse=False; k.visible_glossy=False
    # sparks & puffs
    sm=mat('spark','#ffd24a',emit='#ffb52e',es=14); g['sp']=[(sph(.018,(0,0,-9),sm,seg=8),V((rnd.gauss(0,1),rnd.gauss(-.3,.8),rnd.gauss(.5,.8))),rnd.uniform(.35,.9)) for _ in range(46)]
    pm=mat('puff','#9a9aa2',1,alpha=.55); g['pf']=[(sph(.13,(0,0,-9),pm,seg=20),V((rnd.gauss(0,.35),rnd.gauss(-.1,.3),rnd.uniform(.4,1.0))),rnd.uniform(.6,1.1)) for _ in range(9)]
    for o,_,_ in g['pf']: o.visible_shadow=False
    # console screen for ending
    C=g['con']=empty('con',(-.05,-1.05,0)); box((1.5,.16,1.02),(0,0,.95),gy,C,bev=.08); box((1.36,.03,.88),(0,-.08,.95),mat('scr','#04131c',.25,emit='#06283a',es=.6),C,bev=.03); cyl(.07,.5,(0,.02,.25),dk,C)
    tm=mat('tm','#8ff7ff',emit='#50e8ff',es=1.3); ty=mat('ty','#ffd84a',emit='#ffb81a',es=1.5)
    rot=(math.pi/2,0,0)
    g['m1']=[text('1 NEW MESSAGE',.135,(0,-.1,1.0),ty,C,rot,F)]
    g['m3']=[text('P.S.',.12,(0,-.1,1.25),tm,C,rot,F),text('NICE WORK,',.15,(0,-.1,1.03),ty,C,rot,F),text('PATCH!',.2,(0,-.1,.80),ty,C,rot,F)]
    g['m2']=[text('FROM EARTH · 3 DAYS AGO',.072,(0,-.1,1.27),tm,C,rot,F),text('TIP: KEEP THE',.128,(0,-.1,1.07),ty,C,rot,F),text('ANTENNA',.17,(0,-.1,.885),ty,C,rot,F),text('IN THE SHADE',.135,(0,-.1,.70),ty,C,rot,F)]
def sparks(t,evs):
    ev=[e for e in evs if e[0]<=t<e[0]+.9]
    for i,(o,v,l) in enumerate(G['sp']):
        if ev and t-ev[-1][0]<l:
            u=(t-ev[-1][0]); o.location=V(ev[-1][1])+v*1.25*(1-math.exp(-3*u))/1.6; k=(1-u/l)*1.2; o.scale=(k,k,k)
        else: o.location=(0,0,-9)
def puffs(t,evs):
    ev=[e for e in evs if e[0]<=t<e[0]+1.2]
    for o,v,l in G['pf']:
        if ev and t-ev[-1][0]<l:
            u=(t-ev[-1][0])/l; o.location=V(ev[-1][1])+v*u*.8; k=.5+1.3*u; k*=1-u**4; o.scale=(k,)*3
        else: o.location=(0,0,-9)
def bars(n,dead):
    for i,m in enumerate(G['barm']):
        on=i<n; setemit(m,'#10ff50',1.8 if on else 0); P(m)['Base Color'].default_value=(*hexc('#25d060' if on else '#3a424e'),1)
    show(G['X'],dead)
def pose(t):
    g=G; show(g['con'],False); show(g['pod'],False); g['caster'].location=(0,0,60)
    apos=A.copy(); arot=V((0,0,0)); heat=1; n=0; dead=True; oldp=None; newp=None
    bot=V((-.7,-.35,0)); yaw=-1.0; hy=0; hp=0; tilt=0; eye=1; blink=1; mouth='flat'; soot=t>6.6; hands=None; lean=0
    spE=[(.12,A+V((-.05,-.2,1.3))),(1.35,A+V((.1,-.1,1.0))),(6.55,A+V((.05,-.25,.6))),(11.9,A+V((0,-.2,1.2)))]; pfE=[(.15,A+V((0,-.1,1.4))),(1.4,A+V((0,-.1,1.4))),(6.6,A+V((.1,-.3,.7))),(12.0,A+V((0,-.1,1.3)))]
    fl=(math.sin(t*47)>-.2)
    if t<2.7:   # A: failure
        n=(4 if t<.12 else 0); dead=t>=.12 and (t>.7 or fl); heat=1
        jump=back(t,.15,.5); bot=V((-.78+.2*jump,-.5-.1*jump,.0+.12*pulse(t,.12,.3,.3,.6))); yaw=-.95; lean=-.25*pulse(t,.12,.3,.8,1.4); eye=1.35 if t<1.3 else .55; hy=0; mouth='o' if t<1.3 else 'flat'
        hands=[bot+V((-.35,-.35,.95+.25*(1-ss(t,1.2,1.7)))),bot+V((.3,-.45,.95+.25*(1-ss(t,1.2,1.7))))]
        look(V((-.9,-4.7,1.75))+V((-.1*t,.12*t,0)),(-1.32,0,1.2),46); cs=shake(t,.12,.05)
    elif t<7.7: # B: fix 1
        u=t; out=ss(u,3.1,3.5); inn=ss(u,4.2,4.75)
        n=int(clamp((u-4.95)/.13,0,4)) if u<6.2 else (4 if u<6.55 and fl else 0); dead=u<4.9 or u>=6.55
        heat=keys(u,[(4.0,1),(4.8,.0),(5.3,0),(6.55,1)])
        slot=A+V((0,-.24,.24)); oldp=lerp(slot,slot+V((.1,-.45,.1)),out) if u<3.5 else slot+V((.1-(u-3.5)*1.2,-.45-(u-3.5)*1.0,.1+(u-3.5)*1.4))
        newp=lerp(V((-1.2,-.85,.55)),slot,inn) if u>3.6 else None
        bot=V((-1.05,-.62,0)); yaw=-.9; hp=.25*(1-ss(u,4.8,5.2)); 
        tgt=oldp if u<3.5 else (newp or slot)
        hands=[V(tgt)+V((.05,-.1,.05)),V(tgt)+V((.2,-.05,.02))]
        if u>4.85:
            joy=pulse(u,4.95,5.25,6.2,6.5); hands=[bot+V((-.4,-.3,.75+.75*joy)),bot+V((.38,-.45,.75+.75*joy))]; eye=1.15; mouth='smile' if u<6.5 else 'flat'; bot.z+=.14*abs(math.sin((u-4.95)*6))*joy; yaw=-.9+.75*ss(u,4.95,5.3)
            if u>6.55: yaw=-.15; lean=-.3*pulse(u,6.55,6.65,6.75,7.1); eye=1.4 if u<6.75 else .3; blink=0.1 if 7.15<u<7.28 else 1; hands=[bot+V((-.42,-.2,.45)),bot+V((.42,-.25,.45))]
        look(V((-.75,-4.0,1.45))+V((.0,.1*(u-2.7),0)),lerp(V((-1.35,0,1.15)),V((-1.35,0,1.25)),ss(u,4.7,5.2)),50); cs=shake(t,6.55,.06)
        if u<3.5 or oldp: pass
    elif t<13.2: # C: clue
        u=t; cov=pulse(u,9.0,9.45,11.35,11.8)
        px=lerp(4.0,-6.8,(u-8.3)/4.2); show(g['pod'],True); g['pod'].location=(px+.2,5.5,4.6); g['pod'].rotation_euler=(.25,.05,.05)
        cx=lerp(3.4,-3.4,(u-8.45)/3.95); 
        g['caster'].location=A+V((cx*1.0,0,.8))+SUN*9
        heat=keys(u,[(9.1,1),(9.9,0),(11.5,0),(11.95,1)]); n=int(clamp((u-9.55)/.14,0,4)) if u<11.7 else (4 if fl and u<11.95 else 0); dead=not(9.5<u<11.95)
        if 9.2<u<9.5: dead=fl
        bot=V((-.55,-.55,0)); yaw=-.2 if u<9.6 else lerp(-.2,-1.05,ss(u,9.6,9.9)); hp=.35*(1-ss(u,8.7,9.0)) ; eye=.55 if u<9.6 else 1.35; mouth='flat' if u<9.8 else 'o'
        hands=[bot+V((-.35,-.3,.5)),bot+V((.4,-.3,.5))]
        if u>10.6: yaw=lerp(-1.05,-2.2,pulse(u,10.6,10.9,11.3,11.6)); hp=-.35*pulse(u,10.6,10.9,11.3,11.6)
        if u>12.3:
            yaw=lerp(-1.05,.9,ss(u,12.3,12.7)); mouth='smile'; hands[1]=lerp(bot+V((.4,-.3,.5)),bot+V((.45,-.35,1.75)),back(u,12.3,12.7))
        look((-.75,-5.6,1.75),lerp(V((-1.05,0,1.55)),V((-1.0,0,1.5)),ss(u,8,12)),54); cs=shake(t,11.95,.03)
    elif t<18.3: # D: carry
        u=t; pull=ss(u,13.9,14.25); go=ss(u,14.5,17.4)
        tug=.03*math.sin(u*40)*pulse(u,13.3,13.4,13.8,13.9)
        path=lerp(A,B,go); apos=path+V((tug,-.55*pulse(go,0,.15,.85,1.),.55*pull*(1-ss(u,17.6,18.0)))); arot=V((0,.10*math.sin(u*5)*pulse(u,14.3,14.6,17.2,17.6)-.2*pulse(u,14.4,14.9,16.6,17.3),0))
        bot=path+V((.72,-.42-.5*pulse(go,0,.15,.85,1.),.08*pull)); bot.x=min(bot.x,2.2)
        if u>17.4: pass
        yaw=lerp(-1.1,.75,pulse(u,14.4,14.8,17.1,17.5)); eye=1 if u>13.9 else .6; mouth='smile' if u>13.9 else 'flat'; hp=.1
        hands=[apos+V((.22,-.2,.36)),apos+V((.24,-.02,.22))]
        inS=ss(apos.x,-.6,.3); heat=1-inS; dead=True
        cx=lerp(-1.1,1.35,ss(u,14.6,17.6)); look((cx-.1,-5.2,1.75),(cx,0,1.25),50); cs=shake(t,18.0,.04)
    elif t<22.6: # E: works
        u=t; apos=B.copy(); heat=0; n=int(clamp((u-18.8)/.32,0,4)); dead=u<18.75
        bot=V((.42,-.75,0)); yaw=1.0; hp=.1; eye=.8 if u<18.8 else 1.3; mouth='flat' if u<18.8 else 'o' if u<20 else 'smile'
        joy=ss(u,20.05,20.4); hands=[bot+V((-.35,-.4,.6+1.0*joy)),bot+V((.4,-.4,.6+1.0*joy))]
        bot.z=.22*abs(math.sin((u-20.05)*5.2))*joy*(1-ss(u,21.9,22.4)); yaw=1.0-1.0*joy; tilt=.12*math.sin((u-20)*10.4)*joy
        look(V((.75,-4.9,1.65))+V((0,.12*(u-18.3),0)),(.92,0,1.28),50); cs=V((0,0,0))
    else: # F: message
        u=t; apos=B.copy(); heat=0; n=4; dead=False; show(g['con'],True)
        g['con'].location=(.55,-1.35,-.24)
        for o in g['m1']: o.hide_render=not(22.7<u<24.0 and math.sin(u*16)>-.6)
        for i,o in enumerate(g['m2']): o.hide_render=u<24.05+(.0,.25,.5,.75)[i] or u>28.1
        for i,o in enumerate(g['m3']): o.hide_render=u<28.3+i*.3
        bot=V((.05,-.55,.52)); yaw=.28; hp=.35 ; eye=1.2 if u<25.4 else 1.5 if u<25.9 else .25; mouth='smile' if u<25.0 else 'flat'
        hands=[bot+V((-.33,-.45,.5)),bot+V((.45,-.38,.5))]
        if u>26.1:
            k=ss(u,26.1,26.45); hands[0]=lerp(hands[0],bot+V((-.02,-.62,1.22)),k); hp=.35+.28*k; yaw=lerp(.28,0,k); tilt=.1*k; bot.z-=.08*k
        if u>28.6:
            k=ss(u,28.75,29.1); hands[0]=lerp(hands[0],bot+V((-.5,-.35,1.2)),k); hands[1]=lerp(hands[1],bot+V((.55,-.3,1.2)),k); hp=lerp(hp,.12,k); tilt=lerp(tilt,.1*math.sin(u*7),k); eye=1.3; mouth='smile'; bot.z+=.1*abs(math.sin((u-28.9)*5.5))*k
        look(V((.45,-4.9,1.6))+V((0,.10*(u-22.6),0)),(.45,-.5,1.37),50); cs=shake(t,26.43,.02)
    c=bpy.context.scene.camera; c.location+=cs
    g['ant'].location=apos; g['ant'].rotation_euler=arot
    P(g['hot'])['Base Color'].default_value=(*lerp(V(hexc('#eef0f3')),V(hexc('#ff5a30')),heat*.8),1); setemit(g['hot'],'#ff2a08',heat*(1.1+.25*math.sin(t*20))); setemit(g['feed'],'#ff2a1a' if n==0 else '#30ff70',4)
    g['dishroot'].rotation_euler=(math.radians(38)+.015*heat*math.sin(t*60),.012*heat*math.sin(t*73),math.radians(-28))
    bars(n,dead)
    slot=apos+V((0,-.24,.24))
    g['old'].location=oldp if oldp else (slot if t<2.7 else V((0,0,-9))); g['new'].location=newp if newp else (slot if t>=4.75 else V((0,0,-9)))
    if oldp: g['old'].rotation_euler=(max(0,t-3.5)*4,max(0,t-3.5)*3,0)
    # bot
    bot=V(bot); bot.z+=.05+.03*math.sin(t*3.3); g['bot'].location=bot; g['bot'].rotation_euler=(0,0,yaw); g['body'].rotation_euler=(lean,tilt,0); g['head'].rotation_euler=(hp,tilt*.6,hy)
    bl=blink*(.08 if (t%2.9)<.1 and t>1 else 1)
    for i,e in enumerate(g['eyes']): e.scale=(min(1.15,.7+.3*eye),1,.8*eye*bl)
    g['smile'].hide_render=mouth!='smile'; g['mouth'].hide_render=mouth=='smile'
    g['mouth'].scale={'flat':(1,1,1),'smile':(1.5,1,1.3),'o':(.55,1,3)}[mouth]
    g['flame'].scale=(1,1,.85+.25*math.sin(t*50))
    for o in g['soot']: o.hide_render=not soot
    M=Matrix.Translation(bot)@Matrix.Rotation(yaw,4,'Z')@Matrix.Translation((0,0,.62))@Euler((lean,tilt,0)).to_matrix().to_4x4()
    shs=[M@V((-.3,0,.12)),M@V((.3,0,.12))]
    if (hands[0]-shs[0]).length+(hands[1]-shs[1]).length>(hands[1]-shs[0]).length+(hands[0]-shs[1]).length: hands=hands[::-1]
    for i in range(2):
        sh=shs[i]; hd=V(hands[i]); limb(g['arm'][i],sh,hd,1.0,(0,-.2,-1)); g['hand'][i].location=hd; g['hand'][i].rotation_euler=(hd-sh).to_track_quat('-Y','Z').to_euler()
    sparks(t,spE); puffs(t,pfE)
if __name__=='__main__': run(DUR,setup,pose)
