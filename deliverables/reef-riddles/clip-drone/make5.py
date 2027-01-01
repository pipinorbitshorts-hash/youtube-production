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
'drone':E('Reef Riddles','WHAT IS THIS\\\\NDRONE HUNTING?','NASA Ames, NeMO-Net resource reel',PR,[
 ('A riddle. This drone flies over the sea, looking for something alive.',[('nemo',(84,F)[0],F),('nemo',72,F)]),
 ('It is not a fish, and it is not a whale.',[('nemo',76,F),('nemo',80,F)]),
 ('Clue one. It looks like rock, but it is made by tiny animals.',[('nemo',91,F),('nemo',95,F)]),
 ('Clue two. It grows in warm, clear, shallow water.',[('nemo',98,F),('nemo',112,F)]),
 ('Lock in your answer.',[('nemo',118,F)]),
 ('Coral. The drone is taking pictures of coral reefs.',[('nemo',86,F),('nemo',60,F)]),
 ('Then players of a NASA game help sort what is in the pictures.',[('nemo',24,F),('nemo',34,F),('nemo',38,F)]),
 ('They tap a patch and say what they think it is.',[('nemo',49,F),('nemo',55,F)]),
 ('Those answers help train a computer to map reefs.',[('nemo',52,F),('nemo',124,F)]),
 ('So here is the riddle again.',[('nemo',74,F)])],
 "What Is This Drone Hunting Over The Sea? 🪸 #Shorts","NASA's NeMO-Net project maps coral reefs using drone imagery, with help from players of a free game.\\n\\nFootage: NASA Ames. This video is not made or endorsed by NASA.",'reef,coral,riddle,ocean,nasa'),
}
'''
s=s[:a]+V4+s[c:]
s=s.replace("S_['desc']+' Narration is a computer voice.\\n'","S_['desc']+' Narration is a computer voice.\\n'")
exec(s)
