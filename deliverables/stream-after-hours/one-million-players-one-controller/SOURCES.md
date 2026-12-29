# Sources: 1 Million Players, 1 Controller

| Claim | Source |
|---|---|
| 1,165,140 participants, 122+ million commands, 16 days 7 h 45 min 30 s | https://blog.twitch.tv/en/2014/03/01/tpp-victory-the-thundershock-heard-around-the-world-3128a5b1cdf5 |
| About 86 commands per second | 122,000,000 / 1,410,330 s, our arithmetic |
| Start Feb 12, 2014; anonymous Australian programmer; Salty Bet; quiet first day and a half; "difficult not to make progress"; Guinness entry; finish Mar 1; next game about 13 days | https://en.wikipedia.org/wiki/Twitch_Plays_Pok%C3%A9mon |
| 20 to 30 s delay; ledge over 15 hours against under 2 minutes; activity groups 46/18/13/12/6/5%; about 1% of players with "down" in more than half their inputs; almost 3,000 hours at 1% noise; best noise around 40%; trolls can help at low noise; start9 from 4 to over 300 a minute, stalled over 8 minutes; thresholds 75% then 80%; nearly 400,000 voters, 54/28/18%; protest again about 10 days later with under 10% of the first protesters; 500-step park; 12 released on Feb 23 and longer "no"; about 10 times an average player | A. Aleta, Y. Moreno, EPJ Data Science 8, 22 (2019), https://epjdatascience.springeropen.com/articles/10.1140/epjds/s13688-019-0200-1 |
| Menu buffer, doorway funnel, shared document, trees took hours, bottle comparison by Sidney Carr (paraphrased) | https://kotaku.com/how-people-are-actually-making-progress-in-twitch-play-1525261786 |
| Maze for almost 24 hours; voting added after it | https://bulbapedia.bulbagarden.net/wiki/Twitch_Plays_Pok%C3%A9mon/Season_1 |
| "ANARCHY OR RIOT" from Twitch's account, Feb 18, 2014; the fossil near the top of the bag | https://knowyourmeme.com/memes/events/twitch-plays-pokemon |
| Final gauntlet reached after about 15 days | https://www.theloadout.com/twitch/plays-pokemon-retrospective |
| 787 guesses, median within about 1% | https://arxiv.org/pdf/1410.3989 |

## The simulation
`sim.c` and `demos.py`. One hero on a 20 by 9 map, one person's button per move, everybody sees the position from three moves earlier. "Steady" players press the best button for what they see. "Random" players press any direction. Average moves over 1,000 runs, each stopped at 3 million moves: 10% random 168,667; 20% 32,481; 40% 13,929; 60% 30,567; 80% 333,368. At 1%, 31 of 1,000 finished. At 100%, 22 of 1,000. At 0% every lap is identical, so it never finishes. Delay test (5% random, 200 runs): no delay 32, one move 1,335, two moves 33,570. Every floor square was tried for the single block, and only the one under the corner lets a perfect crowd finish.

It isn't the researchers' model and it isn't the real map. In our toy, adding trolls never helped, and the video says so.

No game or stream footage, art, music or real voices are used. Music and sound effects are synthesized by our own code. Voices: Kokoro (Apache 2.0). Fonts: OFL.
