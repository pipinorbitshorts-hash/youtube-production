"""Shared realistic materials for the Cycles bridge."""
import bpy
from lib import mat,P,hexc
def N(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,b in k.items(): setattr(n,a,b)
    return n
def L(m,a,b): m.node_tree.links.new(a,b)
def bump(m,h,st=.3,dist=.02,prev=None):
    b=N(m,'ShaderNodeBump'); b.inputs['Strength'].default_value=st; b.inputs['Distance'].default_value=dist; L(m,h,b.inputs['Height'])
    if prev: L(m,prev,b.inputs['Normal'])
    return b.outputs[0]
def noise(m,scale,detail=5,vec=None,stretch=None):
    n=N(m,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail; c=N(m,'ShaderNodeTexCoord'); v=c.outputs['Object']
    if stretch: q=N(m,'ShaderNodeMapping'); q.inputs['Scale'].default_value=stretch; L(m,v,q.inputs[0]); v=q.outputs[0]
    L(m,v,n.inputs['Vector']); return n.outputs[0]
def ramp(m,f,cols):
    r=N(m,'ShaderNodeValToRGB'); e=r.color_ramp.elements
    while len(e)<len(cols): e.new(.5)
    for x,(p,c) in zip(e,cols): x.position=p; x.color=(*hexc(c),1)
    L(m,f,r.inputs[0]); return r.outputs[0]
def tiles(sat=.85,val=.9):
    def f(d,image):
        m=mat('tiles','#ffffff',.12,coat=.5); t=N(m,'ShaderNodeTexImage'); t.image=image(d['map']); u=N(m,'ShaderNodeUVMap'); q=N(m,'ShaderNodeMapping'); q.inputs['Scale'].default_value=(*d['rep'],1); L(m,u.outputs[0],q.inputs[0]); L(m,q.outputs[0],t.inputs[0])
        h=N(m,'ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val; L(m,t.outputs[0],h.inputs['Color']); L(m,h.outputs[0],P(m)['Base Color'])
        b=bump(m,noise(m,1.3,1),.25,.2); L(m,b,P(m)['Normal']); return m
    return f
def wood(cols=('#3c2213','#6e4326','#9c6a3f'),planks=1.7,rough=.38):
    def f(d,image):
        m=mat('wood','#ffffff',rough,coat=0); c=N(m,'ShaderNodeTexCoord'); s=N(m,'ShaderNodeSeparateXYZ'); L(m,c.outputs['Object'],s.inputs[0])
        k=N(m,'ShaderNodeMath',operation='MULTIPLY'); k.inputs[1].default_value=1/planks; L(m,s.outputs['Z'],k.inputs[0]); fl=N(m,'ShaderNodeMath',operation='FLOOR'); L(m,k.outputs[0],fl.inputs[0]); fr=N(m,'ShaderNodeMath',operation='FRACT'); L(m,k.outputs[0],fr.inputs[0])
        # each plank gets its own grain offset
        w=N(m,'ShaderNodeCombineXYZ'); o=N(m,'ShaderNodeMath',operation='MULTIPLY'); o.inputs[1].default_value=7.31; L(m,fl.outputs[0],o.inputs[0]); a=N(m,'ShaderNodeMath',operation='ADD'); L(m,s.outputs['X'],a.inputs[0]); L(m,o.outputs[0],a.inputs[1]); L(m,a.outputs[0],w.inputs[0]); L(m,s.outputs['Z'],w.inputs[2]); L(m,o.outputs[0],w.inputs[1])
        q=N(m,'ShaderNodeMapping'); q.inputs['Scale'].default_value=(.35,1,5.5); L(m,w.outputs[0],q.inputs[0]); n=N(m,'ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.6; n.inputs['Detail'].default_value=9; n.inputs['Distortion'].default_value=.7; L(m,q.outputs[0],n.inputs['Vector'])
        L(m,ramp(m,n.outputs[0],list(zip((.28,.5,.74),cols))),P(m)['Base Color'])
        g=N(m,'ShaderNodeMath',operation='PINGPONG'); g.inputs[1].default_value=.5; L(m,fr.outputs[0],g.inputs[0]); gs=N(m,'ShaderNodeMath',operation='MINIMUM'); gs.inputs[1].default_value=.012; L(m,g.outputs[0],gs.inputs[0]); gm=N(m,'ShaderNodeMath',operation='MULTIPLY'); gm.inputs[1].default_value=80; L(m,gs.outputs[0],gm.inputs[0])
        b=bump(m,n.outputs[0],.12,.03); L(m,bump(m,gm.outputs[0],.8,.02,b),P(m)['Normal']); return m
    return f
_h={}
def glove(col='#2d62a8',rough=.33):
    if 'h' not in _h:
        m=mat('glove',col,rough,coat=.15); P(m)['Subsurface Weight'].default_value=.08; b=bump(m,noise(m,5,3),.35,.05); L(m,bump(m,noise(m,60,2),.12,.01,b),P(m)['Normal']); _h['h']=m
    return _h['h']
def cloth(col): 
    def f(d,image):
        m=mat('cloth',col,.95); P(m)['Sheen Weight'].default_value=.4; L(m,bump(m,noise(m,90,2),.5,.01),P(m)['Normal']); return m
    return f
def simple(col=None,rough=.4,**k):
    return lambda d,image: mat(d['name'],col or d['color'],rough,**k)
def glass(tint='#ffffff',rough=0,ior=1.45):
    """clear glass that lets light through to the shadow"""
    def f(d,image):
        m=mat('glass',tint,rough,trans=1); P(m)['IOR'].default_value=ior; nt=m.node_tree; out=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0]; mx=N(m,'ShaderNodeMixShader'); lp=N(m,'ShaderNodeLightPath'); tr=N(m,'ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(*[.35+.65*x for x in hexc(tint)],1)
        L(m,lp.outputs['Is Shadow Ray'],mx.inputs[0]); L(m,nt.nodes['Principled BSDF'].outputs[0],mx.inputs[1]); L(m,tr.outputs[0],mx.inputs[2]); L(m,mx.outputs[0],out.inputs[0]); return m
    return f
def fade(m):
    """let the exporter drive this material's opacity"""
    v=N(m,'ShaderNodeValue'); v.name='op'; v.outputs[0].default_value=1; L(m,v.outputs[0],P(m)['Alpha']); return m
def studio(s,light,world,key=1500,warm=(1,.93,.84),fill=.6,sky=(.62,.72,.9)):
    world(sky,fill); light('AREA',(-6,-3.2,8.5),key,warm,4.2,(0,0,.6)); light('AREA',(7,-4,5),key*.22,(.8,.9,1),5,(0,0,.8)); light('AREA',(2,4.5,7),key*.35,(1,1,1),2.5,(0,0,.6))
def dof(cam,pt,f=2.2):
    from mathutils import Vector
    cam.data.dof.use_dof=True; d=(Vector(pt)-cam.matrix_world.translation); cam.data.dof.focus_distance=max(.5,-(cam.matrix_world.inverted()@Vector(pt)).z); cam.data.dof.aperture_fstop=f

def sidewall(col,x=-13):
    import bpy
    bpy.ops.mesh.primitive_plane_add(size=60,location=(x,0,0),rotation=(0,1.5708,0)); m=mat('plaster',col,.85); L(m,bump(m,noise(m,3,6),.3,.05),P(m)['Normal']); bpy.context.object.data.materials.append(m)
