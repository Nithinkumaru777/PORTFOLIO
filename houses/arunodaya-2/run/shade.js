// One lit shader for the whole house: calculated bounce light + real sun with shadows + reflections.
import * as THREE from 'three';
export const NZ = 32, LV = 5; // zones, blur levels of a reflection probe
const COMMON = `precision highp float;precision highp int;precision highp sampler2DShadow;
#define PI 3.14159265
vec3 octD(vec2 e){vec3 v=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(v.y<0.)v.xz=(1.-abs(v.zx))*vec2(v.x<0.?-1.:1.,v.z<0.?-1.:1.);return normalize(v);}
vec2 octE(vec3 v){v/=abs(v.x)+abs(v.y)+abs(v.z);if(v.y<0.)v.xz=(1.-abs(v.zx))*vec2(v.x<0.?-1.:1.,v.z<0.?-1.:1.);return v.xz;}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float scl(float b){return exp2(b*18.-12.);}
`;
export const ENCV = `uniform sampler2D tEx;uniform float uEnc,uKey;flat out float vK;
void enk(){vK=uEnc>.5?uKey/pow(max(texelFetch(tEx,ivec2(0),0).r,1e-4),.82):0.;}
`, ENCF = `flat in float vK;
vec3 enc(vec3 c){if(vK<=0.)return c;c*=vK;return c/(1.+max(c.r,max(c.g,c.b))*.25);}
`;
export const VERT = COMMON + ENCV + `
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform float uSkyId,uTime,uWind,uFt;uniform vec2 uOff;
in vec4 aP;in vec2 aN,aU;
#ifdef LMAP
in vec2 aL;in vec4 aS;uniform vec2 uAtlas;out vec2 vL;out vec2 vSc;
#else
in vec4 aE0,aD0,aE1,aD1;centroid out vec3 vE0,vE1;centroid out vec4 vD0,vD1;
#endif
out vec3 vW;centroid out vec3 vN;out vec2 vU;flat out int vZ;
#ifdef VCOL
centroid out vec4 vC;centroid out float vMt;
#endif
void main(){
 vec4 w=modelMatrix*vec4(aP.xyz,1.);
#ifdef LEAF
 if(uWind>0.){float a=uTime*1.15+dot(w.xz,vec2(.13,.17)),b=uTime*3.1+dot(w.xyz,vec3(1.3,.7,1.1));w.xz+=(vec2(sin(a),cos(a*.83))*.8+vec2(sin(b),cos(b*1.21))*.35)*uWind;w.y+=sin(b*.9)*uWind*.3;}
#endif
 vW=w.xyz;vN=normalize(mat3(modelMatrix)*octD(aN*2.-1.));
#ifdef VCOL
 vec4 c=vec4(mod(aU.x,256.),floor(aU.x/256.),mod(aU.y,256.),floor(aU.y/256.))/255.;vC=vec4(c.rgb*c.rgb,c.a);vMt=aP.w/127.;vU=vec2(0.);
#else
 vU=aU*exp2(-aP.w)+uOff;
#ifdef NIGHTW
 vU*=uFt;// six storeys to one picture: a storey of the town is about 10 ft high
#endif
#endif
#ifdef LMAP
 vL=aL/16./uAtlas;vSc=vec2(scl(uSkyId<.5?aS.x:aS.y),scl(aS.z));vZ=int(aS.w*255.+.5);
#else
 vE0=aE0.rgb*aE0.rgb*scl(aD0.w);vE1=aE1.rgb*aE1.rgb*scl(aD1.w);vD0=vec4(octD(aD0.xy*2.-1.)*aD0.z,aD0.z);vD1=vec4(octD(aD1.xy*2.-1.)*aD1.z,aD1.z);vZ=int(aE0.w*255.+.5);
#endif
 enk();gl_Position=projectionMatrix*viewMatrix*w;
}`;
export const FRAG = COMMON + ENCF + `
uniform vec3 cameraPosition;uniform vec3 uTint,uSunD,uSunC,uAmb,uGlow,uFog;uniform vec4 uP;// rough, metal, normal strength, normal y sign
uniform vec2 uSkyK;// sky layer strength (day/evening data), lamp strength
uniform vec3 uSkyT,uLampT;uniform float uFade,uTime,uCut,uAlpha,uSheen,uCoat,uLit,uNRep,uFar;uniform vec4 uClip,uSw[${NZ / 4}];
uniform sampler2D tC,tN,tR,tE,tPr;uniform sampler2DShadow tSh;uniform mat4 uShM;uniform vec4 uShP;// 1/size, radius, taps, on
uniform vec4 uPc[${NZ}],uB0[${NZ}],uB1[${NZ}];uniform float uProbe;vec3 gMiss;// what shiny things show in a room whose reflections have not been made yet: the light that falls right there
uniform sampler2D tPl;uniform vec4 uPl;uniform mat4 uPlM;// floor reflection: height, strength, lods
uniform sampler2D tMi;uniform vec4 uMi;uniform float uMiOn;uniform mat4 uMiM;
#ifdef LMAP
uniform sampler2D tL0,tD0,tL1,tD1;in vec2 vL,vSc;
#else
centroid in vec3 vE0,vE1;centroid in vec4 vD0,vD1;
#endif
in vec3 vW;centroid in vec3 vN;in vec2 vU;flat in int vZ;
#ifdef VCOL
centroid in vec4 vC;centroid in float vMt;
#endif
uniform vec4 uFilm;uniform float uFz;uniform vec3 uFc;
#ifdef SCREEN
uniform sampler2D tScr;uniform float uScr;
#if SCREEN==2
uniform float uFilmT;uniform sampler2D tTtl;
// the film in the home theatre: a sunrise over hills and a lake, drawn live
float fh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float fn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(i),fh(i+vec2(1.,0.)),f.x),mix(fh(i+vec2(0.,1.)),fh(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*fn(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
vec3 fsky(vec2 p,vec2 sp,float d){float h=clamp(p.y,0.,1.);vec3 zen=mix(vec3(.008,.014,.045),vec3(.08,.22,.52),d),hor=mix(vec3(.10,.05,.09),vec3(1.,.50,.22),smoothstep(0.,.5,d));hor=mix(hor,vec3(1.,.80,.56),smoothstep(.6,1.,d));
 vec3 c=mix(hor,zen,pow(h,.5));float r=length(p-sp);c+=vec3(1.,.42,.14)*exp(-r*4.5)*(.12+.8*d)+vec3(1.,.72,.42)*exp(-r*16.)*d;c+=vec3(1.,.86,.62)*5.*smoothstep(.058,.050,r);
 float cl=smoothstep(.46,.76,fb(vec2(p.x*1.7+uFilmT*.007,p.y*8.)+3.))*smoothstep(.02,.2,h)*smoothstep(1.05,.45,h);vec3 cc=mix(vec3(.05,.04,.08),mix(vec3(1.,.36,.20),vec3(1.,.86,.72),smoothstep(.45,1.,d)),smoothstep(.03,.55,d));c=mix(c,cc,cl*.62);
 float st=smoothstep(.992,1.,fh(floor(p*vec2(190.,190.))));return c+st*(1.-smoothstep(.0,.3,d))*smoothstep(.12,.5,h)*.6;}
vec3 film(vec2 uv){float t=uFilmT,d=smoothstep(4.,62.,t);vec2 p=vec2((uv.x-.5)*1.78,uv.y);float hz=.34;vec2 sp=vec2(.2,-.06+.42*d),q=vec2(p.x,(p.y-hz)/(1.-hz));float w=0.;
 if(p.y<hz){float k=(hz-p.y)/hz;float rp=(fn(vec2(p.x*22./(.25+k),t*1.1+46./(k+.14)))-.5)*.06*(.25+k);q=vec2(p.x+rp*.7,k*.6+rp);w=1.;}
 vec3 c=fsky(q,sp,d);for(int i=0;i<4;i++){float f=float(i),m=.27-.066*f+.30*(1.-f*.16)*(fb(vec2(p.x*(1.1+f*.8)+f*7.3+t*.004*(f+1.),f*3.1))-.47);if(q.y<m){vec3 fa=mix(vec3(.06,.04,.08),vec3(.80,.44,.32),d),ne=mix(vec3(.008,.009,.016),vec3(.05,.075,.05),d),mc=mix(fa,ne,(f+.7)/4.);mc=mix(mc,fa,smoothstep(m,-.02,q.y)*.55*(1.-f*.22));c=mc+vec3(1.,.46,.18)*exp(-length(q-sp)*4.)*.22*d;}}
 if(w>.5){float k=(hz-p.y)/hz;c*=mix(vec3(.74,.78,.84),vec3(.30,.36,.44),k);float g=exp(-pow((p.x-sp.x)/(.045+.26*k),2.))*d*smoothstep(.42,.92,fn(vec2(p.x*70.,p.y*210.-t*2.2)));c+=vec3(1.,.62,.30)*g*1.5;}
 float bt=mod(t,53.);for(int i=0;i<7;i++){float f=float(i);vec2 b=vec2(-1.15+bt*.05-abs(f-3.)*.045,.70+(f-3.)*.026+.012*sin(t*.7+f)),e=(p-b)/.022;e.x*=1.1;float a=.55*sin(t*7.+f*1.7);float y=e.y-abs(e.x)*a+e.x*e.x*.25*a;c=mix(c,vec3(.015,.012,.02),(1.-smoothstep(.10,.2,abs(y)))*step(abs(e.x),1.)*.9);}
 float a=smoothstep(.8,2.8,t)*(1.-smoothstep(7.,9.5,t));vec2 q2=(uv-vec2(.5,.62))/vec2(.62,.31)+.5;if(a>0.&&q2.x>0.&&q2.x<1.&&q2.y>0.&&q2.y<1.)c=mix(c,vec3(1.,.90,.74)*1.1,texture(tTtl,vec2(q2.x,1.-q2.y)).a*a);
 float v=dot(uv-.5,uv-.5);return c*(1.-v*.55)*smoothstep(0.,1.2,t)*(1.-smoothstep(103.,105.5,t));}
#endif
#endif
layout(location=0) out vec4 o;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shadow(vec3 p,vec3 g,float nl){
 if(uShP.w<.5)return 1.;vec4 q=uShM*vec4(p+g*(.035+.05*(1.-nl)),1.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>1.)return 1.;
 float a=ign(gl_FragCoord.xy)*6.2831853,s=0.,n=uShP.z;for(float i=0.;i<n;i++){float r=sqrt((i+.5)/n)*uShP.y,t=i*2.39996323+a;s+=textureLod(tSh,vec3(q.xy+vec2(cos(t),sin(t))*r*uShP.x,q.z),0.);}
 vec2 e=min(q.xy,1.-q.xy);return mix(1.,s/n,clamp(min(e.x,e.y)*20.,0.,1.));}
vec3 nmap(vec3 N,vec3 P,vec2 uv,float str){
 vec3 m=texture(tN,uv).xyz*2.-1.;m.y*=uP.w;m.xy*=str;m.z=sqrt(max(.04,1.-min(.96,dot(m.xy,m.xy))));
 vec3 a=dFdx(P),b=dFdy(P);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a),T=p*c.x+q*d.x,B=p*c.y+q*d.y;float k=max(dot(T,T),dot(B,B));if(k<1e-20)return N;k=inversesqrt(k);return normalize(T*(m.x*k)+B*(m.y*k)+N*m.z);}
// bounce light for a bent normal n, when only the light on the flat surface g is known
float bend(vec4 D,vec3 n,vec3 g){float s=D.w;if(s<.02)return 1.;vec3 d=D.xyz/max(1e-4,length(D.xyz));float t=clamp((s-.62)*2.7,0.,1.),a=dot(n,d),b=dot(g,d);float f=mix((1.05+a)*.5,max(a,0.)+.02,t),h=mix((1.05+b)*.5,max(b,0.)+.02,t);return clamp(f/max(h,.12),.0,2.4);}
// blurred reflection picture of a room, kept as octahedral tiles in one texture
vec3 tile(vec3 d,int z,int l){float S=l==0?256.:l==1?128.:l==2?64.:32.;float per=2048./S;float y0=l==0?0.:l==1?1024.:l==2?1280.:l==3?1344.:1376.;float fz=float(z);vec2 o0=vec2(mod(fz,per)*S,y0+floor(fz/per)*S);vec2 e=octE(d)*.5+.5;return textureLod(tPr,(o0+1.+e*(S-2.))/vec2(2048.,1408.),0.).rgb;}
float lodOf(float r){return r<.1?r*10.:r<.28?1.+(r-.1)/.18:r<.55?2.+(r-.28)/.27:3.+(r-.55)/.45;}
vec3 probe(vec3 p,vec3 r,float rough){int z=vZ;if(uPc[z].w<.5)return gMiss*(.75+.5*r.y);vec3 d=r;if(uB1[z].w>.5){vec3 a=(uB1[z].xyz-p)/r,b=(uB0[z].xyz-p)/r,m=max(a,b);float t=max(0.,min(min(m.x,m.y),m.z));d=normalize(mix(p+r*t-uPc[z].xyz,r,rough*rough*.6));}
 float l=clamp(lodOf(rough),0.,4.),f=floor(l);vec3 A=tile(d,z,int(f));return l-f<.01?A:mix(A,tile(d,z,int(f)+1),l-f);}
vec2 dfg(float r,float nv){vec4 c=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(c.x*c.x,exp2(-9.28*nv))*c.x+c.y;return vec2(-1.04,1.04)*a+c.zw;}
float ggx(float nh,float nv,float nl,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;float k=(a+1.)*(a+1.)*.125;return a2/(PI*d*d)*.25/max(1e-4,(nv*(1.-k)+k)*(nl*(1.-k)+k));}
void main(){
 if(dot(vec4(vW,1.),uClip)<0.)discard;
 if(uFade<.995&&uFade<=ign(gl_FragCoord.xy*1.7))discard;
 vec3 g=normalize(vN),V=cameraPosition-vW;float dist=length(V);V/=dist;
#if defined(DS)&&!defined(NOFLIP)
 if(!gl_FrontFacing)g=-g;
#endif
 vec3 base=uTint;float rough=uP.x,metal=uP.y,ao=1.,alpha=uAlpha;
#ifdef VCOL
 base*=vC.rgb;rough*=vC.a;float mt=vMt;metal=min(1.,mt);
#endif
#ifdef MAP
 vec4 c=texture(tC,vU);base*=c.rgb;
#ifdef CUT
 alpha=c.a;{vec2 ts=vec2(textureSize(tC,0));vec2 dx=dFdx(vU*ts),dy=dFdy(vU*ts);float ml=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));alpha*=1.+ml*.25;alpha=(alpha-uCut)/max(fwidth(alpha),1e-3)+.5;if(alpha<.03)discard;alpha=min(alpha,1.);}
#endif
#ifdef DECAL
 alpha=c.a*uAlpha;if(alpha<.02)discard;
#endif
#endif
#ifdef RMAP
 vec3 r3=texture(tR,vU).rgb;rough*=r3.g;ao=mix(1.,r3.r,.8);
#ifdef METMAP
 metal*=r3.b;
#endif
#endif
 vec3 N=g;
#ifdef NMAP
 N=nmap(g,vW,vU*uNRep,uP.z*(1.-smoothstep(18.,60.,dist)));if(dot(N,V)<.02)N=normalize(N+V*(.02-dot(N,V)+.02));
#endif
 rough=clamp(rough,.02,1.);{vec3 a=dFdx(N),b=dFdy(N);float v=min(.12,(dot(a,a)+dot(b,b))*.35);rough=sqrt(sqrt(min(1.,rough*rough*rough*rough+v)));}
#ifdef LEAF
 rough=max(rough,.6);
#endif
 vec4 D0,D1;vec3 E0,E1;
#ifdef LMAP
 {vec3 q=texture(tL0,vL).rgb;E0=q*q*vSc.x;q=texture(tL1,vL).rgb;E1=q*q*vSc.y;q=texture(tD0,vL).rgb;D0=vec4(octD(q.xy*2.-1.)*q.z,q.z);q=texture(tD1,vL).rgb;D1=vec4(octD(q.xy*2.-1.)*q.z,q.z);if(vN.y<-.5){D0.y=-D0.y;D1.y=-D1.y;}}
#else
 E0=vE0;E1=vE1;D0=vD0;D1=vD1;
#endif
 float sw=uSkyK.y*uSw[vZ/4][vZ%4];
 E0*=uSkyT*uSkyK.x;E1*=sw*uLampT;vec3 Ef=E0+E1+uAmb;gMiss=Ef/PI;
#ifdef NMAP
 E0*=bend(D0,N,g);E1*=bend(D1,N,g);
#endif
 if(uFilm.w>0.&&float(vZ)==uFz){vec3 l=uFc-vW;float d2=dot(l,l);l*=inversesqrt(d2);E0+=uFilm.rgb*max(0.,dot(N,l)*.8+.2)*max(0.,l.z)/(d2+5.);}
 vec3 E=(E0+E1+uAmb)*ao;
 float nl=dot(N,uSunD),gl=dot(g,uSunD),sh=0.;vec3 sun=vec3(0.);
#if defined(CLOTH)||defined(LEAF)
 sh=shadow(vW,g*sign(gl+1e-4),abs(gl));sun=uSunC*sh;
#ifdef LEAF
 sun*=.62;
#endif
 vec3 thru=sun*max(0.,-nl)*uSheen;
#else
 if(gl>0.&&nl>0.){sh=shadow(vW,g,gl)*smoothstep(0.,.08,gl);sun=uSunC*sh;}vec3 thru=vec3(0.);
#endif
#ifdef LEAF
 float nv=max(abs(dot(N,V)),.45);
#else
 float nv=max(dot(N,V),1e-3);
#endif
#ifdef MIRROR
 rough=.02;metal=1.;
#endif
 vec3 F0=mix(vec3(.04),base,metal),dif=base*(1.-metal);
 vec3 col=dif/PI*(E+sun*max(nl,0.)+thru);
 vec3 H=normalize(V+uSunD);if(sh>0.&&nl>0.){float a=max(rough*rough,.0025);vec3 F=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);float gx=min(ggx(max(dot(N,H),0.),nv,nl,a),60.);
#ifdef LEAF
 gx*=.4;
#endif
 col+=gx*F*sun*nl;}
 // reflections: room picture, scaled by how bright it really is at this spot
 vec3 R=reflect(-V,N),spec=vec3(0.);if(uProbe>.5){vec3 pr=probe(vW,R,rough);float want=lum(Ef),have=lum(tile(g,vZ,4))*PI;float k=uPc[vZ].w<.5?1.:clamp((want+.002)/(have+.002),0.,2.2);k=mix(1.,k,smoothstep(.0,.35,rough));pr*=k*mix(1.,ao,.7);
#ifdef FLOORR
 if(uPl.y>.0&&g.y>.98&&abs(vW.y-uPl.x)<.03){float hz=clamp(rough*rough*uPl.z*3.,0.,uPl.z);vec4 q=uPlM*vec4(vW-dFdy(vW)*(1.+2.5*exp2(hz)),1.);vec2 s=q.xy/q.w+(N.xz-g.xz)*vec2(.05,.05);vec3 pl=textureLod(tPl,s,hz).rgb;pr=mix(pr,pl,uPl.y*(1.-smoothstep(.45,.75,rough)));}
#endif
#if defined(MIRROR)||defined(VCOL)||defined(METMAP)
 if(uMiOn>.5&&rough<.45&&metal>.6&&abs(dot(uMi.xyz,vW)-uMi.w)<.06&&dot(uMi.xyz,g)>.98){vec4 q=uMiM*vec4(vW,1.);pr=textureLod(tMi,q.xy/q.w,0.).rgb;}
#endif
 vec2 ab=dfg(rough,nv);spec=pr*(F0*ab.x+ab.y);
 float cc=uCoat;if(cc>0.){float nv2=max(dot(g,V),1e-3),f=.04+.96*pow(1.-nv2,5.);vec3 R2=reflect(-V,g);col=mix(col,col*(1.-f),cc);spec=spec*(1.-f*cc)+probe(vW,R2,.04)*f*cc;float h=max(dot(g,H),0.);if(sh>0.&&gl>0.)spec+=min(ggx(h,nv2,gl,.004),90.)*.04*sun*gl*cc;}
 }
#ifdef CLOTH
 col+=base*uSheen*.12*Ef/PI*pow(1.-nv,3.);
#else
 if(uSheen>0.)col+=base*uSheen*(Ef+sun*.3)/PI*pow(1.-nv,2.5);
#endif
#ifdef GLASS
 {float f=.04+.96*pow(1.-abs(dot(g,V)),5.);vec3 pr=uProbe>.5?probe(vW,reflect(-V,g),.03):vec3(0.);float a=clamp(uAlpha+f*.9,0.,1.);col=base*(Ef+sun*.2)/PI*uAlpha+pr*f;float h=max(dot(g,H),0.);col+=vec3(step(.9995,h))*0.;o=vec4(enc(col)*uFade,a*uFade);return;}
#endif
 col+=spec;
#ifdef EMAP
 {vec3 e=texture(tE,vU).rgb;col+=e*uGlow*(uLit>.5?1.:uSw[vZ/4][vZ%4]);}
#endif
#ifdef GLOW
 {float s=uLit>.5?1.:sw;
#ifdef VCOL
 col+=vMt>1.5?base*uGlow*s:vec3(0.);
#else
 col+=uGlow*s*(.75+.25*nv);
#endif
 }
#endif
#ifdef SCREEN
#if SCREEN==2
 if(uScr>.01)col=spec*.05+film(vU)*uScr*.34;
#else
 {vec3 s=texture(tScr,vU).rgb;col=mix(col,spec*.5+s*s*uScr,step(.01,uScr));}
#endif
#endif
#ifdef NIGHTW
 {// lit windows: both pictures show six by six windows, each centred on a sixth; the glass is cut out so the frames stay dark
  vec2 c=vU*6.,l=abs(fract(c+.5)-.5),a=fwidth(c)*.7+.005;float q=fract(sin(dot(floor(c+.5),vec2(12.9898,78.233)))*43758.5453);
  float m=NIGHTW==1?smoothstep(.02-a.x,.02+a.x,l.x):smoothstep(.02-a.x,.02+a.x,abs(l.x-.126));m*=(1.-smoothstep(.315-a.x,.315+a.x,l.x))*(1.-smoothstep(.315-a.y,.315+a.y,l.y));
  col+=mix(vec3(1.,.6,.27),vec3(.8,.9,1.),step(.955,q))*step(.76,q)*m*uGlow*(.35+fract(q*37.)*.65)*(.5+1.4*lum(texture(tC,vU).rgb));}
#endif
 {float f=1.-exp(-max(0.,dist-60.)*uFar);col=mix(col,uFog,f);}
 col=enc(max(col,0.));o=vec4(col*alpha,alpha);
#ifndef BLEND
#ifdef CUT
 o=vec4(col,alpha);
#else
 o=vec4(col,1.);
#endif
#endif
}`;
export const DVERT = COMMON + `uniform mat4 modelMatrix,projectionMatrix,viewMatrix;in vec4 aP;in vec2 aU;out vec2 vU;void main(){vU=aU*exp2(-aP.w);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz,1.);}`;
export const DFRAG = COMMON + `in vec2 vU;uniform sampler2D tC;uniform float uCut,uThru;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
#ifdef CUT
 if(texture(tC,vU).a<uCut)discard;
#endif
#ifdef THRU
 if(h(gl_FragCoord.xy)<uThru)discard;
#endif
}`;
export const lin = h => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); };
