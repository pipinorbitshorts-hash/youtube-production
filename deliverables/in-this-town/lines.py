import json,sys,subprocess
V={'gift':["In this town, we are presents.","Birthday presents and Christmas presents.","Santa and his elves make us, and we go under the tree.","But here's the catch.","When your present gets opened, your box gets thrown away.","That happened to my friend one time.","I really missed her.","I got a new friend, but I don't like her.","She is a brush. And I don't like her.","I want my old friend back.","Then one day, I found her in the trash.","Then I found another one. And another one.","Now everyone is out, everywhere. And I saved the world."]}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
