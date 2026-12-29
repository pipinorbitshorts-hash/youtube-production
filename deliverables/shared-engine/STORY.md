# Story toolkit

Write who is there, what they do and when. The toolkit handles rigs, walk cycles, faces, camera, matching sound effects, music, narration, rendering, thumbnail, captions file, metadata and checks.

```sh
./setup.sh                                        # once per machine
node make.mjs look  stories/x.js                  # 18 stills on one sheet plus a list of problems, in under a minute
node make.mjs look  stories/x.js 0,3.2,8          # stills at exact times
node make.mjs build stories/a.js stories/b.js     # finished videos, rendered side by side on every core
```

Results land in `out/`: `x.mp4`, `x-thumbnail.jpg`, `x.srt`, `x.metadata.md`, `x.qc.json` and `x_sheet.jpg` (stills taken from the finished MP4). `build` prints PASSED or FAILED for each video. Passing means the file is sound. Someone still has to watch it before `video_queue.py ready --watched`.

`stories/dog-taught-him-to-fetch.js` is a complete 35-second example.

## A story

```js
// FORMAT: short          (or "FORMAT: long" for 1920x1080)
import {story} from '../src/story.js';
const S=story({dur:32,set:'kitchen',time:'night',meta:{title,channel,handle,description,tags,thumbAt:12,thumbText:'*Oops*'}});
const cat=S.add('cat',{at:[-1,0,0]}), box=S.add('box',{at:[1,0,0]});
cat.walk(1,2.5,[.2,0,0]).pose(2.6,'sniff').feel(3,'shock').emote(3,'!');
S.cap(0,2,'The box *moved*').cam(0,'wide',[0,1,0]).cam(3,'close',cat).song('sneaky');
S.play();                 // always last
```

Units: a character is about 2 tall. x is left and right (about -2 to 2 fits a Short), y is up, z is toward the camera. Times are seconds.

**Characters:** pip, person (`skin hair top pants style:short|long|bun|cap|curly`), penguin, cat, dog, fox, moonfox, bunny, hamster, bear, raccoon (animals take `coat belly stripes scale`), fish, octopus, chips, donut, candy, gummy, cookie, soda, popcorn, choc, juice, fry, fryBox, toast, egg, lemon

**Props:** box, biscuit, ball, yarn, bone, fishTreat, bowl, table, ramp, lamp, button, door, flag, sign (`text`), rocket, star, helmet, rock, footprint, podium (`text`)

**Sets:** moon, orbit, ship, kitchen, living, park, snow, reef, street, stage, plain (`look:{color}`). `time:'night'` works on kitchen, living, park and snow. The street is night unless `time:'day'`.

## Actor methods (all chain)

| Call | Does |
| --- | --- |
| `walk(t0,t1,[x,y,z])` `run(...)` | Steps, body bounce, footstep sounds. Turns to face the way it goes. |
| `hop(t0,t1,to,{h})` `toss(t0,t1,to,{h,spin,land})` `fall(...)` `roll(...)` `slide(...)` | Jumps, throws, drops, rolls, glides. Each adds its sound; `sfx:false` turns that off. |
| `place(t,to)` | Cut to a new spot |
| `pose(t,name)` | idle wave cheer reach hold push think shrug point panic scared sad sit sleep sneak pounce tap dig sniff stretch dance tremble lean fly float |
| `feel(t,mood)` | neutral happy joy shock scared sad angry smug sleepy asleep focus love |
| `look(t, actor or [x,y,z] or 'cam' or null)` | Head and eyes follow it |
| `turn(t,radians)` | Face a direction. 0 is the camera; `null` returns to normal. |
| `spin(t0,t1,turns,'y')` `scale(t,k)` `squash(t,k)` `show(t)` `hide(t)` `emote(t,'!')` | |
| `heldBy(actor,t0,t1,{hand:'R'/'L'/'mouth'/'head'})` | Carry something. Use `place` when it is let go. |
| `set(t,value)` | Open a door or box (0 to 1), press a button, change a podium's text |

A character's moves can't overlap in time; the toolkit stops with a message if they do.

## Scene methods

- `cam(t, 'wide'|'mid'|'close'|'face'|'low'|'top', actor or [x,y,z], glideSeconds, {side,d,h})`. No glide means a cut. Aim a group shot at a point, not an actor.
- `cap(t0,t1,'plain *highlighted*\nsecond line',{size})`
- `vo(t,'text',{voice,speed,actor})` for narration. With `actor`, that mouth moves. Voices: am_puck, am_michael, af_heart, af_bella, bm_george, bf_emma and the other Kokoro voices. Pip and the snacks don't speak.
- `song(style,t0,t1)`: playful sneaky chase space calm spooky show news lofi triumph sad island. Key and tempo shift with the file name, so videos don't share one tune. Leave gaps for jokes.
- `sfx(t,name,volume)`: step thud bigthud boing pop click snap whoosh fall rise roll alert tada sparkle ding wrong splash fizz puff squeak meow bark purr tick drum sadtrombone engine bubble heart laser zip
- `fx(t,'confetti'|'sparkle'|'stars'|'splash'|'smoke'|'dust'|'bubbles', actor or point)`, `shake(t,amount,seconds)`
- `hud((ctx,t,text)=>...)` draws 2D on top (counters, timers, scoreboards). `each(t=>...)` runs your own three.js code each frame. `S.scene` is the scene.

## What the checks catch

Wrong size or length, no sound, loudness off -14 LUFS, frozen or black stretches, decoding errors, captions too wide or overlapping, narration that overlaps or runs past the end. They also note captions that go by too fast, silence, and Shorts under 30 seconds. They can't tell whether a story is clear or funny, so look at the sheet and watch the video.

## Keep each video its own

Reuse the cast, not the plot. YouTube's rules on repetitive content are about the same storyline with small changes, so each file should have its own situation, turn and ending.
