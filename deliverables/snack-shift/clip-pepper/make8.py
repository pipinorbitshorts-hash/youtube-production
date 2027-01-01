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
S=B(300,0,1320,760);F=B(420,0,1080,1080);W=B(200,0,1400,1080)
T=B(700,240,560,620);M=B(440,120,1040,900);R=B(0,0,1700,1080)
Q=B(170,36,440,324);Z=B(120,36,440,324);C=B(200,36,440,324)
V={
'pepper':dict(ch='Snack Shift',top='SEED TO PEPPER\\nIN SPACE',credit='NASA, International Space Station',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('This tiny seed is about to become a snack in space. Guess how many days it takes.','pepper',(0.3,S),(1.6,S)),
 vo('Thirty days? Sixty? Over a hundred? Lock it in.','pepper',(15,S),(16.3,S)),
 vo('First come the seedlings, in a box on the space station called a plant habitat.','pepper',(18,S),(22.5,S),(24,S)),
 vo('Then the leaves take over, and flowers show up.','pepper',(33,W),(36,W)),
 vo('With no normal up or down, the lights help tell the plants which way to grow.','pepper',(39,F),(42,F)),
 vo('Green peppers. Then red ones.','pepper',(42.5,F),(48.3,F)),
 vo('The answer: one hundred thirty seven days. That crop was grown in twenty twenty one.','pepper',(50.5,B(200,0,1720,1080)),(36,W)),
 vo('And astronauts got to eat them. Would you wait that long for one snack?','pepper',(52,B(200,0,1720,1080)),(48.3,F))],
 title="Seed To Pepper In Space: How Many Days? 🌶️ #Shorts",tags='space,peppers,astronaut,food,nasa',desc="Chile peppers grown in the Advanced Plant Habitat on the International Space Station in 2021. Footage: NASA. Not endorsed by NASA."),
'pouch':dict(ch='Reaction Room Shorts',top='WHAT IS IN\\nTHE POUCH?',credit='NASA, International Space Station',prog=[(45,MIN),(41,MAJ),(43,MAJ),(40,MIN)],segs=[
 vo('Something red is sealed in this space pouch. You have until the end to guess.','eat',(10,T),(11.2,T)),
 vo('A, raw meat. B, strawberries. C, chopped tomatoes.','eat',(10.4,M),(11.6,M),(12.2,M)),
 vo('Clue one. It is going to a rehydration station, where water gets added to space food.','eat',(9.6,R),(12,R)),
 vo('Clue two. Astronaut meals come in pouches, so nothing floats off and gets into the equipment.','eat',(6.8,B(0,0,1920,1080)),(71,B(0,0,1920,1080)),(73,B(0,0,1920,1080))),
 vo('Clue three. Look closely at those slices. See the little seeds?','eat',(10.8,T),(12.4,T)),
 vo('Last chance. Say your letter out loud.','eat',(11.4,M)),
 vo('It is B. Strawberries, with the water taken out. Did you get it?','eat',(12,B(0,0,1700,1080)),(10,M))],
 title="Guess What Is In This Space Pouch 👀 #Shorts",tags='guess,space,astronaut,food,riddle',desc="A food pouch at the space station's rehydration station. Footage: NASA, What Do Astronauts Eat In Space. Not endorsed by NASA."),
'face':dict(ch='Reaction Room Shorts',top='DO YOU SEE\\nA FACE?',credit='NOAA Ocean Exploration',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('Do you see a face in this rock? Two brows, and one enormous nose.','face',(14,Q),(18,Q)),
 vo('Take a second. Face, mask, or something alive?','face',(20,Q),(24,Z)),
 vo('Look at the edges. Those curls are arms.','face',(28,Z),(31,Z)),
 vo('It is an octopus, tucked into a crack. And that giant nose is not a nose.','face',(8,C),(10,C),(12,Q)),
 vo('It is the round body, called the mantle. Your brain turned an octopus into a face, in less than a second.','face',(22,Q),(26,Z),(32,Z)),
 vo('It was filmed about sixteen hundred meters down, off the coast of Washington.','face',(34,B(140,36,440,324)),(16,Q)),
 vo('Brains are quick to find faces. What did you see first?','face',(28,Z),(14,Q))],
 title="Is That A Face In The Rocks? 🐙 #Shorts",tags='illusion,octopus,deepsea,face,noaa',desc="A deep-sea octopus in Quinault Canyon off Washington, filmed at 1,598 meters. Footage: NOAA Ocean Exploration, 2023. Not endorsed by NOAA."),
}
exec(tail)
