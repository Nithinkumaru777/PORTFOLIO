# sky light tables for the bake (64x32, sun removed) and display skies
import cv2, numpy as np, json
H='./raw/hdr/'; out={}
def load(n): return cv2.imread(H+n+'.hdr',cv2.IMREAD_ANYDEPTH|cv2.IMREAD_COLOR)[...,::-1].astype(np.float32)
def make(tag,n,az,scale,clampv,tint=(1,1,1)):  # az: rotate so that the panorama's sun ends at this angle (degrees, atan2(z,x))
    im=load(n); h,w=im.shape[:2]; L=im@np.array([.2126,.7152,.0722],np.float32); y,x=np.unravel_index(np.argmax(cv2.GaussianBlur(L,(0,0),3)),L.shape); cur=(x/w-.5)*360; sh=int(round((az-cur)/360*w)); im=np.roll(im,sh,1)*scale*np.array(tint,np.float32)
    cl=np.minimum(im,clampv); t=cv2.resize(cl,(64,32),interpolation=cv2.INTER_AREA); el=(np.arange(32)+.5)/32*np.pi; t[16:]=t[15:16].mean(1,keepdims=True)*np.array([.32,.30,.27],np.float32); t.astype(np.float32).tofile(f'./bake/sky_{tag}.f32')
    dw=np.sin(el)*(np.pi/32)*(2*np.pi/64); E=(t[:16]*(np.cos(el[:16])*dw[:16])[:,None,None]).sum((0,1)); print(tag,'horizontal sky irradiance',E.round(2)); np.save(f'./bake/sky_{tag}.npy',im); return E
make('day','kloofendal_48d_partly_cloudy_puresky',31,.62,3.2,(1.06,1.0,.93)); make('eve','belfast_sunset_puresky',163,.42,2.6,(1.12,.98,.86))
