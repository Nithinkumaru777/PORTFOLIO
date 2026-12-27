# display skies: upper half of each panorama, square-root coded 8-bit, sun disc removed (the page draws its own)
import cv2, numpy as np
H='./raw/hdr/'; O='./dist/'
def load(n): return cv2.imread(H+n+'.hdr',cv2.IMREAD_ANYDEPTH|cv2.IMREAD_COLOR)[...,::-1].astype(np.float32)
def enc(im,mx,name,q=100):
    h=im.shape[0]//2; up=cv2.GaussianBlur(im,(0,0),.6)[:h+6]; e=np.sqrt(np.clip(up/mx,0,1))*255; rng=np.random.default_rng(1); e=np.clip(e+(rng.random(e.shape[:2],dtype=np.float32)[...,None]-.5)*.7,0,255).round().astype(np.uint8); cv2.imwrite(O+name+'.webp',e[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,q])
d=np.load('./bake/sky_day.npy'); enc(d,4.0,'sky_day'); e=np.load('./bake/sky_eve.npy'); enc(e,4.0,'sky_eve')
n=load('qwantani_moonrise_puresky'); L=n@np.array([.2126,.7152,.0722],np.float32); print('night percentiles',np.percentile(L[:512],[1,50,90,99,99.9,100]).round(3)); y,x=np.unravel_index(np.argmax(cv2.GaussianBlur(L,(0,0),3)),L.shape); print('brightest at',x/n.shape[1],y/n.shape[0]); m=np.percentile(L[:512],50); B=cv2.GaussianBlur(np.minimum(L,m*40),(0,0),14); rm=np.median(B,1,keepdims=True); n=n*np.minimum(1,1.12*np.minimum(rm,m*1.5)/np.maximum(B,1e-6))[...,None]; enc(n/m*.35,4.0,'sky_night')
