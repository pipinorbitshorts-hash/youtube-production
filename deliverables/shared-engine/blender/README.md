# Blender (Cycles) engine

Free, original 3D made in Python with Blender's `bpy` module. Setup: `pip install bpy scipy pillow numpy`, plus ffmpeg.

- `lib.py`: scene, materials, simple shapes, easing, camera, render loop
- `cat.py`: furry cat with skeleton, paw IK, ears, pupils, blink and tail. `Cat(scale, palette, fur_n, headscale)` also makes kittens. Poses: `SIT`, `STAND`, `CROUCH`; blend with `mixp`. Test: `python3 cat.py`
- `man.py`: Mr. Odd, for Odd Scene Studio
- `post.py`: captions, synthesized music and effects, SRT, thumbnail, encode at -14 LUFS
- `sheet.py`: contact sheet of a frame folder

A film has `setup()` and `pose(t)`. `python3 film.py --prev 21 --out p` makes a quick preview, `--t 1.2 5` makes full-quality stills, and `--out frames --resume` renders everything. Use 4 CPU cores and expect about 5 to 10 seconds per frame at 720x1280, upscaled to 1080x1920.

`cat-still.jpg` shows the cat and kittens.
