s=open('/home/user/pd/make3.py').read()
i=s.index('\nV={')+1;j=s.index('for key in args:')
head,tail=s[:i],s[j:]
exec(head)
def vo(text,src,*t):
    return ('vo',text,[(src,a,b) for a,b in t])
def clip(src,a,b,cp,box):return ('clip',src,a,b,cp,box)
def O(x,y,w=860,h=760):return (x,y,w,h)
K=(8,0,622,478);N=(650,0,622,478);F=(0,0,320,240);C=(6,6,308,228)
def B(x,y,w,h):return (x,y,w,h)
K=B(4,4,312,232)
V={
'capsule':dict(ch='Checkpoint Chaos',top='LAST LEVEL:\\nPARK IT',credit='NASA, Artemis I recovery',prog=[(45,MIN),(41,MAJ),(43,MAJ),(40,MIN)],segs=[
 vo('Final level. Park a space capsule inside a ship, in the open ocean.','ship',(36,B(340,150,600,500)),(57,B(320,80,640,560))),
 vo('Level one. Small boats have to reach it while it bobs on the waves.','ship',(12,B(0,0,1280,720)),(17,B(280,180,720,450))),
 vo('Level two. Get lines on it, and steer it toward the back of the ship.','ship',(20,B(280,180,720,450)),(32,B(0,0,1280,720))),
 vo('The back of the ship is flooded on purpose, so the capsule can float right in.','ship',(50,B(0,0,1280,720)),(60,B(440,120,800,600))),
 vo('Easy now. One big wave and it swings.','ship',(64,B(400,100,880,600)),(66,B(400,100,880,600))),
 vo('Line it up over the yellow cradle.','ship',(70,B(280,0,720,720)),(74,B(100,80,900,600))),
vo('Everything has to be slow and exact, because that capsule has just been to space.','ship',(72,B(100,80,900,600)),(38,B(340,150,600,500))),
  vo('Then the water drains, and it settles. Level complete. How many tries would you need?','ship',(76,B(100,80,900,600)),(79,B(280,0,720,720)),(83,B(280,0,720,720)))],
 title="Final Level: Park A Space Capsule Inside A Ship 🚢 #Shorts",tags='space,nasa,artemis,recovery,ocean',desc="Recovery of the uncrewed Artemis I Orion capsule into a ship's flooded deck. Footage: NASA. Not endorsed by NASA."),
'launch':dict(ch='The Minute Brief',top='THE DAY PEOPLE\\nLEFT FOR THE MOON',credit='NASA, April 1, 2026',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('Four astronauts are sitting on top of that orange rocket.','launch',(12,B(270,0,540,608)),(21,B(270,0,540,608))),
 vo('It is April first, twenty twenty six. This is Artemis Two, leaving Florida.','launch',(24,B(270,0,540,608)),(32,B(200,0,680,608))),
 vo('Liftoff. The first crewed flight of the Artemis program, headed around the Moon.','launch',(40,B(270,0,540,608)),(47,B(270,0,540,608)),(54,B(270,0,540,608))),
 vo('The crew: Reid Wiseman, Victor Glover, Christina Koch, and Jeremy Hansen of Canada.','launch',(60,B(270,0,540,608)),(70,B(0,0,1080,608))),
 vo('Seconds later, the launch pad disappears inside its own cloud.','launch',(110,B(0,0,1080,608)),(160,B(0,0,1080,608))),
 vo('Minutes on, the tower slowly shows up again.','launch',(270,B(0,0,1080,608)),(300,B(0,0,1080,608))),
 vo('And far above, there they go. A trip of about ten days, around the Moon and back.','launch',(318,B(200,0,680,608)),(345,B(200,0,680,608)))],
 title="The Day Four People Left For The Moon 🚀 #Shorts",tags='artemis,nasa,launch,moon,rocket',desc="The Artemis II launch from Kennedy Space Center on April 1, 2026, in slow motion. Footage: NASA. Not endorsed by NASA."),
'cover':dict(ch='Orbit Repair Live',top='THE PART THAT\\nMUST COME OFF',credit='NASA, Orion jettison test, 2024',prog=[(43,MAJ),(48,MAJ),(45,MIN),(41,MAJ)],segs=[
 vo('If this lid does not come off, the parachutes cannot come out.','fbc',(21,B(340,0,640,640)),(25,B(340,0,640,640))),
 vo('This is the top cover of the Orion spacecraft, tested on the ground in Ohio.','fbc',(57,B(240,0,800,640)),(60,B(240,0,800,640))),
 vo('Now the same kind of test, filmed at four thousand frames every second.','fbc',(15.5,B(340,0,640,640)),(18,B(340,0,640,640))),
 vo('Watch. It fires, and the cover leaps away.','fbc',(20,B(340,0,640,640)),(23,B(340,0,640,640))),
 vo('It flies up into a waiting net.','fbc',(26,B(340,0,640,640)),(29,B(340,0,640,640)),(32,B(340,0,640,640))),
 vo('Only the straps are left waving. In flight, this happens right before the parachutes.','fbc',(39,B(340,0,640,640)),(46,B(340,0,640,640)),(51,B(340,0,640,640))),
vo('Slow footage lets engineers check every strap, every edge and every wobble afterwards.','fbc',(43,B(340,0,640,640)),(49,B(340,0,640,640))),
  vo('One small step that has to work every single time. Would you trust it?','fbc',(23,B(340,0,640,640)),(61,B(240,0,800,640)))],
 title="If This Lid Gets Stuck, No Parachutes 🪂 #Shorts",tags='nasa,orion,engineering,slowmotion,parachute',desc="The Forward Bay Cover jettison test on the Orion environmental test article at NASA's Neil Armstrong Test Facility, November 2024. Footage: NASA. Not endorsed by NASA."),
'suckers':dict(ch='Reef Riddles',top='HOW MANY\\nSUCKERS?',credit='NOAA Ocean Exploration',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('Here is your challenge. How many suckers are on that one curled arm?','suck',(17,B(640,250,600,470)),(20,B(640,250,600,470))),
 vo('First, say hello. Look at that eye.','suck',(6,B(200,0,900,720)),(9,B(200,0,900,720))),
 vo('That tube under the eye is the siphon. It pushes water out.','suck',(10,B(280,120,700,560)),(11,B(280,120,700,560))),
 vo('Now count. Ten? Twenty? More? You have five seconds.','suck',(22,B(640,250,600,470)),(25,B(640,250,600,470))),
 vo('Every cup can grip on its own. They help it hold on, and taste what it touches.','suck',(27,B(0,200,560,440)),(30,B(100,100,1100,620))),
 vo('This one lives about two miles down, in the Gulf of Alaska.','suck',(34,B(100,80,960,620)),(37,B(300,100,680,520))),
vo('Hint. Do not just count the big ones. They get tiny toward the tip, and that is where most people lose track.','suck',(21,B(640,250,600,470)),(24,B(640,250,600,470)),(28,B(640,250,600,470))),
  vo('So what is your count? Rewind and check it.','suck',(39,B(300,100,680,520)),(19,B(640,250,600,470)))],
 title="Count The Suckers On This Octopus Arm 🐙 #Shorts",tags='octopus,count,puzzle,deepsea,noaa',desc="A Muusoctopus on the Kodiak-Bowie Seamount Chain, Gulf of Alaska, at 3,180 meters. Footage: NOAA Ocean Exploration, 2023. Not endorsed by NOAA."),
'house':dict(ch='Worth a Watch',top='A SMART HOUSE\\nIN 1922',credit='The Electric House, 1922, public domain',prog=[(43,MAJ),(48,MAJ),(45,MIN),(41,MAJ)],segs=[
 vo('Over a hundred years ago, Buster Keaton built a smart house. It went badly.','keaton',(252,K),(257,K)),
 vo('The story: he gets hired to wire up a family home with electric gadgets.','keaton',(246,K),(263,K)),
 vo('Stairs that move by themselves. In nineteen twenty two, that is a showstopper.','keaton',(300,K),(305,K),(311,K)),
 vo('A bed that folds itself into the wall.','keaton',(282,K),(288,K)),
 vo('A pool table that sets itself up.','keaton',(412,K),(450,K),(461,K)),
 vo('And dinner, delivered by toy train, straight from the kitchen.','keaton',(510,K),(533,K),(540,K)),
 vo('Of course, somebody wants revenge, and he knows where the wires are.','keaton',(750,K),(755,K)),
 vo('Which gadget would you install first? Worth a watch.','keaton',(551,K),(316,K))],
 title="Buster Keaton Built A Smart House In 1922 🏠⚡ #Shorts",tags='busterkeaton,silentfilm,comedy,classicfilm,1922',desc="Buster Keaton in The Electric House (1922). Narrated review. Footage from a copy marked public domain on the Internet Archive."),
}
exec(tail)
