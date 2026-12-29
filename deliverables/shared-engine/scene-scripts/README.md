# Scene scripts

Self-contained source for the hand-animated Shorts: `footprints`, `cookie`, `fry`, `fox` and `paint`. It keeps its own copy of the engine modules, so updates to the shared engine don't change these videos.

```sh
node render.mjs fox 0,8,24.9                       # stills and a contact sheet
node render.mjs fox                                # full silent video
python3 finish.py fox moon-fox-wrong-helmet 25.4   # sound, encoding, checks and thumbnail
```

Timed sounds are in each scene's `window.AUDIO`. Set the browser path in `render.mjs`. Make `out/` and `done/` first. For new stories, start with the toolkit in `../STORY.md`.
