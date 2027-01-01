s=open('/home/user/pd/make3.py').read()
i=s.index('\nV={')+1;j=s.index('for key in args:')
head,tail=s[:i],s[j:]
exec(head)
def vo(text,src,*t):
    return ('vo',text,[(src,a,b) for a,b in t])
def clip(src,a,b,cp,box):return ('clip',src,a,b,cp,box)
def O(x,y,w=860,h=760):return (x,y,w,h)
K=(8,0,622,478);N=(650,0,622,478);F=(0,0,320,240);C=(6,6,308,228)
V={
'octo':dict(ch='Reef Riddles',top='WHERE DID\\NIT GO?',credit='NOAA Ocean Exploration',prog=[(45,MIN),(41,MAJ),(43,MAJ),(40,MIN)],segs=[
 vo('This little octopus is about to pull a vanishing trick. Watch closely.','octo',(13,O(590,200)),(16,O(610,240))),
 vo('It is almost five hundred meters deep, on a sandy bank near Hawaii.','octo',(9,O(480,150,1080,900)),(18,O(610,250))),
 vo('First it wiggles. Then it blows sand everywhere.','octo',(21,O(660,240)),(24,O(700,220))),
 vo('Quick. Point at where you think it is right now.','octo',(27,O(660,200,1000,820)),(31,O(640,230,1000,820))),
 vo('Did you keep your finger on it? The sand makes a perfect curtain.','octo',(34,O(660,300,1000,820))),
 vo('And there it is again, sitting in the sand like nothing happened.','octo',(43,O(560,300)),(46,O(660,190)),(50,O(640,290))),
vo('Octopuses are experts at this. No shell, so hiding is the armor.','octo',(48,O(660,190)),(51,O(660,230))),
  vo('Later it settles in, half buried. Would you have spotted this one?','octo',(63,O(560,380)),(66,O(600,360)))],
 title="Where Did This Octopus Go? 🐙 #Shorts",tags='octopus,deepsea,ocean,camouflage,noaa',desc="A Pinnoctopus buries itself on Penguin Bank, Hawaii, filmed by a remotely operated vehicle. Footage: NOAA Ocean Exploration, Beyond the Blue expedition, 2025. Not endorsed by NOAA."),
'nots':dict(ch='Destiny',top='COUNT THE\\N"NOT SATISFIED"',credit='1960 presidential debate, public domain copy',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('Debate tactic of the day: repetition. Count how many times Kennedy says it.','deb',(119,K),(126,K)),
 clip('deb',117.6,129.2,[(117.6,120.4,"I should make it very clear that I do not"),(120.4,123.6,"think we're doing enough, that I am not satisfied"),(123.6,126.7,"as an American with the progress that we're making."),(126.7,129.2,"This is a great country, but I think it could be")],K),
 clip('deb',134.3,140.4,[(134.3,136.7,"I'm not satisfied to have fifty percent"),(136.7,140.4,"of our steel mill capacity unused.")],K),
 clip('deb',187.9,195.0,[(187.9,191.6,"I'm not satisfied when the Soviet Union is turning out"),(191.6,195.0,"twice as many scientists and engineers as we are.")],K),
 vo('One phrase, over and over. By the end you hear it before he says it.','deb',(160,K),(170,N)),
 vo('Smart move, or too much? What did you count?','deb',(205,K))],
 title="1960: Count How Often Kennedy Says \"Not Satisfied\" #Shorts",tags='debate,kennedy,nixon,1960,rhetoric',desc="Fan review of a debate move, using the first Kennedy-Nixon debate, 1960. Original audio with narration, shortened. Footage from a copy marked public domain on the Internet Archive."),
'rect':dict(ch='Destiny',top='AGREE FIRST,\\NTHEN STRIKE',credit='1960 presidential debate, public domain copy',prog=[(45,MIN),(50,MAJ),(43,MAJ),(48,MAJ)],segs=[
 vo('Here is a sneaky debate move. Nixon starts by agreeing with Kennedy.','deb',(450,N),(452,N)),
 clip('deb',449.9,455.0,[(449.9,453.3,"The things that Senator Kennedy has said,"),(453.3,455.0,"many of us can agree with.")],N),
 vo('Sounds friendly. Agreeing makes you look calm and fair. But wait for the turn.','deb',(470,N),(490,K)),
 clip('deb',499.0,512.7,[(499.0,503.5,"I think we disagree on the implication of his remarks tonight"),(503.5,507.9,"and on the statements that he has made on many occasions"),(507.9,512.7,"to the effect that the United States has been standing still.")],N),
 vo('There it is. Common ground first, then the disagreement.','deb',(520,N)),
 vo('Does that work on you, or do you see it coming?','deb',(545,K))],
 title="Nixon Agreed With Kennedy First. Watch Why #Shorts",tags='debate,nixon,kennedy,1960,rhetoric',desc="Fan review of a debate move, using the first Kennedy-Nixon debate, 1960. Original audio with narration, shortened. Footage from a copy marked public domain on the Internet Archive."),
'felix':dict(ch='Worth a Watch',top='A CARTOON STAR\\NFROM 1919',credit='Feline Follies, 1919, public domain',prog=[(48,MAJ),(45,MIN),(41,MAJ),(43,MAJ)],segs=[
 vo('This black cat from nineteen nineteen is an early look at Felix, a huge cartoon star.','felix',(22,F),(44,F)),
 vo('Here he is called Master Tom, and he has a date.','felix',(50,F),(65,F)),
 vo('He serenades her on the back fence. The neighbors hate it.','felix',(101,F),(115,F)),
 vo('With no sound, the angry words just appear on screen. That is the soundtrack.','felix',(115.5,F)),
 vo('But while the cat is out dancing, guess who takes over the kitchen.','felix',(134,F),(151,F),(159,F)),
 vo('The mice. They strip it bare.','felix',(172,F)),
vo('Look how much is moving. Every frame of this was drawn by hand, more than a century ago.','felix',(176,F),(187,F)),
  vo('Then he gets home, and it does not go well. Would you watch the whole thing?','felix',(201,F),(204,F))],
 title="The Cartoon Cat Before Felix Was Famous 🐈‍⬛ #Shorts",tags='cartoon,felix,1919,silentfilm,animation',desc="Feline Follies (1919), Pat Sullivan studio, a public domain cartoon featuring the cat who became Felix. Narrated review."),
'rugs':dict(ch='Worth a Watch',top='CHAPLIN VS\\NHIS OWN HOUSE',credit='One A.M., 1916, public domain',prog=[(43,MAJ),(48,MAJ),(45,MIN),(41,MAJ)],segs=[
 vo('In nineteen sixteen, Charlie Chaplin made a film that is mostly one man against one house.','oneam',(190,C),(196,C)),
 vo('He gets through the front door. That is the easy part.','oneam',(208,C)),
 vo('Because the rugs have other plans.','oneam',(213,C),(220,C),(231,C)),
 vo('Then there is a round table. He just wants what is on the other side.','oneam',(272,C),(281,C),(287,C)),
 vo('The table starts turning, and he starts walking, and neither one gives up.','oneam',(291,C),(300,C),(305,C)),
vo('Watch his feet. Every slip is timed by a real person, doing it for real, in one wide shot.','oneam',(295,C),(303,C)),
  vo('No dialogue, no stunt edits to explain it. You get it instantly. Worth a watch?','oneam',(311,C),(262,C))],
 title="A Man, A Rug And A Spinning Table (1916) #Shorts",tags='chaplin,silentfilm,comedy,classicfilm,1916',desc="Charlie Chaplin in One A.M. (1916), a public domain short. Narrated review."),
}
exec(tail)
