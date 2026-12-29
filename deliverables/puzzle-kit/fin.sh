#!/bin/bash
# after each finished render: mix and check it, results in out/fin.log
for s in "$@"; do while ! awk -v s=$s '$2=="done"&&$3==s{f=NR} $2=="start"&&$3==s{g=NR} END{exit !(f>g&&g>0)}' <(tail -n +$(cat out/fin.start) out/rq.log); do sleep 3; done; python3 audio7.py $s >>out/fin.log 2>&1; python3 qc.py $s >>out/fin.log 2>&1; echo "FIN $s" >>out/fin.log; done
