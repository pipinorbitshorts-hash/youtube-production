"""Read-only review before submission. Run python scripts/check_routes.py at the repo root."""
import json, re, sys
from pathlib import Path
from collections import Counter
sys.path.insert(0,'tools')
from video_queue import Queue, norm

routes={'ludwig':'@LudwigFormatFanReview','hasan':'@HasanMediaFanReview','xqc':'@xQcGameTapeFanReview','destiny':'@DestinyDebateFanReview','dougdoug':'@CheckpointChaosRuns'}
def review(title, description, handle):
    reasons=[]
    title=title.casefold()
    h=handle.casefold()
    for name,channel in routes.items():
        hit=re.search(r'\b'+name+r'\b',title)
        if hit and h!=channel.casefold(): reasons.append('check featured creator '+name)
        if not hit and name!='dougdoug' and h==channel.casefold():
            reasons.append('confirm featured creator '+name)
    if 'in this town' in title and h!='@reactionroomshortstv':
        reasons.append('check town series destination')
    if re.search(r'\b(astronauts?|spacewalk|spaceflight|spacecraft|rocket|hubble|mars|lunar|space station|space capsule|space pouch|in space|solar dynamics|artemis|sls)\b',title+' '+description.casefold().split('footage courtesy of')[0]) and h!='@orbitrepairlive':
        reasons.append('check space subject')
    if h=='@snackshiftshorts' and re.search(r'nasa|space|astronaut',title+' '+description.casefold()):
        reasons.append('check snack comedy')
    return reasons

def main():
    q=Queue(Path('QUEUE.md').read_text())
    data=json.loads(Path('READY_TO_UPLOAD.json').read_text())
    holds=set(json.loads(Path('HOLD.json').read_text()))
    items=[(x,x['handle']) for x in data['ready'] if x['id'] not in holds and x.get('upload_allowed')]
    for p in Path('inbox').glob('*.json'):
        x=json.loads(p.read_text())
        if not x.get('channel') and x.get('hold'): continue
        if not p.with_suffix('.mp4').exists(): print('Missing media:',p);return 1
        items.append((x,x['channel']))
    counts=Counter(norm(x['title']) for x,h in items)
    problems=0
    for x,h in items:
        title=x['title']
        reasons=review(title,x.get('description',''),h)
        rows=[r for r in q.rows if norm(r['Video'])==norm(title) and q.channels.get(r['Channel'],{}).get('handle')==h]
        if len(rows)!=1 or q.channels.get(rows[0]['Channel'],{}).get('handle')!=h or rows[0]['Status'] in ('Live','Blocked'):
            reasons.append('verify queue row and handle')
        if 'handle' in x and q.channels.get(x['channel'],{}).get('handle')!=h:
            reasons.append('wrong ready handle')
        if counts[norm(title)]>1: reasons.append('duplicate title')
        if reasons:
            print(title,h,', '.join(reasons));problems+=1
    print(len(items),'active entries;',problems,'need review')
    return int(bool(problems))
if __name__=='__main__': sys.exit(main())
