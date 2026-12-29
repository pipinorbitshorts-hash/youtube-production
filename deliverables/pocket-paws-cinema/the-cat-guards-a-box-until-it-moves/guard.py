from cat import *
DUR=31.0; G={}
BX=V((.62,.15,0)); W,Dp,Hh=.50,.40,.60
def setup():
    g=G; world((.75,.82,.95),.55); s=bpy.context.scene; s.view_settings.exposure=.35
    wd=[mat('w%d'%i,c,.38,coat=.25,noise=(4,.75)) for i,c in enumerate(['#b98656','#a97548','#c39363','#9d6b42'])]; rr=random.Random(2)
    for i in range(-9,10):
        x=i*.42; off=rr.uniform(0,2)
        for j in range(-3,3): box((.412,2.2,.06),(x,j*2.21+off,-.03),rr.choice(wd),bev=.006,seg=1)
    wall=mat('wall','#8fb3ad',.9); wh=mat('white','#f3efe6',.5)
    box((14,.1,6),(0,3.0,3),wall,bev=0); box((14,.06,.28),(0,2.92,.14),wh,bev=.02)
    rug=mat('rug','#e9dcc3',1,bump=(60,.6)); rg2=mat('rug2','#cf6a4e',1,bump=(60,.6)); cyl(1.75,.03,(.0,.25,.012),rg2,bev=.012,v=96); cyl(1.58,.034,(.0,.25,.014),rug,bev=.012,v=96)
    sofa=mat('sofa','#3f5f8a',.9,bump=(80,.3)); box((2.6,.95,.55),(-1.6,2.3,.42),sofa,bev=.16,seg=5); box((2.6,.35,1.15),(-1.6,2.7,.75),sofa,bev=.15,seg=5); box((.4,.95,.85),(-.15,2.3,.5),sofa,bev=.15,seg=5); box((.6,.22,.5),(-.75,2.25,.95),mat('cush','#f0b84a',.9,bump=(60,.3)),bev=.1,seg=5,rot=(-.25,0,.15))
    pot=mat('pot','#d9d2c5',.4); lf=mat('leaf','#3c7d42',.45); lathe([(0,0),(.22,0),(.3,.5),(.26,.5),(.25,.42),(0,.42)],(1.75,2.2,0),pot)
    for i in range(14):
        a=i*2.4; l=rr.uniform(.4,.85); tube([(1.75,2.2,.42),(1.75+math.cos(a)*.1,2.2+math.sin(a)*.1,.42+l*.8),(1.75+math.cos(a)*l*.6,2.2+math.sin(a)*l*.5,.6+l)],.014,lf); sph(.17,(1.75+math.cos(a)*l*.6,2.2+math.sin(a)*l*.5,.62+l),lf,scale=(.5,1.2,.12),rot=(.5,0,a-1.57),seg=16)
    fr=mat('frame','#6b4326',.4); box((.9,.05,1.1),(.55,2.92,2.35),fr,bev=.02); box((.78,.05,.98),(.55,2.9,2.35),mat('art','#f4d9a8',.8),bev=0); sph(.2,(.55,2.87,2.35),mat('fish','#e2683c',.6),scale=(1.3,.1,.8)); 
    bpy.ops.mesh.primitive_cone_add(vertices=3,radius1=.17,depth=.02); q=bpy.context.object; q.rotation_euler=(1.57,0,-1.57); q.location=(.24,2.87,2.35); q.data.materials.append(bpy.data.materials['fish'])
    light('AREA',(-3.6,-2.6,4.2),460,(1,.90,.76),1.6,tgt=(0,.3,.4)); light('AREA',(3.6,-3.2,2.6),130,(.75,.87,1),3,tgt=(0,.3,.6)); light('AREA',(.5,2.3,4.5),110,(1,.93,.85),2.5,tgt=(0,.3,.8))
    # box
    cb=mat('card','#c79a62',.85,bump=(30,.08)); cb2=mat('card2','#a97d49',.9); tp=mat('tape','#e2cf9d',.3,coat=.5)
    B=g['box']=empty('box'); box((2*W,.02,Hh),(0,-Dp,Hh/2),cb,B,bev=.004); box((2*W,.02,Hh),(0,Dp,Hh/2),cb,B,bev=.004); box((.02,2*Dp,Hh),(-W,0,Hh/2),cb,B,bev=.004); box((.02,2*Dp,Hh),(W,0,Hh/2),cb,B,bev=.004); box((2*W,2*Dp,.02),(0,0,.012),cb2,B,bev=0)
    box((.13,.004,.16),(0,-Dp-.012,Hh-.08),tp,B,bev=0)
    ink=mat('ink','#5a3a1c',.9); 
    for dx in (-.32,-.24): box((.022,.004,.14),(dx,-Dp-.012,.16),ink,B,bev=0); bpy.ops.mesh.primitive_cone_add(vertices=3,radius1=.045,depth=.004); q=bpy.context.object; q.rotation_euler=(1.5708,0,0); q.location=(dx,-Dp-.012,.25); q.data.materials.append(ink); q.parent=B; q.rotation_euler=(-1.5708,math.pi,0)
    g['fl']=[]
    for (px,py,sx,sy) in ((0,-Dp,2*W,Dp),(0,Dp,2*W,Dp),(-W,0,W*.9,2*Dp),(W,0,W*.9,2*Dp)):
        e=empty('flap',(px,py,Hh+(.012 if sx>sy*1.5 else .0)),B); d=(0,-math.copysign(Dp/2,py)) if px==0 else (-math.copysign(W*.45,px),0); box((sx*.985,sy*.985,.014),(d[0],d[1],0),cb,e,bev=.004); g['fl'].append(e)
    # toys
    bl=mat('ball','#e23b4e',.35,coat=.6); b2=mat('ball2','#ffd34d',.35,coat=.6); K=g['ball']=empty('ball'); sph(.13,(0,0,0),bl,K); tor(.128,.016,(0,0,0),b2,K); tor(.128,.016,(0,0,0),b2,K,rot=(1.57,0,0))
    dk=mat('vac','#22262e',.3,coat=.8); vg=mat('vac2','#59616e',.3,.6); g['led']=mat('led','#40e0ff',emit='#28c8ff',es=2); R=g['vac']=empty('vac'); cyl(.36,.13,(0,0,.10),dk,R,bev=.035,v=72); cyl(.25,.02,(0,0,.17),vg,R); cyl(.07,.05,(0,.06,.19),dk,R); 
    for sx in (-1,1): box((.07,.02,.045),(sx*.11,-.352,.115),g['led'],R,bev=.015)
    g['cat']=Cat(1,seed=1)
    P1=dict(base='#8d8a88',dark='#45434a',light='#f6f1ea'); P2=dict(base='#f3dfc0',dark='#d9a868',light='#fffaf0'); P3=dict(base='#e08a35',dark='#a34f14',light='#fbf1e2')
    g['kit']=[Cat(.44,p,2400,seed=11+i,headscale=1.22) for i,p in enumerate((P3,P1,P2))]
def sit(t,**k):
    p={**SIT}; w=math.sin(t*1.9)*.10; w2=math.sin(t*1.9-1)*.18
    p['tail']=[(-.18,.12,-.2),(-.40,.06,-.3),(-.58,-.08,-.3+.05*max(0,w2)),(-.66,-.28+w,-.3+.1*max(0,w2)),(-.62+w,-.46+w,-.28+.18*max(0,w2))]; br=.008*math.sin(t*3); p['chest']=(0,-.10,.86+br); p['head']=(0,-.30,1.30+br); p.update(k); return p
def swat(t,t0,p,far=.46,z=.35):
    u=t-t0; k=keys(u,[(-.28,0),(-.08,1),(.0,2),(.10,2.6),(.35,0)]) if -.28<u<.35 else 0
    if k==0: return p
    pts=[V(p['fr']),V((-.26,-.42,.75)),V((-far,-.52,z)),V((-far+.02,-.30,z-.08))]; i=min(2,int(k)); p['fr']=tuple(lerp(pts[i],pts[i+1],k-i)); p['pawpitch']=(0,.5); 
    p['chest']=(-.05*min(k,2)/2,-.14,.85); return p
def pose(t):
    g=G; C=g['cat']; KT=g['kit']; ball=V((0,0,-5)); vac=V((0,0,-5)); vy=0; bs=V((0,0,0)); br=V((0,0,0)); fl=0; cp=V((-.42,.25,0)); yaw=-.18; ks=[0,0,0]; pop=lambda t0,h=1: back(t,t0,t0+.28,2.2)*h
    khr=[(0,0,0)]*3; kb=[1,1,1]
    scoot=0
    def boxjolt(t0,a=1.):
        nonlocal bs,br
        u=t-t0
        if 0<=u<.55: bs=bs+V((.0,0,.16*a*max(0,math.sin(min(u/.24,1)*math.pi))+.04*a*max(0,math.sin((u-.26)/.16*math.pi))*(u>.26 and u<.42))); br=br+V((.05*a*math.sin(u*30),.10*a*math.sin(u*24),0))*(1-u/.55)
    if t<6.3:
        p=sit(t,hrot=(.10,0,0))
        if t<3.1:
            bx=keys(t,[(0,-1.42),(.42,-1.13)]) if t<.42 else -1.13-3.4*(1-math.exp(-1.6*(t-.42))); ball=V((bx,-.42-.35*max(0,t-.42),.13+max(0,.42*math.sin(clamp((t-.42)/.5)*math.pi)))); 
            tr=ss(t,1.0,1.6); p['hrot']=(lerp(.38,.05,tr),0,lerp(-.75,0,tr)); p['pupil']=lerp(1,.4,tr); p['look_']=(-.6*(1-tr),-.3*(1-tr)); p=swat(t+.0,.42,p,.55,.26)
            if t>2.0: p['blink']=1-.6*pulse(t,2.0,2.3,2.7,3.0)
            look((-.35,-5.0,1.0),(-.02,0,.80),60)
        else:
            vx=keys(t,[(3.1,-1.95),(4.45,-1.28)]) if t<4.62 else (-1.28 if t<5.2 else lerp(-1.28,-3.4,ss(t,5.2,6.6))); 
            for h in (4.62,4.92,5.2): vx-=.05*pulse(t,h,h+.05,h+.1,h+.25)
            vac=V((vx,-.38,0)); vy=1.57+(0 if t<4.62 else .5*math.sin((t-4.62)*9)*ss(t,4.62,4.8)*(1-ss(t,5.2,5.4)))+math.pi*ss(t,5.2,5.6); a=ss(t,3.3,3.8)
            tr=ss(t,5.7,6.1); p['hrot']=(lerp(.55*a,.05,tr),0,-.85*a*(1-tr)); p['pupil']=.75; p['look_']=(-.4*a*(1-tr),-.6*a*(1-tr)); p['ears']=((.5*a*(1-tr),0),(.5*a*(1-tr),0))
            for h in (4.62,4.92,5.2): p=swat(t,h,p,.56,.30)
            look((-.35+.03*(t-3),-5.0,1.05),(-.10,0,.78),58)
        kw=p
    elif t<9.2:
        p=sit(t,hrot=(-.05,.0,.0)); q=pulse(t,7.0,7.5,7.9,8.4); p['blink']=1-.93*q; p['pupil']=.35; p['ears']=(.0,.25*pulse(t,8.4,8.5,8.6,8.8)); p['hrot']=(-.10,.05*math.sin(t),.28*ss(t,8.5,8.9)); kw=p
        look((-.15+.05*(t-6.3),-4.0+.12*(t-6.3),1.35),(-.08,0,1.02),64)
    elif t<12.0:
        boxjolt(9.65,1); boxjolt(10.95,1.35); scoot=.10*ss(t,10.95,11.2)
        st=ss(t,9.68,9.82); kw=sit(t,hrot=(.0,0,0)); tr=ss(t,9.95,10.45); kw['hrot']=(.18*tr,.10*tr,.95*tr); kw['pupil']=lerp(.35,1.05,st); kw['look_']=(.7*tr,-.4*tr); kw['ears']=((.35*st,0),(.05,.0)); kw['head']=(0,-.27,1.30+.10*pulse(t,9.68,9.78,9.9,10.2))
        if t>10.97:
            u=ss(t,10.97,11.3); arch=dict(hips=(0,.36,.92),chest=(0,-.30,.86),head=(0,-.55,1.02),fl=(.13,-.36,.05),fr=(-.13,-.30,.05),bl=(.15,.28,.05),br=(-.15,.36,.05),tail=[(0,.10,.2),(0,.14,.42),(0,.12,.64),(0,.05,.86),(0,-.05,1.05)],pupil=1.1,hrot=(.12,0,.12),blink=1)
            kw=mixp({k:v for k,v in kw.items() if k not in('ears','look_','pawpitch')},arch,u); kw['ears']=(.9*u,.9*u); cp=cp+V((-.42*u,.10*u,.55*math.sin(math.pi*lin(t,10.97,11.4)))); yaw=lerp(-.18,1.05,u)
        look((.0,-5.4,1.15),(-.04,0,.86),58)
    elif t<17.0:
        boxjolt(16.05,1.3); scoot=.10+.0
        ap=ss(t,12.2,13.4); fb=ss(t,16.07,16.4); x=lerp(-1.0,-.62,ap)-.30*fb; cp=V((x,.22,.32*math.sin(math.pi*lin(t,16.07,16.42)))); yaw=1.30
        w=pulse(t,13.3,13.5,14.0,14.15)*math.sin(t*26); pk=lambda h:pulse(t,h-.22,h,h+.06,h+.3)
        cr={**CROUCH}; cr['hips']=(.075*w,.55,.60); cr['tail']=[(.05*w,.2,.0),(.1*w,.42,-.05),(.18*w,.62,-.1),(.2*math.sin(t*9),.80,-.1),(.35*math.sin(t*9-.6),.95,-.05)]; cr['head']=(0,-.70-.05*ap,.62); cr['hrot']=(.02,0,.0); cr['pupil']=1.1; cr['blink']=1
        k=pk(14.55)+pk(15.35); cr['fr']=tuple(lerp(V(cr['fr']),V((-.10,-1.02,.42)),k)); 
        sp=(ap*3)%1 if 0<ap<1 else 0; cr['fl']=(.15,-.62+.10*math.sin(sp*6.28),.05+.06*max(0,math.sin(sp*6.28))); cr['bl']=(.18,.42-.1*math.sin(sp*6.28),.05+.05*max(0,-math.sin(sp*6.28)))
        kw=mixp(cr,dict(hips=(0,.42,.74),chest=(0,-.22,.78),head=(0,-.42,1.08),fl=(.13,-.36,.05),fr=(-.13,-.30,.05),bl=(.15,.38,.05),br=(-.15,.40,.05),pupil=1.15,hrot=(.05,0,0),tail=[(0,.10,.2),(0,.14,.42),(0,.12,.64),(0,.05,.86),(0,-.05,1.05)]),fb); kw['ears']=(.15+.7*fb,.15+.7*fb); kw['pawpitch']=(0,.9*k)
        bs=bs+V((.02*pk(14.55)+.02*pk(15.35),0,0)); look((-.05+.02*(t-12),-5.0,.95),(-.14,0,.72),58)
    elif t<20.2:
        scoot=.10; kw={**STAND,'hips':(0,.55,.70)}; cp=V((-1.6,.3,0)); yaw=1.3; kw=mixp(kw,kw,0)
        fl=.10*pulse(t,17.25,17.35,17.45,17.6)+.16*pulse(t,17.75,17.85,17.95,18.1)+ss(t,18.35,18.6)*1.0; ks[0]=.0 if t<18.35 else pop(18.38); boxjolt(17.3,.25); boxjolt(17.8,.3)
        khr[0]=(.0,.22*pulse(t,19.1,19.3,19.7,19.9),-.5*pulse(t,18.9,19.1,19.8,20.1)); kb[0]=.06 if 19.4<t<19.5 else 1
        look((.35,-3.9,1.45),(.62,0,.76),62)
    elif t<23.7:
        scoot=.10; fl=1; ks[0]=1; a=ss(t,20.4,21.35); b_=pulse(t,21.35,21.45,21.55,21.9); cp=V((-.84,-.02,0)); yaw=1.45
        kw=mixp(dict(hips=(0,.55,.72),chest=(0,-.30,.74),head=(0,-.56,1.04),hrot=(.0,0,0),pupil=1.0),dict(hips=(0,.42,.76),chest=(0,-.42,.80),head=(0,-.80,1.13),hrot=(.34,0,0),pupil=.8,fl=(.12,-.46,.05),fr=(-.12,-.40,.05)),a); kw['blink']=1-.93*pulse(t,21.8,22.2,22.7,23.1); kw['ears']=(.0,.0); kw['head']=tuple(V(kw['head'])+V((0,-.03*b_,0)))
        khr[0]=(-.08,.0,-1.25*ss(t,20.3,20.6)); kb[0]=1-.93*pulse(t,21.35,21.45,21.7,21.85); 
        look((.1,-3.9,1.35),(.02,0,.88),60)
    else:
        scoot=.10; fl=1; ks=[1,0 if t<24.0 else pop(24.0),0 if t<24.65 else pop(24.65)]; sd=ss(t,24.9,25.7)
        a=dict(hips=(0,.42,.76),chest=(0,-.42,.80),head=(0,-.80,1.13),hrot=(.34,0,0),pupil=.6,fl=(.12,-.46,.05),fr=(-.12,-.40,.05)); S={k:v for k,v in sit(t,pupil=.5,blink=1,hrot=(.02,0,0)).items()}
        kw=mixp(a,S,sd); cp=lerp(V((-.84,-.02,0)),V((-.42,.25,0)),sd)+V((0,0,.12*math.sin(math.pi*sd))); yaw=lerp(1.45,-.18,sd)
        if t<24.9: kw['hrot']=(.12,.10*ss(t,24.1,24.3),0); kw['pupil']=1.0; kw['ears']=(.1,.1)
        if t>26.5:
            bx=keys(t,[(26.6,-1.95),(27.52,-1.13)]) if t<27.52 else -1.13-3.4*(1-math.exp(-1.6*(t-27.52))); ball=V((bx,-.42-.35*max(0,t-27.52),.13+max(0,.42*math.sin(clamp((t-27.52)/.5)*math.pi))))
            f=pulse(t,26.7,27.0,28.2,28.6); kw['hrot']=(.38*f,0,-.75*f); kw['pupil']=lerp(.45,1,f); kw['look_']=(-.6*f,-.3*f); kw=swat(t,27.52,kw,.55,.26)
            for i in range(3): khr[i]=(.1*f,0,-1.0*f)
        if t>29.0:
            q=pulse(t,29.3,29.7,30.1,30.5); kw['blink']=1-.93*q; 
            for i in range(3): khr[i]=(0,.22*(-1)**i*ss(t,29.1+.12*i,29.4+.12*i),0)
        else: khr=[(x,y+(.10*math.sin(t*3+i) if t<26.5 else 0),z) for i,(x,y,z) in enumerate(khr)]
        look((.0,-5.1,1.12),(.04,0,.80),59)
    c=bpy.context.scene.camera
    for h in (9.65,10.95,16.05): c.location+=shake(t,h,.03,.35)
    B=g['box']; B.location=BX+V((scoot,0,0))+bs; B.rotation_euler=br
    an=1.95*fl; g['fl'][0].rotation_euler=(3.95*fl,0,0); g['fl'][1].rotation_euler=(-an,0,0); g['fl'][2].rotation_euler=(0,-lerp(an,3.95*fl,clamp(ks[0])),0); g['fl'][3].rotation_euler=(0,an,0)
    g['ball'].location=ball; g['ball'].rotation_euler=(.4,ball.x/.13,0); g['vac'].location=vac; g['vac'].rotation_euler=(0,0,vy); setemit(g['led'],'#28c8ff' if not 4.6<t<6.3 else '#ff3a20',2)
    C.pose(loc=cp,yaw=yaw,**kw)
    for i,k in enumerate(KT):
        x=(lerp(-.20,.04,ss(t,23.9,24.4)) if t>18.2 else -.2,-.215,.27)[i]; y=(-.17,-.02,-.02)[i]; show(k.root,ks[i]>0); up=(ks[i]-1)*.62
        k.pose(loc=B.location+V((x,y,(.05,.06,.06)[i]+up)),yaw=0,hips=(0,.30,.55),chest=(0,.0,1.10),head=(0,-.14,1.62+.02*math.sin(t*3+i)),hrot=khr[i],fl=(.17,-.44 if i==0 else -.72,1.36),fr=(-.17,-.44 if i==0 else -.72,1.36),bl=(.08,.30,.05),br=(-.08,.30,.05),flat=0,pupil=.9,blink=kb[i] if (t+i*.9)%2.6>.1 else .07,tail=[(0,.02,-.2),(0,.0,-.4),(0,-.1,-.45),(0,-.3,-.45),(0,-.5,-.45)])
if __name__=='__main__': run(DUR,setup,pose)
