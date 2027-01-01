"""Check muxed A/V timestamps. Requires ffprobe. Does not establish lip sync."""
import json,subprocess,sys
from pathlib import Path
def check(p):
    data=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,start_time,duration:packet=stream_index,pts_time,duration_time','-of','json',str(p)]))
    spans={}
    for i,s in enumerate(data['streams']):
        kind=s['codec_type']
        if kind not in ('audio','video'):continue
        start=float(s['start_time'])
        end=start+float(s['duration'])
        packets=sorted((float(a['pts_time']),float(a.get('duration_time',0))) for a in data['packets'] if a['stream_index']==i)
        gap=max([abs(b[0]-a[0]-a[1]) for a,b in zip(packets,packets[1:])]+[0])
        spans[kind]=(start,end,gap)
    v,a=spans['video'],spans['audio']
    delta=[abs(v[0]-a[0]),abs(v[1]-a[1]),max(v[2],a[2])]
    ok=max(delta)<=.08
    print('PASS' if ok else 'REVIEW',p,'start/end/gap ms',*(round(d*1000) for d in delta))
    return ok
if __name__=='__main__':
    files=sys.argv[1:] or sorted(Path('inbox').glob('*.mp4'))
    if not files:sys.exit('No video files supplied')
    sys.exit(int(not all([check(p) for p in files])))
