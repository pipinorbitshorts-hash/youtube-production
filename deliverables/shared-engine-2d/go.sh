# render, mix and check scenes: ./go.sh a b c
for n in "$@"; do node render2d.mjs $n >/dev/null 2>out/$n.err || tail -5 out/$n.err; python3 mix2d.py $n 2>&1 | tail -3; done
python3 qc.py "$@" 2>&1 | tail -80
