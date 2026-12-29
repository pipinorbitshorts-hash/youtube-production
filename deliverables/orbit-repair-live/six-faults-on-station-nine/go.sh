cd /home/user/work/s9; rm -f seg/*; date
seq 0 15 | xargs -P4 -I{} python3 render.py {} 16 || echo RENDERFAIL
for i in $(seq 0 15); do printf "file 'seg/%02d.mp4'\n" $i; done > list.txt; date; echo RENDERED
