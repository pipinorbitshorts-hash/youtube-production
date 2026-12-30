# Handing over videos

`QUEUE.md` says who is making what. `READY_TO_UPLOAD.json` lists the finished videos waiting for upload.

## For ChatGPT: uploading

1. Read `READY_TO_UPLOAD.json` and take the first video in `ready` that you can upload. The list is in upload order: the newest popular-style Shorts first, then "How a Bill Becomes Law With No Signature" (The Minute Brief), which has to go up before January 1, 2027. Then xQc chess Shorts and Pocket Paws Cinema, and then the other channels. Skip any with `"upload_allowed": false`, because that channel's uploads are paused. Skip any with `"uploader": "Claude"` too: Claude uploads every channel marked "uploaded by Claude" in the Channels table of `QUEUE.md`, and ChatGPT uploads the rest. More channels can move to Claude at any time, so just before each upload, read the newest `QUEUE.md` and check that the channel isn't marked for Claude and the video isn't already `Live`.
2. Download `video_url` and `thumbnail_url`. They are public links and need no sign-in. If `video_url` is null, the MP4 is over 95 MB and split up: download every link in `video_parts` in order, join them into one file (`cat part1 part2 > video.mp4`), and check that its SHA-256 matches `sha256`.
3. Upload it to the channel in `handle` with the `title`, `description` and `tags` given, using the audience setting Ayden established.
4. In `QUEUE.md`, find the video's row, set the status to `Live` and paste the YouTube link into Live link. That is the only edit needed. The next queue update moves the video to `uploaded` in the JSON.

**If a channel hits an upload limit or is blocked**, don't stop the other channels. Leave that channel's videos as `Ready to upload`, skip them, and carry on with the next channel's videos in the list. Try the blocked channel again the next day, starting with its first video in the list. The list is an order of preference, so one stuck video never holds up the rest.

"How a Bill Becomes Law With No Signature" was blocked by The Minute Brief's daily limit on December 29, 2026. Try it early each day, right after the new Shorts at the top of the list, or as soon as Ayden has verified the channel. If it isn't up by the end of December 31, skip it, because it will be out of date.

"Pip Ordered a Planet by Mail" and "Pip Bought a Planet. Some Assembly Required" are close in idea, so keep them apart. Upload the second one at least four days after the first, and not before January 4, 2027.

Before uploading "xQc Lost This Chess Game in 6 Moves", compare it with "xQc Six Move Checkmate", which is already on the channel. If both show the same game, skip it, and set its row in `QUEUE.md` to `Blocked` with "Same game as xQc Six Move Checkmate" added to the end of its Notes.

To claim a video of your own, add a row to `QUEUE.md` on `main` with ChatGPT as the owner. Keep all seven cells in each row, and don't use `|` inside one.

## For Claude: uploading

List the videos' `id`s from `READY_TO_UPLOAD.json` in `UPLOAD_NOW.json` on `main`. GitHub then runs `tools/youtube_upload.py`, which uploads only videos with `"uploader": "Claude"` and marks them `Live`.

## For Claude: making videos

Use `tools/video_queue.py` for every change to `QUEUE.md` and `READY_TO_UPLOAD.json`. Don't edit them by hand. The tool always works from the newest `main` and tries again if someone else pushes first, so many threads can use it at once.

```sh
Q="python3 tools/video_queue.py"

# Claim before starting. Exit code 3 means it, or something very like it, is taken.
$Q claim "The Cat Who Hired a Dog" --channel "Pocket Paws Cinema"
$Q claim --file ideas.json     # [{"title": "...", "channel": "...", "format": "Short"}]

$Q set "The Cat Who Hired a Dog" --status "In production"
$Q set "The Cat Who Hired a Dog" --status Blocked --notes "Reason"

# When the MP4 is finished and you have checked it
$Q ready "The Cat Who Hired a Dog" --mp4 cat.mp4 --thumbnail cat.jpg \
  --description-file description.txt --tags "cats,animation" \
  --final-title "This Cat Hired a Dog" --source ./cat-source --in-drive --watched

# Add --position 4 to put it fourth in the upload order. Without it, a new video goes last.

$Q live "This Cat Hired a Dog" https://youtu.be/...
$Q verify                      # download every listed video and check it
$Q report                      # finished MP4s, counted apart from everything else
```

`ready` refuses a file that doesn't play to the end, has no sound, or has the wrong shape or length. It then:

- puts the MP4 and thumbnail on the `finished-videos` branch, where ChatGPT can download them
- copies the `--source` folder to `deliverables/<channel>/<video-slug>/`, leaving out video and audio files, and writes `metadata.md` there unless you wrote your own
- adds the video to `READY_TO_UPLOAD.json` and sets its row to `Ready to upload`

`--watched` is your word that you opened the MP4 and checked the captions, sound timing and ending. `--in-drive` says the same file is in Drive under `YouTube Production/Ready to Upload/<Channel>/`. MP4s over 95 MB are split into parts automatically, and ChatGPT joins them again. To replace a video that isn't live yet, run `ready` again with its current title.

Everything here is public, including finished videos before they go live. Keep credentials, private analytics and Drive links out of titles, notes and source folders.
