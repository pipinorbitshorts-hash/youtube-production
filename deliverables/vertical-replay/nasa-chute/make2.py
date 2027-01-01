import sys
args=sys.argv[1:];sys.argv=['x']
s=open('make.py').read();head=s[:s.index('V={')];tail=s[s.index('def ts'):]
tail=tail.replace("overlay=0:{max(480,960-fh//2)}","overlay=0:{max(480,960-fh//2) if fh<1300 else (1920-fh)//2}")
CH=(452,0,376,624);POOL=(200,0,720,415);HD=(0,0,1280,720);MID=(160,0,960,720);UW=(100,0,880,608);GM=(200,0,880,720)
def E(ch,top,prog,lines,title,desc,tags,credit):return dict(ch=ch,top=top,prog=prog,lines=lines,title=title,desc=desc+"\n\nFootage: NASA. Narration is a computer voice. This video is not made or endorsed by NASA.",tags=tags,credit=credit)
PR=[(45,[0,3,7]),(41,[0,4,7]),(48,[0,4,7]),(43,[0,4,7])]
def c(t,box):return (t[0],t[1],box)
V={
'chute':E('Vertical Replay','WILL IT\\NSTAY UP?',PR,[
 ('A helicopter lets go of a space capsule.',[('chute',0.3,CH),('chute',3.0,CH)]),
 ('This is a test, and nobody is inside.',[('chute',6.0,CH)]),
 ('It is tumbling, low to the ground. That is on purpose.',[('chute',9.0,CH),('chute',15.0,CH)]),
 ('Small parachutes come out first, to steady it.',[('chute',21.0,CH),('chute',24.0,CH)]),
 ('Then the big ones stretch out, still closed.',[('chute',27.0,CH),('chute',33.0,CH)]),
 ('Do they all open? Call it now.',[('chute',36.0,CH)]),
 ('Three. Two. One.',[('chute',39.0,CH),('chute',42.0,CH)]),
 ('Four orange and white parachutes, all full of air.',[('chute',45.0,CH),('chute',54.0,CH)]),
 ('The capsule drifts down toward the desert.',[('chute',66.0,CH),('chute',74.0,CH)]),
 ('Engineers use drops like this to check their parachute math.',[('chute',78.0,CH),('chute',82.0,CH)]),
 ('Nobody is on board today. Later, people ride in capsules like this.',[('chute',69.0,CH),('chute',72.0,CH)]),
 ('Touchdown. Now watch it again from the moment',[('chute',84.0,CH),('chute',86.0,CH)])],
 "Do All The Parachutes Open? Call It 🪂 #Shorts","A SpaceX Crew Dragon parachute development test from 2019. A helicopter drops a test capsule to simulate a low altitude abort.",'spacex,nasa,parachute,test,space','NASA and SpaceX'),
'robots':E('Vertical Replay','WHICH ROBOT\\NDO YOU TRUST?',PR,[
 ('Pick one robot to dig on the Moon. Just one.',[('dig',52.5,MID),('dig',72,MID)]),
 ('Number one. Four wheels and a row of yellow scoops.',[('dig',55,MID),('dig',53,MID)]),
 ('Number two. A metal hopper on blue wheels.',[('dig',60.8,MID),('dig',62,MID)]),
 ('Number three. Tank tracks, and a long digging arm.',[('dig',101,MID),('dig',72.5,MID)]),
 ('Number four. Big spoked wheels made of metal.',[('dig',198,MID),('dig',196.5,MID)]),
 ('Students built these for a NASA robot mining contest.',[('dig',172,MID),('dig',213,MID)]),
 ('Before they run, teams check wires and measure every side.',[('dig',157,MID),('dig',176,MID)]),
 ('Then the robot has to work in fake moon dirt.',[('dig',38,MID),('dig',42,MID)]),
 ('Each robot is a different answer to the same problem.',[('dig',110,MID),('dig',191,MID)]),
 ('So lock in your number, and look at them again.',[('dig',244,MID),('dig',51,MID)]),
 ('Which one',[('dig',101.5,MID)])],
 "Pick ONE Robot To Dig On The Moon 🤖 #Shorts","Student built robots at NASA's Lunabotics mining competition in 2022. No winner is shown or claimed here.",'nasa,robots,moon,engineering,students','NASA Lunabotics, 2022'),
'dive':E('Checkpoint Chaos','MOON LEVEL\\nUNDERWATER',PR,[
 ('Level one. Put on a space suit and jump in a pool.',[('dive',246,POOL),('dive',243,POOL)]),
 ('Divers balance you until you weigh what you would on the Moon.',[('dive',342,UW),('dive',258,POOL)]),
 ('Level two. Use your tools without dropping them.',[('dive',272,UW),('dive',292,UW)]),
 ('Level three. Pick up rocks in thick gloves.',[('dive',354,UW),('dive',368,UW)]),
 ('Boss level. Fall down, and get back up.',[('dive',402,UW),('dive',404,UW)]),
 ('Pass or fail? Make your call.',[('dive',400,UW)]),
 ('They practice getting up alone, and with a partner.',[('dive',393,UW),('dive',405,UW)]),
 ('Bonus level. Push a cart across the ground.',[('dive',474,UW),('dive',483,UW)]),
 ('Last one. Ride the elevator, like on a real lander.',[('dive',519,(260,0,640,400)),('dive',522,(260,0,640,400))]),
 ('Training in water lets them practice before anyone goes.',[('dive',435,UW),('dive',558,UW)]),
 ('Clear all that, and you go back to',[('dive',246,POOL)])],
 "Astronaut Moon Training Has LEVELS 🌕 #Shorts","NASA spacewalk training in a giant pool, where divers adjust the suits to one sixth gravity to practice moonwalking.",'nasa,astronaut,moon,training,levels','NASA'),
'turtle':E('The Minute Brief','TURTLES TOOK\\nA PLANE',PR,[
 ('These passengers flew to Florida, and they are sea turtles.',[('turtle',25,HD),('turtle',30,HD)]),
 ('Here is what happened, on February twenty sixth, two thousand twenty one.',[('turtle',8,HD),('turtle',19,HD)]),
 ('Cold water up north had left them stunned, and unable to swim well.',[('turtle',58,HD),('turtle',36,HD)]),
 ('Aquariums took them in and nursed them back.',[('turtle',52,HD),('turtle',69,HD)]),
 ('Then a volunteer flight group flew them south, to warmer water.',[('turtle',10,HD),('turtle',75,HD)]),
 ('Crews drove the boxes to a beach near Kennedy Space Center.',[('turtle',84,HD),('turtle',99,HD)]),
 ('One by one, they were carried into the waves.',[('turtle',124,HD),('turtle',146,HD),('turtle',180,HD)]),
 ('Each one got a careful trip from the box to the sea.',[('turtle',93,HD),('turtle',119,HD)]),
 ('And this is the part they all came for.',[('turtle',175,HD),('turtle',181,HD)])],
 "Why These Sea Turtles Took A Plane 🐢✈️ #Shorts","On February 26, 2021, rehabilitated cold stunned sea turtles were flown to Florida and released at Playalinda Beach, Canaveral National Seashore, under wildlife permits.",'turtles,news,florida,rescue,animals','NASA Kennedy, February 26, 2021'),
'lift':E('Clip Court','IS THIS LIFT\\nLEGAL?',PR,[
 ('Court is in session. The charge is an illegal lift.',[('games',65,GM),('games',80,GM)]),
 ('The scene is the International Space Station.',[('games',40,GM),('games',48,GM)]),
 ('Exhibit A. Two crew members are the weights.',[('games',80,GM),('games',82,GM)]),
 ('The lifter takes hold of the bar.',[('games',65,GM),('games',66.5,GM)]),
 ('Up it goes, crew members and all.',[('games',80,GM),('games',81,GM)]),
 ('The defense says a lift is a lift.',[('games',82,GM),('games',66,GM)]),
 ('The prosecution says nothing up here weighs anything.',[('games',48,GM),('games',78.5,GM)]),
 ('But heavy things are still hard to start, and hard to stop.',[('games',68,GM),('games',84,GM)]),
 ('So pushing two people still takes real effort.',[('games',85,GM),('games',82,GM)]),
 ('The judges also note, nobody got hurt.',[('games',78,GM),('games',74.5,GM)]),
 ('So what is your verdict? Guilty, or',[('games',80.5,GM)])],
 "Court Of Space: Was That A Legal Lift? 🏋️ #Shorts","Astronauts on the International Space Station had a playful weightlifting event in 2024. Weightless objects still have mass.",'space,astronaut,verdict,physics,funny','NASA, International Space Station'),
}
for _k,_v in V.items():pass
sys.argv=['x']+args
exec(head+tail)
