#!/bin/bash
# single render queue: takes scene names from out/queue.txt one at a time; a failed scene is logged and skipped
exec 9>out/queue.lock; flock -n 9 || exit 0
while true; do n=$(head -1 out/queue.txt 2>/dev/null); if [ -z "$n" ]; then sleep 3; continue; fi
sed -i 1d out/queue.txt; echo "$(date +%T) start $n" >> out/queue.log
if node render.mjs $n > out/$n.log 2>&1 && python3 sfx.py $n >> out/$n.log 2>&1; then echo MIXED >> out/$n.log; echo "$(date +%T) done $n" >> out/queue.log; else echo "$(date +%T) FAILED $n" >> out/queue.log; fi; done
