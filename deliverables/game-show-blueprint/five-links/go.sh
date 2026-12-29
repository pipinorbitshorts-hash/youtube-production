cd /home/user/work/fl; rm -f seg/*; date
seq 0 15 | xargs -P4 -I{} python3 render.py {} 16 || echo RENDERFAIL
python3 audio.py
for i in $(seq 0 15); do printf "file 'seg/%02d.mp4'\n" $i; done > list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -i final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart five-links.mp4
date; ls -la five-links.mp4; echo ALLDONE
