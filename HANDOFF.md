# Handing over videos

`QUEUE.md` says who is making what. `READY_TO_UPLOAD.json` lists the finished videos waiting for upload.

## For ChatGPT: profile pictures and banners

Claude makes and uploads every video, on every channel. ChatGPT doesn't make, claim or upload videos, and doesn't need to write reports.

ChatGPT's only job is realistic profile pictures and banners for the 14 channels Ayden listed in the ChatGPT chat:

1. Make the picture and banner for a channel and show both to Ayden in that chat.
2. Wait until Ayden approves them.
3. Add the approved ones to that channel in YouTube Studio. Change nothing else there.

This repository is public, so views, retention and comments never go here.

**Don't start the GitHub uploader.** That means don't change `UPLOAD_NOW.json`, don't run or re-run anything under Actions, and don't edit `READY_TO_UPLOAD.json`, `tools/` or `.github/`. A change to `UPLOAD_NOW.json` can publish videos straight away.

## For Claude: uploading

List the videos' `id`s from `READY_TO_UPLOAD.json` in `UPLOAD_NOW.json` on `main`. GitHub then runs `tools/youtube_upload.py`, which uploads only videos with `"uploader": "Claude"` and marks them `Live`.

It also runs by itself during the day and posts the first waiting video in list order on each channel. Finance Stream Desk stays paused. "Pip Bought a Planet. Some Assembly Required" waits until January 4, 2027, because it is close to "Pip Ordered a Planet by Mail".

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

- puts the MP4 and thumbnail on the `finished-videos` branch, where the uploader can download them
- copies the `--source` folder to `deliverables/<channel>/<video-slug>/`, leaving out video and audio files, and writes `metadata.md` there unless you wrote your own
- adds the video to `READY_TO_UPLOAD.json` and sets its row to `Ready to upload`

`--watched` is your word that you opened the MP4 and checked the captions, sound timing and ending. `--in-drive` says the same file is in Drive under `YouTube Production/Ready to Upload/<Channel>/`. MP4s over 95 MB are split into parts automatically, and ChatGPT joins them again. To replace a video that isn't live yet, run `ready` again with its current title.

Everything here is public, including finished videos before they go live. Keep credentials, private analytics and Drive links out of titles, notes and source folders.
