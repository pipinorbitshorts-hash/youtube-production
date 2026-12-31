#!/bin/sh
# pub.sh <key> <claimed title>   queue a finished Short first and upload it now
set -e
R=/home/user/rbx; k=$1
mkdir -p $R/src_$k; cp $R/town/lib.js $R/town/$k.js $R/town/lines.py $R/town/$k.vo.json $R/mix.py $R/src_$k/
sed -n '/## Description/,$p' $R/out/$k.metadata.md | tail -n +3 > $R/out/$k.desc.txt
title=$(sed -n 's/^- Title: //p' $R/out/$k.metadata.md)
cd /home/user/youtube-production; git pull -q
out=$(python3 tools/video_queue.py ready "$2" --mp4 $R/out/$k.mp4 --thumbnail $R/out/$k-thumbnail.jpg --description-file $R/out/$k.desc.txt --tags "inthistown,huss,story,funny,animation" --final-title "$title" --source $R/src_$k --position 1 --watched --notes "Claude uploads this one. Original blocky animation. Sound checked by levels, not by ear")
echo "$out" | head -1
id=$(echo "$out" | awk '/^READY/{print $2}')
git pull -q
printf '{"ids": ["%s"], "requested_at": "%s"}\n' "$id" "$(date -u +%FT%T)" > UPLOAD_NOW.json
git add UPLOAD_NOW.json
git commit -qm "Upload an In This Town Short now (asked by Ayden)

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Gwj8L8Qo8mbCYKjyyt9sSL"
git push -q
until git pull -q; grep -F "$title" QUEUE.md | grep -q youtube.com; do sleep 15; n=$((n+1)); [ $n -lt 16 ] || { echo "NOT LIVE YET: $title"; exit 0; }; done
echo "LIVE $(grep -F "$title" QUEUE.md | grep -o 'https://www.youtube.com/[^ |]*' | head -1)  $title"
