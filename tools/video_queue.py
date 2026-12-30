#!/usr/bin/env python3
"""Update QUEUE.md and READY_TO_UPLOAD.json safely while many people push at once.

Every command works on the newest `main` in its own private clone, makes one
change, and pushes it. If someone else pushed first, it starts again from their
version. Your own clone is never touched. Run with --help for the commands.
Needs git and (for `ready`) ffmpeg and ffprobe.
"""
import argparse, datetime, difflib, fcntl, hashlib, json, os, random, re
import concurrent.futures, shutil, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path

SLUG = "pipinorbitshorts-hash/youtube-production"
REMOTE = os.environ.get("VIDEO_QUEUE_REMOTE", f"https://github.com/{SLUG}")
CACHE = Path(os.environ.get("VIDEO_QUEUE_CLONE", Path.home() / ".cache/video-queue/repo"))
COLS = ["Video", "Channel", "Format", "Owner", "Status", "Live link", "Notes"]
STATUSES = ["Idea", "Claimed", "In production", "Ready to upload", "Live", "Blocked"]
READY = "READY_TO_UPLOAD.json"
TRIES = 25
BRANCH = "finished-videos"
FILE_LIMIT = 95_000_000       # GitHub refuses files over 100 MB, so bigger ones are split
TOTAL_LIMIT = 8_000_000_000   # GitHub recommends staying under 10 GB; replaced files count there but not here


class Stop(Exception):
    pass


def run(*cmd, cwd=None, check=True):
    p = subprocess.run([str(c) for c in cmd], cwd=cwd, text=True, capture_output=True)
    if check and p.returncode:
        raise Stop(f"{' '.join(map(str, cmd[:4]))} failed:\n{(p.stderr or p.stdout).strip()}")
    return p


def git(*a, check=True):
    return run("git", *a, cwd=CACHE, check=check)


def norm(s):
    return " ".join(re.sub(r"[^a-z0-9 ]", "", s.lower().replace("’", "'")).split())


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("'", "").replace("’", "")).strip("-")


def cell(s):
    return " ".join(str(s).split()).replace("|", "/")


# ---------- QUEUE.md ----------

def split_row(line):
    return [c.strip() for c in line.strip().strip("|").split("|")] if line.count("|") else []


class Queue:
    def __init__(self, text):
        self.lines = text.split("\n")
        heads = [i for i, l in enumerate(self.lines) if split_row(l) == COLS]
        if len(heads) != 1:
            raise Stop("QUEUE.md: can't find the Videos table. Its header row may have been edited.")
        self.start = end = heads[0] + 2
        while end < len(self.lines) and self.lines[end].startswith("|"):
            end += 1
        self.end = end
        self.rows = []
        for l in self.lines[self.start:end]:
            c = [x.strip() for x in l.strip()[1:].rstrip().removesuffix("|").split("|")]
            if len(c) != len(COLS):
                raise Stop(f"QUEUE.md: this row doesn't have {len(COLS)} cells, please fix it:\n{l}")
            self.rows.append(dict(zip(COLS, c)))
        self.channels = {}
        inside = False
        for l in self.lines:
            c = split_row(l)
            if c[:3] == ["Channel", "Handle", "New uploads"]:
                inside = True
            elif inside and not l.startswith("|"):
                break
            elif inside and not c[0].startswith("---"):
                self.channels[c[0]] = {"handle": c[1].strip("`"), "paused": "paused" in c[2].lower(),
                                       "uploader": "Claude" if "by claude" in c[2].lower() else "ChatGPT"}

    def text(self):
        body = ["| " + " | ".join(r[c] for c in COLS) + " |" for r in self.rows]
        return re.sub(r"\|  (?=\|)", "| ", "\n".join(self.lines[:self.start] + body + self.lines[self.end:]))

    def channel(self, name):
        for c in self.channels:
            if norm(c) == norm(name) or self.channels[c]["handle"].lower() == name.lower():
                return c
        raise Stop(f"Unknown channel {name!r}. Channels: {', '.join(self.channels)}")

    def find(self, title, channel=None):
        hits = [r for r in self.rows if norm(r["Video"]) == norm(title)
                and (not channel or norm(r["Channel"]) == norm(channel))]
        if len(hits) == 1:
            return hits[0]
        if hits:
            raise Stop(f"{title!r} is listed more than once. Add --channel.")
        near = difflib.get_close_matches(title, [r["Video"] for r in self.rows], 3, 0.4)
        raise Stop(f"No row for {title!r}." + (f" Close: {near}" if near else ""))

    def similar(self, title):
        a, out = norm(title), []
        for r in self.rows:
            b = norm(r["Video"])
            if difflib.SequenceMatcher(None, a, b).ratio() >= 0.8:
                out.append(r)
        return out


def owned(row, owner):
    if row["Owner"] and row["Owner"].lower() != owner.lower():
        raise Stop(f"{row['Video']!r} belongs to {row['Owner']}, not {owner}.")


# ---------- READY_TO_UPLOAD.json ----------

def load_ready():
    p = CACHE / READY
    if p.exists():
        return json.loads(p.read_text())
    return {"about": "Finished, checked MP4s waiting for upload, most important first. See HANDOFF.md.",
            "updated_at": None, "ready": [], "uploaded": []}


def reconcile(q, data):
    """QUEUE.md wins: a row set to Live moves its video to `uploaded`."""
    for v in list(data["ready"]):
        v["upload_allowed"] = not q.channels.get(v["channel"], {}).get("paused", False)
        v["uploader"] = q.channels.get(v["channel"], {}).get("uploader", "ChatGPT")
        for r in q.rows:
            if f"({v['metadata_path']})" in r["Notes"] or (
                    norm(r["Video"]) == norm(v["title"]) and r["Channel"] == v["channel"]):
                if "claude uploads this one" in r["Notes"].lower():
                    v["uploader"] = "Claude"
                link = re.search(r"https?://[^\s)>|]+", r["Live link"])
                if r["Status"] == "Live" and link:
                    data["ready"].remove(v)
                    data["uploaded"].append({**v, "live_url": link.group(0)})
                break


def save(q, data):
    reconcile(q, data)
    old = load_ready()
    if (data["ready"], data["uploaded"]) != (old["ready"], old["uploaded"]) or not (CACHE / READY).exists():
        data["updated_at"] = now()
        (CACHE / READY).write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    (CACHE / "QUEUE.md").write_text(q.text())


def now():
    return datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


# ---------- pushing ----------

def refresh():
    if not (CACHE / ".git").exists():
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        run("git", "clone", "-q", "--single-branch", "--branch", "main", REMOTE, CACHE)
        for k, v in (("user.name", "Claude"), ("user.email", "noreply@anthropic.com")):
            if git("config", k, check=False).returncode:
                git("config", k, v)
    git("fetch", "-q", "origin", "main")
    git("checkout", "-q", "-f", "-B", "main", "origin/main")
    git("clean", "-fdq")


def transact(change, message):
    """Apply change(q, data) to the newest main and push, retrying on collisions."""
    CACHE.parent.mkdir(parents=True, exist_ok=True)
    with open(CACHE.parent / "lock", "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        error = ""
        for i in range(TRIES):
            try:
                refresh()
            except Stop as e:
                error = str(e)
                if re.search(r"403|401|denied|access", error, re.I):
                    raise
                time.sleep(min(10, 1 + i) * random.random() + 0.5)
                continue
            q, data = Queue((CACHE / "QUEUE.md").read_text()), load_ready()
            result = change(q, data)
            save(q, data)
            git("add", "-A")
            if not git("status", "--porcelain").stdout.strip():
                return result
            git("commit", "-q", "-m", message)
            sha = git("rev-parse", "HEAD").stdout.strip()
            p = git("push", "-q", "origin", "HEAD:main", check=False)
            if p.returncode == 0:
                return result
            error = p.stderr.strip()
            # The push can land even when its reply is lost.
            if git("fetch", "-q", "origin", "main", check=False).returncode == 0 and \
                    git("merge-base", "--is-ancestor", sha, "origin/main", check=False).returncode == 0:
                return result
            if re.search(r"\b40[13]\b|permission|doesn't have GitHub access|protected", error, re.I):
                raise Stop(f"GitHub refused the push:\n{error}")
            time.sleep(min(10, 1 + i) * random.random() + 0.2)
        raise Stop(f"Nothing was changed after {TRIES} tries. Last error:\n{error}")


# ---------- checking and storing the MP4 ----------

def inspect(path, fmt):
    p = run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path)
    info = json.loads(p.stdout)
    v = [s for s in info["streams"] if s["codec_type"] == "video"
         and not s.get("disposition", {}).get("attached_pic")]
    a = [s for s in info["streams"] if s["codec_type"] == "audio"]
    if not v or not a:
        raise Stop("The MP4 needs both a picture and a sound track.")
    if "mp4" not in info["format"]["format_name"]:
        raise Stop("This isn't an MP4.")
    w, h, dur = v[0]["width"], v[0]["height"], float(info["format"]["duration"])
    short = fmt.lower().startswith("short")
    if short and not (h > w and dur <= 180):
        raise Stop(f"A Short must be vertical and at most 180 s. This is {w}x{h}, {dur:.0f} s.")
    if not short and not (w > h and dur >= 880):
        raise Stop(f"A long video must be horizontal and at least 14:40 (15 minutes is the most some channels can post). This is {w}x{h}, {dur / 60:.1f} min.")
    if short and dur < 30:
        print(f"Warning: {dur:.0f} s. Ayden asked for at least 30 s where appropriate.", file=sys.stderr)
    if not short and dur > 1800:
        print("Warning: over 30 minutes.", file=sys.stderr)
    p = run("ffmpeg", "-v", "error", "-xerror", "-i", path, "-fps_mode", "passthrough", "-enc_time_base:v", "demux", "-f", "null", "-", check=False)
    if p.returncode or p.stderr.strip():
        raise Stop(f"The MP4 doesn't play cleanly to the end:\n{p.stderr[:800]}")
    p = run("ffmpeg", "-hide_banner", "-i", path, "-vn", "-af", "volumedetect", "-f", "null", "-")
    m = re.search(r"max_volume: (\S+) dB", p.stderr)
    if not m or float(m.group(1)) < -50:
        raise Stop("The sound track is silent.")
    return {"duration_seconds": round(dur, 1), "width": w, "height": h}


def digest(path):
    with open(path, "rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def store(files, channel):
    """Add [(path, name)] to the finished-videos branch and return public links.

    That branch shares no history with main, so clones of main stay small. Only
    its file list is fetched here, never the older videos.
    """
    repo, folder = CACHE.parent / "videos.git", slugify(channel)
    links = [f"https://raw.githubusercontent.com/{SLUG}/{BRANCH}/{folder}/{name}" for _, name in files]

    def vgit(*a, check=True):
        return run("git", "-c", "push.negotiate=false", *a, cwd=repo, check=check)

    with open(CACHE.parent / "videos.lock", "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if not repo.exists():
            run("git", "init", "-q", "--bare", repo)
            for k, v in (("user.name", "Claude"), ("user.email", "noreply@anthropic.com"),
                         ("remote.origin.url", REMOTE), ("remote.origin.promisor", "true"),
                         ("remote.origin.partialclonefilter", "blob:none")):
                vgit("config", k, v)
        blobs = [(vgit("hash-object", "-w", p).stdout.strip(), n) for p, n in files]
        error = ""
        for i in range(TRIES):
            tip = ""
            seen = vgit("ls-remote", "--heads", "origin", BRANCH, check=False)
            if seen.returncode:
                error = seen.stderr
                time.sleep(1 + random.random())
                continue
            if seen.stdout.strip():
                got = vgit("fetch", "-q", "--depth=1", "--filter=blob:none", "origin", BRANCH, check=False)
                if got.returncode:
                    error = got.stderr
                    time.sleep(1 + random.random())
                    continue
                tip = vgit("rev-parse", "FETCH_HEAD").stdout.strip()
                have = vgit("ls-tree", "-r", tip, f"{folder}/").stdout
                if all(f"{b}\t{folder}/{n}\n" in have for b, n in blobs):
                    return links
                vgit("read-tree", tip)
            else:
                vgit("read-tree", "--empty")
            for b, n in blobs:
                vgit("update-index", "--add", "--cacheinfo", f"100644,{b},{folder}/{n}")
            tree = vgit("write-tree", "--missing-ok").stdout.strip()
            commit = vgit("commit-tree", tree, *(["-p", tip] if tip else []), "-m", f"Add {files[0][1]}").stdout.strip()
            p = vgit("push", "-q", "origin", f"{commit}:refs/heads/{BRANCH}", check=False)
            if p.returncode == 0:
                return links
            error = p.stderr
            if re.search(r"\b40[13]\b|permission|doesn't have GitHub access|protected", error, re.I):
                break
            time.sleep(min(10, 1 + i) * random.random() + 0.2)
        raise Stop(f"GitHub didn't accept {files[0][1]}:\n{error.strip()}")


# ---------- commands ----------

def cmd_claim(a):
    if a.file:
        items = json.loads(Path(a.file).read_text())
    elif a.title and a.channel:
        items = [{"title": a.title, "channel": a.channel, "format": a.format, "notes": a.notes}]
    else:
        raise Stop("Give a title and --channel, or --file.")

    def change(q, _):
        done, skipped = [], []
        for it in items:
            title, ch = cell(it["title"]), q.channel(it["channel"])
            clash = q.similar(title)
            open_idea = next((r for r in clash if norm(r["Video"]) == norm(title) and not r["Owner"]), None)
            if open_idea:
                open_idea.update({"Owner": a.owner, "Status": "Claimed"})
                done.append(title)
            elif clash and not (a.allow_similar and all(norm(r["Video"]) != norm(title) for r in clash)):
                skipped.append(f"{title}  (already listed: {clash[0]['Video']} / {clash[0]['Channel']} / "
                               f"{clash[0]['Owner'] or 'no owner'} / {clash[0]['Status']})")
            else:
                f = "Long, 15+ min" if str(it.get("format") or "Short").lower().startswith("long") else "Short"
                q.rows.append(dict(zip(COLS, [title, ch, f, a.owner, "Claimed", "", cell(it.get("notes") or "")])))
                done.append(title)
        return done, skipped

    done, skipped = transact(change, f"Queue: claim {len(items)} video(s) for {a.owner}")
    for t in done:
        print("CLAIMED ", t)
    for t in skipped:
        print("NOT YOURS", t)
    return 0 if not skipped else 3


def cmd_set(a):
    def change(q, _):
        r = q.find(a.title, a.channel)
        owned(r, a.owner)
        if a.status in ("Ready to upload", "Live"):
            raise Stop("Use the `ready` or `live` command for that status.")
        if a.status:
            r["Status"] = a.status
        if a.new_title:
            if any(x is not r and norm(x["Video"]) == norm(a.new_title) for x in q.rows):
                raise Stop(f"{a.new_title!r} is already listed.")
            r["Video"] = cell(a.new_title)
        if a.notes is not None:
            r["Notes"] = cell(a.notes)
        if a.new_owner:
            r["Owner"] = cell(a.new_owner)
        if a.status == "Blocked" and not r["Notes"]:
            raise Stop("Give the reason with --notes.")
        return r

    r = transact(change, f"Queue: update {cell(a.title)[:60]}")
    print(" | ".join(r[c] for c in COLS))


def cmd_ready(a):
    if not a.watched:
        raise Stop("Open the MP4 first and check captions, audio sync and the ending. Then add --watched.")
    mp4 = Path(a.mp4).resolve()
    desc = Path(a.description_file).read_text().strip()
    CACHE.parent.mkdir(parents=True, exist_ok=True)
    with open(CACHE.parent / "lock", "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        refresh()
        q = Queue((CACHE / "QUEUE.md").read_text())
    row = q.find(a.title, a.channel)
    owned(row, a.owner)
    title, ch = cell(a.final_title or row["Video"]), row["Channel"]
    if ch not in q.channels:
        raise Stop(f"The channel {ch!r} isn't in the Channels table.")
    if len(title) > 100 or len(desc) > 5000 or not desc or re.search("[<>]", title + desc):
        raise Stop("YouTube needs a title of at most 100 characters and a description of 1 to 5000, without < or >.")
    facts = inspect(mp4, row["Format"])
    sha, slug = digest(mp4), a.slug or slugify(title)
    folder = f"deliverables/{slugify(ch)}/{slug}"
    if a.source:
        src = Path(a.source).resolve()
        if not src.is_dir():
            raise Stop("--source must be a folder.")
    files, thumb, url = [(mp4, f"{slug}-{sha[:8]}.mp4")], None, None
    if a.thumbnail:
        t = Path(a.thumbnail).resolve()
        ext = {".jpeg": ".jpg"}.get(t.suffix.lower(), t.suffix.lower())
        if ext not in (".jpg", ".png") or t.stat().st_size > 2_000_000:
            raise Stop("The thumbnail must be a JPG or PNG of at most 2 MB.")
        files.append((t, f"{slug}-thumbnail-{digest(t)[:8]}{ext}"))
    size = mp4.stat().st_size
    used = sum(v["size_bytes"] for v in load_ready()["ready"] + load_ready()["uploaded"])
    if used + size > TOTAL_LIMIT:
        raise Stop("The repository has reached its size limit for videos. Tell Ayden and the queue thread.")
    parts = None
    if len(files) > 1:
        thumb = store(files[1:], ch)[0]
    if size <= FILE_LIMIT:
        url = store(files[:1], ch)[0]
    else:
        parts, count = [], -(-size // FILE_LIMIT)
        with tempfile.TemporaryDirectory() as tmp, open(mp4, "rb") as f:
            for n in range(1, count + 1):
                piece = Path(tmp) / f"{files[0][1]}.part{n:02d}of{count:02d}"
                piece.write_bytes(f.read(FILE_LIMIT))
                parts += store([(piece, piece.name)], ch)
                piece.unlink()
    drive = f"YouTube Production/Ready to Upload/{ch}/{mp4.name}" if a.in_drive else None
    entry = {"id": f"{slugify(ch)}/{slug}", "channel": ch, "handle": q.channels[ch]["handle"],
             "format": "Short" if row["Format"].lower().startswith("short") else "Long",
             "title": title, "description": desc, "tags": [t.strip() for t in (a.tags or "").split(",") if t.strip()],
             "audience": "general", "upload_allowed": True, "file_name": mp4.name, "video_url": url,
             **({"video_parts": parts} if parts else {}), "drive_path": drive, "thumbnail_url": thumb, **facts, "size_bytes": size, "sha256": sha,
             "metadata_path": f"{folder}/metadata.md", "ready_at": now()}

    def change(q, data):
        r = q.find(a.title, ch)
        owned(r, a.owner)
        if r["Status"] == "Live":
            raise Stop("That video is already live.")
        if any(x is not r and norm(x["Video"]) == norm(title) for x in q.rows):
            raise Stop(f"{title!r} is already listed.")
        old = [v for v in data["ready"] if f"({v['metadata_path']})" in r["Notes"]]
        if any(v["id"] == entry["id"] and v not in old for v in data["ready"] + data["uploaded"]):
            raise Stop(f"{entry['id']} is used by another video. Pass a different --slug.")
        at = a.position - 1 if a.position else data["ready"].index(old[0]) if old else len(data["ready"])
        data["ready"] = [v for v in data["ready"] if v not in old]
        data["ready"].insert(max(at, 0), entry)
        r.update({"Video": title, "Status": "Ready to upload",
                  "Notes": (f"[MP4]({url})" if url else f"MP4 in {len(parts)} parts") + f", [details]({folder}/metadata.md)" + (f". {cell(a.notes)}" if a.notes else "")})
        d = CACHE / folder
        d.mkdir(parents=True, exist_ok=True)
        if a.source:
            for f in src.rglob("*"):
                rel = f.relative_to(src)
                skip = any(p.startswith(".") or p in ("node_modules", "__pycache__") for p in rel.parts)
                if f.is_file() and not f.is_symlink() and not skip and f.stat().st_size <= 2_000_000 \
                        and f.suffix.lower() not in (".mp4", ".mov", ".wav", ".webm"):
                    (d / rel).parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(f, d / rel)
        meta, mark = d / "metadata.md", "<!-- Written by tools/video_queue.py -->"
        if meta.exists() and mark not in meta.read_text():
            return  # someone wrote this one by hand
        meta.write_text(
            f"{mark}\n# {title}\n\n- Channel: {ch} (`{entry['handle']}`)\n- Format: {entry['format']}, "
            f"{facts['width']}x{facts['height']}\n- Duration: {facts['duration_seconds']} seconds\n"
            f"- File name: {entry['file_name']}\n" + (f"- MP4: {url}\n" if url else "".join(f"- MP4 part: {x}\n" for x in parts)) +
            (f"- Google Drive: {drive}\n" if drive else "") + (f"- Thumbnail: {thumb}\n" if thumb else "") +
            (f"- Tags: {', '.join(entry['tags'])}\n" if entry["tags"] else "") + f"\n## Description\n\n{desc}\n")

    transact(change, f"Ready to upload: {title[:60]} ({ch})")
    print(f"READY {entry['id']}\n{url or parts}")


def cmd_live(a):
    if not re.match(r"https://(www\.)?(youtube\.com|youtu\.be)/", a.url):
        raise Stop("Give the full YouTube link.")

    def change(q, _):
        q.find(a.title, a.channel).update({"Status": "Live", "Live link": a.url})

    transact(change, f"Live: {cell(a.title)[:60]}")
    print("LIVE", a.url)


def cmd_report(a):
    def change(q, data):
        reconcile(q, data)
        return q, data

    q, data = transact(change, "Move uploaded videos out of the ready list")
    done = data["ready"] + data["uploaded"]
    print(f"Finished MP4s: {sum(v['format'] == 'Short' for v in done)} Shorts, "
          f"{sum(v['format'] == 'Long' for v in done)} long")
    print(f"  waiting for upload: {sum(v['upload_allowed'] for v in data['ready'])}")
    print(f"  finished, channel paused: {sum(not v['upload_allowed'] for v in data['ready'])}")
    print(f"  uploaded: {len(data['uploaded'])}")
    print("Queue rows by status:")
    for s in STATUSES:
        print(f"  {s}: {sum(r['Status'] == s for r in q.rows)}")
    for r in q.rows:
        if r["Status"] == "Ready to upload" and not any(f"({v['metadata_path']})" in r["Notes"] for v in data["ready"]):
            print(f"  Problem: {r['Video']!r} says Ready to upload but isn't in {READY}")
        if r["Status"] not in STATUSES:
            print(f"  Problem: {r['Video']!r} has the unknown status {r['Status']!r}")


def fetch(url, out):
    for i in range(3):
        try:
            with urllib.request.urlopen(url, timeout=120) as r:
                return shutil.copyfileobj(r, out)
        except OSError:
            if i == 2:
                raise
            out.seek(0), out.truncate()
            time.sleep(2)


def cmd_verify(a):
    """Download what ChatGPT would download and compare it with the list."""
    def test(v):
        try:
            sha = hashlib.sha256()
            for u in [v["video_url"]] if v["video_url"] else v["video_parts"]:
                with tempfile.TemporaryFile() as f:
                    fetch(u, f)
                    f.seek(0)
                    while b := f.read(1 << 20):
                        sha.update(b)
            if sha.hexdigest() != v["sha256"]:
                return v, "the download differs from the checked file"
            if v["thumbnail_url"]:
                with tempfile.TemporaryFile() as f:
                    fetch(v["thumbnail_url"], f)
            return v, None
        except Exception as e:
            return v, str(e)

    _, data = transact(lambda q, d: (reconcile(q, d), d), "Move uploaded videos out of the ready list")
    todo = [v for v in data["ready"] if v["ready_at"] >= (a.since or "")]
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        bad = [(v, why) for v, why in pool.map(test, todo) if why]
    print(f"{len(todo) - len(bad)} of {len(todo)} videos download correctly")
    for v, why in bad:
        print(f"FAILED {v['id']}: {why}")
    return 1 if bad else 0


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest="cmd", required=True)

    def add(name, fn, text):
        c = s.add_parser(name, help=text, description=text)
        c.set_defaults(fn=fn)
        c.add_argument("--owner", default="Claude")
        return c

    c = add("claim", cmd_claim, "Claim new videos before making them. Exit code 3 means some were already taken.")
    c.add_argument("title", nargs="?")
    c.add_argument("--channel")
    c.add_argument("--format", default="Short", help="Short or Long")
    c.add_argument("--notes")
    c.add_argument("--file", help='JSON list of {"title", "channel", "format", "notes"} to claim together')
    c.add_argument("--allow-similar", action="store_true", help="the listed video is similar in name only")

    c = add("set", cmd_set, "Change the status, title, owner or notes of a video you own.")
    c.add_argument("title")
    c.add_argument("--channel")
    c.add_argument("--status", choices=STATUSES)
    c.add_argument("--new-title")
    c.add_argument("--new-owner")
    c.add_argument("--notes")

    c = add("ready", cmd_ready, "Check a finished MP4, store it on GitHub and hand it to ChatGPT.")
    c.add_argument("title", help="the title as it is in QUEUE.md now")
    c.add_argument("--channel")
    c.add_argument("--mp4", required=True)
    c.add_argument("--description-file", required=True)
    c.add_argument("--final-title", help="the YouTube title, if it differs")
    c.add_argument("--thumbnail")
    c.add_argument("--tags", help="separated by commas")
    c.add_argument("--slug")
    c.add_argument("--source", help="folder with the script, captions, source notes and render code")
    c.add_argument("--notes")
    c.add_argument("--position", type=int, help="place in the upload order, 1 is first; the default is the end")
    c.add_argument("--in-drive", action="store_true",
                   help="the MP4 is also in Drive, under YouTube Production/Ready to Upload/<Channel>/")
    c.add_argument("--watched", action="store_true", help="you opened it and checked captions, sync and ending")

    c = add("live", cmd_live, "Record the YouTube link after an upload.")
    c.add_argument("title")
    c.add_argument("url")
    c.add_argument("--channel")

    add("report", cmd_report, "Count finished MP4s separately from everything else.")
    c = add("verify", cmd_verify, "Download every listed video and check that it is the file that was approved.")
    c.add_argument("--since", help="only videos added at or after this UTC time, such as 2026-12-29T13:00")
    a = p.parse_args()
    try:
        return a.fn(a)
    except Stop as e:
        print(f"Stopped: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
