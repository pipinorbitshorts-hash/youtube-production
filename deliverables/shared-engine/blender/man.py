"""Mr. Odd: reusable stylised character for Odd Scene Studio. Front = -Y at yaw 0."""
from lib import *
def make_man(coat='#e0a020',skin='#f0b890',tie='#c62f2f',hair='#2a1a14',glasses=True,stache=True,cap=None,bun=False):
    g={}; sk=mat('skin',skin,.5,sss=.15); ct=mat('coat',coat,.8,bump=(60,.15)); sh=mat('shirt','#f4f1ea',.7); tr=mat('trs','#28324a',.8); bl=mat('shoe','#3a1d12',.25,coat=.7); hr=mat('hair',hair,.6); wh=mat('ew','#ffffff',.15,coat=1); bk=mat('eb','#0a0a0c',.1,coat=1); tm=mat('tie',tie,.5); mo=mat('mouth','#4a1518',.6)
    r=g['root']=empty('man'); b=g['body']=empty('body',(0,0,.74),r)
    lathe([(0,-.12),(.2,-.12),(.27,-.06),(.29,.06),(.27,.26),(.22,.42),(.13,.52),(0,.54)],(0,0,0),ct,b); lathe([(.0,-.16),(.2,-.15),(.255,-.06),(.26,.0)],(0,0,-.03),tr,b)
    sph(.13,(0,-.12,.40),sh,b,scale=(.8,.85,1.1)); box((.07,.03,.26),(0,-.245,.27),tm,b,bev=.015,rot=(-.2,0,0)); sph(.045,(0,-.225,.42),tm,b)
    for z in (.02,.13): sph(.018,(.09,-.275,z),bl,b)
    h=g['head']=empty('head',(0,0,.56),b); cyl(.08,.14,(0,0,-.02),sk,h); sph(.27,(0,0,.27),sk,h,scale=(1,.95,1.06))
    sph(.05,(0,-.27,.24),sk,h,scale=(.9,1,.95))
    for s in (-1,1): sph(.06,(s*.265,.0,.26),sk,h,scale=(.5,.9,1.1))
    # hair: side-parted cap
    hc=sph(.285,(0,.035,.305),hr,h,scale=(1.0,.95,1.0)); bpy.ops.object.select_all(action='DESELECT')
    me=hc.data; import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y<-.05 and v.co.z<.16 or v.co.z<-.08],context='VERTS'); bm.to_mesh(me); bm.free(); q=hc.modifiers.new('s','SOLIDIFY'); q.thickness=.03; q.offset=1
    for i in range(5): sph(.09,(-.13+i*.07,-.13+.01*i,.52-.012*i*i*.5),hr,h,scale=(1,1.1,.55),rot=(.4,0,.3))
    for s in ((-1,1) if stache else ()): sph(.075,(s*.06,-.275,.155),hr,h,scale=(1,.4,.42),rot=(0,s*.35,0))
    g['eye']=[];g['pup']=[];g['brow']=[]; g['lid']=[]
    for s in (-1,1):
        e=empty('eye',(s*.095,-.225,.33),h); sph(.075,(0,0,0),wh,e,scale=(1,.55,1.12)); p=empty('p',(0,0,0),e); sph(.036,(0,-.034,0),bk,p,scale=(1,.4,1)); g['eye'].append(e); g['pup'].append(p)
        if glasses: tor(.095,.011,(s*.1,-.262,.33),bk,h,rot=(1.57,0,0))
        b2=box((.12,.035,.03),(s*.1,-.255,.46),hr,h,bev=.012); g['brow'].append(b2)
    if bun: sph(.13,(0,.12,.62),hr,h); tor(.05,.02,(0,-.22,.0),wh,h)
    if cap: cm=mat('cap',cap,.6); cyl(.29,.13,(0,.02,.50),cm,h,bev=.04); cyl(.2,.03,(0,-.2,.45),bk,h,bev=.01)
    if glasses: cyl(.009,.05,(0,-.275,.34),bk,h,rot=(0,1.57,0),bev=0)
    g['mouth']=sph(.05,(0,-.245,.09),mo,h,scale=(1,.4,.3))
    g['arm']=[tube([(0,0,0)]*4,.062,ct,name='arm') for _ in range(2)]; g['leg']=[tube([(0,0,0)]*4,.075,tr,name='leg') for _ in range(2)]; g['hand']=[]; g['foot']=[]
    for i in range(2):
        s=-1 if i==0 else 1
        e=empty('hand'); sph(.075,(0,0,0),sk,e,scale=(.8,1,1.1)); cyl(.066,.05,(0,.06,0),sh,e,rot=(1.57,0,0)); sph(.03,(-s*.05,-.03,.05),sk,e,scale=(1,1.5,1)); g['hand'].append(e)
        f=empty('foot'); sph(.1,(0,-.06,.05),bl,f,scale=(.85,1.6,.62)); g['foot'].append(f)
    S=g['S']=empty('S')
    for o in [g['root']]+g['arm']+g['leg']+g['hand']+g['foot']: o.parent=S
    return g
def pose_man(g,loc,yaw=0,lean=0,crouch=0,hy=0,hp=0,ht=0,hands=((-.36,-.12,.72),(.36,-.12,.72)),feet=((-.12,0,0),(.12,0,0)),eye=1.,look_=(0,0),brow=0,mouth=(1,.3),t=0,bob=0):
    """hands / feet in root-local space; crouch lowers body."""
    r=g['root']; r.location=loc; r.rotation_euler=(0,0,yaw); b=g['body']; br=.008*math.sin(t*2.4)
    b.location=(0,crouch*.10,.74-crouch*.34+bob+br); b.rotation_euler=(lean,0,0); g['head'].rotation_euler=(hp-lean*.5,ht,hy)
    M=Matrix.Translation(loc)@Matrix.Rotation(yaw,4,'Z'); B=M@Matrix.Translation(b.location)@Euler((lean,0,0)).to_matrix().to_4x4()
    for i in range(2):
        s=-1 if i==0 else 1; a=B@V((s*.2,0,.38)); h=M@V(hands[i]); d=h-a
        if d.length>.92: h=a+d.normalized()*.92
        limb(g['arm'][i],a,h,.92,M.to_3x3()@V((s*.8,.6,-.5))); g['hand'][i].location=h; g['hand'][i].rotation_euler=(h-a).to_track_quat('-Y','Z').to_euler()
        f=M@V(feet[i]); g['foot'][i].location=f; g['foot'][i].rotation_euler=(0,0,yaw); limb(g['leg'][i],B@V((s*.11,0,-.12)),f+V((0,0,.08)),.62,M.to_3x3()@V((s*.15,-1,0)))
        g['eye'][i].scale=(min(1.25,.75+.25*eye),1,max(.06,eye*(1 if (t+.7)%3.1>.1 else .1))); g['pup'][i].location=(look_[0]*.03,0,look_[1]*.03)
        g['brow'][i].location.z=.452+brow*.024; g['brow'][i].rotation_euler=(0,s*.25*brow,0)
    g['mouth'].scale=(mouth[0],.4,mouth[1])
def walk(ph,stride=.22,lift=.12):
    """feet offsets for phase; root moves separately"""
    o=[]
    for i in range(2):
        p=(ph+i*.5)%1; s=-1 if i==0 else 1
        if p<.5: y=lerp(-stride,stride,p*2); z=0
        else: k=(p-.5)*2; y=lerp(stride,-stride,ss(k,0,1)); z=lift*math.sin(math.pi*k)
        o.append((s*.11,y,z))
    return o
def showman(g,v):
    for k in ('root',): show(g[k],v)
    for k in ('arm','leg','hand','foot'):
        for o in g[k]: show(o,v)
def grab(g,i): return g['hand'][i].location.copy()
