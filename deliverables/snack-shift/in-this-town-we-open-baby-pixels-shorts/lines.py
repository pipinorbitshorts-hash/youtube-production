import json,sys,subprocess
V={'pixels': ['In this town, we open baby pixels.', 'Little boxes with a tiny pixel baby inside.', 'Mine was super cute!', 'But if your pixel gets thrown away,', 'you get thrown away too.', 'Wait. What?!', 'Yep. Into the giant bin,', 'with all your childhood toys.', 'Then your parents fall down.', 'Boom! Right on their bottoms.', "Now you're stuck in your silly pajamas.", 'So hold on to your baby pixel!', 'Huss, huss, huss!']}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
