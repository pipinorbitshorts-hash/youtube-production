import json
def w(n,voice,L,speed=1.1):
    json.dump({'voice':voice,'speed':speed,'tail':.9,'lines':[dict(id=i,text=t,gap=g,**({'say':s} if s else {})) for i,t,g,s in L]},open(f'scripts/{n}.json','w'),ensure_ascii=False,indent=1)
g=.26
w('six',6,[
('x1',"xQc is about to lose a chess game in six moves.",g,"X Q C is about to lose a chess game in six moves."),
('x2',"June 2020. PogChamps, a tournament for streamers. He's White. MoistCr1TiKaL is Black.",g,"June, twenty twenty. Pog Champs, a tournament for streamers. He's White. Moist Critical is Black."),
('x3',"Five moves in, it looks calm. Now follow the bishop. And follow the queen. Same square.",g,None),
('x4',"White to move. Save the game.",3.1,None),
('x5',"xQc sees a knight he can take. So he takes it.",.35,"X Q C sees a knight he can take. So he takes it."),
('x6',"Queen takes f2. Checkmate. The king can't run. And he can't capture, because the bishop is guarding the queen.",g,"Queen takes F two. Checkmate. The king can't run. And he can't capture, because the bishop is guarding the queen."),
('x7',"One way out? Bishop to e3, right in the way.",.4,"One way out? Bishop to E three, right in the way."),
('x8',"And this was no accident. Grandmaster Daniel Naroditsky had predicted xQc's opening before the round began.",g,"And this was no accident. Grandmaster Daniel Naro-ditsky had predicted X Q C's opening before the round began."),
('x9',"So before you take something, look at what they're aiming at.",.5,None)])
w('tpp',7,[
('p1',"What happens when a million people hold one controller?",g,None),
('p2',"February 2014. A Twitch channel starts playing Pokémon Red, and the chat presses the buttons. Type up, and he goes up. Everyone types at once.",g,"February, twenty fourteen. A Twitch channel starts playing Pokemon Red, and the chat presses the buttons. Type up, and he goes up. Everyone types at once."),
('p3',"So he walks in circles. He opens the menu for no reason. And he keeps jumping off the same ledge, for hours.",g,None),
('p4',"Six days in, the creator adds voting. Part of chat revolts, by pausing the game over and over.",g,None),
('p5',"Then, disaster. They try to fetch one good Pokémon, and accidentally let twelve go.",g,"Then, disaster. They try to fetch one good Pokemon, and accidentally let twelve go."),
('p6',"But 16 days after it started, chat beats the game. More than 1.1 million people took part.",g,"But sixteen days after it started, chat beats the game. More than one point one million people took part."),
('p7',"So, was that teamwork? Or just what happens if you press enough buttons?",.5,None)])
w('nosf',5,[
('n1',"A court ordered every copy of this movie destroyed. You can watch it tonight.",g,None),
('n2',"Berlin, 1922. A small studio films Dracula without asking. They change the names, and call it Nosferatu.",g,"Berlin, nineteen twenty-two. A small studio films Dracula without asking. They change the names, and call it Nosferahtoo."),
('n3',"Bram Stoker's widow, Florence, sues, and wins. But the studio is already bankrupt. So in 1925, the court orders the film itself destroyed.",g,"Bram Stoker's widow, Florence, sues, and wins. But the studio is already bankrupt. So in nineteen twenty-five, the court orders the film itself destroyed."),
('n4',"Too late. Copies had already slipped out of Germany. She hunted them for years.",g,None),
('n5',"She never got them all. The version we have was pieced together from the survivors.",g,None),
('n6',"And here's why it still works. The scariest shot isn't the monster. It's just his shadow, climbing the stairs. You fill in the rest.",g,None),
('n7',"Worth a watch? Yes. Maybe leave a light on.",.5,None)],1.06)
w('neck',5,[
('k1',"Buster Keaton breaks his neck filming this stunt. He won't find out for 11 years.",g,"Buster Keaton breaks his neck filming this stunt. He won't find out for eleven years."),
('k2',"It's 1924. The movie is Sherlock Jr. He runs along the top of a moving train, and grabs a water spout to swing down.",g,"It's nineteen twenty-four. The movie is Sherlock Junior. He runs along the top of a moving train, and grabs a water spout to swing down."),
('k3',"The spout opens. The water hits much harder than he expected. He loses his grip, and his head hits the steel rail.",.4,None),
('k4',"Then he gets up. And he finishes the scene.",.4,None),
('k5',"Eleven years later, he goes in for a routine exam. The X-ray shows an old fracture in his neck.",g,None),
('k6',"The whole movie is 45 minutes long. And that isn't even its best trick.",g,"The whole movie is forty-five minutes long. And that isn't even its best trick."),
('k7',"Worth a watch? Yes. Worth a try? No.",.5,None)],1.08)
w('crowd',9,[
('c1',"435,000 people watched this stream. But that number is missing something.",g,"Four hundred and thirty-five thousand people watched this stream. But that number is missing something."),
('c2',"October 19th, 2020. Congresswoman Alexandria Ocasio-Cortez asks if anyone wants to play Among Us on Twitch, to get out the vote. She's never played.",g,"October nineteenth, twenty twenty. Congresswoman Alexandria Oh-cassio Cortez asks if anyone wants to play Among Us on Twitch, to get out the vote. She's never played."),
('c3',"Streamers say yes. Pokimane. DrLupo. HasanAbi.",g,"Streamers say yes. Pokey main. Doctor Loopo. Hassan Ah-bee."),
('c4',"One day later, she's live. More than 435,000 people are watching at once.",g,"One day later, she's live. More than four hundred and thirty-five thousand people are watching at once."),
('c5',"Here's the context. That count is her channel only. It's one game, but every streamer in it has their own channel, with their own viewers.",g,None),
('c6',"So the full crowd was bigger. How much bigger? The reports I read don't say. And adding the channels up could count some people twice.",g,None),
('c7',"So when you see one big number, ask what it left out.",.5,None)],1.12)
w('goal',5,[
('j1',"Goal, or no goal? You're the judge.",g,None),
('j2',"Exhibit A. From this camera, the ball looks like it's in.",.3,None),
('j3',"Lock in your verdict.",2.3,None),
('j4',"Here's the law. The whole ball has to cross the whole line. Not most of it. All of it.",g,None),
('j5',"Exhibit B. Same moment, from a camera looking straight along the line. Part of the ball is still over it.",.3,None),
('j6',"So why did it look in? The ball is in the air. And from an angle, height looks like distance.",g,None),
('j7',"Watch the camera move. The ball never does.",1.2,None),
('j8',"Verdict: no goal. The ball was innocent. The camera wasn't.",.6,None)],1.08)
json.dump([dict(title=t,channel=c,format='Short',notes='') for t,c in [("xQc Lost This Chess Game in 6 Moves. Can You Save It?","xQc Game Tape Fan Review"),("A Million People Shared One Controller. Here's What Happened.","Stream After Hours"),("A Court Ordered This Movie Destroyed. You Can Still Watch It.","Worth a Watch"),("He Broke His Neck on This Stunt and Finished the Scene","Worth a Watch"),("435,000 People Watched This Stream. The Number Is Missing Something.","The Context Cut"),("Goal or No Goal? The Camera Is Lying to You.","Clip Court")]],open('/tmp/claim.json','w'))
