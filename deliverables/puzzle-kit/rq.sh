#!/bin/bash
# render queue: touch q/<scene>; renders one scene at a time
while true; do f=$(ls -tr q 2>/dev/null | head -1); if [ -n "$f" ] && ! pgrep -f "render.mjs doors$" >/dev/null; then rm q/$f; echo "$(date +%T) start $f">>out/rq.log; node render.mjs $f >>out/rq.log 2>&1; echo "$(date +%T) done $f">>out/rq.log; else sleep 2; fi; done
