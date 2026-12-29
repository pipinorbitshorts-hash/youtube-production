# Animal Shorts built but not rendered

Scenes for Pocket Paws Cinema and Reef Riddles, with sound (`../sfx.py`), voice lines (`../tts_reef.py`) and upload copy (`specs.json`) written. No MP4 exists for any of them yet.

Render order: snow, taxi, scale, liar, twins, bigger, goalie, photo, frogcow, race, hidden, mirror, bee, boxes, swallow, button.

To continue: put the scenes in `src/` beside the shared engine files, run `tts_reef.py` to recreate the voice files, render with `queue.sh`, check with `check.sh`, then hand over with `deliver.py`. Each takes about 4 to 5 minutes on 4 cores.

`button` still needs a look at its test pictures before rendering: the camera was just changed to hide the snail until the reveal.
