# sheet.sh start count out
ffmpeg -y -loglevel error -start_number $1 -i out/st/%03d.jpg -frames:v 1 -vf "scale=480:-1,drawtext=text='%{eif\:n+$1\:d}':x=8:y=8:fontsize=26:fontcolor=yellow:box=1:boxcolor=black,tile=4x$(( ($2+3)/4 ))" $3
