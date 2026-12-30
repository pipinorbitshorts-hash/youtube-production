import json,sys,subprocess
V={'odd':["In this town, everybody walks backwards.","So nobody sees where they're going.","Splat. Poop. Every single day.","Except Nora. Nora walked forwards.","They called her weird. Huss, huss, huss.","She practiced all night while they partied.","Then one morning, a giant poop rolled into town.","Everybody was facing the wrong way.","Nora saw it coming. She yelled, turn around!","They didn't know how. So she showed them. Huss, huss.","The whole town dodged it. Except the mayor.","Now everybody walks forwards. So Nora walks sideways, because,"],
'orbit':["In this town, everybody floats.","Sadly, so does the poop.","So everybody just dodges it.","Except June. June practiced standing up.","They laughed. Huss, huss, huss.","One hour. Two hours. She fell on her face.","Then one night, the gravity came back on.","Everybody hit the floor. Then so did the poop.","Nobody remembered how to stand.","Except June, with her umbrella.","She taught the whole town. Huss, huss, huss.","Then somebody hit the gravity switch again, and now,"]}
for k,L in V.items():
    lines=[{'t':0,'text':s,'voice':'am_michael','speed':1.06 if k in('odd','orbit') else 1.18} for s in L]
    p=f'out/{k}_v.plan.json';json.dump({'lines':lines},open(p,'w'))
    subprocess.run(['python3','mix.py','voices',p],check=True)
    d=json.load(open(p.replace('.json','.vo.json')));json.dump([[s,d[s]] for s in L],open(f'town/{k}.vo.json','w'))
    print(k,sum(d.values())+.14*len(L))
