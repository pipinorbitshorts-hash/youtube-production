from looks import *
def gingham(d,image):
    m=mat('gingham','#ffffff',.95); P(m)['Sheen Weight'].default_value=.25; t=N(m,'ShaderNodeTexImage'); t.image=image(d['map']); u=N(m,'ShaderNodeUVMap'); L(m,u.outputs[0],t.inputs[0]); h=N(m,'ShaderNodeHueSaturation'); h.inputs['Value'].default_value=.92; L(m,t.outputs[0],h.inputs['Color']); L(m,h.outputs[0],P(m)['Base Color'])
    w=N(m,'ShaderNodeTexWave'); w.inputs['Scale'].default_value=60; w.inputs['Distortion'].default_value=1; q=N(m,'ShaderNodeMapping'); L(m,u.outputs[0],q.inputs[0]); L(m,q.outputs[0],w.inputs['Vector']); w2=N(m,'ShaderNodeTexWave',bands_direction='Y'); w2.inputs['Scale'].default_value=60; w2.inputs['Distortion'].default_value=1; L(m,q.outputs[0],w2.inputs['Vector']); a=N(m,'ShaderNodeMath',operation='ADD'); L(m,w.outputs['Fac'],a.inputs[0]); L(m,w2.outputs['Fac'],a.inputs[1]); L(m,bump(m,a.outputs[0],.35,.008),P(m)['Normal']); return m
def fruit(c1,c2,b=.3):
    def f(d,image):
        m=mat('fruit',c1,.3,coat=.3); L(m,ramp(m,noise(m,6,5),[(.35,c1),(.7,c2)]),P(m)['Base Color']); L(m,bump(m,noise(m,45,2),b,.01),P(m)['Normal']); return m
    return f
def oj(d,image): return mat('oj','#ff8406',.05,coat=.5)
MATS=dict(tiles=tiles(1,.85),counter=simple('#8a7a66',.7),table=wood(('#5d3a20','#8f5f35','#b98852'),planks=.72,rough=.45),leg=wood(('#5d3a20','#8f5f35','#b98852'),planks=9,rough=.5),gingham=gingham,china=simple('#f2f1ec',.08,coat=.8),bowl=simple('#e3a92b',.12,coat=.8),mug=simple('#3f8f83',.12,coat=.8),coffee=simple('#2a1408',.03,coat=1),vase=simple('#54408f',.12,coat=.8),petal=simple('#f8f6f0',.6),glass=glass('#f4fbff'),oj=oj,sleeve=cloth('#c9ccd4'),
 **{'fruit#ff4d4d':fruit('#9c1512','#d2392a',.05),'fruit#ff9d2e':fruit('#e8760c','#f08d1c',.6),'fruit#7ed957':fruit('#6d9a2c','#93b845',.05)})
ALPHA=set()
hand=glove
def setup(s,light,world): studio(s,light,world,key=2100)
def frame(s,cam,t): dof(cam,(0,-.5,.3),.5)
