# master.sh <mod> : full quality mp4 + a 2-pass copy under 95 MB
M=$1;cd /home/user/w/out
[ -f $M.m4a.ok ] || ffmpeg -y -loglevel error -i $M.wav -af loudnorm=I=-14:TP=-1.5:LRA=9,alimiter=limit=0.8:level=false -ar 48000 -c:a aac -b:a 160k $M.m4a &
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $M.wav);BR=$(python3 -c "print(int(91e6*8/$D/1000-165))")
ffmpeg -y -loglevel error -f concat -i $M.txt -c:v libx264 -preset fast -b:v ${BR}k -pass 1 -passlogfile $M -an -f null /dev/null
ffmpeg -y -loglevel error -f concat -i $M.txt -c:v libx264 -preset fast -b:v ${BR}k -pass 2 -passlogfile $M -pix_fmt yuv420p -an $M.v.mp4
wait;ffmpeg -y -loglevel error -i $M.v.mp4 -i $M.m4a -c copy -movflags +faststart $M.final.mp4;ls -la $M.final.mp4;ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of csv=p=0 $M.final.mp4;ffmpeg -hide_banner -i $M.final.mp4 -af ebur128 -vn -f null - 2>&1 | grep -E "I:|LRA:" | tail -2;echo mastered
