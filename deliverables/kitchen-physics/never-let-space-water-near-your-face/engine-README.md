# 2D explainer engine

Narrated 2D Shorts for the commentary, news, chess and review channels. Free tools only.

1. `scripts/<scene>.json` holds the lines. `python3 vo.py <scene>` narrates them with Kokoro (Apache 2.0), checks the speech with Parakeet speech recognition, and writes `out/<scene>.tl.json` with the time of every word.
2. `src2d/<scene>.js` draws each frame from the time `t`. `at('line', 'word')` gives the moment a word is spoken, so pictures and sound share one clock. `lib.js` has the captions and drawing helpers. `node render2d.mjs <scene> 1,2,3` previews frames; without times it renders the video.
3. `python3 mix2d.py <scene>` adds music, effects and narration.
4. `python3 qc.py <scene>` decodes the MP4, checks that the words survive the mix and match the captions, and makes a contact sheet.
5. `python3 deliver.py <scene>` packages the upload copy from `meta.py` and runs `tools/video_queue.py ready`.

Each scene's own files are in its `deliverables/<channel>/<video>/` folder. Voice and speech models are the `tts-models` and `asr-models` releases of k2-fsa/sherpa-onnx (use sherpa-onnx 1.12.26 for this Kokoro model).

## Long videos (15 minutes, horizontal)
1. Write one script per chapter (`scripts/subNN.json`, see `subscript.py`) and narrate with `vo.py`.
2. Draw the chapters: `src2d/submap.js` holds one picture per line id, `src2d/subkit.js` the reusable drawings.
3. `WIDE=1 CRF=20 node render2d.mjs subNN` for each chapter, `vsheet.py` for contact sheets, `longmix.py` for sound.
4. `shrink.py 26`, then `longjoin.py`, then `longqc.py <name>`. A 15-minute video comes out near 80 MB.
5. `deliver.py <name>` hands it over through the shared queue tool.

## Second long video (rec01 to rec12)

`PRE=rec` switches rl.sh, longmix.py, shrink.py and longjoin.py from the subathon chapters to the viewer-record chapters. `recscript.py` writes the scripts, `src2d/recmap.js` holds one drawing per spoken line, and `chkr.py` lists any cue word that isn't in the narration.

## Chess Shorts
`src2d/chesskit.js` draws a chess puzzle Short from `scripts/cxN.board.json` (positions, moves, marks, headings, timed to spoken words); `src2d/cxN.js` is one line. `chess_mine.py` finds candidate positions in the public game dataset and `chess_verify.py` checks them with Stockfish. After `vo.py`, run `cxcheck.py cxN`: it fails on an illegal move. Don't mark the answer square before the countdown ends.
