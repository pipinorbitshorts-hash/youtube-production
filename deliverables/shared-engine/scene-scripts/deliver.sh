#!/bin/bash
# deliver.sh scene slug channelfolder "queue title" "tags" "final title" "mods" (description on stdin)
S=/home/user/studio; D=$S/done; cat > /tmp/$2.txt
mkdir -p $S/srcpk/$1; for m in $1 common $7; do cp $S/src/$m.js $S/srcpk/$1/; done
cp $D/$2.mp4 $D/$2-thumbnail.jpg /mnt/project-files/ready-to-upload/$3/
cd /home/user/youtube-production; git pull -q --rebase
python3 tools/video_queue.py ready "$4" --mp4 $D/$2.mp4 --thumbnail $D/$2-thumbnail.jpg --description-file /tmp/$2.txt --slug $2 --tags "$5" --final-title "$6" --source $S/srcpk/$1 --notes "Sound checked by levels and timing, not by ear." --in-drive --watched 2>&1 | tail -2
git pull -q --rebase; u=$(grep -ohE "https://raw[^\") ]+$2-[0-9a-f]+\.mp4" READY_TO_UPLOAD.json | sort -u | tail -1); curl -sL $u | sha256sum; sha256sum $D/$2.mp4
cp $S/src/$1.js deliverables/shared-engine/scene-scripts/src/ && git add deliverables/shared-engine/scene-scripts && git commit -qm "Add $1 scene source

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Gwj8LAWhdVwU84scPGKykv" && (git push -q || (git pull -q --rebase && git push -q)); git status -sb | head -2
