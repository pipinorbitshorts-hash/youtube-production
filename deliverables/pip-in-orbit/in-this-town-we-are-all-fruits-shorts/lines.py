import json,sys,subprocess
V={'onion': ["In this town, we're all fruits.", 'And everyone eats us.', "But I'm an onion.", 'When somebody peels me, everyone cries.', 'So nobody loved me.', 'Except Lemon, Oil, and Lime.', 'Then one day, everyone loved me.', 'Everyone except me.', 'Because when my skin falls off, they cry.', 'But Lemon said, those can be happy tears.', 'So Lemon, Oil, and Lime gave me a big hug.', 'And now everyone loves me. Even me.', 'Huss, huss, huss!']}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
