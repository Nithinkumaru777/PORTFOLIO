# clean the calculated light: Open Image Denoise (light-map mode) for walls, floors and ceilings; neighbour averaging on objects
import numpy as np, pyoidn, time, sys, json
B='./bake/'; t0=time.time(); J=json.load(open(B+'map.json')); np_,nt=J['np'],J['nt']; n=np_+nt
E=np.fromfile(B+'e.f32',np.float32).reshape(n,9); D=np.fromfile(B+'d.f32',np.float32).reshape(n,9); C=np.fromfile(B+'ch.f32',np.float32).reshape(-1,15); W=C[:,12].astype(int); H=C[:,13].astype(int); base=C[:,14].astype(int)
# join the lower and upper half of a wall: same width, the upper one starts where the lower one ends
key={}; up={}; below=set()
for i in range(len(C)): key[tuple(np.round(np.r_[C[i,:3],C[i,3:6],C[i,9:12]],2)+0.0)]=i
for i in range(len(C)):
    j=key.get(tuple(np.round(np.r_[C[i,:3]+C[i,6:9],C[i,3:6],C[i,9:12]],2)+0.0))
    if j is not None and j!=i and W[j]==W[i] and j not in below and np.dot(C[i,6:9],C[j,6:9])>0: up[i]=j; below.add(j)
heads=[i for i in range(len(C)) if i not in below]; runs={i:[i] for i in heads}
for i in heads:
    while runs[i][-1] in up: runs[i].append(up[runs[i][-1]])
HH={i:sum(H[k] for k in runs[i])-(len(runs[i])-1) for i in heads}; print('joined',len(C)-len(heads),'wall halves')
P=14; heads=[i for i in heads if W[i]>=8 and HH[i]>=8]; order=sorted(heads,key=lambda i:-HH[i]); CW=3000; x=y=row=0; pos={}
for i in order:
    w,h=W[i]+2*P,HH[i]+2*P
    if x+w>CW: x=0; y+=row; row=0
    pos[i]=(x,y); x+=w; row=max(row,h)
CH=(y+row+15)//16*16; print('canvas',CW,CH,flush=True)
def tall(src,i,k):
    parts=[src[base[c]:base[c]+W[c]*H[c]].reshape(H[c],W[c],k) for c in runs[i]]; out=[parts[0]]
    for q in parts[1:]: m=(out[-1][-1]+q[0])/2; out[-1]=np.concatenate([out[-1][:-1],m[None]]); out.append(q[1:])
    return np.concatenate(out)
def spread(src,k):
    im=np.zeros((CH,CW,k),np.float32)
    for i,(x,y) in pos.items(): im[y:y+HH[i]+2*P,x:x+W[i]+2*P]=np.pad(tall(src,i,k),((P,P),(P,P),(0,0)),'symmetric')
    return im
def gather(im,dst):
    for i,(x,y) in pos.items():
        r=0
        for c in runs[i]: dst[base[c]:base[c]+W[c]*H[c]]=im[y+P+r:y+P+r+H[c],x+P:x+P+W[c]].reshape(W[c]*H[c],-1); r+=H[c]-1
dev=pyoidn.Device(pyoidn.OIDN_DEVICE_TYPE_CPU); dev.commit()
def run(im,direc):
    out=np.empty_like(im); f=pyoidn.Filter(dev,pyoidn.OIDN_FILTER_TYPE_RT_LIGHTMAP); f.set_image(pyoidn.OIDN_IMAGE_COLOR,im,pyoidn.OIDN_FORMAT_FLOAT3); f.set_image(pyoidn.OIDN_IMAGE_OUTPUT,out,pyoidn.OIDN_FORMAT_FLOAT3)
    if direc: f.set_bool('directional',True)
    f.set_int('maxMemoryMB',2600); f.commit(); f.execute(); m=dev.get_error(); f.release(); assert m is None,m; return out
lumw=np.array([.2126,.7152,.0722],np.float32); T=E[np_:].copy(); TD=D[np_:].copy(); keep=np.minimum(W,H)[:,None]
for k in range(3):
    e=T[:,k*3:k*3+3]; l=np.maximum(e@lumw,1e-7); gather(np.maximum(run(spread(e,3),False),0),e2:=e.copy()); d=np.clip(TD[:,k*3:k*3+3]/l[:,None],-1,1); gather(run(spread(d.astype(np.float32),3),True),d2:=d.copy()); T[:,k*3:k*3+3]=e2; TD[:,k*3:k*3+3]=np.clip(d2,-1,1)*np.maximum(e2@lumw,1e-7)[:,None]; print('layer',k,round(time.time()-t0),'s',flush=True)
# objects: average with neighbours that face the same way and are not much brighter or darker
t=np.fromfile(B+'t.u32',np.uint32).reshape(-1,3); sl=np.fromfile(B+'sl.i32',np.int32); s=sl[t]; ok=(s>=0).all(1); v_=np.fromfile(B+'v.f32',np.float32).reshape(-1,3); t=t[ok]; s=s[ok]; ar=np.linalg.norm(np.cross(v_[t[:,1]]-v_[t[:,0]],v_[t[:,2]]-v_[t[:,0]]),axis=1)/6; ar=sum(np.bincount(s[:,c],ar,np_) for c in range(3)).astype(np.float32); del v_ # surface each point stands for
a=np.concatenate([s[:,0],s[:,1],s[:,2]]); b=np.concatenate([s[:,1],s[:,2],s[:,0]]); del s,t,sl
pt=np.fromfile(B+'pt.f32',np.float32).reshape(-1,6); N=pt[:,3:]; X=pt[:,:3]; cosw=np.clip((N[a]*N[b]).sum(1),0,1)**8; dist=np.sqrt(((X[a]-X[b])**2).sum(1)); ok=(cosw>.05)&(dist<.9); a,b,cosw,dist=a[ok],b[ok],cosw[ok],dist[ok]; geo=(cosw*np.exp(-dist/.35)).astype(np.float32); V=E[:np_].copy(); VD=D[:np_].copy(); print('edges',len(a),flush=True)
IT=int(sys.argv[1]) if len(sys.argv)>1 else 2
# the same corner stored twice (a post, curtain or gate cut at hand height into two pieces): both copies get the same light
q=np.round(np.concatenate([np.fromfile(B+'p0.f32',np.float32).reshape(-1,3)*400,N*8],1)).astype(np.int64); h=np.zeros(np_,np.int64)
for c,m in zip(range(6),(73856093,19349663,83492791,49979687,67867967,86028121)): h=h*1000003+q[:,c]*m
_,grp,cnt=np.unique(h,return_inverse=True,return_counts=True); del q,h; print('shared corners',int((cnt>1).sum()),flush=True)
def share(v):
    for c in range(v.shape[1]): v[:,c]=(np.bincount(grp,v[:,c])/cnt)[grp]
# points that lie inside or right behind another piece (a jamb under its door stop, a post in the ground) borrow the light next to them
hid=np.fromfile(B+'cov.u8',np.uint8).astype(bool); ok_=(~hid).astype(np.float32); print('hidden points',int(hid.sum()),flush=True)
for it in range(14):
    todo=ok_==0
    if not todo.any(): break
    wa=geo*ok_[b]; wb=geo*ok_[a]; ws=np.bincount(a,wa,np_)+np.bincount(b,wb,np_); g_=np.bincount(grp,ok_)[grp]; can=todo&((ws>1e-4)|(g_>0))
    if not can.any(): break
    for v in (V,VD):
        for c in range(9):
            t_=(np.bincount(a,wa*v[b,c],np_)+np.bincount(b,wb*v[a,c],np_)); q_=np.bincount(grp,v[:,c]*ok_)[grp]; v[can,c]=np.where(g_>0,q_/np.maximum(g_,1e-6),t_/np.maximum(ws,1e-6))[can]
    ok_[can]=1
print('left dark',int((ok_==0).sum()),round(time.time()-t0),'s',flush=True)
share(V); share(VD); gs=np.bincount(a,geo,np_)+np.bincount(b,geo,np_)+1e-6
for k in range(3): # single points that are far darker or brighter than nearly everything around them
    e=V[:,k*3:k*3+3]; d=VD[:,k*3:k*3+3]; g=np.log2(np.maximum(e@lumw,1e-6)); up_=(g[b]>g[a]+1.5); dn_=(g[a]>g[b]+1.5)
    hi=(np.bincount(a,geo*up_,np_)+np.bincount(b,geo*dn_,np_))/gs; lo=(np.bincount(a,geo*dn_,np_)+np.bincount(b,geo*up_,np_))/gs; odd=(hi>.82)|(lo>.82)
    me=np.stack([(np.bincount(a,geo*e[b,c],np_)+np.bincount(b,geo*e[a,c],np_))/gs for c in range(3)],1); md=np.stack([(np.bincount(a,geo*d[b,c],np_)+np.bincount(b,geo*d[a,c],np_))/gs for c in range(3)],1); e[odd]=me[odd]; d[odd]=md[odd]; V[:,k*3:k*3+3]=e; VD[:,k*3:k*3+3]=d; print('odd points',k,int(odd.sum()),flush=True)
for it in range(IT):
    for k in range(3):
        e=V[:,k*3:k*3+3]; d=VD[:,k*3:k*3+3]; g=np.log2(np.maximum(e@lumw,1e-6)); w=geo*np.exp(-((g[a]-g[b])/.9)**2); ws=np.bincount(a,w,np_)+np.bincount(b,w,np_)+1.0
        for c in range(3): e[:,c]=(e[:,c]+np.bincount(a,w*e[b,c],np_)+np.bincount(b,w*e[a,c],np_))/ws; d[:,c]=(d[:,c]+np.bincount(a,w*d[b,c],np_)+np.bincount(b,w*d[a,c],np_))/ws
        V[:,k*3:k*3+3]=e; VD[:,k*3:k*3+3]=d
    share(V); share(VD); print('objects pass',it,round(time.time()-t0),'s',flush=True)
# (surfaces nobody can see, such as the plate behind the gate's slats, have no say)
# door leaves, gate panels and cupboard doors move, so the dark rim they get while shut is taken off and the light on them is made even
by={}
for d,b0,c0 in J.get('leaf',[]): by.setdefault(d,[]).append(np.arange(b0,b0+c0))
for l in by.values():
    i=np.concatenate(l); x=X[i]; n3=N[i]; lum3=[np.maximum(V[i][:,k*3:k*3+3]@lumw,1e-6) for k in range(3)]; oe=V[i].copy(); od=VD[i].copy()
    so=[np.argsort(v) for v in lum3]
    for q in range(0,len(i),1200):
        w0=np.exp(-((x[q:q+1200,None]-x[None])**2).sum(-1)/(2*.55**2))*np.clip(n3[q:q+1200]@n3.T,0,1)**6*(ar[i]*np.where(hid[i],1e-6,1))[None]+1e-12
        for k in range(3):
            c_=np.cumsum(w0[:,so[k]],1); m1=lum3[k][so[k][(c_<c_[:,-1:]*.5).sum(1).clip(0,len(i)-1)]]; r_=lum3[k][None]/m1[:,None]; w=w0*(np.clip((r_-.4)/.3,0,1)*np.clip(3.2-r_,0,1)+1e-5); t=w.sum(1,keepdims=True); # the middle value decides: neither a dark rim nor a streak of light at the gap counts
            oe[q:q+1200,k*3:k*3+3]=(w@V[i][:,k*3:k*3+3])/t; od[q:q+1200,k*3:k*3+3]=(w@VD[i][:,k*3:k*3+3])/t
    V[i]=oe; VD[i]=od
print('moving leaves',len(by),round(time.time()-t0),'s',flush=True)
np.concatenate([V,T]).astype(np.float32).tofile(B+'e_dn.f32'); np.concatenate([VD,TD]).astype(np.float32).tofile(B+'d_dn.f32'); print('done',round(time.time()-t0),'s')
