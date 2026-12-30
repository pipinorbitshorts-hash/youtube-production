from looks import *
def shell(d,image):
    m=mat('shell','#ffffff',.42); P(m)['Subsurface Weight'].default_value=0; P(m)['Subsurface Radius'].default_value=(.12,.06,.03); P(m)['Subsurface Scale'].default_value=.25; t=N(m,'ShaderNodeTexImage'); t.image=image(d['map']); u=N(m,'ShaderNodeUVMap'); L(m,u.outputs[0],t.inputs[0]); L(m,t.outputs[0],P(m)['Base Color'])
    b=bump(m,noise(m,38,3),.35,.012); L(m,bump(m,noise(m,4,2),.15,.03,b),P(m)['Normal']); return fade(m)
def bit(d,image):
    m=mat('bit','#d6976a',.45); g=N(m,'ShaderNodeNewGeometry'); x=N(m,'ShaderNodeMixRGB'); x.inputs[1].default_value=(*hexc('#d6976a'),1); x.inputs[2].default_value=(*hexc('#f6ece0'),1); L(m,g.outputs['Backfacing'],x.inputs[0]); L(m,x.outputs[0],P(m)['Base Color']); L(m,bump(m,noise(m,38,3),.35,.012),P(m)['Normal']); return m
def yolkdry(d,image):
    m=mat('yd','#f2b430',.8); L(m,ramp(m,noise(m,14,6),[(.3,'#e09a1c'),(.7,'#ffcb4a')]),P(m)['Base Color']); L(m,bump(m,noise(m,30,6),.6,.03),P(m)['Normal']); return m
MATS=dict(tiles=tiles(.9,1.0),counter=wood(('#5d3a20','#8f5f35','#b98852'),rough=.5),shell=shell,shellbit=bit,sleeve=cloth('#c9ccd4'),yolkdry=yolkdry,boiled=simple('#f7f4ec',.32,sss=0),
 eggwhitein=lambda d,i:(lambda m:(P(m)['Alpha'].__setattr__('default_value',.3),m)[1])(mat('ewi','#fffdf4',.4)),yolkin=simple('#f7a81e',.7,emit='#f7a81e',es=.2),
 eggwhiteraw=lambda d,i:(lambda m:(P(m)['Alpha'].__setattr__('default_value',.15),m)[1])(mat('ewr','#f6dc8a',.03,coat=1)),yolkraw=simple('#ff8300',.08,coat=1,emit='#ff7a00',es=.25),
 albumen=lambda d,i:(lambda m:(P(m)['Alpha'].__setattr__('default_value',.5),m)[1])(mat('alb','#f7eec4',.02,coat=1)),ceramic=simple('#23405f',.12,coat=.6))
ALPHA={'shell'}
hand=glove
def setup(s,light,world): studio(s,light,world)
def frame(s,cam,t): dof(cam,(0,-.4,.7),4)
