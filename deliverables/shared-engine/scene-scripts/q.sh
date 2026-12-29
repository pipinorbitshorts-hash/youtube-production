#!/bin/bash
# q.sh scene slug thumb : wait for the renderer to be free, render and finish
cd /home/user/studio; exec 9>/tmp/render.lock; flock 9; node render.mjs $1 > out/$1.log 2>&1 && python3 finish.py $1 $2 $3 > out/$1.fin 2>&1
