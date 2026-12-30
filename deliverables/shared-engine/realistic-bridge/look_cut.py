from looks import *
def tex_(name,rough,b=None,sat=1,val=1,**k):
    def f(d,image):
        m=mat(name,'#ffffff',rough,**k); t=N(m,'ShaderNodeTexImage'); t.image=image(d['map']); u=N(m,'ShaderNodeUVMap'); L(m,u.outputs[0],t.inputs[0]); h=N(m,'ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value=sat; h.inputs['Value'].default_value=val; L(m,t.outputs[0],h.inputs['Color']); L(m,h.outputs[0],P(m)['Base Color'])
        if b: L(m,bump(m,noise(m,b[0],b[2]),b[1],b[3]),P(m)['Normal'])
        return m
    return f
def orange(d,image):
    m=mat('orange','#f07c12',.32,coat=.25); L(m,ramp(m,noise(m,2.5,3),[(.35,'#e2660a'),(.7,'#f58f1c')]),P(m)['Base Color'])
    v=N(m,'ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=26; c=N(m,'ShaderNodeTexCoord'); L(m,c.outputs['Object'],v.inputs['Vector']); L(m,bump(m,v.outputs['Distance'],.55,.02),P(m)['Normal']); return m
def rock(d,image):
    m=mat('rock','#77736c',.95); L(m,ramp(m,noise(m,5,10),[(.3,'#3f3c38'),(.5,'#77726a'),(.72,'#a8a296')]),P(m)['Base Color']); b=bump(m,noise(m,7,10),.9,.09); L(m,bump(m,noise(m,40,4),.5,.02,b),P(m)['Normal']); return m
def steel(d,image):
    m=mat('steel','#cfd3d8',.13,1); L(m,bump(m,noise(m,14,3,stretch=(1,14,1)),.03,.01),P(m)['Normal']); return m
def pit(d,image):
    m=mat('pit','#6d3d1c',.35,coat=.3); L(m,ramp(m,noise(m,4,6),[(.3,'#4a240d'),(.7,'#8a5328')]),P(m)['Base Color']); return m
MATS=dict(tiles=tiles(.95,.9),counter=simple('#c9c5bd',.35),board=wood(('#6a4426','#9c6a3c','#c59660'),planks=.9,rough=.5),orange=orange,poolball=tex_('pool',.04,coat=1),mugred=simple('#b3201b',.1,coat=.8),felt=tex_('felt',1,(70,.8,3,.03),val=.85),rock=rock,flesh=tex_('flesh',.3,(28,.18,4,.02),sat=1.1,val=.92,coat=.35),frosting=simple('#f59ab4',.45),steel=steel,handle=simple('#161414',.35),pit=pit,sleeve=cloth('#c9ccd4'))
ALPHA=set()
hand=glove
def setup(s,light,world): studio(s,light,world,key=1900)
def frame(s,cam,t): dof(cam,(0,-.7,1.0),.32)
