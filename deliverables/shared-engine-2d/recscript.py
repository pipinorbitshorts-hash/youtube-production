# writes scripts/rec01..12.json; numbers are spoken from the shown text automatically
import json,re
o='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();T='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def n(x):
    if x<20:return o[x]
    if x<100:return T[x//10]+('-'+o[x%10] if x%10 else '')
    if x<1000:return o[x//100]+' hundred'+(' and '+n(x%100) if x%100 else '')
    if x<10**6:return n(x//1000)+' thousand'+(', '+n(x%1000) if x%1000 else '')
    return n(x//10**6)+' million'+(', '+n(x%10**6) if x%10**6 else '')
OR={1:'first',2:'second',3:'third',5:'fifth',8:'eighth',12:'twelfth',9:'ninth'}
def od(x):
    if x in OR:return OR[x]
    if x<20:return o[x]+'th'
    return T[x//10][:-1]+'ieth' if x%10==0 else T[x//10]+'-'+od(x%10)
def say(s):
    s=s.replace('8:15','eight fifteen')
    s=re.sub(r'\b(\d+)(st|nd|rd|th)\b',lambda m:od(int(m[1])),s);s=re.sub(r'\b20(1\d|2\d)\b',lambda m:'twenty '+n(int(m[1])),s)
    s=re.sub(r'\b(\d+)\.(\d+)\b',lambda m:n(int(m[1]))+' point '+' '.join(o[int(c)] for c in m[2]),s);s=re.sub(r'\b\d[\d,]*\d\b|\b\d\b',lambda m:n(int(m[0].replace(',',''))),s)
    for a,b in (('TheGrefg','The Gref G'),('Tyler1','Tyler One'),('Ibai','Eebye'),('Llanos','Yahnos'),('La Velada del Año','La Vellahda del Ahnyo'),('Velada','Vellahda'),('YouTube','You Tube'),('8:15','eight fifteen'),('PUBG','Pub G'),('Bernabéu','Bernabayoo'),('Piqué','Peekay'),('Ocasio-Cortez','Oh-cassio Cortez'),('Metropolitano','Metro-poli-tahno'),('Blevins','Blevvins')):s=s.replace(a,b)
    return s
C=[
"""January 11th, 2021. More than two million people are watching a man wait.
He's not fighting anyone. He's not winning anything. He's waiting for a company to send him a picture.
And in that moment, he has already broken the biggest record on Twitch: the most people ever watching one channel at the same time.
This is the story of that number. It starts at 245,000. It ends somewhere above seven and a half million.
Along the way it gets broken by a world champion, a banned player, a rapper, and a boxing match between friends.
Twice, people argue about whether it was broken at all. And once, a year later, the number itself gets smaller.
So let's ask two questions. What makes millions of strangers show up at the same second? And how much can you trust the count?""",
"""First, what are we counting? Not views. Views add up all day. A small channel can collect a million views in a year.
This record counts people who are there at the same moment. Think of a room. Everybody walks in and out, and you write down the single fullest second.
That's called peak concurrent viewers. It's one instant. If you blink, you miss it.
Picture a train station with a counter on every door. Thousands of people pass through all day. But at 8:15 in the morning, for one second, it's as full as it will ever get. That second is the record.
Which means the show doesn't have to be good for five hours. It has to have one minute that nobody wants to hear about later.
Keep that in mind, because every record holder in this story found a different way to build that minute.
Also, a quick rule for this video. We're counting one person's channel. Big tournaments had already passed a million, and that's a different race.""",
"""February 6th, 2017. A brand new channel goes live. There's no intro, no gimmick, and almost no talking in English.
It's Lee Sang-hyeok. You may know him as Faker. He's twenty years old, and he's already won three world championships in League of Legends.
He plays for two or three hours, in Korean. And about 245,000 people watch at once.
That's reported as the most any single streamer has ever had. On his first day.
Why so many? Because people had been trying to watch him for years, and it was hard to do.
Back in 2015, somebody even built a channel that just followed his games around. It was so popular, and so disputed, that the game's own publisher had it taken down.
So when the real one finally opened the door, there was already a line outside.
And notice what he didn't need. No countdown, no guest, no prize. The event was simply that you could finally see him, live, from his own seat.
That's the first way to break this record. Be the best in the world, and make people wait.""",
"""The second way is stranger. Be so badly behaved that nobody is allowed to see you.
Tyler1 was a League of Legends streamer known for one thing. He was called the most toxic player in North America.
In April 2016, the publisher bans him. Not one account. Him. Any account he touches gets banned. Over the years, that adds up to 22.
Here's the thing. Getting banned makes him famous. In that same month, his following goes from about 5,700 to more than 92,000.
And he keeps streaming other things. In November 2017, he runs his own tournament, for a game he isn't allowed to play. More than 200,000 people watch.
Then, in January 2018, the ban is lifted. On January 8th he comes back, dressed as his favorite character.
The other team recognizes him, and blocks that character. So he can't even play it.
It doesn't matter. More than 382,000 people are watching. Faker's record is gone.
Same ingredient as before. A closed door, and a crowd that has been told no for a very long time.
But this record lasted four weeks. And what happened next is where it gets messy.""",
"""February 5th, 2018. Dr Disrespect comes back to Twitch after two months away. The count shoots past 350,000 almost at once.
A Twitch representative tells reporters the peak: over 388,000. The highest ever for an individual.
Case closed? Not quite. Some sites had put Tyler1's peak at over 400,000. Screenshots were going around, and nobody could prove which ones were real.
Then fans found a tracking site with numbers for both. It had Tyler1 at 379,678, and Dr Disrespect at 365,123. The other way around.
So who's right? The person who ran that site explained it. It only checked every ten minutes.
Think about what that means. If the fullest second happens between two checks, the site never sees it.
It's like measuring the highest wave of the day by looking out of the window six times an hour.
Twitch's own count probably updates much more often. But it gave no exact figure for Tyler1, so outsiders couldn't compare the two.
The two streamers did what you'd expect. They argued about arm wrestling.
And Tyler1 said the smartest thing anyone said all week. "380k viewers, 383k, 400k viewers. What does it really matter, honestly, Doc?"
Five weeks later, it didn't matter at all. Because somebody checked his Instagram.""",
"""Tyler Blevins, known as Ninja, is live, playing Fortnite, when his chat starts telling him something ridiculous.
Drake is following you on Instagram. He doesn't believe them. He searches for Drake, and finds nothing.
Then he finds out Drake's account is called Champagne Papi. And it's true. So he follows back.
About a week later, in the middle of March 2018, at around one in the morning on the East Coast, the two of them go live together.
No big announcement. No poster. Drake just posts that he's playing Fortnite with Ninja, and drops the link.
Later the rapper Travis Scott joins, and the football player JuJu Smith-Schuster.
The counter passes 600,000. Twitch later confirms a peak of 628,000. That's about sixty percent more than any streamer before.
Look at what's different here. Faker brought his own fans. Tyler1 brought his own fans. This time, four crowds landed in one room.
Gamers came to see a rapper play. Music fans came to find out what Fortnite was. And you can picture the messages going out. Turn this on. It's happening right now.
That's the third way. Don't build a bigger crowd. Introduce two crowds to each other.""",
"""Five weeks later, Ninja does it again. This time, on purpose.
April 2018. A new esports arena opens inside the Luxor hotel in Las Vegas. Thirty thousand square feet, with Ninja as the headline act.
The peak is 667,000. He's beaten his own record.
The month before, ESPN had looked at which people in sports got the most reaction online. Number one, Cristiano Ronaldo. Number two, LeBron James. Number three, Ninja.
And he told them, "I don't feel famous."
Now notice how small that step was. From 628 to 667. An arena, a crowd, and months of planning bought him six percent more than one phone notification did.
You can plan a show. It's very hard to plan a surprise.
And then the record just sits there. A year goes by. Then two. Streaming gets much bigger, and nobody on their own channel gets past him.
In October 2020, Congresswoman Alexandria Ocasio-Cortez plays Among Us, and more than 435,000 people watch. One of the biggest streams ever, and still not close.
It starts to look like the number is stuck. It wasn't stuck. It was moving to another country.""",
"""To see it coming, you have to look at something odd about Fortnite.
In the summer of 2020, the game holds a live event. One time only. If you miss it, it's gone.
But there's only so much space inside the game. So people who can't get in go and watch a streamer who did.
That day, Fortnite reaches about 2.3 million viewers on Twitch. But they're spread across many different channels.
Think of a stadium that's full, with every seat facing a different screen.
So the crowd already exists. Millions of people, ready to show up at one minute. They just haven't all picked the same door.
In December, a streamer in Spain gets close. He covers another one of these events, and pulls in around 650,000 people. Depending on who was counting, that may already have been the record.
His name is David Cánovas. Online, he's TheGrefg. He started on YouTube at fourteen, from a small town in Murcia.
And in January, he's going to give those millions of people one single door.""",
"""Epic, the company behind Fortnite, is making a character that looks like him. At that point, only a handful of creators have one.
He says he'll show it live, on January 11th, with a countdown.
At first it's a normal big stream. Then it passes the old record. And that's when something new happens.
The number becomes the show. People post that it just passed a million. So more people click, to see the number. Which pushes the number up.
Two million. And he still hasn't shown the character. He's waiting for Epic to send the images.
When it finally peaks, the count is 2,468,668. Guinness World Records puts it in the book.
Ninja's record hadn't been beaten by six percent. It had been multiplied by almost four.
And here's what I love about this one. Showing the character takes a moment. The waiting is what broke the record.
Nobody was afraid of missing the picture. You can look up a picture. They were afraid of missing the moment when everybody saw it.
So how do you beat that? You can't wait harder. You need something that people will still want to watch after the reveal.""",
"""Ibai Llanos started at nineteen, as a commentator for League of Legends in Spain. His job was to make other people's matches exciting.
In 2020 he quit, and started streaming as himself. And he turned out to be very good at one thing: taking a silly idea completely seriously.
There was a viral clip of people trying to keep a balloon from touching the floor. So he and the footballer Gerard Piqué turned it into a World Cup.
In May 2021, he tries another one. What if streamers boxed each other? Real gloves, a real ring, and real decisions at the end.
The first one is tiny. Three fights, in a closed venue in Barcelona, with no crowd because of the pandemic. More than 1.5 million people watch at once, and Twitch struggles to keep up.
He calls it La Velada del Año. The evening of the year.
In June 2022, he does it again, in an arena. And it passes 3.3 million. The record has a new owner.
And there's one detail I really like. TheGrefg was there. He came on, in person, to hand the record over.
No screenshots. No arm wrestling. Just one streamer passing it to another.
That's the fourth way. Don't sell a moment. Sell an evening, with several different moments in it, and make people pick a side.""",
"""After that, he only has himself to beat. In 2023 he fills a football stadium in Madrid. About 3.4 million.
Twitch has problems in the middle of the show, and he complains about it, live, to all of them.
In 2024 he moves to an even more famous stadium, the Bernabéu. Guinness writes down 3,846,256.
Then comes July 26th, 2025, in Seville. Eighty thousand people in the seats. And the counter goes somewhere it has never been.
Across all of Twitch, 14 million people are watching something. On Ibai's channel alone, trackers report 9.3 million.
That number goes around the world. You can still find it everywhere. I used it myself, in a first version of a short video.
But remember what we learned about counting. In the summer of 2026, a year later, one of the main trackers changed it.
Streams Charts says that, after a clarification from Ibai, it updated the final figures. His channel's peak is now listed as 7,675,621.
I couldn't find a public explanation of exactly what was wrong. Other places still say more than nine million. So the honest answer is: somewhere between seven and a half, and a bit over nine.
Either way, it's the record. It's about twice the old one. But a million and a half people appeared, and disappeared, inside a spreadsheet.""",
"""One more twist. In July 2026, Ibai does it again. Same stadium. And for the first time in years, the Twitch record survives. Easily.
On Twitch, he peaks at about 2.1 million. That looks like a collapse, until you see where everybody went.
This time he showed it on several platforms at once, not just one.
On YouTube, the same show, at the same time, passes five million. Add every platform and every partner, and that tracker puts it at 8.7 million. The biggest one yet.
The show got bigger, and the record got further away. Because the room had more than one door.
And the next three editions are moving to Netflix. So the Twitch record might be safe for a very long time. Not because nobody can beat it. Because the crowd is moving out.
So, what does this number measure? Not skill. Faker had the most of that, and he's at the bottom of the list. Not effort. An arena bought six percent.
I think it measures agreement. For one second, millions of people agreed on what mattered.
Here's my scorecard, so argue with me. Best surprise: Ninja and Drake. Best use of nothing at all: TheGrefg, waiting for a picture.
Best argument: Tyler1 and the Doc. Best manners: TheGrefg, handing it over. And best show, no contest: Ibai.
Which leaves one question. If somebody breaks this record next year, what will it be? A fight? A reveal? Or something that sounds as silly as a balloon?
Tell me your guess. The people who laughed at the last few ideas were off by several million."""]
w=0
for i,c in enumerate(C):
    L=[{'id':'abcdefghijkl'[i]+str(k+1),'text':t,'say':say(t).replace('"',''),'gap':.32} for k,t in enumerate(c.split('\n'))];w+=sum(len(l['text'].split()) for l in L)
    for l in L:l['text']=re.sub(r'"([^"]*)"',r'“\1”',l['text'])
    json.dump({'voice':6,'speed':1.0,'tail':1.1,'lead':1.6 if i else .3,'lines':L},open(f'scripts/rec{i+1:02d}.json','w'),ensure_ascii=False,indent=1)
print('words',w)
for q in ('h4','i6','k9','e4'):
    pass
