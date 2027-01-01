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
H=B(300,320,1300,760);A=B(460,0,1100,1080);D=B(300,200,1350,880);W=B(500,200,1420,880);S=B(0,0,1280,720);P=B(240,0,800,720)
V={
'gloves':dict(ch='Kitchen Physics',top='WHY WON\'T IT\\NFALL OFF?',credit='NASA, International Space Station',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('Her hands are wearing gloves made of water. Nothing is holding them on.','water',(229,H),(232,H)),
 vo('She starts with a dry towel and a bag of water.','water',(190,A),(200,A)),
 vo('On the space station, the water does not pour. It soaks in and stays.','water',(206,A),(212,A)),
 vo('Then she wrings it out. On Earth, this would splash into the sink.','water',(217,B(200,0,1400,1080)),(219.5,B(200,0,1400,1080))),
 vo('Up here it clings to her skin, because water sticks to surfaces.','water',(228.6,H),(231,H)),
 vo('And it sticks to itself. That pull is called cohesion.','water',(233,H),(235,H)),
vo('On Earth the weight wins, so it drips off. Up here there is no drip to win.','water',(231,H),(235,H)),
  vo('Gravity usually hides how strong it is. Would you try it?','water',(229,H),(232,H))],
 title="Why Won't This Water Fall Off Her Hands? 💧 #Shorts",tags='water,space,physics,cohesion,nasa',desc="Water behaving on the International Space Station. Footage: NASA STEMonstrations, Properties of Water. Not endorsed by NASA."),
'deluge':dict(ch='Vertical Replay',top='WHAT IS ABOUT\\nTO HAPPEN?',credit='NASA, Artemis II water flow test',prog=[(45,MIN),(41,MAJ),(43,MAJ),(40,MIN)],segs=[
 vo('This is a launch pad. No rocket. Guess what happens next.','deluge',(6,D),(9,D)),
 vo('Lock in your answer before this starts pouring.','deluge',(11,D),(14,D)),
 vo('Here it comes. Water, and a ridiculous amount of it.','deluge',(17,D),(20,D)),
 vo('Replay that. The whole platform is turning into a waterfall, with a rainbow on the side.','deluge',(22,D),(27,D),(30,D)),
 vo('This is not a leak. At launch, the engines make brutal noise, heat and pressure.','deluge',(33,D),(36,D)),
 vo('The flood is there to soak up the punch and protect the pad.','deluge',(40,D),(47,D)),
vo('Watch it keep pouring even after the big burst. That is a lot of water to move in under a minute.','deluge',(40,D),(55,D),(47,D)),
  vo('So, did you call it?','deluge',(27,D))],
 title="Why Does NASA Flood Its Own Launch Pad? 🌊 #Shorts",tags='nasa,launchpad,artemis,engineering,water',desc="A water flow test of the ignition overpressure and sound protection system at Launch Pad 39B for Artemis II. Footage: NASA. Not endorsed by NASA."),
'taxi':dict(ch='Bend Review',top='THEY DROPPED\\nIT ON PURPOSE',credit='NASA Langley drop test, 2025',prog=[(43,MAJ),(48,MAJ),(45,MIN),(41,MAJ)],segs=[
 vo('This is a full size air taxi cabin, and it is about to be dropped.','taxi',(70,B(200,0,1500,1080)),(72.5,B(200,0,1500,1080))),
 vo('Those are crash test dummies in the seats. No people.','taxi',(99,B(200,0,1300,1080)),(60,B(600,0,1320,1080))),
 vo('Your call. Does it bounce, slide, or crumple?','taxi',(76,W),(78,W)),
 vo('Watch.','taxi',(80.2,W)),
 clip('taxi',80.6,83.4,[],W),
 vo('From the front, you can see it hit and settle.','taxi',(92.5,B(480,200,1300,880)),(94,B(480,200,1300,880))),
 vo('Why break a good aircraft? To learn which materials soak up the hit.','taxi',(40,B(300,0,1400,1080)),(60,B(600,0,1320,1080))),
vo('Every camera and sensor is there to record how the structure takes that single hit.','taxi',(94,B(480,200,1300,880)),(22,B(0,0,1920,1080))),
  vo('That data helps design safer air taxis. Would you ride in one?','taxi',(100,B(200,0,1300,1080)),(73,B(200,0,1500,1080)))],
 title="NASA Dropped An Air Taxi On Purpose 💥 #Shorts",tags='nasa,airtaxi,crashtest,engineering,aviation',desc="A full-scale air taxi style cabin with crash test dummies is drop tested at NASA Langley's Landing and Impact Research Facility. Footage: NASA. Not endorsed by NASA."),
'ghost':dict(ch='Reef Riddles',top='HOW DEEP\\nDOES IT LIVE?',credit='NOAA Ocean Exploration',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('A ghost white octopus with huge dark eyes. How deep do you think it lives?','ghost',(10,S),(14,S)),
 vo('A. The height of a skyscraper. B. Half a mile. C. Well over a mile.','ghost',(6.5,B(100,0,1000,720)),(17,S),(20,S)),
 vo('Lock it in. It is coming in for a closer look.','ghost',(22,S),(24,S)),
 vo('Now it turns, and spreads its arms like a star.','ghost',(29,P),(33,P)),
 vo('The answer is C. This one was filmed two thousand eight hundred meters down.','ghost',(38,B(200,180,800,540)),(44,B(200,180,800,540))),
 vo('That is about one point seven miles, off Alaska.','ghost',(50,B(240,140,800,540))),
vo('Down there it is near freezing and completely dark, apart from the lights on the robot.','ghost',(36,B(200,120,800,540)),(48,B(220,150,800,540))),
  vo('Even scientists were not sure what it was doing. What is your guess?','ghost',(30,P),(54,B(280,160,800,540)))],
 title="How Deep Does This Ghost Octopus Live? 👻🐙 #Shorts",tags='octopus,deepsea,ocean,riddle,noaa',desc="A Muusoctopus seen at 2,806 meters southeast of Unalaska, Alaska. Footage: NOAA Ocean Exploration, Seascape Alaska 3 expedition. Not endorsed by NOAA."),
}
exec(tail)
