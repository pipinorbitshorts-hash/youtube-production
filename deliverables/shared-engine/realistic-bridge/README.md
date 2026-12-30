# Realistic bridge: three.js scenes, path-traced in Blender Cycles

Animate and preview a scene in three.js (seconds per look), then render the same scene with real glass, metal, wood, skin-like materials, soft light and focus blur. See `egg-still.jpg`.

1. The scene uses this folder's `src/common.js`. Give each material a `name`.
2. `node export.mjs egg x/egg` writes geometry, camera, per-frame positions and caption overlays (24 fps). Add `0,2,12` for a few test times.
3. `look_egg.py` maps material names to realistic ones from `looks.py`: `wood()`, `tiles()`, `glass()`, `glove()`, `cloth()`, `simple()`. Names it doesn't list keep their three.js color.
4. `python3 bridge.py x/egg f/egg look_egg --w 648 --resume` renders. About 3 to 5 seconds a frame on 4 cores, so 45 to 60 minutes for a 33-second Short. `--only 0,3` makes stills.
5. `bash comp.sh egg` grades and adds captions, then `python3 finish.py egg <slug> 2` adds sound.

Setup: `pip install bpy scipy numpy pillow soundfile kokoro-onnx`, and `npm i` with `../package.json`. Never name a script `cycles.py`: it breaks Blender's renderer.
Works best for objects. Cartoon characters keep their shapes, only the materials and light change.
