#!/bin/bash
# check.sh scene -> out/<scene>_check.jpg (contact sheet + waveform) and stream facts
cd /home/user/work; f=out/$1_final.mp4
ffmpeg -y -loglevel error -i $f -vf "fps=1.4,scale=180:-1,tile=13x4" -frames:v 1 out/$1_a.png & ffmpeg -y -loglevel error -i $f -filter_complex "showwavespic=s=2340x140" -frames:v 1 out/$1_b.png & wait
ffmpeg -y -loglevel error -i out/$1_a.png -i out/$1_b.png -filter_complex "[1]format=rgb24[b];[0]format=rgb24[a];[a][b]vstack" out/$1_check.jpg
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of csv $f
ffmpeg -hide_banner -i $f -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1
