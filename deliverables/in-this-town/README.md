# "In this town" blocky story Shorts

Original three.js animation on top of `../shared-engine`. Copy `shared-engine` to a work folder, put this folder in it as `town/`, replace `mix.py` with the one here (adds the `fart` sound), and run from the work folder:

    python3 town/lines.py          # narration (voice am_michael) and its timings
    node make.mjs look town/x.js   # stills
    node make.mjs build town/x.js  # finished MP4

`lib.js` has the characters, world and captions; `kit.js` the shared cast and props.
