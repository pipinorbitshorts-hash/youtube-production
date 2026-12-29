import numpy as np
Y,X=np.mgrid[0:100,0:100]+.5
PAL=np.array([[126,200,240],[255,206,58],[242,164,36],[255,122,50],[20,24,46],[255,255,255],[52,132,200],[214,92,30],[230,60,90]],np.uint8)
def el(cx,cy,a,b,r=0):
    r=np.radians(r); x=(X-cx)*np.cos(r)+(Y-cy)*np.sin(r); y=-(X-cx)*np.sin(r)+(Y-cy)*np.cos(r); return (x/a)**2+(y/b)**2<=1
def duck():
    D=np.zeros((100,100),int); D[Y>76]=6
    body=el(45,64,33,19)|el(17,50,11,10,30)&(Y<62); head=el(66,34,17,17)|((abs(X-60)<13)&(Y>38)&(Y<56)); shape=body|head
    beak=el(86,37,11,5.5); beak&=~el(66,34,16,16)
    s=shape|beak; er=s.copy()
    for d,a in((1,0),(-1,0),(1,1),(-1,1)): er&=np.roll(s,d,a)
    er2=er.copy()
    D[beak]=3; D[beak&(Y>38)]=7; D[shape]=1; D[el(45,72,30,10)&shape]=2; wing=el(39,62,17,10,-12); w2=el(39,60,15,8,-12); D[wing]=4; D[w2]=2; D[w2&(Y<58)]=1
    out=s&~er; ring=np.zeros_like(s)
    for d,a in((1,0),(-1,0),(1,1),(-1,1)): ring|=np.roll(s,d,a)&~s
    line=out|ring; D[line]=4
    D[el(71,30,4.6,5)]=5; D[el(72,30.5,2.8,3.2)]=4; D[el(73,29,1,1)]=5; key=line|el(71,30,4.6,5)|(wing&~w2)|(beak)
    # small waves
    D[(Y>84)&(((X+np.floor(Y/6)*9)%22)<9)&((Y%6)<1.2)]=0
    return D,key
D,KEY=duck()
if __name__=='__main__':
    from PIL import Image
    print(KEY.sum(),KEY.sum()/200*5,'min'); r=np.random.default_rng(0); n=int(KEY.sum()); a=PAL[D]; g=np.full_like(a,235); o=g.copy(); o[KEY]=a[KEY]; q=g.reshape(-1,3).copy(); p=r.permutation(10000)[:n]; q[p]=a.reshape(-1,3)[p]
    Image.fromarray(np.hstack([a,o,q.reshape(100,100,3)])).resize((1500,500),0).save('duck.png')
