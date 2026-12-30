from looks import *
def steel(d,image):
    m=mat('steel','#c9ccd2',.16,1); L(m,bump(m,noise(m,30,3,stretch=(6,.3,6)),.05,.01),P(m)['Normal'])
    v=N(m,'ShaderNodeValue'); v.name='glow'; v.outputs[0].default_value=0; k=N(m,'ShaderNodeMath',operation='MULTIPLY'); k.inputs[1].default_value=.5; L(m,v.outputs[0],k.inputs[0]); P(m)['Emission Color'].default_value=(1,.45,.02,1); L(m,k.outputs[0],P(m)['Emission Strength']); return m
def pick(d,image):
    m=mat('pick','#d9b27c',.75); L(m,ramp(m,noise(m,7,6,stretch=(5,.5,5)),[(.3,'#b98a50'),(.7,'#e6c592')]),P(m)['Base Color']); return m
def juice(d,image):
    m=mat('juice','#ff5c8e',.02,trans=.85); P(m)['IOR'].default_value=1.33; return m
MATS=dict(tiles=tiles(1,.8),counter=wood(('#5d3a20','#8f5f35','#b98852'),rough=.5),glass=glass('#f4fbff'),juice=juice,steel=steel,pick=pick,sleeve=cloth('#c9ccd4'))
ALPHA=set()
hand=glove
def setup(s,light,world):
    studio(s,light,world); sidewall('#6f9c8b')
def frame(s,cam,t): dof(cam,(0,-.85,2.35),.35)
