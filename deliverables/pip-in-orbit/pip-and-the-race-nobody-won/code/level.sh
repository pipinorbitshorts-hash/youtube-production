I=$(ffmpeg -hide_banner -nostats -i out/mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(round(-14.0-($I),2))"); echo in $I gain $G
ffmpeg -y -v error -i out/mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.66:attack=3:release=80:level=false,aresample=48000" -c:a aac -b:a 160k out/mix2.m4a
ffmpeg -hide_banner -nostats -i out/mix2.m4a -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|LRA:|Peak:"
