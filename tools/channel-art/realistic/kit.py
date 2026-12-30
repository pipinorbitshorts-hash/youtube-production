"""Small product-photography studio in Blender Cycles. 1 unit is 100 pixels on a banner; the camera behaves like a real one at 1:50."""
import bpy,math,random,os
from mathutils import Vector,Matrix
AS=os.environ.get('ASSETS','/home/user/assets')+'/'
PI=math.pi
def hexc(h):
    h=h.lstrip('#');f=lambda c:c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.use_denoising=True;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.02
    s.cycles.max_bounces=14;s.cycles.transmission_bounces=14;s.cycles.transparent_max_bounces=24;s.cycles.sample_clamp_indirect=6;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';return s
# ---- materials
def nn(m,t,**k):
    n=m.node_tree.nodes.new('ShaderNode'+t)
    for a,b in k.items():setattr(n,a,b)
    return n
def ln(m,a,b):m.node_tree.links.new(a,b)
def P(m):return m.node_tree.nodes['Principled BSDF'].inputs
def mat(col='#ffffff',rough=.4,metal=0,coat=0,trans=0,emit=0,ior=1.5,sss=0,sheen=0,smudge=0,grain=0,gscale=40,name='m'):
    m=bpy.data.materials.new(name);m.use_nodes=True;p=P(m);c=(*hexc(col),1);p['Base Color'].default_value=c;p['Roughness'].default_value=rough;p['Metallic'].default_value=metal;p['Coat Weight'].default_value=coat;p['Coat Roughness'].default_value=.08;p['Transmission Weight'].default_value=trans;p['IOR'].default_value=ior
    if emit:p['Emission Color'].default_value=c;p['Emission Strength'].default_value=emit
    if sss:p['Subsurface Weight'].default_value=sss;p['Subsurface Radius'].default_value=(.3,.15,.08)
    if sheen:p['Sheen Weight'].default_value=sheen
    if smudge:
        n=noise(m,2.3,7);r=nn(m,'MapRange');r.inputs[3].default_value=max(.02,rough-smudge);r.inputs[4].default_value=rough+smudge;r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;ln(m,n,r.inputs[0]);ln(m,r.outputs[0],p['Roughness'])
    if grain:bump(m,noise(m,gscale,4),grain,.03)
    return m
def coord(m,sc=(1,1,1),kind='Object',rot=(0,0,0)):
    c=nn(m,'TexCoord');q=nn(m,'Mapping');q.inputs['Scale'].default_value=sc;q.inputs['Rotation'].default_value=rot;ln(m,c.outputs[kind],q.inputs[0]);return q.outputs[0]
def noise(m,scale,detail=5,sc=(1,1,1),dist=0,kind='Object'):
    n=nn(m,'TexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail;n.inputs['Distortion'].default_value=dist;ln(m,coord(m,sc,kind),n.inputs['Vector']);return n.outputs[0]
def bump(m,h,st=.3,dist=.02):
    b=nn(m,'Bump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=dist;ln(m,h,b.inputs['Height']);l=P(m)['Normal'].links
    if l:ln(m,l[0].from_socket,b.inputs['Normal'])
    ln(m,b.outputs[0],P(m)['Normal'])
def ramp(m,f,cols):
    r=nn(m,'ValToRGB');e=r.color_ramp.elements
    while len(e)<len(cols):e.new(.5)
    for x,(p,c) in zip(e,cols):x.position=p;x.color=(*hexc(c),1)
    ln(m,f,r.inputs[0]);return r.outputs[0]
def wood(cols=('#5a3418','#8c5a30','#b98652'),rough=.35,coat=.4,sc=(6,6,.7),scale=1.1):
    m=mat('#ffffff',rough,coat=coat,name='wood');a=noise(m,scale,9,sc,.8);ln(m,ramp(m,a,list(zip((.3,.5,.72),cols))),P(m)['Base Color']);bump(m,noise(m,scale*7,4,sc),.12,.01);return m
def img(path,sc=(1,1,1),kind='UV',rough=.5,colorspace=None,**k):
    m=mat('#ffffff',rough,**k);t=nn(m,'TexImage');t.image=bpy.data.images.load(path)
    ln(m,coord(m,sc,kind),t.inputs[0]);ln(m,t.outputs[0],P(m)['Base Color']);m['t']=t.name;return m
def glass(tint='#ffffff',ior=1.45,rough=0):
    m=mat(tint,rough,trans=1,ior=ior);out=[n for n in m.node_tree.nodes if n.type=='OUTPUT_MATERIAL'][0];mx=nn(m,'MixShader');lp=nn(m,'LightPath');tr=nn(m,'BsdfTransparent');tr.inputs[0].default_value=(*[.3+.7*x for x in hexc(tint)],1)
    ln(m,lp.outputs['Is Shadow Ray'],mx.inputs[0]);ln(m,m.node_tree.nodes['Principled BSDF'].outputs[0],mx.inputs[1]);ln(m,tr.outputs[0],mx.inputs[2]);ln(m,mx.outputs[0],out.inputs[0]);return m
steel=lambda r=.22,**k:mat('#c9cdd3',r,1,smudge=.08,**k)
brass=lambda r=.2,**k:mat('#d9a441',r,1,smudge=.08,**k)
# ---- shapes
def fin(o,m=None,smooth=True,bev=0,sub=0,par=None):
    if m:o.data.materials.clear();o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;b.limit_method='ANGLE';b.angle_limit=.6;b.harden_normals=False
    if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
    if par:o.parent=par
    return o
def meshobj(v,f,m,smooth=True,**k):
    d=bpy.data.meshes.new('o');d.from_pydata(v,[],f);d.update();o=bpy.data.objects.new('o',d);bpy.context.collection.objects.link(o);return fin(o,m,smooth,**k)
def lathe(prof,m,seg=96,curve=True,**k):
    """prof: (radius, height) points from bottom to top; smoothed unless a point is repeated"""
    pts=[]
    if curve:
        for i in range(len(prof)-1):
            p0=prof[max(0,i-1)];p1=prof[i];p2=prof[i+1];p3=prof[min(len(prof)-1,i+2)]
            if p1==p2:pts.append(p1);continue
            if p0==p1:p0=(2*p1[0]-p2[0],2*p1[1]-p2[1])
            if p3==p2:p3=(2*p2[0]-p1[0],2*p2[1]-p1[1])
            for j in range(6):
                t=j/6;pts.append(tuple(max(0,.5*((2*p1[a])+(-p0[a]+p2[a])*t+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t*t+(-p0[a]+3*p1[a]-3*p2[a]+p3[a])*t**3)) if a==0 else .5*((2*p1[a])+(-p0[a]+p2[a])*t+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t*t+(-p0[a]+3*p1[a]-3*p2[a]+p3[a])*t**3) for a in(0,1)))
        pts.append(prof[-1])
    else:pts=list(prof)
    v=[(r*math.cos(2*PI*j/seg),r*math.sin(2*PI*j/seg),z) for r,z in pts for j in range(seg)];n=len(pts)
    f=[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(n-1) for j in range(seg)]
    f+=[tuple(range(seg))[::-1],tuple((n-1)*seg+j for j in range(seg))];o=meshobj(v,f,m,**k)
    import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5);b.to_mesh(o.data);b.free();o.data.set_sharp_from_angle(angle=.7 if curve else .35);return o
def box(w,d,h,m,loc=(0,0,0),rot=(0,0,0),bev=.04,**k):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=(w,d,h);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,m,True,bev=bev,**k)
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),bev=.03,r2=None,seg=96,**k):
    bpy.ops.mesh.primitive_cone_add(vertices=seg,radius1=r,radius2=r if r2 is None else r2,depth=h,location=loc,rotation=rot);return fin(bpy.context.object,m,True,bev=bev,**k)
def sph(r,m,loc=(0,0,0),sc=(1,1,1),**k):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=64,radius=r,location=loc);o=bpy.context.object;o.scale=sc;return fin(o,m,**k)
def torus(R,r,m,loc=(0,0,0),rot=(0,0,0),**k):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=128,minor_segments=32,location=loc,rotation=rot);return fin(bpy.context.object,m,**k)
def extrude(poly,h,m,holes=(),bev=.03,**k):
    """flat outline (x,z) with holes, standing up, thickness h along y"""
    c=bpy.data.curves.new('c','CURVE');c.dimensions='2D';c.fill_mode='BOTH'
    for q in[poly,*holes]:
        s=c.splines.new('POLY');s.points.add(len(q)-1);s.use_cyclic_u=True
        for p,(x,y) in zip(s.points,q):p.co=(x,y,0,1)
    c.extrude=h/2-bev;c.bevel_depth=bev;c.bevel_resolution=4;c.offset=-bev;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.rotation_euler=(PI/2,0,0);dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));q=bpy.data.objects.new('e',me);q.matrix_world=o.matrix_world;bpy.data.objects.remove(o);bpy.context.collection.objects.link(q);q.rotation_euler=(PI/2,0,0)
    for p in q.data.polygons:p.use_smooth=len(p.vertices)<5 and abs(p.normal.z)<.98
    return q
def tube(pts,r,m,res=16,cyclic=False,**k):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1);s.use_cyclic_u=cyclic
    for b,p in zip(s.bezier_points,pts):b.co=p;b.handle_left_type=b.handle_right_type='AUTO'
    c.bevel_depth=r;c.bevel_resolution=8;c.resolution_u=res;c.use_fill_caps=True;o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(m);return o
def text(s,size,m,loc,rot=(PI/2,0,0),ext=.01,font=None,bev=0):
    c=bpy.data.curves.new('x','FONT');c.body=s;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=ext;c.bevel_depth=bev
    if font:c.font=bpy.data.fonts.load(font)
    o=bpy.data.objects.new('x',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;c.materials.append(m);return o
def group(objs,loc=(0,0,0),rot=(0,0,0),s=1):
    e=bpy.data.objects.new('g',None);bpy.context.collection.objects.link(e)
    for o in objs:
        if o.parent is None:o.parent=e
    e.location=loc;e.rotation_euler=rot;e.scale=(s,)*3;return e
# ---- set
def light(loc,power,size=4,col='#ffffff',at=(0,0,1.5),shape='SQUARE',size2=None,spread=None):
    d=bpy.data.lights.new('l','AREA');d.energy=power;d.size=size;d.color=hexc(col)
    if size2:d.shape='RECTANGLE';d.size_y=size2
    if spread:d.spread=spread
    o=bpy.data.objects.new('l',d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;return o
def spot(loc,at,power,angle=.6,col='#ffffff',blend=.5,size=.4):
    d=bpy.data.lights.new('s','SPOT');d.energy=power;d.spot_size=angle;d.spot_blend=blend;d.color=hexc(col);d.shadow_soft_size=size;o=bpy.data.objects.new('s',d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def world(hdr=None,st=.4,col='#20242c',rot=0,cam_col=None):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;t=w.node_tree;b=t.nodes['Background'];b.inputs[1].default_value=st
    if hdr:
        e=t.nodes.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(AS+hdr);c=t.nodes.new('ShaderNodeTexCoord');q=t.nodes.new('ShaderNodeMapping');q.inputs['Rotation'].default_value=(0,0,rot);t.links.new(c.outputs['Generated'],q.inputs[0]);t.links.new(q.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],b.inputs[0])
    else:b.inputs[0].default_value=(*hexc(col),1)
def sweep(col='#335577',rough=.6,y=12,m=None,curve=6):
    """seamless paper backdrop: floor that curves up into a wall"""
    pr=[(-40,0)]+[(y-curve+curve*math.sin(a),curve-curve*math.cos(a)) for a in[i/16*PI/2 for i in range(17)]]+[(y,60)]
    v=[(x,p,z) for p,z in pr for x in(-90,90)];f=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)];return meshobj(v,f,m or mat(col,rough,grain=.05,gscale=30))
def floor(m,y0=-40,y1=60,z=0):
    return meshobj([(-90,y0,z),(90,y0,z),(90,y1,z),(-90,y1,z)],[(0,1,2,3)],m)
def wall(m,y=14,z0=-20,z1=60):
    return meshobj([(-90,y,z0),(90,y,z0),(90,y,z1),(-90,y,z1)],[(0,1,2,3)],m)
def camera(width,at,pitch=7,yaw=0,f=85,stop=4,focus=None,aspect=1):
    """width: units seen across the frame at the point looked at"""
    k=50;d=bpy.data.cameras.new('c');d.sensor_width=36*k;d.lens=f*k;d.sensor_fit='HORIZONTAL';o=bpy.data.objects.new('c',d);bpy.context.collection.objects.link(o);bpy.context.scene.camera=o;dist=f/36*width;p=math.radians(pitch);y=math.radians(yaw)
    a=Vector(at);o.location=a+Vector((math.sin(y)*math.cos(p),-math.cos(y)*math.cos(p),math.sin(p)))*dist;o.rotation_euler=(a-o.location).to_track_quat('-Z','Y').to_euler();d.clip_end=5000;d.dof.use_dof=True;d.dof.focus_distance=(Vector(focus or at)-o.location).length;d.dof.aperture_fstop=stop;return o
def render(path,w,h,samples=96,scale=1):
    s=bpy.context.scene;s.render.resolution_x=int(w*scale);s.render.resolution_y=int(h*scale);s.cycles.samples=samples;s.render.image_settings.file_format='PNG';s.render.filepath=path;bpy.ops.render.render(write_still=True)
