"""Shared helpers: scene building, materials, timing. Everything is procedural."""
import bpy, math, random, sys, os
from mathutils import Vector, Matrix, Euler, Quaternion
V=Vector
FPS=24
def clamp(x,a=0.,b=1.): return max(a,min(b,x))
def ss(t,a,b):
    x=clamp((t-a)/(b-a)); return x*x*(3-2*x)
def lin(t,a,b): return clamp((t-a)/(b-a))
def back(t,a,b,s=1.7):
    x=clamp((t-a)/(b-a))-1; return 1+(s+1)*x**3+s*x*x
def pulse(t,a,b,c,d): return ss(t,a,b)*(1-ss(t,c,d))
def lerp(a,b,k): return a+(b-a)*k
def keys(t,ks):
    """ks: [(time,value)] smoothstep between keys; values float or tuple."""
    if t<=ks[0][0]: v=ks[0][1]
    elif t>=ks[-1][0]: v=ks[-1][1]
    else:
        for (a,x),(b,y) in zip(ks,ks[1:]):
            if a<=t<=b:
                k=ss(t,a,b) if b>a else 1
                v=tuple(lerp(p,q,k) for p,q in zip(x,y)) if isinstance(x,(tuple,list)) else lerp(x,y,k); break
    return V(v) if isinstance(v,(tuple,list)) and len(v)==3 else v
def wob(t,f,seed=0): return math.sin(t*f*6.283+seed)*.6+math.sin(t*f*2.3*6.283+seed*2.1)*.4
def shake(t,t0,amp,dur=.5):
    if t<t0 or t>t0+dur: return V((0,0,0))
    k=amp*(1-(t-t0)/dur)**2
    return V((math.sin(t*71),math.sin(t*93+1),math.sin(t*83+2)))*k

def reset(w=720,h=1280,spp=24):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; r=s.render
    r.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=False; c.adaptive_threshold=.03
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    try: c.denoising_quality='FAST'; c.denoising_prefilter='FAST'
    except Exception: pass
    c.max_bounces=3; c.diffuse_bounces=1; c.glossy_bounces=2; c.use_light_tree=False; c.transmission_bounces=4; c.transparent_max_bounces=6
    c.sample_clamp_indirect=3; c.caustics_reflective=False; c.caustics_refractive=False; c.blur_glossy=1
    r.use_persistent_data=True; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100
    r.image_settings.file_format='PNG'; r.image_settings.compression=15
    s.view_settings.view_transform='AgX'
    for l in ('AgX - Punchy','AgX - Medium High Contrast'):
        try: s.view_settings.look=l; break
        except Exception: pass
    s.world=bpy.data.worlds.new('w'); s.world.use_nodes=True
    cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); s.collection.objects.link(cam); s.camera=cam
    cam.data.sensor_fit='VERTICAL'; cam.data.sensor_height=36
    return s
def world(col,strength=1):
    b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=strength
def look(pos,tgt,lens=50,roll=0,dof=None,f=2.8):
    c=bpy.context.scene.camera; c.location=pos
    q=(V(tgt)-V(pos)).to_track_quat('-Z','Y'); c.rotation_mode='QUATERNION'; c.rotation_quaternion=q@Quaternion((0,0,1),roll)
    c.data.lens=lens*.68; c.data.dof.use_dof=dof is not None
    if dof is not None: c.data.dof.focus_distance=(V(dof)-V(pos)).length; c.data.dof.aperture_fstop=f
def hexc(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def mat(name,col='#888888',rough=.5,metal=0,emit=None,es=1,coat=0,sss=0,trans=0,alpha=1,bump=None,noise=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; I=b.inputs
    c=hexc(col) if isinstance(col,str) else col
    I['Base Color'].default_value=(*c,1); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.08
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.1,.05,.03)
    I['Transmission Weight'].default_value=trans; I['Alpha'].default_value=alpha
    if emit: I['Emission Color'].default_value=(*(hexc(emit) if isinstance(emit,str) else emit),1); I['Emission Strength'].default_value=es
    if noise: # (scale, dark factor) : colour variation
        tc=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=noise[0]; n.inputs['Detail'].default_value=6
        r=nt.nodes.new('ShaderNodeMixRGB'); r.inputs[1].default_value=(*[x*noise[1] for x in c],1); r.inputs[2].default_value=(*c,1)
        nt.links.new(tc.outputs['Object'],n.inputs['Vector']); nt.links.new(n.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],I['Base Color'])
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bump[0]; n.inputs['Detail'].default_value=5
        tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump[1]; bp.inputs['Distance'].default_value=.05
        nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],I['Normal'])
    return m
def P(m): return m.node_tree.nodes['Principled BSDF'].inputs
def setemit(m,col,s): P(m)['Emission Color'].default_value=(*(hexc(col) if isinstance(col,str) else col),1); P(m)['Emission Strength'].default_value=s
def fin(o,m,parent,smooth=True):
    if m: o.data.materials.append(m)
    if parent: o.parent=parent
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
    return o
def empty(name='e',loc=(0,0,0),parent=None):
    o=bpy.data.objects.new(name,None); bpy.context.scene.collection.objects.link(o); o.location=loc; o.parent=parent; return o
def box(size,loc=(0,0,0),m=None,parent=None,bev=.02,rot=(0,0,0),seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object
    o.data.transform(Matrix.Diagonal((*size,1))); o.location=loc; o.rotation_euler=rot
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=min(bev,min(size)*.49); b.segments=seg
        w=o.modifiers.new('w','WEIGHTED_NORMAL')
    return fin(o,m,parent)
def cyl(r,h,loc=(0,0,0),m=None,parent=None,rot=(0,0,0),bev=.01,r2=None,v=48):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,vertices=v)
    o=bpy.context.object; o.location=loc; o.rotation_euler=rot
    if bev:
        b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; b.limit_method='ANGLE'; o.modifiers.new('w','WEIGHTED_NORMAL')
    return fin(o,m,parent)
def sph(r,loc=(0,0,0),m=None,parent=None,scale=(1,1,1),rot=(0,0,0),seg=40):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=seg,ring_count=seg//2); o=bpy.context.object; o.location=loc; o.scale=scale; o.rotation_euler=rot
    return fin(o,m,parent)
def tor(R,r,loc=(0,0,0),m=None,parent=None,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=56,minor_segments=16); o=bpy.context.object; o.location=loc; o.rotation_euler=rot
    return fin(o,m,parent)
def lathe(profile,loc=(0,0,0),m=None,parent=None,rot=(0,0,0),n=56,solid=0):
    vs=[];fs=[];k=len(profile)
    for i in range(n):
        a=i/n*math.tau
        vs+=[(r*math.cos(a),r*math.sin(a),z) for r,z in profile]
    for i in range(n):
        for j in range(k-1): fs.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=rot
    if solid: s=o.modifiers.new('s','SOLIDIFY'); s.thickness=solid
    return fin(o,m,parent)
def tube(pts,r,m=None,parent=None,name='tube'):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=5; c.resolution_u=14; c.use_fill_caps=True
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=min(4,len(pts))
    for p,q in zip(s.points,pts): p.co=(*q,1)
    o=bpy.data.objects.new(name,c); bpy.context.scene.collection.objects.link(o)
    if m: c.materials.append(m)
    if parent: o.parent=parent
    return o
def settube(o,pts):
    for p,q in zip(o.data.splines[0].points,pts): p.co=(*q,1)
def limb(o,a,b,length,pole):
    """soft limb: bends toward pole when a-b is shorter than length"""
    a=V(a);b=V(b);d=(b-a).length; h=math.sqrt(max(0,length**2-d**2))/2 if d<length else 0
    p=V(pole); ax=(b-a).normalized() if d>1e-5 else V((0,0,1)); p=(p-ax*p.dot(ax)); p=p.normalized() if p.length>1e-5 else V((0,1,0))
    settube(o,[a,lerp(a,b,.3)+p*h*1.25,lerp(a,b,.7)+p*h*1.25,b])
def text(s,size,loc,m,parent=None,rot=(0,0,0),font=None,align='CENTER',ext=.002):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x=align; c.align_y='CENTER'; c.extrude=ext
    if font: c.font=bpy.data.fonts.load(font,check_existing=True)
    o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=rot
    c.materials.append(m)
    if parent: o.parent=parent
    return o
def light(kind,loc,energy,col=(1,1,1),size=1,tgt=None,parent=None,angle=None):
    l=bpy.data.lights.new('L',kind); l.energy=energy; l.color=col
    if kind=='AREA': l.size=size
    elif kind=='SUN': l.angle=angle or .01
    else: l.shadow_soft_size=size
    o=bpy.data.objects.new('L',l); bpy.context.scene.collection.objects.link(o); o.location=loc
    if tgt is not None: o.rotation_euler=(V(tgt)-V(loc)).to_track_quat('-Z','Y').to_euler()
    if parent: o.parent=parent
    return o
def show(o,vis):
    o.hide_render=not vis
    for c in o.children: show(c,vis)
def run(dur,setup,pose):
    """film.py [--prev N] [--range a b] [--t t1 t2 ..] [--out dir]"""
    a=sys.argv; out=a[a.index('--out')+1] if '--out' in a else 'frames'; os.makedirs(out,exist_ok=True)
    prev='--prev' in a
    s=reset(*( (270,480,3) if prev else (720,1280,8) )); 
    setup(); s.render.resolution_percentage=100
    n=int(dur*FPS)
    if '--t' in a: fr=[int(float(x)*FPS) for x in a[a.index('--t')+1:] if not x.startswith('-') and x.replace('.','').isdigit()]
    elif prev: fr=range(0,n,int(a[a.index('--prev')+1]))
    elif '--range' in a: i=a.index('--range'); fr=range(int(a[i+1]),min(n,int(a[i+2])))
    else: fr=range(n)
    import time
    for f in fr:
        p=f'{out}/{f:05d}.png'
        if '--resume' in a and os.path.exists(p): continue
        T=time.time(); pose(f/FPS); s.render.filepath=os.path.abspath(p); bpy.ops.render.render(write_still=True); print('F',f,round(time.time()-T,2),flush=True)
