# Sources and rights

- Story, characters, 3D models, animation: original, made in code for this video (`code/src`). No stock footage or images.
- Music and sound effects: original, synthesized by `code/synth.py` and `code/audio.py`. No samples.
- Voices: Kokoro 82M (Apache 2.0), model files from the kokoro-onnx GitHub releases. Biscuit af_heart, Mr. Whistle bm_fable, Captain Dash am_puck, Bim af_sky and Bom am_echo pitched up, Granny Thimble bf_emma, Professor Odds bm_lewis, the record bf_isabella. No real person is imitated.
- Lettering: Lilita One (SIL Open Font License), from the `@fontsource/lilita-one` package.
- Libraries: three.js (MIT), Playwright (Apache 2.0), esbuild (MIT), ffmpeg.
- Fiction. Magnets really do weaken quickly with distance; the rest is made up.

# Rebuild

`npm ci`, then `python tts.py`, `node render.mjs info`, `python audio.py`, `node render.mjs full` (8-second pieces, safe to stop and restart), then join `out/seg/*.mp4`, run `level.sh`, and add `out/mix2.m4a`. `node thumb.mjs` makes the thumbnail. Set `CHROME` to a Chrome or Chromium binary.
