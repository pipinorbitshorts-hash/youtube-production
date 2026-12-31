import json,sys,subprocess
V={'wrap':["In this town, we're all wrapping paper.","We get used everywhere, for presents.","Birthday presents. Christmas presents.","But there's one catch.","The big people use us.","And when there's only a little piece left, they use it all on little things.","And when you're all out, you go in the trash can.","My friend ran out. Then she got a new self.","But she was different.","She was like a makeup brush that's been used lots of times.","Then one day, I found my old friend.","And I got my friend back."]}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
