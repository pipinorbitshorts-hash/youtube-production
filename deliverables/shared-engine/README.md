# Shared Shorts engine

**New videos: use the story toolkit in [STORY.md](STORY.md).** It has 27 characters, 20 props, 11 sets, automatic sound effects, narration, music, thumbnails, checks and batch rendering. The older scene files below still work the same way.

Free, original 3D scenes drawn with three.js in headless Chromium, plus sound made in Python.

- `src/common.js`: renderer, captions, easing, simple shapes, `face()` for snack faces
- `src/pip.js`: Pip (`makePip()`), Pip's ship, wrench and soda can
- `src/snack.js`: snack cast: `bag()` Chips, `donut()`, `candy()`, `gummy()`, `cookie()`, `soda()` Pop, `popcorn()`, `choc()`, `juice()`, and the vending machine
- `src/kitchen.js`: ramp race
- `render.mjs`: `node render.mjs pip 0,1,2` makes stills and a contact sheet; `node render.mjs pip` renders the full video. Set the browser path for your machine.
- `audio.py`: synthesized music and sound effects, mixed at -14 LUFS
- `tts.py`: optional narration with Kokoro (Apache 2.0), voice `am_puck`

Setup: `npm i`, `pip install numpy scipy soundfile kokoro-onnx`. Font: Lilita One (OFL).

Each scene calls `K.expose(t => ...)`, where everything is worked out from the time `t`, so any frame can be drawn alone. Shorts are 1080x1920 at 30 fps. For horizontal video, change `W` and `H` in `common.js`.

Pip and the snacks don't speak: expressions, sound effects and captions carry the story.
