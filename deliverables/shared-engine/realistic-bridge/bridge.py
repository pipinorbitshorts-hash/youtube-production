"""Path-traced version of a three.js scene exported by export.mjs.
python3 bridge.py <exportdir> <outdir> <look module> [--spp n] [--w 720] [--only i,i] [--resume]"""
import bpy,sys,os,json,base64,numpy as np,time,math,importlib
sys.path.insert(0,'.')
from lib import reset,world,mat,P,hexc,light,V
from mathutils import Matrix
A=sys.argv; X,O=A[1:3]; look=importlib.import_module(A[3]); arg=lambda k,d:type(d)(A[A.index(k)+1]) if k in A else d
W=arg('--w',720); spp=arg('--spp',4); s=reset(W,W*16//9,spp); s.render.image_settings.file_format='PNG'
cy=s.cycles; cy.max_bounces=8; cy.diffuse_bounces=1; cy.glossy_bounces=3; cy.transmission_bounces=8; cy.transparent_max_bounces=12; cy.sample_clamp_indirect=4
meta=json.load(open(X+'/meta.json')); FR=[json.loads(l) for l in open(X+'/frames.jsonl')]
C=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)))
arr=lambda b,t:np.frombuffer(base64.b64decode(b),t)
G=[json.load(open(f'{X}/geo/{i}.json')) for i in range(meta['geos'])]
def M4(e): return C@Matrix([[e[r+4*c] for c in range(4)] for r in range(4)])
def mk(i,g):
    p=arr(g['pos'],np.float32); ix=arr(g['idx'],np.uint32).reshape(-1,3)
    P3=p.reshape(-1,3)[ix]; ok=np.linalg.norm(np.cross(P3[:,1]-P3[:,0],P3[:,2]-P3[:,0]),axis=1)>1e-12; ix=ix[ok].astype(np.int32)
    me=bpy.data.meshes.new(f'g{i}'); me.vertices.add(len(p)//3); me.vertices.foreach_set('co',p); n=len(ix)
    me.loops.add(n*3); me.loops.foreach_set('vertex_index',ix.ravel()); me.polygons.add(n); me.polygons.foreach_set('loop_start',np.arange(0,n*3,3,dtype=np.int32)); me.polygons.foreach_set('loop_total',np.full(n,3,np.int32))
    if g['uv']: u=me.uv_layers.new(name='uv'); u.data.foreach_set('uv',arr(g['uv'],np.float32).reshape(-1,2)[ix.ravel()].ravel())
    me.update(); me.polygons.foreach_set('use_smooth',np.ones(n,bool)); me.normals_split_custom_set_from_vertices(arr(g['nor'],np.float32).reshape(-1,3).tolist()); return me
imgs={}
def image(d):
    if d not in imgs:
        f=f'{X}/tex{len(imgs)}.png'; open(f,'wb').write(base64.b64decode(d.split(',')[1])); imgs[d]=bpy.data.images.load(os.path.abspath(f))
    return imgs[d]
def material(i,m):
    f=look.MATS.get(m['name']); x=f(m,image) if f else None
    if x: return x
    x=mat(f'm{i}',m['color'],m['rough'],m['metal']); I=P(x); nt=x.node_tree
    if m['map']:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=image(m['map']); mp=nt.nodes.new('ShaderNodeMapping'); uv=nt.nodes.new('ShaderNodeUVMap'); mp.inputs['Scale'].default_value=(*m['rep'],1)
        nt.links.new(uv.outputs[0],mp.inputs[0]); nt.links.new(mp.outputs[0],t.inputs[0]); nt.links.new(t.outputs[0],I['Base Color'])
    if m['basic']: I['Emission Color'].default_value=(*hexc(m['color']),1); I['Emission Strength'].default_value=1
    I['Alpha'].default_value=m['op']; return x
MT=[material(i,m) for i,m in enumerate(meta['mats'])]
ME={}; OB=[]; HANDS=[]; run=[]
DYN={int(k) for f in FR for k in f['dyn']}
for k,o in enumerate(meta['objs']):
    nm=meta['mats'][o['m']]['name']
    if nm=='hand': run.append(k); OB.append(None); continue
    if run and nm=='sleeve': HANDS.append((run,k)); run=[]
    key=(o['g'],o['m'])
    if key not in ME: me=mk(o['g'],G[o['g']]); me.materials.append(MT[o['m']]); ME[key]=me
    L=[]
    for j in range(o['inst'] or 1): q=bpy.data.objects.new(f'o{k}_{j}',ME[key]); s.collection.objects.link(q); L.append(q)
    OB.append(L)
# hands: the capsules of one hand fused into a single smooth glove
HO=[]
for r,sl in HANDS:
    ob=bpy.data.objects.new('hand',bpy.data.meshes.new('h')); s.collection.objects.link(ob); md=ob.modifiers.new('r','REMESH'); md.mode='VOXEL'; md.voxel_size=.024; md.use_smooth_shade=True; sm=ob.modifiers.new('s','SMOOTH'); sm.factor=.5; sm.iterations=5
    HO.append((r,ob,[(arr(G[meta['objs'][k]['g']]['pos'],np.float32).reshape(-1,3),arr(G[meta['objs'][k]['g']]['idx'],np.uint32).reshape(-1,3)) for k in r]))
cam=s.camera; cam.data.sensor_height=24
look.setup(s,light,world)
def pose(i):
    f=FR[i]; t=meta['times'][i]
    for k,d in f['dyn'].items():
        k=int(k)
        for key,me in ME.items():
            if key[0]==k: me.vertices.foreach_set('co',arr(d['pos'],np.float32)); me.normals_split_custom_set_from_vertices(arr(d['nor'],np.float32).reshape(-1,3).tolist()); me.uv_layers[0].data.foreach_set('uv',arr(d['uv'],np.float32).reshape(-1,2)[arr(d['idx'],np.uint32)].ravel()) if d['uv'] and len(me.loops)==len(arr(d['idx'],np.uint32)) else None; me.update()
    for L,e in zip(OB,f['o']):
        if L is None: continue
        if e==0:
            for q in L: q.hide_render=True
        elif isinstance(e,dict):
            m=arr(e['i'],np.float32).reshape(-1,16)
            for q,x in zip(L,m): q.hide_render=bool(abs(x[0])<1e-5); q.matrix_world=M4(x.tolist())
        else: L[0].hide_render=False; L[0].matrix_world=M4(e)
    for r,ob,g in HO:
        if f['o'][r[0]]==0: ob.hide_render=True; continue
        ob.hide_render=False; base=np.array(M4(f['o'][r[0]])); vs=[];fs=[];n=0
        for k,(p,ix) in zip(r,g):
            m=np.array(M4(f['o'][k])); vs.append(p@m[:3,:3].T+m[:3,3]); a=ix.astype(int)+n; fs.append(a if np.linalg.det(m[:3,:3])>0 else a[:,::-1]); n+=len(p)
        me=bpy.data.meshes.new('h'); me.from_pydata(np.concatenate(vs),[],np.concatenate(fs).tolist()); me.materials.append(look.hand()); old=ob.data; ob.data=me; bpy.data.meshes.remove(old)
    for m,x,op,ei in zip(meta['mats'],MT,f['op'],f['ei']):
        if m['name'] in look.ALPHA: x.node_tree.nodes['op'].outputs[0].default_value=op
        elif m['name'] not in look.MATS: P(x)['Alpha'].default_value=op
        if 'glow' in x.node_tree.nodes: x.node_tree.nodes['glow'].outputs[0].default_value=ei
    cm=M4(f['cam']); cam.matrix_world=cm; cam.data.sensor_fit='VERTICAL'; cam.data.angle=math.radians(f['fov']); look.frame(s,cam,t)
todo=[int(x) for x in arg('--only','').split(',')] if '--only' in A else range(len(FR)); os.makedirs(O,exist_ok=True)
for i in todo:
    p=f'{O}/{i:05d}.png'
    if '--resume' in A and os.path.exists(p): continue
    T=time.time(); pose(i); s.render.filepath=os.path.abspath(p); bpy.ops.render.render(write_still=True); print('F',i,round(time.time()-T,2),flush=True)
