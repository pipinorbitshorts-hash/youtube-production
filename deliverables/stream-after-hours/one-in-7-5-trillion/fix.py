import json,math,numpy as np
d=json.load(open('data/pics.json')); q=.69
for seed in range(200000):
    rr=np.random.default_rng(seed); sc=np.cumsum(np.where(rr.random(140)<q,np.log(q/.5),np.log((1-q)/.5))); a=sc>math.log(1000)
    if a.any() and 78<=np.argmax(a)<=83 and sc.min()>-1.2 and abs(sc[9])<1.3: break
d['score']=list(map(float,sc)); X=int(np.argmax(a)); print(seed,X); json.dump(d,open('data/pics.json','w'))
s=open('shots.py').read()
def r(a,b):
    global s; assert s.count(a)>=1,a; s=s.replace(a,b)
r("m=u*127;","m=min(1164,u*95);"); r("plate(c,560,230,800,300,CR,k,24,CO); txt(c,'ABOUT 19 MINUTES',960,340,82","plate(c,480,230,960,300,CR,k,24,CO); txt(c,'ABOUT 19 MINUTES',960,350,86"); r("in the world, that week","in the world at the time")
r("plate(c,470,110,980,170,INK,.95,22,'2FC6B8'); pearl(c,570,195,46); txt(c,'20 in 423  =  4.7%',1010,225,92","plate(c,430,60,1060,150,INK,.95,22,'2FC6B8'); pearl(c,520,135,46); txt(c,'20 in 423  =  4.7%',1025,163,78")
r("txt(c,comma(n),1465,238,78","txt(c,comma(n),1465,234,64"); r("g=ease((u-.4)/6.5); f=logbars","g=ease((u-.4)/6.5); g=g if on(t,'mach2') and u>9.5 else min(.955,g); f=logbars")
r("98,'big',900)","98,'big',760)"); r("58,'cb',900)","58,'cb',780)")
r("+20*pr(t,'sc3',3,3.4) if on","+%d*pr(t,'sc3',.5,2.4) if on"%(X+3-80)); r("L=math.log(3000)","L=math.log(6000)")
r("'was modified\"'","'was modified...\"'")
r("slam(c,'THE GAME WAS CHANGED',960,470,130,pr(t,'may2',.35,1.4),CO)","[plate(c,250,390,1420,170,INK,min(1,pr(t,'may2',.35,1.4)),24,CO),slam(c,'THE GAME WAS CHANGED',960,475,98,pr(t,'may2',.35,1.4),CR)]")
r("txt(c,b,1510,y+165,120","txt(c,b,1550,y+165,100"); r("'best fit',1510","'best fit',1550"); r("arrowhead(c,1250,","arrowhead(c,1275,")
r("stroke('E9E2D0',9))\n        elif q==2","stroke('A89672',9))\n        elif q==2")
open('shots.py','w').write(s)
s=open('audio.py').read(); i=s.index("if __name__=='__main__':"); j=s.index("    # small room for sfx")
s=s[:i]+'''
def cn(): t=T(.5); return at_((np.sin(2*np.pi*3100*t)+.7*np.sin(2*np.pi*4650*t)+.4*np.sin(2*np.pi*6900*t))*np.exp(-t*11),.001)*.3
def coinspin(d=.8): 
    t=T(d); return np.sin(2*np.pi*2600*t)*(.5+.5*np.sin(2*np.pi*24*t))*np.exp(-t*3)*.18
def dicer():
    b=np.zeros(int(.8*SR))
    for z in(0,.11,.2,.27,.32): x=wood(); k=int(z*SR); b[k:k+len(x)]+=x[:len(b)-k]*(1-z*1.6)
    return b
if __name__=='__main__':
    vo=np.zeros((N,2)); mu=np.zeros((N,2)); fx=np.zeros((N,2)); PAN=dict(vee=-.07,gus=.09); E=EV
    for i in IT:
        a,sr=sf.read(i['f']); a=resample_poly(a,2,1); a=hp(a,75); a=a+.12*hp(a,3500); add(vo,a,i['t0'],1.0,PAN[i['who']])
    def bed(b,t0,t1,g,fi=.4,fo=.8):
        n=int((t1-t0)*SR); x=b[:n].copy(); a=int(fi*SR); o=int(fo*SR); x[:a]*=np.linspace(0,1,a)[:,None]; x[-o:]*=np.linspace(1,0,o)[:,None]; i=int(t0*SR); m=min(n,len(x),N-i); mu[i:i+m]+=x[:m]*g
    def seg(a,b,key,bpm,v,g=.5,**k): a=E.get(a,a); b=E.get(b,b); bed(chip(b-a+.2,key,bpm,v,**k),a,b,g)
    def loop(a,b,k,bpm,g=.5): bed(looper(E.get(b,b)-E.get(a,a)+.2,k,bpm),E.get(a,a),E.get(b,b),g)
    def lo(a,b,key,bpm,v,g=.55): bed(lofi(E.get(b,b)-E.get(a,a)+.2,key,bpm,v),E.get(a,a),E.get(b,b),g)
    lo('coin1','title',57,84,0); bed(sting(),E['title'],E['title']+4.8,.9,.01,.7); seg('race1','items1',64,126,0); lo('items1','rows1',59,88,1); seg('rows1','rowswait',62,100,2); bed(ticker(5,45),E['rowswait'],E['rows3'],.8,.05,.2); seg('rows3','count1',60,96,2)
    lo('count1','tr1',55,80,2); seg('tr1','tw1',57,94,1); seg('tw1','hist1',62,112,0); seg('hist1','pick',60,104,2); loop('pick','pickwait',50,112); bed(ticker(5,45),E['pickwait'],E['mach1'],.8,.05,.2); loop('mach1','mach4',52,126); loop('mach4','mach5',55,126); lo('mach5','dart1',57,82,0)
    seg('dart1','cf1',65,112,0); seg('cf1','st1',62,108,2); seg('st1','ss1',60,112,0); loop('ss1','ss3',53,118); seg('ss3','wd1',60,96,2); seg('wd1','wh1',64,116,1); bed(ticker(E['wh2']-E['wh1'],43),E['wh1'],E['wh2'],.7,.1,.2); seg('wh2','left1',62,100,2); bed(drone(E['ns1']-E['left1'],33),E['left1'],E['ns1'],.45)
    lo('ns1','sc1',56,80,1); loop('sc1','rep1',50,116,.45); lo('rep1','rp1',55,76,2); seg('rp1','st9',60,98,1); lo('st9','dc1',58,84,0); seg('dc1','dcwait',62,108,0); bed(ticker(5,45),E['dcwait'],E['dc3'],.8,.05,.2); lo('dc3','may1',57,80,1); bed(drone(E['mod1']-E['may1'],31),E['may1'],E['mod1'],.55); lo('mod1','kn1',55,76,2)
    bed(drone(E['lg1']-E['kn1'],33),E['kn1'],E['lg1'],.4); lo('lg1','back',57,78,1); seg('back','ed1',60,92,0,.4); lo('ed1','pp1',58,82,2,.45); seg('pp1','an1',62,100,2); seg('an1','end',65,108,0); seg('end',TOT,65,120,0,.6)
    def x(n,s,g=1,o=0,p=0): add(fx,s,(E[n] if isinstance(n,str) else n)+o,g,p)
    [x('coin1',cn(),.5,k/1.7+.02) for k in range(1,18)]; [x('coin1',coinspin(.5),.6,k/1.7+.05) for k in range(17)]; x('coin2',roll(1.6),.35,.3); x('coin2',win(),.35,2.0); x('title',thud(),.9,.3); x('title',thud(),.7,1.3)
    for st,s in SH:
        if s[0] not in('solo','duo','coin','title'): add(fx,whoosh(.35),st-.05,.35)
        if s[0]=='coupon': o=8.5 if s[1]==1 else 0; add(fx,clunk(),st+o+.2,.9); add(fx,ding(84),st+o+.35,.35)
        if s[0]=='trade':
            e_=min([q[0] for q in SH if q[0]>st+.01]); k=0
            while st+k/.85<e_: add(fx,blip(72,.05),st+k/.85,.4); add(fx,wood(),st+(k+.45)/.85,.4); ((k==5) if st<200 else (k%6==4)) and add(fx,good(),st+(k+.5)/.85,.4); k+=1
    [x('race1',lp(noise(.06),900)*np.exp(-T(.06)*50),.5,k*.25) for k in range(59)]; x('race2',win(),.45,1.0); x('items1',good(),.4,1.2); x('items1',good(),.4,1.9); x('trade2',ding(76),.4); [x('rod1',cn(),.5,k/1.1) for k in range(1,7)]
    [x('rows1',cn(),.18,3.0+i*.09) for i in range(20)]; [x('rows1',cn(),.14,3.3+i*.09) for i in range(20)]; x('rows3',win(),.45); x('rows4',ding(79),.3,3.5); [x('count2',blip(76+i%5,.03),.25,i*.16) for i in range(24)]; x('bar1',whoosh(.7),.5,1.6); x('bar2',thud(),.9,.4); x('bar3',whoosh(.7),.4,1.6); x('bar4',thud(),.9,.4); x('tr3',thud(),.8,.8); x('tr3',bad(),.3,.9)
    [x('tw2',blip(70+i%7,.03),.2,.2+i*.1) for i in range(25)]; x('tw2',bad(),.4,2.8); [x('tw3',blip(76+i%7,.03),.2,.2+i*.1) for i in range(25)]; x('tw3',win(),.4,2.8); x('hist1',roll(5.5),.2,.4); x('hist2',roll(5.4),.3,.2); x('hist4',thud(),1,.05); [x('pick',clunk(),.5,1.8+i*.6) for i in range(4)]
    x('mach1',roll(6.4),.4,.4); x('mach2',thud(),.8,3.6); x('mach2',ding(91),.5,3.7); x('mach4',roll(4),.3,.3); x('mach4',ding(79),.4,6.2); x('mach4',thud(),.7,7.4); x('mach5',thud(),.7,.1)
    [x('dart1',wood(),.6,2.36+i*.13) for i in range(15)]; x('dart2',whoosh(.6),.6,.4); x('dart2',good(),.4,1.1); [x('cp1',blip(70+i%12,.02),.13,2.2+i/12) for i in range(66)]; [x('cf1',cn(),.4,1.6+i*.2) for i in range(10)]; x('cf2',roll(2.3),.3); x('cf2',win(),.45,2.6)
    x('st1',good(),.35,2.9); x('st2',clunk(),.5,.2); x('ss1',roll(6),.15,.8); x('ss2',bad(),.4,4.7); [x('wd1',clunk(),.35,.8+i*.16) for i in range(10)]; x('wh2',win(),.45,.7); x('left2',whoosh(.6),.6); x('left2',thud(),1,2.25); x('yr1',roll(5),.35,1); x('yr1',thud(),.7,6)
    x('ns1',bad(),.55,2.6); x('ns2',good(),.45,1.5); x('lt1',roll(3),.2); x('lt1',win(),.35,3.2); x('two2',clunk(),.8,2.6); [x('sc2',cn(),.25,i*.22) for i in range(10)]; x('sc3',roll(2.2),.3,.2); x('sc3',good(),.5,2.6); x('rep1',clunk(),1.1,5.65); [x('fo1',blip(70+i,.04),.3,2+i*.2) for i in range(10)]; x('rp1',clunk(),.5,.9); x('rp1',clunk(),.5,3.4); [x('rp2',thud(),.5,o) for o in(.2,3.4,5.2)]
    x('tm1',roll(3.6),.25); x('tm1',ding(88),.5,4.2); x('el1',roll(1.1),.3); [x('dc1',dicer(),.4,4.5+i*.45) for i in range(11)]; x('dc3',clunk(),.8,.7); x('el2',clunk(),.6,3.3); x('may1',thud(),.9,.1); x('may2',thud(),1.1,1.45); x('mod1',clunk(),.5,2.0); x('mod2',whoosh(1.0),.5,1.8); x('mod2',clunk(),.5,3.0); x('bw1',ding(76),.35,2); x('bw1',ding(79),.35,5)
    x('kn1',good(),.35,.8); x('kn1',bad(),.3,2.5); x('lg1',bad(),.4,5); [x('lg2',blip(74+i%8,.03),.2,i/9) for i in range(40)]; x('so2',good(),.4,6.0); x('ed1',cn(),.7,.2); x('ed2',thud(),.7,1.6); [x('pp1',clunk(),.6,o) for o in(.2,2.9,5.6)]; [x('ck1',clunk(),.6,o) for o in(3.4,4.6)]; x('an1',roll(2.6),.35,2.4); x('an1',win(),.45,5.4); x('end',coinspin(1.2),.8); x('end',cn(),.8,1.6); x('end',bad(),.3,1.8)
'''+s[j:]
open('audio.py','w').write(s)
