from eng import *
import eng
ALL='corn cookie donut pop chips candy gummy choco juice'
VO['kid']=('af_sky',1.05,1.1);COL['kid']='#ffe08a';COL['trailer']='#ffffff';VO['trailer']=('am_onyx',.85,.9);VO['mum']=('af_kore',1.0,1.0);COL['mum']='#ffffff'
def kit(s,ns,x=1900,dx=150,y=CT,**k):
    for i,n in enumerate(ns.split()):s.add(n,x+i*dx,y,z=i%2,**k)
def out(s,n):
    s.go(n,1800,.7,wait=0);s.A[n].vis.to(s.t+.6,False)
def ha(s,n,t=0,g=.45):
    d,_,p=eng.tts(n,"Ha ha ha ha ha!",1.15);s.aud.append((s.t+t,'vo',g,dict(path=p,far=False,who=n)))
def laugh(s):
    for i,n in enumerate('gummy donut pop chips candy cookie'.split()):ha(s,n,i*.23,.4)
def flash(s):s.sfx('snapshot',.9);s.flash.to(s.t,1.);s.flash.to(s.t+.05,0.,.5)
def poster():
    s=Stage('poster','',gap=0,lean=0);s.hud.to(-1,False);s.lit.v0=0.;s.foot.to(-1,True)
    for i,n in enumerate(ALL.split()):
        a=s.add(n,3700+(i%5)*125+(60 if i>4 else 0),CT-(0 if i<5 else 150)-rnd(i)*30,z=2 if i<5 else 1);s.fc(n,'shock');a.lock=True;a.rot.v0=(rnd(i,3)-.5)*50;a.lk.to(-1,(0,.1))
    s.camto(3960,CT-190,1.55);s.credit.append((-1,9,'A POPCORN PICTURE','THE LAST JUICE BOX'));s.dim.v0=0.;s.t=.3;return s
def fin(s,d=.3):s.fade.to(s.t-d,1.,d);s.wait(.12);return s
def start(name,clock,batt,mood=None,mic=True):
    s=Stage(name,clock,mood=mood,gap=0,lean=0);s.lit.v0=0.;s.foot.to(-1,True);s.batt.to(-1,batt);s.fade.v0=1.;s.fade.to(0,0.,.35);s.mclock=s.clock
    if mic:s.add('mic',2680,-1000);s.mic.lock=True;s.fc('mic','neutral')
    return s
# ---------------------------------------------------------------- shared takes: used on set and again in the finished film
def desertset(s,x=3950):
    s.add('desert',x,CT+8,z=-6);s.add('lamp',x+700,CT,z=-4);a=s.add('dune',x-330,CT+14,.42,z=-1);s.add('dune2',x+330,CT+16,.42,kind='dune',z=-1);s.sun.to(s.t if s.t>0 else -1,1.);s.sunx.to(-1,x+420.)
def tk_arrive(s,x=3950,film=False):
    'Juice walks in from the left'
    s.A['juice'].x.to(s.t,x-520.);s.fc('juice','neutral');s.go('juice',x-60,2.6,hop=16);s.wait(.3)
def tk_cry(s,x=3950):
    s.fc('donut','sad');s.pt('tear',0,0,2.6,14,of='donut');s.shk('donut',2.4,4);s.sfx('cry',.5,dur=2.3)
def tk_melt(s):
    a=s.A['choco'];a.sy.to(s.t,.74,4.5);a.sx.to(s.t,1.22,4.5);a.rot.to(s.t,-5.,4.5);s.pt('drip',0,0,6,8,of='choco',per=.55,c='#5b2f1a');s.pt('puddle',a.x.at(s.t),CT,5,w=105,c='#5b2f1a',front=1);s.fc('choco','worry')
def stormset(s):
    s.add('town',3385,CT+42,1.0,z=-4).clip=CT+22;r=s.add('sponge',3330,CT+34,1.25,z=1);r.clip=CT+22
    d=s.add('dryer',4010,CT-10,z=2)
def bob(s,d):
    r=s.A['sponge'];t0=s.t
    for i in range(int(d/.5)):r.y.to(t0+i*.5,CT+34.+(9 if i%2 else -9),.5);r.rot.to(t0+i*.5,(4. if i%2 else -4.),.5)
# ---------------------------------------------------------------- the finished film
def thefilm():
    s=Stage('film','',gap=0,lean=0);s.lit.v0=0.;s.film.to(-1,'film');s.hud.to(-1,False);X=3950;s.foot.to(-1,True)
    s.music('western');s.dim.v0=1.;s.dim.to(.2,.0,.1);s.dim.to(.2,.85);s.card('A POPCORN PICTURE',"THE LAST\nJUICE BOX",4.);desertset(s);s.camto(X,CT-190,1.45);s.add('juice',X-900,CT);s.wear('hatw','juice',150,z=2);s.wait(4.);s.dim.to(s.t,0.,.5)
    s.camto(X-120,CT-150,1.75);s.drift(1.1,6);tk_arrive(s);s.say('trailer',"One box. One straw. One very long desert.",off=True,g=.4);s.say('juice',"I've come a long way.",'neutral',shot='cu');s.say('trailer',"How long?",off=True);s.say('juice',"Since the toaster.",'neutral',shot='cu',g=.7)
    s.add('donut',X+190,CT);s.camto(X+60,CT-130,1.8);s.look('donut','juice');s.fc('donut','happy');s.say('trailer',"The town had never seen a hero before. They took it well.",off=True,g=.1);tk_cry(s);s.cu('donut');s.wait(2.3);s.look('juice','donut');s.fc('juice','dead');s.cu('juice');s.wait(1.4)
    s.A['donut'].vis.to(s.t,False);s.add('choco',X+190,CT);s.wear('hatb','choco',165,z=2);s.look('choco','juice');s.sfx('sting',.7);s.cu('choco',.95);s.fc('choco','smug');s.say('trailer',"And then came the villain.",off=True,g=.2);s.say('choco',"I am the shadow in the sand!",'angry',shot='keep');tk_melt(s);s.say('choco',"I have never felt so... warm.",'worry',shot='keep',g=.3);s.say('juice',"You're melting.",'neutral',shot='cu',g=.3);s.cu('choco',.95);s.say('choco',"I am not. This is how I stand.",'angry',shot='keep',g=.6)
    # giant
    s.dim.to(s.t,1.,.15);s.wait(.3);s.A['choco'].vis.to(s.t,False);s.A['hatb'].vis.to(s.t,False);s.camto(X-60,CT-230,1.3);s.dim.to(s.t,0.,.3);s.music('spooky');s.fc('juice','closed');s.say('trailer',"One night, a giant came down from the sky.",off=True,wait=0);s.wait(.8);A=takehand(s,X-60);s.wait(1.45);s.sfx('grab',.8);s.A['juice'].pin.to(s.t,(A,-90,-30));A.y.to(s.t,CT-420.,1.3);s.camto(X-20,CT-560,1.1,1.3);s.wait(1.2);s.say('kid',"That's my hand!",far=True,off=True,g=.6);s.music('hope');A.y.to(s.t,CT-20.,1.2);s.camto(X-60,CT-230,1.2,1.2);s.wait(1.2);j=s.A['juice'];j.pin.to(s.t,None);j.y.to(s.t,CT);j.x.to(s.t,X-60.);A.y.to(s.t+.2,CT-1100.,1.);s.say('trailer',"It was a very polite giant.",off=True,g=.7)
    # storm
    s.sun.to(s.t,0.);
    for n in('choco','hatb','desert','dune','dune2','lamp'):s.A[n].vis.to(s.t,False)
    s.say('trailer',"But the desert was about to get wet.",off=True,wait=0);s.camto(3340,CT-230,1.5);s.drift(1.1,9);s.music('chase');s.sfx('thunder',.9);s.sfx('rainy',.5,dur=9);s.pt('rain',3340,CT-330,9,70,w=260,h=420,front=0);stormset(s);bob(s,9);j=s.A['juice'];j.pin.to(s.t,(s.A['sponge'],0,-34));s.fc('juice','neutral');s.wait(2.6)
    g=s.add('gummy',3560,CT-260,z=0);g.rot.v0=70.;s.fc('gummy','shock');g.x.to(s.t,3480.,.6);g.y.to(s.t,CT-120.,.6);s.shk('gummy',4,6);s.say('gummy',"Help! I am a stunt!",'shock',shot='keep',g=.2);s.A['town'].x.to(s.t,3560.,3.);s.A['town'].rot.to(s.t,30.,2.);s.say('juice',"Grab the straw.",'neutral',shot='cu',g=.3);s.frame('juice gummy',.9);g.pin.to(s.t,(s.A['sponge'],95,-30));g.rot.to(s.t,0.,.3);s.fc('gummy','joy');s.sfx('sting2',.6);s.wait(1.9)
    s.dim.to(s.t,1.,.1);s.wait(.4)
    for n in('town','sponge','dryer'):s.A[n].vis.to(s.t,False)
    s.dim.to(s.t,0.,.2);s.music('chase');s.wear('hatb2','choco',165,z=2,kind='hatb')
    for n in('juice','gummy'):s.A[n].pin.to(s.t,None);s.A[n].y.to(s.t,CT);s.A[n].vis.to(s.t,False)
    c=s.A['choco'];c.sx.to(s.t,1.);c.sy.to(s.t,1.);c.rot.to(s.t,0.);s.add('chips',900,CT);s.add('pop',900,CT);s.add('candy',900,CT);s.fc('juice choco donut chips pop candy','shock')
    s.say('trailer',"There was a chase. It was quite confusing.",off=True,wait=0);chase_run(s);s.say('trailer',"And then somebody dropped a bear.",off=True,g=.1);launch(s);s.wait(1.4)
    s.dim.to(s.t,1.,.1);s.wait(.5);s.hatb2.vis.to(s.t,False)
    for n in('pop','candy','choco','donut','chips'):s.A[n].vis.to(s.t,False)
    # the ending: the crew
    for n in('gummy','town','sponge','dryer','juice','hatw'):s.A[n].vis.to(s.t,False)
    s.say('trailer',"In the end, nobody saved the town.",off=True,g=.5);s.dim.to(s.t,0.,1.2);s.music('warm')
    c=crewshot(s);s.camto(4040,CT-170,1.3);s.drift(1.18,11);s.wait(1.2);s.say('corn',"Stay like that.",off=True,g=.6);s.say('chips',"Like what?",'neutral',shot='keep',g=.6);s.say('corn',"Just like that.",off=True,g=1.2);s.fc(c,'happy');s.all(c.split(),1,26);s.say('trailer',"But it was a very good night.",off=True,g=1.4)
    s.dim.to(s.t,1.,1.);s.wait(1.);s.card('',"THE END",2.8);s.sfx('ding',.5);s.wait(2.8);return s
def crewshot(s):
    c='juice choco donut gummy cookie pop chips candy'
    for i,n in enumerate(c.split()):
        a=s.A[n] if n in s.A else s.add(n,3620+i*118,CT);a.vis.to(s.t if s.t>0 else -1,True);a.pin.to(s.t,None);a.x.to(s.t,3620.+i*118);a.y.to(s.t,float(CT));a.z.to(s.t,i%3);a.yaw.to(s.t,0.);s.fc(n,'worry' if i%2 else 'neutral');a.lock=True;a.lk.to(s.t,(.0,.05));a.pin.to(s.t,None);a.rot.to(s.t,0.);a.sx.to(s.t,1.);a.sy.to(s.t,1.)
    for n,x in(('desert',3950),('lamp',4640)):
        if n in s.A:s.A[n].vis.to(s.t,True);s.A[n].x.to(s.t,float(x))
        else:s.add(n,x,CT+(8 if n=='desert' else 0),z=-6 if n=='desert' else -4)
    s.sunx.to(s.t if s.t>0 else -1,4370.);s.sun.to(s.t if s.t>0 else -1,.8)
    return c
# ---------------------------------------------------------------- 0 cold open
def m0(F):
    s=Stage('premiere','6:30',gap=0,lean=0);s.day.v0=1.;s.lit.v0=0.;s.hud.to(-1,False);s.foot.to(-1,True);s.add('mic',2680,-1000);s.mic.lock=True;s.fc('mic','shock');p=s.add('phone',2120,CT);s.screen.to(-1,'alarm');s.camto(2150,CT-150,2.0);s.camto(2150,CT-150,1.7,2.)
    s.music('stop');s.sfx('alarm',.6,dur=2.6);s.shk('phone',2.6,9);[p.hops.append((i*.33,.3,26)) for i in range(8)];s.wait(1.6);A=s.add('arm',3400,CT-80,z=8);A.x.to(s.t,2330.,.7);s.say('human',"Okay, okay. I'm up.",off=True,shot='keep',g=.1)
    s.screen.to(s.t,'lock');s.sfx('click',.5);s.wait(.5);s.say('human',"Huh. Why is there a movie on my phone?",off=True,g=.2);s.screen.to(s.t,(F,s.t));s.camto(2120,CT-110,2.0);s.camto(2120,CT-110,2.7,2.5);s.sfx('blip',.4);s.wait(2.6)
    s.say('human',"The Last Juice Box?",off=True,g=.3);s.say('kid',"Who made that?",off=True,g=.5);s.arm.vis.to(s.t,False);s.camto(2700,CT-190,1.7);s.drift(1.1,6);s.fc('mic','smug');s.say('mic',"I know who made it. I was here all night.",'smug',shot='keep',g=.2);s.say('mic',"It started at midnight, with a very sad box of popcorn.",'neutral',shot='keep',g=.3)
    s.music('title');s.camto(2400,-1100,.7);s.camto(2400,-1100,.8,3.4);s.card('',"THE SNACKS\nMAKE A MOVIE",3.2);s.wait(3.);return fin(s)
# ---------------------------------------------------------------- 1 the pitch
def m1():
    s=start('pitch','12:05',61,'lonely');s.add('corn',2160,CT);s.add('phone',1920,CT,z=-2);s.screen.to(-1,'lock');s.fc('corn','sad');s.camto(2080,CT-160,1.5);s.drift(1.12,7);s.wait(1.4);s.fc('mic','happy')
    s.say('mic',"Evening, Popcorn. You look stale.",'happy',off=True,shot='keep',g=.3);s.say('corn',"I've been to two hundred movies.",'sad',shot='cu',g=.4);s.say('corn',"And I have never seen how one ends.",'sad',shot='keep',g=.5)
    for i,n in enumerate(['cookie','donut','chips']):s.add(n,2900+i*170,CT,z=i%2)
    s.go('cookie',2330,1.4,wait=0);s.go('donut',2480,1.5,wait=0);s.go('chips',2650,1.6,wait=0);s.camto(2330,CT-150,1.25,1.2);s.wait(1.6)
    s.say('cookie',"Never? How come?",'worry',shot='corn cookie donut');s.look('corn',(2200,-500));s.say('corn',"Well. Think about it.",'dead',shot='cu',g=1.);s.cu('donut');s.fc('donut','shock');s.say('donut',"Oh.",'shock',shot='keep',g=.6)
    s.say('corn',"The hero's in trouble, the music gets big, everybody leans forward. And a hand comes down.",'shock',shot='cu',g=.4);s.say('corn',"I've seen the first twenty minutes of everything.",'sad',shot='corn cookie donut',g=.4)
    s.say('chips',"So let's watch one now! The whole way through!",'happy',shot='cu')
    for i,n in enumerate(['candy','gummy','pop','choco']):s.add(n,3250+i*150,CT,z=i%2)
    for i,n in enumerate(['candy','gummy','pop','choco']):s.go(n,2820+i*150,1.3,wait=0)
    s.jump('gummy',1810,CT,1.2,330);s.look('gummy','phone');s.sfx('beep',.4);s.screen.to(s.t,'code');s.camto(1920,CT-120,1.8);s.say('gummy',"It wants a code.",'dead',shot='keep');s.say('candy',"One two three four?",'happy',off=True);s.sfx('buzz',.5);s.say('gummy',"No.",'dead',shot='keep',g=.2);s.say('chips',"Four three two one?",off=True);s.sfx('buzz',.5);s.say('gummy',"Also no.",'dead',shot='keep',g=.4)
    s.fc('corn','sad');s.say('corn',"It's fine. I'm used to it.",'sad',shot='cu',g=.7);s.screen.to(s.t,'lock');s.wait(.3);s.fc('cookie','neutral');s.look('cookie','phone');s.say('cookie',"Hang on. It'll let you use the camera without a code.",'neutral',shot='cookie corn donut');s.say('donut',"So we can't watch a movie. We could only make one.",'sad',shot='cu',g=.9)
    s.music('stop');s.camto(2300,CT-150,1.0);s.fc('corn cookie donut chips candy gummy pop choco','shock');s.look('corn cookie donut chips candy pop choco','phone');s.wait(1.2);s.screen.to(s.t,'cam');s.sfx('blip',.6);s.wait(.5);s.music('party')
    s.say('corn',"We could make one!",'joy',shot='cu',g=.2);s.camto(2380,CT-160,.95);s.all('corn cookie donut chips candy pop choco'.split(),2,80);s.fc('corn cookie donut chips candy gummy pop choco','joy');s.wait(.8)
    s.say('candy',"We'd have to finish by six thirty. That's when the alarm goes off, and the human comes in.",'neutral',shot='candy chips');s.say('pop',"That's loads of time! That's, like, six hours! Nobody's ever needed more than six hours!",'joy',shot='cu')
    s.say('cookie',"Who sticks all the bits together?",'worry',shot='cu');s.say('candy',"The phone does. Every morning it makes a little movie out of whatever's on it. It even adds music.",'smug',shot='cu');s.say('chips',"It made one of a parking ticket once. I cried.",'sad',shot='cu',g=.4);s.say('corn',"Then I'll direct.",'effort',shot='cu');s.say('corn',"Cookie, you're on camera.",'neutral',shot='corn cookie');s.say('cookie',"Me? Why me?",'worry',shot='cu');s.say('corn',"Because somebody has to be rolling.",'smug',shot='corn cookie',g=.5);s.fc('cookie','dead');s.say('cookie',"That's the only reason, isn't it.",'dead',shot='cu')
    s.say('corn',"Pop, you're sound.",'neutral',shot='cu');s.say('pop',"Boom!",'joy',shot='cu',g=.1);s.sfx('burst',.4);s.wait(.4);s.say('corn',"Good. Candy, you're in charge of time.",'neutral',shot='cu');s.say('candy',"We're already four minutes behind.",'dead',shot='cu')
    s.say('gummy',"I'll do the stunts.",'smug',shot='cu');s.say('corn',"What stunts?",'worry',shot='cu');s.say('gummy',"All of them.",'smug',shot='cu',g=.5)
    s.say('mic',"And I was the critic. Nobody asked me. That's how you know a real critic.",'smug',shot='keep',off=True,g=.4);s.say('choco',"And who plays the hero?",'neutral',shot='cu',g=.4);s.camto(2380,CT-170,.95);s.fc('donut chips pop','joy');s.hop('donut',1,60,wait=0);s.hop('chips',1,60,wait=0);s.hop('pop',1,60,wait=0);s.say('chips',"Me!",'joy',shot='keep',wait=0);s.wait(.2);s.say('pop',"Me!",'joy',shot='keep',wait=0);s.wait(.2);s.say('donut',"Me!",'joy',shot='keep',g=.5);return fin(s)
# ---------------------------------------------------------------- 2 auditions
def m2():
    s=start('casting','12:40',57,'silly');X=2300;s.add('lamp',1880,CT,z=-3).sx.v0=-1.
    s.add('corn',2900,CT);s.add('cookie',3040,CT,z=1);s.add('candy',3150,CT);s.look('corn cookie candy',(X,CT));s.camto(2400,CT-300,.9);s.camto(2350,CT-200,1.2,3.);s.card('PART ONE',"AUDITIONS",2.6);s.wait(2.8)
    s.add('donut',X-300,CT);s.go('donut',X,.9);s.look('donut','corn');s.say('corn',"Whenever you're ready. You've just lost your home.",'neutral',shot='corn cookie candy');s.fc('donut','neutral');s.cu('donut');s.wait(.3);tk_cry(s);s.wait(2.4);s.say('cookie',"Wow. That was fast.",'shock',shot='corn cookie candy');s.say('corn',"Now you've found it again! Be happy!",'happy',shot='cu');s.cu('donut');tk_cry(s);s.wait(2.);s.say('donut',"This is happy.",'sad',shot='keep',g=.4);s.say('candy',"Next.",'dead',shot='cu',g=.1)
    out(s,'donut');s.add('pop',X-300,CT);s.go('pop',X,.7);s.look('pop','corn');s.camto(X,CT-140,1.8);s.fc('pop','effort');s.say('pop',"To be! Or not to be! Who wants to know?!",'angry',shot='keep');s.shk('pop',2,8);s.sfx('fizz',.4,dur=2);s.say('pop',"I had a horse once! And now! I don't!",'effort',shot='cu',g=.2);s.say('corn',"It's a quiet scene.",'worry',shot='corn cookie candy');s.say('pop',"That was the quiet one!",'joy',shot='cu',g=.3);s.say('candy',"Next.",'dead',shot='cu',g=.1)
    out(s,'pop');s.add('chips',X-560,CT);s.music('stop');s.say('corn',"You're a spy. You have to cross the room without a sound.",'neutral',shot='cu');s.look('chips','corn');s.camto(X-150,CT-140,1.4);s.fc('chips','effort');s.wait(.4)
    for i in range(3):s.A['chips'].hops.append((s.t,.5,14));s.A['chips'].x.to(s.t,X-560+110.*(i+1),.5);s.sfx('rustle',1.2,dur=.45);s.wait(.55);s.fc('chips',['shock','worry','dead'][i]);s.wait(.55)
    s.say('chips',"Did you hear that?",'worry',shot='cu');s.say('corn',"The neighbors heard that.",'dead',shot='cu',g=.4);s.say('candy',"Next.",'dead',shot='cu',g=.1);s.music('silly')
    out(s,'chips');s.add('gummy',X-350,CT);s.camto(X,CT-200,1.2);s.say('gummy',"I'm going to fall off that lamp.",'smug',shot='keep');s.say('corn',"There's no lamp in this scene.",'worry',shot='cu',wait=0);s.wait(.8);s.camto(2050,CT-330,1.0);s.jump('gummy',1870,CT-560,.7,200);s.fc('gummy','smug');s.wait(.3);s.jump('gummy',X-60,CT,.8,120,rot=720);s.sfx('bonk',.8);s.quake(.3,16);s.A['gummy'].rot.to(s.t,0.);s.hop('gummy',2,60);s.say('gummy',"There is now.",'smug',shot='cu',g=.4);s.say('candy',"Next!",'worry',shot='cu',g=.1)
    out(s,'gummy');s.add('choco',X-350,CT);s.music('spooky');s.go('choco',X,1.8,hop=8);s.look('choco','corn');s.fc('choco','neutral');s.cu('choco');s.wait(.6);s.say('choco',"Hello.",'neutral',shot='keep',g=.9);s.camto(3030,CT-130,1.8);s.fc('corn cookie candy','shock');s.shk('corn',1,4);s.shk('cookie',1,4);s.shk('candy',1,4);s.wait(1.1);s.say('cookie',"I felt that in my chips.",'shock',shot='keep');s.say('corn',"You're the villain.",'shock',shot='cu');s.say('choco',"I was just saying hello.",'worry',shot='cu',g=.5)
    out(s,'choco');s.music('lonely');s.say('candy',"That's everyone. And we still don't have a hero.",'worry',shot='corn cookie candy',g=.6);s.fc('corn','sad');s.wait(.4)
    s.add('juice',X-500,CT);s.camto(X-60,CT-170,1.3);s.go('juice',X-120,2.,hop=10);s.look('juice',(1880,-1400));s.fc('juice','neutral');s.wait(.5);s.look('juice','corn');s.say('juice',"Is anybody using this lamp?",'neutral',shot='cu',g=1.1)
    s.music('stop');s.camto(3030,CT-130,1.8);s.camto(3030,CT-130,2.1,2.);s.fc('corn cookie candy','shock');s.wait(1.4);s.say('corn',"The stillness.",'plead',shot='keep',g=.3);s.say('cookie',"The straw.",'plead',shot='keep',g=.3);s.say('candy',"The punctuality.",'plead',shot='keep',g=.5);s.music('hope')
    s.say('corn',"That's our hero.",'joy',shot='cu',g=.4);s.say('juice',"I came for the lamp.",'dead',shot='cu',g=.3);s.say('corn',"See? Never breaks character!",'joy',shot='cu',g=.4);s.say('mic',"For once, I agreed with the casting.",'smug',shot='mic corn',g=.3);return fin(s)
# ---------------------------------------------------------------- villain lessons
def mV():
    s=start('lessons','1:16',52,'tiptoe');X=2230;s.add('choco',X-60,CT,z=1);s.look('choco',(2272,-1150));s.camto(X,CT-300,1.0);s.camto(X,CT-180,1.55,3.);s.wait(2.2);s.say('choco',"Excuse me. I am the shadow in the sand. If that's all right with everyone.",'worry',shot='keep',g=.5)
    s.add('donut',X+560,CT);s.go('donut',X+150,1.1,wait=0);s.camto(X+40,CT-160,1.6,.8);s.wait(1.2);s.say('donut',"Are you talking to the toaster?",'worry',shot='keep');s.say('choco',"It's shiny. I'm practicing. I have to be evil by one thirty.",'neutral',shot='cu');s.say('donut',"But you're so good at it already!",'happy',shot='cu',g=.4);s.fc('choco','sad');s.say('choco',"I know. I said good morning to the bread, and it called for help.",'sad',shot='choco donut',g=.5)
    s.say('donut',"Maybe try smiling?",'happy',shot='cu',g=.2);s.music('stop');s.camto(X-60,CT-120,2.);s.drift(1.2,2.2);s.look('choco',(X-60,CT-80));s.fc('choco','effort');s.wait(.9);s.fc('choco','smug');s.sfx('sting',.8);s.wait(1.4);s.cu('donut');s.fc('donut','shock');s.shk('donut',1.,5);s.wait(1.);s.say('donut',"Okay. Maybe less.",'worry',shot='keep',g=.3);s.camto(X-60,CT-120,2.);s.fc('choco','joy');s.sfx('sting',1.);s.sfx('thunder',.35);s.wait(1.5);s.say('donut',"That's more.",'shock',shot='cu',g=.5)
    s.music('lonely');s.say('choco',"I only said yes because nobody ever asks me to be in things.",'sad',shot='choco donut',g=.4);s.fc('donut','plead');s.wait(.5);tk_cry(s);s.cu('donut');s.wait(1.6);s.say('choco',"Please don't. Now it looks like I did it.",'worry',shot='choco donut',g=.1);c=s.add('chips',X+700,CT);s.go('chips',X+330,.7,wait=0);s.camto(X+130,CT-160,1.35,.5);s.wait(.7);s.say('chips',"What did you do to Donut?",'shock',shot='keep');s.say('choco',"I smiled!",'worry',shot='cu',g=.1);s.say('chips',"Well, stop it!",'worry',shot='cu',g=.4)
    s.music('hope');s.fc('donut','happy');s.say('donut',"No, listen. You know who everybody remembers after a movie? The villain.",'happy',shot='cu');s.say('choco',"Is that true?",'plead',shot='cu',g=.2);s.say('chips',"Nobody ever went home and said, I loved that man standing next to the hero.",'neutral',shot='cu',g=.5);s.cu('choco');s.fc('choco','neutral');s.wait(.8);s.fc('choco','smug');s.say('choco',"Then I am going to be remembered.",'smug',shot='keep',g=.3)
    s.music('spooky');s.go('choco',X+20,.6,hop=8);s.camto(X+10,CT-130,1.9);s.drift(1.15,5);s.sfx('thunder',.5);s.day.to(s.t,0.);s.say('choco',"I am the shadow, in the sand.",'angry',shot='keep',sp=.85,g=.5);s.camto(X+240,CT-150,1.7);s.fc('donut chips','shock');s.shk('donut',1.2,5);s.shk('chips',1.2,5);s.sfx('rustle',.7,dur=1.);s.wait(1.2);s.fc('choco','worry');s.say('choco',"Sorry. Was that rude?",'worry',shot='cu',g=.1);s.music('party');s.say('donut',"It was horrible!",'joy',shot='cu',g=.1);s.say('choco',"Thank you!",'joy',shot='choco donut chips',g=.6);return fin(s)
# ---------------------------------------------------------------- 3 desert
def m3():
    s=start('desert','1:30',49,'western');X=3950;desertset(s);s.add('phoneback',3330,CT,z=2).sx.v0=1.;s.add('cookie',3230,CT);s.add('corn',3080,CT,z=1);s.look('cookie corn',(X,CT));s.camto(X-250,CT-300,.85);s.camto(X-200,CT-230,1.0,3.);s.card('PART THREE',"THE DESERT",2.6);s.wait(2.8)
    s.camto(X,CT-190,1.35);s.say('corn',"Sugar for the sand. A lamp for the sun.",off=True,g=.2);s.say('corn',"It's beautiful.",'joy',shot='corn cookie');s.say('cookie',"It's baking paper.",'dead',shot='cu',g=.4);s.say('corn',"It's beautiful baking paper.",'joy',shot='cu')
    j=s.add('juice',X-620,CT);s.wear('hatw','juice',150,z=2);s.say('corn',"Juice, you've been walking for days. You're the last juice box in the west. And, action!",'effort',shot='corn cookie juice',g=.1)
    s.film.to(s.t,'rec');s.camto(X-140,CT-160,1.6);tk_arrive(s);s.say('corn',"Say your line!",off=True);s.say('juice',"What line?",'neutral',shot='keep',g=.3);s.film.to(s.t,None);s.say('corn',"The one in the script!",'worry',shot='cu');s.say('juice',"There's a script?",'neutral',shot='cu',g=.4);s.add('note',3090,CT,.8,z=4);s.frame('corn note');s.sfx('rustle',.5,dur=.4);s.say('corn',"Candy wrote it. It's nine pages.",'smug',shot='keep');s.say('juice',"I'll just say what happened.",'neutral',shot='cu',g=.4)
    s.say('corn',"Take two!",'effort',shot='cu',g=.1);s.film.to(s.t,'rec');s.sfx('clap',.8);j.x.to(s.t,X-60.);s.camto(X-60,CT-150,1.9);s.wait(.4);s.say('juice',"I've come a long way.",'neutral',shot='keep');s.say('corn',"How long?",off=True);s.say('juice',"Since the toaster.",'neutral',shot='keep',g=.6);s.film.to(s.t,None);s.cu('corn');s.fc('corn','plead');s.wait(.4);s.say('corn',"I believed it.",'plead',shot='keep',g=.5)
    # donut
    s.music('silly');s.clock.to(s.t,'2:05');s.batt.to(s.t,41);s.add('donut',X+190,CT);s.look('donut juice','corn');s.say('corn',"Now the whole town is thrilled to see you. Donut, big smile!",'joy',shot='corn cookie',g=.1);s.film.to(s.t,'rec');s.sfx('clap',.8);s.camto(X+60,CT-140,1.8);s.look('donut','juice');s.fc('donut','happy');s.wait(.5);tk_cry(s);s.fc('juice','dead');s.wait(2.4);s.film.to(s.t,None);s.say('corn',"Cut! Donut, why are you crying?",'worry',shot='cu');s.say('donut',"I'm just so proud of the hat.",'sad',shot='donut juice',g=.4)
    s.say('chips',"Can I be in the background?",off=True);c=s.add('chips',X+420,CT,z=-1);c.x.to(s.t,X+900.);s.go('chips',X+390,.7);s.say('corn',"Fine. But no moving.",'dead',shot='cu',g=.1);s.film.to(s.t,'rec');s.sfx('clap',.8);s.camto(X+150,CT-150,1.5);s.fc('chips','closed');s.wait(.8);s.sfx('rustle',1.,dur=.35);s.look('juice donut','chips');s.fc('juice donut','dead');s.wait(.8);s.say('chips',"I breathed.",'worry',shot='keep',g=.4);s.film.to(s.t,None);s.go('chips',X+950,.6,wait=0)
    # villain
    s.music('spooky');s.clock.to(s.t,'2:40');s.batt.to(s.t,34);s.A['donut'].vis.to(s.t,False);h=s.add('choco',X+190,CT);s.wear('hatb','choco',165,z=2);s.look('choco','juice');s.say('corn',"And now, the villain. Bring the sun closer. I want to see the evil.",'effort',shot='corn cookie');s.camto(X+350,CT-300,1.1);s.A['lamp'].x.to(s.t,X+560.,1.);s.sfx('scrape',.3,dur=.9);s.wait(1.2)
    s.say('choco',"It's quite hot.",'worry',shot='cu');s.say('corn',"Use it!",off=True,g=.1);s.film.to(s.t,'rec');s.sfx('clap',.8);s.cu('choco',.95);s.drift(1.12,9);s.fc('choco','smug');s.say('choco',"I am the shadow in the sand!",'angry',shot='keep',g=.3);tk_melt(s);s.say('choco',"I have never felt so... warm.",'worry',shot='keep',g=.3);s.fc('corn cookie','shock');s.say('cookie',"Is the villain melting?",'shock',shot='corn cookie');s.say('corn',"Keep rolling. Keep rolling!",'joy',shot='keep');s.say('juice',"You're melting.",'neutral',shot='cu');s.cu('choco',.95);s.say('choco',"I am not. This is how I stand.",'angry',shot='keep',g=.5)
    s.say('choco',"I can't feel my corners.",'dead',shot='keep',g=.4);s.film.to(s.t,None);s.music('chase');s.add('candy',X+420,CT);s.say('candy',"Cut! Cut! Lamp off! Get the villain some ice!",'shock',shot='candy choco');s.A['lamp'].x.to(s.t,X+1000.,.6);s.sfx('scrape',.3,dur=.5);s.wait(.5)
    s.music('warm');s.clock.to(s.t,'2:55');h.sy.to(s.t,.9,2.);h.sx.to(s.t,1.06,2.);h.rot.to(s.t,0.,1.);s.go('corn',X-250,1.6,wait=0);s.go('cookie',X-380,1.6);s.look('corn cookie','choco');s.fc('choco','calm');s.say('choco',"Did we get it?",'plead',shot='corn choco juice');s.say('cookie',"We got it.",'happy',shot='cu');s.say('corn',"Choco. That was the best thing I've ever seen. And I've seen the first twenty minutes of everything.",'joy',shot='cu',g=.4);s.fc('choco','happy');s.say('choco',"Then it was worth a corner.",'smug',shot='cu',g=.4);s.say('mic',"I'd have given it one more minute on high.",'smug',off=True,g=.4);return fin(s)

# ---------------------------------------------------------------- moving the camera
def mA(PO):
    s=start('moving','12:58',55,'sneak');p=s.add('phone',2290,CT,z=1);s.screen.to(-1,'cam');s.add('lamp',4200,CT,z=-4);X=2290
    for i,n in enumerate('corn cookie chips donut'.split()):s.add(n,X-440+i*88,CT,z=2+i%2)
    s.add('candy',2590,CT);s.add('gummy',2700,CT);s.add('pop',2820,CT,z=1);s.add('juice',2940,CT);s.look('candy gummy pop juice','phone');s.camto(2450,CT-300,.85);s.camto(2420,CT-200,1.05,3.);s.card('PART TWO',"MOVING THE CAMERA",2.6);s.wait(2.8)
    s.say('candy',"The good light is at the other end of the counter. So the camera has to be, too.",'neutral',shot='candy gummy pop');s.say('corn',"Everybody push!",'effort',shot='corn cookie chips donut',g=.1);s.camto(2200,CT-150,1.5);s.fc('corn cookie chips donut','effort')
    for i in range(3):
        for n in 'corn cookie chips donut'.split():s.A[n].rot.to(s.t,10.,.15);s.A[n].rot.to(s.t+.4,0.,.15)
        s.sfx('grunt',.6);s.shk('phone',.4,3);s.wait(.65)
    s.say('cookie',"Did it move?",'effort',shot='keep');s.say('candy',"The counter moved.",'dead',shot='cu',g=.4);s.say('donut',"It weighs more than all of us put together.",'sad',shot='cu');s.say('chips',"I'm mostly air.",'worry',shot='cu',g=.5)
    s.say('gummy',"We need it to be slippery.",'smug',shot='cu',g=.3);s.look('gummy candy juice corn cookie chips donut','pop');s.cu('pop');s.fc('pop','neutral');s.wait(.8);s.say('pop',"Why is everyone looking at me?",'worry',shot='keep',g=.5);s.go('pop',2550,.7);s.look('pop','phone');s.camto(2400,CT-150,1.4);s.say('juice',"Just a little one.",'neutral',off=True,shot='keep');s.say('pop',"I don't do little ones!",'effort',shot='keep',g=.1)
    s.sfx('burst',.8);s.sfx('fizz',.6,dur=2.);s.pt('spray',2550,CT-190,1.4,60,a=160,c='#dff1ff') if 0 else s.pt('burst',2520,CT-120,1.,50,c='#e8f6ff');s.pt('puddle',2400,CT,6,w=260,c='#cfeaff',front=1);s.shk('pop',1.4,8);s.fc('pop','joy');s.wait(1.5);s.fc('pop','sleepy');s.say('pop',"I feel lighter.",'calm',shot='cu',g=.3)
    s.jump('gummy',2290,CT-178,.7,200,wait=0);s.camto(2290,CT-190,1.4);s.wait(.75);s.fc('gummy','smug');s.A['gummy'].z.to(s.t,3) if hasattr(s.A['gummy'].z,'to') else None;s.say('gummy',"I'll steer.",'smug',shot='keep');s.say('candy',"It doesn't steer.",'worry',shot='cu',g=.2);s.camto(2200,CT-170,1.4);s.say('corn',"And, push!",'effort',shot='keep',g=.0)
    g=s.A['gummy'];g.pin.to(s.t,(p,0,-178));s.A['pop'].vis.to(s.t,True);s.go('pop',2700,.3,wait=0);s.A['pop'].z.to(s.t,-1);s.sfx('whoosh',.9);s.sfx('slide',.8,dur=3.);s.music('chase');p.x.to(s.t,4480.,3.2,'out');s.fc('corn cookie chips donut','shock');s.wait(.35)
    for n in('candy','juice'):s.hop(n,1,260,.7,wait=0)
    s.camto(2700,CT-190,1.15);s.camto(4150,CT-190,1.15,2.1,'out');s.say('gummy',"It doesn't steer!",'shock',shot='keep',wait=0);s.wait(2.4);s.say('corn',"Stop that phone!",off=True,g=.05,wait=0);p.rot.to(s.t+.5,13.,.5);s.sfx('creak',.8,.5,dur=1.5);s.wait(1.);s.camto(4400,CT-160,1.35);s.music('tense')
    p.x.to(s.t,4500.,.3)
    for i in range(12):p.rot.to(s.t+i*.6,(17. if i%2 else 7.),.6)
    s.fc('gummy','worry');s.say('gummy',"Nobody breathe.",'worry',shot='keep',g=.2);ns='corn cookie chips donut candy pop juice choco'.split();s.add('choco',3300,CT) if 'choco' not in s.A else 0
    for i,n in enumerate(ns):s.A[n].x.to(s.t,3520.-i*90);s.go(n,4270-i*62,1.2,wait=0,sfx=i<3);s.A[n].z.to(s.t,2+i%3)
    s.camto(4150,CT-170,1.15);s.wait(1.2);s.say('candy',"Everybody on this end! Now!",'shock',shot='keep',g=.05)
    p.rot.cut(s.t);p.rot.to(s.t,0.,.35,'back')
    for i,n in enumerate(ns):s.jump(n,4340+(i%4)*75-(20 if i>3 else 0),CT-178-(150 if i>3 else 0),.45,130,wait=0,sfx=None);s.fc(n,'shock')
    s.sfx('boing',.5);s.wait(.5);s.sfx('thud',.8);s.quake(.4,14);p.rot.to(s.t,0.);s.camto(4450,CT-260,1.15);s.music('stop');s.wait(.9);s.say('chips',"Did we save it?",'worry',shot='keep',g=.15);flash(s);s.fc(' '.join(ns)+' gummy','shock');s.wait(1.2)
    s.say('cookie',"What was that?",'worry',shot='keep');s.say('gummy',"I think I'm standing on the button.",'dead',shot='cu',g=.4)
    for i,n in enumerate(ns):s.A[n].y.to(s.t,CT);s.A[n].x.to(s.t,3370.+i*103);s.A[n].z.to(s.t,i%2)
    g.pin.to(s.t,None);g.x.to(s.t,4195.);g.y.to(s.t,CT);p.x.to(s.t,4480.);s.screen.to(s.t,(PO,s.t));s.look(' '.join(ns)+' gummy','phone');s.sfx('blip',.5);s.camto(4480,CT-105,2.3);s.wait(1.8);s.music('silly');s.say('donut',"I look terrible!",'sad',shot='cu');s.say('choco',"We all look terrible.",'dead',shot='cu',g=.4);s.fc('corn','joy');s.say('corn',"That's the poster.",'joy',shot='cu',g=.5);return fin(s)
# ---------------------------------------------------------------- the visitor
def takehand(s,x):
    'a big hand comes down out of the sky and picks up the hero'
    A=s.add('arm',x+330,CT-1000,z=8);j=s.A['juice'];A.x.to(s.t,x+110.,1.3);A.y.to(s.t,CT-20.,1.3);return A
def mK():
    s=start('visitor','3:02',32,'lonely');X=3950;desertset(s);s.add('phoneback',3330,CT,z=2);s.add('cookie',3230,CT);s.add('corn',3080,CT,z=1);s.add('juice',X-60,CT);s.wear('hatw','juice',150,z=2);s.add('donut',X+190,CT);s.add('candy',X+310,CT,z=2);s.add('chips',X+455,CT);ns='cookie corn juice donut candy chips'
    s.camto(X-250,CT-230,1.0);s.wait(.6);s.say('corn',"One more desert shot. Everybody quiet, please.",'neutral',shot='corn cookie',g=.2);s.film.to(s.t,'rec');s.camto(X+80,CT-170,1.4);s.fc('juice','neutral');s.wait(.8);s.music('stop')
    for i in range(4):s.sfx('foot',.35+.15*i);s.quake(.15,3+2*i);s.wait(.62)
    s.fc(ns,'shock');s.say('chips',"That wasn't me.",'shock',shot='cu',g=.2);s.say('candy',"Someone's up. Freeze!",'shock',shot='cu',g=.02);s.camto(X-100,CT-190,1.05);s.fc(ns,'closed');s.sfx('click',.6);s.day.to(s.t,.45,.1);s.fc('mic','closed');s.wait(1.1)
    s.say('kid',"Huh.",off=True,g=.9);s.say('kid',"Mum? There's a desert on the counter.",off=True,g=.3);s.say('mum',"That's nice, sweetheart. Back to bed.",far=True,off=True,g=.6);s.camto(X+60,CT-200,1.35);s.say('kid',"I just want some juice.",off=True,g=.3);s.cu('corn',.9);s.fc('corn','shock');s.sfx('sting',.5);s.wait(.8)
    s.camto(X-60,CT-230,1.35);s.music('tense');j=s.A['juice'];A=takehand(s,X-60);s.sfx('whoosh',.3);s.wait(1.4);s.fc('juice','shock');s.wait(.5);s.fc('juice','closed');s.sfx('grab',.8);j.pin.to(s.t,(A,-90,-30));s.camto(X-20,CT-560,1.05,1.3);A.y.to(s.t,CT-420.,1.3);s.wait(1.5);s.cu('donut');s.fc('donut','plead');s.pt('tear',0,0,2.5,10,of='donut');s.wait(1.1);s.cu('corn');s.fc('corn','plead');s.say('corn',"Not him. Please, not him.",'plead',shot='keep',far=True,g=.3)
    s.camto(X-20,CT-560,1.5);s.drift(1.1,7);s.wait(.5);s.say('kid',"Why are you wearing a hat?",off=True,g=1.1);s.say('kid',"You're a cowboy.",off=True,g=.7);s.music('hope');s.camto(X-20,CT-330,1.1,1.3);A.y.to(s.t,CT-20.,1.3);s.wait(1.4);j.pin.to(s.t,None);j.x.to(s.t,X-60.);j.y.to(s.t,CT);s.sfx('land',.5);A.x.to(s.t+.1,X+20.,.2);A.y.to(s.t+.1,CT-150.,.3);s.wait(.45)
    for i in range(2):A.y.to(s.t,CT-128.,.12);s.shk('hatw',.15,4);A.y.to(s.t+.14,CT-155.,.14);s.sfx('step',.4);s.wait(.33)
    s.say('kid',"Goodnight, cowboy.",off=True,g=.3);A.y.to(s.t,CT-1100.,1.);s.wait(.7)
    for i in range(4):s.sfx('foot',.6-.13*i);s.wait(.5)
    s.day.to(s.t,0.,.1);s.sfx('click',.6);s.fc('mic','neutral');s.wait(.8);s.fc(ns,'shock');s.camto(X-100,CT-190,1.05);s.wait(.6);s.say('cookie',"I was still rolling.",'shock',shot='cu',g=.4);s.film.to(s.t,None)
    # quiet talk
    s.music('warm');s.clock.to(s.t,'3:09')
    for n in('donut','candy','chips'):s.A[n].vis.to(s.t,False)
    s.A['corn'].x.to(s.t,X-420.);s.go('corn',X-230,1.4,wait=0);s.camto(X-150,CT-160,1.6);s.drift(1.12,14);s.wait(1.3);s.look('corn','juice');s.look('juice',(X-60,CT-50));s.fc('juice','dead');s.say('corn',"Are you all right?",'worry',shot='keep',g=.6);s.say('juice',"I thought that was the end.",'neutral',shot='keep',g=.5);s.say('corn',"You didn't even look scared.",'neutral',shot='keep',g=.5);s.say('juice',"I'm always scared. This is just my face.",'neutral',shot='cu',g=.9)
    s.say('corn',"So the acting...",'worry',shot='cu',g=.3);s.say('juice',"There's no acting. I've been terrified since the lamp.",'neutral',shot='cu',g=.8);s.say('corn',"Do you want to stop?",'sad',shot='corn juice',g=.9);s.fc('juice','worry');s.wait(.4);s.say('juice',"I've been at the back of the cupboard for two birthdays. Nobody ever pointed a light at me before.",'worry',shot='cu',g=.7);s.say('juice',"No. I don't want to stop.",'happy',shot='corn juice',g=.5);s.say('corn',"Good. Because next, I'm putting you in the sink.",'happy',shot='keep',g=.3);s.fc('juice','dead');s.wait(1.2);return fin(s)
# ---------------------------------------------------------------- the chase
def cross(s,ns,x0,x1,d,gap,hop=60,far=None):
    'a line of characters runs across the frame'
    for i,n in enumerate(ns.split()):
        a=s.A[n];dl=i*gap;a.vis.to(s.t+dl-.01,True);a.x.to(s.t+dl-.005,float(x0));a.x.to(s.t+dl,float(x1),d,'lin');k=max(3,int(d/.24));a.yaw.to(s.t+dl,32. if x1>x0 else -32.)
        for j in range(k):a.hops.append((s.t+dl+j*d/k,d/k,hop))
        a.vis.to(s.t+dl+d,False)
    s.sfx('patterfeet',.6,dur=d+gap*len(ns.split()))
def chase_run(s,X=2760,talk=False):
    'the big running gag, shared by the shoot and the film'
    A='juice choco';B='choco juice';w=1040
    for n in 'juice choco donut chips pop candy'.split():s.A[n].vis.to(s.t,False)
    T=lambda n,q:s.say(n,q,'shock',shot='keep',wait=0,off=True) if talk else None
    s.camto(X,CT-190,1.05);cross(s,'juice choco',X-w,X+w,1.7,.75);T('choco',"Bear!");s.wait(2.35);T('donut',"Why are we running?")
    cross(s,'juice choco donut',X+w,X-w,1.7,.5);s.wait(2.6)
    T('juice',"There's a bear.");cross(s,'choco juice donut chips',X-w,X+w,1.6,.4);s.wait(2.7);T('chips',"There's a bear?!")
    cross(s,'pop chips candy choco juice donut',X+w,X-w,1.5,.3);s.wait(2.9)
    if talk:
        for n in('corn','cookie','phoneback'):s.A[n].vis.to(s.t,False)
        p=s.A['phoneback'];p.vis.to(s.t+.5,True);p.x.to(s.t+.49,X-w-140.);p.x.to(s.t+.5,X+w-100.,1.8,'lin');p.z.to(s.t,3);p.vis.to(s.t+2.3,False);s.fc('corn cookie','joy')
        for i in range(8):p.hops.append((s.t+.5+i*.22,.22,26))
        cross(s,'juice choco pop donut chips candy'.replace('juice','cookie corn juice') if 0 else 'corn cookie',X-w,X+w,1.8,.35);T('corn',"Keep rolling! This is the good part!");s.wait(2.4)
def mC():
    s=start('chase','4:44',19,'sneak');X=2500;s.add('corn',2960,CT);s.add('phoneback',3090,CT,z=-1);s.add('cookie',3200,CT);s.add('juice',2250,CT);s.wear('hatw','juice',150,z=2);s.add('choco',2050,CT);s.wear('hatb','choco',165,z=2);s.add('candy',2560,CT);s.add('chips',2700,CT);s.look('juice choco candy chips cookie','corn')
    s.camto(2600,CT-320,.85);s.camto(2580,CT-200,1.0,3.);s.card('PART SIX',"THE CHASE",2.6);s.wait(2.8)
    s.say('corn',"New rule! If it goes wrong, we keep it!",'joy',shot='cu');s.say('chips',"I've been training for this my whole life.",'plead',shot='cu',g=.3);s.say('corn',"The villain chases the hero across the wild frontier.",'effort',shot='corn cookie');s.say('juice',"That's a toaster.",'neutral',shot='juice choco',g=.3);s.say('corn',"The wild toaster!",'joy',shot='cu',g=.3)
    s.camto(2272,CT-250,1.35);s.look('juice choco',(2272,-1300));s.wait(.3);s.say('gummy',"Don't mind me. I'm in the toaster.",off=True,g=.3);s.say('choco',"Why are you in the toaster?",'worry',shot='juice choco');s.say('gummy',"For later.",off=True,g=.6)
    s.A['candy'].vis.to(s.t,False);s.A['chips'].vis.to(s.t,False);s.say('corn',"And, chase!",'effort',shot='cu',g=.05);s.film.to(s.t,'rec');s.sfx('clap',.8);s.camto(2300,CT-160,1.25);s.fc('juice','neutral');s.fc('choco','angry');s.go('juice',2560,1.5,wait=0,hop=14);s.go('choco',2230,1.8,wait=0,hop=8);s.wait(1.6);s.say('corn',"Faster!",off=True,g=.2);s.say('choco',"This is fast. I'm short a corner.",'worry',shot='cu',g=.3);s.film.to(s.t,None)
    s.fc('corn','worry');s.say('corn',"He needs something to run from.",'worry',shot='cu',g=.3);s.fc('chips','effort');s.A['chips'].x.to(s.t,1880.);s.A['chips'].vis.to(s.t,True);s.A['choco'].x.to(s.t,2130.);s.camto(2020,CT-160,1.6);s.look('choco',(2700,CT));s.look('chips','choco');s.music('stop');s.wait(.7);s.sfx('rustle',1.6,dur=.7);s.shk('chips',.6,9);s.wait(.3);s.fc('choco','shock');s.jump('choco',2170,CT,.5,260,wait=1);s.say('choco',"Bear!",'shock',shot='cu',g=.05)
    s.film.to(s.t,'rec');s.music('chase');s.add('donut',1700,CT);s.add('pop',1700,CT);s.fc('juice choco donut chips pop candy','shock');s.A['corn'].vis.to(s.t,False);s.A['cookie'].vis.to(s.t,False);s.A['phoneback'].vis.to(s.t,False);chase_run(s,talk=True)
    s.film.to(s.t,None);s.fc('candy','worry');s.A['candy'].vis.to(s.t,True);s.A['candy'].x.to(s.t,2500.);s.A['candy'].yaw.to(s.t,0.);s.say('candy',"Why am I running? I'm the schedule!",'shock',shot='cu',g=.2);s.batt.to(s.t,9);s.clock.to(s.t,'5:08');s.sfx('beep',.4)
    s.say('corn',"Don't stop! Toaster! Now!",off=True,g=.05);s.film.to(s.t,'rec');launch(s);s.wait(.9)
    s.music('stop');s.film.to(s.t,None);s.wait(.6)
    s.A['corn'].vis.to(s.t,True);s.A['corn'].x.to(s.t,2830.);s.A['cookie'].vis.to(s.t,True);s.A['cookie'].x.to(s.t,2970.);s.look('corn cookie',(2450,CT));s.cu('corn');s.fc('corn','shock');s.wait(.7);s.sfx('ding',.6);s.say('mic',"Sorry. That one just slipped out.",'smug',shot='keep',off=True,g=.4);s.music('warm');s.say('corn',"That was perfect.",'plead',shot='corn cookie',g=.3)
    s.cu('candy');s.fc('candy','effort');s.shk('candy',1.4,4);s.wait(1.);s.fc('candy','joy');ha(s,'candy',0,1.);s.hop('candy',4,50,.3);s.fc('gummy donut pop chips','shock');s.look('gummy donut pop chips juice choco','candy');s.say('gummy',"Is Candy laughing?",'shock',shot='gummy juice');s.say('candy',"We're forty minutes behind! And I don't care!",'joy',shot='cu',g=.3);s.fc('gummy donut pop chips juice choco','joy');laugh(s);s.camto(2470,CT-170,1.1);s.all('gummy donut pop chips juice'.split(),4,50);s.wait(1.8)
    s.batt.to(s.t,4);s.sfx('beep',.6);s.fc('candy','worry');s.say('candy',"All right. I care a little bit.",'worry',shot='cu',g=.4);return fin(s)
def launch(s):
    'Gummy leaves the toaster and lands on the villain; everybody ends in a heap'
    s.music('stop')
    for n,x in(('juice',2520),('choco',2400),('donut',2660),('chips',2790),('pop',2900)):
        a=s.A[n];a.vis.to(s.t,True);a.x.to(s.t,float(x));a.yaw.to(s.t,0.);s.fc(n,'worry');a.hops.append((s.t,.01,0))
    s.look('juice choco donut chips','toastspot' if 'toastspot' in s.A else (2272,-1300));s.camto(2400,CT-300,1.05);s.wait(.7);s.sfx('kachunk',1.);s.sfx('ding',.5)
    g=s.add('gummy',2272,-1200,z=6) if 'gummy' not in s.A else s.A['gummy'];g.vis.to(s.t,True);g.pin.to(s.t,None);g.x.to(s.t,2272.);g.y.to(s.t,-1200.);g.rot.to(s.t,0.);s.fc('gummy','joy');s.jump('gummy',2400,CT-150,1.15,430,wait=0,rot=720,sfx='whoosh');s.fc('juice choco donut chips pop','shock');s.wait(1.15);s.sfx('bonk',1.);s.quake(.4,18);g.rot.to(s.t,0.);s.fc('gummy','smug')
    c=s.A['choco'];c.rot.to(s.t,18.,.3);c.x.to(s.t,2455.,.25);g.y.to(s.t,CT,.35,'in_');g.x.to(s.t,2310.,.35)
    for i,(n,r) in enumerate((('juice',14.),('donut',35.),('chips',-16.),('pop',12.))):s.A[n].rot.to(s.t+.15+i*.13,r,.25,'back');s.snd('thud',s.t+.2+i*.13,.5);s.A[n].x.to(s.t+.15+i*.13,s.A[n].x.at(s.t)+40,.25)
    for n in('juice','choco','donut','chips','pop'):s.A[n].rot.to(s.t+1.9,0.,.3)
# ---------------------------------------------------------------- credits
def credits():
    s=Stage('credits','',gap=0,lean=0,mood='party');s.hud.to(-1,False);s.lit.v0=0.;s.foot.to(-1,True);s.film.to(-1,'film')
    L=[('corn','DIRECTED BY','POPCORN','joy'),('cookie','ROLLING','COOKIE','dead'),('juice','THE COWBOY','JUICE BOX','neutral'),('choco','THE SHADOW IN THE SAND','CHOCO','smug'),('donut','CRYING','DONUT','sad'),('pop','THUNDER','POP','joy'),('chips','THE BEAR','CHIPS','worry'),('gummy','ALL STUNTS, EVEN THE BAD ONES','GUMMY','effort'),('candy','ON TIME (ALMOST)','CANDY','neutral')]
    for i,(n,a,b,f) in enumerate(L):
        x=2050+i*260;s.add(n,x,CT,z=1);s.fc(n,f);s.A[n].lock=True
    s.wear('hatw','juice',150,z=2);s.wear('hatb','choco',165,z=2)
    for i,(n,a,b,f) in enumerate(L):
        for m in s.A.values():m.vis.to(s.t,m.n in(n,{'juice':'hatw','choco':'hatb'}.get(n)) if hasattr(m,'n') else True)
        x=s.A[n].x.at(s.t);s.camto(x+230,CT-150,1.75);s.drift(1.05,2.6);s.hop(n,2,70,.4,wait=0);s.credit.append((s.t,2.7,a,b))
        if n=='donut':s.pt('tear',0,0,2,12,of='donut')
        if n=='chips':s.sfx('rustle',1.,.4,dur=.4)
        s.wait(2.7)
    for m in s.A.values():m.vis.to(s.t,False)
    s.dim.to(s.t,.9);s.credit.append((s.t,3.,'A GIANT, PLAYED BY','A VERY NICE HAND'));s.wait(3.);s.credit.append((s.t,3.2,'NO SNACKS WERE EATEN','DURING THIS MOVIE'));s.wait(3.2);return s
# ---------------------------------------------------------------- 4 storm
def m4():
    s=start('storm','3:15',30,'tense');stormset(s);r=s.A['sponge'];s.add('phoneback',2960,CT,z=2);s.add('cookie',2860,CT);s.add('corn',2720,CT,z=1);s.camto(3350,CT-330,.95);s.camto(3380,CT-230,1.15,3.);s.card('PART FOUR',"THE STORM",2.6);s.wait(2.8)
    s.add('juice',3330,CT);s.wear('hatw','juice',150,z=2);s.A['juice'].pin.to(-1,(r,0,-34));s.add('gummy',4180,CT);s.add('pop',3820,CT,z=1);s.add('tray',3840,CT-250,.7,z=-1);s.add('candy',4330,CT,z=1)
    s.say('corn',"The hero sails into the storm. The tap is the rain.",'joy',shot='corn cookie');s.say('juice',"I'm on a sponge.",'dead',shot='cu');s.say('corn',"You're on a raft!",'joy',shot='cu');s.say('juice',"It says dish soap on it.",'dead',shot='cu',g=.4)
    s.say('gummy',"I'm the wind.",'smug',shot='gummy dryer');s.say('candy',"There are three settings. Low, medium, and please don't.",'worry',shot='gummy candy');s.say('gummy',"What does please don't do?",'smug',shot='cu');s.say('candy',"Gummy.",'dead',shot='cu',g=.4)
    s.say('corn',"And, action!",'effort',shot='cu',g=.1);s.film.to(s.t,'rec');s.sfx('clap',.8);s.music('sneak');s.camto(3340,CT-230,1.5);s.pt('rain',3340,CT-330,60,40,w=180,h=420,end=21.5);s.sfx('rainy',.35,dur=8);bob(s,20);s.wait(1.4);s.say('juice',"Nice weather.",'neutral',shot='cu',g=.4);s.say('corn',"Thunder!",off=True,g=.1);s.camto(3830,CT-180,1.6);s.fc('pop','joy');s.hop('pop',1,160,.5,wait=0);s.wait(.25);s.sfx('thunder',1.);s.quake(.5,20);s.shk('tray',.6,10);s.wait(.7);s.say('pop',"I'm thunder! I'm actually thunder!",'joy',shot='cu')
    s.say('corn',"More wind!",off=True,g=.1);s.camto(4100,CT-170,1.6);s.fc('gummy','smug');s.look('gummy','dryer');s.wait(.3);s.say('gummy',"Please don't, it is.",'smug',shot='keep',g=.1);s.jump('gummy',4060,CT-60,.3,60);s.sfx('click',.9);s.wait(.25);s.music('chase');s.sfx('blower',.9,dur=11);s.shk('dryer',11,5);s.pt('wind',3900,CT-160,11,30,front=1);s.quake(11,6);s.fc('gummy candy pop corn cookie','shock')
    s.camto(3450,CT-250,1.05);s.fc('juice','worry');t=s.A['town'];t.rot.to(s.t,-32.,1.6);t.x.to(s.t,3250.,1.6);s.sfx('rainy',.6,dur=12);s.pt('rain',3340,CT-330,12,70,w=300,h=420,dx=-300)
    n=s.add('note',2760,CT-240,.8,z=5);s.wait(.7);s.say('candy',"The script! Get the script!",'shock',shot='keep',wait=0);s.wait(.4)
    for i in range(5):
        q=s.add(f'n{i}',2800+i*40,CT-200,.7,kind='note',z=5);q.x.to(s.t+i*.18,2100.+i*330,1.8,'out');q.y.to(s.t+i*.18,CT-560.-i*50,.8,'out');q.rot.to(s.t+i*.18,400.*(1 if i%2 else -1),2.2);q.y.to(s.t+i*.18+.85,CT+60.,1.5);q.vis.to(s.t+i*.18+2.4,False)
    n.x.to(s.t,3250.,1.4);n.y.to(s.t,CT-420.,.7,'out');n.y.to(s.t+.75,CT+70.,1.1,'in_');n.rot.to(s.t,-300.,1.8);n.clip=CT+22;s.camto(2900,CT-330,.85,.8);s.wait(2.4);s.cu('corn');s.fc('corn','shock');s.say('corn',"All nine pages!",'shock',shot='keep',g=.2)
    s.camto(3700,CT-220,1.15);g=s.A['gummy'];s.say('gummy',"I can't turn it off! It's stuck on please don't!",'shock',shot='keep',g=.1);g.rot.to(s.t,80.,.4);g.x.to(s.t,3560.,.9,'in_');g.y.to(s.t,CT-300.,.5,'out');g.y.to(s.t+.5,CT-150.,.4);s.sfx('whoosh',.8);s.wait(.9);g.z.to(s.t,0);s.camto(3420,CT-210,1.5);s.shk('gummy',6,7);s.say('gummy',"Help! I am a stunt!",'shock',shot='keep',g=.15);s.say('corn',"Somebody help! Forget the scene!",'shock',shot='cu',g=.1)
    s.camto(3420,CT-210,1.5);s.look('juice','gummy');s.fc('juice','neutral');s.wait(.5);s.say('juice',"Grab the straw.",'neutral',shot='cu',g=.2);s.frame('juice gummy',.9);g.x.to(s.t,3430.,.35);g.y.to(s.t,CT-40.,.35);g.rot.to(s.t,0.,.35);s.wait(.35);g.pin.to(s.t,(r,95,-30));s.sfx('squeak',.6);s.fc('gummy','plead');s.wait(.6);s.camto(3900,CT-170,1.35);s.look('pop','dryer');s.fc('pop candy','effort');s.jump('candy',4140,CT-20,.4,120);s.sfx('click',1.)
    s.t+=.05;tc=s.t;s.aud=[a if a[1] not in('blower','rainy') or a[0]+a[3].get('dur',0)<tc else (a[0],a[1],a[2],dict(a[3],dur=max(.3,tc-a[0]))) for a in s.aud]
    s.shake=[(q,min(d,tc-q),m) if m==6 else (q,d,m) for q,d,m in s.shake];s.A['dryer'].shk=[(q,min(d,tc-q),m) for q,d,m in s.A['dryer'].shk]
    s.part=[(a[0],a[1],a[2],a[3],min(a[4],tc-a[0]),a[5],{**a[6],'end':min(a[6].get('end',99),tc-a[0])}) if a[1] in('wind','rain') else a for a in s.part];s.music('stop');s.film.to(s.t,None);s.fc('pop candy','dead');s.wait(1.2)
    s.camto(3400,CT-190,1.3);s.fc('juice','neutral');s.sfx('drip',.5);s.wait(.9);s.sfx('drip',.5);s.say('gummy',"You saved me.",'plead',shot='juice gummy',g=.4);s.say('juice',"You were in my shot.",'neutral',shot='cu',g=.7);s.say('pop',"So, did we like the thunder?",'happy',shot='cu',g=.5);s.say('candy',"The thunder was the only thing that worked.",'dead',shot='candy pop',g=.5);s.clock.to(s.t,'3:58');s.batt.to(s.t,22)
    s.say('corn',"The script's gone. The town's gone.",'sad',shot='corn cookie');s.say('cookie',"And we're at twenty two percent.",'worry',shot='cu',g=.6);return fin(s)
# ---------------------------------------------------------------- 5 argument
def m5(F):
    s=start('argument','4:10',22,'tense');X=2200;order='candy gummy pop chips donut choco juice cookie'
    kit(s,order,X-60,140);s.add('corn',X-260,CT);s.add('phone',X+1010,CT,z=-3);s.screen.to(-1,'cam');s.fc(order+' corn','worry');s.camto(2560,CT-260,.85);s.camto(2520,CT-190,1.0,3.);s.card('PART FIVE',"THE ARGUMENT",2.6);s.wait(2.8)
    s.say('candy',"We stop. We dry off. We go home, before the alarm.",'angry',shot='candy gummy pop');s.say('gummy',"No! We start again from the beginning, with a bigger fan!",'effort',shot='cu');s.say('candy',"You were blown into a sink!",'shock',shot='cu');s.say('gummy',"By a medium sized fan!",'effort',shot='cu')
    s.say('pop',"Well, my thunder was perfect!",'angry',shot='cu');s.say('chips',"Nobody could hear your thunder over the screaming!",'angry',shot='chips pop');s.say('donut',"I was screaming on the inside!",'sad',shot='cu',g=.1);s.pt('tear',0,0,3,14,of='donut');s.say('choco',"I am missing a corner.",'dead',shot='cu',g=.2)
    s.camto(2520,CT-190,1.05);s.quake(1.6,5);s.fc(order,'angry');[s.A[n].hops.append((s.t+i*.13,.3,40)) for i,n in enumerate(order.split()*2)];s.say('gummy',"Bigger fan!",'angry',shot='keep',wait=0);s.wait(.25);s.say('candy',"Go home!",'angry',shot='keep',wait=0);s.wait(.25);s.say('pop',"Perfect thunder!",'angry',shot='keep',wait=0);s.wait(.3);s.say('chips',"Stop fizzing at me!",'angry',shot='keep',g=.2)
    s.music('stop');s.say('corn',"It was a silly idea.",'sad',shot='cu',g=.6);s.fc(order,'sad');s.look(order,'corn');s.frame('corn candy gummy pop');s.wait(.8);s.music('lonely');s.say('corn',"I just wanted to know what happens after the hand comes down. But maybe I'm not supposed to.",'sad',shot='cu',g=.5);s.look('corn',(1000,CT));s.camto(1900,CT-180,1.1);s.go('corn',1800,1.8,hop=10);s.look('corn',(1000,CT));s.wait(.9)
    s.camto(2520,CT-190,1.0);s.wait(1.2);s.say('mic',"I will say this. It was a very long pause. And I once waited nine minutes for a potato.",'neutral',shot='keep',off=True,g=.6)
    s.clock.to(s.t,'4:32');s.batt.to(s.t,19);s.cu('cookie');s.look('cookie','phone');s.say('cookie',"Um. I was still rolling.",'worry',shot='keep',g=.3);s.say('candy',"When?",'worry',shot='cu');s.say('cookie',"All of it. The whole time. Do you want to see?",'neutral',shot='cu',g=.4)
    s.go('cookie',X+1180,.6);s.look('cookie','phone');s.go('juice',X+820,.4,wait=0);s.look(order,'phone');t0=17.0;s.screen.to(s.t,(F,s.t-F.mark['cry']));s.sfx('blip',.5);s.camto(X+1010,CT-110,1.9);s.wait(.6);s.sfx('cry',.25,dur=2.2);s.wait(2.1);s.say('donut',"Is that my happy face?",'worry',shot='cu',g=.4);s.fc('pop','happy');s.say('pop',"That's your happy face!",'joy',shot='cu',g=.2);ha(s,'chips',0,.5)
    s.screen.to(s.t,(F,s.t-F.mark['melt']));s.camto(X+1010,CT-110,1.9);s.wait(.3);s.say('choco',"I am not. This is how I stand.",far=True,off=True,g=.4);s.cu('choco');s.fc('choco','shock');s.wait(.6);s.say('choco',"I really wasn't standing.",'happy',shot='keep',g=.2);ha(s,'gummy',0,.5);s.fc('chips gummy pop donut','joy')
    s.screen.to(s.t,(F,s.t-F.mark['stunt']));s.camto(X+1010,CT-110,1.9);s.say('gummy',"Help! I am a stunt!",far=True,off=True,g=.3);s.music('warm');s.camto(2700,CT-190,1.0);s.fc(order,'joy');laugh(s);[s.A[n].hops.append((s.t+i*.11+j*.4,.32,44)) for i,n in enumerate(order.split()) for j in range(5)];s.wait(2.6)
    s.cu('corn');s.fc('corn','worry');s.look('corn','candy');s.wait(.8);s.go('corn',1990,.9);s.say('corn',"That part's supposed to be sad.",'worry',shot='corn candy gummy');s.say('gummy',"It's the best thing I've ever seen!",'joy',shot='cu');s.go('corn',2030,.1,wait=0) ;s.say('juice',"Popcorn. It's funny.",'happy',shot='cu',g=.6);s.fc('corn','shock');s.cu('corn');s.wait(.7);s.say('corn',"It's a comedy?",'shock',shot='keep',g=.3);s.say('candy',"It's a comedy.",'happy',shot='cu',g=.3);s.music('party');s.say('corn',"It's a comedy!",'joy',shot='cu',g=.1);s.camto(2520,CT-190,1.0);s.all(('corn '+order).split(),2,80);s.wait(1.);s.say('candy',"Then we need more accidents. And we have nineteen percent.",'smug',shot='candy corn',g=.4);return fin(s)
# ---------------------------------------------------------------- 6 ending
def m6():
    s=start('ending','5:31',4,'sneak');c=crewshot(s);s.A['desert'].rot.v0=0.
    for n in c.split():s.A[n].lock=False;s.look(n,(3300,CT))
    p=s.add('phoneback',3330,CT,z=2);s.add('corn',3150,CT,z=3);s.look('corn',(3900,CT));s.camto(3700,CT-300,.9);s.camto(3700,CT-230,1.05,3.);s.card('PART SEVEN',"THE ENDING",2.6);s.wait(2.8)
    s.say('cookie',"Four percent. That's one more shot. Maybe.",'worry',shot='cu');s.say('candy',"So, how does it end?",'neutral',shot='cu',g=.4);s.look(c,'corn');s.camto(3250,CT-140,1.6);s.fc('corn','neutral');s.wait(.8);s.say('corn',"It ends... with...",'worry',shot='keep',g=.9);s.camto(3170,CT-130,2.2,1.5);s.fc('corn','shock');s.wait(.9);s.say('corn',"I don't know.",'sad',shot='keep',g=.4);s.say('corn',"I've never seen one.",'sad',shot='keep',g=.8)
    s.batt.to(s.t,3);s.sfx('beep',.4);s.say('pop',"It explodes! Movies explode!",'joy',shot='cu');s.say('choco',"The villain wins.",'smug',shot='cu');s.say('donut',"Everybody cries!",'joy',shot='cu');s.say('gummy',"I jump off something!",'effort',shot='cu');s.say('candy',"It finishes on time.",'neutral',shot='cu');s.say('chips',"Somebody learns something?",'worry',shot='cu',g=.4);s.say('juice',"They go home.",'neutral',shot='cu',g=.7)
    s.batt.to(s.t,2);s.sfx('beep',.5);s.music('hope');s.cu('corn');s.look('corn',(3900,CT));s.fc('corn','worry');s.wait(.8);s.camto(4030,CT-170,1.2);s.camto(4030,CT-170,1.35,3.5);s.fc(c,'neutral');s.look(c,'corn');s.wait(2.2);s.cu('corn');s.fc('corn','plead');s.wait(1.);s.say('corn',"Oh.",'plead',shot='keep',g=.6)
    s.go('corn',3190,.3);s.fc('corn','happy');s.say('juice',"What are you doing?",'worry',shot='juice choco donut');s.film.to(s.t,'rec');s.camto(4030,CT-170,1.3);s.drift(1.12,9)
    for n in c.split():s.A[n].lk.to(s.t,(0.,.05),.3);s.A[n].yaw.to(s.t,0.,.3);s.A[n].lock=True
    s.wait(.7);s.say('corn',"Stay like that.",off=True,g=.6);s.say('chips',"Like what?",'neutral',shot='keep',g=.6);s.say('corn',"Just like that.",off=True,g=1.);s.batt.to(s.t,1);s.fc(c,'happy');s.wait(1.2);s.film.to(s.t,None);s.say('corn',"This is the part I always miss.",'plead',shot='cu',g=1.2)
    # it dies
    s.music('stop');s.sfx('powerdown',.7);s.batt.to(s.t,0);f=s.add('phone',3330,CT,z=2);p.vis.to(s.t,False);s.screen.to(s.t,'low');s.camto(3330,CT-110,2.);s.wait(1.2)
    for n in c.split():s.A[n].lock=False
    s.fc(c+' corn','shock');s.say('cookie',"It died.",'shock',shot='cu',g=.4);s.say('donut',"Did it save?",'sad',shot='cu',g=.3);s.say('cookie',"I don't know! It has to be on when the alarm goes, or nobody will ever see it!",'shock',shot='cu');s.say('candy',"The charger. Behind the microwave!",'effort',shot='cu',g=.1)
    s.music('finale');s.clock.to(s.t,'5:51');g=s.add('plug',2960,CT-60,1.2,z=5);g.x.v0=2960.
    pull='gummy pop chips juice'
    for i,n in enumerate(pull.split()):s.A[n].x.to(s.t,3080.+i*130);s.A[n].z.to(s.t,4);s.look(n,(4000,CT))
    s.A['corn'].x.to(s.t,3750.);s.A['cookie'].x.to(s.t,3880.);s.A['candy'].x.to(s.t,4000.);s.A['donut'].x.to(s.t,4110.);s.A['choco'].x.to(s.t,4230.);f.x.to(s.t,3660.)
    s.camto(3280,CT-160,1.2);s.fc(pull,'effort');s.say('candy',"Pull!",off=True,g=.05)
    for i in range(4):
        g.x.to(s.t,2960.+(i+1)*75,.4,'back')
        for k,n in enumerate(pull.split()):s.A[n].x.to(s.t,3080.+k*130+(i+1)*75,.4,'back');s.A[n].rot.to(s.t,9.,.12);s.A[n].rot.to(s.t+.25,0.,.15)
        s.sfx('grunt',.5);s.sfx('squeak',.2);s.wait(.55)
    s.clock.to(s.t,'6:14');s.say('gummy',"It's stuck! The cable's too short!",'shock',shot='gummy pop chips');s.say('juice',"Then we move the phone.",'neutral',shot='cu',g=.2);rest='corn cookie candy donut choco';s.camto(3700,CT-160,1.15);s.fc(rest,'effort');s.look(rest,'phone')
    for i in range(3):
        f.x.to(s.t,3660.-(i+1)*50,.4,'back')
        for k,n in enumerate(rest.split()):s.A[n].x.to(s.t,3790.+k*125-(i+1)*50 if n!='corn' else 3790.-(i+1)*50,.4,'back')
        s.sfx('grunt',.5);s.sfx('scrape',.4,dur=.35);s.wait(.5)
    s.clock.to(s.t,'6:27');s.camto(3450,CT-120,1.7);s.wait(.2)
    for k,n in enumerate(pull.split()):s.A[n].x.to(s.t,2830.+k*110,.3)
    s.say('corn',"Almost! Almost!",'effort',shot='keep',g=.05,off=True);g.x.to(s.t,3370.,.35,'in_');g.y.to(s.t,CT-85.,.3);s.wait(.35);s.sfx('latch',1.);s.music('stop');s.wait(.9);s.screen.to(s.t,'charge');s.sfx('ding',.8);s.wait(.7);s.fc(c+' corn','joy');s.music('party');s.camto(3480,CT-170,1.05);s.all((c+' corn').split(),2,80);s.wait(1.)
    s.music('stop');s.clock.to(s.t,'6:29');s.batt.to(s.t,1);s.say('mic',"Everybody. One minute.",'shock',shot=None,off=True,g=.2);s.fc(c+' corn','shock');s.wait(.3);s.say('corn',"Hide!",'shock',shot='cu',g=.05);s.camto(3480,CT-200,.95);s.music('chase')
    for i,n in enumerate((c+' corn').split()):s.go(n,(4700 if s.A[n].x.at(s.t)>3500 else 1700)+rnd(i)*100,1.1,wait=0,hop=60)
    s.wait(1.);return fin(s)
# ---------------------------------------------------------------- 7 premiere
def m7a():
    s=Stage('morning','6:30',gap=0,lean=0);s.day.v0=1.;s.lit.v0=0.;s.foot.to(-1,True);s.hud.to(-1,False);s.add('mic',2680,-1000);s.mic.lock=True;s.fc('mic','smug');s.screen.to(-1,'alarm');s.add('phone',2120,CT);s.camto(2120,CT-120,2.);s.sfx('alarm',.5,dur=1.5);s.shk('phone',1.5,8);s.wait(1.5);s.screen.to(s.t,'lock')
    hid=['corn','cookie','donut','juice'];
    for i,n in enumerate(hid):s.add(n,3560+i*150,CT);s.look(n,(2100,CT),True)
    s.camto(3790,CT-150,1.35);s.fc(' '.join(hid),'worry');s.say('kid',"That's my cowboy! Can we watch it on the big screen?",off=True,g=.2);s.say('human',"Sure. Everybody sit down.",off=True,g=.4);s.fc('corn','shock');s.say('corn',"They're going to watch it.",'shock',shot='cu',g=.3);s.say('juice',"All of it?",'neutral',shot='cu',g=.5);s.fade.to(s.t-.2,1.,.4);s.wait(.4);return s
def m7b():
    s=Stage('after','6:41',gap=0,lean=0,mood='warm');s.fade.v0=1.;s.fade.to(0,0.,.8);s.day.v0=1.;s.lit.v0=0.;s.foot.to(-1,True);s.hud.to(-1,False);s.mclock=s.clock;s.add('mic',2680,-1000);s.mic.lock=True;s.fc('mic','sad');hid=['corn','cookie','donut','juice','choco','gummy']
    for i,n in enumerate(hid):s.add(n,3560+i*150,CT,z=i%2);s.look(n,(2100,CT),True)
    s.fc('corn','plead');s.fc('cookie donut juice choco gummy','happy');s.cu('corn');s.drift(1.1,6);s.wait(1.6);s.sfx('claps',.6,dur=3.);ha(s,'kid',0,.8);ha(s,'mum',.3,.5);s.say('kid',"Again! Play it again!",off=True,g=.4);s.pt('tear',0,0,5,20,of='corn');s.say('corn',"So that's what happens.",'plead',shot='keep',g=.7);s.look('cookie','corn');s.say('cookie',"What did you think?",'happy',shot='corn cookie');s.say('corn',"I liked the end.",'joy',shot='cu',g=1.)
    s.say('kid',"The bad guy was my favorite!",off=True,g=.4);s.cu('choco');s.fc('choco','shock');s.wait(.9);s.fc('choco','plead');s.say('choco',"They remembered me.",'plead',shot='keep',g=.7);s.say('kid',"Can I keep the cowboy? On my shelf? He doesn't have to be juice.",off=True,g=.5);s.cu('juice');s.fc('juice','shock');s.wait(.9);s.fc('juice','plead');s.say('juice',"I'm not scared right now.",'plead',shot='keep',g=.4);s.say('corn',"It's still the same face.",'happy',shot='corn juice',g=.8);s.say('mum',"Should I open the popcorn?",off=True,g=.2);s.music('stop');s.fc('corn cookie donut juice choco gummy','shock');s.camto(3850,CT-150,1.25);s.wait(.8);s.say('human',"No. Leave it. Let's save that one a seat for tonight.",off=True,g=.7);s.music('hope');s.cu('corn');s.fc('corn','plead');s.wait(1.4);s.fade.to(s.t,1.,.5);s.wait(.55)
    # that night
    s.fade.to(s.t,0.,.5);s.day.to(s.t,0.);s.hud.to(s.t,True);s.clock.to(s.t,'9:00');s.batt.to(s.t,100)
    for i,n in enumerate(ALL.split()):
        a=s.add(n,1960+i*130+(60 if i>0 else 0),CT,z=i%2) if n in('pop','chips','candy') else s.A[n];a.x.to(s.t,2120.+i*140);a.lock=True;a.lk.to(s.t,(-.6,.1));a.yaw.to(s.t,-20.);s.fc(n,'happy')
    s.add('phone',1880,CT,1.0,z=-2);s.screen.to(s.t,'off');s.camto(2560,CT-190,.95);s.drift(1.08,7);s.wait(1.);s.say('mic',"That night, everybody watched a movie. The whole thing. Nobody's hand came down.",'calm',off=True,g=.4)
    s.say('corn',"Now that was an ending.",'joy',shot='corn cookie donut',g=.5);s.say('gummy',"So when do we start the sequel?",'smug',shot='cu',g=.2);s.fc(ALL,'shock');s.camto(2560,CT-190,.95);s.wait(.7);s.say('candy',"No fans.",'dead',shot='cu',g=.3);s.say('gummy',"One fan.",'smug',shot='cu',g=.5);s.say('mic',"Two dings, by the way. That's my review.",'smug',shot='mic chips',g=.2);s.sfx('ding',.6);s.sfx('ding',.6,.45);s.wait(1.2)
    s.music('title');s.hud.to(s.t,False);s.fc(ALL,'joy');s.all(ALL.split(),2);s.camto(2500,-1150,.8);s.camto(2500,-1150,.72,6);s.card('Thanks for watching',"SNACK SHIFT",6.);s.wait(5.4);s.fade.to(s.t,1.,.6);s.wait(.7);return s
def build():
    F=thefilm();cap=lambda q:next(c[0] for c in F.caps if q in c[3]);F.mark=dict(cry=cap('never seen a hero')+3.2,melt=cap('so... warm')+1.2,stunt=cap('I am a stunt'))
    return [m0(F),m1(),m2(),mA(poster()),mV(),m3(),mK(),m4(),m5(F),mC(),m6(),m7a(),F,credits(),m7b()]
