from kit import *
# ---------- chess
def pieces(light):
    m=wood(('#a8743c','#d3a267','#ecc992') if light else('#120a07','#26140c','#3d2214'),.22,.6,(5,5,.6));return m
def base(h,mid,neck,top):return [(0,0),(.78,0),(.78,0),(.8,.1),(.76,.24),(.66,.3),(.68,.38),(.6,.46),(.46,.56),(.34,.8),(mid,h*.5),(neck,h*.72)]+top
def king(m):
    o=lathe(base(3.2,.25,.21,[(.22,2.42),(.42,2.5),(.44,2.56),(.3,2.62),(.36,2.68),(.35,2.73),(.27,2.78),(.3,2.95),(.4,3.3),(.42,3.4),(.36,3.48),(.12,3.58),(0,3.6)]),m)
    a=box(.13,.11,.46,m,(0,0,3.8),bev=.03);b=box(.36,.11,.13,m,(0,0,3.84),bev=.03);return [o,a,b]
def queen(m):
    o=lathe(base(3.0,.24,.2,[(.21,2.22),(.4,2.3),(.42,2.36),(.29,2.42),(.34,2.48),(.25,2.56),(.29,2.75),(.42,3.12),(.42,3.12),(.32,3.08),(.2,3.16),(.05,3.2),(0,3.2)]),m);L=[o,sph(.12,m,(0,0,3.28))]
    for i in range(9):L.append(sph(.075,m,(.38*math.cos(i*2*PI/9),.38*math.sin(i*2*PI/9),3.13)))
    return L
def bishop(m):return [lathe(base(2.6,.22,.17,[(.18,1.95),(.36,2.03),(.36,2.08),(.22,2.14),(.24,2.22),(.31,2.4),(.27,2.62),(.12,2.82),(.06,2.86),(.1,2.92),(.08,3.0),(0,3.03)]),m)]
def pawn(m):return [lathe([(0,0),(.62,0),(.62,0),(.64,.09),(.6,.2),(.5,.26),(.52,.32),(.4,.42),(.27,.62),(.2,.95),(.19,1.14),(.36,1.2),(.36,1.26),(.2,1.32),(.24,1.38),(.36,1.56),(.37,1.7),(.28,1.9),(.1,1.99),(0,2.0)],m)]
def board():
    m=mat('#ffffff',.2,coat=.5);c=nn(m,'TexChecker');c.inputs['Scale'].default_value=1/2.1;ln(m,coord(m),c.inputs[0])
    g=noise(m,1.1,9,(.7,6,1),.6);a=ramp(m,g,[(.3,'#c08f56'),(.7,'#e3bd86')]);b=ramp(m,g,[(.3,'#2c1810'),(.7,'#54301c')]);ln(m,a,c.inputs[1]);ln(m,b,c.inputs[2]);ln(m,c.outputs[0],P(m)['Base Color']);return floor(m)
def fallen(m,x,y,rot):
    g=group(king(m));g.rotation_mode='XYZ';e=group([g]);g.rotation_euler=(0,math.radians(90-4),0);g.location=(-1.9,0,.78);e.location=(x,y,0);e.rotation_euler=(0,0,rot);return e
def chess(mode):
    w,b=pieces(1),pieces(0);board();wall(mat('#0f3a28',.9),26)
    world('venice_sunset_1k.hdr',.22);light((-9,-8,11),2600,6,'#fff0dc');light((9,3,8),1500,3,'#cfe6ff');light((0,20,9),2600,9,'#4fe0a0',at=(0,26,6))
    if mode=='a':
        group(king(w),(-.35,.4,0));fallen(b,.35,-1.1,.36);group(pawn(b),(2.3,5,0));group(bishop(b),(-2.8,6.5,0));group(queen(b),(1.1,8,0));camera(5.0,(-.1,0,1.9),6,f=85,stop=2.8,focus=(-.35,0,2.6))
    else:
        group(king(w),(-6.6,.6,0));fallen(b,-5.6,-1.4,.3);group(queen(b),(6.1,0,0));group(pawn(b),(7.5,-.9,0));group(pawn(w),(-9.4,1.2,0));group(bishop(w),(-10.9,2.4,0));group(bishop(b),(9.6,1.2,0));group(pawn(b),(11.2,.2,0))
        for x,y,f in((-4,9,pawn),(-1,12,queen),(2.4,9.5,bishop),(5,13,pawn),(-8,12,bishop),(9,11,pawn)):group(f(b),(x,y,0))
        camera(25.4,(0,0,1.95),7,stop=2.0,focus=(0,-.3,1.95))
# ---------- kitchen
def egg(m,loc,rot=(0,0,0),s=1):
    o=lathe([(1e-3,-.95),(.3,-.9),(.6,-.65),(.75,-.2),(.72,.2),(.55,.68),(.3,.98),(.1,1.08),(0,1.09)],m);o.location=loc;o.rotation_euler=rot;o.scale=(s,)*3;return o
def shell(c='#d9a27c'):
    m=mat(c,.42,sss=.12);n=noise(m,3,4);ln(m,ramp(m,n,[(.3,c),(.75,'#e8bd9c')]),P(m)['Base Color']);bump(m,noise(m,45,3),.12,.01);return m
def tumbler(loc,h=3.7,r=1.32,fill=.8,s=1):
    g=glass('#f4fffd');o=lathe([(0,0),(r*.86,0),(r*.86,0),(r*.9,.08),(r,h),(r,h),(r-.05,h+.03),(r-.1,h),(r-.1,h),(r*.81,.32),(r*.7,.24),(0,.24)],g,curve=False,bev=0)
    zt=h*fill;ri=lambda z:r*.81+(r-.1-r*.81)*(z-.32)/(h-.32)+.012;wt=glass('#e6f8ff',1.33);w=lathe([(0,.235),(r*.7,.235),(ri(.33),.33),(ri(zt),zt),(ri(zt),zt),(ri(zt)-.05,zt-.04),(0,zt-.045)],wt,curve=False);return group([o,w],loc,s=s)
def bubbles(loc,n,r,z0,z1,seed=1):
    R=random.Random(seed);g=glass('#ffffff',.75);
    for i in range(n):
        a=R.random()*6.28;q=r*math.sqrt(R.random());sph(.02+.05*R.random()**2,g,(loc[0]+q*math.cos(a),loc[1]+q*math.sin(a),z0+(z1-z0)*R.random()))
def lemon(loc,rot=(0,0,0),s=1):
    m=mat('#f2c51c',.38,coat=.25,sss=.15);v=nn(m,'TexVoronoi');v.inputs['Scale'].default_value=9;ln(m,coord(m),v.inputs['Vector']);bump(m,v.outputs[0],.35,.05);ln(m,ramp(m,noise(m,1.6,4),[(.35,'#eab90f'),(.7,'#f7d63c')]),P(m)['Base Color'])
    o=lathe([(0,-1.32),(.12,-1.28),(.2,-1.12),(.45,-.93),(.82,-.5),(.92,0),(.82,.5),(.45,.93),(.2,1.1),(.1,1.2),(0,1.22)],m);o.location=loc;o.rotation_euler=rot;o.scale=(s,)*3;return o
def lemonhalf(loc,rot,s=1):
    m=mat('#ffffff',.25,coat=.5,sss=.3);c=nn(m,'TexCoord');x=nn(m,'SeparateXYZ');ln(m,c.outputs['Object'],x.inputs[0])
    import numpy as np;N=1024;yy,xx=np.mgrid[0:N,0:N]/N*2-1;r=np.hypot(xx,yy);a=np.arctan2(yy,xx);k=10;f=np.abs(((a/(2*PI)*k)%1)-.5)*2*(PI/k)*r;R=np.random.default_rng(3);from scipy.ndimage import gaussian_filter as G
    fib=G(R.random((N,N)),2);fib=(fib-fib.min())/np.ptp(fib);pulp=np.stack([.93+.07*fib,.66+.2*fib,.06+.16*fib],-1);pith=np.array([.97,.93,.78]);rind=np.array([.93,.68,.03]);seg=np.clip((( PI/k*r)-f-.018)/.02,0,1)*np.clip((.8-r)/.03,0,1)*np.clip((r-.07)/.03,0,1);im=pith*(1-seg[...,None])+pulp*seg[...,None];ri=np.clip((r-.92)/.02,0,1)[...,None];im=im*(1-ri)+rind*ri
    b=bpy.data.images.new('lem',N,N);b.pixels=np.dstack([im**1.0,np.ones((N,N))]).astype('f4').ravel();t=nn(m,'TexImage');t.image=b;q=nn(m,'Mapping');q.inputs['Location'].default_value=(.5,.5,0);q.inputs['Scale'].default_value=(.5/.92,.5/.92,1);ln(m,c.outputs['Object'],q.inputs[0]);ln(m,q.outputs[0],t.inputs[0]);ln(m,t.outputs[0],P(m)['Base Color']);bump(m,t.outputs[0],.25,.04)
    o=lathe([(0,-1.0),(.2,-.95),(.55,-.72),(.85,-.3),(.92,0),(.92,0),(.9,.02),(0,.02)],m);o.location=loc;o.rotation_euler=rot;o.scale=(s,)*3;return o
def tilewall(c1='#2f9d94',c2='#1f7f7a',y=11):
    m=mat(c1,.12,coat=.6);t=nn(m,'TexBrick');t.offset=0;t.inputs['Color1'].default_value=(*hexc(c1),1);t.inputs['Color2'].default_value=(*hexc(c2),1);t.inputs['Mortar'].default_value=(*hexc('#e9ece6'),1);t.inputs['Scale'].default_value=1;t.inputs['Mortar Size'].default_value=.05;t.inputs['Brick Width'].default_value=2.4;t.inputs['Row Height'].default_value=2.4;ln(m,coord(m,rot=(-PI/2,0,0)),t.inputs['Vector']);ln(m,t.outputs[0],P(m)['Base Color']);return wall(m,y)
def counter():
    m=mat('#ffffff',.3,coat=.25);n=noise(m,.55,9,(.35,5,1),.7);ln(m,ramp(m,n,[(.28,'#7a4c28'),(.5,'#a97543'),(.74,'#cf9e68')]),P(m)['Base Color']);bump(m,noise(m,4,5,(.35,5,1)),.12,.02);return floor(m)
def ice(loc,s,rot):
    m=glass('#f2fbff',1.31,.03);bump(m,noise(m,2.2,3),.35,.1);return box(s,s,s,m,loc,rot,bev=s*.13)
def spoon(loc,rot,s=1):
    m=steel(.12);h=tube([(0,0,0),(1.2,0,.12),(2.6,0,.18),(3.4,0,.12)],.07,m);b=sph(.55,m,(-.55,0,.0),(1.25,.85,.28));return group([h,b],loc,rot,s)
def kitchen(mode):
    counter();tilewall();world('venice_sunset_1k.hdr',.3);light((-8,-6,11),2600,5,'#fff3e0');light((9,-2,8),900,4,'#dcefff');light((1,8,9),1400,5,'#ffffff',at=(0,3,1.5));light((0,3,12),2500,9,'#ffffff',at=(0,11,4))
    br=shell();wh=shell('#ece3d6')
    if mode=='a':
        tumbler((0,0,0),fill=.8);egg(br,(.04,0,1.9),(.35,.45,0),.86);bubbles((0,0,0),26,1.0,.5,2.8);lemonhalf((-2.0,2.6,.85),(PI/2-.2,0,.4),.9);egg(wh,(2.1,3.2,.72),(PI/2,0,.7),.95);camera(4.7,(0,0,1.95),7,stop=4,focus=(0,-.8,1.9))
    else:
        tumbler((-6.35,0,0));egg(br,(-6.31,0,1.9),(.35,.45,0),.86);bubbles((-6.35,0,0),26,1.0,.5,2.8);egg(br,(-9.4,.5,.72),(PI/2,0,.5),.95);egg(wh,(-10.9,1.4,.72),(PI/2,0,-.7),.95)
        lemonhalf((5.7,-.2,1.02),(PI/2-.12,0,.12),1.12);lemon((7.15,.9,1.0),(PI/2,.3,1.1),1.08);ice((9.6,-.2,.62),1.2,(0,0,.4));ice((11.0,.4,.6),1.15,(0,0,-.2));ice((10.25,.2,1.72),1.05,(.05,.04,.75));spoon((-.8,-7.6,.18),(0,0,.12),1.3)
        camera(25.4,(0,0,1.95),7,stop=2.2,focus=(0,-.4,1.95))
S={'xqc-game-tape-fan-review':chess,'kitchen-physics':kitchen}
