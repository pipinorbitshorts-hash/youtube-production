"""Pocket Paws cat: skinned body + rigid head, procedural fur, analytic IK. Front = -Y."""
from lib import *
from mathutils import noise
def furmat(name,rough=.55):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; a=nt.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'
    nt.links.new(a.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; b.inputs['Sheen Weight'].default_value=.15; return m
def blobs(balls,res=.035,voxel=.028):
    mb=bpy.data.metaballs.new('mb'); mb.resolution=res; mb.render_resolution=res; mb.threshold=.1
    for (c,r) in balls: e=mb.elements.new(); e.co=c; e.radius=r*1.42; e.stiffness=2
    o=bpy.data.objects.new('mb',mb); bpy.context.scene.collection.objects.link(o); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.convert(target='MESH'); o=bpy.context.object
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=voxel; s=o.modifiers.new('s','SMOOTH'); s.iterations=4; s.factor=.5
    bpy.ops.object.convert(target='MESH'); o=bpy.context.object
    for p in o.data.polygons: p.use_smooth=True
    return o
def paint(o,f):
    a=o.data.color_attributes.new('Col','BYTE_COLOR','CORNER'); C=[(*f(v.co),1) for v in o.data.vertices]
    for i,l in enumerate(o.data.loops): a.data[i].color=C[l.vertex_index]
    o.data.color_attributes.active_color=a
def fur(o,m,n,length,child=10,rad=.0045,seed=1):
    o.data.materials.append(m)
    md=o.modifiers.new('fur','PARTICLE_SYSTEM'); ps=md.particle_system; s=ps.settings; ps.seed=seed
    s.type='HAIR'; s.count=n; s.hair_length=length; s.hair_step=3; s.render_step=2; s.display_step=2; s.child_type='INTERPOLATED'; s.rendered_child_count=child; s.child_percent=1
    s.root_radius=rad/.01; s.tip_radius=.1; s.radius_scale=.01; s.roughness_1=.006; s.roughness_2=.012; s.child_length=1; s.clump_factor=.25; s.use_advanced_hair=True; s.effector_weights.gravity=0
    s.normal_factor=.0; s.tangent_factor=0; s.object_align_factor=(0,.0,0)
    s.normal_factor=length*.8; s.object_align_factor=(0,length*.42,-length*.42)
    return s
def seg(a,b,ra,rb,n):
    a=V(a);b=V(b); return [(lerp(a,b,i/(n-1)),lerp(ra,rb,i/(n-1))) for i in range(n)]
REST=dict(hips=V((0,.55,.80)),chest=V((0,-.38,.82)),neck=V((0,-.62,1.02)),
 hl=V((.13,.60,.76)),kl=V((.15,.36,.50)),ol=V((.14,.68,.27)),tl=V((.14,.50,.05)),
 sl=V((.12,-.42,.74)),el=V((.13,-.28,.46)),wl=V((.12,-.40,.13)),fl=V((.12,-.50,.05)))
TAIL=[V((0,.72,.86)),V((0,.94,.90)),V((0,1.16,.93)),V((0,1.38,.96)),V((0,1.60,1.0)),V((0,1.82,1.04))]
def mx(v): return V((-v.x,v.y,v.z))
class Cat:
    PAL=dict(base='#e08a35',dark='#a34f14',light='#fbf1e2')
    def __init__(s,scale=1,pal=None,fur_n=5200,seed=1,headscale=1,bodyon=True):
        s.pal={k:V(hexc(v)) for k,v in (pal or s.PAL).items()}; s.arm=None; s.root=empty('cat'); s.root.scale=(scale,)*3; s.fm=furmat('fur'); s.hs=headscale; s.bodyon=bodyon
        if bodyon: s.body(fur_n,seed)
        s.head(int(fur_n*.62),seed+3)
    def body(s,n,seed):
        R=REST; B=[]
        B+=seg(R['hips'],V((0,.1,.76)),.215,.215,4)+seg(V((0,.1,.76)),R['chest'],.215,.225,4)+seg(R['chest'],R['neck'],.20,.15,4)+[(V((0,-.52,.80)),.17)]
        for f in (lambda v:v,mx):
            B+=seg(f(R['hl']),f(R['kl']),.165,.115,5)+seg(f(R['kl']),f(R['ol']),.10,.058,6)+seg(f(R['ol']),f(R['tl']),.056,.062,5)+[(f(R['tl']+V((0,-.06,0))),.068)]
            B+=seg(f(R['sl']),f(R['el']),.125,.085,5)+seg(f(R['el']),f(R['wl']),.078,.058,6)+seg(f(R['wl']),f(R['fl']),.058,.066,3)+[(f(R['fl']+V((0,-.05,0))),.066)]
        for i in range(5): B+=seg(TAIL[i],TAIL[i+1],.062,.060,5)
        o=blobs(B); s.bm=o; p=s.pal
        def col(c):
            y,z=c.y,c.z; w=noise.noise(c*4)*.35
            st=math.sin((y*13+abs(c.x)*3+w*3)); k=clamp((st-.15)*2.2)*clamp((z-.35)*3+w)
            if y>.8: k=clamp((math.sin(y*22)-.0)*3)
            c1=p['base'].lerp(p['dark'],k*.8)
            wh=clamp((.17-z)*14+w) if y<.8 else clamp((y-1.72)*12)
            wh=max(wh,clamp(1.5-(V((c.x*1.2,(y+.62)*1.2,z-.78))).length*5.5+w) if y<-.4 else 0,clamp((.68-z)*5)*clamp(1-abs(c.x)*7)*(1 if -.4<y<.5 else 0))
            return c1.lerp(p['light'],clamp(wh))
        paint(o,col)
        bpy.ops.object.armature_add(); A=bpy.context.object; s.arm=A; bpy.ops.object.mode_set(mode='EDIT'); eb=A.data.edit_bones; eb.remove(eb[0]); s.rest={}
        def bone(nm,a,b): e=eb.new(nm); e.head=a; e.tail=b; e.roll=0; s.rest[nm]=(V(a),V(b))
        mid=V((0,.1,.80)); bone('hips',R['hips']+V((0,.12,0)),mid); bone('chest',mid,R['chest']+V((0,-.06,0))); bone('neck',R['chest']+V((0,-.06,0)),R['neck'])
        for sd,f in (('L',lambda v:v),('R',mx)):
            for nm,a,b in (('th','hl','kl'),('sh','kl','ol'),('ft','ol','tl'),('ua','sl','el'),('fa','el','wl'),('pw','wl','fl')): bone(nm+sd,f(R[a]),f(R[b]))
        for i in range(5): bone(f't{i}',TAIL[i],TAIL[i+1])
        bpy.ops.object.mode_set(mode='OBJECT'); s.rm={b.name:b.matrix_local.copy() for b in A.data.bones}
        # own distance-based weights: smooth and predictable
        names=list(s.rest); vg={k:o.vertex_groups.new(name=k) for k in names}
        for v in o.data.vertices:
            w=[]
            for k in names:
                if k[-1] in 'LR' and k[:2] in('th','sh','ft','ua','fa','pw') and (v.co.x>0)!=(k[-1]=='L') and abs(v.co.x)>.015: continue
                if k[0]=='t' and k[1].isdigit() and v.co.y<.68: continue
                a,b=s.rest[k]; ab=b-a; q=clamp((v.co-a).dot(ab)/ab.dot(ab)); d=(v.co-a-ab*q).length
                rad=.2 if k in('hips','chest') else .15 if k in('neck','thL','thR') else .10 if k[:2]=='ua' else .06
                w.append((max(1e-3,d/rad),k))
            w.sort(); d0=w[0][0]; W=[(1/(d**5),k) for d,k in w[:4]]; T=sum(x for x,_ in W)
            for x,k in W: 
                if x/T>.02: vg[k].add([v.index],x/T,'REPLACE')
        o.parent=A; A.parent=s.root; md=o.modifiers.new('arm','ARMATURE'); md.object=A; md.use_deform_preserve_volume=False
        sm=o.modifiers.new('cs','CORRECTIVE_SMOOTH'); sm.iterations=6; sm.factor=.5; sm.use_only_smooth=True
        vg=o.vertex_groups.new(name='len')
        for v in o.data.vertices: c=v.co; vg.add([v.index],1.0 if c.y>.8 else clamp(.22+(c.z-.10)*1.9,.24,1),'REPLACE')
        fur(o,s.fm,n,.055,18,.0034,seed=seed); o.particle_systems[0].vertex_group_length='len'
        A.hide_render=True
    def head(s,n,seed):
        H=s.hd=empty('head'); H.parent=s.root; p=s.pal; k=s.hs
        o=blobs([(V((0,.03,.02)),.25),(V((0,-.05,.0)),.235),(V((.12,-.07,-.05)),.14),(V((-.12,-.07,-.05)),.14),(V((.052,-.225,-.085)),.082),(V((-.052,-.225,-.085)),.082),(V((0,-.20,-.13)),.075),(V((0,-.20,-.01)),.085),(V((0,.1,-.08)),.18)],voxel=.02)
        def col(c):
            w=noise.noise(c*7)*.3; x=abs(c.x); K=0
            if c.z>.08: K=clamp((math.sin(x*48+1.2+w)-.1)*2.5)*clamp((c.z-.09)*12)
            if x>.13 and c.y>-.17: K=max(K,clamp((math.sin(c.z*42+x*18+w*2)-.2)*2.5))
            c1=p['base'].lerp(p['dark'],K*.8); wh=clamp((.105-math.hypot(x*.85,(c.z+.10)))*16+w)*(1 if c.y<-.1 else 0); wh=max(wh,clamp((-.13-c.z)*12)*(c.y<0),clamp((.028-x)*40)*clamp((.12-c.z)*10)*(c.y<-.12))
            for sx in (-1,1): wh=max(wh,clamp((.085-(c-V((sx*.105,-.215,.035))).length)*22)*.75)
            return c1.lerp(p['light'],clamp(wh))
        paint(o,col); o.parent=H; fs=fur(o,s.fm,n,.036,18,.0028,seed)
        # shorter fur on the face
        vg=o.vertex_groups.new(name='len')
        for v in o.data.vertices: vg.add([v.index],clamp(.3+(v.co.y+.27)*3.0,.25,1)*(.35 if min((v.co-V((sx*.112,-.26,.045))).length for sx in(-1,1))<.095 else 1),'REPLACE')
        o.particle_systems[0].vertex_group_length='len'; s.hm=o
        pk=mat('nose','#d9737c',.35,coat=.4,sss=.2); ear=mat('earin','#e9a5a0',.7,sss=.2); bk=mat('pup','#050506',.03,coat=1); eye=mat('iris','#8fc24a',.08,coat=1,emit='#6fa030',es=.12); rim=mat('rim','#24130c',.5); wk=mat('wh','#ffffff',.3)
        sph(.03,(0,-.318,-.045),pk,H,scale=(1.15,.6,.75)); box((.006,.01,.04),(0,-.312,-.085),rim,H,bev=.002)
        for sx in (-1,1): tube([(0,-.312,-.103),(sx*.025,-.315,-.122),(sx*.055,-.298,-.115)],.004,rim,H)
        s.eyes=[];s.pup=[]
        for sx in (-1,1):
            hit=o.ray_cast(V((sx*.112,-1,.045)),V((0,1,0))); e=empty('eye',(sx*.112,hit[1].y+.022,.045),H); e.rotation_euler=(-.12,0,sx*.30); sph(.0735,(0,.012,0),rim,e,scale=(1.05,.6,.98)); sph(.066,(0,-.002,0),eye,e,scale=(1,.66,.95)); q=empty('q',(0,-.034,0),e); sph(.045,(0,0,0),bk,q,scale=(1,.35,1.12)); s.eyes.append(e); s.pup.append(q)
        s.ear=[]
        for sx in (-1,1):
            E=empty('ear',(sx*.165,.02,.205),H); E.scale=(1.5,1.4,1.25); vs=[(-.095,0,0),(-.03,-.05,.0),(.05,-.045,0),(.095,.01,0),(0,.05,.0),(.012,-.005,.235)]
            me=bpy.data.meshes.new('ear'); 
            pts=[];fc=[];N=12
            for j in range(N+1):
                v=j/N; wd=.10*(1-v**1.7)+.004; 
                for i in range(N+1): a=(i/N-.5)*2; pts.append((a*wd*1.0,.05*(a*a)*(1-v)*-1+.03,v*.25-.03))
            for j in range(N):
                for i in range(N): q=j*(N+1)+i; fc.append((q,q+1,q+N+2,q+N+1))
            me.from_pydata(pts,[],fc); eo=bpy.data.objects.new('ear',me); bpy.context.scene.collection.objects.link(eo); so=eo.modifiers.new('s','SOLIDIFY'); so.thickness=.018; so.offset=1
            bpy.ops.object.select_all(action='DESELECT'); eo.select_set(True); bpy.context.view_layer.objects.active=eo; bpy.ops.object.convert(target='MESH'); eo=bpy.context.object
            paint(eo,lambda c:p['base'].lerp(p['dark'],clamp(c.z*4-.1))); eo.parent=E; fin(eo,None,E); fur(eo,s.fm,520,.013,8,.0026,seed+5)
            inn=lathe([(0,0)],(0,0,0)) if False else None
            bpy.ops.mesh.primitive_cone_add(vertices=20,radius1=.07,radius2=.006,depth=.17); ic=bpy.context.object; ic.scale=(1,.2,1); ic.location=(0,-.006,.055); fin(ic,ear,E); s.ear.append(E)
        s.wk=[]
        for sx in (-1,1):
            for j in range(4): 
                a=(j-1.5)*.24; L=.30-.02*j; s.wk.append(tube([(sx*.07,-.27,-.075-.012*j),(sx*(.07+L*.5),-.29,-.07-.02*j-a*.10),(sx*(.07+L),-.22,-.085-.015*j-a*.35)],.0018,wk,H))
        H.scale=(k,)*3
    def bone(s,nm,a,b,x=None):
        a=V(a);b=V(b); y=(b-a); L=y.length; y=y.normalized(); x=V(x or (1,0,0)); x=(x-y*x.dot(y)).normalized(); z=x.cross(y); ra,rb=s.rest[nm]; ry=(rb-ra); RL=ry.length; ry=ry.normalized(); rx=V((1,0,0)); rx=(rx-ry*rx.dot(ry)).normalized(); rz=rx.cross(ry)
        Rn=Matrix((x,y,z)).transposed(); Rr=Matrix((rx,ry,rz)).transposed(); M=Matrix.Translation(a)@(Rn@Matrix.Diagonal((1,L/RL,1))@Rr.transposed()).to_4x4()@Matrix.Translation(-ra)
        rm=s.rm[nm]; s.arm.pose.bones[nm].matrix_basis=rm.inverted()@M@rm
    @staticmethod
    def ik(a,c,l1,l2,pole):
        d=c-a; D=min(d.length,(l1+l2)*.999); D=max(D,abs(l1-l2)*1.02+1e-4); u=d.normalized(); p=V(pole); p=(p-u*p.dot(u)).normalized(); x=(l1*l1-l2*l2+D*D)/(2*D); h=math.sqrt(max(0,l1*l1-x*x)); return a+u*x+p*h, a+u*D
    def pose(s,loc=(0,0,0),yaw=0,hips=(0,.55,.80),chest=(0,-.38,.82),head=(0,-.80,1.20),hrot=(0,0,0),fl=(.12,-.5,.05),fr=(-.12,-.5,.05),bl=(.14,.5,.05),br=(-.14,.5,.05),flat=0,tail=None,pupil=.45,blink=1,ears=(0,0),look_=(0,0),roll=0,squash=1,pawpitch=(0,0)):
        s.root.location=loc; s.root.rotation_euler=(0,0,yaw)
        H=V(head); s.hd.location=H; s.hd.rotation_euler=hrot
        for i in range(2):
            sx=-1 if i==0 else 1; s.eyes[i].scale=(1.28,1.1,1.28*max(.07,blink)); s.pup[i].scale=(pupil*1.15+.1,1,min(1.05,.8+pupil*.3)); s.pup[i].location=(look_[0]*.022,-.034,look_[1]*.02)
            e=ears[i] if isinstance(ears[i],tuple) else (ears[i],0); s.ear[i].rotation_euler=(-.12+e[1],sx*(.22+e[0]*.9),sx*(.25-0+e[0]*.9))
        if not s.bodyon: return
        hips=V(hips);chest=V(chest); ax=(chest-hips).normalized(); X=(V((1,0,0))-ax*ax.x).normalized(); Z=X.cross(ax); Z=-Z if Z.z<0 else Z; m=(hips+chest)/2+V((0,0,.03+.10*max(0,.93-(chest-hips).length)))
        s.bone('hips',hips-ax*.12,m); s.bone('chest',m,chest+ax*.06); nk=H+s.hd.rotation_euler.to_matrix()@V((0,.10,-.12)); s.bone('neck',chest+ax*.06,nk)
        for sd,sx,f,b,pp in (('L',1,fl,bl,pawpitch[0]),('R',-1,fr,br,pawpitch[1])):
            f=V(f);b=V(b)
            sh=chest+X*sx*.12-Z*.07-ax*-.03; w=f+V((0,.10*math.cos(pp)+.02*0,.08+.10*math.sin(pp)*-1)); 
            up=f.z>.35; e,w2=s.ik(sh,w,.33,.345,(sx*.05,1,-.15)); s.bone('ua'+sd,sh,e); s.bone('fa'+sd,e,w2); s.bone('pw'+sd,w2,f+(w2-w))
            hj=hips+X*sx*.13-Z*.05; ok=b+V((0,lerp(.18,.27,flat),lerp(.22,.05,flat))); k,o2=s.ik(hj,ok,.355,.41,(sx*(.12+.5*flat),-1,.25+.4*flat)); s.bone('th'+sd,hj,k); s.bone('sh'+sd,k,o2); s.bone('ft'+sd,o2,b+(o2-ok))
        T=tail or [(0,.2,.05),(0,.42,.12),(0,.62,.22),(0,.80,.36),(0,.95,.52)]
        pts=[hips+V((0,.15,.03))]+[hips+V((0,.15,.03))+V(q) for q in T]
        # keep segment lengths
        q=[pts[0]]
        for i in range(1,6): d=(pts[i]-pts[i-1]); q.append(q[-1]+d.normalized()*.22)
        for p in q: p.z=max(.07,p.z)
        for i in range(5): s.bone(f't{i}',q[i],q[i+1])
SIT=dict(hips=(0,.34,.34),chest=(0,-.10,.86),head=(0,-.30,1.30),fl=(.10,-.27,.05),fr=(-.10,-.27,.05),bl=(.24,-.02,.05),br=(-.24,-.02,.05),flat=1,tail=[(.18,.12,-.2),(.40,.02,-.3),(.55,-.18,-.3),(.58,-.40,-.3),(.50,-.60,-.3)])
STAND=dict()
CROUCH=dict(hips=(0,.55,.52),chest=(0,-.35,.36),head=(0,-.78,.52),fl=(.15,-.62,.05),fr=(-.15,-.45,.05),bl=(.18,.42,.05),br=(-.18,.50,.05),flat=.35)
def mixp(a,b,k):
    D=dict(hips=(0,.55,.80),chest=(0,-.38,.82),head=(0,-.80,1.20),hrot=(0,0,0),fl=(.12,-.5,.05),fr=(-.12,-.5,.05),bl=(.14,.5,.05),br=(-.14,.5,.05),flat=0,pupil=.45,blink=1,tail=[(0,.2,.05),(0,.42,.12),(0,.62,.22),(0,.80,.36),(0,.95,.52)])
    A={**D,**a};B={**D,**b}; f=lambda x,y: [f(p,q) for p,q in zip(x,y)] if isinstance(x,list) else tuple(lerp(p,q,k) for p,q in zip(x,y)) if isinstance(x,tuple) else lerp(x,y,k)
    return {q:f(A[q],B[q]) for q in A}
if __name__=='__main__':
    import time
    s=reset(600,600,12); world((.5,.55,.65),.6); light('AREA',(-3,-4,4),420,(1,.92,.8),2.5,tgt=(0,0,.6)); light('AREA',(3,2,3),220,(.8,.9,1),2,tgt=(0,0,.6)); box((12,12,.1),(0,0,-.05),mat('f','#9a7b5c',.6),bev=0)
    c=Cat(); T=time.time()
    look((-3.6,-3.2,1.5),(0,.1,.72),125)
    for i,(p,y) in enumerate(((STAND,0),(SIT,0),(SIT,-.75),(CROUCH,0))):
        c.pose(yaw=y,**p); s.render.filepath=f'/home/user/work/cat{i}.png'; T=time.time(); bpy.ops.render.render(write_still=True); print('B',i,round(time.time()-T,1),flush=True)
