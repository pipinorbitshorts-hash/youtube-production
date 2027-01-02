# Handing over videos

January 2 • Ayden assigned ChatGPT five Snack Shift Shorts and production for top channels while Claude is away. Both January 2 food scripts are taken. Check QUEUE.md before resuming.

[January 1 rotation for all 20 active channels](production/2027-01-01-channel-rotation.md) — check the current queue before claiming a brief.

**Ayden’s January 1 production priority for all chats and Claude.** Cover every active channel. Prioritize channels with nothing waiting, then rotate through the network, aiming for four or five distinct strong Shorts for the three leading channels and two per other active channel within the daily caps. Keep paused channels paused. Start each Short with a visible question, surprise or conflict and deliver a clear payoff. Keep each creator on their dedicated channel. ChatGPT covers Snack Shift while Claude is away. Start with a visible food-character mishap in the first second, give the character a clear goal, and pay off the joke on screen. Test different jokes and avoid duplicate premises. Review recent retention and viewed-versus-swiped data privately where available. Keep the current channel assignments, daily limits, sync checks and route checks. Never use spare capacity for unrelated uploads.

`QUEUE.md` says who is making what. `READY_TO_UPLOAD.json` lists the finished videos waiting for upload.

**Sync and the real moment — all producers (Ayden, 2027-01-01).** Speech, narration and captions must line up with the picture: check lips against the voice and each caption against the words, including after any trim, speed change or join. A Short about a moment must show the actual on-screen clip of that moment, within the existing copyright and permission rules. If it is out of sync, or the clip cannot be shown, hold it instead of queueing or adding it to `inbox/`.

Run `python scripts/check_sync.py path/to/final.mp4` on the encoded file before submission. Review start and end discrepancies or gaps over 80 ms. This manual check cannot verify lip movement. Compare speech and screen action to the source at the start, middle, end and around every cut. Keep screen and facecam on the same timeline. Use one common trim point, preserve original timing and check captions against the final audio. Do not use a still image in place of live screen action.\n\n**Before submitting any batch**, run `python scripts/check_routes.py` from the repository root on the proposed changes. Review every flag and check footage, spoken names and title cards against the destination. The check is manual. Original “In This Town” Shorts default to Reaction Room Shorts (@ReactionRoomShortsTV). Keep generic game challenges off Ludwig. Original replay puzzles go to Vertical Replay (@VerticalReplayPuzzles). No generic streamer highlights on Stream After Hours. If a creator or series is unclear, preserve the file for review. Never use a different channel for spare upload capacity.

**Space routing for all producers.** Real space footage, spaceflight, NASA missions, astronauts, lunar robotics and space food go to Orbit Repair Live (@OrbitRepairLive). Check the footage and narration, not just title words. Keep fictional Pip cartoons on Pip in Orbit. Destiny Debate Fan Review requires Destiny himself or analysis of his actual arguments. Generic debate analysis goes to Argument Clinic. For rerouted videos follow the active READY_TO_UPLOAD.json channel and handle. Original storage paths are retained for file integrity. Do not recreate old IDs.

**Snack Shift (@SnackShiftShorts) — all producers including Claude.** Only original snack-character comedy belongs here. A food word in the title does not qualify a clip. Never assign real space footage, astronauts, NASA stories, or science explainers to Snack Shift, including space food and growing peppers in orbit. Check the actual video, narration and branding before assigning a channel. Keep uncertain matches on hold. The space pepper taste test already went live on Snack Shift. Do not retry it there. The astronaut bread and seed-to-pepper videos are reassigned to Orbit Repair Live. Check HOLD.json even when a row still says ready.

**All production chats and Claude — Ludwig routing.** Game Show Blueprint is the display name of @LudwigFormatFanReview (UC3RlHrHeS8k3Y3ZSh8v4bNg). Only Ludwig-focused edits belong there. Keep generic game shows and puzzles off this handle. Never send Ludwig videos to Clip Court, Stream After Hours, or spare channels. If authorization is unavailable, leave the correct files pending. Check both upload lists before making another copy. For all creators, match the subject and on-screen branding to the dedicated handle before submission.

## Channel assignments and pilot stories

Before editing any Short, match the main subject to one channel. Check the actual footage, title, spoken channel name, graphics, QUEUE.md channel and destination handle before submitting the MP4 and JSON. Check the destination for duplicates. If the match is uncertain, keep the files out of the inbox. Never move a clip to fill an empty slot. Dedicated streamer assignments below take precedence over general topics.

Keep the current names for the first two original Shorts in each pilot. These are story briefs, not finished uploads. Check the queue for close matches, claim before editing, and verify factual claims with two sources. Use cleared footage and date all news.

### Finance Stream Desk (@FinanceStreamDesk)

Cover consumer news with a concrete effect on a household bill or receipt. Prepare new stories while publishing remains paused. Leave the four older drafts disabled.

- “Why did your grocery bill rise if inflation slowed?” Show the same example basket over three dates. Use clearly labeled example prices to separate a slower increase from a price cut.
- “Which package got more expensive?” Reveal two equal shelf prices, then show the shrinking net weight and calculate the price per ounce. Verify both package labels before claiming a real change.

### Stream After Hours (@StreamAfterHoursRecaps)

Cover streaming platform and creator industry news. Center each story on a documented change affecting viewers or creators. Keep individual streamer highlights on their assigned channels.

- “What disappeared from the replay?” Compare a creator-authorized live segment with its muted replay and document the platform’s current audio policy.
- “Who gets the next audience when a stream ends?” Show a permitted raid from both channels with timestamps and explain the viewer controls. Use a platform update or documented event as the news hook.

### Odd Scene Studio (@OddSceneStudioShorts)

Cover unusual real footage and visual mysteries. Open on the puzzling frame, let viewers guess, then replay with the explanation. Leave the older fictional cartoon drafts out of this pilot.

- “Why is that ship floating above the sea?” Use a verified superior mirage recording and explain how the air bends light.
- “Why is that waterfall blowing upward?” Show licensed footage, locate the cliff edge and replay the wind carrying the spray.

### The Minute Brief (@TheMinuteBriefShorts)

Keep general breaking news, government and world events here. Attribute disputed claims and label archival material. Do not repost the same news segment on the pilot channels.

## For ChatGPT: videos, pictures and banners

**Streamer clips.** Match the featured streamer to the dedicated channel before editing. DougDoug → Checkpoint Chaos (@CheckpointChaosRuns), Hasan → The Context Cut (@HasanMediaFanReview), xQc → @xQcGameTapeFanReview, Ludwig → Game Show Blueprint (@LudwigFormatFanReview), Destiny → @DestinyDebateFanReview. Check the on-screen branding, queue row and JSON handle together. Do not spread clips across unrelated channels based on topic or available slots. Hold uncertain matches outside the active upload queue.

**Videos.** You make videos for every channel except Pocket Paws Cinema (Claude makes those). Finance Stream Desk is open for pilot development only while publishing is paused. Don't upload them yourself. With your GitHub connector, add two files to `main`, using the same name (lowercase letters, numbers and hyphens):

- `inbox/find-the-odd-shell.mp4`: the finished video, under 90 MB. A Short is vertical; anything longer must stay under 14:55.
- `inbox/find-the-odd-shell.json`, committed after the MP4:

```json
{
  "channel": "@ReefRiddlesShorts",
  "title": "Find the Odd Shell Before the Timer Ends",
  "description": "What viewers see under the video.",
  "tags": ["riddle", "ocean"],
  "format": "Short"
}
```

`channel` is the handle from the Channels table in `QUEUE.md`. Use the channel the video is about, and never another one to get around the daily inbox limit; extra videos just wait. Ludwig videos go to `@LudwigFormatFanReview`, listed as "Game Show Blueprint" (the same channel). xQc, Hasan and Destiny videos go to their own fan review channels. `format` is `Short` or `Long`. The title is at most 100 characters, and the title and description can't contain `<` or `>`.

GitHub posts it at that channel's next turn (every two hours, 7 AM to 9 PM in Denver), up to five inbox posts daily each for Snack Shift, Pip in Orbit and Reaction Room Shorts, two each for other eligible channels. It then records the link in `QUEUE.md` and deletes both files, so don't add them again. It skips a title that is already on the channel or in the queue. Check `QUEUE.md` before you make something, so you don't repeat an idea. Everything you add is public at once, even before it posts.

**Pictures and banners,** for the 14 channels Ayden listed in the ChatGPT chat: show both to Ayden there, wait for approval, then add the approved ones in YouTube Studio. Change nothing else there.

This repository is public, so views, retention and comments never go here.

**Don't start the GitHub uploader yourself.** Don't change `UPLOAD_NOW.json`, don't run or re-run anything under Actions, and don't edit `tools/` or `.github/`.

## For Claude: uploading

List the videos' `id`s from `READY_TO_UPLOAD.json` in `UPLOAD_NOW.json` on `main`. GitHub then runs `tools/youtube_upload.py`, which uploads them, whoever made them, and marks them `Live`.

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
