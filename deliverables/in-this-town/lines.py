import json,sys,subprocess
V={'toot': ["In this town, it's illegal to toot.", 'One toot, and you sleep in jail.', 'My name is Stella, and I just ate three bowls of beans.', 'So I held it all morning.', 'I held it all through math class.', 'But at lunch... toot!', 'The police got there in two seconds.', 'In jail, I asked who made this law.', 'The guard whispered, the mayor did.', "That night, I snuck into the mayor's office.", 'There were air fresheners everywhere.', 'Hundreds of them.', 'Then the mayor walked in and sat down.', 'The whole building shook.', 'It was the biggest toot in history!', 'He made the law so nobody would find out it was him.', 'So I told the whole town.', 'Now the law is gone,', 'and the mayor has to sleep in a tent outside.', 'Huss, huss, huss!']}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
