#!/usr/bin/env python3
"""Upload finished videos to YouTube with the official API. Runs in GitHub Actions.

UPLOAD_NOW.json holds {"ids": ["pip-in-orbit/pizza-to-the-moon"]}: the `id`s of
videos in READY_TO_UPLOAD.json, in order. An empty list
uploads nothing: it checks the sign-ins and marks videos that are already public as Live.
Each upload is public and not made for kids. The script refuses anything that is
paused or is already on the channel, and stops at the first
problem, including YouTube's daily limit. Credentials come only from repository
secrets; nothing here prints them.

On its schedule (or with "auto": true) it uploads the next waiting video on every
channel that has a saved sign-in, one per channel. It
skips titles already on the channel, and one channel's trouble never stops the rest.
"""
import datetime, difflib, hashlib, json, os, re, subprocess, sys, urllib.error, urllib.parse, urllib.request, zoneinfo
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = "https://www.googleapis.com/youtube/v3"
UPLOAD = "https://www.googleapis.com/upload/youtube/v3"
MAX_PER_RUN = 5
# Uploads a day on the schedule, spread over its eight runs. Channels not listed get all eight.
# To slow one down, add it here, e.g. {"@snackshiftshorts": 3}. 0 stops it.
PER_DAY = {}
# Videos ChatGPT drops into inbox/ (see HANDOFF.md) never go to these channels.
NO_INBOX = {"@pocketpawscinema", "@financestreamdesk"}
INBOX_PER_DAY = 2
INBOX_DAILY_OVERRIDES = {"@pipinorbiit": 5, "@snackshiftshorts": 5, "@reactionroomshortstv": 5}
# An inbox video whose title names one of these only goes to these channels.
CREATORS = {"ludwig": {"@ludwigformatfanreview", "@streamafterhoursrecaps"}, "xqc": {"@xqcgametapefanreview"},
            "hasan": {"@hasanmediafanreview"}, "destiny": {"@destinydebatefanreview"}}
LONG = 15 * 60   # seconds; YouTube removes longer videos from channels without a verified phone
# Handle -> names of its secrets: client ID, client secret, refresh token.
# Pip in Orbit has its own Google app. Every other channel shares one app.
# Videos that must not go up before a date, because they are close to another one.
NOT_BEFORE = {"pip-in-orbit/pip-planet-kit": "2027-01-04"}
# Videos to hold back until someone has checked something about them.
# HOLD.json lists their ids. A missing or broken file stops every upload.
HOLD = set(json.loads((ROOT / "HOLD.json").read_text()))
# Videos that are out of date after a day (Denver time).
NOT_AFTER = {"the-minute-brief/how-a-bill-becomes-law-with-no-signature": "2026-12-31"}
APP = ("YT_APP_ID", "YT_APP_SECRET")
CHANNELS = {
    "@pipinorbiit": ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"),
    "@snackshiftshorts": (*APP, "YT_TOKEN_SNACK_SHIFT"),
    "@kitchenphysicsexperiments": (*APP, "YT_TOKEN_KITCHEN_PHYSICS"),
    "@ludwigformatfanreview": (*APP, "YT_TOKEN_GAME_SHOW_BLUEPRINT"),
    "@destinydebatefanreview": (*APP, "YT_TOKEN_DESTINY_DEBATE_FAN_REVIEW"),
    "@hasanmediafanreview": (*APP, "YT_TOKEN_THE_CONTEXT_CUT"),
    "@xqcgametapefanreview": (*APP, "YT_TOKEN_XQC_GAME_TAPE_FAN_REVIEW"),
    "@streamafterhoursrecaps": (*APP, "YT_TOKEN_STREAM_AFTER_HOURS"),
    "@argumentclinicdebates": (*APP, "YT_TOKEN_ARGUMENT_CLINIC"),
    "@clipcourtbreakdowns": (*APP, "YT_TOKEN_CLIP_COURT"),
    "@reactionroomshortstv": (*APP, "YT_TOKEN_REACTION_ROOM_SHORTS"),
    "@worthawatchreviews-p1j": (*APP, "YT_TOKEN_WORTH_A_WATCH"),
    "@verticalreplaypuzzles": (*APP, "YT_TOKEN_VERTICAL_REPLAY"),
    "@checkpointchaosruns": (*APP, "YT_TOKEN_CHECKPOINT_CHAOS"),
    "@reefriddlesshorts": (*APP, "YT_TOKEN_REEF_RIDDLES"),
    "@orbitrepairlive": (*APP, "YT_TOKEN_ORBIT_REPAIR_LIVE"),
    "@oddscenestudioshorts": (*APP, "YT_TOKEN_ODD_SCENE_STUDIO"),
    "@pocketpawscinema": (*APP, "YT_TOKEN_POCKET_PAWS_CINEMA"),
    "@bendreviewdashcam": (*APP, "YT_TOKEN_BEND_REVIEW"),
    "@theminutebriefshorts": (*APP, "YT_TOKEN_THE_MINUTE_BRIEF"),
    "@financestreamdesk": (*APP, "YT_TOKEN_FINANCE_STREAM_DESK"),
}


NOTES = []
POSTED_INBOX = []


def note(text):
    """GitHub shows at most ten notices per step, so they are sent as one at the end."""
    print(text, flush=True)
    NOTES.append(text)


class Stop(Exception):
    pass


def call(url, data=None, headers=None, method=None, raw=False):
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(req, timeout=900) as r:
            return r.headers if raw else json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        try:
            body = json.loads(e.read())
            err = body.get("error")
            text = f"{err}: {body.get('error_description')}" if isinstance(err, str) else f"{err['errors'][0].get('reason')}: {err.get('message')}"
        except Exception:
            text = "no details"
        raise Stop(f"Google answered {e.code}: {text}") from None


def wrong_channel(handle, title, text):
    """Rules for the mix-ups that have happened (see HANDOFF.md)."""
    words = f"{title} {text}"
    if handle == "@snackshiftshorts" and re.search(r"\b(nasa|astronauts?|space station|spaceflight)\b", words, re.I):
        return "space videos belong on Orbit Repair Live"
    if handle == "@destinydebatefanreview" and "destiny" not in words.lower():
        return "only videos about Destiny go on that channel"
    if any(re.search(rf"\b{n}\b", title, re.I) and handle not in ok for n, ok in CREATORS.items()):
        return "that creator has their own channel"


def norm(title):
    return re.sub(r"[^a-z0-9]+", "", re.sub(r"#\w+", "", title.lower().replace("\u2019", "'")))


def sign_in(names):
    env = [os.environ.get(k, "").strip() for k in names]
    if not all(env):
        raise Stop("Missing secret: " + ", ".join(k for k, v in zip(names, env) if not v))
    # Says only which secret has the wrong shape and how, never what it holds.
    wrong = []
    for name, value, start, rest in zip(names, env, ("", "GOCSPX-", "1//"),
                                        (r"[\w-]+\.apps\.googleusercontent\.com", r"[\w-]{20,40}", r"[\w-]+")):
        if not value.startswith(start):
            wrong.append(f"{name} should start with {start}")
        elif not re.fullmatch(rest, value[len(start):]):
            wrong.append(f"{name} has missing or extra text")
    if wrong:
        raise Stop("; ".join(wrong))
    form = dict(zip(("client_id", "client_secret", "refresh_token"), env), grant_type="refresh_token")
    token = call("https://oauth2.googleapis.com/token", urllib.parse.urlencode(form).encode())["access_token"]
    return {"Authorization": f"Bearer {token}"}


def channel(auth):
    items = call(f"{API}/channels?part=snippet,contentDetails,status&mine=true", headers=auth).get("items") or []
    if len(items) != 1:
        raise Stop("The sign-in doesn't lead to exactly one YouTube channel.")
    c = items[0]
    return (c["snippet"]["title"], c["snippet"].get("customUrl", "").lower(),
            c["contentDetails"]["relatedPlaylists"]["uploads"], c["status"].get("longUploadsStatus") == "allowed")


def existing(auth, playlist):
    titles, page = {}, ""
    while True:
        r = call(f"{API}/playlistItems?part=snippet&maxResults=50&playlistId={playlist}{page}", headers=auth)
        for i in r.get("items", []):
            titles[norm(i["snippet"]["title"])] = i["snippet"]["resourceId"]["videoId"]
        if not r.get("nextPageToken"):
            return titles
        page = "&pageToken=" + r["nextPageToken"]


def download(url):
    with urllib.request.urlopen(url, timeout=300) as r:
        return r.read()


def check(v, vid, handle, titles):
    if v is None:
        raise Stop(f"{vid} isn't waiting in READY_TO_UPLOAD.json.")
    if vid in HOLD:
        raise Stop(f"{vid} is on hold in HOLD.json.")
    if wrong_channel(handle, v["title"], v.get("description", "")):
        raise Stop(f"{vid}: {wrong_channel(handle, v['title'], v.get('description', ''))}.")
    if not v.get("upload_allowed"):
        raise Stop(f"{vid} is paused.")
    if v["handle"].lower() != handle:
        raise Stop(f"{vid} is for {v['handle']}, but the sign-in is for {handle}.")
    if norm(v["title"]) in titles:
        raise Stop(f"{vid} is already on the channel: https://youtu.be/{titles[norm(v['title'])]}")
    if not v.get("video_url"):
        raise Stop(f"{vid} is split into parts, which this script doesn't join.")


def upload(auth, v):
    video = download(v["video_url"])
    if hashlib.sha256(video).hexdigest() != v["sha256"]:
        raise Stop(f"{v['id']}: the downloaded file doesn't match its checksum.")
    meta = {"snippet": {"title": v["title"], "description": v["description"], "tags": v["tags"], "categoryId": "1"},
            "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": False}}
    head = call(f"{UPLOAD}/videos?uploadType=resumable&part=snippet,status", json.dumps(meta).encode(),
                {**auth, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4",
                 "X-Upload-Content-Length": str(len(video))}, "POST", raw=True)
    done = call(head["Location"], video, {**auth, "Content-Type": "video/mp4"}, "PUT")
    if not v.get("thumbnail_url"):
        return done["id"], done["status"]["privacyStatus"]
    try:
        call(f"{UPLOAD}/thumbnails/set?videoId={done['id']}", download(v["thumbnail_url"]),
             {**auth, "Content-Type": "image/jpeg"}, "POST")
    except (Stop, OSError, KeyError, TypeError, ValueError) as e:
        print(f"::warning::Thumbnail not set for {v['id']}: {e}")
    return done["id"], done["status"]["privacyStatus"]


def reconcile(auth, handle, titles, ready):
    """Mark videos Live in the queue when they are already public on the channel."""
    ids, public = list(titles.values()), set()
    for i in range(0, len(ids), 50):
        r = call(f"{API}/videos?part=status&maxResults=50&id={','.join(ids[i:i + 50])}", headers=auth)
        public |= {x["id"] for x in r.get("items", []) if x["status"]["privacyStatus"] == "public"}
    for title, new in titles.items():
        if new in public:
            print(f"public {handle} {new} {title}")
    for v in ready.values():
        new = titles.get(norm(v["title"]))
        if v["handle"].lower() == handle and new in public:
            link = f"https://www.youtube.com/{'shorts/' if v['format'] == 'Short' else 'watch?v='}{new}"
            note(f"Already public, marking Live: {v['id']} {link}")
            subprocess.run([sys.executable, str(ROOT / "tools/video_queue.py"), "live", v["title"], link,
                            "--channel", v["channel"]], check=True)


def publish(auth, v):
    new, privacy = upload(auth, v)
    link = f"https://www.youtube.com/{'shorts/' if v['format'] == 'Short' else 'watch?v='}{new}"
    note(f"Uploaded {v['id']}: {link} ({privacy})")
    if privacy != "public":
        raise Stop(f"YouTube saved {link} as {privacy}, so the queue was left alone and the run stopped.")
    subprocess.run([sys.executable, str(ROOT / "tools/video_queue.py"), "live", v["title"], link,
                    "--channel", v["channel"]], check=True)
    return new


def pick(videos, titles, today):
    """The first waiting video that isn't on the channel yet, by exact or near-identical title."""
    for v in videos:
        if not NOT_BEFORE.get(v["id"], "") <= today <= NOT_AFTER.get(v["id"], "9") or v["id"] in HOLD or not v.get("video_url"):
            continue
        why = "handle" in v and wrong_channel(v["handle"].lower(), v["title"], v.get("description", ""))
        if why:
            note(f"Skipped {v['id']}: {why}.")
            continue
        name = norm(v["title"])
        near = next((t for t in titles if t == name or difflib.SequenceMatcher(None, t, name).ratio() > 0.9), None)
        if near is None:
            return v
        print(f"::warning::Skipped {v['id']}: it looks like https://youtu.be/{titles[near]}. Mark it Live in QUEUE.md.")
    return None


def inbox_items(handle):
    """(slug, details) of each inbox/<slug>.json and .mp4 pair for a channel."""
    found = []
    for f in sorted((ROOT / "inbox").glob("*.json")):
        try:
            d = json.loads(f.read_text())
            if d["channel"].lower() == handle and f.with_suffix(".mp4").exists():
                found.append((f.stem, d))
        except (ValueError, KeyError, TypeError, AttributeError) as e:
            note(f"inbox/{f.name} isn't in the right format: {e!r}")
    return found


def post_inbox(auth, handle, titles, today):
    """Post one inbox video if the channel may have one now. Returns whether it did."""
    items = inbox_items(handle)
    if not items or handle in NO_INBOX:
        return False
    import video_queue as vq
    q = vq.Queue((ROOT / "QUEUE.md").read_text())
    name = next((c for c, x in q.channels.items() if x["handle"].lower() == handle), None)
    if not name or q.channels[name]["paused"]:
        return False
    used = sum(r["Owner"] == "ChatGPT" and r["Channel"] == name and f"inbox {today}" in r["Notes"] for r in q.rows)
    if used + sum(1 for h in POSTED_INBOX if h == handle) >= INBOX_DAILY_OVERRIDES.get(handle, INBOX_PER_DAY):
        return False
    listed = [norm(v["title"]) for v in json.loads((ROOT / "READY_TO_UPLOAD.json").read_text())["ready"]]
    for slug, d in items:
        if f"inbox/{slug}" in HOLD:
            continue
        path = ROOT / "inbox" / f"{slug}.mp4"
        data = path.read_bytes()
        title, text = str(d.get("title", "")).strip(), str(d.get("description", "")).strip()
        tags = d.get("tags") or []
        key = norm(title)
        row = next((r for r in q.rows if norm(r["Video"]) == key and r["Channel"] == name), None)
        if not (key and len(title) <= 100 and 0 < len(text) <= 5000 and not set("<>") & set(title + text)
                and isinstance(tags, list) and all(isinstance(t, str) for t in tags)):
            why = "the title, description or tags aren't usable"
        elif wrong_channel(handle, title, text):
            why = wrong_channel(handle, title, text)
        elif data[4:8] != b"ftyp" or len(data) < 100_000:
            why = "that isn't a real MP4"
        elif row and (row["Owner"] != "ChatGPT" or row["Status"] == "Live") or key in listed:
            why = "a video with that title is already in the queue"
        elif any(t == key or difflib.SequenceMatcher(None, t, key).ratio() > 0.9 for t in titles):
            why = "a video with that title is already on the channel"
        else:
            why = None
        if why:
            note(f"Skipped inbox/{slug}: {why}.")
            continue
        short = str(d.get("format", "Short")).lower() != "long"
        new, privacy = upload(auth, {"id": f"inbox/{slug}", "title": title, "description": text, "tags": tags,
                                     "video_url": path.as_uri(), "sha256": hashlib.sha256(data).hexdigest()})
        link = f"https://www.youtube.com/{'shorts/' if short else 'watch?v='}{new}"
        note(f"Uploaded inbox/{slug}: {link} ({privacy})")
        if privacy != "public":
            raise Stop(f"YouTube saved {link} as {privacy}, so the run stopped.")
        POSTED_INBOX.append(handle)
        titles[key] = new

        def change(q, _):
            r = next((r for r in q.rows if norm(r["Video"]) == key and r["Channel"] == name), None)
            if r is None:
                r = dict(zip(vq.COLS, [vq.cell(title), name, "Short" if short else "Long", "ChatGPT", "", "", ""]))
                q.rows.append(r)
            r.update({"Status": "Live", "Live link": link, "Notes": f"inbox {today}"})
            for end in ("mp4", "json"):
                (vq.CACHE / "inbox" / f"{slug}.{end}").unlink(missing_ok=True)

        vq.transact(change, f"Live from inbox: {vq.cell(title)[:60]}")
        return True
    return False


def due(handle, utc_hour):
    """Whether a channel's turn is in this run. The first of the day is at 14:17 UTC, then every two hours."""
    run, n = (utc_hour - 14) % 24 // 2, PER_DAY.get(handle, 8)
    return run * n % 8 < n


def auto(handles=None, rounds=1):
    """One upload per channel, or up to `rounds` on the `handles` given."""
    ready = json.loads((ROOT / "READY_TO_UPLOAD.json").read_text())["ready"]
    today = datetime.datetime.now(zoneinfo.ZoneInfo("America/Denver")).date().isoformat()
    failed = False
    for handle, names in CHANNELS.items():
        mine = [v for v in ready if v["handle"].lower() == handle
                and v.get("upload_allowed")]
        if handles and handle not in handles:
            continue
        waiting = handle not in NO_INBOX and inbox_items(handle)
        if not (mine or waiting) or not os.environ.get(names[2], "").strip():
            continue
        try:
            auth = sign_in(names)
            _, actual, playlist, long_ok = channel(auth)
            if actual != handle:
                raise Stop(f"the sign-in leads to {actual} instead.")
            titles = existing(auth, playlist)
            reconcile(auth, handle, titles, {v["id"]: v for v in mine})
            for _ in range(rounds):
                if post_inbox(auth, handle, titles, today):
                    continue
                v = pick([v for v in mine if norm(v["title"]) not in titles
                          and (long_ok or v["duration_seconds"] < LONG)], titles, today)
                if not v:
                    note(f"{handle}: nothing to upload.")
                    break
                titles[norm(v["title"])] = publish(auth, v)
        except (Stop, OSError, subprocess.CalledProcessError) as e:
            if "uploadLimitExceeded" in str(e):
                note(f"{handle}: YouTube's daily limit is reached. Trying again on the next run.")
            else:
                failed = True
                print(f"::error::{handle}: {e}")
    if failed:
        sys.exit(1)


def main():
    order = json.loads((ROOT / "UPLOAD_NOW.json").read_text())
    if os.environ.get("GITHUB_EVENT_NAME") == "schedule":
        return auto({h for h in CHANNELS if due(h, datetime.datetime.now(datetime.timezone.utc).hour)} or {""})
    if order.get("auto"):
        return auto(order.get("handles"), min(order.get("rounds", 1), MAX_PER_RUN))
    ids = order["ids"]
    if len(ids) > MAX_PER_RUN or len(set(ids)) != len(ids):
        raise Stop(f"List at most {MAX_PER_RUN} different videos.")
    ready = {v["id"]: v for v in json.loads((ROOT / "READY_TO_UPLOAD.json").read_text())["ready"]}
    for vid in ids:
        if vid not in ready:
            raise Stop(f"{vid} isn't waiting in READY_TO_UPLOAD.json.")
    wanted = list(dict.fromkeys(ready[vid]["handle"].lower() for vid in ids))
    if not ids:   # only test the sign-ins that have been set up
        wanted = [h for h, names in CHANNELS.items() if os.environ.get(names[2], "").strip()]
    auths = {}
    for handle in wanted:
        if handle not in CHANNELS:
            raise Stop(f"No sign-in is set up for {handle}.")
        auth = sign_in(CHANNELS[handle])
        name, actual, playlist, long_ok = channel(auth)
        note(f"Signed in to {name} ({actual}){'' if long_ok else ', no videos over 15 minutes'}.")
        if actual != handle:
            raise Stop(f"The sign-in for {handle} leads to {actual} instead.")
        auths[handle] = auth
        titles = existing(auth, playlist)
        if not ids:
            reconcile(auth, handle, titles, ready)
            for title, new in titles.items():   # "show": part of a title, to read a public video's description
                if order.get("show") and norm(order["show"]) in title:
                    x = call(f"{API}/videos?part=snippet,status,contentDetails&id={new}", headers=auth)["items"][0]
                    state = {k: x["status"].get(k) for k in ("uploadStatus", "rejectionReason", "privacyStatus")}
                    note(f"{state} {x['contentDetails'].get('duration')}")
                    x = x["snippet"]
                    note(f"{x['title']} https://youtu.be/{new}\n{x['description'][:1500]}")
        for vid in ids:
            if ready[vid]["handle"].lower() == handle:
                check(ready[vid], vid, handle, titles)
                if not long_ok and ready[vid]["duration_seconds"] >= LONG:
                    raise Stop(f"{vid} is over 15 minutes, which {handle} can't post.")
    for vid in ids:
        v = ready[vid]
        publish(auths[v["handle"].lower()], v)


if __name__ == "__main__":
    try:
        main()
    except (Stop, OSError, subprocess.CalledProcessError) as e:
        sys.exit(f"::error::{e}")
    finally:
        if NOTES:
            print("::notice::" + "\n".join(NOTES).replace("%", "%25").replace("\n", "%0A"))
