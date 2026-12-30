V={}
def v(k,queue,channel,handle,title,desc,tags,sources,notes):V[k]=dict(queue=queue,channel=channel,handle=handle,title=title,desc=desc.strip(),tags=tags,sources=sources,notes=notes)
FAN="Fan commentary. Not affiliated with or endorsed by {}. All visuals are original drawings, with no stream footage. Narration is a synthetic voice."
v('brief',"The Space Station Has a New Cooling Pump. It's Not Fixed Yet.","The Minute Brief","@TheMinuteBriefShorts","It Took 3 Spacewalks to Fix the Space Station's Cooling","""
Information as of December 29, 2026. One of the International Space Station's two external cooling loops shut down on December 21. Astronauts installed a spare pump on December 27 and connected its four coolant lines on December 29. Mission Control then started the pump, and the loop is back in service.

Still open: why the old pump's circuit breaker tripped.

Sources:
NASA, December 29: https://www.nasa.gov/blogs/spacestation/2026/12/29/astronauts-complete-spacewalk-restore-station-cooling-functionality/
SpaceQ, December 29: https://spaceq.ca/kutryk-fifth-spacewalk-iss-cooling-pump/
NASA, December 27: https://www.nasa.gov/blogs/spacestation/2026/12/27/spacewalkers-successfully-install-spare-pump-module/

Illustration is original and not to scale. Narration is a synthetic voice.
#space #nasa #news""","space station,NASA,ISS,spacewalk,news",[
"SpaceQ, Dec 29: spacewalk 104 ran 7:06 a.m. to 1:33 p.m. EST; four lines connected; pump started 12:27 p.m.; Loop B in service three minutes later; NASA says it is operating normally; cause of the breaker trip not determined",
"NASA station blog, Dec 27: stuck clamp on Dec 24, freed Dec 27, spare installed"],
"Replaces the Dec 28 version, which was never uploaded.")
v('xqc',"The Move That Saved the Endgame","xQc Game Tape Fan Review","@xQcGameTapeFanReview","Four Moves Lose. xQc Found the One That Wins.","""
King and pawn against king and pawn, White to move, five legal moves. Running the pawn loses. xQc's quiet king step wins. Can you see why before the answer?

Game: xQcow1 (White), rated 10-minute game on Chess.com, May 27, 2026. Position after Black's 44th move. He played 45. Kf1 and won by checkmate on move 63.
https://www.chess.com/game/live/169335414830

"""+FAN.format("xQc or Chess.com")+"\n#chess #xqc #shorts","xqc,chess,endgame,chess puzzle,pawn endgame",[
"Game record: https://www.chess.com/game/live/169335414830, read from the public dataset github.com/Jamie1377/chess-positional-complexity",
"xQcow1 is the account Chess.com's xQc page links to: https://www.chess.com/players/xqc",
"Position (FEN): 8/8/8/8/P6p/6k1/8/4K3 w - - 2 45. Moves played: 45. Kf1 Kh2 46. a5 h3 47. a6 Kg3 48. Kg1 h2+ 49. Kh1 Kh3 50. a7 Kg3 51. a8=Q ... 63. Qf8#",
"Stockfish 19 lite, depth 28: Kf1 wins; a5, Kd1, Kd2 and Ke2 all lose to forced mate. Line shown: 45. a5 h3 46. a6 h2 47. a7 h1=Q+",
"Clock before and after 45. Kf1: 4:19.9 and 4:19.1"],"The opponent is a private player, so the video doesn't name them.")
v('destiny',"The Question Both Speakers Answered Differently","Destiny Debate Fan Review","@DestinyDebateFanReview","Destiny and Ben Shapiro Got the Same Question. One Word Splits Them.".replace("One Word Splits Them.","Here's the Split."),"""
Lex Fridman asked both guests which values sit under their politics. Destiny described a government that helps everybody achieve as much as possible. Shapiro described one that preserves certain key liberties. Which picture do you start from: ladder or fence?

Source: Lex Fridman Podcast #410 (January 2024), question at 1:36, answers from 1:50 and 3:07.
https://lexfridman.com/ben-shapiro-destiny-debate-transcript

The ladder and the fence are our pictures, not theirs. """+FAN.format("Destiny, Ben Shapiro or Lex Fridman")+"\n#debate #politics #destiny","destiny,ben shapiro,lex fridman,debate,political philosophy",[
"Transcript: https://lexfridman.com/ben-shapiro-destiny-debate-transcript",
"1:50 Destiny: the goal of government, broadly speaking, should be to try to ensure that everybody is able to achieve as much as possible",
"3:07 Shapiro: we hold a lot in common in terms of the basic idea that people ought to have as much opportunity as possible",
"3:59 Shapiro: In my view, government is basically there to preserve certain key liberties"],"The transcript is human-made and may contain small errors.")
v('context',"What the Chat Message Changed","The Context Cut","@HasanMediaFanReview","The Chat Message That Explains Hasan's Outburst","""
"Stop asking dumb questions, dude." On its own, it looks like a streamer yelling at a fan. Then you see what the viewer kept asking.

July 27, 2022. Hasan Piker was watching C-SPAN coverage of gun violence with about 36,000 viewers.

Sources:
Dot Esports: https://dotesports.com/streaming/news/hasanabi-shuts-down-viewer-asking-if-he-owns-guns-stop-asking-dumb-questions
We Got This Covered: https://wegotthiscovered.com/celebrities/shut-the-fk-up-twitchs-hasanabi-blows-up-at-viewer-for-asking-if-he-owns-guns/

The chat is recreated from that reporting. The number of repeats and the other messages are illustrative. """+FAN.format("Hasan Piker")+"\n#twitch #hasanabi #context","hasanabi,hasan piker,twitch,context,streamer",[
"Dot Esports, July 27, 2022: a viewer repeatedly asked whether he owned a gun; he called it spam; quotes 'Stop asking dumb questions, dude' and 'favorite' type of chatter; a responsible owner would not tell about 36,000 viewers",
"We Got This Covered, July 27, 2022: message text 'Do you own guns?', C-SPAN feed, 36,000 people, heavy swearing"],"The video says he was harsh, and leaves out the swearing.")
v('ludwig',"The Last 30 Seconds That Changed the Result","Stream After Hours","@StreamAfterHoursRecaps","1 Second Left: How Ludwig's Stream Almost Ended","""
Ludwig's 2021 subathon ran on a countdown clock. On April 10 it fell to one second while he was out of the room. Three days later he broke Twitch's subscriber record.

Sources:
Dexerto: https://www.dexerto.com/entertainment/ludwigs-record-breaking-twitch-subathon-hits-1-second-before-being-saved-1550783/
EssentiallySports: https://www.essentiallysports.com/sheesh-one-second-ludwig-reacts-to-his-twitch-subathon-almost-concluding-after-a-month-long-run-esports-news
PC Gamer: https://www.pcgamer.com/uk/ludwig-breaks-ninjas-twitch-sub-record-after-streaming-for-31-days-straight/

The chat is dramatized and the clock is a recreation. """+FAN.format("Ludwig")+"\n#ludwig #twitch #subathon","ludwig,subathon,twitch,streamer,twitch record",[
"Dexerto, April 10, 2021: clock fell from under 20 seconds to 1; ten subs saved it; Ludwig was away",
"EssentiallySports: moderators watched it drop; it rose to almost three and a half minutes",
"PC Gamer and Wikipedia: started March 14, ended April 13, 2021; Ninja's record was 269,154"],"Title differs from the assignment because sources put the clock under 20 seconds, not 30.")
v('opening',"What Makes an Opening Scene Worth Watching?","Worth a Watch","@WorthAWatchReviews-p1j","This Horror Movie Shows You the Monster First","""
Night of the Living Dead (1968) puts its first monster in the background and lets a character joke about him. Here's why that works. Spoilers for the opening scene only.

Sources:
Deep Focus Review: https://deepfocusreview.com/definitives/night-of-the-living-dead/
Transcript: https://www.rev.com/transcripts/night-of-the-living-dead-1968

All visuals are original illustrations, with no film footage. Narration is a synthetic voice.
#horror #movies #filmanalysis""","night of the living dead,horror,film analysis,opening scene,movie review",[
"Deep Focus Review: the man stumbles toward the siblings in the background while Johnny keeps teasing Barbra",
"Rev transcript 6:02 to 6:26: 'They're coming to get you, Barbara' and 'There comes one of them now'",
"BFI and Wikipedia: cemetery opening, father's grave, premiered October 1, 1968"],"The setting is redrawn, not copied shot for shot.")
v('court',"What Changed Just Before the Clip?","Clip Court","@ClipCourtBreakdowns","Is This Robot Guilty? Watch What Happened First.","""
Exhibit A: a robot sprays soda foam all over space. Guilty of littering? Lock in your verdict, then watch what happened just before the clip.

Footage is our own Pip in Orbit animation. Narration is a synthetic voice.
#animation #context #guilty""","clip court,context,animation,robot,pip in orbit",[
"All footage: our own Pip in Orbit Short, 'pip-soda-rescue', rendered again without its captions"],"Uses footage we own. The full story is the Pip in Orbit soda rescue Short.")
MB=("The Minute Brief","@TheMinuteBriefShorts");FS=("Finance Stream Desk","@FinanceStreamDesk")
ILL="\nOriginal illustrations, not to scale. Narration is a synthetic voice."
ADV="\nInformation, not financial advice. Original illustrations. Narration is a synthetic voice."
def w(k,q,ch,t,d,src,tags,ht,facts,note,qn):v(k,q,ch[0],ch[1],t,"\n"+d+"\n\nSources:\n"+src+"\n"+(ADV if ch is FS else ILL)+"\n"+ht,tags,facts,note);V[k]['qnote']=qn
PAUSE="Finance Stream Desk uploads are paused. "
N="https://www.nasa.gov/blogs/missions/2026/12/28/artemis-iii-sls-short-stack-arrives-at-pad-for-tanking-test/"
w('artemis',"This Rocket Took 10 Hours to Go 4 Miles",MB,"This Rocket Took 10 Hours to Go 4 Miles","The first big pieces of the Artemis III rocket reached the launch pad on December 28, 2026. It isn't a launch. It's a leak test. Facts as of December 28.","NASA: "+N,"artemis,nasa,moon,rocket,space news","#nasa #artemis #space",["NASA, Dec 28, 2026: short stack (core stage and boosters) reached Pad 39B after about 10 hours and 4 miles, top speed 0.82 mph: "+N,"NASA: hydrogen connection redesigned after leaks on Artemis I and II; tanking practice in the coming days"],"'About three times faster' compares 0.82 mph with a typical walking pace of 2.5 to 3 mph.","Facts as of Dec 28. If NASA has finished the tanking test, check the result before uploading.")
H="https://science.nasa.gov/missions/hubble/nasas-hubble-telescope-spots-host-star-stripping-planets-atmosphere/"
w('hubble',"This Star Is Stealing a Planet's Air",MB,"This Star Is Stealing a Planet's Air","Hubble saw a planet's atmosphere flowing toward its star instead of being blown away. The best explanation so far is magnetic. Planet: DS Tucanae A b, about 140 light-years away.","NASA: "+H,"hubble,exoplanet,nasa,space,astronomy","#hubble #space #astronomy",["NASA Science: DS Tucanae A b, Neptune-sized, about 140 light-years, 8-day orbit; hydrogen moving toward the star at 60 to 250 miles per second; magnetic siphoning is the best fit; may lose more than 4 Earth masses per billion years: "+H],"The magnetic explanation is presented as the best fit, not as proven.","")
C="https://www.globalpolicywatch.com/2026/12/congress-passes-tighter-chip-export-controls-in-final-hours-of-119th-congress/";G="https://www.gruensteinlaw.com/news-memos/ai-chip-export-controls"
w('chips',"How a Chip Bill Becomes Law Without a Signature",MB,"How a Bill Becomes Law With No Signature","President Trump said he won't sign or veto the Export Controls Modernization Act (S. 6088). Here's what happens next and what the bill does. Facts as of December 28, 2026.","PBS News, December 27, 2026\nCovington: "+C+"\nGruenstein: "+G,"congress,ai chips,export controls,news,civics","#news #congress #ai",["PBS News, Dec 27, 2026: the president said he will not sign or veto; it becomes law Jan 1","Covington: S. 6088, unanimous in both chambers, maximum civil penalties from $300,000 to $1.2 million, or from two to four times the transaction value: "+C,"Gruenstein: $300,000 is the figure before inflation adjustments: "+G],"PBS describes the bill as a ban on Blackwell sales to China; the video uses the softer 'much harder to export', which matches the presumption of denial.","TIME SENSITIVE: upload before Jan 1, 2027. After that the wording needs an update.")
I="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500"
w('retire',"Your 401(k) Limit Is Going Up. One Age Group Gets More.",FS,"Your 401(k) Limit Is Going Up. One Age Group Gets More.","The 2027 limits: $25,500 basic, $34,000 at 50 and over, and $37,250 for ages 60 to 63. Check that your plan allows catch-up contributions.","IRS: "+I,"401k,retirement,irs,2027,saving","#401k #retirement #money",["IRS: 2027 limit $25,500 (from $24,500); catch-up $8,500 at 50 and over; $11,750 at 60 to 63; IRA limit stays $7,500: "+I],"$37,250 is our own sum of $25,500 and $11,750. $3,250 is the difference between the two catch-ups.",PAUSE+"Best before or early in 2027.")
B="https://www.bls.gov/news.release/cpi.nr0.htm"
w('gas',"Gas Fell 8.6%. Why Is It Still Up 22%?",FS,"Gas Fell 8.6%. Why Is It Still Up 22%?","Both numbers come from the same November 2026 report. The trick is asking: since when?","Bureau of Labor Statistics: "+B,"gas prices,inflation,cpi,economy,groceries","#gasprices #inflation #economy",["BLS, November 2026: gasoline -8.6% on the month, +22.2% on the year; food at home +0.6% and +3.1%; all items -0.1% and +3.7%: "+B],"The hill is an illustration. Monthly figures are seasonally adjusted and yearly ones are not, so no price levels are shown.",PAUSE+"The next CPI report is Jan 13, 2027; after that the numbers are old.")
A="https://www.ssa.gov/news/en/cola/factsheets/2027.html"
w('social',"$75 More a Month: Social Security in 2027",FS,"$75 More a Month: Social Security in 2027","Average checks go up in January 2027. So does the amount of pay that gets taxed. Here's who pays more and who doesn't.","Social Security Administration: "+A,"social security,cola,2027,payroll tax,retirement","#socialsecurity #cola #money",["SSA: 3.6% COLA; average retired worker $2,095 to $2,170; taxable maximum $184,500 to $192,300; rate unchanged at 7.65%: "+A],"$483.60 is our own calculation: $7,800 x 6.2%, for an employee earning at or above the new maximum.",PAUSE)
F="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm"
w('fed',"Why Make Loans Cost More on Purpose?",FS,"Why Make Loans Cost More on Purpose?","The Federal Reserve raised its key rate on December 9, 2026. Follow the dominoes from borrowing costs to prices, and see why the last one can take a while.","Federal Reserve: "+F+"\nBureau of Labor Statistics: "+B,"federal reserve,interest rates,inflation,economy,explained","#fed #interestrates #economy",["Federal Reserve, Dec 9, 2026: quarter-point rise to 4 to 4-1/4 percent, vote 12-0: "+F,"BLS, November 2026: consumer prices up 3.7% over 12 months: "+B],"The domino chain is a simplified picture of how rate rises are meant to work, and the video says it doesn't always work.",PAUSE)
_S="""Twitch most-subscribed list: https://en.wikipedia.org/wiki/List_of_most-subscribed_Twitch_channels
Ludwig's subathon: https://en.wikipedia.org/wiki/Ludwig%27s_subathon
Streams Charts on Ludwig: https://streamscharts.com/news/ludwig-subathon-viewership-stats
The Loadout: https://www.theloadout.com/streamers/ludwig/twitch-subathon-stats
Ninja's reply (Dexerto): https://www.dexerto.com/entertainment/ninja-responds-to-ludwig-breaking-his-all-time-twitch-sub-record-1553083/
Kotaku, June 2018: https://kotaku.com/ninja-takes-two-day-break-loses-40-000-subscribers-1826813300
WIN.gg, Feb 2019: https://win.gg/news/ninja-has-lost-90-percent-of-his-twitch-subscribers/
Dot Esports on Kai Cenat's planning: https://dotesports.com/streaming/news/kai-cenat-lifts-lid-on-how-he-built-record-twitch-subathon
Streams Charts on Ironmouse: https://streamscharts.com/news/ironmouse-smashes-kai-cenats-twitch-subscriber-record-charity-subathon
Game Rant on Ironmouse: https://gamerant.com/ironmouse-response-kai-cenat-comments-twitch-sub-record/
Dexerto on Mafiathon 2: https://www.dexerto.com/twitch/kai-cenat-breaks-his-old-twitch-sub-record-just-11-days-into-mafiathon-2-2977195/
Tubefilter on emilycc: https://www.tubefilter.com/2024/11/27/kai-cenat-emilycc-twitch-longest-stream-subathon/
Dexerto records list: https://www.dexerto.com/entertainment/biggest-twitch-records-most-subs-longest-subathon-longest-twitch-stream-1710953/
Tubefilter on Mafiathon 3: https://www.tubefilter.com/2025/10/01/twitch-kai-cenat-mafiathon-3-highlights-lebron-james/
Neuro-sama: https://en.wikipedia.org/wiki/Neuro-sama
Streams Charts top 10: https://streamscharts.com/news/most-subscribed-twitch-streamers-2025"""
import os as _o,json as _j
_T=['One second','How the clock works','The number before the clock','The accidental month (Ludwig)','What it cost','The planned month (Kai Cenat)','The charity month (Ironmouse)','The comeback','The clock that never stopped (emilycc)','One million','The streamer who never sleeps','What the record measures']
_c='\n'.join('%d:%02d %s'%(a//60,a%60,s) for a,s in zip(_j.load(open('out/subathon.ch.json')),_T)) if _o.path.exists('out/subathon.ch.json') else ''
v('subathon',"How One Countdown Clock Kept Breaking Twitch: The Subathon Record, 2021 to Now","Stream After Hours","@StreamAfterHoursRecaps","The Clock That Kept Breaking Twitch: Every Subathon Record Explained","""
In 2021 a Twitch stream fell to one second on the clock and was saved by strangers. This is the story of the record it broke, everyone who has held it since, what it cost them, and what the number really measures.

Chapters:
"""+_c+"""

Sources:
"""+_S+"""

Fan review, not affiliated with or endorsed by any streamer or by Twitch. All visuals are original drawings, with no stream footage. Chat messages on screen are dramatized. Narration is a synthetic voice. The scorecard is opinion.
#twitch #subathon #ludwig""","subathon,twitch,ludwig,kai cenat,ironmouse,emilycc,ninja,mafiathon,streaming,documentary",_S.split('\n')+["Per-day figures, the 10-second arithmetic and the percentage steps are our own calculations"],"Sources disagree on some totals: Ludwig's charity amount ($365,000 or $449,000), Ironmouse's peak (320,478 to 327,519). The video uses rounded wording. The tax slice in chapter 5 is what remains after the published slices.")
V['subathon']['qnote']='Horizontal, 15 minutes. Chapters are in the description.'

_S2="""Tubefilter and PC Gamer, February 2017 (Faker's first stream)
Kotaku on the Tyler1 and Dr Disrespect dispute: https://kotaku.com/two-of-twitchs-biggest-streamers-are-fighting-over-a-vi-1822851806
Engadget on Ninja and Drake: https://www.engadget.com/2018-03-15-ninja-drake-twitch.html
PC Gamer, April 2018 (Ninja Vegas and the ESPN interview)
TechCrunch, October 2020 (Alexandria Ocasio-Cortez stream)
PC Gamer on TheGrefg: https://www.pcgamer.com/fortnite-grefg-twitch-record
Guinness World Records (TheGrefg 2021, Ibai 2024)
Wikipedia on Ibai: https://en.wikipedia.org/wiki/Ibai_Llanos
Wikipedia on Tyler1: https://en.wikipedia.org/wiki/Tyler1
Streams Charts, 2025 edition: https://streamscharts.com/news/la-velada-del-ano-v-ibai-records
Streams Charts, 2026 edition: https://streamscharts.com/news/la-velada-del-ano-vi-viewership"""
_T2=['The number','One second','The champion (Faker)','The banned player (Tyler1)','The argument (Dr Disrespect)','Two crowds (Ninja and Drake)','On purpose (Ninja Vegas)','One door (Fortnite)','The wait (TheGrefg)','The evening (Ibai)','The number shrinks','What it measures']
_c2='\n'.join('%d:%02d %s'%(a//60,a%60,s) for a,s in zip(_j.load(open('out/record.ch.json')),_T2)) if _o.path.exists('out/record.ch.json') else ''
v('record',"Every Time Twitch's Live Viewer Record Broke: 382,000 to 7.7 Million","Stream After Hours","@StreamAfterHoursRecaps","Every Time Twitch's Live Viewer Record Broke: 245,000 to 7.7 Million","""
A champion, a banned player, a rapper and a boxing night between friends. This is the story of the most people ever watching one Twitch channel at the same moment, how each record was broken, and why the biggest number was later revised down.

Chapters:
"""+_c2+"""

Sources:
"""+_S2+"""

Fan review, not affiliated with or endorsed by any streamer or by Twitch. All visuals are original drawings, with no stream footage. Chat messages and screenshots on screen are dramatized. Narration is a synthetic voice. The scorecard is opinion.
#twitch #ibai #ninja""","twitch,viewer record,ibai,la velada,ninja,drake,thegrefg,tyler1,faker,dr disrespect,streaming,documentary",_S2.split('\n')+["Percentage steps are our own calculations"],"Trackers disagree on the 2025 peak: Streams Charts lists 7,675,621 after a 2026 revision; other places still say over 9 million. The video says so. It covers individual channels, not tournaments.")
V['record']['qnote']='Horizontal, 15 minutes. Chapters are in the description.'

LX="https://lexfridman.com/ben-shapiro-destiny-debate-transcript/"
v('agree',"Destiny and Shapiro Agreed 3 Times. Did You Catch It?","Destiny Debate Fan Review","@DestinyDebateFanReview","Destiny and Shapiro Agreed 3 Times. Did You Catch It?","""
Two men who are famous for disagreeing sat down in January 2024 and agreed on schools, politicians and taxes. The split came afterwards, on what to do about it. Which agreement surprised you?

Source: Lex Fridman Podcast #410, agreements around 10:02, 21:10 and 39:09.
"""+LX+"""

Lines marked as paraphrase are our short versions; the lines in quotation marks are from the transcript. """+FAN.format("Destiny, Ben Shapiro or Lex Fridman")+"\n#debate #politics #destiny","destiny,ben shapiro,lex fridman,debate,politics",["Transcript (published January 22, 2024), 00:10:02, 00:21:10 to 00:21:54 and 00:39:09 to 00:39:19: "+LX],"The three topics are short extracts from a long conversation. The transcript is human-made and may contain small errors.")
v('velada',"9.3 Million People Watched One Twitch Stream","Stream After Hours","@StreamAfterHoursRecaps","7.7 Million People Watched One Twitch Stream","""
On July 26, 2025, about 7.7 million people watched one Twitch channel at the same time: Ibai's La Velada del Ano, where streamers box each other in a stadium. Here's how the record climbed from a Fortnite skin reveal to that.

You may have seen 9.3 million reported that night. Streams Charts, the tracker behind that figure, revised it in 2026 to 7,675,621.

Sources:
Streams Charts: https://streamscharts.com/news/la-velada-del-ano-v-ibai-records
Streams Charts, 2026 edition: https://streamscharts.com/news/la-velada-del-ano-vi-viewership
Wikipedia: https://en.wikipedia.org/wiki/La_Velada_del_A%C3%B1o
Wikipedia: https://en.wikipedia.org/wiki/TheGrefg

"""+FAN.format("Ibai, TheGrefg or Twitch")+"\n#twitch #ibai #streamer","ibai,la velada,twitch record,thegrefg,streaming",["Streams Charts: 7,675,621 peak viewers on Ibai's channel for the 2025 edition; page updated after Ibai's clarification in late July 2026 (first reported as 9.3 million): https://streamscharts.com/news/la-velada-del-ano-v-ibai-records","Tubefilter, July 28, 2025: about 80,000 people at La Cartuja, Seville: https://www.tubefilter.com/2025/07/28/ibai-llanos-la-velada-del-ano-v-twitch-record-influencer-boxing/","Wikipedia, La Velada del Ano: 3.3M (2022), 3.4M (2023), 3.8M (2024)","Wikipedia, TheGrefg: 2,468,668 on January 11, 2021","Our arithmetic: 7.68 million / 80,000 = about 96; 7.68 / 3.85 = about 2"],"This replaces a first version that used the 9.3 million figure.")
v('emily',"This Streamer Went Live in 2021 and Never Hung Up","Stream After Hours","@StreamAfterHoursRecaps","This Streamer Went Live in 2021 and Never Hung Up","""
In November 2021, emilycc started a countdown clock that viewers can add time to. It still hasn't hit zero. Most loyal audience on the internet, or the hardest job to quit?

Sources:
Tubefilter: https://www.tubefilter.com/2024/11/27/kai-cenat-emilycc-twitch-longest-stream-subathon/
Dexerto: https://dexerto.com/entertainment/biggest-twitch-records-most-subs-longest-subathon-longest-twitch-stream-1710953

Clock readings on screen are illustrative. """+FAN.format("emilycc, Kai Cenat or Twitch")+"\n#twitch #subathon #streamer","emilycc,subathon,twitch,kai cenat,longest stream",["Tubefilter, Nov 27, 2024: emilycc had been live 1,116 days when Kai Cenat called","Dexerto records list: more than 1,850 days, the latest count we could find"],"The day count comes from the latest published list, not a live reading. If the stream has ended, tell Claude.")
v('general',"This 1926 Train Crash Is Completely Real","Worth a Watch","@WorthAWatchReviews-p1j","This 1926 Train Crash Is Completely Real","""
Buster Keaton wanted a train to fall through a burning bridge, so he used a real train and a real bridge. One take. Is The General (1926) still worth a watch? Yes.

Sources:
PetaPixel: https://petapixel.com/2025/11/20/the-most-expensive-shot-in-silent-film-history-buster-keaton-the-general
Oregon Encyclopedia: https://oregonencyclopedia.org/articles/the_general_film
Offbeat Oregon: https://offbeatoregon.com/1002b_TheGeneral.html

All pictures are original drawings, not film stills. Narration is a synthetic voice.
#movies #busterkeaton #filmhistory""","buster keaton,the general,silent film,movie history,stunts",["PetaPixel: filmed July 23, 1926; about $42,000; about 4,000 onlookers; local holiday; wreck salvaged during World War II","Oregon Encyclopedia and Offbeat Oregon: Cottage Grove, Oregon; single take; real locomotive and bridge"],"'Often called the most expensive shot of the silent era' is a common description, not a measured ranking. The drop-it-in-the-river line and the critics line are our paraphrases.")

v('six',"xQc Lost This Chess Game in 6 Moves. Can You Save It?","xQc Game Tape Fan Review","@xQcGameTapeFanReview","xQc Lost This Chess Game in 6 Moves. Can You Save It?","""
White to move, and it looks calm. It isn't. xQc against MoistCr1TiKaL at PogChamps, June 2020. Can you find the move that keeps the game alive?

Moves: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. c3 Qf6 6. Nxc6 Qxf2#. One way out: 6. Be3.

Sources:
Chess.com: https://www.chess.com/news/view/chesscom-pogchamps-xqc-moistcr1tikal
Check: https://chessnews.substack.com/p/pog

"""+FAN.format("xQc, MoistCr1TiKaL or Chess.com")+"\n#chess #xqc #moistcr1tikal","xqc,moistcr1tikal,chess,pogchamps,checkmate",["Moves and the 6. Be3 alternative: https://chessnews.substack.com/p/pog","Chess.com news, June 2020: MoistCr1TiKaL, playing Black, mated xQc in six moves; grandmaster Daniel Naroditsky had anticipated the opening: https://www.chess.com/news/view/chesscom-pogchamps-xqc-moistcr1tikal"],"Be3 is one way out, not the only legal defence.")
v('tpp',"A Million People Shared One Controller. Here's What Happened.","Stream After Hours","@StreamAfterHoursRecaps","A Million People Shared One Controller. Here's What Happened.","""
In February 2014 a Twitch channel let its chat press the buttons in Pokemon Red. All of them. At once. Sixteen days later they had beaten the game. Teamwork, or just enough buttons?

Sources:
Wikipedia: https://en.wikipedia.org/wiki/Twitch_Plays_Pok%C3%A9mon
Twitch blog: https://blog.twitch.tv/en/2014/03/01/tpp-victory-the-thundershock-heard-around-the-world-3128a5b1cdf5

Fan recap. Not affiliated with or endorsed by Twitch, Nintendo or The Pokemon Company. The map, characters and chat are original drawings, not game footage. Narration is a synthetic voice.
#twitch #gaming #twitchhistory""","twitch plays pokemon,twitch,gaming history,streaming,chat",["Wikipedia: February 12 to March 1, 2014, a little over 16 days; Twitch estimated more than 1.16 million participants; voting (democracy) added February 18; start9 protest; twelve Pokemon released by accident on February 23: https://en.wikipedia.org/wiki/Twitch_Plays_Pok%C3%A9mon"],"Chat messages and vote shares on screen are illustrative. A long video on the same story is planned separately.")
v('nosf',"A Court Ordered This Movie Destroyed. You Can Still Watch It.","Worth a Watch","@WorthAWatchReviews-p1j","A Court Ordered This Movie Destroyed. You Can Still Watch It.","""
Nosferatu (1922) was an unlicensed Dracula. Bram Stoker's widow sued and won, and in 1925 a German court ordered the film destroyed. It was already too late.

Sources:
Mental Floss: https://www.mentalfloss.com/entertainment/movies/how-nosferatu-vampire-movie-went-worldwide
Wikipedia: https://en.wikipedia.org/wiki/Nosferatu

All pictures are original drawings, not film stills. Narration is a synthetic voice.
#movies #nosferatu #horror""","nosferatu,dracula,silent film,horror movies,movie history",["Mental Floss: premiered in Berlin in March 1922; no permission from Florence Stoker; studio bankrupt; 1925 court order to destroy negatives and prints; copies already abroad; today's version pieced together from surviving prints: https://www.mentalfloss.com/entertainment/movies/how-nosferatu-vampire-movie-went-worldwide"],"The court-order card and the map are illustrations. The map does not show real locations of prints.")
v('neck',"He Broke His Neck on This Stunt and Finished the Scene","Worth a Watch","@WorthAWatchReviews-p1j","He Broke His Neck on This Stunt and Finished the Scene","""
Buster Keaton fractured his neck filming Sherlock Jr. (1924), got up, and finished the scene. He found out 11 years later. Worth a watch? Yes. Worth a try? No.

Source:
San Francisco Silent Film Festival: https://silentfilm.org/sherlock-jr/

All pictures are original drawings, not film stills. Narration is a synthetic voice.
#movies #busterkeaton #stunts""","buster keaton,sherlock jr,silent film,stunts,movie history",["San Francisco Silent Film Festival: water tower stunt, lost his grip, head hit the rail, got up to finish the scene; fracture found on an X-ray 11 years later; film runs 45 minutes: https://silentfilm.org/sherlock-jr/"],"'Best trick' is our opinion.")
v('crowd',"435,000 People Watched This Stream. The Number Is Missing Something.","The Context Cut","@HasanMediaFanReview","435,000 People Watched This Stream. The Number Is Missing Something.","""
In October 2020, Representative Alexandria Ocasio-Cortez played Among Us on Twitch with streamers including Pokimane, DrLupo and HasanAbi. The famous viewer count covers one channel. Here's what it leaves out.

Sources:
TechCrunch: https://techcrunch.com/2020/10/21/aocs-among-us-stream-topped-435000-concurrent-viewers/
Know Your Meme: https://knowyourmeme.com/memes/events/aocs-among-us-twitch-stream

This video is about how viewers are counted and takes no political side. """+FAN.format("anyone shown or by Twitch")+"\n#twitch #hasanabi #context","hasanabi,among us,twitch,pokimane,viewer count",["TechCrunch, October 21, 2020: peak of more than 435,000 on her channel alone; other streamers had their own viewers: https://techcrunch.com/2020/10/21/aocs-among-us-stream-topped-435000-concurrent-viewers/","Know Your Meme: text of the October 19 post; streamers who answered: https://knowyourmeme.com/memes/events/aocs-among-us-twitch-stream"],"We found no reported total across all channels, and the video says so.")
v('goal',"Goal or No Goal? The Camera Is Lying to You.","Clip Court","@ClipCourtBreakdowns","Goal or No Goal? The Camera Is Lying to You.","""
From one camera it's in. From the other it isn't. Lock in your verdict before Exhibit B.

Rule: a goal counts only when the whole of the ball passes over the goal line (IFAB Laws of the Game, Law 10).

Original animation, made for this video. No match footage. Narration is a synthetic voice.
#football #soccer #var""","goal or no goal,soccer,football,var,goal line",["IFAB Laws of the Game, Law 10: the whole of the ball must pass over the goal line, between the goalposts and under the crossbar: https://www.thefa.com/football-rules-governance/lawsandrules/laws/football-11-11/law-10---determining-the-outcome-of-a-match"],"Both camera views are drawn from one 3D scene with the ball in the same place, so the comparison is exact. The ball is drawn larger than life.")

v('banned',"He Was Banned From His Own Tournament","Stream After Hours","@StreamAfterHoursRecaps","He Was Banned From His Own Tournament","""
Tyler1 was banned from League of Legends in 2016, then hosted a tournament for the game he couldn't play. When the ban ended in January 2018, his comeback broke Twitch's record for one channel.

Sources:
Kotaku: https://kotaku.com/two-of-twitchs-biggest-streamers-are-fighting-over-a-vi-1822851806
Wikipedia: https://en.wikipedia.org/wiki/Tyler1
PC Gamer, January 2018

"""+FAN.format("Tyler1, Riot Games or Twitch")+"\n#tyler1 #twitch #leagueoflegends","tyler1,twitch,league of legends,streamer,twitch record",["Wikipedia, Tyler1: banned April 2016, 22 accounts, 5,700 to 92,000 followers, tournament with 200,000+ viewers, return on January 8, 2018 with 382,000+","Tubefilter and PC Gamer, February 2017: Faker, about 245,100 viewers"],"Some trackers put his peak a little lower or higher; the video says more than 382,000.")
v('arena',"One Phone Notification Beat a Las Vegas Arena","Stream After Hours","@StreamAfterHoursRecaps","One Phone Notification Did More Than a Las Vegas Arena","""
Ninja's surprise stream with Drake raised Twitch's viewer record by 62 percent. A month later, a planned night in a new Las Vegas arena raised it by 6 percent.

Sources:
Engadget: https://www.engadget.com/2018-03-15-ninja-drake-twitch.html
Tubefilter, March 2018
PC Gamer, April 2018

"""+FAN.format("Ninja, Drake or Twitch")+"\n#ninja #drake #twitch","ninja,drake,fortnite,twitch,twitch record",["Engadget, March 15, 2018: 628,000 peak confirmed by Twitch","PC Gamer, April 23, 2018: 667,000 at Ninja Vegas","Kotaku, February 2018: over 388,000 for Dr Disrespect, per Twitch","Our arithmetic: 628/388 = up 62%; 667/628 = up 6%"],"The comparison is growth in the record, not total viewers. The arena stream had more viewers.")
v('checks',"Nobody Knows Who Really Won This Twitch Record","Stream After Hours","@StreamAfterHoursRecaps","Nobody Knows Who Really Won This Twitch Record","""
In early 2018, Tyler1 and Dr Disrespect both looked like the most-watched streamer ever. One tracking site only checked every ten minutes, and Twitch gave an exact figure for only one of them.

Source:
Kotaku: https://kotaku.com/two-of-twitchs-biggest-streamers-are-fighting-over-a-vi-1822851806

"""+FAN.format("Tyler1, Dr Disrespect or Twitch")+"\n#tyler1 #drdisrespect #twitch","tyler1,dr disrespect,twitch,twitch record,streamer",["Kotaku, February 2018: over 388,000 per Twitch; tracker figures 365,123 and 379,678; checks every ten minutes; the arm wrestling argument","Engadget, March 15, 2018: Ninja and Drake, 628,000"],"The wave chart is an illustration, not real viewer data.")

_X=[("cx1","Checkmate in One, and xQc Missed It","Black to move, and there's a checkmate in one. xQc thought for 23 seconds and played a different check. Can you find it before the timer runs out?","168189837674","May 3, 2026","r5k1/ppp5/2np3p/3q1r2/5bNK/8/PP6/4RR2 b - - 3 30","Answer: 30... Rh5#. Played: 30... Bg5+ 31. Kh5 Qf7#. Clock 5:07.9 to 4:44.7."),
("cx2","3 Legal Moves. 2 Lose a Rook. Which One Did xQc Play?","xQc is in check, and the same knight attacks his rook. He has three legal moves, and two of them lose the rook for nothing. Where does the king go?","168664973432","May 13, 2026","8/3r1ppk/R6p/1p6/p5P1/2P2n1P/P4P2/4R1K1 w - - 1 29","Played: 29. Kf1 Nxe1 30. Kxe1. Engine, depth 20: Kf1 -0.3, Kh1 -4.2, Kg2 -6.6. xQc lost the game later."),
("cx3","xQc Found This Checkmate in 18 Seconds. Beat Him.","White to move, and it's checkmate in one on move ten. xQc's clock shows he took 18 seconds. Can you beat him?","168888246668","May 18, 2026","r3kb1r/pbpp1pp1/1pn2q1p/8/4P3/2NQ1N2/PPP2PPP/2KR1B1R w kq - 2 10","Played: 10. Qxd7#. Clock 9:07.4 to 8:49.2."),
("cx4","Every Move Loses Except One. Then His Opponent Left.","xQc is a whole rook down with White's queen next to his king. One move saves him. After he played it, his opponent abandoned the game.","166169314928","March 19, 2026","3q1rk1/8/5p1Q/6p1/1P6/1p5P/1P1pRPP1/R5K1 b - - 0 30","Played: 30... d1=Q+, and the game record ends there (won, game abandoned). Line shown: 31. Rxd1 Qxd1+ 32. Kh2 Qxe2, drawn by perpetual check (0.00, depth 24). Next best move: -4.7."),
("cx5","5 Pieces Left. Only One Move Saves xQc.","Five pieces on the board, 30 seconds on xQc's clock, and only one move that holds the game. What do you play?","167263185342","April 13, 2026","8/8/8/R7/5pk1/7r/3K4/8 w - - 4 61","Answer: 61. Ke2 (-0.3, depth 24); every other move is about -4.8. Played: 61. Ra4 Rh2+ 62. Ke1 Kg3 63. Kf1 Rh1+ 64. Ke2 f3+ 65. Ke3 f2 66. Ra2 f1=Q. xQc lost on time soon after."),
("cx6","Checkmate in 3. xQc Took a Pawn Instead.","White to move and force checkmate in three. The first move isn't a check and isn't a capture. Can you find it?","167276792288","April 13, 2026","8/p7/Q3p3/N2k4/8/1P1K4/P7/8 w - - 1 45","Answer: 45. Nc4 Kc5 46. Qd6+ Kb5 47. a4#. Played: 45. Qxa7, with checkmate on move 54.")]
_X+=[("cx7","4 Legal Moves. One Wins a Queen. xQc Missed It.","xQc is in check with only four legal moves, and one of them wins White's queen. Can you find it before the timer runs out?","167276643966","April 13, 2026","r3kb1r/pp3p1p/3p2pn/1Qp1p3/3nP2q/2N2P1P/PPPP1P2/R1B1KBR1 b Qkq - 3 11","Answer: 11... Nxb5 (about +4.6 for Black). Played: 11... Nc6 12. Qxb7 (about -3.0). Checkmate for White on move 18."),
("cx8","xQc Had 2 Queens and Still Lost. Find the Move He Missed.","One-minute chess, 19 seconds left, and one move forces checkmate. xQc gave check instead, got up to two queens, and still lost on time. Can you find the move?","167051468748","April 9, 2026","2k5/ppp5/3b4/8/3Q4/3P3P/PP4KP/2R5 w - - 3 24","Answer: 24. Qxd6, mate in 4 (depth 24), for example 24... c6 25. Re1 b6 26. Qxc6+ Kd8 27. Re8#. Played: 24. Qh8+. Lost on time, final position with two white queens."),
("cx9","One Quiet Move Wins a Bishop. xQc Missed It.","No check, no capture, and it still wins a whole bishop. xQc missed it. Can you find it?","167088914894","April 9, 2026","r1bq1rk1/pp1pbppp/5n2/2B1Q3/4P3/2N5/PPP2PPP/R3KB1R b KQ - 0 9","Answer: 9... d6 (about +4.7 for Black). Played: 9... Bxc5 (about -3.0). xQc lost later by resignation."),
("cx10","Two Checks. One Wins a Bishop. xQc Played the Other.","xQc has exactly two checks here. One wins a bishop. After the other one, he loses his queen three moves later. Which check do you play?","169546384830","June 1, 2026","r2qk1nr/pQp2pp1/4p2p/4b3/2Pp4/P2P3P/1P3PP1/RN2KB1R w KQkq - 0 12","Answer: 12. Qb5+ c6 13. Qxe5 (+5.2). Played: 12. Qc6+ Kf8 13. Qc5+ Bd6 14. Qxd4 Bb4+ 15. Qc3 Bxc3+. xQc lost the game later."),
("cx11","xQc Trapped a Queen on Move 7. Can You Find the Move?","Black's queen is attacking xQc's rook, and one move traps her completely. She has eleven squares to go to, and every one of them loses her. Can you find it?","169267827588","May 26, 2026","rnb1kbnr/pp1p1ppp/2p1p3/4P3/8/2NB1N1P/PPPP1Pq1/R1BQK2R w KQkq - 0 7","Answer and played: 7. Rh2 Qxh2 8. Nxh2 (+6.2). All 11 queen moves after 7. Rh2 can be captured (checked by program). 7. Rg1 Qxh3 lets her out (+2.0)."),
("cx12","Checkmate in 3. This Time xQc Found It.","White to move and force checkmate in three. xQc found it. Can you, before the timer runs out?","168192148000","May 3, 2026","r6r/pp2Q1p1/1k1p3p/8/3NP3/3P4/PPP2PPP/R4RK1 w - - 1 19","Answer and played: 19. Qxd6+ Ka5 20. Nb3+ Kb5 21. a4#.")]
for _k,_t,_d,_g,_dt,_f,_n in _X:
    v(_k,_t,"xQc Game Tape Fan Review","@xQcGameTapeFanReview",_t,"""
"""+_d+"""

Game: xQcow1, rated """+("1" if _k=="cx8" else "10")+"""-minute game on Chess.com, """+_dt+""".
https://www.chess.com/game/live/"""+_g+"""

"""+FAN.format("xQc or Chess.com")+"\n#chess #xqc #shorts","xqc,chess,chess puzzle,checkmate,chess tactics",["Game record: https://www.chess.com/game/live/"+_g+", read from the public dataset github.com/Jamie1377/chess-positional-complexity","xQcow1 is the account Chess.com's xQc page links to: https://www.chess.com/players/xqc","Position (FEN): "+_f,"Checked with Stockfish 19 lite. "+_n],"The opponent is a private player, so the video doesn't name them.")
