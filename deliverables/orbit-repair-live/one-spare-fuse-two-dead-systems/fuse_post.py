from post import *
from paint_post import vox
C=[(0.4,1.6,"BANG.",('bang',)),(1.7,3.0,"Two dead systems.\nOne spare fuse.",('one',)),(3.2,6.4,"The heater keeps\nPatch from freezing",('heater',)),(6.7,9.7,"The radio calls for help",('radio',)),(10.0,12.0,"Which gets the fuse:\nHEAT or RADIO?",('heat','radio?','radio')),(12.0,13.0,"3",('3',)),(13.0,14.0,"2",('2',)),(14.0,15.0,"1",('1',)),
(15.2,16.4,"Radio.",('radio',)),(16.6,18.8,"Warm but silent\nis still stuck",('silent',)),(19.0,21.8,"“Go ahead, Patch!”",('ahead,','go')),(22.2,24.4,"No heat.\nNo more fuses.",('no',)),(24.6,27.0,"“What does your coffee\nmachine run on?”",('coffee',)),(27.5,29.1,"…oh.",('oh',)),(29.8,31.4,"Heat's back!",("heat's",)),(31.8,33.5,"But at what cost?",('cost?','cost')),(33.6,35.9,"“Sorry about the coffee.”",('coffee.”','coffee','sorry'))]
def radio(t0,a,n,g=.35,seed=1):
    r=np.random.default_rng(seed); a(t0-.12,filt(nz(.12),1500,5000)*env(.12),.25)
    for i in range(n): a(t0+i*.13,filt(vox(float(r.choice([180,205,240,270])),.12),500,2600)+.05*filt(nz(.12),1000,4000),g)
    a(t0+n*.13,filt(nz(.1),1500,5000)*env(.1),.3)
def audio(m):
    a=m.add; bt=60/96; pr=[(45,57,60,64),(41,57,60,65),(48,55,60,64),(43,55,59,62)]
    for i in range(int(35/bt)):
        t=i*bt; c=pr[i//4%4]
        if t<1.6 or 11.9<t<15.1 or 27.2<t<29.6: continue
        g=.6 if t<15 else .8 if t<29 else 1
        a(t,bass(c[0]-12,.4),.24*g) if i%2==0 else a(t,snap(),.10*g)
        a(t+bt/2,pluck(c[1+i%3]+12,.35),.12*g,.3); a(t,hat(),.05)
        if t>29: a(t,pluck(c[1+(i+1)%3]+24,.4),.10,-.3)
    a(1.6,pad([45,52,57],13.4,2,500),.2); a(5,filt(nz(24),150,600)*np.minimum(1,T(24)/5)*np.minimum(1,(24-T(24))/2),.07)
    a(0,pad([57,60,64],.4,.05,900),.2); a(.35,zap(.6),1); a(.36,thud(),1.1); a(.36,poof(.5),.8); a(.43,zap(.4),.6,.4); a(.5,sweep(420,60,1.0,2),.45)
    a(1.65,whoosh(.3,300,1500),.4); a(1.95,click(),.6); a(2.2,bell(88,.9),.3)
    for i in range(18): a(5+i*.28,bell(100+(i*5)%9,.25),.05,((i%5)-2)/3)
    for i,t in enumerate((12,13,14)): a(t,blip(700,.14),.55); a(t,thud(),.4)
    a(15.0,blip(1050,.3),.4); a(15.1,whoosh(.5),.3); a(16.35,click(),1); a(16.36,thud(),.5); a(16.4,zap(.4),.3); a(16.6,filt(nz(2.0),900,4500)*np.minimum(1,(2.0-T(2.0))/1.5),.16)
    for i,n in enumerate((67,71,74)): a(16.9+i*.09,bell(n,.9),.25)
    radio(19.0,a,9,.45,2); a(19.3,boing(.25),.12); a(22.2,sweep(300,210,.4,3),.2); a(23.0,sweep(260,170,.5,3),.2); radio(24.6,a,15,.4,5)
    a(27.3,boing(.4),.25); a(27.5,pad([57,60,66],1.7,.1,1500),.45)
    for i in range(7): a(27.6+i*.22,filt(nz(.09),300,1200)*env(.09,.02,3),.3); a(27.65+i*.22,blip(330+40*(i%3),.06),.12)
    a(29.25,click(),.8); a(29.3,sweep(500,120,.6,2),.3); a(29.65,click(),1); a(29.66,thud(),.6); a(29.75,sweep(70,190,1.2,.6),.4)
    for i,n in enumerate((69,72,76,81,84)): a(30.0+i*.08,bell(n,1.2),.25)
    a(31.6,sweep(330,220,.6,2),.15); 
    for i in range(3): a(32.0+i*.9,filt(nz(.07),200,900)*env(.07),.35)
    radio(33.6,a,10,.4,8); a(35.1,pluck(57,.8),.3); a(35.1,pluck(69,.8),.25); a(35.1,bell(93,.8),.15)
if __name__=='__main__': make('orbit-repair-one-spare-fuse','f_fuse',36,C,audio,'out/fuse',y=70,thumb=(12.0,"ONE FUSE.\nHEAT OR RADIO?",('one','heat','radio?')))
