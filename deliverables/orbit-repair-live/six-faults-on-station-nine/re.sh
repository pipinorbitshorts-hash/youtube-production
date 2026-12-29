cd /home/user/work/s9; echo 2 3 5 6 10 14 15 | tr ' ' '\n' | xargs -P4 -I{} python3 render.py {} 16 || echo RENDERFAIL
echo RERENDERED; date; bash small.sh > small.log 2>&1
