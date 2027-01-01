s=open('/home/user/pd/make3.py').read()
a=s.index('\nV={')+1;b=s.index("V['build']['title']");c=s.index('for key in args:')
V4='''def sh(text,*t):return ('vo',text,[(q[0],q[1],q[2]) for q in t])
H=(400,200,480,520);HW=(280,150,720,560);CHU=(645,90,635,510);DS=(282,0,750,600);SK=(93,25,464,335);RV=(93,362,464,356);F=(0,0,1280,720);SC=(277,0,723,720);BN=(240,0,800,720);CAT=(0,0,320,196)
def E(ch,top,credit,prog,lines,title,desc,tags):return dict(ch=ch,top=top,credit=credit,prog=prog,segs=[sh(l,*x) for l,x in lines],title=title,desc=desc,tags=tags)
PR=[(45,MIN),(48,MAJ),(41,MAJ),(43,MAJ)]
def h(t,b=H):return ('heli',t,b)
def l(t,b=DS):return ('land',t,b)
def bn(t,b=F):return ('bennu',t,b)
def p(t):return ('puppy',t,CAT)
V={
'heli':E('Kitchen Physics','FLYING WITH\\\\NALMOST NO AIR','NASA JPL, Mars, April 19, 2021',PR,[
 ('That speck on the ground is a helicopter, and this is Mars.',[h(1,HW),h(6)]),
 ('Mars has air, but only about one percent as thick as ours.',[h(9,HW)]),
 ('A helicopter flies by pushing air down. Here there is almost nothing to push.',[h(12),h(14)]),
 ('So the blades spin about two thousand five hundred times a minute.',[h(15.5)]),
 ('Watch the ground.',[h(16.5)]),
 ('It is up. It is really flying.',[h(19),h(22)]),
 ('About three meters high, about the height of a basketball hoop.',[h(25,HW),h(28)]),
 ('Lower gravity helps too. Mars pulls less than half as hard as Earth.',[h(31),h(34,HW)]),
 ('And now, the landing.',[h(37),h(40)]),
 ('The whole first flight lasted under a minute. Now spot the speck again.',[h(43),h(2,HW)])],
 "How Do You Fly With Almost No Air? 🚁 #Shorts","Ingenuity's first flight on Mars, April 19, 2021, filmed by the Perseverance rover.\\n\\nFootage: NASA/JPL-Caltech. This video is not made or endorsed by NASA.",'mars,physics,helicopter,science,space'),
'land':E('Checkpoint Chaos','LAND ON MARS\\\\N4 LEVELS','NASA JPL, Perseverance onboard cameras',PR,[
 ('Land on Mars. Four levels, no retries.',[l(14,CHU),l(19,CHU)]),
 ('Level one. Open a parachute while still faster than sound.',[l(15.5,CHU),l(21,CHU)]),
 ('Pass.',[l(23,CHU)]),
 ('Level two. Find a safe spot, while the ground rushes up.',[l(70),l(90),l(110)]),
 ('Craters, cliffs, and sand traps. One bad pick and it is over.',[l(128),l(137),l(150)]),
 ('Level three. A rocket pack lowers the rover on cables.',[l(172,SK),l(177,RV)]),
 ('No human can steer it. The radio delay is too long.',[l(179,SK),l(181,RV)]),
 ('Level four. Touch down, cut the cables, and get away.',[l(178,RV),l(182,SK)]),
 ('Did it clear the final level?',[l(183,RV)]),
 ('Listen to the room.',[l(188,F)]),
 ('All four, first try. Now would you press start on',[l(191,F),l(193,F)])],
 "Landing On Mars Has 4 Levels And No Retries 🪂 #Shorts","Perseverance landed on Mars on February 18, 2021. These are its onboard camera views.\\n\\nFootage: NASA/JPL-Caltech. This video is not made or endorsed by NASA.",'mars,landing,levels,nasa,space'),
'tag':E('The Minute Brief','IT TAPPED\\\\NAN ASTEROID','NASA Goddard, parts are artist concept',PR,[
 ('This spacecraft reached out and tapped an asteroid.',[bn(18.5),bn(23,SC)]),
 ('The date was October twentieth, two thousand twenty.',[bn(12,F),bn(15,F)]),
 ('The target was Bennu, a pile of dark rubble in space.',[bn(2,BN),bn(8,BN)]),
 ('The mission is called OSIRIS REx, and the move was called touch and go.',[bn(12,F),bn(19.5)]),
 ('The arm met the surface.',[bn(25,SC)]),
 ('Then a burst of gas threw rocks everywhere.',[bn(28,SC),bn(31,SC),bn(33,SC)]),
 ('The team waited for the signal. Then this happened.',[bn(36),bn(39)]),
 ('Three years later, a capsule brought the sample back to Earth.',[bn(41),bn(46)]),
 ('Scientists now study those grains in laboratories.',[bn(23,SC),bn(6,BN)]),
 ('That is your brief. A robot grabbed a piece of an asteroid, then',[bn(50),bn(54,BN)])],
 "The Day A Spacecraft Tapped An Asteroid ☄️ #Shorts","On October 20, 2020, NASA's OSIRIS-REx touched asteroid Bennu to collect a sample, which reached Earth in September 2023. Some shots are artist concept, as labeled.\\n\\nFootage: NASA Goddard. This video is not made or endorsed by NASA.",'news,asteroid,nasa,space,science'),
'cat':E('Clip Court','WHO SCARED\\\\NTHE CAT?','Internet Archive, public domain clip',PR,[
 ('Court is in session. A cat vanished, and there is a suspect.',[p(1),p(5)]),
 ('Here is the cat, sitting calmly at the window.',[p(3),p(8)]),
 ('First, something furry sweeps right over the camera.',[p(14.4),p(15)]),
 ('The cat stays put. Note that for the record.',[p(16.3),p(18)]),
 ('Then big legs walk through, on our side of the glass.',[p(20.1),p(20.8)]),
 ('And when the view clears, the cat is gone.',[p(25),p(27)]),
 ('Look closely. The sliding door has moved, too.',[p(22.6),p(23.6)]),
 ('Much later, a big dog appears outside. Looks guilty, right?',[p(39),p(41)]),
 ('But by then, the cat had been gone for a long while.',[p(28),p(32)]),
 ('And at the key moment, the legs blocked the camera.',[p(20.3),p(21)]),
 ('Verdict: not proven. Who is your suspect? Replay',[p(43),p(1.5)])],
 "Who Scared The Cat? Check The Timeline 🐈⚖️ #Shorts","A short clip marked public domain on the Internet Archive. The camera is blocked at the key moment, so the verdict is open.",'cat,dog,mystery,verdict,funny'),
}
'''
s=s[:a]+V4+s[c:]
s=s.replace("S_['desc']+' Narration is a computer voice.\\n'","S_['desc']+' Narration is a computer voice.\\n'")
exec(s)
