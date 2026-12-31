import json,sys,subprocess
V={'energy': ['In this town, on your seventeenth birthday,', 'you get one hundred percent energy.', 'Watch this!', 'When you use it, you go flying into the sky!', "Until your dad says, you're grounded!", 'And you fall all the way through the ground,', 'and pop up in your childhood room.', 'Right next to your old teddy bear.', "Then, when you're ungrounded,", 'you power up again.', "But don't use up all your power,", 'or you get grounded.', 'Huss, huss, huss!']}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
