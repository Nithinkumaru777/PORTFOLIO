// Radiosity gather with Embree: sky, sun bounce (day and evening) and lamps, stored per vertex and per light-map texel.
#include <embree4/rtcore.h>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <vector>
#include <string>
#include <chrono>
#include <algorithm>
#include <omp.h>
using namespace std; typedef unsigned u32;
template<class T> vector<T> rd(const char* n){ FILE* f=fopen(n,"rb"); if(!f){printf("no %s\n",n);exit(1);} fseek(f,0,SEEK_END); long s=ftell(f); rewind(f); vector<T> v(s/sizeof(T)); if(fread(v.data(),1,s,f)!=(size_t)s) exit(1); fclose(f); return v; }
struct V3{ float x,y,z; }; static inline V3 operator+(V3 a,V3 b){return{a.x+b.x,a.y+b.y,a.z+b.z};} static inline V3 operator-(V3 a,V3 b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static inline V3 operator*(V3 a,float s){return{a.x*s,a.y*s,a.z*s};} static inline float dot(V3 a,V3 b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V3 cross(V3 a,V3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} static inline V3 nrm(V3 a){float l=sqrtf(dot(a,a));return a*(1/(l>1e-12f?l:1));}
static inline u32 hsh(u32 x){ x^=x>>16; x*=0x7feb352dU; x^=x>>15; x*=0x846ca68bU; x^=x>>16; return x; }
static inline u32 rev(u32 b){ b=(b<<16)|(b>>16); b=((b&0x00ff00ffU)<<8)|((b&0xff00ff00U)>>8); b=((b&0x0f0f0f0fU)<<4)|((b&0xf0f0f0f0U)>>4); b=((b&0x33333333U)<<2)|((b&0xccccccccU)>>2); return ((b&0x55555555U)<<1)|((b&0xaaaaaaaaU)>>1); }
static inline u32 sob2(u32 i){ u32 r=0; for(u32 v=1U<<31;i;i>>=1,v^=v>>1) if(i&1) r^=v; return r; }
static const float I32=2.3283064365386963e-10f;
struct Mat{float r,g,b,kind,p;}; struct Lamp{V3 p;float I;V3 d;float cone,range,r;float c[3];}; struct Ch{V3 o,du,dv,n;float w,h,base;}; struct L9{float v[9];}; struct D9{float v[9];};
int main(int ac,char**av){ int N0=ac>1?atoi(av[1]):48,N1=ac>2?atoi(av[2]):96,NF=ac>3?atoi(av[3]):512,LS=ac>4?atoi(av[4]):4; auto t0=chrono::steady_clock::now(); auto el=[&]{return chrono::duration<double>(chrono::steady_clock::now()-t0).count();};
 auto V=rd<float>("v.f32"),ST=rd<float>("st.f32"),PT=rd<float>("pt.f32"),MF=rd<float>("mat.f32"),CF=rd<float>("ch.f32"),LF=rd<float>("lamp.f32"),SD=rd<float>("sky_day.f32"),SE=rd<float>("sky_eve.f32"); auto T=rd<u32>("t.u32"); auto SL=rd<int>("sl.i32"),TM=rd<int>("tm.i32"),TC=rd<int>("tc.i32"),PF=rd<int>("pf.i32");
 Mat* M=(Mat*)MF.data(); Ch* C=(Ch*)CF.data(); int nc=CF.size()/15; vector<Lamp> LA(LF.size()/13); for(size_t i=0;i<LA.size();i++){ float*q=&LF[i*13]; LA[i]={{q[0],q[1],q[2]},q[3],{q[4],q[5],q[6]},q[7],q[8],q[9],{q[10],q[11],q[12]}}; }
 long np=PF.size(),nt=0; for(int i=0;i<nc;i++) nt+=(long)C[i].w*(long)C[i].h; long n=np+nt; vector<int> chOf(nt); for(int i=0;i<nc;i++) for(long k=0;k<(long)(C[i].w*C[i].h);k++) chOf[(long)C[i].base+k]=i;
 // suns: direction to the sun, irradiance facing it
 auto dirOf=[](float az,float elv){ az*=M_PI/180; elv*=M_PI/180; return V3{cosf(elv)*cosf(az),sinf(elv),cosf(elv)*sinf(az)}; }; V3 sunD=dirOf(31,46),sunE=dirOf(163,13); float cD[3]={4.6f,4.25f,3.7f},cE[3]={2.9f,1.62f,.72f};
 RTCDevice dev=rtcNewDevice(nullptr); RTCScene sc=rtcNewScene(dev); RTCGeometry g=rtcNewGeometry(dev,RTC_GEOMETRY_TYPE_TRIANGLE); V.resize(V.size()+4); rtcSetSharedGeometryBuffer(g,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,V.data(),0,12,V.size()/3-1); rtcSetSharedGeometryBuffer(g,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,T.data(),0,12,T.size()/3); rtcSetGeometryBuildQuality(g,RTC_BUILD_QUALITY_HIGH); rtcCommitGeometry(g); rtcAttachGeometry(sc,g); rtcSetSceneBuildQuality(sc,RTC_BUILD_QUALITY_HIGH); rtcCommitScene(sc); printf("built %.0fs, points %ld\n",el(),n); fflush(stdout);
 RTCIntersectArguments ia; rtcInitIntersectArguments(&ia); ia.flags=RTC_RAY_QUERY_FLAG_INCOHERENT; RTCOccludedArguments oa; rtcInitOccludedArguments(&oa); oa.flags=RTC_RAY_QUERY_FLAG_INCOHERENT;
 // lamps near each 8 ft cell
 const float CS=8; auto key=[&](int x,int y,int z){return ((long)(x+64)<<20)|((long)(y+64)<<10)|(z+64);}; vector<vector<int>> cells; vector<int> cidx(128*128*128,-1); auto ck=[&](int x,int y,int z){return ((x+64)&127)*16384+((y+64)&127)*128+((z+64)&127);}; for(size_t i=0;i<LA.size();i++){ auto&l=LA[i]; for(int x=floorf((l.p.x-l.range)/CS);x<=floorf((l.p.x+l.range)/CS);x++)for(int y=floorf((l.p.y-l.range)/CS);y<=floorf((l.p.y+l.range)/CS);y++)for(int z=floorf((l.p.z-l.range)/CS);z<=floorf((l.p.z+l.range)/CS);z++){ int k=ck(x,y,z); if(cidx[k]<0){cidx[k]=cells.size();cells.push_back({});} cells[cidx[k]].push_back(i);} }
 vector<L9> E(n),Eo(n); vector<D9> D(n); vector<float> Sd(n),Se(n); vector<unsigned char> bad(n),cov(np?np:1); memset(E.data(),0,n*36);
 auto point=[&](long i,V3&p,V3&nn,V3&ju,V3&jv,bool&two){ if(i<np){ float*q=&PT[i*6]; p={q[0],q[1],q[2]}; nn={q[3],q[4],q[5]}; ju=jv={0,0,0}; two=PF[i]; } else { const Ch&c=C[chOf[i-np]]; long k=i-np-(long)c.base; int w=c.w,h=c.h,x=k%w,y=k/w; float lu=sqrtf(dot(c.du,c.du)),lv=sqrtf(dot(c.dv,c.dv)),eu=min(.45f,.035f/lu),ev=min(.45f,.035f/lv); float s=min(1-eu,max(eu,x/(float)(w-1))),t=min(1-ev,max(ev,y/(float)(h-1))); p=c.o+c.du*s+c.dv*t; nn=c.n; ju=c.du*(min(.5f/(w-1),eu>.4f?0.f:min(s-eu,1-eu-s)+.25f/(w-1))); jv=c.dv*(min(.5f/(h-1),ev>.4f?0.f:min(t-ev,1-ev-t)+.25f/(h-1))); two=false; } };
 auto vis=[&](V3 o,V3 d,float far,u32&rs)->float{ for(int k=0;k<12;k++){ RTCRayHit q; q.ray.org_x=o.x;q.ray.org_y=o.y;q.ray.org_z=o.z;q.ray.dir_x=d.x;q.ray.dir_y=d.y;q.ray.dir_z=d.z;q.ray.tnear=.002f;q.ray.tfar=far;q.ray.time=0;q.ray.mask=-1;q.ray.flags=0;q.hit.geomID=RTC_INVALID_GEOMETRY_ID;q.hit.instID[0]=RTC_INVALID_GEOMETRY_ID; rtcIntersect1(sc,&q,&ia); if(q.hit.geomID==RTC_INVALID_GEOMETRY_ID) return 1; const Mat&m=M[TM[q.hit.primID]]; rs=hsh(rs+k*7919u); if(m.kind>0&&rs*I32<m.p){ o=o+d*(q.ray.tfar+.003f); far-=q.ray.tfar+.003f; continue; } return 0; } return 0; };
 // direct light: sun visibility and lamps
 vector<L9> Dir(n); vector<D9> DirD(n);
 #pragma omp parallel for schedule(dynamic,4096)
 for(long i=0;i<n;i++){ V3 p,nn,ju,jv; bool two; point(i,p,nn,ju,jv,two); u32 rs=hsh(i*2654435761u+17); V3 a=fabsf(nn.x)>.8f?V3{0,1,0}:V3{1,0,0},tx=nrm(cross(a,nn)),ty=cross(nn,tx); float sd=0,se=0; for(int s=0;s<4;s++){ rs=hsh(rs+1); float r1=rs*I32-.5f; rs=hsh(rs+1); float r2=rs*I32-.5f; V3 o=p+ju*(2*r1)+jv*(2*r2); V3 j={r1*.012f,r2*.012f,(r1+r2)*.006f}; for(int e=0;e<2;e++){ V3 sD=nrm((e?sunE:sunD)+j); float c=dot(nn,sD); if(two) c=fabsf(c)*.6f; if(c<=0) continue; V3 of=nn*(dot(nn,sD)>0?.012f:-.012f); (e?se:sd)+=c*vis(o+of,sD,400,rs)*.25f; } } Sd[i]=sd; Se[i]=se;
  L9 L; D9 dd; memset(&L,0,36); memset(&dd,0,36); int k=ck((int)floorf(p.x/CS),(int)floorf(p.y/CS),(int)floorf(p.z/CS)); if(cidx[k]>=0) for(int li:cells[cidx[k]]){ const Lamp&l=LA[li]; V3 q=l.p-p; float r=sqrtf(dot(q,q)); if(r>l.range||r<1e-3f) continue; V3 u=q*(1/r); float cs=dot(u,nn); if(two) cs=fabsf(cs)*.6f+.1f; if(cs<=-.15f) continue; float w=1; if(l.cone>-1.5f){ float a=-dot(u,l.d); if(a<=l.cone) continue; float t=(a-l.cone)/(1-l.cone); w=t*t*(3-2*t); } float I=l.I*w/(r*r+.12f)*(1-powf(r/l.range,4)); if(I*max(cs,.05f)<.0015f) continue; float acc=0; for(int s=0;s<LS;s++){ float z,ph; rs=hsh(rs+3); z=(s+rs*I32)/LS*2-1; rs=hsh(rs+5); ph=rs*I32*6.2832f; float rr=sqrtf(max(0.f,1-z*z)); V3 t=l.p+V3{rr*cosf(ph),z,rr*sinf(ph)}*(l.r); rs=hsh(rs+7); float j1=rs*I32*2-1; rs=hsh(rs+9); float j2=rs*I32*2-1; V3 o=p+ju*j1+jv*j2+nn*(cs>=0?.012f:-.012f); V3 dv=t-o; float dl=sqrtf(dot(dv,dv)); dv=dv*(1/dl); float c2=two?fabsf(dot(dv,nn))*.6f+.1f:dot(dv,nn); if(c2<=0) continue; acc+=c2*vis(o,dv,dl-.02f,rs); } float e=I*acc/LS; for(int c=0;c<3;c++) L.v[6+c]+=e*l.c[c]; dd.v[6]+=u.x*e;dd.v[7]+=u.y*e;dd.v[8]+=u.z*e; }
  Dir[i]=L; DirD[i]=dd; }
 printf("direct %.0fs\n",el()); fflush(stdout); for(long i=0;i<n;i++) E[i]=Dir[i];
 int passes[3]={N0,N1,NF};
 for(int ps=0;ps<3;ps++){ int N=passes[ps]; if(!N) continue; bool last=ps==2; long done=0;
  #pragma omp parallel for schedule(dynamic,1024)
  for(long i=0;i<n;i++){ V3 p,nn,ju,jv; bool two; point(i,p,nn,ju,jv,two); u32 h1=hsh(i*2654435761u+ps*977),h2=hsh(h1+0x9e3779b9u),h3=hsh(h2+77),h4=hsh(h3+99),rs=hsh(h4+5); V3 a=fabsf(nn.x)>.8f?V3{0,1,0}:V3{1,0,0},tx=nrm(cross(a,nn)),ty=cross(nn,tx); float A[9]={0},Q[9]={0}; int bk=0,cvn=0;
   for(int s=0;s<N;s++){ float u=(rev(s)^h1)*I32,v=(sob2(s)^h2)*I32; float r=sqrtf(u),ph=6.2831853f*v; float x=r*cosf(ph),y=r*sinf(ph),z=sqrtf(max(0.f,1-u)); float sg=two&&(s&1)?-1.f:1.f; V3 d=tx*x+ty*y+nn*(z*sg); float ja=((s*0.7548776662f)+h3*I32),jb=((s*0.5698402910f)+h4*I32); ja=(ja-floorf(ja))*2-1; jb=(jb-floorf(jb))*2-1; V3 o=p+ju*ja+jv*jb+nn*(.012f*sg);
     float L[9]; memset(L,0,36);
     for(int k=0;k<8;k++){ RTCRayHit q; q.ray.org_x=o.x;q.ray.org_y=o.y;q.ray.org_z=o.z;q.ray.dir_x=d.x;q.ray.dir_y=d.y;q.ray.dir_z=d.z;q.ray.tnear=.002f;q.ray.tfar=600;q.ray.time=0;q.ray.mask=-1;q.ray.flags=0;q.hit.geomID=RTC_INVALID_GEOMETRY_ID;q.hit.instID[0]=RTC_INVALID_GEOMETRY_ID; rtcIntersect1(sc,&q,&ia);
       if(q.hit.geomID==RTC_INVALID_GEOMETRY_ID){ float el=acosf(max(-1.f,min(1.f,d.y)))/(float)M_PI*32,az=(atan2f(d.z,d.x)/6.2831853f+.5f)*64; int yi=min(31,(int)el),xi=((int)az)&63; float*k1=&SD[(yi*64+xi)*3],*k2=&SE[(yi*64+xi)*3]; for(int c=0;c<3;c++){ L[c]=k1[c]*(float)M_PI; L[3+c]=k2[c]*(float)M_PI; } break; }
       u32 pr=q.hit.primID; const Mat&m=M[TM[pr]]; if(m.kind>0){ rs=hsh(rs+k+1); if(rs*I32<m.p){ o=o+d*(q.ray.tfar+.003f); continue; } }
       bool back=q.hit.Ng_x*d.x+q.hit.Ng_y*d.y+q.hit.Ng_z*d.z>0; int tc=TC[pr]; if(k==0&&i<np&&(q.ray.tfar<.06f||(back&&q.ray.tfar<.5f))) cvn++; if(back&&tc>=0){ bk++; break; }
       const u32*t=&T[pr*3]; float b1=q.hit.u,b2=q.hit.v,b0=1-b1-b2; float al[3]={m.r,m.g,m.b};
       if(tc>=0){ const Ch&c=C[tc]; float ss=ST[t[0]*2]*b0+ST[t[1]*2]*b1+ST[t[2]*2]*b2,tt=ST[t[0]*2+1]*b0+ST[t[1]*2+1]*b1+ST[t[2]*2+1]*b2; int w=c.w,h=c.h; int xi=min(w-1,max(0,(int)(ss*(w-1)+.5f))),yi=min(h-1,max(0,(int)(tt*(h-1)+.5f))); long j=np+(long)c.base+yi*w+xi; const L9&e=E[j]; for(int c3=0;c3<3;c3++){ L[c3]=al[c3]*(e.v[c3]+Sd[j]*cD[c3]); L[3+c3]=al[c3]*(e.v[3+c3]+Se[j]*cE[c3]); L[6+c3]=al[c3]*e.v[6+c3]; } }
       else { int s0=SL[t[0]],s1=SL[t[1]],s2=SL[t[2]]; const L9&e0=E[s0],&e1=E[s1],&e2=E[s2]; float sd=Sd[s0]*b0+Sd[s1]*b1+Sd[s2]*b2,se=Se[s0]*b0+Se[s1]*b1+Se[s2]*b2; for(int c3=0;c3<3;c3++){ L[c3]=al[c3]*(e0.v[c3]*b0+e1.v[c3]*b1+e2.v[c3]*b2+sd*cD[c3]); L[3+c3]=al[c3]*(e0.v[3+c3]*b0+e1.v[3+c3]*b1+e2.v[3+c3]*b2+se*cE[c3]); L[6+c3]=al[c3]*(e0.v[6+c3]*b0+e1.v[6+c3]*b1+e2.v[6+c3]*b2); } }
       break; }
     for(int c=0;c<9;c++) A[c]+=L[c]; if(last) for(int l=0;l<3;l++){ float lu=L[l*3]*.2126f+L[l*3+1]*.7152f+L[l*3+2]*.0722f; Q[l*3]+=d.x*lu;Q[l*3+1]+=d.y*lu;Q[l*3+2]+=d.z*lu; } }
   float k=1.f/N; L9 o; for(int c=0;c<9;c++) o.v[c]=A[c]*k+(c>=6?Dir[i].v[c]:0); Eo[i]=o; bad[i]=bk>N*.3f; if(last&&i<np) cov[i]=cvn>N*.55f; if(last){ for(int c=0;c<9;c++) D[i].v[c]=Q[c]*k+(c>=6?DirD[i].v[c]:0); }
   if((i&1023)==0){ long dn; 
     #pragma omp atomic capture
     dn=done+=1024;
     if(last&&dn%(1<<19)==0){ printf("  %ld%% %.0fs\n",dn*100/n,el()); fflush(stdout); } } }
  // fill texels that lie inside other solids from their neighbours before the next bounce
  E.swap(Eo); for(int c=0;c<nc;c++){ int w=C[c].w,h=C[c].h; long b=np+(long)C[c].base; for(int it=0;it<24;it++){ vector<long> fx; vector<L9> val; vector<D9> vd; for(int y=0;y<h;y++)for(int x=0;x<w;x++){ long j=b+y*w+x; if(!bad[j]) continue; L9 s; D9 sd; memset(&s,0,36); memset(&sd,0,36); int q=0; for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){ int X=x+dx,Y=y+dy; if(X<0||Y<0||X>=w||Y>=h) continue; long k=b+Y*w+X; if(bad[k]) continue; for(int c2=0;c2<9;c2++){ s.v[c2]+=E[k].v[c2]; sd.v[c2]+=D[k].v[c2]; } q++; } if(q){ for(int c2=0;c2<9;c2++){ s.v[c2]/=q; sd.v[c2]/=q; } fx.push_back(j); val.push_back(s); vd.push_back(sd); } } if(fx.empty()) break; for(size_t k=0;k<fx.size();k++){ E[fx[k]]=val[k]; if(last) D[fx[k]]=vd[k]; bad[fx[k]]=0; } } }
  printf("pass %d (%d rays) %.0fs\n",ps,N,el()); fflush(stdout); }
 FILE*f=fopen("e.f32","wb"); fwrite(E.data(),36,n,f); fclose(f); f=fopen("d.f32","wb"); fwrite(D.data(),36,n,f); fclose(f); f=fopen("sun.f32","wb"); fwrite(Sd.data(),4,n,f); fwrite(Se.data(),4,n,f); fclose(f); f=fopen("cov.u8","wb"); fwrite(cov.data(),1,np,f); fclose(f); printf("done %.0fs\n",el()); }
