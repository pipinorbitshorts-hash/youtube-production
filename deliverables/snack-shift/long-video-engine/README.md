# Snack Shift long-video engine

Makes 15 minute, 1920x1080 animated stories with speaking snacks. Built for "The Fridge Won't Close".

How it works: three.js bakes every character, prop and background once as a 3D picture. Python then animates those pictures in 2D, so a frame takes about 0.07 seconds. Voices come from Kokoro 82M. Music and sound effects are synthesised.

## Set up
1. `npm install`, and a Chromium for playwright-core (set its path in `bake*.mjs`).
2. A Python environment with skia-python, numpy, scipy, soundfile, onnxruntime and kokoro-onnx.
3. Kokoro model files (`kokoro-v1.0.onnx`, `voices-v1.0.bin`); set their path in `gen.py`.
4. `node bake_props.mjs all` writes the pictures to `out/spr/`. Delete `out/spr/bot.json` after baking new props.

## Make a video
A story is one Python file with a `build()` that returns scenes. See `fridge.py` in `deliverables/snack-shift/the-fridge-wont-close/`.

1. `python gen.py <story>` makes the voices and prints scene lengths.
2. `python still.py <story> 4 480 out/x.jpg 2:/12` draws 12 frames of scene 2 for checking.
3. `python mix.py <story>` makes the soundtrack.
4. `python render.py <story>` draws the video on four processes (about 20 minutes for 15 minutes of video).
5. `bash master.sh <story>` joins them, sets loudness to -14 LUFS and keeps the file under 95 MB.
6. `python pack.py <story> <slug> x` writes the script, captions and source notes.
