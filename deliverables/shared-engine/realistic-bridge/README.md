# Realistic bridge: three.js scenes, path-traced in Blender Cycles

Animate and preview a scene in three.js (seconds per look), then render the same scene with real glass, metal, wood, skin-like materials, soft light and focus blur. See `egg-still.jpg`.

1. The scene uses this folder's `src/common.js`. Give each material a `name`.
2. `node export.mjs egg x/egg` writes geometry, camera, per-frame positions and caption overlays (24 fps). Add `0,2,12` for a few test times.
3. `look_egg.py` maps material names to realistic ones from `looks.py`: `wood()`, `tiles()`, `glass()`, `glove()`, `cloth()`, `simple()`. Names it doesn't list keep their three.js color.
4. `python3 bridge.py x/egg f/egg look_egg --w 648 --resume` renders. About 3 to 5 seconds a frame on 4 cores, so 45 to 60 minutes for a 33-second Short. `--only 0,3` makes stills.
5. `bash comp.sh egg` grades and adds captions, then `python3 finish.py egg <slug> 2` adds sound.

Setup: `pip install bpy scipy numpy pillow soundfile kokoro-onnx`, and `npm i` with `../package.json`. Never name a script `cycles.py`: it breaks Blender's renderer.
Works best for objects. Cartoon characters keep their shapes, only the materials and light change.

## Paused work (2026-12-30)

Fully animated with sound cues and descriptions, not fully rendered: `egg`, `forks`, `cut`, `cloth`, `globe`, and `bolt/` (run `python3 bolt.py --out f_bolt --resume`, then `python3 bolt_post.py`). To finish one: narration (`tts_egg.py`, `tts_kp3.py` for forks and cloth, `tts_cut.py`, `tts_globe.py`), `export.mjs`, `bridge.py`, then `bash ship.sh <scene> <slug> <thumbnail second>`. `ship.sh` also runs `split.py` for `cut`.
