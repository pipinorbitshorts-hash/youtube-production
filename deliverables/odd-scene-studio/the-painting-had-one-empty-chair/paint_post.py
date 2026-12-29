from post import *
C=[(0.3,2.9,"Did that chair\njust move?",('chair',)),(3.4,6.6,"No. It's a painting.",('painting.','painting')),(7.2,8.4,"Just check your phone",('phone',)),(9.3,10.9,"Now they're ALL\nlooking at him",('all',)),(11.2,13.2,"Dinner for seven",('seven',)),(14.7,17.0,"Count the guests",('count',)),(17.0,18.2,"Six.",('six',)),
(19.2,21.9,"One seat left",('one',)),(22.4,24.0,"Is anyone watching?"),(24.2,24.95,"Okay.",('okay',)),(25.4,27.6,"He was only\na little hungry",('hungry',)),(28.2,30.8,"Dinner for seven",('seven',)),(31.1,32.8,"The night guard\nforgot dinner too",('too',)),(33.25,33.9,"EIGHT",('eight',)),(34.3,36,"There's always room",('always',))]
def scrape(d): t=T(d); return filt(np.sign(np.sin(2*np.pi*(70+14*np.sin(9*t))*t))*.3+nz(d)*.7,250,1400)*np.sin(np.pi*t/d)**.6
def growl(d=1.1): t=T(d); f=62+22*np.sin(2*np.pi*1.7*t); return filt(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*(.5+.5*np.sin(2*np.pi*13*t))+.2*nz(d),60,600)*np.sin(np.pi*t/d)
def vox(f,d): t=T(d); return filt(sum(np.sin(2*np.pi*f*k*t+.5*np.sin(2*np.pi*5*t))/k for k in range(1,8)),300,2200)*np.sin(np.pi*t/d)**.7
def audio(m):
    a=m.add; r=m.r
    def harp(t,ns,g=.2,s=.07):
        for i,n in enumerate(ns): a(t+i*s,pluck(n,.9),g,(i%3-1)*.4)
    a(0,pad([45,52,57],18.4,1.5,420),.28)
    for i in range(23):
        t=i*.8
        if 7.2<t<9.2: continue
        a(t,pluck([57,64,60,65,64,59][i%6]+12,.7),.10,(-.4,.4)[i%2]); 
        if i%2==0: a(t,bass([33,33,29,28][i//2%4]+12,.5),.18)
    a(.35,scrape(.8),.9,-.2); a(1.2,thud(),.25); a(1.6,sweep(300,480,.3,3),.12)
    a(4.4,filt(nz(1.6),100,500)*np.sin(np.pi*T(1.6)/1.6),.08); a(7.35,blip(1200,.05),.2); a(8.0,blip(1500,.05),.2); a(8.5,scrape(.7),.8,-.2); a(9.25,pad([56,57,62],1.7,.04,1800),.6); a(9.3,filt(nz(.25),1200,5000)*env(.25,.05,3),.25)
    a(11.1,whoosh(.4,300,1500),.3); a(13.3,whoosh(1,200,900),.3)
    for i in range(6): a(14.7+.42*i,bell(72+[0,2,4,5,7,9][i],.8),.35,(i-2.5)/4); a(14.7+.42*i,click(),.3)
    a(17.3,pluck(57,.8),.3)
    # warm waltz
    b=.30; ch=[(48,64,67),(45,60,64),(53,65,69),(43,59,65)]; mel=[76,79,84,83,79,76,81,77,72,74,79,77]
    for i in range(int(17.4/b)):
        t=18.3+i*b; c=ch[i//6%4]
        if 32.8<t<33.9: continue
        q=.6 if t<25 or t>31 else 1.0
        a(t,bass(c[0]-12,.4) if i%3==0 else pluck(c[1+i%2],.3),(.28 if i%3==0 else .16)*q)
        if i%2==0: a(t,pluck(mel[i//2%12],.7),.16*q,.3)
    a(18.2,pad([60,64,67],7,1,900),.25); harp(18.4,[60,64,67,72,76],.18); a(18.9,whoosh(1.3,200,800),.35); a(20.2,bell(91,.4),.35); a(20.6,growl(),1.0); a(23.0,growl(.7),.5)
    a(22.5,boing(.2),.1); a(23.4,boing(.2),.1); harp(24.2,[72,76,79,84],.16); a(24.85,whoosh(.5,400,2500),.5)
    for i in range(24):
        t=25.3+i*.24+r.uniform(0,.08)
        if t<31: a(t,vox(float(r.choice([170,210,260,320,390])),.13),.13 if i%5 else .2,float(r.uniform(-.7,.7)))
    for t in (26.0,27.7,29.3,30.4): a(t,bell(98,.5),.16,.3)
    a(31.95,filt(nz(.12),900,4000)*env(.12),.35); a(32.25,filt(nz(.1),900,4000)*env(.1),.2); a(33.2,click(),.8); a(33.2,bell(84,1.0),.45); a(33.95,scrape(.75),.9,.2); a(34.7,thud(),.25); harp(34.9,[72,76,79,84,88],.2,.09); a(35.3,pluck(48,.7),.35)
if __name__=='__main__': make('odd-scene-painting-empty-chair','f_paint',36,C,audio,'out/paint',y=110,thumb=(9.9,"WHY ARE THEY\nLOOKING AT ME?",('looking',)))
