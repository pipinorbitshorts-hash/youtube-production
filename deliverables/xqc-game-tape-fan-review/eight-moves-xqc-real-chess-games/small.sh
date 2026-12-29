cd /home/user/work/xq
V="-vf hqdn3d=1.5:1.5:5:5 -c:v libx264 -preset medium -tune animation -b:v 650k -maxrate 2600k -bufsize 6000k"
ffmpeg -y -loglevel error -i xqc-8-moves.mp4 -i final.wav -map 0:v -map 1:a $V -pass 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af "alimiter=limit=0.63:level=false:attack=2:release=60" -c:a aac -b:a 144k -shortest -movflags +faststart xqc-final.mp4
ls -la xqc-final.mp4; echo SMALLDONE
