# 2D explainer engine

Narrated 2D Shorts for the commentary, news, chess and review channels. Free tools only.

1. `scripts/<scene>.json` holds the lines. `python3 vo.py <scene>` narrates them with Kokoro (Apache 2.0), checks the speech with Parakeet speech recognition, and writes `out/<scene>.tl.json` with the time of every word.
2. `src2d/<scene>.js` draws each frame from the time `t`. `at('line', 'word')` gives the moment a word is spoken, so pictures and sound share one clock. `lib.js` has the captions and drawing helpers. `node render2d.mjs <scene> 1,2,3` previews frames; without times it renders the video.
3. `python3 mix2d.py <scene>` adds music, effects and narration.
4. `python3 qc.py <scene>` decodes the MP4, checks that the words survive the mix and match the captions, and makes a contact sheet.
5. `python3 deliver.py <scene>` packages the upload copy from `meta.py` and runs `tools/video_queue.py ready`.

Each scene's own files are in its `deliverables/<channel>/<video>/` folder. Voice and speech models are the `tts-models` and `asr-models` releases of k2-fsa/sherpa-onnx (use sherpa-onnx 1.12.26 for this Kokoro model).
