cd /home/user/work/s9; mkdir -p s2; ls seg | xargs -P4 -I{} ffmpeg -y -loglevel error -i seg/{} -c:v libx264 -preset medium -tune animation -crf ${1:-21.5} -g 90 -threads 1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 s2/{}
sed 's/seg/s2/' list.txt > list2.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i list2.txt -i final.wav -map 0:v -map 1:a -c:v copy -af "alimiter=limit=0.63:level=false:attack=2:release=60" -c:a aac -b:a 144k -shortest -movflags +faststart six-faults-final.mp4; ls -l six-faults-final.mp4; date; echo SMALLDONE
