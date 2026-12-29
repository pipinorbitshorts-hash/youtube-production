from lib import *
from man import *
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
DUR=32.0; D=4.6; G={}
def setup():
    g=G; world((.05,.045,.06),.5); bpy.context.scene.view_settings.exposure=.75
    wall=mat('wall','#d9c7a6',.85); wain=mat('wain','#5a3420',.45,coat=.4,noise=(5,.6)); brass=mat('brass','#c9963e',.28,1); steel=mat('door','#b98d4a',.32,.9,bump=(3,.02)); wt=mat('t1','#efe6d6',.2,coat=.6); bk=mat('t2','#33251f',.2,coat=.6); red=mat('red','#c41f26',.4,coat=.5); paper=mat('paper','#fbf8f0',.8); ink=mat('ink','#1a1a1e',.8); ww=mat('ww','#fffaf0',.8); leaf=mat('leaf','#2f7a3c',.5); pot=mat('pot','#a4482c',.6); shade=mat('shade','#ffe7b8',.6,emit='#ffca7a',es=1.6); dark=mat('dark','#15110f',.9)
    g['rooms']=[]; g['sideL']=[]; g['sideR']=[]; g['doors']={}; g['walls']={}; g['lamp']={}; g['cal']={}
    H=3.1; WW=3.7
    for k,(day,num,col) in {1:('MON','13',(.35,.6,1)),0:('TUE','14',(1,.72,.42)),-1:('WED','15',(1,.42,.62))}.items():
        y0=k*D; R=empty('room',(0,y0,0)); g['rooms'].append(R)
        n=7; w=WW/n
        for i in range(n):
            for j in range(9): box((w*.985,D/9*.985,.06),(-WW/2+w*(i+.5),-D+D/9*(j+.5),-.03),wt if (i+j)%2 else bk,R,bev=.006,seg=1)
        for s,l in ((-1,g['sideL']),(1,g['sideR'])):
            e=empty('side',(s*WW/2,0,0),R); l.append(e); box((.08,D,H),(s*.04,-D/2,H/2),wall,e,bev=0); box((.05,D-.2,.95),(-s*.01,-D/2,.475),wain,e,bev=.01); box((.08,D-.2,.05),(-s*.02,-D/2,.97),brass,e,bev=.015)
            for yy in (-1.4,-3.2): lathe([(.05,-.16),(.13,.12)],(-s*.16,yy,2.0),shade,e); cyl(.02,.2,(-s*.08,yy,1.85),brass,e,rot=(0,1.57,0),bev=0)
        box((WW+.2,D,.5),(0,-D/2,H+.25),dark,R,bev=0)
        E=empty('ew',(0,0,0),R); g['walls'][k]=E; ow=.74; oh=2.25
        for s in (-1,1): box((WW/2-ow,.16,H),(s*(ow+(WW/2-ow)/2),0,H/2),wall,E,bev=0); box((WW/2-ow-.1,.2,.95),(s*(ow+.05+(WW/2-ow)/2),0,.475),wain,E,bev=.01); box((.1,.26,oh+.05),(s*(ow+.02),0,oh/2),brass,E,bev=.02)
        box((ow*2,.16,H-oh),(0,0,oh+(H-oh)/2),wall,E,bev=0); box((ow*2+.14,.26,.1),(0,0,oh+.03),brass,E,bev=.02)
        g['doors'][k]=[box((ow,.05,oh),(s*ow/2,.0,oh/2),steel,E,bev=.012) for s in (-1,1)]
        for s,d in zip((-1,1),g['doors'][k]):
            for z in (-.55,.35): box((ow*.7,.02,.75),(0,-.028,z),brass,d,bev=.03); box((ow*.7,.02,.75),(0,.028,z),brass,d,bev=.03)
        ind=empty('ind',(0,-.12,2.55),E); lathe([(.0,.0),(.28,.0),(.3,.03),(0,.05)],(0,0,0),paper,ind,rot=(1.57,0,0)); box((.02,.02,.24),(0,-.06,.1),red,ind,bev=0)
        cyl(.05,.04,(1.0,-.1,1.15),brass,E,rot=(1.57,0,0)); 
        C=empty('cal',(-1.16,-.12,1.72),E); box((.54,.03,.66),(0,.02,0),wain,C,bev=.02)
        def page(d,nm,par):
            p=empty('pg',(0,-.01,.28),par); box((.46,.012,.56),(0,0,-.28),paper,p,bev=.004); box((.46,.016,.17),(0,-.002,-.09),red,p,bev=.004); text(d,.145,(0,-.013,-.09),ww,p,(1.5708,0,0),F); text(nm,.31,(0,-.013,-.36),ink,p,(1.5708,0,0),F); return p
        if k==0: g['pgWED']=page('WED','15',C); g['pgWED'].location.y=-.004
        g['cal'][k]=page(day,num,C); g['cal'][k].location.y=-.02
        # plant
        PL=empty('pl',(1.42,-.55,0),R); lathe([(0,0),(.14,0),(.2,.34),(.17,.34),(.16,.28),(0,.28)],(0,0,0),pot,PL)
        rr=random.Random(3)
        for i in range(11):
            a=i*2.4; l=rr.uniform(.35,.75); tube([(0,0,.28),(math.cos(a)*.08,math.sin(a)*.08,.28+l*.6),(math.cos(a)*l*.45,math.sin(a)*l*.45,.3+l)],.012,leaf,PL); sph(.13,(math.cos(a)*l*.45,math.sin(a)*l*.45,.32+l),leaf,PL,scale=(.55,1.2,.15),rot=(.5,0,a-1.57),seg=16)
        a1=light('AREA',(0,-D/2,H-.05),150,col,1.8,tgt=(0,-D/2,0),parent=R); g['lamp'][k]=a1
        light('POINT',(0,-.9,2.75),22,col,.15,parent=R)
    box((WW+.2,.05,H),(0,-D+.0-.6,H/2),wall,g['rooms'][2],bev=0)
    # fill used by cutaway view
    g['cut']=light('AREA',(7,1.6,3.2),0,(1,.9,.85),4,tgt=(0,1.6,1))
    def mug():
        e=empty('mug'); mr=mat('mug','#e0161f',.18,coat=1); mi=mat('mi','#fff4e4',.4)
        lathe([(0,.0),(.075,0),(.085,.02),(.085,.19),(.078,.195)],(0,0,0),mr,e); lathe([(.078,.195),(.074,.18),(.07,.03),(0,.025)],(0,0,0),mi,e); tor(.055,.014,(.1,0,.1),mr,e,rot=(1.57,0,0)); 
        text('?',.13,(0,-.0865,.1),mi,e,(1.5708,0,0),F,ext=.004); e.scale=(1.35,)*3; return e
    g['mug']=[mug(),mug()]
    g['m0']=make_man(); g['m1']=make_man()
def dset(k,o):
    for s,d in zip((-1,1),G['doors'][k]): d.location.x=s*(.37+.70*o)
def pose(t):
    g=G; T,O=g['m0'],g['m1']; mugs=g['mug']
    dset(1,0); dset(-1,0); do=0; dw=0; showO=True; cut=False
    for e in g['sideR']: show(e,True)
    show(g['walls'][-1],True); show(g['rooms'][2],True); g['cut'].data.energy=0; g['pgWED'].hide_render=False; g['cal'][0].rotation_euler=(0,0,0); show(g['cal'][0],True)
    mugT=True; mugpos=[None,None]
    MUGH=((-.33,-.1,.70),(.2,-.36,1.02)) # right hand holds mug
    def S1cam(z=0): look((.34,-4.15+z,1.8),(.06,0,1.36),40)
    monloc=V((-.02,D-1.75,0))
    def OMON(**k): pose_man(O,monloc,math.pi,t=t+1.3,**k)
    if t<2.9:
        do=back(t,.12,.75,1.1); j=pulse(t,.95,1.1,1.1,1.35)
        pose_man(T,(.86,-1.85,.1*j),math.pi-.25*ss(t,.9,1.2)-.1,lean=.12*ss(t,.9,1.2),hy=.15,hands=((-.33,-.1,.7+.5*pulse(t,.95,1.15,2.2,2.6)),MUGH[1]),t=t,crouch=.1*j)
        OMON(); S1cam(.32*ss(t,0,2.9)); 
    elif t<5.7:
        do=1; pose_man(T,(1.2,-2.4,0),math.pi,t=t,hands=MUGH); OMON(hy=.1*math.sin(t))
        k=ss(t,3.9,4.6); look(lerp(V((.1,-2.5,1.75)),V((.2,-1.3,1.72)),k),lerp(V((-1.16,0,1.72)),V((-.92,D,1.66)),k),lerp(52,68,k))
    elif t<9.2:
        do=1; showO=False; w=pulse(t,6.9,7.2,8.2,8.5)
        pose_man(T,(.0,-1.15,0),math.pi,lean=.10*ss(t,5.7,6.3),hy=.06*math.sin(t*1.3)+.25*pulse(t,8.5,8.8,9.1,9.2),ht=.12*w,eye=1.25-.25*w+.15*pulse(t,5.7,6.0,6.5,6.9),brow=1,mouth=(1.0,1.0) if t<6.9 else (1.5,.4),hands=((-.42-.12*math.sin(t*13)*w,-.2,.7+.85*w),MUGH[1]),t=t)
        look((.12,1.55,1.5),(.0,-1.15,1.27),46)
    elif t<12.2:
        do=1; showO=False; k=ss(t,9.2,9.8); up=ss(t,10.9,11.3)
        pose_man(T,(.0,-1.15,0),math.pi,hp=.32*k*(1-up),hy=-.18*k*(1-up),eye=lerp(.9,1.3,up),look_=(.2*k,-1*k*(1-up)),brow=lerp(-.3,1.2,up),mouth=(.8,.25+.5*up),hands=((-.36,-.12,.7),(.12,-.42,1.12)),t=t)
        look((.1,1.1,1.42),(.03,-1.3,1.32),64)
    elif t<18.8:
        do=1; cut=True
        go=lin(t,12.4,14.5); bk_=lin(t,16.7,18.5); y=lerp(-1.15,1.72,go) if t<16.7 else lerp(1.72,-1.2,ss(bk_,0,1)); ph=go*4.0 if t<16.7 else -bk_*4.0; mv=0<go<1 or 0<bk_<1
        c=pulse(t,14.6,14.95,15.35,15.7); frz=pulse(t,15.75,15.85,16.5,16.65)
        ft=walk(ph,.2,.2) if mv else ((-.11,.08,0),(.11,-.05,0)); hd=((-.3,-.35,.95),(.24,-.42,.98)) if t<14.6 else ((-.3,-.35,.95),lerp(V((.24,-.42,.98)),V((.05,-.52,.22)),c))
        if t>15.6: hd=((-.45,-.25,.95+.35*frz),(.45,-.25,.95+.35*frz))
        pose_man(T,(0,y,0),math.pi,lean=.18+.45*c-.3*frz,crouch=.22*(1 if mv else .5)+.75*c,hands=hd,feet=ft,eye=1.05+.35*frz,brow=1*frz,mouth=(.8,.25+.9*frz),t=t,bob=.05*abs(math.sin(ph*6.283)) if mv else 0)
        OMON(hy=.95*pulse(t,15.75,16.0,16.45,16.7),hands=((-.34,-.1,.72),(.34,-.1,.72)),look_=(0,0))
        mug_y=1.72+.52*1.0
        if t>=15.2: mugpos[0]=V((-.05,mug_y,0)); mugT=False
        cy=lerp(-.55,1.95,ss(t,12.3,14.8)) if t<16.9 else lerp(1.95,.4,ss(t,16.9,18.6))
        look((7.4,cy+.0,1.75),(0,cy,1.5),80); g['cut'].data.energy=150; g['cut'].location.y=cy
        for e in g['sideR']: show(e,False)
    elif t<21.6:
        do=1-ss(t,19.7,20.75); mugT=False; mugpos[0]=V((-.05,2.24,0))
        k=ss(t,19.3,19.8); b_=ss(t,20.0,20.5)
        pose_man(T,(1.0,-.75,0),math.pi-.0+.5,lean=0,hy=.3,hands=((-.3,-.3,1.15),(.3,-.3,1.15)),t=t,eye=1.3)
        pose_man(O,monloc,math.pi*(1-k),hp=.35*k,lean=.35*b_,crouch=.3*b_,eye=1.1,look_=(0,-1),brow=.6,hands=((-.35,-.12,.72),(.3,-.3,lerp(.72,.45,b_))),t=t+1)
        S1cam(.75+.35*ss(t,18.8,21)); 
    elif t<27.5:
        dw=ss(t,23.35,24.0)*(1-ss(t,26.75,27.35)); mugT=False
        rel=pulse(t,21.9,22.3,23.0,23.4); ex=pulse(t,21.7,22.1,22.7,23.2)
        side=ss(t,25.75,25.9); hx=-.0
        pose_man(T,(-.27,-1.95,0),math.pi,hy=-.12*rel-.0,ht=.08*rel,hp=.1*ex,eye=lerp(lerp(1.0,.35,ex),1.35,side),look_=(-1.0*side,.0),brow=lerp(.0,1.3,side),mouth=(lerp(1.5,.7,side),lerp(.45,1.1,side)),hands=(lerp(V((-.36,-.12,.72)),V((-.1,-.33,1.68)),rel),(.36,-.12,.72)),t=t)
        go=lin(t,24.0,25.0); bk_=lin(t,25.95,26.8); y=lerp(-6.0,-3.75,go) if t<25.9 else lerp(-3.75,-5.9,bk_); ph=(go*3.5 if t<25.9 else -bk_*3); mv=0<go<1 or 0<bk_<1; c=pulse(t,25.05,25.35,25.65,25.9)
        pose_man(O,(.48,y,0),math.pi,lean=.15+.4*c,crouch=.2+.7*c,feet=walk(ph,.2,.18) if mv else ((-.11,.05,0),(.11,-.05,0)),hands=((-.3,-.35,.95),lerp(V((.1,-.42,1.0)),V((.0,-.5,.22)),c) if t<25.6 else V((.32,-.3,.95))),t=t+2,eye=1.1,brow=.8,bob=.04*abs(math.sin(ph*6.283)) if mv else 0)
        # O faces +y (toward camera)
        showO=t>23.3
        mugpos[1]=None if t<25.6 else V((.48,-3.23,0))
        look((.3,.02 if False else -.12,1.62),(.0,-3.0,1.12),35)
        show(g['walls'][0],False)
    elif t<30.0:
        mugT=False; mugpos[1]=V((.1,-3.3,0)); showO=False
        k=ss(t,27.6,28.05); sq=ss(t,28.9,29.3)
        pose_man(T,(-.15,-2.05,0),math.pi*(1-k),hp=.42*k,lean=.12*k+.1*sq,crouch=.15*sq,eye=1.35,look_=(0,-1),brow=1.4,mouth=(.8,1.3) if t>28 else (.8,.4),hands=((-.4,-.2,.72+.55*ss(t,28.05,28.3)),(.4,-.2,.72+.55*ss(t,28.05,28.3))),t=t,ht=.12*sq)
        look(V((.42,-4.3,.42))+V((-.05*(t-27.5),0,0)),(-.02,-2.4,.88),38)
    else:
        k=ss(t,30.0,30.5); show(g['walls'][-1],True)
        pose_man(T,(.86,-1.85,0),math.pi-.1,hands=MUGH,t=t,hy=.25*ss(t,30.8,31.0)*(1-ss(t,31.35,31.5)),lean=0)
        fl=ss(t,30.55,30.95); g['cal'][0].rotation_euler=(-2.9*fl,0,0); show(g['cal'][0],fl<.98)
        do=.22*ss(t,31.55,31.95); OMON(); S1cam(0)
    dset(0,do); dset(-1,dw)
    if t<21.6 or t>=30: show(g['rooms'][2],False)
    if 5.7<=t<12.2: show(g['walls'][-1],True)
    if 21.6<=t<30: show(g['rooms'][0],False)
    else: show(g['walls'][0],True)
    if t>=27.5 and t<30: show(g['walls'][-1],False); show(g['rooms'][2],False); show(g['walls'][0],True)
    showman(O,showO)
    if mugT: mugpos[0]=grab(T,1)+V((0,0,-.02))
    if 23.3<t<25.6: mugpos[1]=grab(O,1)+V((0,0,-.05))
    for i,m in enumerate(mugs):
        m.location=mugpos[i] if mugpos[i] is not None else (0,0,-9)
        held=(i==0 and mugT); yw=(math.pi if held and (t<5.7 or t>12.2) else 0); m.rotation_euler=(0,0,yw+(-.3 if held else 0))
        if i==0 and mugT and t<12.2 and t>5.7: m.location+=V((0,-.0,-.08)); m.rotation_euler=(0,0,math.pi)
        if i==0 and mugT and t<12.2 and t>5.7: m.rotation_euler=(0,0,math.pi+.15)
    for k in (1,0,-1): g['lamp'][k].hide_render=False
if __name__=='__main__': run(DUR,setup,pose)
