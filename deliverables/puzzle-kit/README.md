# Puzzle and game kit

Helpers used by the puzzle, game, debate and driving Shorts, on top of `deliverables/shared-engine`. Copy these files over a copy of that folder.

- `kit7.js` (goes in `src/`): captions timed from the narration, countdowns, `person()` cartoon people that talk, confetti, `Poly` for pipes
- `tts7.py`: narration and timing file from `scripts/lines.py`
- `audio7.py`: music, sound effects and final mix
- `render.mjs`, `rq.sh`: stills, full renders and a render queue
- `qc.py`: checks the finished MP4 and makes a contact sheet from it
- `ship.py`: hands a finished video to `tools/video_queue.py`

## Extra helpers
- `capw.py` lists captions wider than the safe width. `common.js` also shrinks any caption that is too wide.
- `cap.py scene line "caption"` changes one caption in both the script and the timing file.
- `fin.sh scene...` mixes and checks each scene as soon as its render ends.
- A sound name that the mixer does not know stops the mix. After changing a sound, run the still frames again before mixing.
