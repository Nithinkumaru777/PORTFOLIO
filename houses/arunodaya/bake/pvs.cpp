// which objects can be seen from each cell of space (rays in all directions; doors, leaves, cloth and glass let them through)
#include <embree4/rtcore.h>
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <cstring>
#include <omp.h>
using namespace std; typedef unsigned u32; template<class T> vector<T> rd(const char* n){ FILE* f=fopen(n,"rb"); if(!f){printf("no %s\n",n);exit(1);} fseek(f,0,SEEK_END); long s=ftell(f); rewind(f); vector<T> v(s/sizeof(T)); if(fread(v.data(),1,s,f)!=(size_t)s) exit(1); fclose(f); return v; }
static inline u32 hsh(u32 x){ x^=x>>16; x*=0x7feb352dU; x^=x>>15; x*=0x846ca68bU; x^=x>>16; return x; } struct Mat{float r,g,b,kind,p;};
int main(){ auto V=rd<float>("v.f32"),V2=rd<float>("v2.f32"),MF=rd<float>("mat.f32"),CE=rd<float>("cells.f32"); auto T=rd<u32>("t.u32"),T2=rd<u32>("t2.u32"); auto TM=rd<int>("tm.i32"),TC=rd<int>("tc.i32"),TO=rd<int>("to.i32"),O2=rd<int>("to2.i32"); auto TV=rd<unsigned char>("tv.u8"); Mat*M=(Mat*)MF.data(); int no=0; for(int o:TO) no=max(no,o+1); for(int o:O2) no=max(no,o+1); int nb=(no+7)/8,nc=CE.size()/7;
 RTCDevice dev=rtcNewDevice(nullptr); RTCScene sc=rtcNewScene(dev); auto add=[&](vector<float>&v,vector<u32>&t){ v.resize(v.size()+4); RTCGeometry g=rtcNewGeometry(dev,RTC_GEOMETRY_TYPE_TRIANGLE); rtcSetSharedGeometryBuffer(g,RTC_BUFFER_TYPE_VERTEX,0,RTC_FORMAT_FLOAT3,v.data(),0,12,v.size()/3-1); rtcSetSharedGeometryBuffer(g,RTC_BUFFER_TYPE_INDEX,0,RTC_FORMAT_UINT3,t.data(),0,12,t.size()/3); rtcCommitGeometry(g); rtcAttachGeometry(sc,g); }; add(V,T); add(V2,T2); rtcCommitScene(sc);
 vector<unsigned char> out((long)nc*nb); long tot=0;
 #pragma omp parallel for schedule(dynamic,1) reduction(+:tot)
 for(int c=0;c<nc;c++){ float*q=&CE[c*7]; int N=q[6]; vector<unsigned char> hit(no); u32 s=hsh(c*7919+1); auto R=[&]{ s=hsh(s+0x9e3779b9u); return s*2.3283064365386963e-10f; }; int inside=0;
  for(int k=0;k<N/64;k++){ float x=q[0]+(q[1]-q[0])*R(),y=q[2]+(q[3]-q[2])*R(),z=q[4]+(q[5]-q[4])*R(); bool bad=false; for(int r=0;r<64&&!bad;r++){ float u=R()*2-1,ph=R()*6.2831853f,w=sqrtf(1-u*u),dx=w*cosf(ph),dy=u,dz=w*sinf(ph),ox=x,oy=y,oz=z; 
    for(int b=0;b<24;b++){ RTCRayHit h; h.ray.org_x=ox;h.ray.org_y=oy;h.ray.org_z=oz;h.ray.dir_x=dx;h.ray.dir_y=dy;h.ray.dir_z=dz;h.ray.tnear=.002f;h.ray.tfar=700;h.ray.time=0;h.ray.mask=-1;h.ray.flags=0;h.hit.geomID=RTC_INVALID_GEOMETRY_ID;h.hit.instID[0]=RTC_INVALID_GEOMETRY_ID; rtcIntersect1(sc,&h); if(h.hit.geomID==RTC_INVALID_GEOMETRY_ID) break; u32 p=h.hit.primID; bool pass;
      if(h.hit.geomID==1){ hit[O2[p]]=1; pass=true; } else { bool back=h.hit.Ng_x*dx+h.hit.Ng_y*dy+h.hit.Ng_z*dz>0; if(b==0&&back&&TC[p]>=0){ bad=true; inside++; break; } hit[TO[p]]=1; const Mat&m=M[TM[p]]; pass=(TV[p]&1)?R()<.6f:(m.kind>0&&R()<max(m.p,.5f)); } if(!pass) break; float t=h.ray.tfar+.004f; ox+=dx*t;oy+=dy*t;oz+=dz*t; } tot++; } }
  int cnt=0; for(int o=0;o<no;o++) if(hit[o]){ out[(long)c*nb+o/8]|=1<<(o&7); cnt++; } if(c%40==0) { printf("cell %d objects %d\n",c,cnt); fflush(stdout); } }
 FILE*f=fopen("pvs.u8","wb"); fwrite(out.data(),1,out.size(),f); fclose(f); printf("cells %d objects %d rays %ld\n",nc,no,tot); }
