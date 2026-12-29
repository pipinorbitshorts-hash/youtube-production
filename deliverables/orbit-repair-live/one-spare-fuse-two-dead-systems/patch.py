"""Patch, the repair robot of Orbit Repair Live. Front = -Y at yaw 0."""
from lib import *
def build(g,soot=False):
    yl=mat('pyl','#f2b01e',.45,coat=.4)
    og=mat('og','#ff7a1a',.38,coat=.6); cr=mat('cr','#fff1da',.42,coat=.4); bk=mat('bk','#10141b',.15,coat=1); gy=mat('gy','#6c7687',.45,.5)
    g['eyem']=mat('eye','#7ff3ff',emit='#22d8ff',es=1.6)
    r=g['bot']=empty('bot'); b=g['body']=empty('body',(0,0,.62),r)
    box((.6,.46,.52),(0,0,0),og,b,bev=.15,seg=6); box((.4,.06,.26),(0,-.22,.0),cr,b,bev=.03); cyl(.05,.04,(.1,-.26,.03),yl,b,rot=(1.57,0,0)); box((.14,.03,.035),(-.08,-.255,.05),gy,b,bev=.01); box((.14,.03,.035),(-.08,-.255,-.02),gy,b,bev=.01)
    box((.42,.16,.42),(0,.27,.03),cr,b,bev=.06)
    cyl(.17,.2,(0,0,-.32),gy,b,r2=.10,bev=.01); g['jet']=mat('jet','#9fe8ff',emit='#38b0ff',es=3); g['flame']=lathe([(.0,-.34),(.05,-.2),(.085,-.06),(.07,0),(0,.0)],(0,0,-.42),g['jet'],b)
    h=g['head']=empty('head',(0,0,.5),b); cyl(.09,.14,(0,0,-.2),gy,h); box((.74,.5,.5),(0,0,.1),cr,h,bev=.17,seg=7); box((.6,.08,.36),(0,-.235,.1),bk,h,bev=.1,seg=5)
    for sx in (-1,1): cyl(.1,.09,(sx*.39,0,.1),og,h,rot=(0,1.57,0),bev=.02)
    cyl(.014,.24,(.2,.05,.44),gy,h,bev=0); g['tip']=mat('tip','#ffcf3a',emit='#ffa000',es=.8); sph(.045,(.2,.05,.57),g['tip'],h)
    g['eyes']=[box((.105,.03,.17),(sx*.13,-.275,.1),g['eyem'],h,bev=.05,seg=5) for sx in (-1,1)]
    g['mouth']=box((.12,.03,.025),(0,-.275,-.02),g['eyem'],h,bev=.012)
    g['smile']=tube([(-.13,-.285,.0),(-.07,-.285,-.065),(.07,-.285,-.065),(.13,-.285,.0)],.016,g['eyem'],h)
    g['soot']=[] if not soot else [sph(.09,(x,y,z),mat('soot','#0c0a09',1),h,scale=(1,.35,.7)) for x,y,z in ((-.27,-.22,.27),(.25,-.23,-.03),(.05,-.2,.33))]
    g['arm']=[tube([(0,0,0)]*4,.05,gy) for _ in range(2)]
    g['hand']=[]
    for i in range(2):
        e=empty('hand'); sph(.085,(0,0,0),og,e); 
        for a in (-1,0,1): box((.035,.12,.04),(a*.045,-.09,0),cr,e,bev=.015,rot=(0,0,-a*.35))
        g['hand'].append(e)
def pose(g,t,bot,yaw,hands,hp=0,hy=0,tilt=0,lean=0,eye=1,mouth='flat',blink=1):
    bot=V(bot); bot.z+=.05+.03*math.sin(t*3.3); g['bot'].location=bot; g['bot'].rotation_euler=(0,0,yaw); g['body'].rotation_euler=(lean,tilt,0); g['head'].rotation_euler=(hp,tilt*.6,hy)
    bl=blink*(.08 if (t%2.9)<.1 and t>1 else 1)
    for e in g['eyes']: e.scale=(min(1.15,.7+.3*eye),1,.8*eye*bl)
    g['smile'].hide_render=mouth!='smile'; g['mouth'].hide_render=mouth=='smile'
    g['mouth'].scale={'flat':(1,1,1),'smile':(1.5,1,1.3),'o':(.55,1,3)}[mouth]
    g['flame'].scale=(1,1,.85+.25*math.sin(t*50))
    M=Matrix.Translation(bot)@Matrix.Rotation(yaw,4,'Z')@Matrix.Translation((0,0,.62))@Euler((lean,tilt,0)).to_matrix().to_4x4()
    shs=[M@V((-.3,0,.12)),M@V((.3,0,.12))]; hands=[V(h) for h in hands]
    if (hands[0]-shs[0]).length+(hands[1]-shs[1]).length>(hands[1]-shs[0]).length+(hands[0]-shs[1]).length: hands=hands[::-1]
    for i in range(2):
        sh=shs[i]; hd=hands[i]; limb(g['arm'][i],sh,hd,1.0,(0,-.2,-1)); g['hand'][i].location=hd; g['hand'][i].rotation_euler=(hd-sh).to_track_quat('-Y','Z').to_euler()
