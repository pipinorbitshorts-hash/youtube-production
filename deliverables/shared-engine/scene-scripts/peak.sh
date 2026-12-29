#!/bin/bash
# peak.sh slug : tame peaks without touching the picture
cd /home/user/studio/done; ffmpeg -v error -y -i $1.mp4 -c:v copy -af "alimiter=limit=0.62:level=false:attack=2:release=60,aresample=48000" -c:a aac -b:a 192k -movflags +faststart /tmp/pk.mp4 && mv /tmp/pk.mp4 $1.mp4; ffmpeg -hide_banner -i $1.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; ls -l $1.mp4; sha256sum $1*
