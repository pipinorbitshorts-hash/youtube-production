from looks import *
import math
from lib import light as _l
S=.97/7; CY=1.35-1.55*S
def dome(d,image):
    m=mat('dome','#ffffff',.0); nt=m.node_tree; out=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0]; tr=N(m,'ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.97,.985,1,1); gl=N(m,'ShaderNodeBsdfAnisotropic') if False else N(m,'ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.02; f=N(m,'ShaderNodeLayerWeight'); f.inputs['Blend'].default_value=.12; mx=N(m,'ShaderNodeMixShader'); lp=N(m,'ShaderNodeLightPath'); k=N(m,'ShaderNodeMath',operation='MULTIPLY'); L(m,f.outputs['Facing'],k.inputs[0]); L(m,lp.outputs['Is Camera Ray'],k.inputs[1]); L(m,k.outputs[0],mx.inputs[0]); L(m,tr.outputs[0],mx.inputs[1]); L(m,gl.outputs[0],mx.inputs[2]); L(m,mx.outputs[0],out.inputs[0]); return m
def snow(d,image):
    m=mat('snow','#eef3fb',.7); b=bump(m,noise(m,9,6),.35,.04); L(m,bump(m,noise(m,90,2),.5,.01,b),P(m)['Normal']); return m
def bark(d,image):
    m=mat('bark','#4a3425',.95); n=noise(m,3.2,9,stretch=(3.2,.35,3.2)); L(m,ramp(m,n,[(.3,'#1c120b'),(.52,'#4e3626'),(.75,'#8a6a4e')]),P(m)['Base Color']); L(m,bump(m,n,1,.14),P(m)['Normal']); return m
def rings(d,image):
    m=mat('rings','#ffffff',.75); t=N(m,'ShaderNodeTexImage'); t.image=image(d['map']); u=N(m,'ShaderNodeUVMap'); L(m,u.outputs[0],t.inputs[0]); L(m,t.outputs[0],P(m)['Base Color']); L(m,bump(m,t.outputs[0],.4,.03),P(m)['Normal']); return m
def needle(d,image):
    m=mat('needle','#1d4a30',.6); L(m,ramp(m,noise(m,2.5,4),[(.3,'#0f2f1d'),(.7,'#2d6640')]),P(m)['Base Color']); return m
def base(d,image):
    m=mat('base','#4a2416',.28,coat=.6); L(m,ramp(m,noise(m,3,8,stretch=(.6,6,.6)),[(.3,'#2a120a'),(.7,'#6b3520')]),P(m)['Base Color']); return m
MATS=dict(dome=dome,snow=snow,bark=bark,rings=rings,needle=needle,base=base,brass=simple('#d9a441',.22,metal=1),iron=simple('#181a1d',.4,metal=.6),flame=simple('#ffb347',.5,emit='#ff9a2e',es=28),flake=simple('#ffffff',.6,emit='#cfe0ff',es=.25),sleeve=cloth('#c9ccd4'))
ALPHA=set()
hand=glove
def setup(s,light,world):
    world((.1,.16,.34),.75); light('SUN',(-5,-6,8),3.6,(.72,.82,1),angle=.03,tgt=(0,0,0)); light('SUN',(6,5,5),1.1,(.55,.7,1),angle=.05,tgt=(0,0,0))
    # lantern light in every nested world, so the end of the zoom matches the start
    p=(1.0,.36*.82,-.62); k=1
    for i in range(3):
        l=light('POINT',(p[0],-p[2],p[1]+.12*k),115*k*k,(1,.62,.28),.06*k); l.data.use_shadow=True; l2=light('POINT',(p[0]*0+(-.1*k),1.0*k*-1,p[1]+.9*k),0,(1,1,1),.1*k)
        p=(p[0]*S,CY+p[1]*S,p[2]*S); k*=S
    # night sky: gradient and stars
    w=s.world.node_tree; bg=w.nodes['Background']; tc=w.nodes.new('ShaderNodeTexCoord'); v=w.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=85; w.links.new(tc.outputs['Generated'],v.inputs['Vector']); c=w.nodes.new('ShaderNodeValToRGB'); c.color_ramp.elements[0].position=.02; c.color_ramp.elements[0].color=(6,6.5,8,1); c.color_ramp.elements[1].position=.06; c.color_ramp.elements[1].color=(0,0,0,1); w.links.new(v.outputs['Distance'],c.inputs[0])
    sx=w.nodes.new('ShaderNodeSeparateXYZ'); w.links.new(tc.outputs['Generated'],sx.inputs[0]); g=w.nodes.new('ShaderNodeValToRGB'); g.color_ramp.elements[0].position=.0; g.color_ramp.elements[0].color=(.16,.24,.46,1); g.color_ramp.elements[1].position=.75; g.color_ramp.elements[1].color=(.018,.03,.09,1); w.links.new(sx.outputs['Z'],g.inputs[0]); a=w.nodes.new('ShaderNodeMixRGB'); a.blend_type='ADD'; a.inputs[0].default_value=1; w.links.new(g.outputs[0],a.inputs[1]); w.links.new(c.outputs[0],a.inputs[2]); w.links.new(a.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=1
def frame(s,cam,t):
    u=min(1,max(0,(t-25.6)/(30-1/24-25.6))); u=u*u*(3-2*u); k=S**u; cam.data.clip_start=.004; cam.data.clip_end=400; dof(cam,(0,0,CY/(1-S)+(1.35-CY/(1-S))*k),.6 if t<12.9 or t>18.6 else 3); cam.data.dof.aperture_fstop/=k
