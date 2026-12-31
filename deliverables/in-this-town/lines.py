import json,sys,subprocess
V={'faces':["In this town, we have no faces.","No bodies. No heads. No heels.","We don't have anything.","But one person can see us. Grumpy Gertie.","We don't get along, because she's always grumpy.","One day, Gertie went into a shop.","She has everything we don't have.","But she only lets you have it back for one second.","Last week was my sister's turn. She did great.","And this week is my turn.","I got it back forever and ever.","My sister was so happy. Even Gertie smiled.","And I saved the world."]}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
