from man import *
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
DUR=36.0; G={}; Z0=.98; S_=.62
def soft(m):
    nt=m.node_tree; nt.nodes.clear(); N=nt.nodes.new; L=nt.links.new; ou=N('ShaderNodeOutputMaterial'); mi=N('ShaderNodeMixShader'); tr=N('ShaderNodeBsdfTransparent'); e=N('ShaderNodeEmission'); e.inputs[0].default_value=(1,.93,.85,1); e.inputs[1].default_value=.55
    lw=N('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; a=N('ShaderNodeMath'); a.operation='SUBTRACT'; a.inputs[0].default_value=1; p=N('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=2.5; q=N('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=.22
    L(lw.outputs[1],a.inputs[1]); L(a.outputs[0],p.inputs[0]); L(p.outputs[0],q.inputs[0]); L(q.outputs[0],mi.inputs[0]); L(tr.outputs[0],mi.inputs[1]); L(e.outputs[0],mi.inputs[2]); L(mi.outputs[0],ou.inputs[0])
def setup():
    g=G; world((.05,.055,.075),.6); bpy.context.scene.view_settings.exposure=.95
    wall=mat('wall','#3d5a66',.9); wall2=mat('wall2','#2f4650',.9); fl=mat('floor','#8a6a48',.3,coat=.4,noise=(3,.7)); wt=mat('white','#ece7dc',.5); gold=mat('gold','#d0a03c',.3,1); blk=mat('blk','#191512',.5); lea=mat('lea','#7a2f28',.4,coat=.4); wood=mat('wood','#6a4224',.5,noise=(6,.6)); ink=mat('ink','#1b1b1f',.8)
    for i in range(-6,7): box((.55,9,.06),(i*.555,-3.6,-.03),fl,bev=.006,seg=1)
    ox,z1=1.18,2.80
    g['front']=empty('fr'); FR=g['front']
    for s in (-1,1): box((2.4,.16,6),(s*(ox+1.2),.08,3),wall,FR,bev=0)
    box((2*ox,.16,Z0),(0,.08,Z0/2),wall,FR,bev=0); box((2*ox,.16,3.2),(0,.08,z1+1.6),wall,FR,bev=0); box((7.2,.05,.2),(0,-.02,.1),wt,FR,bev=.01)
    for s in (-1,1): box((.15,.16,z1-Z0+.28),(s*(ox+.06),-.05,(z1+Z0)/2),gold,FR,bev=.05,seg=4)
    for z in (Z0-.06,z1+.06): box((2*ox+.28,.16,.15),(0,-.05,z),gold,FR,bev=.05,seg=4)
    for s in (-1,1):
        for z in (Z0-.06,z1+.06): sph(.12,(s*(ox+.06),-.09,z),gold,FR,scale=(1,.6,1))
    g['back']=box((7.2,.1,6),(0,-7.0,3),wall2,bev=0); BK=empty('bk'); g['bk2']=BK
    for x,c in ((-1.25,'#c9683a'),(1.25,'#4f8a86')):
        box((.95,.08,1.2),(x,-6.92,1.75),gold,BK,bev=.03); box((.8,.1,1.05),(x,-6.9,1.75),mat('cv',c,.8,noise=(3,.45)),BK,bev=0)
    for s in (-1,1): box((.1,8,6),(s*3.3,-3.5,3),wall2,bev=0)
    # label
    L=empty('lab',(ox+.06-.42,-.045,.62)); box((.62,.03,.34),(0,0,0),wt,L,bev=.008); r=(1.5708,0,0); text('DINNER FOR',.075,(0,-.018,.07),ink,L,r,F); g['l7']=text('SEVEN',.115,(0,-.018,-.06),ink,L,r,F); g['l8']=text('EIGHT',.115,(0,-.018,-.06),ink,L,r,F); L.location=(0,-.03,.64)
    # bench + phone
    B=empty('bench',(0,-2.15,0)); box((1.7,.5,.12),(0,0,.44),lea,B,bev=.05,seg=4); [box((.07,.4,.4),(s*.7,0,.2),blk,B,bev=.01) for s in (-1,1)]
    ph=g['phone']=empty('ph'); box((.13,.24,.018),(0,0,0),blk,ph,bev=.006); g['scr']=mat('scr','#cfe8ff',.3,emit='#a8d4ff',es=2.5); box((.115,.215,.004),(0,0,.011),g['scr'],ph,bev=0)
    # painted room
    red=mat('pw','#6d1f24',.9,noise=(2.5,.55)); pf=mat('pf','#3a2216',.7,noise=(5,.5)); cl=mat('cloth','#f1e4c8',.8,noise=(4,.8))
    box((3.2,.1,2.6),(0,2.45,Z0+1.2),red,bev=0); box((3.2,2.5,.06),(0,1.2,Z0-.03),pf,bev=0); box((3.2,2.3,.06),(0,1.33,z1+.42),pf,bev=0)
    for s in (-1,1): box((.08,2.4,2.6),(s*1.5,1.3,Z0+1.2),red,bev=0); box((.42,.04,.56),(s*.72,2.38,Z0+1.42),gold,bev=.02); box((.33,.05,.46),(s*.72,2.375,Z0+1.42),mat('pp','#b98a4a' if s>0 else '#47695c',.8,noise=(6,.5)),bev=0)
    tz=Z0+.50; box((1.62,.62,.04),(0,1.22,tz),cl,bev=.015); box((1.60,.60,.26),(0,1.22,tz-.14),cl,bev=.02); g['tz']=tz
    fm=mat('flame','#ffd890',emit='#ffae40',es=9); wx=mat('wax','#fff3d8',.6,sss=.2); g['fl']=[]; g['pl']=[]
    for x in (-.5,0,.5): cyl(.035,.03,(x,1.3,tz+.03),gold); cyl(.016,.16,(x,1.3,tz+.11),wx,bev=.003); f=sph(.02,(x,1.3,tz+.225),fm,scale=(.75,.75,1.7),seg=16); f.visible_shadow=False; g['fl'].append(f)
    for x in (-.45,.45): g['pl'].append(light('POINT',(x,1.12,tz+.45),16,(1,.62,.28),.08))
    light('AREA',(0,.6,z1+.2),34,(1,.78,.5),1.2,tgt=(0,1.6,Z0+.5))
    soup=mat('soup','#d9822b',.25,coat=1); cer=mat('cer','#f7f3ea',.25,coat=.6)
    def bowl(loc,s=1): e=empty('bowl',loc); lathe([(0,0),(.05,.0),(.10,.05),(.115,.085),(.107,.085),(.09,.05),(0,.03)],(0,0,0),cer,e); cyl(.1,.006,(0,0,.068),soup,e,bev=0); e.scale=(s,)*3; return e
    for x in (-.64,-.22,.22,.64): bowl((x,1.40,tz+.02),.62)
    for s in (-1,1): bowl((s*.70,1.16,tz+.02),.62)
    rr=mat('app','#b8322a',.35,coat=.5)
    for i,(x,y) in enumerate(((-.27,1.1),(-.2,1.13),(-.24,1.17),(.28,1.12))): sph(.042,(x,y,tz+.06),rr,seg=16)
    g['bowl']=bowl((0,0,0),1.25); stm=mat('steam','#ffffff',1,alpha=.05,emit='#ffffff',es=.05); soft(stm); g['stm']=[sph(.05,(0,0,-9),stm,seg=16) for _ in range(12)]
    for o in g['stm']: o.visible_shadow=False
    # chairs
    def chair():
        e=empty('chair'); vel=mat('vel','#2c6b4f',.8)
        box((.32,.32,.05),(0,0,.30),vel,e,bev=.02); box((.32,.04,.36),(0,.15,.54),vel,e,bev=.02); box((.36,.035,.05),(0,.15,.74),gold,e,bev=.015)
        for x in (-.14,.14):
            for y in (-.14,.14): box((.035,.035,.29),(x,y,.145),wood,e,bev=.008)
        return e
    g['ch']=chair(); g['ch8']=chair()
    # people
    g['odd']=make_man(); g['guard']=make_man('#2b4a86','#8a5a3c','#1c2540',hair='#1a1412',glasses=False,cap='#22386a')
    spec=[('#8e2f5c','#f0c4a0','#e8d9b0',dict(hair='#7a3a1a',bun=True,stache=False,glasses=False)),('#3f7a5a','#8a5a3c','#e0b040',dict(hair='#1a1412',glasses=False)),('#5b4a9c','#f3cfae','#d85a4a',dict(hair='#e9e4da',bun=True,stache=False)),('#b5532a','#d79a70','#3a4a7a',dict(hair='#3a2418',stache=False,glasses=False)),('#29708a','#f0c4a0','#e8c050',dict(hair='#c8762c',glasses=False)),('#8a7a2a','#6e452c','#b0403a',dict(hair='#d8d4cc'))]
    g['guest']=[make_man(c,s,t,**k) for c,s,t,k in spec]
    for m in g['guest']: m['S'].scale=(S_,)*3; m['S'].location=(0,0,Z0)
    g['gp']=[((-.66,1.72),0),((-.22,1.78),0),((.22,1.78),0),((.66,1.72),0),((-1.02,1.2),math.pi/2),((1.02,1.2),-math.pi/2)]
    # hand delivering soup
    g['pa']=tube([(0,0,0)]*4,.04,mat('ps','#8e2f5c',.8)); h=g['ph_']=empty('phand'); sph(.055,(0,0,0),mat('psk','#f0c4a0',.5),h,scale=(1.2,1,.7))
    # sandwich
    sw=g['sw']=empty('sw'); bd=mat('bread','#d9a566',.8); 
    for z in (-.03,.03): box((.2,.13,.035),(0,0,z),bd,sw,bev=.014)
    box((.21,.14,.012),(0,0,0),mat('let','#6fa04a',.6),sw,bev=.004)
    # lights
    light('AREA',(0,-2.8,3.9),120,(.75,.86,1),2.4,tgt=(0,-2.4,0)); light('AREA',(1.9,-1.4,3.8),70,(1,.93,.82),.6,tgt=(0,0,1.7)); light('AREA',(-1.9,-1.2,2.6),45,(.7,.85,1),1.2,tgt=(0,-2.2,1.2))
    g['spill']=light('AREA',(0,.05,Z0+.9),0,(1,.62,.28),1.6,tgt=(0,-2.4,.6)); g['spill'].visible_camera=False
    num=mat('num','#ffe04a',emit='#ffc81e',es=2.2); g['num']=[text(str(i+1),.24,(0,0,-9),num,None,(1.5708,0,0),F,ext=.012) for i in range(6)]
def seat(m,x,y,yaw,t,**k):
    s=k.pop('sc',S_); d=dict(hands=((-.26,-.34,1.0),(.26,-.34,1.0)),feet=((-.1,-.15,.3),(.1,-.15,.3)),t=t); d.update(k); pose_man(m,(x/s,y/s,-.24),yaw,**d)
def bench(m,t,**k):
    d=dict(hands=((-.22,-.40,.72),(.22,-.40,.72)),feet=((-.13,-.42,.24),(.13,-.42,.24)),t=t); d.update(k); y=d.pop('yaw',math.pi); m['S'].scale=(1,)*3; m['S'].location=(0,0,0); pose_man(m,(d.pop('x',0),-2.15,-.24),y,**d)
def pose(t):
    g=G; T=g['odd']; Gd=g['guard']; tz=g['tz']; show(T['S'],not 11<=t<18.2); show(Gd['S'],t>=31); show(g['sw'],t>=31)
    look_=ss(t,9.3,9.6) if t<25 else 0; laugh=25<t<36; eight=t>=33.2
    g['l7'].hide_render=eight; g['l8'].hide_render=not eight
    # guests
    tgt=V((0,-2.1,1.5))
    order=[4,0,1,2,3,5]
    for i,(m,((x,y),yw)) in enumerate(zip(g['guest'],g['gp'])):
        fz=.0; h=dict()
        if t<9.0: hy=(-.5,.45,-.4,.5,.2,-.2)[i]; hp=.0; bob=0; mo=(1.2,.35)
        elif t<25:
            d=tgt-V((x,y,Z0+.8)); a=math.atan2(d.x,-d.y); want=((a-yw+math.pi)%(2*math.pi))-math.pi; want=clamp(want,-1.5,1.5); hy=lerp((-.5,.45,-.4,.5,.2,-.2)[i],want,ss(t,9.2+.05*i,9.5+.05*i)); hp=.0; bob=0; mo=(1.4,.35)
            if t>18.4: mo=(1.7,.55)
        else:
            e=t*7+i*1.7; hy=.35*math.sin(t*1.1+i*2); hp=-.12+.08*math.sin(e); bob=.02*abs(math.sin(e)); mo=(1.4,.8+.5*abs(math.sin(e)))
            if t>33.4: 
                d=tgt-V((x,y,Z0+.8)); a=math.atan2(d.x,-d.y); want=((a-yw+math.pi)%(2*math.pi))-math.pi; k=ss(t,34.0,34.3); hy=lerp(hy,clamp(want,-1.5,1.5),k); hp=lerp(hp,0,k); bob*=1-k; mo=(1.6,lerp(mo[1],.4,k))
        tt=t if t>18 or t<0 else 1.0
        seat(m,x,y,yw,tt+i,hy=hy,hp=hp,bob=bob,mouth=mo,eye=1.1,brow=.3)
        k=order.index(i); n=g['num'][k]; q=back(t,14.7+.42*k,14.9+.42*k) if t<18.3 else 0; n.location=(x*.92,.75,Z0+1.18 if i<4 else Z0+1.12) if q>0.01 else (0,0,-9); n.scale=(max(.01,q*.8),)*3
    # chair 7
    out=ss(t,.35,1.15); turn=ss(t,8.5,9.2); g['ch'].location=(-.42,lerp(.86,.40,out),Z0); g['ch'].rotation_euler=(0,0,lerp(math.pi,.12,turn)+.05*math.sin(t*30)*pulse(t,.35,.5,1.0,1.2))
    if t>=25: g['ch'].location=(-.42,.62,Z0); g['ch'].rotation_euler=(0,0,math.pi-1.0)
    o8=ss(t,33.9,34.7); g['ch8'].location=(.42,lerp(.88,.42,o8),Z0) if t>=33.7 else (0,0,-9); g['ch8'].rotation_euler=(0,0,lerp(math.pi,.0,ss(t,34.8,35.3)))
    for i,f in enumerate(g['fl']): f.scale=(.75,.75,1.7+.3*math.sin(t*17+i*2))
    warm=ss(t,18.1,19.0) if t<25 else .35; g['spill'].data.energy=95*warm*(1+.06*math.sin(t*13))
    for l in g['pl']: l.data.energy=16*(1+.6*warm)*(1+.05*math.sin(t*15))
    # Mr Odd
    ph=V((.34,-2.2,.52)); pr=(0,0,.4); T['S'].scale=(1,)*3; T['S'].location=(0,0,0)
    dn=pulse(t,7.3,7.7,8.9,9.3) if t<11 else 0
    if t<25:
        kw=dict(x=.52 if (t<3 or 8.4<=t<22.2) else 0,hands=((-.22,-.40,.75),(.12,-.44,.86)))
        if t<3: kw.update(hp=-.02,lean=.12*ss(t,1.3,1.6),eye=1.2)
        elif t<9.4: l=pulse(t,3.5,4.4,6.3,7.0); kw.update(lean=.38*l,eye=lerp(1.0,.45,l) if t<7 else 1,brow=-1*l,hy=.18*math.sin(t*2)*l,hp=.42*dn,look_=(0,-1*dn),mouth=(.8,.3))
        elif t<18: k=ss(t,9.9,10.1); kw.update(eye=1+.35*k,brow=1.3*k,lean=-.12*k,mouth=(.8,.3+.9*k),hands=((-.22,-.40,.75+.3*k),(.2,-.40,.8+.25*k)))
        else:
            sn=pulse(t,20.4,20.7,21.0,21.3); lr=keys(t,[(22.4,0),(22.7,.8),(23.1,.8),(23.5,-.8),(23.9,-.8),(24.2,0)]); sm=ss(t,24.2,24.45); kw.update(lean=.15,eye=1.15-.5*sn-.6*sm,hy=lr,look_=(lr*1.0,0),brow=.6,mouth=(1+.9*sm,.35+.35*sm),hp=-.12*sn,hands=((-.22,-.40,.72),(-.02+.0*sn,-.34,.82)))
        bench(T,t,**kw)
        if t<9.4: ph=grab(T,1)+V((-.0,.02,.05)); pr=(-.5 if False else .6,0,math.pi)
        else: ph=V((.02,-2.12,.515))
    else:
        T['S'].scale=(S_,)*3; T['S'].location=(0,0,Z0); e=t*6.4
        seat(T,-.40,.60,math.pi-1.0,t,hy=-1.25-.15*math.sin(t*1.3),hp=-.08+.07*math.sin(e),bob=.02*abs(math.sin(e)),mouth=(1.5,.8+.4*abs(math.sin(e))),eye=1,brow=.6,hands=((-.3,-.42,1.0),(.34,-.34,1.25+.06*math.sin(e))))
        ph=V((.02,-2.12,.515))
    g['phone'].location=ph; g['phone'].rotation_euler=pr if t<9.4 else (0,0,.4)
    # soup arrives
    bxx=lerp(.10,.42,ss(t,18.9,20.2)) if t<22.2 else -.18
    a=ss(t,18.9,20.2); by=lerp(.9,-1.22,a); bz=lerp(tz+.05,1.06 if t<22.2 else .80,ss(t,18.9,19.6)); vis=18.6<t<25; g['bowl'].location=(bxx,by,bz) if vis else (0,0,-9)
    hd=V((bxx,by+.17,bz+.01)) if vis else V((0,0,-9)); g['ph_'].location=hd; st=V((.55,1.5,tz+.35)) if vis else V((0,0,-9)); settube(g['pa'],[st,lerp(st,hd,.35)+V((0,0,.12)),lerp(st,hd,.7)+V((0,0,.05)),hd])
    for i,o in enumerate(g['stm']):
        p=(t*.45+i/12)%1; o.location=V((bxx+.05*math.sin(p*7+i),by-.02+.03*math.cos(p*6+i*2)-.25*p,bz+.12+.5*p)) if vis else (0,0,-9); k=1.1*(.5+1.5*p)*math.sin(math.pi*p)+.01; o.scale=(k,k,k*1.3)
    # guard
    if t>=31:
        sit_=1; up=ss(t,34.5,34.8); b_=pulse(t,31.9,32.1,32.3,32.6)
        bench(Gd,t,x=.0 if t<32.8 else .55,hp=.35*(1-up)-.0,eye=lerp(.55,1.35,up),brow=lerp(-.6,1.2,up),hy=0,mouth=(.8,.25),lean=.12*(1-up),hands=((-.10,-.40,.95+.22*b_),(.10,-.40,.95+.22*b_)))
        Gd['S'].location=(0,0,.22*(1-sit_)); g['sw'].location=V((0 if t<32.8 else .55,-1.72,.75+.22*b_)); g['sw'].rotation_euler=(.2,0,.1)
    else: g['sw'].location=(0,0,-9)
    # cameras
    show(g['front'],True)
    if t<3: look(V((-.30,-5.7+.7*ss(t,0,3),1.95)),(.0,0,1.66),54)
    elif t<8.4: look((.10,-.35,1.42),(0,-2.15,1.18),42+4*ss(t,3,7)); 
    elif t<11: look(V((-.30,-5.0+.35*ss(t,8.4,11),1.95)),(.0,0,1.70),54)
    elif t<14.4: k=ss(t,13.2,14.3); look(lerp(V((0,-1.75,.80)),V((0,-2.6,1.75)),k),lerp(V((0,0,.66)),V((0,.6,1.72)),k),lerp(58,41,k))
    elif t<18.2: look((0,-2.6,1.75),(0,.6,1.72),41)
    elif t<22.2: look(V((-1.35+.25*ss(t,18.2,22.2),-5.0,1.85)),(.08,-.6,1.42),50)
    elif t<25: look((.10,-.45,1.40),(0,-2.15,1.22),46)
    elif t<28: look(V((.35,-4.9+.6*ss(t,25,28),1.5)),(.05,-.3,1.30),46)
    elif t<31: look(V((0,-2.7+.3*ss(t,28,31),1.75)),(-.02,.7,1.70),47)
    elif t<32.8: look((.10,-.40,1.38),(0,-2.15,1.16),44)
    elif t<33.9: look((0,-1.6,.75),(0,0,.66),58)
    else: look(V((-.3,-5.1-.3*ss(t,34,36),1.95)),(0,0,1.66),54)
    rv=3<=t<8.4 or 22.2<=t<25 or 31<=t<32.8; show(g['front'],not rv)
if __name__=='__main__': run(DUR,setup,pose)
