"""One Spare Fuse, Two Dead Systems. Reuses Patch from orbit.py inside a station cabin."""
from lib import *
import patch
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
DUR=36.0; G={}
XS={'HEAT':-.78,'RADIO':0.0,'COFFEE':.86}
def setup():
    g=G; world((.05,.07,.11),.5); s=bpy.context.scene; s.view_settings.exposure=.75
    pan=[mat('p%d'%i,c,.5,.1,bump=(8,.04)) for i,c in enumerate(['#6f8ea0','#63808f','#7d9aab'])]; dk=mat('dk','#262d38',.55,.4); yl=mat('yl','#f2b01e',.45,coat=.4); fr=mat('fr','#dfe3ea',.35,.7); bl=mat('blk','#0c0f14',.2,coat=1); cr=mat('cr','#fff1da',.4,coat=.4)
    rr=random.Random(5)
    for i in range(-3,4):
        for j in range(5): 
            if j==3 and i in(-1,0,1): continue
            box((.84,.1,.74),(i*.86,.9,.37+j*.76),rr.choice(pan),bev=.025)
    box((8,.1,5),(0,1.05,2.2),dk,bev=0) if False else None
    for i in range(-4,5): box((.84,6,.08),(i*.86,-2.1,-.04),pan[i%2],bev=.015)
    for sx in (-1,1): box((.1,5,4.2),(sx*2.7,-1,2),pan[1],bev=0)
    box((6,5,.1),(0,-1,3.9),dk,bev=0); 
    for x in (-1.2,1.2): box((.18,3,.06),(x,-.8,3.82),mat('strip','#ffffff',emit='#ffe9c8',es=3),bev=.01)
    # window
    box((2.7,.05,.9),(0,1.02,2.62),mat('sky','#05080f',.9,emit='#0a1a3c',es=.6),bev=0); box((2.75,.1,.10),(0,.86,2.24),fr,bev=.03); box((2.75,.1,.10),(0,.86,3.02),fr,bev=.03)
    for x in (-1.33,-.45,.45,1.33): box((.1,.1,.86),(x,.86,2.63),fr,bev=.03)
    st=mat('star','#ffffff',emit='#dfe8ff',es=4)
    for i in range(34): sph(rr.choice((.006,.009,.013)),(rr.uniform(-1.28,1.28),.985,rr.uniform(2.3,2.98)),st,seg=8)
    # frost: glass plates whose opacity rises
    fm=g['frost']=bpy.data.materials.new('frost'); fm.use_nodes=True; nt=fm.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.85,.94,1,1); b.inputs['Roughness'].default_value=.7
    tc=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=7; n.inputs['Detail'].default_value=9; n.inputs['Distortion'].default_value=2; nt.links.new(tc.outputs['Object'],n.inputs[0])
    sep=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'],sep.inputs[0]); ab=nt.nodes.new('ShaderNodeMath'); ab.operation='ABSOLUTE'; nt.links.new(sep.outputs[0],ab.inputs[0]); ad=nt.nodes.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.35; nt.links.new(ab.outputs[0],ad.inputs[0]); nt.links.new(n.outputs[0],ad.inputs[2])
    mr=g['frn']=nt.nodes.new('ShaderNodeMapRange'); nt.links.new(ad.outputs[0],mr.inputs[0]); mr.inputs[3].default_value=0; mr.inputs[4].default_value=.92; nt.links.new(mr.outputs[0],b.inputs['Alpha'])
    box((2.6,.01,.8),(0,.93,2.63),fm,bev=0).visible_shadow=False
    g['ice']=[]
    ic=mat('ice','#d8f1ff',.15,trans=.5,coat=1)
    for i in range(22): x=-1.3+i*.124; o=cyl(.022,rr.uniform(.08,.24),(x,.80,2.17),ic,rot=(math.pi,0,0),r2=.001,bev=0,v=10); g['ice'].append(o)
    # cabinets
    fus=g['fus']={}; g['lit']={}; g['slot']={}
    g['fm']={}
    for nm,x in XS.items():
        C=empty(nm,(x,.62,0)); col={'HEAT':'#d9583a','RADIO':'#3d74c9','COFFEE':'#7a5237'}[nm]; cm=mat('c'+nm,col,.4,coat=.5)
        box((.74,.5,1.98 if nm!='COFFEE' else 1.0),(0,0,.99 if nm!='COFFEE' else .5),cm,C,bev=.05)
        z=1.79 if nm!='COFFEE' else .80
        lm=g['lit'][nm]=mat('l'+nm,'#2a2f38',.4,emit='#ffffff',es=0); box((.62,.03,.2),(0,-.25,z),bl,C,bev=.02); text(nm,.15,(0,-.27,z),lm,C,(1.5708,0,0),F)
        fz=.34; box((.26,.05,.34),(0,-.245,fz),dk,C,bev=.02); box((.2,.02,.28),(0,-.268,fz),bl,C,bev=.01); g['slot'][nm]=V((x,.62-.295,fz))
        if nm=='HEAT':
            g['coil']=mat('coil','#5a4238',.5,emit='#ff5a14',es=0)
            for i in range(4): tube([(-.24,-.28,.72+i*.13),(0,-.28,.72+i*.13),(.24,-.28,.72+i*.13)],.022,g['coil'],C)
            box((.6,.03,.62),(0,-.25,.92),bl,C,bev=.02)
        if nm=='RADIO':
            sp=box((.42,.03,.26),(0,-.25,.78),bl,C,bev=.03); 
            for i in range(5): box((.36,.012,.014),(0,-.27,.69+i*.045),fr,C,bev=.004)
            box((.5,.03,.17),(0,-.25,1.09),bl,C,bev=.02); g['wave']=[box((.022,.02,.1),(-.2+i*.04,-.27,1.09),g['lit'][nm],C,bev=.005) for i in range(11)]
            cyl(.015,.5,(.28,.0,2.1),fr,C,bev=0); sph(.035,(.28,0,2.35),g['lit'][nm],C)
        if nm=='COFFEE':
            M=g['cof']=empty('cof',(0,0,1.0),C); box((.56,.42,.72),(0,.0,.36),cr,M,bev=.08,seg=5); box((.44,.3,.36),(0,-.12,.26),bl,M,bev=.03); cyl(.05,.06,(0,-.14,.45),fr,M); box((.5,.3,.06),(0,-.12,.05),fr,M,bev=.02)
            for sx in (-1,1): g.setdefault('ceye',[]).append(box((.05,.02,.07),(sx*.10,-.215,.60),bl,M,bev=.015))
            g['csm']=tube([(-.05,-.222,.555),(-.02,-.222,.535),(.02,-.222,.535),(.05,-.222,.555)],.007,bl,M)
            mg=mat('mug','#e84a3a',.25,coat=.8); lathe([(0,0),(.075,0),(.08,.15),(.07,.15),(.065,.02),(0,.02)],(0,-.14,.09),mg,M); tor(.045,.012,(.095,-.14,.165),mg,M,rot=(1.57,0,0)); cyl(.066,.01,(0,-.14,.225),mat('cf','#2a140a',.2,coat=1),M,bev=0); g['pour']=cyl(.009,.2,(0,-.14,.33),mat('cf2','#3a1c0e',.2),M,bev=0); 
            box((.4,.32,.1),(0,.02,.76),mg,M,bev=.04)
    # fuses
    def fuse(name,burnt=False):
        e=empty(name); gm=mat('g'+name,'#ffd35a' if not burnt else '#1a1512',.2,coat=1,emit='#ffb020',es=0); cyl(.042,.13,(0,0,0),gm,e); cyl(.047,.045,(0,0,.075),fr,e); cyl(.047,.045,(0,0,-.075),fr,e); g['fm'][name]=gm; return e
    g['f']={'spare':fuse('spare'),'cof':fuse('cof'),'bh':fuse('bh',True),'br':fuse('br',True)}
    # drawer
    D=g['draw']=empty('draw',(-1.55,.62,.78)); box((.6,.5,.8),(-1.55,.62,.40),pan[2],bev=.04); box((.52,.44,.02),(0,0,-.10),dk,D,bev=0); box((.56,.04,.24),(0,-.24,0),cr,D,bev=.02); box((.2,.05,.03),(0,-.28,0),dk,D,bev=.01)
    for sx in (-1,1): box((.02,.44,.2),(sx*.26,0,0),dk,D,bev=0)
    patch.build(g)
    g['warm']=light('POINT',(-.78,-.1,.95),0,(1,.42,.12),.2); g['key']=light('AREA',(-1.8,-3.4,3.5),190,(1,.95,.88),2,tgt=(0,.3,1)); g['fill']=light('AREA',(2.4,-2.6,2.2),60,(.5,.7,1),2,tgt=(0,.3,1)); g['cold']=light('AREA',(0,-1.8,3.7),0,(.45,.7,1),2.5,tgt=(0,.2,1))
    sm=mat('spark','#ffd24a',emit='#ffb52e',es=14); g['sp']=[(sph(.013,(0,0,-9),sm,seg=8),V((rnd.gauss(0,1),rnd.gauss(-1.1,.6),rnd.gauss(.6,.8))),rnd.uniform(.35,.9)) for _ in range(44)]
    bm=mat('breath','#eef6ff',1,alpha=.10); bm.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(.8,.9,1,1); bm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.08; g['br_']=[sph(.05,(0,0,-9),bm,seg=16) for _ in range(5)]
    g['stm']=[sph(.03,(0,0,-9),bm,seg=16) for _ in range(6)]
    for o in g['br_']+g['stm']: o.visible_shadow=False
rnd=random.Random(9)
def lit(nm,on,col): m=G['lit'][nm]; setemit(m,col,1.7*on); P(m)['Base Color'].default_value=(*lerp(V(hexc('#343b46')),V(hexc(col)),on),1)
def pose(t):
    g=G; S=g['slot']; f=g['f']; fl=1 if math.sin(t*53)>-.1 else .2
    bang=.35
    on_h=1 if t<bang else 0; on_r=1 if t<bang else 0; on_c=1
    cold=ss(t,2.5,9.5)*(1-ss(t,29.6,32.5)); 
    fpos={'bh':S['HEAT'],'br':S['RADIO'],'cof':S['COFFEE'],'spare':V((-1.55,.52,.72))}; frot={}
    dr=0; bot=V((-.45,-.75,0)); yaw=0; hp=0; hy=0; tilt=0; lean=0; eye=1; mouth='flat'; hands=None; shv=0
    rest=lambda b:[b+V((-.36,-.28,.52)),b+V((.36,-.28,.52))]
    if t<3.0:
        j=pulse(t,bang,.5,.5,.9); bot=V((-.95+.05*j,-.62,.14*j)); eye=1.4 if t<1.4 else 1; mouth='smile' if t<bang else 'o'; yaw=lerp(.1,2.55,ss(t,bang+.1,.7)) if t<1.3 else lerp(2.55,-2.5,ss(t,1.3,1.6)); dr=ss(t,1.65,1.95)
        hands=rest(bot); 
        if t>1.55: hands[0]=V((-1.5,.2-.35*dr,.80)); yaw=lerp(-2.5,-2.2,0); 
        k=ss(t,2.1,2.55)
        if t>2.0: yaw=lerp(-2.5,0-.25,ss(t,2.1,2.5)) if False else -2.5+2.3*ss(t,2.15,2.55); fpos['spare']=lerp(V((-1.55,.25,.78)),bot+V((.12,-.52,1.22)),k); hands[1]=fpos['spare']+V((.02,.02,-.10)); hands[0]=lerp(V((-1.5,-.15,.80)),rest(bot)[0],k)
        look(V((-.35,-5.1+.35*ss(t,.3,3),1.45)),(-.38,0,1.25),54)
    elif t<15.0:
        dr=1-ss(t,3,3.4); bot=V((-.42,-.62,0)); hold=bot+V((.0,-.52,.98)); shv=1 if t>4.5 else 0
        look_=math.sin((t-4)*1.55) if t<10 else math.sin((t-10)*3.1); yaw=1.0*-1*look_*(1 if t<14 else 0); hold=bot+Matrix.Rotation(yaw,3,'Z')@V((.0,-.56,.98)); hands=[hold+V((-.09,.03,-.06)),hold+V((.09,.03,-.06))]; fpos['spare']=hold; frot['spare']=(0,1.57,0); hp=.12; eye=1.05; mouth='flat' if t<10 else 'o'
        if t<6.6: look(V((-.42,-4.4,1.45)),(-.30,0,1.28),52)
        elif t<9.8: look(V((-.1+.05*(t-6.6),-3.7,1.9)),(-.10,.5,1.95),50)
        else: look(V((.0,-5.2+.25*ss(t,10,15),1.4)),(.0,0,1.18),54)
    elif t<22.0:
        go=ss(t,15.0,15.7); ins=ss(t,15.9,16.35); bot=V((lerp(-.42,-.42,go),lerp(-.62,-.42,go),0)); s1=S['RADIO']; hold=bot+V((0,-.56,.98)); q=lerp(hold,s1+V((0,-.25,.0)),go); q=lerp(q,s1,ins); fpos['spare']=q; frot['spare']=(0,1.57*(1-go),0)
        fpos['br']=lerp(S['RADIO'],V((.35,-.55,-.4)),1 if t>15.5 else ss(t,15.1,15.5)); yaw=lerp(0,2.0,go); hands=[q+V((-.04,-.03,.0)),bot+V((-.4,-.1,.5))]; on_r=0 if t<16.4 else (fl if t<17.0 else 1); shv=1 if t<16.4 else .4
        if t>16.6: yaw=lerp(2.0,1.35,ss(t,16.6,16.9)); hands=[bot+V((.35,-.35,.62)),bot+V((-.3,-.35,.62))]; eye=1.25; mouth='o' if t<18.9 else 'smile'; 
        if t>19.0: b2=abs(math.sin((t-19)*6))*(1-ss(t,20.4,20.8)); bot.z+=.12*b2; hands=[bot+V((.42,-.3,.6+.75*(1-ss(t,20.5,21)))),bot+V((-.42,-.3,.6+.75*(1-ss(t,20.5,21))))]; yaw=lerp(1.35,.35,ss(t,19,19.3))
        look(V((-.15,-4.5+.2*ss(t,15,22),1.35)),(-.08,0,1.18),56)
    elif t<29.2:
        on_r=1; fpos['br']=V((0,0,-9)); fpos['spare']=S['RADIO']; bot=V((-.30,-.58,0)); shv=1 if t<24.5 else 0
        if t<25.0: yaw=1.2 if t<24.3 else 1.2; hands=[bot+V((.12,-.28,.72)),bot+V((-.12,-.32,.76))]; eye=.7 if t<24 else 1.3; mouth='flat' if t<24.4 else 'o'; look(V((-.12,-4.0,1.35)),(-.08,0,1.18),52)
        else:
            sl=ss(t,25.2,27.2); yaw=lerp(-.1,1.35,sl); hands=rest(bot); eye=1.3; mouth='o'; hp=.18*sl; 
            if t<27.4: look(V((.12,-5.0,1.4)),(.14,0,1.18),56)
            else: look(lerp(V((.75,-2.9,1.35)),V((.83,-1.7,.62)),ss(t,27.4,28.5)),lerp(V((.85,.4,1.3)),V((.86,.4,.42)),ss(t,27.4,28.5)),46)
    else:
        on_r=1; fpos['br']=V((0,0,-9)); fpos['spare']=S['RADIO']; on_c=0; mv=ss(t,29.2,29.5); fpos['cof']=S['HEAT']; fpos['bh']=V((0,0,-9)); on_h=0 if t<29.7 else (fl if t<30.2 else 1)
        if t<31.4:
            bot=V((-1.1,-.50,0)); yaw=2.4 if t<30 else lerp(2.4,.2,ss(t,30,30.4)); hands=[S['HEAT']+V((0,-.06,0)),bot+V((-.4,-.2,.6))] if t<29.9 else [bot+V((-.42,-.3,1.3)),bot+V((.42,-.3,1.3))]; eye=1.2; mouth='smile'; bot.z+=.12*abs(math.sin((t-30.1)*6))*(t>30.1)
            look(V((-.62,-4.3,1.35)),(-.62,0,1.18),52)
        else:
            bot=V((.38,-.52,0)); yaw=.5; hp=.22; tilt=-.10; eye=.45; mouth='flat'; pat=.03*max(0,math.sin(t*7)); hands=[bot+V((-.36,-.25,.5)),V((.80,.50,1.86+pat))]
            look(V((.42,-4.7+.35*ss(t,31.4,36),1.45)),(.36,0,1.22),52)
    lit('HEAT',on_h,'#ff7a2a'); lit('RADIO',on_r,'#48b4ff'); lit('COFFEE',on_c,'#ffc04a'); setemit(g['coil'],'#ff4a10',3.0*on_h); g['warm'].data.energy=38*on_h
    g['key'].data.energy=lerp(190,105,cold); g['cold'].data.energy=130*cold; g['fill'].data.energy=60+40*cold
    n=g['frn']; n.inputs[1].default_value=lerp(1.25,.35,cold); n.inputs[2].default_value=lerp(1.45,.72,cold)
    for i,o in enumerate(g['ice']): k=max(.01,ss(cold,.35+.02*(i%7),.95)); o.scale=(k,k,k)
    talk=(19.0<t<20.3 or 24.6<t<26.6 or 33.6<t<35.0); 
    for i,w in enumerate(g['wave']): w.scale=(1,1,on_r*(.25+(1.1*abs(math.sin(t*19+i*1.7)) if talk or 16.4<t<18.8 else .0))+.05)
    for k,o in f.items(): o.location=fpos[k]; o.rotation_euler=frot.get(k,(0,0,0)); 
    setemit(g['fm']['cof'],'#ffb020',2.2*(1 if t<29.2 or on_h else .0)*(1+.35*math.sin(t*6)*(27.4<t<29.2))); setemit(g['fm']['spare'],'#ffb020',.5 if t<16.4 else 2.0*on_r)
    g['draw'].location.y=.62-.42*dr
    dead=t>=29.2; g['pour'].hide_render=dead or (t%3.2)>2.2
    for i,e in enumerate(g['ceye']): e.scale=(1,1,.18 if dead else (.15 if (t+1)%2.7<.1 else 1))
    if dead: settube(g['csm'],[(-.05,-.222,.535),(-.02,-.222,.55),(.02,-.222,.55),(.05,-.222,.535)])
    g['cof'].rotation_euler=(0,.02*math.sin(t*14)*(not dead),0)
    for i,o in enumerate(g['stm']): p=(t*.6+i/6)%1; k=(.6+p)*math.sin(math.pi*p)+.01; o.location=(.86+.03*math.sin(p*8+i),.47,1.27+.35*p) if not dead else (0,0,-9); o.scale=(k,)*3
    sh=shv*.012; bot=V(bot)+V((sh*math.sin(t*95),0,0)); 
    if hands is None: hands=rest(bot)
    patch.pose(g,t,bot,yaw,hands,hp=hp,hy=hy,tilt=tilt+sh*2*math.sin(t*88),lean=lean,eye=eye,mouth=mouth)
    fd=Matrix.Rotation(yaw,3,'Z')@V((0,-.36,0))
    for i,o in enumerate(g['br_']):
        p=(t*.8+i*.09)%1; ok=4<t<30 and cold>.4 and p<.7; o.location=bot+V((0,0,1.02))+fd*(1+.9*p)+V((.03*math.sin(i*3),0,.12*p+.02*i)) if ok else (0,0,-9); k=.4+1.4*p; o.scale=(k,)*3
    ev=[(bang,V((-.78,.2,.95))),(bang+.08,V((0,.2,.8)))]
    for i,(o,v,l) in enumerate(g['sp']):
        t0,p0=ev[i%2]; u=t-t0
        if 0<u<l: o.location=p0+v*.9*u+V((0,0,-1.2*u*u)); k=1.2*(1-u/l); o.scale=(k,)*3
        else: o.location=(0,0,-9)
    bpy.context.scene.camera.location+=shake(t,bang,.06)
if __name__=='__main__': run(DUR,setup,pose)
