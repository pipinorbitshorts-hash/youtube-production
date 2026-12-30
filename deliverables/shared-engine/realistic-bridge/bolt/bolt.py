from lib import *
import orbit
from orbit import F
G=orbit.G; DUR=31.0
H=V((0,-1.45,0)); RB=.92; BZ=.06
def bp(i): a=math.pi/2-i*math.tau/12; return H+V((math.cos(a)*RB,math.sin(a)*RB,BZ))
B=bp(0); D=V((0,.55,0)); ANC=V((-1.9,.9,.1))
def setup():
    orbit.setup(); g=G
    for k in ('ant','old','new','con','pod','bb'): show(g[k],False)
    for o in g['socks']: show(o,False)
    g['caster'].location=(0,0,60)
    light('AREA',(-1.8,-6.5,3.8),230,(1,.95,.88),2.5,tgt=(0,0,.6)); st=mat('steel2','#b9c0ca',.22,1,bump=(40,.04)); dk=mat('hdk','#262d38',.45,.6); yl=mat('hyl','#f2b01e',.4,coat=.4); og=mat('hog','#ff7a1a',.35,coat=.6); hz=mat('hz','#9aa3b0',.38,.7,bump=(14,.05))
    cyl(1.25,.08,H+V((0,0,.0)),dk,bev=.02,v=96); cyl(1.12,.1,H+V((0,0,.01)),hz,bev=.03,v=96); tor(1.17,.03,H+V((0,0,.05)),yl); cyl(.42,.05,H+V((0,0,.08)),dk,bev=.02); 
    for a in range(3): box((.09,.34,.02),H+V((math.cos(a*2.094+.5)*.62,math.sin(a*2.094+.5)*.62,.065)),yl,bev=.005,rot=(0,0,a*2.094+.5))
    text('DO NOT OPEN',.12,H+V((0,-.02,.108)),yl,None,(0,0,0),F)
    def bolt(p):
        e=empty('bolt',p); cyl(.15,.03,(0,0,.012),st,e,bev=.006,v=32); cyl(.105,.1,(0,0,.07),st,e,bev=.012,v=6); cyl(.05,.3,(0,0,-.14),st,e,bev=0,v=20); return e
    g['bolts']=[bolt(bp(i)) for i in range(12)]
    # power driver: spins bolts, or spins whoever is holding it
    T=g['tool']=empty('tool'); cyl(.125,.12,(0,0,.08),st,T,bev=.01); cyl(.15,.36,(0,0,.32),og,T,bev=.04); cyl(.1,.08,(0,0,.53),dk,T,bev=.02); box((.1,.62,.1),(0,.4,.36),dk,T,bev=.04); box((.13,.2,.13),(0,.16,.36),og,T,bev=.03); g['led']=mat('led','#30ff70',emit='#30ff70',es=3); box((.06,.02,.03),(0,-.15,.42),g['led'],T,bev=.005)
    # docking clamp
    C=g['dock']=empty('dock',D); cyl(.44,.07,(0,0,.03),dk,C,bev=.02); tor(.36,.03,(0,0,.075),yl,C); g['jaw']=[]
    for s in (-1,1):
        j=empty('jaw',(s*.42,0,.08),C); box((.09,.34,.3),(0,0,.14),st,j,bev=.03); box((.14,.3,.07),(-s*.06,0,.28),yl,j,bev=.02); g['jaw'].append((j,s))
    g['clampm']=mat('clampm','#30ff70',emit='#30ff70',es=0); cyl(.05,.03,(0,-.42,.08),g['clampm'],C)
    g['teth']=tube([(0,0,0)]*6,.018,yl); cyl(.09,.12,ANC,dk); tor(.07,.02,ANC+V((0,0,.1)),yl)
    g['stars']=[]; sm=mat('dz','#ffe14d',emit='#ffc61a',es=2.2)
    for i in range(4): g['stars'].append(sph(.045,(0,0,-9),sm,seg=10))
def yawto(a): return math.atan2(-math.cos(a),math.sin(a))
A0=math.pi/2
def integ(ks,t):
    """angle from piecewise-linear angular speed keys"""
    x=0
    for (a,u),(b,v) in zip(ks,ks[1:]):
        if t<=a: break
        e=min(t,b); w=u+(v-u)*(e-a)/(b-a); x+=(u+w)/2*(e-a)
    return x
W1=[(.35,0),(.8,8),(3.0,8.5),(4.2,1.5),(4.5,0)]; W2=[(5.9,0),(6.3,13),(7.0,16)]; W3=[(9.9,0),(10.6,-14),(12.2,-22),(12.55,-20)]
def pose(t):
    g=G; a=A0; z=0; r=1.0; led='#30ff70'; bz=0; brot=0; clamp_=0; eye=1; mouth='flat'; hp=.25; hy=0; tilt=0; lean=0; hold=True; bot=None; yaw=None; dizzy=0; flame=1; blink=1; hands=None; tool=B.copy(); cs=V((0,0,0)); sp=[];pf=[]; bfree=None
    if t<4.7:
        w=integ(W1,t); a=A0+w; spd=ss(t,.35,.8)*(1-ss(t,3.0,4.3)); z=.10*spd; r=1.0+.12*spd; lean=-.22*spd; eye=1.45 if .35<t<3.6 else .7; mouth='o' if .4<t<4 else 'flat'; dizzy=ss(t,3.2,3.7); led='#ff3018' if .35<t<3.4 else '#30ff70'
        look(lerp(V((.15,-5.3,2.45)),V((-.2,-5.6,2.6)),ss(t,0,4.7)),(0,-.35,.62),46); cs=shake(t,.35,.04); sp=[(.4,B+V((0,0,.15)))]
        if t>3.9: tilt=.1*math.sin(t*6)*(1-ss(t,4.4,4.7))
    elif t<8.9:
        w=integ(W2,min(t,7.0)); a=A0+w; spd=ss(t,5.9,6.3); hp=.35; eye=.55 if t<5.9 else 1.45; mouth='flat' if t<5.9 else 'o'; z=.1*spd; r=1+.14*spd; lean=-.25*spd; led='#ff3018' if t>5.9 else '#30ff70'
        if t<5.9: tilt=.05*math.sin(t*30)*pulse(t,5.2,5.4,5.7,5.9)
        if t>7.0:
            hold=False; u=t-7.0; p0=B+V((math.cos(a),math.sin(a),0))*1.14; far=V((1.1,-.1,1.05)); out=1-math.exp(-5*u) if u<.75 else (1-math.exp(-3.75))*(1-ss(t,7.75,8.6)); base=lerp(p0,V((1.0,-.2,.25)),ss(t,7.75,8.5)); bot=lerp(base,far,out); yaw=yawto(a)+16*(1-math.exp(-2.2*u))/2.2*1.0; yaw=lerp(yaw,.35+math.tau*round((yaw-.35)/math.tau),ss(t,7.6,8.4)); tilt=.7*pulse(t,7.0,7.3,7.8,8.4); hands=[bot+V((-.45,-.15,1.15)),bot+V((.45,-.15,1.15))]; dizzy=ss(t,7.9,8.2)
            led='#30ff70'; hp=0; cs=shake(t,7.75,.05); 
        look(V((.25,-5.4,2.35)),lerp(V((0,-.35,.62)),V((.35,-.2,.85)),pulse(t,7.0,7.3,8.5,8.9)),46); sp=[(5.95,B+V((0,0,.15))),(7.0,B+V((0,0,.3)))]
    elif t<13.6:
        w=integ(W3,min(t,12.55)); a=A0+w; fly=ss(t,9.9,10.6); hp=.2; flame=1 if t<9.4 else 1+3.2*ss(t,9.4,9.8)*(1-ss(t,12.6,12.75)); z=.12*ss(t,9.4,9.8)+.35*ss(t,10.6,12.2); r=1+.2*fly; lean=-.35*fly; eye=.5 if t<9.9 else 1.5; mouth='smile' if t<9.9 else 'o'; led='#ff3018' if t>9.9 else '#30ff70'
        if t>12.55:
            hold=False; u=ss(t,12.55,12.95); p0=B+V((math.cos(a),math.sin(a),0))*1.2+V((0,0,.47)); bot=lerp(p0,D,u)+V((0,0,.45*math.sin(u*math.pi))); y0=yawto(a); yaw=lerp(y0,math.tau*round(y0/math.tau),u); hands=[bot+V((-.5,-.1,.9+.3*(1-u))),bot+V((.5,-.1,.9+.3*(1-u)))]; clamp_=back(t,12.95,13.12); lean=0; dizzy=ss(t,13.0,13.2); eye=.5 if t>12.95 else 1.5; bot.z-=.08*pulse(t,12.95,13.0,13.05,13.25)
        look(V((-.2,-5.5,2.5)),(0,-.25,.72),46); cs=shake(t,12.95,.07)+ (V((math.sin(t*61),0,math.sin(t*77)))*.012 if 10.4<t<12.6 else V((0,0,0))); pf=[(9.45,B+V((0,1.0,.1))),(10.7,B+V((0,.8,.1))),(12.97,D+V((0,-.2,.1)))]; sp=[(9.95,B+V((0,0,.15))),(11.2,B+V((0,0,.2))),(12.95,D+V((0,-.1,.15)))]
    elif t<17.0:
        hold=False; bot=D.copy(); clamp_=1; yaw=0; dizzy=1-ss(t,13.9,14.2); hp=lerp(0,.62,ss(t,14.3,14.6)); hy=lerp(0,.28*math.sin((t-14.6)*3.2),ss(t,14.6,14.8)); eye=.5 if t<14.2 else 1.35; mouth='flat' if t<15.6 else 'smile'
        wig=pulse(t,15.0,15.1,15.7,15.9); bot.x+=.03*math.sin(t*32)*wig; tilt=.12*math.sin(t*16)*wig; hands=[bot+V((-.42,-.3,.5)),bot+V((.42,-.3,.5))]
        if t>16.1: k=ss(t,16.1,16.6); hp=lerp(hp,.25,k); hy*=1-k; hands=[lerp(hands[0],B+V((-.05,.62,.36)),k),lerp(hands[1],B+V((.05,.74,.36)),k)]
        k=ss(t,13.6,14.5); look(lerp(V((-.2,-5.5,2.5)),V((.9,-3.9,1.75)),k),lerp(V((0,-.25,.72)),V((0,.25,.55)),k),46)
    elif t<22.6:
        clamp_=1; k=ss(t,17.5,17.9)*(1-ss(t,21.6,21.9)); led='#ffd21a' if t>17.4 else '#30ff70'; brot=integ([(17.5,0),(18.0,3),(19.5,9),(21.7,13),(22.0,0)],t); bz=.012*brot; bot=D.copy(); yaw=0; bot.x=.012*math.sin(t*50)*k; eye=.6 if t<18 else 1.2; mouth='flat' if t<18.3 else 'smile'; lean=.05*k
        hold=False; hands=[B+V((-.06+bot.x,.58,.36+bz)),B+V((.06+bot.x,.72,.36+bz))]; hp=.35
        kk=ss(t,17.0,17.6); look(lerp(V((.9,-3.9,1.75)),V((1.25,-3.6,1.35)),kk)+V((-.10*(t-17),0,.02*(t-17))),lerp(V((0,.25,.55)),V((0,-.25,.42)),kk),46); sp=[(17.55,B+V((0,0,.05)))]
    elif t<26.4:
        clamp_=1; brot=60; bz=.3; bot=D.copy(); yaw=0; hold=False; u=t-22.6; joy=ss(t,23.0,23.35)
        bfree=B+V((-.35*ss(t,22.6,24),-.1,.35+.95*(1-math.exp(-1.6*u)))); hands=[bot+V((-.45,-.35,.6+1.0*joy)),bot+V((.45,-.35,.6+1.0*joy))]; eye=1.3; mouth='smile'; hp=-.12*joy; tilt=.13*math.sin((t-23)*9)*joy; hy=.15*math.sin(t*4)
        tool=lerp(B+V((0,0,.3)),V((1.05,-.55,.75)),ss(t,22.6,23.6)); look(V((.35,-5.2,1.95)),(0,-.1,.85),46)
    else:
        u=t; bfree=V((-.35-.25*(u-26.4),-1.5+.5,1.45+.12*(u-26.4))); go=ss(u,28.2,29.3); n=bp(1); clamp_=1-ss(u,27.9,28.1); na=math.atan2(n.y-H.y,n.x-H.x); P1=n+V((math.cos(A0),math.sin(A0),0))*1.0; P1.z=0
        bot=lerp(D,P1,go)+V((0,0,.25*math.sin(go*math.pi))); yaw=0; hold=False; hp=lerp(.1,.45,ss(u,26.9,27.2))*1; hy=0 if u<27 else .35*math.sin((u-27)*2.6)*(1-ss(u,28,28.3)); eye=1.3 if u<27.0 else .45 if u<27.9 else 1; mouth='smile' if u<26.9 or u>28.6 else 'flat'
        tool=lerp(V((1.05,-.55,.75)),n,ss(u,28.4,29.5)); hands=[lerp(bot+V((-.42,-.3,.55)),n+V((-.05,.6,.36)),ss(u,29.0,29.5)),lerp(bot+V((.42,-.3,.55)),n+V((.05,.74,.36)),ss(u,29.0,29.5))]
        if u>30.3: # and round we go again
            q=integ([(30.3,0),(31,11)],u); a=A0+q; bot=n+V((math.cos(a),math.sin(a),0))*1.05; bot.z=.05; yaw=yawto(a); hands=[n+V((math.cos(a),math.sin(a),0))*.6+V((0,0,.36)),n+V((math.cos(a),math.sin(a),0))*.74+V((0,0,.36))]; eye=1.45; mouth='o'; led='#ff3018'
        look(lerp(V((.35,-5.2,1.95)),V((.1,-5.0,3.6)),ss(u,26.4,27.3)),lerp(V((0,-.1,.85)),V((0,-.75,.45)),ss(u,26.4,27.3)),46)
        g['tool'].rotation_euler=(0,0,(a-A0) if u>30.3 else 0)
    if hold:
        d=V((math.cos(a),math.sin(a),0)); bot=B+d*r; bot.z=z; yaw=yawto(a); hands=[B+d*.58+V((0,0,.36)),B+d*.74+V((0,0,.36))]
    if t<26.4: g['tool'].rotation_euler=(0,0,a-A0 if t<13.6 else 0)
    if 22.6<=t<26.4: g['tool'].rotation_euler=(.6*ss(t,22.6,24),.5*ss(t,22.6,24),(t-22.6)*.6)
    elif t>=26.4 and t<=30.3: k=1-ss(t,28.4,29.5); g['tool'].rotation_euler=(.6*k,.5*k,2.28*k)
    tool=V(tool); 
    if t<22.6: tool.z+=bz
    g['tool'].location=tool
    b0=g['bolts'][0]; b0.location=bfree if bfree is not None else B+V((0,0,bz)); b0.rotation_euler=(0,0,brot) if bfree is None else (.5*(t-22.6),.35*(t-22.6),brot)
    setemit(g['led'],led,4 if led!='#ff3018' or math.sin(t*50)>0 else .4); setemit(g['clampm'],'#30ff70' if clamp_>.5 else '#ff3018',3)
    for j,s in g['jaw']: j.location=(s*lerp(.42,.27,clamp_),0,.08); j.rotation_euler=(0,s*lerp(.55,0,clamp_),0)
    c=bpy.context.scene.camera; c.location+=cs; c.data.dof.use_dof=True; c.data.dof.focus_distance=(c.location-V((0,-.2,.6))).length; c.data.dof.aperture_fstop=.9
    import patch; patch.pose(g,t,bot,yaw,hands,hp=hp,hy=hy,tilt=tilt,lean=lean,eye=eye,mouth=mouth,blink=blink)
    g['flame'].scale=(1+.35*(flame-1),1+.35*(flame-1),flame*(.85+.2*math.sin(t*50)))
    for o in g['soot']: o.hide_render=t<10.8 or t>17.5
    # tether from the belt to the deck anchor
    p=g['bot'].location+V((-.1,.1,.35)); d=(p-ANC).length; sag=max(0,1.0-.4*d)
    settube(g['teth'],[ANC+V((0,0,.1)),lerp(ANC,p,.2)+V((0,.1,.1+sag*.3)),lerp(ANC,p,.4)+V((0,.15,.25*sag+.05)),lerp(ANC,p,.6)+V((0,.15,.25*sag)),lerp(ANC,p,.8)+V((0,.1,.1*sag)),p])
    hd=g['bot'].location+V((0,0,1.65))
    for i,o in enumerate(g['stars']):
        q=t*5+i*math.pi/2; o.location=hd+V((math.cos(q)*.42,math.sin(q)*.3,.05*math.sin(q*2))) if dizzy>.05 else V((0,0,-9)); o.scale=(dizzy,)*3
    orbit.sparks(t,sp); orbit.puffs(t,pf)
if __name__=='__main__': run(DUR,setup,pose)
