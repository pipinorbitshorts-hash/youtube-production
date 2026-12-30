# ship.sh scene slug thumbsec : grade, sound, encode, checks
cd /home/user/studio; bash comp.sh $1 $4 && { [ $1 = cut ] && python3 split.py; true; } && python3 finish.py $1 $2 $3
