import json,sys,subprocess
V={'squish':["In this town, we're all squishies.","And everyone uses us.","There are three kinds. Crunchy, soft, and see-through.","At five o'clock, everyone picks the crunchy one.","But one is different. Me.","I was born with no squishy power. I was a normal human.","All the squishies called me Hermit Boy.","Then one day, there was a human race.","Whoever is the most human wins Squishy of the Year.","The squishies sat down and cried.","So I went and raced.","Everyone wanted to be human, like me.","And everyone except me never got squished again."]}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.08} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
