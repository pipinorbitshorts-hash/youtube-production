# Sources: The Pixel War

| Claim | Source |
|---|---|
| Fewer than 7% of dots survived across three editions; canvas grew twice in 2022; 32 colours; white only at the end | https://arxiv.org/html/2408.13236v2 |
| More than 10 million people, about 160 million dots (so about 15 each); xQc's record of 233,000 viewers; his death threats statement; 2023 return on July 20 | https://en.wikipedia.org/wiki/R/place |
| Kameto's 420,000 peak on the last day; Ibai, Rubius and Auronplay | https://streamscharts.com/news/reddit-place-2022-overview |
| French flag in the bottom left; BTS fans asked for help in return for streaming the next single; BTS logo on part of the flag; script on GitHub; flag first to go; friendly goodbye | https://www.xataka.com/servicios/reddit-place-se-ha-convertido-enorme-campo-batalla-streamers-espanoles-franceses |
| Kameto denied using bots; Spanish side used scripts later; a streamer's face lost while he slept; Rubius's message (translated from Spanish) | https://www.vidaextra.com/cultura/reddit-place-guerra-franceses-espanoles-conflictos-pixelados-tratados-paz-mayor-batalla-internet |
| "Destroying everything" at first; avoided osu! for its size; retreat from Hololive; false tip from the Turkish side; logo wiped | https://jamtest.dexerto.com/entertainment/how-xqc-stole-the-show-during-r-place-2022-1800071 |
| Blue corner lost to a flag, then to xQc's logo, blue at the end; osu! reclaimed; over 1,800 tiny crewmates; "embassy" servers | https://knowyourmeme.com/editorials/how-reddits-rplace-brought-the-internet-together-for-four-glorious-days-of-war-on-canvas |
| Directing his chat minute by minute | https://knowyourmeme.com/memes/events/rplace |
| About 180 people in one university's chat room; shared room with rival universities; helped rebuild another community's heart | https://www.pittwire.pitt.edu/pittwire/features-articles/redditors-hail-to-pitt |
| Elden Ring and Hollow Knight shared picture | https://kotaku.com/rplace-reddit-april-fools-elden-ring-hollow-knight-word-1848747948 |
| France claimed the win; Eiffel Tower, footballer, astronaut | https://leclaireur.fnac.com/article/84646-r-place-la-guerre-des-pixels-qui-a-dechaine-les-passions-sur-reddit-et-twitch/ |
| Overlay plans used by groups | https://www.littleshyfim.com/place/place2022 |

xQc's peak is reported as 233,000 by some outlets and 293,000 by others. The video says "more than two hundred and thirty thousand".

## Our own simulation
`sim.py`, results in `data/res.json`. A 100 by 100 picture, one dot per person every 300 to 320 seconds. Attackers click at random, fixers click a dot that looked wrong three seconds ago. 10,000 attackers leave 36% after one turn and 14% after two. 200 fixers rebuild from nothing in 4 h 19 min (25 by 25: 16 min). Long fights against 200 fixers settle at 0.03% wrecked for 100 attackers, 1.5% for 200, 9% for 220 and 50% for 400. Forty attackers over eight unguarded hours wreck 31%.

No stream footage, screenshots, music or real voices are used. The osu! circle and BTS lettering are plain redrawings used to say which group is meant. Music and sound effects are synthesized by our own code. Voices: Kokoro (Apache 2.0). Fonts: OFL.
