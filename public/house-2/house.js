(()=>{var bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ap=0,bu=1,Rp=2;var wf=1,Cp=2,fi=3,ei=0,tn=1,Rn=2,Vi=0,nr=1,Su=2,wu=3,Eu=4,aa=5,ds=100,Pp=101,Ip=102,Lp=103,Dp=104,Up=200,ws=201,Np=202,Fp=203,ql=204,rr=205,Op=206,zp=207,Bp=208,kp=209,Vp=210,Hp=211,Gp=212,Wp=213,Xp=214,Yl=0,Zl=1,$l=2,ar=3,Jl=4,Kl=5,jl=6,Ql=7,Ef=0,qp=1,Yp=2,Hi=0,Zp=1,$p=2,Jp=3,Kp=4,jp=5,Qp=6,tm=7;var Tf=300,or=301,lr=302,tc=303,ec=304,Ro=306,vs=1e3,gs=1001,nc=1002,Ye=1003,em=1004;var Na=1005;var Xe=1006,xl=1007;var Cn=1008;var vi=1009,Af=1010,Rf=1011,Qr=1012,nh=1013,xi=1014,di=1015,qi=1016,ih=1017,sh=1018,cr=1020,Cf=35902,Pf=1021,If=1022,yn=1023,Lf=1024,Df=1025,Gi=1026,hr=1027,Uf=1028,rh=1029,Nf=1030,ah=1031;var oh=1033,io=33776,so=33777,ro=33778,ao=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,_c=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,oo=36492,wc=36494,Ec=36495,Ff=36283,Tc=36284,Ac=36285,Rc=36286;var lo=2300,Cc=2301,_l=2302,Tu=2400,Au=2401,Ru=2402;var nm=3200,im=3201;var sm=0,rm=1,ki="",ln="srgb",Yi="srgb-linear",Co="linear",le="srgb";var Vs=7680;var Cu=519,am=512,om=513,lm=514,Po=515,cm=516,hm=517,um=518,fm=519,Pc=35044;var Wi="300 es",pi=2e3,co=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Jr=Math.PI/180,ta=180/Math.PI;function mi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function lh(n,t){return(n%t+t)%t}function dm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function pm(n,t,e){return n!==t?(e-n)/(t-n):0}function Kr(n,t,e){return(1-e)*n+e*t}function mm(n,t,e,i){return Kr(n,t,1-Math.exp(-e*i))}function gm(n,t=1){return t-Math.abs(lh(n,t*2)-t)}function vm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _m(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ym(n,t){return n+Math.random()*(t-n)}function Mm(n){return n*(.5-Math.random())}function bm(n){n!==void 0&&(Pu=n);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sm(n){return n*Jr}function wm(n){return n*ta}function Em(n){return(n&n-1)===0&&n!==0}function Tm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Am(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*v,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*v,a*c);break;case"ZYZ":n.set(l*v,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Of={DEG2RAD:Jr,RAD2DEG:ta,generateUUID:mi,clamp:Qe,euclideanModulo:lh,mapLinear:dm,inverseLerp:pm,lerp:Kr,damp:mm,pingpong:gm,smoothstep:vm,smootherstep:xm,randInt:_m,randFloat:ym,randFloatSpread:Mm,seededRandom:bm,degToRad:Sm,radToDeg:wm,isPowerOfTwo:Em,ceilPowerOfTwo:Tm,floorPowerOfTwo:Am,setQuaternionFromProperEuler:Rm,normalize:ae,denormalize:kn},Rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],v=i[8],_=s[0],m=s[3],d=s[6],E=s[1],w=s[4],M=s[7],C=s[2],A=s[5],R=s[8];return r[0]=o*_+a*E+l*C,r[3]=o*m+a*w+l*A,r[6]=o*d+a*M+l*R,r[1]=c*_+h*E+u*C,r[4]=c*m+h*w+u*A,r[7]=c*d+h*M+u*R,r[2]=f*_+p*E+v*C,r[5]=f*m+p*w+v*A,r[8]=f*d+p*M+v*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,v=e*u+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new zt;function zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cm(){let n=ho("canvas");return n.style.display="block",n}var Iu={};function Zr(n){n in Iu||(Iu[n]=!0,console.warn(n))}function Pm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Im(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(n.r=ir(n.r),n.g=ir(n.g),n.b=ir(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ki?Co:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lu=[.64,.33,.3,.6,.15,.06],Du=[.2126,.7152,.0722],Uu=[.3127,.329],Nu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Yi]:{primaries:Lu,whitePoint:Uu,transfer:Co,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:Du,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Lu,whitePoint:Uu,transfer:le,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:Du,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var Hs,Ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hs===void 0&&(Hs=ho("canvas")),Hs.width=t.width,Hs.height=t.height;let i=Hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dm=0,uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Um=0,Re=class n extends _i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gs,s=gs,r=Xe,o=Cn,a=yn,l=vi,c=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=mi(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=Tf;Re.DEFAULT_ANISOTROPY=1;var ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],v=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(p+1)/2,C=(d+1)/2,A=(h+f)/4,R=(u+_)/4,F=(v+m)/4;return w>M&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=R/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=F/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=F/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-v)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends _i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Re(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Lc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fo=class extends Re{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Re{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],v=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==v){let m=1-a,d=l*f+c*p+h*v+u*_,E=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let C=Math.sqrt(w),A=Math.atan2(C,d*E);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let M=a*E;if(l=l*m+f*M,c=c*m+p*M,h=h*m+v*M,u=u*m+_*M,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*p-c*f,t[e+1]=l*v+h*f+c*u-a*p,t[e+2]=c*v+h*p+a*f-l*u,t[e+3]=h*v-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*v,this._y=c*p*u-f*h*v,this._z=c*h*v+f*p*u,this._w=c*h*u-f*p*v;break;case"YXZ":this._x=f*h*u+c*p*v,this._y=c*p*u-f*h*v,this._z=c*h*v-f*p*u,this._w=c*h*u+f*p*v;break;case"ZXY":this._x=f*h*u-c*p*v,this._y=c*p*u+f*h*v,this._z=c*h*v+f*p*u,this._w=c*h*u-f*p*v;break;case"ZYX":this._x=f*h*u-c*p*v,this._y=c*p*u+f*h*v,this._z=c*h*v-f*p*u,this._w=c*h*u+f*p*v;break;case"YZX":this._x=f*h*u+c*p*v,this._y=c*p*u+f*h*v,this._z=c*h*v-f*p*u,this._w=c*h*u-f*p*v;break;case"XZY":this._x=f*h*u-c*p*v,this._y=c*p*u-f*h*v,this._z=c*h*v+f*p*u,this._w=c*h*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new P,Ou=new un,yi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Oa.subVectors(this.max,Wr),Gs.subVectors(t.a,Wr),Ws.subVectors(t.b,Wr),Xs.subVectors(t.c,Wr),Ui.subVectors(Ws,Gs),Ni.subVectors(Xs,Ws),as.subVectors(Gs,Xs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-as.y,as.x,0];return!Sl(e,Gs,Ws,Xs,Oa)||(e=[1,0,0,0,1,0,0,0,1],!Sl(e,Gs,Ws,Xs,Oa))?!1:(za.crossVectors(Ui,Ni),e=[za.x,za.y,za.z],Sl(e,Gs,Ws,Xs,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new P,new P,new P,new P,new P,new P,new P,new P],On=new P,Fa=new yi,Gs=new P,Ws=new P,Xs=new P,Ui=new P,Ni=new P,as=new P,Wr=new P,Oa=new P,za=new P,os=new P;function Sl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nm=new yi,Xr=new P,wl=new P,xs=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(wl)),this.expandByPoint(Xr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new P,El=new P,Ba=new P,Fi=new P,Tl=new P,ka=new P,Al=new P,ur=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){El.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=Fi.dot(this.direction),l=-Fi.dot(Ba),c=Fi.lengthSq(),h=Math.abs(1-o*o),u,f,p,v;if(h>0)if(u=o*l-a,f=o*a-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(El).addScaledVector(Ba,f),p}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){Tl.subVectors(e,t),ka.subVectors(i,t),Al.crossVectors(Tl,ka);let o=this.direction.dot(Al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(ka.crossVectors(Fi,ka));if(l<0)return null;let c=a*this.direction.dot(Tl.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(Al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,v,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,v,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,v,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=v,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,v=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+v*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=v+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,v=c*h,_=c*u;e[0]=f+_*a,e[4]=v*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,v=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,v=a*h,_=a*u;e[0]=l*h,e[4]=v*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,v=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=v*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+v,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,p=o*c,v=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fm,t,Om)}lookAt(t,e,i){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Oi.crossVectors(i,vn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Oi.crossVectors(i,vn)),Oi.normalize(),Va.crossVectors(vn,Oi),s[0]=Oi.x,s[4]=Va.x,s[8]=vn.x,s[1]=Oi.y,s[5]=Va.y,s[9]=vn.y,s[2]=Oi.z,s[6]=Va.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],v=i[2],_=i[6],m=i[10],d=i[14],E=i[3],w=i[7],M=i[11],C=i[15],A=s[0],R=s[4],F=s[8],b=s[12],g=s[1],T=s[5],O=s[9],U=s[13],k=s[2],$=s[6],H=s[10],V=s[14],B=s[3],st=s[7],pt=s[11],Et=s[15];return r[0]=o*A+a*g+l*k+c*B,r[4]=o*R+a*T+l*$+c*st,r[8]=o*F+a*O+l*H+c*pt,r[12]=o*b+a*U+l*V+c*Et,r[1]=h*A+u*g+f*k+p*B,r[5]=h*R+u*T+f*$+p*st,r[9]=h*F+u*O+f*H+p*pt,r[13]=h*b+u*U+f*V+p*Et,r[2]=v*A+_*g+m*k+d*B,r[6]=v*R+_*T+m*$+d*st,r[10]=v*F+_*O+m*H+d*pt,r[14]=v*b+_*U+m*V+d*Et,r[3]=E*A+w*g+M*k+C*B,r[7]=E*R+w*T+M*$+C*st,r[11]=E*F+w*O+M*H+C*pt,r[15]=E*b+w*U+M*V+C*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],v=t[3],_=t[7],m=t[11],d=t[15];return v*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+_*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],v=t[12],_=t[13],m=t[14],d=t[15],E=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,w=v*f*c-h*m*c-v*l*p+o*m*p+h*l*d-o*f*d,M=h*_*c-v*u*c+v*a*p-o*_*p-h*a*d+o*u*d,C=v*u*l-h*_*l-v*a*f+o*_*f+h*a*m-o*u*m,A=e*E+i*w+s*M+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=E*R,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*R,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*d+i*l*d)*R,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*R,t[4]=w*R,t[5]=(h*m*r-v*f*r+v*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*R,t[8]=M*R,t[9]=(v*u*r-h*_*r-v*i*p+e*_*p+h*i*d-e*u*d)*R,t[10]=(o*_*r-v*a*r+v*i*c-e*_*c-o*i*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*R,t[12]=C*R,t[13]=(h*_*s-v*u*s+v*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(v*a*s-o*_*s-v*i*l+e*_*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,v=r*u,_=o*h,m=o*u,d=a*u,E=l*c,w=l*h,M=l*u,C=i.x,A=i.y,R=i.z;return s[0]=(1-(_+d))*C,s[1]=(p+M)*C,s[2]=(v-w)*C,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(f+d))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(v+w)*R,s[9]=(m-E)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,h=1/o,u=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=pi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(a===pi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===co)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,p=(i+s)*h,v,_;if(a===pi)v=(o+r)*u,_=-2*u;else if(a===co)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qs=new P,zn=new oe,Fm=new P(0,0,0),Om=new P(1,1,1),Oi=new P,Va=new P,vn=new P,zu=new oe,Bu=new un,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zm=0,ku=new P,Ys=new un,ci=new oe,Ha=new P,qr=new P,Bm=new P,km=new un,Vu=new P(1,0,0),Hu=new P(0,1,0),Gu=new P(0,0,1),Wu={type:"added"},Vm={type:"removed"},Zs={type:"childadded",child:null},Rl={type:"childremoved",child:null},Hn=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Vn,i=new un,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ha.copy(t):Ha.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(qr,Ha,this.up):ci.lookAt(Ha,qr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(ci),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vm),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Hn.DEFAULT_UP=new P(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new P,hi=new P,Cl=new P,ui=new P,$s=new P,Js=new P,Xu=new P,Pl=new P,Il=new P,Ll=new P,Dl=new ee,Ul=new ee,Nl=new ee,ps=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),hi.subVectors(i,e),Cl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(hi),l=Bn.dot(Cl),c=hi.dot(hi),h=hi.dot(Cl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),Nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,i),Js.subVectors(r,i),Pl.subVectors(t,i);let l=$s.dot(Pl),c=Js.dot(Pl);if(l<=0&&c<=0)return e.copy(i);Il.subVectors(t,s);let h=$s.dot(Il),u=Js.dot(Il);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector($s,o);Ll.subVectors(t,r);let p=$s.dot(Ll),v=Js.dot(Ll);if(v>=0&&p<=v)return e.copy(r);let _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Js,a);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return Xu.subVectors(r,s),a=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(Xu,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(i).addScaledVector($s,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=lh(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fl(o,r,t+1/3),this.g=Fl(o,r,t),this.b=Fl(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Kt.fromWorkingColorSpace(je.copy(this),t),Math.round(Qe(je.r*255,0,255))*65536+Math.round(Qe(je.g*255,0,255))*256+Math.round(Qe(je.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ln){Kt.fromWorkingColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ga);let i=Kr(zi.h,Ga.h,e),s=Kr(zi.s,Ga.s,e),r=Kr(zi.l,Ga.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Qt;Qt.NAMES=Bf;var Hm=0,fr=class extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=mi(),this.name="",this.blending=nr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=rr,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ql&&(i.blendSrc=this.blendSrc),this.blendDst!==rr&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},po=class extends fr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new P,Wa=new Rt,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var mo=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var go=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pn=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gm=0,An=new oe,Ol=new Hn,Ks=new P,xn=new yi,Yr=new yi,We=new P,In=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pn(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(xn.min,Yr.min),xn.expandByPoint(We),We.addVectors(xn.max,Yr.max),xn.expandByPoint(We)):(xn.expandByPoint(Yr.min),xn.expandByPoint(Yr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),We.add(Ks)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new P,l[F]=new P;let c=new P,h=new P,u=new P,f=new Rt,p=new Rt,v=new Rt,_=new P,m=new P;function d(F,b,g){c.fromBufferAttribute(i,F),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,g),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,g),h.sub(c),u.sub(c),p.sub(f),v.sub(f);let T=1/(p.x*v.y-v.x*p.y);isFinite(T)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(T),a[F].add(_),a[b].add(_),a[g].add(_),l[F].add(m),l[b].add(m),l[g].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,b=E.length;F<b;++F){let g=E[F],T=g.start,O=g.count;for(let U=T,k=T+O;U<k;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new P,M=new P,C=new P,A=new P;function R(F){C.fromBufferAttribute(s,F),A.copy(C);let b=a[F];w.copy(b),w.sub(C.multiplyScalar(C.dot(b))).normalize(),M.crossVectors(A,b);let T=M.dot(l[F])<0?-1:1;o.setXYZW(F,w.x,w.y,w.z,T)}for(let F=0,b=E.length;F<b;++F){let g=E[F],T=g.start,O=g.count;for(let U=T,k=T+O;U<k;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,v=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[v++]=c[p++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new oe,ls=new ur,Xa=new xs,Yu=new P,qa=new P,Ya=new P,Za=new P,zl=new P,$a=new P,Zu=new P,Ja=new P,qe=class extends Hn{constructor(t=new In,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(zl.fromBufferAttribute(u,t),o?$a.addScaledVector(zl,h):$a.addScaledVector(zl.sub(e),h))}e.add($a)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Xa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Xa,Yu)===null||ls.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(qu),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){let m=f[v],d=o[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,C=w;M<C;M+=3){let A=a.getX(M),R=a.getX(M+1),F=a.getX(M+2);s=Ka(this,d,t,i,c,h,u,A,R,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let E=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Ka(this,o,t,i,c,h,u,E,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){let m=f[v],d=o[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,C=w;M<C;M+=3){let A=M,R=M+1,F=M+2;s=Ka(this,d,t,i,c,h,u,A,R,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let E=m,w=m+1,M=m+2;s=Ka(this,o,t,i,c,h,u,E,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wm(n,t,e,i,s,r,o,a){let l;if(t.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ei,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:n}}function Ka(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,Za);let h=Wm(n,t,e,i,qa,Ya,Za,Zu);if(h){let u=new P;ps.getBarycoord(Zu,qa,Ya,Za,u),s&&(h.uv=ps.getInterpolatedAttribute(s,a,l,c,u,new Rt)),r&&(h.uv1=ps.getInterpolatedAttribute(r,a,l,c,u,new Rt)),o&&(h.normal=ps.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};ps.getNormal(qa,Ya,Za,f.normal),h.face=f,h.barycoord=u}return h}var na=class n extends In{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pn(c,3)),this.setAttribute("normal",new Pn(h,3)),this.setAttribute("uv",new Pn(u,2));function v(_,m,d,E,w,M,C,A,R,F,b){let g=M/R,T=C/F,O=M/2,U=C/2,k=A/2,$=R+1,H=F+1,V=0,B=0,st=new P;for(let pt=0;pt<H;pt++){let Et=pt*T-U;for(let Nt=0;Nt<$;Nt++){let qt=Nt*g-O;st[_]=qt*E,st[m]=Et*w,st[d]=k,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[d]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Nt/R),u.push(1-pt/F),V+=1}}for(let pt=0;pt<F;pt++)for(let Et=0;Et<R;Et++){let Nt=f+Et+$*pt,qt=f+Et+$*(pt+1),q=f+(Et+1)+$*(pt+1),tt=f+(Et+1)+$*pt;l.push(Nt,qt,tt),l.push(qt,q,tt),B+=6}a.addGroup(p,B,b),p+=B,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function Xm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var qm={clone:dr,merge:on},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends fr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vo=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new P,$u=new Rt,Ju=new Rt,Te=class extends vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Ju),e.subVectors(Ju,$u)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},js=-90,Qs=1,ia=class extends Hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Te(js,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Te(js,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Te(js,Qs,t,e);a.layers=this.layers,this.add(a);let l=new Te(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new Te(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},xo=class extends Re{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sa=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new na(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Vi});r.uniforms.tEquirect.value=e;let o=new qe(s,r),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Xe),new ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bl=new P,$m=new P,Jm=new zt,_n=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bl.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jm.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new xs,ja=new P,_o=class{constructor(t=new _n,e=new _n,i=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],v=s[9],_=s[10],m=s[11],d=s[12],E=s[13],w=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,m-p,M-d).normalize(),i[1].setComponents(l+r,f+c,m+p,M+d).normalize(),i[2].setComponents(l+o,f+h,m+v,M+E).normalize(),i[3].setComponents(l-o,f-h,m-v,M-E).normalize(),i[4].setComponents(l-a,f-u,m-_,M-w).normalize(),e===pi)i[5].setComponents(l+a,f+u,m+_,M+w).normalize();else if(e===co)i[5].setComponents(a,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Km(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<u.length;p++){let v=u[f],_=u[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yo=class n extends In{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],v=[],_=[],m=[];for(let d=0;d<h;d++){let E=d*f-o;for(let w=0;w<c;w++){let M=w*u-r;v.push(M,-E,0),_.push(0,0,1),m.push(w/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let w=E+c*d,M=E+c*(d+1),C=E+1+c*(d+1),A=E+1+c*d;p.push(w,M,A),p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new Pn(v,3)),this.setAttribute("normal",new Pn(_,3)),this.setAttribute("uv",new Pn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ug=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,F0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_v=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Av=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:fg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:vg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:yg,common:Mg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:zg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:kg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:$g,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:Qg,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:v0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:w0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:z0,skinning_vertex:B0,skinnormal_vertex:k0,specularmap_fragment:V0,specularmap_pars_fragment:H0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Y0,uv_pars_vertex:Z0,uv_vertex:$0,worldpos_vertex:J0,background_vert:K0,background_frag:j0,backgroundCube_vert:Q0,backgroundCube_frag:tv,cube_vert:ev,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:rv,distanceRGBA_frag:av,equirect_vert:ov,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:fv,meshlambert_vert:dv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:vv,meshnormal_frag:xv,meshphong_vert:_v,meshphong_frag:yv,meshphysical_vert:Mv,meshphysical_frag:bv,meshtoon_vert:Sv,meshtoon_frag:wv,points_vert:Ev,points_frag:Tv,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Cv,sprite_frag:Pv},at={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Qn={basic:{uniforms:on([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:on([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Qt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:on([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:on([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:on([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Qt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:on([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:on([at.points,at.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:on([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:on([at.common,at.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:on([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:on([at.sprite,at.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:on([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:on([at.lights,at.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Qn.physical={uniforms:on([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Qa={r:0,b:0,g:0},hs=new Vn,Iv=new oe;function Lv(n,t,e,i,s,r,o){let a=new Qt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function v(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function _(E){let w=!1,M=v(E);M===null?d(a,l):M&&M.isColor&&(d(M,1),w=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,w){let M=v(w);M&&(M.isCubeTexture||M.mapping===Ro)?(h===void 0&&(h=new qe(new na(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:dr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(w.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(hs)),h.material.toneMapped=Kt.getTransfer(M.colorSpace)!==le,(u!==M||f!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new qe(new yo(2,2),new Gn({name:"BackgroundMaterial",uniforms:dr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,w){E.getRGB(Qa,kf(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),l=w,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(a,l)},render:_,addToRenderList:m}}function Dv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(g,T,O,U,k){let $=!1,H=u(U,O,T);r!==H&&(r=H,c(r.object)),$=p(g,U,O,k),$&&v(g,U,O,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(g,T,O,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,T,O){let U=O.wireframe===!0,k=i[g.id];k===void 0&&(k={},i[g.id]=k);let $=k[T.id];$===void 0&&($={},k[T.id]=$);let H=$[U];return H===void 0&&(H=f(l()),$[U]=H),H}function f(g){let T=[],O=[],U=[];for(let k=0;k<e;k++)T[k]=0,O[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:O,attributeDivisors:U,object:g,attributes:{},index:null}}function p(g,T,O,U){let k=r.attributes,$=T.attributes,H=0,V=O.getAttributes();for(let B in V)if(V[B].location>=0){let pt=k[B],Et=$[B];if(Et===void 0&&(B==="instanceMatrix"&&g.instanceMatrix&&(Et=g.instanceMatrix),B==="instanceColor"&&g.instanceColor&&(Et=g.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function v(g,T,O,U){let k={},$=T.attributes,H=0,V=O.getAttributes();for(let B in V)if(V[B].location>=0){let pt=$[B];pt===void 0&&(B==="instanceMatrix"&&g.instanceMatrix&&(pt=g.instanceMatrix),B==="instanceColor"&&g.instanceColor&&(pt=g.instanceColor));let Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),k[B]=Et,H++}r.attributes=k,r.attributesNum=H,r.index=U}function _(){let g=r.newAttributes;for(let T=0,O=g.length;T<O;T++)g[T]=0}function m(g){d(g,0)}function d(g,T){let O=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;O[g]=1,U[g]===0&&(n.enableVertexAttribArray(g),U[g]=1),k[g]!==T&&(n.vertexAttribDivisor(g,T),k[g]=T)}function E(){let g=r.newAttributes,T=r.enabledAttributes;for(let O=0,U=T.length;O<U;O++)T[O]!==g[O]&&(n.disableVertexAttribArray(O),T[O]=0)}function w(g,T,O,U,k,$,H){H===!0?n.vertexAttribIPointer(g,T,O,k,$):n.vertexAttribPointer(g,T,O,U,k,$)}function M(g,T,O,U){_();let k=U.attributes,$=O.getAttributes(),H=T.defaultAttributeValues;for(let V in $){let B=$[V];if(B.location>=0){let st=k[V];if(st===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(st=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(st=g.instanceColor)),st!==void 0){let pt=st.normalized,Et=st.itemSize,Nt=t.get(st);if(Nt===void 0)continue;let qt=Nt.buffer,q=Nt.type,tt=Nt.bytesPerElement,xt=q===n.INT||q===n.UNSIGNED_INT||st.gpuType===nh;if(st.isInterleavedBufferAttribute){let rt=st.data,Tt=rt.stride,It=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<B.locationSize;Ht++)d(B.location+Ht,rt.meshPerAttribute);g.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ht=0;Ht<B.locationSize;Ht++)m(B.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let Ht=0;Ht<B.locationSize;Ht++)w(B.location+Ht,Et/B.locationSize,q,pt,Tt*tt,(It+Et/B.locationSize*Ht)*tt,xt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)d(B.location+rt,st.meshPerAttribute);g.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let rt=0;rt<B.locationSize;rt++)w(B.location+rt,Et/B.locationSize,q,pt,Et*tt,Et/B.locationSize*rt*tt,xt)}}else if(H!==void 0){let pt=H[V];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(B.location,pt);break;case 3:n.vertexAttrib3fv(B.location,pt);break;case 4:n.vertexAttrib4fv(B.location,pt);break;default:n.vertexAttrib1fv(B.location,pt)}}}}E()}function C(){F();for(let g in i){let T=i[g];for(let O in T){let U=T[O];for(let k in U)h(U[k].object),delete U[k];delete T[O]}delete i[g]}}function A(g){if(i[g.id]===void 0)return;let T=i[g.id];for(let O in T){let U=T[O];for(let k in U)h(U[k].object),delete U[k];delete T[O]}delete i[g.id]}function R(g){for(let T in i){let O=i[T];if(O[g.id]===void 0)continue;let U=O[g.id];for(let k in U)h(U[k].object),delete U[k];delete O[g.id]}}function F(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Uv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*f[_];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let F=R===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==vi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==di&&!F)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:C,maxSamples:A}}function Fv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new _n,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,w=E*4,M=d.clippingState||null;l.value=M,M=h(v,f,w,p);for(let C=0;C!==w;++C)M[C]=e[C];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,v){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,v!==!0||m===null){let d=p+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,M=p;w!==_;++w,M+=4)o.copy(u[w]).applyMatrix4(E,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ov(n){let t=new WeakMap;function e(o,a){return a===tc?o.mapping=or:a===ec&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tc||a===ec)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sa(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var pr=class extends vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,Ku=[.125,.215,.35,.446,.526,.582],ms=20,kl=new pr,ju=new Qt,Vl=null,Hl=0,Gl=0,Wl=!1,fs=(1+Math.sqrt(5))/2,tr=1/fs,Qu=[new P(-fs,tr,0),new P(fs,tr,0),new P(-tr,0,fs),new P(tr,0,fs),new P(0,fs,-tr),new P(0,fs,tr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Vl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vl,Hl,Gl),this._renderer.xr.enabled=Wl,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:qi,format:yn,colorSpace:Yi,depthBuffer:!1},s=tf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(r)),this._blurMaterial=Bv(r,t,e)}return s}_compileMaterial(t){let e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,i,s){let a=new Te(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ju),h.toneMapping=Hi,h.autoClear=!1;let p=new po({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),v=new qe(new na,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(ju),_=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):E===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let w=this._cubeSize;to(s,E*w,d>2?w:0,w,w),h.setRenderTarget(s),_&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===or||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;to(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,kl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qu[(s-r-1)%Qu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ms-1),_=r/v,m=isFinite(r)?1+Math.floor(h*_):ms;m>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);let d=[],E=0;for(let R=0;R<ms;++R){let F=R/_,b=Math.exp(-F*F/2);d.push(b),R===0?E+=b:R<m&&(E+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=v,f.mipInt.value=w-i;let M=this._sizeLods[s],C=3*M*(s>w-er?s-w+er:0),A=4*(this._cubeSize-M);to(e,C,A,3*M,2*M),l.setRenderTarget(e),l.render(u,kl)}};function zv(n){let t=[],e=[],i=[],s=n,r=n-er+1+Ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-er?l=Ku[o-n+er-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,_=3,m=2,d=1,E=new Float32Array(_*v*p),w=new Float32Array(m*v*p),M=new Float32Array(d*v*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,F=A>2?0:-1,b=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];E.set(b,_*v*A),w.set(f,m*v*A);let g=[A,A,A,A,A,A];M.set(g,d*v*A)}let C=new In;C.setAttribute("position",new Ae(E,_)),C.setAttribute("uv",new Ae(w,m)),C.setAttribute("faceIndex",new Ae(M,d)),t.push(C),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tf(n,t,e){let i=new Mn(n,t,e);return i.texture.mapping=Ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function to(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bv(n,t,e){let i=new Float32Array(ms),s=new P(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ef(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function nf(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===tc||l===ec,h=l===or||l===lr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Mo(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Mo(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let _=f.morphAttributes[v];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let v in f)t.update(f[v],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let v in p){let _=p[v];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,v=u.attributes.position,_=0;if(p!==null){let E=p.array;_=p.version;for(let w=0,M=E.length;w<M;w+=3){let C=E[w+0],A=E[w+1],R=E[w+2];f.push(C,A,A,R,R,C)}}else if(v!==void 0){let E=v.array;_=v.version;for(let w=0,M=E.length/3-1;w<M;w+=3){let C=w+0,A=w+1,R=w+2;f.push(C,A,A,R,R,C)}}else return;let m=new(zf(f)?go:mo)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,v){v!==0&&(n.drawElementsInstanced(i,p,r,f*o,v),e.update(p,i,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];e.update(m,i,1)}function u(f,p,v,_){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,v);let d=0;for(let E=0;E<v;E++)d+=p[E]*_[E];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,t,e){let i=new WeakMap,s=new ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;p===!0&&(w=1),v===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*C*4*u),R=new fo(A,M,C,u);R.type=di,R.needsUpdate=!0;let F=w*4;for(let g=0;g<u;g++){let T=m[g],O=d[g],U=E[g],k=M*C*4*g;for(let $=0;$<T.count;$++){let H=$*F;p===!0&&(s.fromBufferAttribute(T,$),A[k+H+0]=s.x,A[k+H+1]=s.y,A[k+H+2]=s.z,A[k+H+3]=0),v===!0&&(s.fromBufferAttribute(O,$),A[k+H+4]=s.x,A[k+H+5]=s.y,A[k+H+6]=s.z,A[k+H+7]=0),_===!0&&(s.fromBufferAttribute(U,$),A[k+H+8]=s.x,A[k+H+9]=s.y,A[k+H+10]=s.z,A[k+H+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Rt(M,C)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var mr=class extends Re{constructor(t,e,i,s,r,o,a,l,c,h=Gi){if(h!==Gi&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Gi&&(i=xi),i===void 0&&h===hr&&(i=cr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hf=new Re,sf=new mr(1,1),Gf=new fo,Wf=new Dc,Xf=new xo,rf=[],af=[],of=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Io(n,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;cf.set(i),n.uniformMatrix2fv(this.addr,!1,cf),ke(e,i)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;lf.set(i),n.uniformMatrix3fv(this.addr,!1,lf),ke(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;of.set(i),n.uniformMatrix4fv(this.addr,!1,of),ke(e,i)}}function tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sf.compareFunction=Po,r=sf):r=Hf,e.setTexture2D(t||r,s)}function cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wf,s)}function hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xf,s)}function ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gf,s)}function fx(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return $v;case 35666:return Jv;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(n,t){n.uniform1fv(this.addr,t)}function px(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function mx(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function gx(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function vx(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xx(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _x(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yx(n,t){n.uniform1iv(this.addr,t)}function Mx(n,t){n.uniform2iv(this.addr,t)}function bx(n,t){n.uniform3iv(this.addr,t)}function Sx(n,t){n.uniform4iv(this.addr,t)}function wx(n,t){n.uniform1uiv(this.addr,t)}function Ex(n,t){n.uniform2uiv(this.addr,t)}function Tx(n,t){n.uniform3uiv(this.addr,t)}function Ax(n,t){n.uniform4uiv(this.addr,t)}function Rx(n,t,e){let i=this.cache,s=t.length,r=Io(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hf,r[o])}function Cx(n,t,e){let i=this.cache,s=t.length,r=Io(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wf,r[o])}function Px(n,t,e){let i=this.cache,s=t.length,r=Io(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xf,r[o])}function Ix(n,t,e){let i=this.cache,s=t.length,r=Io(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gf,r[o])}function Lx(n){switch(n){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}var Uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},Nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function hf(n,t){n.seq.push(t),n.map[t.id]=t}function Dx(n,t,e){let i=n.name,s=i.length;for(Xl.lastIndex=0;;){let r=Xl.exec(i),o=Xl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hf(e,c===void 0?new Uc(a,n,t):new Nc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Fc(a),hf(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function uf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ux=37297,Nx=0;function Fx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ff=new zt;function Ox(n){Kt._getMatrix(ff,Kt.workingColorSpace,n);let t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Co:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function df(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fx(n.getShaderSource(t),o)}else return s}function zx(n,t){let e=Ox(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bx(n,t){let e;switch(t){case Zp:e="Linear";break;case $p:e="Reinhard";break;case Jp:e="Cineon";break;case Kp:e="ACESFilmic";break;case Qp:e="AgX";break;case tm:e="Neutral";break;case jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eo=new P;function kx(){Kt.getLuminanceCoefficients(eo);let n=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Hx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $r(n){return n!==""}function pf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(Wx,qx)}var Xx=new Map;function qx(n,t){let e=kt[t];if(e===void 0){let i=Xx.get(t);if(i!==void 0)e=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(n){return n.replace(Yx,Zx)}function Zx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $x(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case lr:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(t="ENVMAP_MODE_REFRACTION"),t}function jx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case qp:t="ENVMAP_BLENDING_MIX";break;case Yp:t="ENVMAP_BLENDING_ADD";break}return t}function Qx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function t_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$x(e),c=Jx(e),h=Kx(e),u=jx(e),f=Qx(e),p=Vx(e),v=Hx(r),_=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($r).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($r).join(`
`),d.length>0&&(d+=`
`)):(m=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),d=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?kt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,zx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=Oc(o),o=pf(o,e),o=mf(o,e),a=Oc(a),a=pf(a,e),a=mf(a,e),o=gf(o),a=gf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Wi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=E+m+o,M=E+d+a,C=uf(s,s.VERTEX_SHADER,w),A=uf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(T){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(A).trim(),$=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,A);else{let V=df(s,C,"vertex"),B=df(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+V+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||k==="")&&(H=!1);H&&(T.diagnostics={runnable:$,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:d}})}s.deleteShader(C),s.deleteShader(A),F=new sr(s,_),b=Gx(s,_)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(_,Ux)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var e_=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bc(t),e.set(t,i)),i}},Bc=class{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}};function n_(n,t,e,i,s,r,o){let a=new ea,l=new zc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,g,T,O,U){let k=O.fog,$=U.geometry,H=b.isMeshStandardMaterial?O.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),B=V&&V.mapping===Ro?V.image.height:null,st=v[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Et=pt!==void 0?pt.length:0,Nt=0;$.morphAttributes.position!==void 0&&(Nt=1),$.morphAttributes.normal!==void 0&&(Nt=2),$.morphAttributes.color!==void 0&&(Nt=3);let qt,q,tt,xt;if(st){let re=Qn[st];qt=re.vertexShader,q=re.fragmentShader}else qt=b.vertexShader,q=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),xt=l.getFragmentShaderID(b);let rt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,Ht=U.isBatchedMesh===!0,fe=!!b.map,Wt=!!b.matcap,_e=!!V,N=!!b.aoMap,En=!!b.lightMap,Yt=!!b.bumpMap,Zt=!!b.normalMap,Ct=!!b.displacementMap,me=!!b.emissiveMap,At=!!b.metalnessMap,S=!!b.roughnessMap,x=b.anisotropy>0,z=b.clearcoat>0,J=b.dispersion>0,j=b.iridescence>0,Y=b.sheen>0,St=b.transmission>0,lt=x&&!!b.anisotropyMap,mt=z&&!!b.clearcoatMap,Jt=z&&!!b.clearcoatNormalMap,nt=z&&!!b.clearcoatRoughnessMap,gt=j&&!!b.iridescenceMap,Pt=j&&!!b.iridescenceThicknessMap,Lt=Y&&!!b.sheenColorMap,vt=Y&&!!b.sheenRoughnessMap,$t=!!b.specularMap,Bt=!!b.specularColorMap,de=!!b.specularIntensityMap,I=St&&!!b.transmissionMap,ot=St&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,ut=b.alphaTest>0,ct=!!b.alphaHash,Ft=!!b.extensions,Se=Hi;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Se=n.toneMapping);let Je={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:qt,fragmentShader:q,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ht,batchingColor:Ht&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Yi,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:Wt,envMap:_e,envMapMode:_e&&V.mapping,envMapCubeUVHeight:B,aoMap:N,lightMap:En,bumpMap:Yt,normalMap:Zt,displacementMap:f&&Ct,emissiveMap:me,normalMapObjectSpace:Zt&&b.normalMapType===rm,normalMapTangentSpace:Zt&&b.normalMapType===sm,metalnessMap:At,roughnessMap:S,anisotropy:x,anisotropyMap:lt,clearcoat:z,clearcoatMap:mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:j,iridescenceMap:gt,iridescenceThicknessMap:Pt,sheen:Y,sheenColorMap:Lt,sheenRoughnessMap:vt,specularMap:$t,specularColorMap:Bt,specularIntensityMap:de,transmission:St,transmissionMap:I,thicknessMap:ot,gradientMap:X,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ut,alphaHash:ct,combine:b.combine,mapUv:fe&&_(b.map.channel),aoMapUv:N&&_(b.aoMap.channel),lightMapUv:En&&_(b.lightMap.channel),bumpMapUv:Yt&&_(b.bumpMap.channel),normalMapUv:Zt&&_(b.normalMap.channel),displacementMapUv:Ct&&_(b.displacementMap.channel),emissiveMapUv:me&&_(b.emissiveMap.channel),metalnessMapUv:At&&_(b.metalnessMap.channel),roughnessMapUv:S&&_(b.roughnessMap.channel),anisotropyMapUv:lt&&_(b.anisotropyMap.channel),clearcoatMapUv:mt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(b.sheenRoughnessMap.channel),specularMapUv:$t&&_(b.specularMap.channel),specularColorMapUv:Bt&&_(b.specularColorMap.channel),specularIntensityMapUv:de&&_(b.specularIntensityMap.channel),transmissionMapUv:I&&_(b.transmissionMap.channel),thicknessMapUv:ot&&_(b.thicknessMap.channel),alphaMapUv:K&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Zt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&(fe||K),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Nt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&Kt.getTransfer(b.map.colorSpace)===le,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(b.emissiveMap.colorSpace)===le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rn,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function d(b){let g=[];if(b.shaderID?g.push(b.shaderID):(g.push(b.customVertexShaderID),g.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)g.push(T),g.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(E(g,b),w(g,b),g.push(n.outputColorSpace)),g.push(b.customProgramCacheKey),g.join()}function E(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)}function w(b,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let g=v[b.type],T;if(g){let O=Qn[g];T=qm.clone(O.uniforms)}else T=b.uniforms;return T}function C(b,g){let T;for(let O=0,U=h.length;O<U;O++){let k=h[O];if(k.cacheKey===g){T=k,++T.usedTimes;break}}return T===void 0&&(T=new t_(n,g,b,r),h.push(T)),T}function A(b){if(--b.usedTimes===0){let g=h.indexOf(b);h[g]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:F}}function i_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _f(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,v,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,v,_,m){let d=o(u,f,p,v,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,v,_,m){let d=o(u,f,p,v,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||s_),i.length>1&&i.sort(f||xf),s.length>1&&s.sort(f||xf)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function r_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new _f,n.set(i,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function a_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Qt};break;case"SpotLight":e={position:new P,direction:new P,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function o_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var l_=0;function c_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h_(n){let t=new a_,e=o_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new oe,o=new oe;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,v=0,_=0,m=0,d=0,E=0,w=0,M=0,C=0,A=0,R=0;c.sort(c_);for(let b=0,g=c.length;b<g;b++){let T=c[b],O=T.color,U=T.intensity,k=T.distance,$=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=O.r*U,u+=O.g*U,f+=O.b*U;else if(T.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(T.sh.coefficients[H],U);R++}else if(T.isDirectionalLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,B=e.get(T);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=T.shadow.matrix,E++}i.directional[p]=H,p++}else if(T.isSpotLight){let H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(O).multiplyScalar(U),H.distance=k,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,i.spot[_]=H;let V=T.shadow;if(T.map&&(i.spotLightMap[C]=T.map,C++,V.updateMatrices(T),T.castShadow&&A++),i.spotLightMatrix[_]=V.matrix,T.castShadow){let B=e.get(T);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=$,M++}_++}else if(T.isRectAreaLight){let H=t.get(T);H.color.copy(O).multiplyScalar(U),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=H,m++}else if(T.isPointLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let V=T.shadow,B=e.get(T);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=$,i.pointShadowMatrix[v]=T.shadow.matrix,w++}i.point[v]=H,v++}else if(T.isHemisphereLight){let H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(U),H.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[d]=H,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let F=i.hash;(F.directionalLength!==p||F.pointLength!==v||F.spotLength!==_||F.rectAreaLength!==m||F.hemiLength!==d||F.numDirectionalShadows!==E||F.numPointShadows!==w||F.numSpotShadows!==M||F.numSpotMaps!==C||F.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,F.directionalLength=p,F.pointLength=v,F.spotLength=_,F.rectAreaLength=m,F.hemiLength=d,F.numDirectionalShadows=E,F.numPointShadows=w,F.numSpotShadows=M,F.numSpotMaps=C,F.numLightProbes=R,i.version=l_++)}function l(c,h){let u=0,f=0,p=0,v=0,_=0,m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let w=c[d];if(w.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(w.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let M=i.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function yf(n){let t=new h_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function u_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yf(n),t.set(s,[a])):r>=o.length?(a=new yf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var kc=class extends fr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends fr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function p_(n,t,e){let i=new _o,s=new Rt,r=new Rt,o=new ee,a=new kc({depthPacking:im}),l=new Vc,c={},h=e.maxTextureSize,u={[ei]:tn,[tn]:ei,[Rn]:Rn},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:f_,fragmentShader:d_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new In;v.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qe(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let d=this.type;this.render=function(A,R,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),g=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Vi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=d!==fi&&this.type===fi,k=d===fi&&this.type!==fi;for(let $=0,H=A.length;$<H;$++){let V=A[$],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||U===!0||k===!0){let Et=this.type!==fi?{minFilter:Ye,magFilter:Ye}:{};B.map!==null&&B.map.dispose(),B.map=new Mn(s.x,s.y,Et),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let pt=B.getViewportCount();for(let Et=0;Et<pt;Et++){let Nt=B.getViewport(Et);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),O.viewport(o),B.updateMatrices(V,Et),i=B.getFrustum(),M(R,F,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===fi&&E(B,F),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,g,T)};function E(A,R){let F=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,F,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,F,p,_,null)}function w(A,R,F,b){let g=null,T=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)g=T;else if(g=F.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=g.uuid,U=R.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let $=k[U];$===void 0&&($=g.clone(),k[U]=$,R.addEventListener("dispose",C)),g=$}if(g.visible=R.visible,g.wireframe=R.wireframe,b===fi?g.side=R.shadowSide!==null?R.shadowSide:R.side:g.side=R.shadowSide!==null?R.shadowSide:u[R.side],g.alphaMap=R.alphaMap,g.alphaTest=R.alphaTest,g.map=R.map,g.clipShadows=R.clipShadows,g.clippingPlanes=R.clippingPlanes,g.clipIntersection=R.clipIntersection,g.displacementMap=R.displacementMap,g.displacementScale=R.displacementScale,g.displacementBias=R.displacementBias,g.wireframeLinewidth=R.wireframeLinewidth,g.linewidth=R.linewidth,F.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let O=n.properties.get(g);O.light=F}return g}function M(A,R,F,b,g){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&g===fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let U=t.update(A),k=A.material;if(Array.isArray(k)){let $=U.groups;for(let H=0,V=$.length;H<V;H++){let B=$[H],st=k[B.materialIndex];if(st&&st.visible){let pt=w(A,st,b,g);A.onBeforeShadow(n,A,R,F,U,pt,B),n.renderBufferDirect(F,null,U,pt,A,B),A.onAfterShadow(n,A,R,F,U,pt,B)}}}else if(k.visible){let $=w(A,k,b,g);A.onBeforeShadow(n,A,R,F,U,$,null),n.renderBufferDirect(F,null,U,$,A,null),A.onAfterShadow(n,A,R,F,U,$,null)}}let O=A.children;for(let U=0,k=O.length;U<k;U++)M(O[U],R,F,b,g)}function C(A){A.target.removeEventListener("dispose",C);for(let F in c){let b=c[F],g=A.target.uuid;g in b&&(b[g].dispose(),delete b[g])}}}var m_={[Yl]:Zl,[$l]:jl,[Jl]:Ql,[ar]:Kl,[Zl]:Yl,[jl]:$l,[Ql]:Jl,[Kl]:ar};function g_(n,t){function e(){let I=!1,ot=new ee,X=null,K=new ee(0,0,0,0);return{setMask:function(ut){X!==ut&&!I&&(n.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){I=ut},setClear:function(ut,ct,Ft,Se,Je){Je===!0&&(ut*=Se,ct*=Se,Ft*=Se),ot.set(ut,ct,Ft,Se),K.equals(ot)===!1&&(n.clearColor(ut,ct,Ft,Se),K.copy(ot))},reset:function(){I=!1,X=null,K.set(-1,0,0,0)}}}function i(){let I=!1,ot=!1,X=null,K=null,ut=null;return{setReversed:function(ct){if(ot!==ct){let Ft=t.get("EXT_clip_control");ot?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let Se=ut;ut=null,this.setClear(Se)}ot=ct},getReversed:function(){return ot},setTest:function(ct){ct?rt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(ct){X!==ct&&!I&&(n.depthMask(ct),X=ct)},setFunc:function(ct){if(ot&&(ct=m_[ct]),K!==ct){switch(ct){case Yl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case $l:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ct}},setLocked:function(ct){I=ct},setClear:function(ct){ut!==ct&&(ot&&(ct=1-ct),n.clearDepth(ct),ut=ct)},reset:function(){I=!1,X=null,K=null,ut=null,ot=!1}}}function s(){let I=!1,ot=null,X=null,K=null,ut=null,ct=null,Ft=null,Se=null,Je=null;return{setTest:function(re){I||(re?rt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(re){ot!==re&&!I&&(n.stencilMask(re),ot=re)},setFunc:function(re,Nn,ri){(X!==re||K!==Nn||ut!==ri)&&(n.stencilFunc(re,Nn,ri),X=re,K=Nn,ut=ri)},setOp:function(re,Nn,ri){(ct!==re||Ft!==Nn||Se!==ri)&&(n.stencilOp(re,Nn,ri),ct=re,Ft=Nn,Se=ri)},setLocked:function(re){I=re},setClear:function(re){Je!==re&&(n.clearStencil(re),Je=re)},reset:function(){I=!1,ot=null,X=null,K=null,ut=null,ct=null,Ft=null,Se=null,Je=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],v=null,_=!1,m=null,d=null,E=null,w=null,M=null,C=null,A=null,R=new Qt(0,0,0),F=0,b=!1,g=null,T=null,O=null,U=null,k=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=V>=2);let st=null,pt={},Et=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),qt=new ee().fromArray(Et),q=new ee().fromArray(Nt);function tt(I,ot,X,K){let ut=new Uint8Array(4),ct=n.createTexture();n.bindTexture(I,ct),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<X;Ft++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(ot+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ct}let xt={};xt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(ar),Yt(!1),Zt(bu),rt(n.CULL_FACE),N(Vi);function rt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Tt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function It(I,ot){return u[I]!==ot?(n.bindFramebuffer(I,ot),u[I]=ot,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ht(I,ot){let X=p,K=!1;if(I){X=f.get(ot),X===void 0&&(X=[],f.set(ot,X));let ut=I.textures;if(X.length!==ut.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ft=ut.length;ct<Ft;ct++)X[ct]=n.COLOR_ATTACHMENT0+ct;X.length=ut.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function fe(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let Wt={[ds]:n.FUNC_ADD,[Pp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};Wt[Lp]=n.MIN,Wt[Dp]=n.MAX;let _e={[Up]:n.ZERO,[ws]:n.ONE,[Np]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Op]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[rr]:n.ONE_MINUS_SRC_ALPHA,[kp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Gp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(I,ot,X,K,ut,ct,Ft,Se,Je,re){if(I===Vi){_===!0&&(Tt(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),I!==aa){if(I!==m||re!==b){if((d!==ds||M!==ds)&&(n.blendEquation(n.FUNC_ADD),d=ds,M=ds),re)switch(I){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Su:n.blendFunc(n.ONE,n.ONE);break;case wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Su:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,w=null,C=null,A=null,R.set(0,0,0),F=0,m=I,b=re}return}ut=ut||ot,ct=ct||X,Ft=Ft||K,(ot!==d||ut!==M)&&(n.blendEquationSeparate(Wt[ot],Wt[ut]),d=ot,M=ut),(X!==E||K!==w||ct!==C||Ft!==A)&&(n.blendFuncSeparate(_e[X],_e[K],_e[ct],_e[Ft]),E=X,w=K,C=ct,A=Ft),(Se.equals(R)===!1||Je!==F)&&(n.blendColor(Se.r,Se.g,Se.b,Je),R.copy(Se),F=Je),m=I,b=!1}function En(I,ot){I.side===Rn?Tt(n.CULL_FACE):rt(n.CULL_FACE);let X=I.side===tn;ot&&(X=!X),Yt(X),I.blending===nr&&I.transparent===!1?N(Vi):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let K=I.stencilWrite;a.setTest(K),K&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),me(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(I){g!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),g=I)}function Zt(I){I!==Ap?(rt(n.CULL_FACE),I!==T&&(I===bu?n.cullFace(n.BACK):I===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),T=I}function Ct(I){I!==O&&(H&&n.lineWidth(I),O=I)}function me(I,ot,X){I?(rt(n.POLYGON_OFFSET_FILL),(U!==ot||k!==X)&&(n.polygonOffset(ot,X),U=ot,k=X)):Tt(n.POLYGON_OFFSET_FILL)}function At(I){I?rt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function S(I){I===void 0&&(I=n.TEXTURE0+$-1),st!==I&&(n.activeTexture(I),st=I)}function x(I,ot,X){X===void 0&&(st===null?X=n.TEXTURE0+$-1:X=st);let K=pt[X];K===void 0&&(K={type:void 0,texture:void 0},pt[X]=K),(K.type!==I||K.texture!==ot)&&(st!==X&&(n.activeTexture(X),st=X),n.bindTexture(I,ot||xt[I]),K.type=I,K.texture=ot)}function z(){let I=pt[st];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(I){qt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),qt.copy(I))}function vt(I){q.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function $t(I,ot){let X=c.get(ot);X===void 0&&(X=new WeakMap,c.set(ot,X));let K=X.get(I);K===void 0&&(K=n.getUniformBlockIndex(ot,I.name),X.set(I,K))}function Bt(I,ot){let K=c.get(ot).get(I);l.get(ot)!==K&&(n.uniformBlockBinding(ot,K,I.__bindingPointIndex),l.set(ot,K))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},st=null,pt={},u={},f=new WeakMap,p=[],v=null,_=!1,m=null,d=null,E=null,w=null,M=null,C=null,A=null,R=new Qt(0,0,0),F=0,b=!1,g=null,T=null,O=null,U=null,k=null,qt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Tt,bindFramebuffer:It,drawBuffers:Ht,useProgram:fe,setBlending:N,setMaterial:En,setFlipSided:Yt,setCullFace:Zt,setLineWidth:Ct,setPolygonOffset:me,setScissorTest:At,activeTexture:S,bindTexture:x,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:gt,texImage3D:Pt,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:Jt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:Lt,viewport:vt,reset:de}}function Mf(n,t,e,i){let s=v_(i);switch(e){case Pf:return n*t;case Lf:return n*t;case Df:return n*t*2;case Uf:return n*t/s.components*s.byteLength;case rh:return n*t/s.components*s.byteLength;case Nf:return n*t*2/s.components*s.byteLength;case ah:return n*t*2/s.components*s.byteLength;case If:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case oh:return n*t*4/s.components*s.byteLength;case io:case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(n,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(n,8)*Math.max(t,8)/2;case oc:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oo:case wc:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ff:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v_(n){switch(n){case vi:case Af:return{byteLength:1,components:1};case Qr:case Rf:case qi:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case xi:case nh:case di:return{byteLength:4,components:1};case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function x_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(S,x){return p?new OffscreenCanvas(S,x):ho("canvas")}function _(S,x,z){let J=1,j=At(S);if((j.width>z||j.height>z)&&(J=z/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Y=Math.floor(J*j.width),St=Math.floor(J*j.height);u===void 0&&(u=v(Y,St));let lt=x?v(Y,St):u;return lt.width=Y,lt.height=St,lt.getContext("2d").drawImage(S,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+St+")."),lt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function m(S){return S.generateMipmaps}function d(S){n.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(S,x,z,J,j=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Y=x;if(x===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),x===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),x===n.RGBA){let St=j?Co:Kt.getTransfer(J);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=St===le?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(S,x){let z;return S?x===null||x===xi||x===cr?z=n.DEPTH24_STENCIL8:x===di?z=n.DEPTH32F_STENCIL8:x===Qr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xi||x===cr?z=n.DEPTH_COMPONENT24:x===di?z=n.DEPTH_COMPONENT32F:x===Qr&&(z=n.DEPTH_COMPONENT16),z}function C(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ye&&S.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function A(S){let x=S.target;x.removeEventListener("dispose",A),F(x),x.isVideoTexture&&h.delete(x)}function R(S){let x=S.target;x.removeEventListener("dispose",R),g(x)}function F(S){let x=i.get(S);if(x.__webglInit===void 0)return;let z=S.source,J=f.get(z);if(J){let j=J[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(S),Object.keys(J).length===0&&f.delete(z)}i.remove(S)}function b(S){let x=i.get(S);n.deleteTexture(x.__webglTexture);let z=S.source,J=f.get(z);delete J[x.__cacheKey],o.memory.textures--}function g(S){let x=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let j=0;j<x.__webglFramebuffer[J].length;j++)n.deleteFramebuffer(x.__webglFramebuffer[J][j]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let z=S.textures;for(let J=0,j=z.length;J<j;J++){let Y=i.get(z[J]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(z[J])}i.remove(S)}let T=0;function O(){T=0}function U(){let S=T;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),T+=1,S}function k(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function $(S,x){let z=i.get(S);if(S.isVideoTexture&&Ct(S),S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){let J=S.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,S,x);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function H(S,x){let z=i.get(S);if(S.version>0&&z.__version!==S.version){q(z,S,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function V(S,x){let z=i.get(S);if(S.version>0&&z.__version!==S.version){q(z,S,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function B(S,x){let z=i.get(S);if(S.version>0&&z.__version!==S.version){tt(z,S,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}let st={[vs]:n.REPEAT,[gs]:n.CLAMP_TO_EDGE,[nc]:n.MIRRORED_REPEAT},pt={[Ye]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[Cn]:n.LINEAR_MIPMAP_LINEAR},Et={[am]:n.NEVER,[fm]:n.ALWAYS,[om]:n.LESS,[Po]:n.LEQUAL,[lm]:n.EQUAL,[um]:n.GEQUAL,[cm]:n.GREATER,[hm]:n.NOTEQUAL};function Nt(S,x){if(x.type===di&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Xe||x.magFilter===xl||x.magFilter===Na||x.magFilter===Cn||x.minFilter===Xe||x.minFilter===xl||x.minFilter===Na||x.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,st[x.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,st[x.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,st[x.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,pt[x.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,pt[x.minFilter]),x.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ye||x.minFilter!==Na&&x.minFilter!==Cn||x.type===di&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function qt(S,x){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",A));let J=x.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Y=k(x);if(Y!==S.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[Y].usedTimes++;let St=j[S.__cacheKey];St!==void 0&&(j[S.__cacheKey].usedTimes--,St.usedTimes===0&&b(x)),S.__cacheKey=Y,S.__webglTexture=j[Y].texture}return z}function q(S,x,z){let J=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=n.TEXTURE_3D);let j=qt(S,x),Y=x.source;e.bindTexture(J,S.__webglTexture,n.TEXTURE0+z);let St=i.get(Y);if(Y.version!==St.__version||j===!0){e.activeTexture(n.TEXTURE0+z);let lt=Kt.getPrimaries(Kt.workingColorSpace),mt=x.colorSpace===ki?null:Kt.getPrimaries(x.colorSpace),Jt=x.colorSpace===ki||lt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let nt=_(x.image,!1,s.maxTextureSize);nt=me(x,nt);let gt=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),Lt=w(x.internalFormat,gt,Pt,x.colorSpace,x.isVideoTexture);Nt(J,x);let vt,$t=x.mipmaps,Bt=x.isVideoTexture!==!0,de=St.__version===void 0||j===!0,I=Y.dataReady,ot=C(x,nt);if(x.isDepthTexture)Lt=M(x.format===hr,x.type),de&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,Lt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,nt.width,nt.height,0,gt,Pt,null));else if(x.isDataTexture)if($t.length>0){Bt&&de&&e.texStorage2D(n.TEXTURE_2D,ot,Lt,$t[0].width,$t[0].height);for(let X=0,K=$t.length;X<K;X++)vt=$t[X],Bt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,Pt,vt.data):e.texImage2D(n.TEXTURE_2D,X,Lt,vt.width,vt.height,0,gt,Pt,vt.data);x.generateMipmaps=!1}else Bt?(de&&e.texStorage2D(n.TEXTURE_2D,ot,Lt,nt.width,nt.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,Pt,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,nt.width,nt.height,0,gt,Pt,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Lt,$t[0].width,$t[0].height,nt.depth);for(let X=0,K=$t.length;X<K;X++)if(vt=$t[X],x.format!==yn)if(gt!==null)if(Bt){if(I)if(x.layerUpdates.size>0){let ut=Mf(vt.width,vt.height,x.format,x.type);for(let ct of x.layerUpdates){let Ft=vt.data.subarray(ct*ut/vt.data.BYTES_PER_ELEMENT,(ct+1)*ut/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,ct,vt.width,vt.height,1,gt,Ft)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,nt.depth,gt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Lt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,nt.depth,gt,Pt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Lt,vt.width,vt.height,nt.depth,0,gt,Pt,vt.data)}else{Bt&&de&&e.texStorage2D(n.TEXTURE_2D,ot,Lt,$t[0].width,$t[0].height);for(let X=0,K=$t.length;X<K;X++)vt=$t[X],x.format!==yn?gt!==null?Bt?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Lt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,Pt,vt.data):e.texImage2D(n.TEXTURE_2D,X,Lt,vt.width,vt.height,0,gt,Pt,vt.data)}else if(x.isDataArrayTexture)if(Bt){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,Lt,nt.width,nt.height,nt.depth),I)if(x.layerUpdates.size>0){let X=Mf(nt.width,nt.height,x.format,x.type);for(let K of x.layerUpdates){let ut=nt.data.subarray(K*X/nt.data.BYTES_PER_ELEMENT,(K+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,gt,Pt,ut)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Pt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,nt.width,nt.height,nt.depth,0,gt,Pt,nt.data);else if(x.isData3DTexture)Bt?(de&&e.texStorage3D(n.TEXTURE_3D,ot,Lt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Pt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,nt.width,nt.height,nt.depth,0,gt,Pt,nt.data);else if(x.isFramebufferTexture){if(de)if(Bt)e.texStorage2D(n.TEXTURE_2D,ot,Lt,nt.width,nt.height);else{let X=nt.width,K=nt.height;for(let ut=0;ut<ot;ut++)e.texImage2D(n.TEXTURE_2D,ut,Lt,X,K,0,gt,Pt,null),X>>=1,K>>=1}}else if($t.length>0){if(Bt&&de){let X=At($t[0]);e.texStorage2D(n.TEXTURE_2D,ot,Lt,X.width,X.height)}for(let X=0,K=$t.length;X<K;X++)vt=$t[X],Bt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,gt,Pt,vt):e.texImage2D(n.TEXTURE_2D,X,Lt,gt,Pt,vt);x.generateMipmaps=!1}else if(Bt){if(de){let X=At(nt);e.texStorage2D(n.TEXTURE_2D,ot,Lt,X.width,X.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Pt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,gt,Pt,nt);m(x)&&d(J),St.__version=Y.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function tt(S,x,z){if(x.image.length!==6)return;let J=qt(S,x),j=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+z);let Y=i.get(j);if(j.version!==Y.__version||J===!0){e.activeTexture(n.TEXTURE0+z);let St=Kt.getPrimaries(Kt.workingColorSpace),lt=x.colorSpace===ki?null:Kt.getPrimaries(x.colorSpace),mt=x.colorSpace===ki||St===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Jt=x.isCompressedTexture||x.image[0].isCompressedTexture,nt=x.image[0]&&x.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Jt&&!nt?gt[K]=_(x.image[K],!0,s.maxCubemapSize):gt[K]=nt?x.image[K].image:x.image[K],gt[K]=me(x,gt[K]);let Pt=gt[0],Lt=r.convert(x.format,x.colorSpace),vt=r.convert(x.type),$t=w(x.internalFormat,Lt,vt,x.colorSpace),Bt=x.isVideoTexture!==!0,de=Y.__version===void 0||J===!0,I=j.dataReady,ot=C(x,Pt);Nt(n.TEXTURE_CUBE_MAP,x);let X;if(Jt){Bt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,$t,Pt.width,Pt.height);for(let K=0;K<6;K++){X=gt[K].mipmaps;for(let ut=0;ut<X.length;ut++){let ct=X[ut];x.format!==yn?Lt!==null?Bt?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,0,0,ct.width,ct.height,Lt,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,$t,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,0,0,ct.width,ct.height,Lt,vt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,$t,ct.width,ct.height,0,Lt,vt,ct.data)}}}else{if(X=x.mipmaps,Bt&&de){X.length>0&&ot++;let K=At(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,$t,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Bt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Lt,vt,gt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,gt[K].width,gt[K].height,0,Lt,vt,gt[K].data);for(let ut=0;ut<X.length;ut++){let Ft=X[ut].image[K].image;Bt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,0,0,Ft.width,Ft.height,Lt,vt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,$t,Ft.width,Ft.height,0,Lt,vt,Ft.data)}}else{Bt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Lt,vt,gt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,Lt,vt,gt[K]);for(let ut=0;ut<X.length;ut++){let ct=X[ut];Bt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,0,0,Lt,vt,ct.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,$t,Lt,vt,ct.image[K])}}}m(x)&&d(n.TEXTURE_CUBE_MAP),Y.__version=j.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function xt(S,x,z,J,j,Y){let St=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),mt=w(z.internalFormat,St,lt,z.colorSpace),Jt=i.get(x),nt=i.get(z);if(nt.__renderTarget=x,!Jt.__hasExternalTextures){let gt=Math.max(1,x.width>>Y),Pt=Math.max(1,x.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,mt,gt,Pt,x.depth,0,St,lt,null):e.texImage2D(j,Y,mt,gt,Pt,0,St,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),Zt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,j,nt.__webglTexture,0,Yt(x)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,j,nt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(S,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,S),x.depthBuffer){let J=x.depthTexture,j=J&&J.isDepthTexture?J.type:null,Y=M(x.stencilBuffer,j),St=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Yt(x);Zt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Y,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,S)}else{let J=x.textures;for(let j=0;j<J.length;j++){let Y=J[j],St=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),mt=w(Y.internalFormat,St,lt,Y.colorSpace),Jt=Yt(x);z&&Zt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,mt,x.width,x.height):Zt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,mt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,mt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let j=J.__webglTexture,Y=Yt(x);if(x.depthTexture.format===Gi)Zt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(x.depthTexture.format===hr)Zt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function It(S){let x=i.get(S),z=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let J=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=J}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Tt(x.__webglFramebuffer,S)}else if(z){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=n.createRenderbuffer(),rt(x.__webglDepthbuffer[J],S,!1);else{let j=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),rt(x.__webglDepthbuffer,S,!1);else{let J=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(S,x,z){let J=i.get(S);x!==void 0&&xt(J.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&It(S)}function fe(S){let x=S.texture,z=i.get(S),J=i.get(x);S.addEventListener("dispose",R);let j=S.textures,Y=S.isWebGLCubeRenderTarget===!0,St=j.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=x.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let mt=0;mt<x.mipmaps.length;mt++)z.__webglFramebuffer[lt][mt]=n.createFramebuffer()}else z.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)z.__webglFramebuffer[lt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(St)for(let lt=0,mt=j.length;lt<mt;lt++){let Jt=i.get(j[lt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(S.samples>0&&Zt(S)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){let mt=j[lt];z.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);let Jt=r.convert(mt.format,mt.colorSpace),nt=r.convert(mt.type),gt=w(mt.internalFormat,Jt,nt,mt.colorSpace,S.isXRRenderTarget===!0),Pt=Yt(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,gt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(z.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)xt(z.__webglFramebuffer[lt][mt],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else xt(z.__webglFramebuffer[lt],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,mt=j.length;lt<mt;lt++){let Jt=j[lt],nt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),Nt(n.TEXTURE_2D,Jt),xt(z.__webglFramebuffer,S,Jt,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),m(Jt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(lt=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),Nt(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)xt(z.__webglFramebuffer[mt],S,x,n.COLOR_ATTACHMENT0,lt,mt);else xt(z.__webglFramebuffer,S,x,n.COLOR_ATTACHMENT0,lt,0);m(x)&&d(lt),e.unbindTexture()}S.depthBuffer&&It(S)}function Wt(S){let x=S.textures;for(let z=0,J=x.length;z<J;z++){let j=x[z];if(m(j)){let Y=E(S),St=i.get(j).__webglTexture;e.bindTexture(Y,St),d(Y),e.unbindTexture()}}}let _e=[],N=[];function En(S){if(S.samples>0){if(Zt(S)===!1){let x=S.textures,z=S.width,J=S.height,j=n.COLOR_BUFFER_BIT,Y=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(S),lt=x.length>1;if(lt)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let Jt=i.get(x[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,z,J,0,0,z,J,j,n.NEAREST),l===!0&&(_e.length=0,N.length=0,_e.push(n.COLOR_ATTACHMENT0+mt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(_e.push(Y),N.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);let Jt=i.get(x[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Yt(S){return Math.min(s.maxSamples,S.samples)}function Zt(S){let x=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ct(S){let x=o.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function me(S,x){let z=S.colorSpace,J=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||z!==Yi&&z!==ki&&(Kt.getTransfer(z)===le?(J!==yn||j!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function At(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=Ht,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Zt}function __(n,t){function e(i,s=ki){let r,o=Kt.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.BYTE;if(i===Rf)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===nh)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===qi)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===If)return n.RGB;if(i===yn)return n.RGBA;if(i===Lf)return n.LUMINANCE;if(i===Df)return n.LUMINANCE_ALPHA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===hr)return n.DEPTH_STENCIL;if(i===Uf)return n.RED;if(i===rh)return n.RED_INTEGER;if(i===Nf)return n.RG;if(i===ah)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===io||i===so||i===ro||i===ao)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===sc||i===rc||i===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oc||i===lc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===vc||i===xc||i===_c||i===yc||i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oo||i===wc||i===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oo)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ff||i===Tc||i===Ac||i===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hc=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ti=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},y_={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Re,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:M_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new yo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends _i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,v=null,_=new Gc,m=e.getContextAttributes(),d=null,E=null,w=[],M=[],C=new Rt,A=null,R=new Te;R.viewport=new ee;let F=new Te;F.viewport=new ee;let b=[R,F],g=new Hc,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=w[q];return tt===void 0&&(tt=new jr,w[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=w[q];return tt===void 0&&(tt=new jr,w[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=w[q];return tt===void 0&&(tt=new jr,w[q]=tt),tt.getHandSpace()};function U(q){let tt=M.indexOf(q.inputSource);if(tt===-1)return;let xt=w[tt];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let q=0;q<w.length;q++){let tt=M[q];tt!==null&&(M[q]=null,w[q].disconnect(tt))}T=null,O=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,E=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Mn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,xt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?hr:Gi,xt=m.stencil?cr:xi);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Mn(f.textureWidth,f.textureHeight,{format:yn,type:vi,depthTexture:new mr(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(q){for(let tt=0;tt<q.removed.length;tt++){let xt=q.removed[tt],rt=M.indexOf(xt);rt>=0&&(M[rt]=null,w[rt].disconnect(xt))}for(let tt=0;tt<q.added.length;tt++){let xt=q.added[tt],rt=M.indexOf(xt);if(rt===-1){for(let It=0;It<w.length;It++)if(It>=M.length){M.push(xt),rt=It;break}else if(M[It]===null){M[It]=xt,rt=It;break}if(rt===-1)break}let Tt=w[rt];Tt&&Tt.connect(xt)}}let H=new P,V=new P;function B(q,tt,xt){H.setFromMatrixPosition(tt.matrixWorld),V.setFromMatrixPosition(xt.matrixWorld);let rt=H.distanceTo(V),Tt=tt.projectionMatrix.elements,It=xt.projectionMatrix.elements,Ht=Tt[14]/(Tt[10]-1),fe=Tt[14]/(Tt[10]+1),Wt=(Tt[9]+1)/Tt[5],_e=(Tt[9]-1)/Tt[5],N=(Tt[8]-1)/Tt[0],En=(It[8]+1)/It[0],Yt=Ht*N,Zt=Ht*En,Ct=rt/(-N+En),me=Ct*-N;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(me),q.translateZ(Ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Tt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let At=Ht+Ct,S=fe+Ct,x=Yt-me,z=Zt+(rt-me),J=Wt*fe/S*At,j=_e*fe/S*At;q.projectionMatrix.makePerspective(x,z,J,j,At,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function st(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,xt=q.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),g.near=F.near=R.near=tt,g.far=F.far=R.far=xt,(T!==g.near||O!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),T=g.near,O=g.far),R.layers.mask=q.layers.mask|2,F.layers.mask=q.layers.mask|4,g.layers.mask=R.layers.mask|F.layers.mask;let rt=q.parent,Tt=g.cameras;st(g,rt);for(let It=0;It<Tt.length;It++)st(Tt[It],rt);Tt.length===2?B(g,R,F):g.projectionMatrix.copy(R.projectionMatrix),pt(q,g,rt)};function pt(q,tt,xt){xt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ta*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let Et=null;function Nt(q,tt){if(h=tt.getViewerPose(c||o),v=tt,h!==null){let xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let rt=!1;xt.length!==g.cameras.length&&(g.cameras.length=0,rt=!0);for(let It=0;It<xt.length;It++){let Ht=xt[It],fe=null;if(p!==null)fe=p.getViewport(Ht);else{let _e=u.getViewSubImage(f,Ht);fe=_e.viewport,It===0&&(t.setRenderTargetTextures(E,_e.colorTexture,f.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(E))}let Wt=b[It];Wt===void 0&&(Wt=new Te,Wt.layers.enable(It),Wt.viewport=new ee,b[It]=Wt),Wt.matrix.fromArray(Ht.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ht.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(g.matrix.copy(Wt.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),rt===!0&&g.cameras.push(Wt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let It=u.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let xt=0;xt<w.length;xt++){let rt=M[xt],Tt=w[xt];rt!==null&&Tt!==void 0&&Tt.update(rt,tt,c||o)}Et&&Et(q,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),v=null}let qt=new Vf;qt.setAnimationLoop(Nt),this.setAnimationLoop=function(q){Et=q},this.dispose=function(){}}},us=new Vn,S_=new oe;function w_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,kf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,w,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,E,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===tn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===tn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d),w=E.envMap,M=E.envMapRotation;w&&(m.envMap.value=w,us.copy(M),us.x*=-1,us.y*=-1,us.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(us)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=w*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let M=w.program;i.uniformBlockBinding(E,M)}function c(E,w){let M=s[E.id];M===void 0&&(v(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",m));let C=w.program;i.updateUBOMapping(E,C);let A=t.render.frame;r[E.id]!==A&&(f(E),r[E.id]=A)}function h(E){let w=u();E.__bindingPointIndex=w;let M=n.createBuffer(),C=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let w=s[E.id],M=E.uniforms,C=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,R=M.length;A<R;A++){let F=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,g=F.length;b<g;b++){let T=F[b];if(p(T,A,b,C)===!0){let O=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],k=0;for(let $=0;$<U.length;$++){let H=U[$],V=_(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,O+k,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,w,M,C){let A=E.value,R=w+"_"+M;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let F=C[R];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return C[R]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function v(E){let w=E.uniforms,M=0,C=16;for(let R=0,F=w.length;R<F;R++){let b=Array.isArray(w[R])?w[R]:[w[R]];for(let g=0,T=b.length;g<T;g++){let O=b[g],U=Array.isArray(O.value)?O.value:[O.value];for(let k=0,$=U.length;k<$;k++){let H=U[k],V=_(H),B=M%C,st=B%V.boundary,pt=B+st;M+=st,pt!==0&&C-pt<V.storage&&(M+=C-pt),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=V.storage}}}let A=M%C;return A>0&&(M+=C-A),E.__size=M,E.__cache={},this}function _(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){let w=E.target;w.removeEventListener("dispose",m);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var bo=class{constructor(t={}){let{canvas:e=Cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Hi,this.toneMappingExposure=1;let M=this,C=!1,A=0,R=0,F=null,b=-1,g=null,T=new ee,O=new ee,U=null,k=new Qt(0),$=0,H=e.width,V=e.height,B=1,st=null,pt=null,Et=new ee(0,0,H,V),Nt=new ee(0,0,H,V),qt=!1,q=new _o,tt=!1,xt=!1,rt=new oe,Tt=new oe,It=new P,Ht=new ee,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function _e(){return F===null?B:1}let N=i;function En(y,L){return e.getContext(y,L)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){let L="webgl2";if(N=En(L,y),N===null)throw En(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Yt,Zt,Ct,me,At,S,x,z,J,j,Y,St,lt,mt,Jt,nt,gt,Pt,Lt,vt,$t,Bt,de,I;function ot(){Yt=new Vv(N),Yt.init(),Bt=new __(N,Yt),Zt=new Nv(N,Yt,t,Bt),Ct=new g_(N,Yt),Zt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),me=new Wv(N),At=new i_,S=new x_(N,Yt,Ct,At,Zt,Bt,me),x=new Ov(M),z=new kv(M),J=new Km(N),de=new Dv(N,J),j=new Hv(N,J,me,de),Y=new qv(N,j,J,me),Lt=new Xv(N,Zt,S),nt=new Fv(At),St=new n_(M,x,z,Yt,Zt,de,nt),lt=new w_(M,At),mt=new r_,Jt=new u_(Yt),Pt=new Lv(M,x,z,Ct,Y,p,l),gt=new p_(M,Y,Zt),I=new E_(N,me,Zt,Ct),vt=new Uv(N,Yt,me),$t=new Gv(N,Yt,me),me.programs=St.programs,M.capabilities=Zt,M.extensions=Yt,M.properties=At,M.renderLists=mt,M.shadowMap=gt,M.state=Ct,M.info=me}ot();let X=new Wc(M,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Yt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Yt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y!==void 0&&(B=y,this.setSize(H,V,!1))},this.getSize=function(y){return y.set(H,V)},this.setSize=function(y,L,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,V=L,e.width=Math.floor(y*B),e.height=Math.floor(L*B),G===!0&&(e.style.width=y+"px",e.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(H*B,V*B).floor()},this.setDrawingBufferSize=function(y,L,G){H=y,V=L,B=G,e.width=Math.floor(y*G),e.height=Math.floor(L*G),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(T)},this.getViewport=function(y){return y.copy(Et)},this.setViewport=function(y,L,G,W){y.isVector4?Et.set(y.x,y.y,y.z,y.w):Et.set(y,L,G,W),Ct.viewport(T.copy(Et).multiplyScalar(B).round())},this.getScissor=function(y){return y.copy(Nt)},this.setScissor=function(y,L,G,W){y.isVector4?Nt.set(y.x,y.y,y.z,y.w):Nt.set(y,L,G,W),Ct.scissor(O.copy(Nt).multiplyScalar(B).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(y){Ct.setScissorTest(qt=y)},this.setOpaqueSort=function(y){st=y},this.setTransparentSort=function(y){pt=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(y=!0,L=!0,G=!0){let W=0;if(y){let D=!1;if(F!==null){let it=F.texture.format;D=it===oh||it===ah||it===rh}if(D){let it=F.texture.type,ht=it===vi||it===xi||it===Qr||it===cr||it===ih||it===sh,_t=Pt.getClearColor(),yt=Pt.getClearAlpha(),Ut=_t.r,Ot=_t.g,Mt=_t.b;ht?(v[0]=Ut,v[1]=Ot,v[2]=Mt,v[3]=yt,N.clearBufferuiv(N.COLOR,0,v)):(_[0]=Ut,_[1]=Ot,_[2]=Mt,_[3]=yt,N.clearBufferiv(N.COLOR,0,_))}else W|=N.COLOR_BUFFER_BIT}L&&(W|=N.DEPTH_BUFFER_BIT),G&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),mt.dispose(),Jt.dispose(),At.dispose(),x.dispose(),z.dispose(),Y.dispose(),de.dispose(),I.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",pu),X.removeEventListener("sessionend",mu),rs.stop()};function K(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let y=me.autoReset,L=gt.enabled,G=gt.autoUpdate,W=gt.needsUpdate,D=gt.type;ot(),me.autoReset=y,gt.enabled=L,gt.autoUpdate=G,gt.needsUpdate=W,gt.type=D}function ct(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ft(y){let L=y.target;L.removeEventListener("dispose",Ft),Se(L)}function Se(y){Je(y),At.remove(y)}function Je(y){let L=At.get(y).programs;L!==void 0&&(L.forEach(function(G){St.releaseProgram(G)}),y.isShaderMaterial&&St.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,G,W,D,it){L===null&&(L=fe);let ht=D.isMesh&&D.matrixWorld.determinant()<0,_t=wp(y,L,G,W,D);Ct.setMaterial(W,ht);let yt=G.index,Ut=1;if(W.wireframe===!0){if(yt=j.getWireframeAttribute(G),yt===void 0)return;Ut=2}let Ot=G.drawRange,Mt=G.attributes.position,jt=Ot.start*Ut,pe=(Ot.start+Ot.count)*Ut;it!==null&&(jt=Math.max(jt,it.start*Ut),pe=Math.min(pe,(it.start+it.count)*Ut)),yt!==null?(jt=Math.max(jt,0),pe=Math.min(pe,yt.count)):Mt!=null&&(jt=Math.max(jt,0),pe=Math.min(pe,Mt.count));let ge=pe-jt;if(ge<0||ge===1/0)return;de.setup(D,W,_t,G,yt);let hn,ie=vt;if(yt!==null&&(hn=J.get(yt),ie=$t,ie.setIndex(hn)),D.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*_e()),ie.setMode(N.LINES)):ie.setMode(N.TRIANGLES);else if(D.isLine){let wt=W.linewidth;wt===void 0&&(wt=1),Ct.setLineWidth(wt*_e()),D.isLineSegments?ie.setMode(N.LINES):D.isLineLoop?ie.setMode(N.LINE_LOOP):ie.setMode(N.LINE_STRIP)}else D.isPoints?ie.setMode(N.POINTS):D.isSprite&&ie.setMode(N.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ie.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ie.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let wt=D._multiDrawStarts,ai=D._multiDrawCounts,se=D._multiDrawCount,Fn=yt?J.get(yt).bytesPerElement:1,ks=At.get(W).currentProgram.getUniforms();for(let gn=0;gn<se;gn++)ks.setValue(N,"_gl_DrawID",gn),ie.render(wt[gn]/Fn,ai[gn])}else if(D.isInstancedMesh)ie.renderInstances(jt,ge,D.count);else if(G.isInstancedBufferGeometry){let wt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ai=Math.min(G.instanceCount,wt);ie.renderInstances(jt,ge,ai)}else ie.render(jt,ge)};function re(y,L,G){y.transparent===!0&&y.side===Rn&&y.forceSinglePass===!1?(y.side=tn,y.needsUpdate=!0,Ua(y,L,G),y.side=ei,y.needsUpdate=!0,Ua(y,L,G),y.side=Rn):Ua(y,L,G)}this.compile=function(y,L,G=null){G===null&&(G=y),d=Jt.get(G),d.init(L),w.push(d),G.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),y!==G&&y.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let W=new Set;return y.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let it=D.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){let _t=it[ht];re(_t,G,D),W.add(_t)}else re(it,G,D),W.add(it)}),w.pop(),d=null,W},this.compileAsync=function(y,L,G=null){let W=this.compile(y,L,G);return new Promise(D=>{function it(){if(W.forEach(function(ht){At.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){D(y);return}setTimeout(it,10)}Yt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Nn=null;function ri(y){Nn&&Nn(y)}function pu(){rs.stop()}function mu(){rs.start()}let rs=new Vf;rs.setAnimationLoop(ri),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(y){Nn=y,X.setAnimationLoop(y),y===null?rs.stop():rs.start()},X.addEventListener("sessionstart",pu),X.addEventListener("sessionend",mu),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(L),L=X.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,L,F),d=Jt.get(y,w.length),d.init(L),w.push(d),Tt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(Tt),xt=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,xt),m=mt.get(y,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){let it=M.xr.getDepthSensingMesh();it!==null&&vl(it,L,-1/0,M.sortObjects)}vl(y,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(st,pt),Wt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Wt&&Pt.addToRenderList(m,y),this.info.render.frame++,tt===!0&&nt.beginShadows();let G=d.state.shadowsArray;gt.render(G,y,L),tt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,D=m.transmissive;if(d.setupLights(),L.isArrayCamera){let it=L.cameras;if(D.length>0)for(let ht=0,_t=it.length;ht<_t;ht++){let yt=it[ht];vu(W,D,y,yt)}Wt&&Pt.render(y);for(let ht=0,_t=it.length;ht<_t;ht++){let yt=it[ht];gu(m,y,yt,yt.viewport)}}else D.length>0&&vu(W,D,y,L),Wt&&Pt.render(y),gu(m,y,L);F!==null&&(S.updateMultisampleRenderTarget(F),S.updateRenderTargetMipmap(F)),y.isScene===!0&&y.onAfterRender(M,y,L),de.resetDefaultState(),b=-1,g=null,w.pop(),w.length>0?(d=w[w.length-1],tt===!0&&nt.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function vl(y,L,G,W){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){W&&Ht.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Tt);let ht=Y.update(y),_t=y.material;_t.visible&&m.push(y,ht,_t,G,Ht.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){let ht=Y.update(y),_t=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ht.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ht.copy(ht.boundingSphere.center)),Ht.applyMatrix4(y.matrixWorld).applyMatrix4(Tt)),Array.isArray(_t)){let yt=ht.groups;for(let Ut=0,Ot=yt.length;Ut<Ot;Ut++){let Mt=yt[Ut],jt=_t[Mt.materialIndex];jt&&jt.visible&&m.push(y,ht,jt,G,Ht.z,Mt)}}else _t.visible&&m.push(y,ht,_t,G,Ht.z,null)}}let it=y.children;for(let ht=0,_t=it.length;ht<_t;ht++)vl(it[ht],L,G,W)}function gu(y,L,G,W){let D=y.opaque,it=y.transmissive,ht=y.transparent;d.setupLightsView(G),tt===!0&&nt.setGlobalState(M.clippingPlanes,G),W&&Ct.viewport(T.copy(W)),D.length>0&&Da(D,L,G),it.length>0&&Da(it,L,G),ht.length>0&&Da(ht,L,G),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function vu(y,L,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Mn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?qi:vi,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let it=d.state.transmissionRenderTarget[W.id],ht=W.viewport||T;it.setSize(ht.z,ht.w);let _t=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(k),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&Pt.render(G);let yt=M.toneMapping;M.toneMapping=Hi;let Ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),tt===!0&&nt.setGlobalState(M.clippingPlanes,W),Da(y,G,W),S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Mt=0,jt=L.length;Mt<jt;Mt++){let pe=L[Mt],ge=pe.object,hn=pe.geometry,ie=pe.material,wt=pe.group;if(ie.side===Rn&&ge.layers.test(W.layers)){let ai=ie.side;ie.side=tn,ie.needsUpdate=!0,xu(ge,G,W,hn,ie,wt),ie.side=ai,ie.needsUpdate=!0,Ot=!0}}Ot===!0&&(S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it))}M.setRenderTarget(_t),M.setClearColor(k,$),Ut!==void 0&&(W.viewport=Ut),M.toneMapping=yt}function Da(y,L,G){let W=L.isScene===!0?L.overrideMaterial:null;for(let D=0,it=y.length;D<it;D++){let ht=y[D],_t=ht.object,yt=ht.geometry,Ut=W===null?ht.material:W,Ot=ht.group;_t.layers.test(G.layers)&&xu(_t,L,G,yt,Ut,Ot)}}function xu(y,L,G,W,D,it){y.onBeforeRender(M,L,G,W,D,it),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),D.onBeforeRender(M,L,G,W,y,it),D.transparent===!0&&D.side===Rn&&D.forceSinglePass===!1?(D.side=tn,D.needsUpdate=!0,M.renderBufferDirect(G,L,W,D,y,it),D.side=ei,D.needsUpdate=!0,M.renderBufferDirect(G,L,W,D,y,it),D.side=Rn):M.renderBufferDirect(G,L,W,D,y,it),y.onAfterRender(M,L,G,W,D,it)}function Ua(y,L,G){L.isScene!==!0&&(L=fe);let W=At.get(y),D=d.state.lights,it=d.state.shadowsArray,ht=D.state.version,_t=St.getParameters(y,D.state,it,L,G),yt=St.getProgramCacheKey(_t),Ut=W.programs;W.environment=y.isMeshStandardMaterial?L.environment:null,W.fog=L.fog,W.envMap=(y.isMeshStandardMaterial?z:x).get(y.envMap||W.environment),W.envMapRotation=W.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ut===void 0&&(y.addEventListener("dispose",Ft),Ut=new Map,W.programs=Ut);let Ot=Ut.get(yt);if(Ot!==void 0){if(W.currentProgram===Ot&&W.lightsStateVersion===ht)return yu(y,_t),Ot}else _t.uniforms=St.getUniforms(y),y.onBeforeCompile(_t,M),Ot=St.acquireProgram(_t,yt),Ut.set(yt,Ot),W.uniforms=_t.uniforms;let Mt=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),yu(y,_t),W.needsLights=Tp(y),W.lightsStateVersion=ht,W.needsLights&&(Mt.ambientLightColor.value=D.state.ambient,Mt.lightProbe.value=D.state.probe,Mt.directionalLights.value=D.state.directional,Mt.directionalLightShadows.value=D.state.directionalShadow,Mt.spotLights.value=D.state.spot,Mt.spotLightShadows.value=D.state.spotShadow,Mt.rectAreaLights.value=D.state.rectArea,Mt.ltc_1.value=D.state.rectAreaLTC1,Mt.ltc_2.value=D.state.rectAreaLTC2,Mt.pointLights.value=D.state.point,Mt.pointLightShadows.value=D.state.pointShadow,Mt.hemisphereLights.value=D.state.hemi,Mt.directionalShadowMap.value=D.state.directionalShadowMap,Mt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Mt.spotShadowMap.value=D.state.spotShadowMap,Mt.spotLightMatrix.value=D.state.spotLightMatrix,Mt.spotLightMap.value=D.state.spotLightMap,Mt.pointShadowMap.value=D.state.pointShadowMap,Mt.pointShadowMatrix.value=D.state.pointShadowMatrix),W.currentProgram=Ot,W.uniformsList=null,Ot}function _u(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=sr.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function yu(y,L){let G=At.get(y);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function wp(y,L,G,W,D){L.isScene!==!0&&(L=fe),S.resetTextureUnits();let it=L.fog,ht=W.isMeshStandardMaterial?L.environment:null,_t=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Yi,yt=(W.isMeshStandardMaterial?z:x).get(W.envMap||ht),Ut=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ot=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Mt=!!G.morphAttributes.position,jt=!!G.morphAttributes.normal,pe=!!G.morphAttributes.color,ge=Hi;W.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ge=M.toneMapping);let hn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ie=hn!==void 0?hn.length:0,wt=At.get(W),ai=d.state.lights;if(tt===!0&&(xt===!0||y!==g)){let Tn=y===g&&W.id===b;nt.setState(W,y,Tn)}let se=!1;W.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==ai.state.version||wt.outputColorSpace!==_t||D.isBatchedMesh&&wt.batching===!1||!D.isBatchedMesh&&wt.batching===!0||D.isBatchedMesh&&wt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&wt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&wt.instancing===!1||!D.isInstancedMesh&&wt.instancing===!0||D.isSkinnedMesh&&wt.skinning===!1||!D.isSkinnedMesh&&wt.skinning===!0||D.isInstancedMesh&&wt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&wt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&wt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&wt.instancingMorph===!1&&D.morphTexture!==null||wt.envMap!==yt||W.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Ot||wt.morphTargets!==Mt||wt.morphNormals!==jt||wt.morphColors!==pe||wt.toneMapping!==ge||wt.morphTargetsCount!==ie)&&(se=!0):(se=!0,wt.__version=W.version);let Fn=wt.currentProgram;se===!0&&(Fn=Ua(W,L,D));let ks=!1,gn=!1,Hr=!1,ve=Fn.getUniforms(),jn=wt.uniforms;if(Ct.useProgram(Fn.program)&&(ks=!0,gn=!0,Hr=!0),W.id!==b&&(b=W.id,gn=!0),ks||g!==y){Ct.buffers.depth.getReversed()?(rt.copy(y.projectionMatrix),Im(rt),Lm(rt),ve.setValue(N,"projectionMatrix",rt)):ve.setValue(N,"projectionMatrix",y.projectionMatrix),ve.setValue(N,"viewMatrix",y.matrixWorldInverse);let Li=ve.map.cameraPosition;Li!==void 0&&Li.setValue(N,It.setFromMatrixPosition(y.matrixWorld)),Zt.logarithmicDepthBuffer&&ve.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),g!==y&&(g=y,gn=!0,Hr=!0)}if(D.isSkinnedMesh){ve.setOptional(N,D,"bindMatrix"),ve.setOptional(N,D,"bindMatrixInverse");let Tn=D.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),ve.setValue(N,"boneTexture",Tn.boneTexture,S))}D.isBatchedMesh&&(ve.setOptional(N,D,"batchingTexture"),ve.setValue(N,"batchingTexture",D._matricesTexture,S),ve.setOptional(N,D,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",D._indirectTexture,S),ve.setOptional(N,D,"batchingColorTexture"),D._colorsTexture!==null&&ve.setValue(N,"batchingColorTexture",D._colorsTexture,S));let Gr=G.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&Lt.update(D,G,Fn),(gn||wt.receiveShadow!==D.receiveShadow)&&(wt.receiveShadow=D.receiveShadow,ve.setValue(N,"receiveShadow",D.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(jn.envMap.value=yt,jn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&L.environment!==null&&(jn.envMapIntensity.value=L.environmentIntensity),gn&&(ve.setValue(N,"toneMappingExposure",M.toneMappingExposure),wt.needsLights&&Ep(jn,Hr),it&&W.fog===!0&&lt.refreshFogUniforms(jn,it),lt.refreshMaterialUniforms(jn,W,B,V,d.state.transmissionRenderTarget[y.id]),sr.upload(N,_u(wt),jn,S)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(N,_u(wt),jn,S),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(N,"center",D.center),ve.setValue(N,"modelViewMatrix",D.modelViewMatrix),ve.setValue(N,"normalMatrix",D.normalMatrix),ve.setValue(N,"modelMatrix",D.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Tn=W.uniformsGroups;for(let Li=0,Di=Tn.length;Li<Di;Li++){let Mu=Tn[Li];I.update(Mu,Fn),I.bind(Mu,Fn)}}return Fn}function Ep(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function Tp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(y,L,G){At.get(y.texture).__webglTexture=L,At.get(y.depthTexture).__webglTexture=G;let W=At.get(y);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,L){let G=At.get(y);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,G=0){F=y,A=L,R=G;let W=!0,D=null,it=!1,ht=!1;if(y){let yt=At.get(y);if(yt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(yt.__webglFramebuffer===void 0)S.setupRenderTarget(y);else if(yt.__hasExternalTextures)S.rebindTextures(y,At.get(y.texture).__webglTexture,At.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Mt=y.depthTexture;if(yt.__boundDepthTexture!==Mt){if(Mt!==null&&At.has(Mt)&&(y.width!==Mt.image.width||y.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(y)}}let Ut=y.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ht=!0);let Ot=At.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ot[L])?D=Ot[L][G]:D=Ot[L],it=!0):y.samples>0&&S.useMultisampledRTT(y)===!1?D=At.get(y).__webglMultisampledFramebuffer:Array.isArray(Ot)?D=Ot[G]:D=Ot,T.copy(y.viewport),O.copy(y.scissor),U=y.scissorTest}else T.copy(Et).multiplyScalar(B).floor(),O.copy(Nt).multiplyScalar(B).floor(),U=qt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,D)&&W&&Ct.drawBuffers(y,D),Ct.viewport(T),Ct.scissor(O),Ct.setScissorTest(U),it){let yt=At.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,yt.__webglTexture,G)}else if(ht){let yt=At.get(y.texture),Ut=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.__webglTexture,G||0,Ut)}b=-1},this.readRenderTargetPixels=function(y,L,G,W,D,it,ht){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Ct.bindFramebuffer(N.FRAMEBUFFER,_t);try{let yt=y.texture,Ut=yt.format,Ot=yt.type;if(!Zt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-W&&G>=0&&G<=y.height-D&&N.readPixels(L,G,W,D,Bt.convert(Ut),Bt.convert(Ot),it)}finally{let yt=F!==null?At.get(F).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(y,L,G,W,D,it,ht){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=At.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){let yt=y.texture,Ut=yt.format,Ot=yt.type;if(!Zt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=y.width-W&&G>=0&&G<=y.height-D){Ct.bindFramebuffer(N.FRAMEBUFFER,_t);let Mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.bufferData(N.PIXEL_PACK_BUFFER,it.byteLength,N.STREAM_READ),N.readPixels(L,G,W,D,Bt.convert(Ut),Bt.convert(Ot),0);let jt=F!==null?At.get(F).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,jt);let pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Pm(N,pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,it),N.deleteBuffer(Mt),N.deleteSync(pe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,L=null,G=0){y.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,y=arguments[1]);let W=Math.pow(2,-G),D=Math.floor(y.image.width*W),it=Math.floor(y.image.height*W),ht=L!==null?L.x:0,_t=L!==null?L.y:0;S.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,ht,_t,D,it),Ct.unbindTexture()},this.copyTextureToTexture=function(y,L,G=null,W=null,D=0){y.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,y=arguments[1],L=arguments[2],D=arguments[3]||0,G=null);let it,ht,_t,yt,Ut,Ot,Mt,jt,pe,ge=y.isCompressedTexture?y.mipmaps[D]:y.image;G!==null?(it=G.max.x-G.min.x,ht=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,yt=G.min.x,Ut=G.min.y,Ot=G.isBox3?G.min.z:0):(it=ge.width,ht=ge.height,_t=ge.depth||1,yt=0,Ut=0,Ot=0),W!==null?(Mt=W.x,jt=W.y,pe=W.z):(Mt=0,jt=0,pe=0);let hn=Bt.convert(L.format),ie=Bt.convert(L.type),wt;L.isData3DTexture?(S.setTexture3D(L,0),wt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(S.setTexture2DArray(L,0),wt=N.TEXTURE_2D_ARRAY):(S.setTexture2D(L,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let ai=N.getParameter(N.UNPACK_ROW_LENGTH),se=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Fn=N.getParameter(N.UNPACK_SKIP_PIXELS),ks=N.getParameter(N.UNPACK_SKIP_ROWS),gn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ge.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ot);let Hr=y.isDataArrayTexture||y.isData3DTexture,ve=L.isDataArrayTexture||L.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let jn=At.get(y),Gr=At.get(L),Tn=At.get(jn.__renderTarget),Li=At.get(Gr.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Di=0;Di<_t;Di++)Hr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(y).__webglTexture,D,Ot+Di),y.isDepthTexture?(ve&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(L).__webglTexture,D,pe+Di),N.blitFramebuffer(yt,Ut,it,ht,Mt,jt,it,ht,N.DEPTH_BUFFER_BIT,N.NEAREST)):ve?N.copyTexSubImage3D(wt,D,Mt,jt,pe+Di,yt,Ut,it,ht):N.copyTexSubImage2D(wt,D,Mt,jt,pe+Di,yt,Ut,it,ht);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ve?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(wt,D,Mt,jt,pe,it,ht,_t,hn,ie,ge.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,D,Mt,jt,pe,it,ht,_t,hn,ge.data):N.texSubImage3D(wt,D,Mt,jt,pe,it,ht,_t,hn,ie,ge):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,D,Mt,jt,it,ht,hn,ie,ge.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,D,Mt,jt,ge.width,ge.height,hn,ge.data):N.texSubImage2D(N.TEXTURE_2D,D,Mt,jt,it,ht,hn,ie,ge);N.pixelStorei(N.UNPACK_ROW_LENGTH,ai),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ks),N.pixelStorei(N.UNPACK_SKIP_IMAGES,gn),D===0&&L.generateMipmaps&&N.generateMipmap(wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(y,L,G=null,W=null,D=0){return y.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,y=arguments[2],L=arguments[3],D=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,L,G,W,D)},this.initRenderTarget=function(y){At.get(y).__webglFramebuffer===void 0&&S.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?S.setTextureCube(y,0):y.isData3DTexture?S.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?S.setTexture2DArray(y,0):S.setTexture2D(y,0),Ct.unbindTexture()},this.resetState=function(){A=0,R=0,F=null,Ct.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var _s=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new P,Wn=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var So=class extends Re{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ye,h=Ye,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends Re{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wo=class n extends In{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,p=[],v=[],_=[],m=[];for(let d=0;d<=i;d++){let E=[],w=d/i,M=0;d===0&&o===0?M=.5/e:d===i&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+w*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+M,1-w),E.push(c++)}h.push(E)}for(let d=0;d<i;d++)for(let E=0;E<e;E++){let w=h[d][E+1],M=h[d][E],C=h[d+1][E],A=h[d+1][E+1];(d!==0||o>0)&&p.push(w,M,A),(d!==i-1||l<Math.PI)&&p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new Pn(v,3)),this.setAttribute("normal",new Pn(_,3)),this.setAttribute("uv",new Pn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xi=class extends Gn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function no(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function T_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:r=t,a=2*e-i;break;case Ru:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Au:o=t,l=2*i-e;break;case Ru:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-e)/(s-e),_=v*v,m=_*v,d=-f*m+2*f*_-f*v,E=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*v+1,w=(-1-p)*m+(1.5+p)*_+.5*v,M=p*m-p*_;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+E*o[c+C]+w*o[l+C]+M*o[u+C];return r}},qc=class extends vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Yc=class extends vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=no(e,this.TimeBufferType),this.values=no(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:no(t.times,Array),values:no(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case Cc:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&T_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let v=0;v!==i;++v){let _=e[u+v];if(_!==e[f+v]||_!==e[p+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Cc;var ys=class extends Xn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=lo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Xn{};Zc.prototype.ValueTypeName="color";var $c=class extends Xn{};$c.prototype.ValueTypeName="number";var Jc=class extends vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Eo=class extends Xn{InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Xn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=lo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Xn{};Kc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],v=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},A_=new jc,Qc=class{constructor(t){this.manager=t!==void 0?t:A_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var hh="\\[\\]\\.:\\/",R_=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",C_="[^"+hh.replace("\\.","")+"]",P_=/((?:WC+[\/:])*)/.source.replace("WC",uh),I_=/(WCOD+)?/.source.replace("WCOD",C_),L_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),D_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),U_=new RegExp("^"+P_+I_+L_+D_+"$"),N_=["material","materials","bones","map"],th=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R_,"")}static parseTrackName(t){let e=U_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);N_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=th;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var bf=new oe,To=class{constructor(t,e,i=0,s=1/0){this.ray=new ur(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(t,e=!0,i=[]){return eh(t,this,i,e),i.sort(Sf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)eh(t[s],this,i,e);return i.sort(Sf),i}};function Sf(n,t){return n.distance-t.distance}function eh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],t,e,!0)}}var Mi=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ao=class extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ln=Uint8Array,yr=Uint16Array,F_=Int32Array,qf=new Ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yf=new Ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),O_=new Ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zf=function(n,t){for(var e=new yr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new F_(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},$f=Zf(qf,2),Jf=$f.b,z_=$f.r;Jf[28]=258,z_[258]=28;var Kf=Zf(Yf,0),B_=Kf.b,cM=Kf.r,ph=new yr(32768);for(ne=0;ne<32768;++ne)bi=(ne&43690)>>1|(ne&21845)<<1,bi=(bi&52428)>>2|(bi&13107)<<2,bi=(bi&61680)>>4|(bi&3855)<<4,ph[ne]=((bi&65280)>>8|(bi&255)<<8)>>1;var bi,ne,oa=(function(n,t,e){for(var i=n.length,s=0,r=new yr(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new yr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new yr(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[ph[u]>>l]=c}else for(a=new yr(i),s=0;s<i;++s)n[s]&&(a[s]=ph[o[n[s]-1]++]>>15-n[s]);return a}),la=new Ln(288);for(ne=0;ne<144;++ne)la[ne]=8;var ne;for(ne=144;ne<256;++ne)la[ne]=9;var ne;for(ne=256;ne<280;++ne)la[ne]=7;var ne;for(ne=280;ne<288;++ne)la[ne]=8;var ne,jf=new Ln(32);for(ne=0;ne<32;++ne)jf[ne]=5;var ne;var k_=oa(la,9,1);var V_=oa(jf,5,1),fh=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},qn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},dh=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},H_=function(n){return(n+7)/8|0},G_=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Ln(n.subarray(t,e))};var W_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Yn=function(n,t,e){var i=new Error(t||W_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Yn),!e)throw i;return i},X_=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,p=t.l,v=t.d,_=t.m,m=t.n;if(!s||h&&!p)return a?new Ln(0):e.subarray(0,t.b||0);a&&(e=new Ln(s*3));var d=function(fe){var Wt=e.length;if(fe>Wt){var _e=new Ln(Math.max(Wt*2,fe));_e.set(e),e=_e}};do{if(!p){h=qn(n,u,1);var E=qn(n,u+1,3);if(u+=3,E)if(E==1)p=k_,v=V_,_=9,m=5;else if(E==2){var A=qn(n,u,31)+257,R=qn(n,u+10,15)+4,F=A+qn(n,u+5,31)+1;u+=14;for(var b=new Ln(F),g=new Ln(19),T=0;T<R;++T)g[O_[T]]=qn(n,u+T*3,7);u+=R*3;for(var O=fh(g),U=(1<<O)-1,k=oa(g,O,1),T=0;T<F;){var $=k[qn(n,u,U)];u+=$&15;var w=$>>4;if(w<16)b[T++]=w;else{var H=0,V=0;for(w==16?(V=3+qn(n,u,3),u+=2,H=b[T-1]):w==17?(V=3+qn(n,u,7),u+=3):w==18&&(V=11+qn(n,u,127),u+=7);V--;)b[T++]=H}}var B=b.subarray(0,A),st=b.subarray(A);_=fh(B),m=fh(st),p=oa(B,_,1),v=oa(st,m,1)}else Yn(1);else{var w=H_(u)+4,M=n[w-4]|n[w-3]<<8,C=w+M;if(C>s){l&&Yn(0);break}c&&d(f+M),e.set(n.subarray(w,Math.min(C,w+e.length-f)),f),t.b=f+=M,t.p=u=C*8,t.f=h;continue}if(u>o){l&&Yn(0);break}}c&&d(f+131072);for(var pt=(1<<_)-1,Et=(1<<m)-1,Nt=u;;Nt=u){var H=p[dh(n,u)&pt],qt=H>>4;if(u+=H&15,u>o){l&&Yn(0);break}if(H||Yn(2),qt<256)e[f++]=qt;else if(qt==256){Nt=u,p=null;break}else{var q=qt-254;if(qt>264){var T=qt-257,tt=qf[T];q=qn(n,u,(1<<tt)-1)+Jf[T],u+=tt}var xt=v[dh(n,u)&Et],rt=xt>>4;xt||Yn(3),u+=xt&15;var st=B_[rt];if(rt>3){var tt=Yf[rt];st+=dh(n,u)&(1<<tt)-1,u+=tt}if(u>o){l&&Yn(0);break}c&&d(f+131072);var Tt=f+q;if(f<st){var It=r-st,Ht=Math.min(st,Tt);for(It+f<0&&Yn(3);f<Ht;++f)e[f]=i[It+f]}for(;f<Tt;++f)e[f]=e[f-st]}}t.l=p,t.p=Nt,t.b=f,t.f=h,p&&(h=1,t.m=_,t.d=v,t.n=m)}while(!h&&(c||f<e.length));return f!=e.length&&a?G_(e,0,f):e.subarray(0,f)};var q_=new Ln(0);var Y_=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Yn(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&Yn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Qf(n,t){return X_(n.subarray(Y_(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Z_=typeof TextDecoder<"u"&&new TextDecoder,$_=0;try{Z_.decode(q_,{stream:!0}),$_=1}catch{}async function Mr(n,t){let e=await fetch(new URL(n,document.baseURI));if(!e.ok)throw new Error(n+" "+e.status);if(!e.body||!t)return new Uint8Array(await e.arrayBuffer());let i=e.body.getReader(),s=[],r=0;for(;;){let{done:a,value:l}=await i.read();if(a)break;s.push(l),r+=l.length,t(l.length)}let o=new Uint8Array(r);r=0;for(let a of s)o.set(a,r),r+=a.length;return o}async function J_(n){if(typeof DecompressionStream<"u")try{return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())}catch{}return Qf(n)}async function Zi(n){let t=new DataView(n.buffer,n.byteOffset,n.byteLength),e=t.getUint32(16),i=t.getUint32(20),s=[],r=8;for(;r<n.length;){let h=t.getUint32(r);n[r+4]===73&&n[r+5]===68&&s.push(n.subarray(r+8,r+8+h)),r+=12+h}let o=s[0];s.length>1&&(o=new Uint8Array(await new Blob(s).arrayBuffer()));let a=await J_(o),l=e*3,c=new Uint8Array(l*i);for(let h=0;h<i;h++)c.set(a.subarray(h*(l+1)+1,(h+1)*(l+1)),h*l);return c}function $i(n,t,e,i,s,r,o,a=null){let l=0,c=t+e*i;for(let h=0;h<e;h++)l=l+n[c+h]&255,s[r+h*o]=a?a(l):l}function ca(n,t,e,i,s,r,o,a=null){let l=0,c=t+e*2*i,h=c+e;for(let u=0;u<e;u++){let f=n[c+u]|n[h+u]<<8;l=l+(f>>>1^-(f&1))&65535,s[r+u*o]=a?a(l):l}}function td(n,[t,e],i,s,r){let o=0;for(let a=0;a<i;a++){let l=n[t+a]|n[t+i+a]<<8;e===3&&(l|=n[t+2*i+a]<<16);let c=o-l;s[r+a]=c,l===0&&o++}}var Si=32;var Lo=`precision highp float;precision highp int;precision highp sampler2DShadow;
#define PI 3.14159265
vec3 octD(vec2 e){vec3 v=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(v.y<0.)v.xz=(1.-abs(v.zx))*vec2(v.x<0.?-1.:1.,v.z<0.?-1.:1.);return normalize(v);}
vec2 octE(vec3 v){v/=abs(v.x)+abs(v.y)+abs(v.z);if(v.y<0.)v.xz=(1.-abs(v.zx))*vec2(v.x<0.?-1.:1.,v.z<0.?-1.:1.);return v.xz;}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float scl(float b){return exp2(b*18.-12.);}
`,mh=`uniform sampler2D tEx;uniform float uEnc,uKey;flat out float vK;
void enk(){vK=uEnc>.5?uKey/pow(max(texelFetch(tEx,ivec2(0),0).r,1e-4),.82):0.;}
`,gh=`flat in float vK;
vec3 enc(vec3 c){if(vK<=0.)return c;c*=vK;return c/(1.+max(c.r,max(c.g,c.b))*.25);}
`,ed=Lo+mh+`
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
}`,nd=Lo+gh+`
uniform vec3 cameraPosition;uniform vec3 uTint,uSunD,uSunC,uAmb,uGlow,uFog;uniform vec4 uP;// rough, metal, normal strength, normal y sign
uniform vec2 uSkyK;// sky layer strength (day/evening data), lamp strength
uniform vec3 uSkyT,uLampT;uniform float uFade,uTime,uCut,uAlpha,uSheen,uCoat,uLit,uNRep,uFar;uniform vec4 uClip,uSw[${Si/4}];
uniform sampler2D tC,tN,tR,tE,tPr;uniform sampler2DShadow tSh;uniform mat4 uShM;uniform vec4 uShP;// 1/size, radius, taps, on
uniform vec4 uPc[${Si}],uB0[${Si}],uB1[${Si}];uniform float uProbe;vec3 gMiss;// what shiny things show in a room whose reflections have not been made yet: the light that falls right there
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
}`,id=Lo+"uniform mat4 modelMatrix,projectionMatrix,viewMatrix;in vec4 aP;in vec2 aU;out vec2 vU;void main(){vU=aU*exp2(-aP.w);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(aP.xyz,1.);}",sd=Lo+`in vec2 vU;uniform sampler2D tC;uniform float uCut,uThru;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
#ifdef CUT
 if(texture(tC,vU).a<uCut)discard;
#endif
#ifdef THRU
 if(h(gl_FragCoord.xy)<uThru)discard;
#endif
}`,vh=n=>{let t=new Qt(n);return new P(t.r,t.g,t.b)};var ua=-4.1,fa=-7.9,rd=10,en=new _s;en.matrixAutoUpdate=!1;en.matrixWorldAutoUpdate=!1;var be=[],Dn=[],Ji=[],As=[],Rs=[],ni=Array.from({length:10},()=>({value:1})),Do=n=>({value:Array.from({length:n},()=>new ee)}),Q={uTime:{value:0},uSkyId:{value:0},uSunD:{value:new P(.5,.7,.3)},uSunC:{value:new P},uAmb:{value:new P},uFog:{value:new P},uFar:{value:.002},uSkyK:{value:new Rt(1,0)},uSkyT:{value:new P(1,1,1)},uLampT:{value:new P(.94,1.03,1.32)},uSw:Do(Si/4),uPc:Do(Si),uB0:Do(Si),uB1:Do(Si),uClip:{value:new ee(0,0,0,1)},uProbe:{value:0},tPr:{value:null},tSh:{value:null},uShM:{value:new oe},uShP:{value:new ee(1/2048,1.6,8,0)},tPl:{value:null},uPl:{value:new ee},uPlM:{value:new oe},tMi:{value:null},uMi:{value:new ee},uMiOn:{value:0},uMiM:{value:new oe},tL0:{value:null},tD0:{value:null},tL1:{value:null},tD1:{value:null},uAtlas:{value:new Rt(1,1)},tScr:{value:null},uScr:{value:0},tEx:{value:null},uEnc:{value:0},uKey:{value:.3},uFilm:{value:new ee},uFilmT:{value:0},uFz:{value:-1},uFc:{value:new P},tTtl:{value:null}};var Dt,Fo={},ha,Es,Uo,No=[];var ad=n=>new oe().fromArray(n);async function od(n,t){return Dt=JSON.parse(new TextDecoder().decode(await Mr("scene.json",t))),Q.uAtlas.value.set(...Dt.atlas),Dt}function ld(n){Dt.kinds.forEach((t,e)=>{let i=Dt.avg[e],s=new So(new Uint8Array(t==="n"?[128,128,255,255]:t==="e"?[0,0,0,255]:[...i,t==="ca"?0:255]),1,1);s.colorSpace=t==="c"||t==="ca"||t==="e"?ln:"",s.needsUpdate=!0,Rs[e]={value:s}})}async function yh(n,t,e){let i=Dt["tex_"+n.tex],s=Dt["tn_"+n.tex],r=Array.from({length:s},()=>[]);for(let l of Dt.order)r[i[l][0]].push(l);let o=0,a=async()=>{for(;o<s;){let l=o++,c;for(let h=0;;h++)try{c=await Zi(await Mr(`tex_${n.tex}_${l}.png`,t));break}catch(u){if(h>2)throw u;await new Promise(f=>setTimeout(f,900*(h+1)))}for(let h of r[l]){let[,u,f]=i[h];try{let p=await createImageBitmap(new Blob([c.subarray(u,u+f)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),v=new Re(p),_=Dt.kinds[h];v.flipY=!1,v.wrapS=v.wrapT=vs,v.anisotropy=n.aniso,v.colorSpace=_==="c"||_==="ca"||_==="e"?ln:"",v.minFilter=Cn,v.premultiplyAlpha=!1,v.needsUpdate=!0,v.onUpdate=()=>{p.close(),v.onUpdate=null},e(h,v)}catch(p){console.warn("picture",h,p),e(h,null)}}}};await Promise.all([a(),a(),a()])}async function cd(n,t,e,i,s){let r=await Zi(n),o=[],a=0,l=0,c=0,h=0,u=g=>{g.b=a,a+=g.nv,g.nv>65535?(g.ib=c,c+=g.ni):(g.ib=l,l+=g.ni)};for(let g of Dt.meshes)u(g);for(let g in Dt.models)for(let T of Dt.models[g].p)u(T);let f=new Uint16Array(a*8),p=new Uint16Array(l),v=new Uint32Array(c),_=g=>Math.round(g/254*65535),m=g=>Math.round(((g<<16>>16)+2047)/4094*65535),d=(g,T)=>{let O=g.nv,U=g.b*8;for(let V=0;V<3;V++)ca(r,g.p[0],O,V,f,U+V,8);if(g.n[1]===1)for(let V=0;V<2;V++)$i(r,g.n[0],O,V,f,U+4+V,8,_);else for(let V=0;V<2;V++)ca(r,g.n[0],O,V,f,U+4+V,8,m);if(g.c!==void 0){let V=new Uint8Array(O*5);for(let B=0;B<5;B++)$i(r,g.c,O,B,V,B,5);for(let B=0;B<O;B++){let st=U+B*8;f[st+6]=V[B*5]|V[B*5+1]<<8,f[st+7]=V[B*5+2]|V[B*5+3]<<8,f[st+3]=V[B*5+4]}}else if(g.u){for(let V=0;V<2;V++)ca(r,g.u[0],O,V,f,U+6+V,8);for(let V=0;V<O;V++)f[U+V*8+3]=g.u[1]}td(r,g.i,g.ni,O>65535?v:p,g.ib);let k=0,$=0,H=0;for(let V=0;V<O;V++){let B=U+V*8;f[B]>k&&(k=f[B]),f[B+1]>$&&($=f[B+1]),f[B+2]>H&&(H=f[B+2])}g.sph=new xs(new P(k/2,$/2,H/2),Math.hypot(k,$,H)/2+1),g.dq=new oe().set(g.p[4],0,0,g.p[1],0,g.p[4],0,g.p[2],0,0,g.p[4],g.p[3],0,0,0,1)},E=0;for(let g of Dt.meshes)d(g),++E%200===0&&await s(.1+.2*E/Dt.meshes.length);for(let g in Dt.models)for(let T of Dt.models[g].p)d(T);await s(.4);let w=new Map;for(let g of Dt.meshes)g.l&&(g.lb=h,No.push([h,g.nv,g.l,g.gv!==void 0?g.gv:null,g.g||0]),h+=g.nv);for(let g of Dt.insts){let T=g.l[0].day[1],O=w.get(T);O||(O=[],Dt.models[g.id].p.forEach((U,k)=>{O.push(h),No.push([h,U.nv,g.l[k],null,g.g]),h+=U.nv}),w.set(T,O)),g.lb=O}Es=new gr(new Uint8Array(h*8),8),Uo=new gr(new Uint8Array(h*8),8),ha=new gr(f,8);for(let[g,T,O,U,k]of No){let $=Es.array;if(U===null)for(let H=0;H<T;H++)$[(g+H)*8+3]=k;else $i(r,U,T,0,$,g*8+3,8)}Fo.day=await Zi(t),await _h("day",Fo.day,Es.array),await s(.6),await _h("lamp",await Zi(e),Uo.array),await s(.75);let M=new Ae(p,1),C=new Ae(v,1),A=[new Wn(ha,4,0,!1)],R=(g,T)=>{let O=new In,U=g.b*8;if(O.setAttribute("aP",new Wn(ha,4,U,!1)),O.setAttribute("aN",new Wn(ha,2,U+4,!0)),O.setAttribute("aU",new Wn(ha,2,U+6,!1)),O.setIndex(g.nv>65535?C:M),O.setDrawRange(g.ib,g.ni),O.boundingSphere=g.sph,T!==void 0){let k=T*8;O.setAttribute("aE0",new Wn(Es,4,k,!0)),O.setAttribute("aD0",new Wn(Es,4,k+4,!0)),O.setAttribute("aE1",new Wn(Uo,4,k,!0)),O.setAttribute("aD1",new Wn(Uo,4,k+4,!0))}return O};for(let g=0;g<10;g++){let T=new ti;T.position.set(g===7?ua:0,g<6?g*rd:g===7?rd:0,g===7?fa:0),be.push(T),en.add(T),Dn.push({});for(let O of["base","upN","upS","upE","upW","upI","upP","ceil"]){let U=new ti;Dn[g][O]=U,T.add(U)}}Dt.dyns.forEach((g,T)=>{let O=new ti,U=ad(g.m);O.matrixAutoUpdate=!1,O.matrix.copy(U),Dn[g.level][g.part].add(O),Ji.push({...g,zone:g.g,g:O,M:U,inv:U.clone().invert()})});let F=(g,T,O,U,k)=>{g.matrixAutoUpdate=!1,U>=0?(g.matrix.copy(Ji[U].inv).multiply(k),Ji[U].g.add(g),g.userData.dyn=U):(g.matrix.copy(k),Dn[T][O].add(g)),g.userData.lv=T,g.userData.part=O,As.push(g)},b=g=>g.g??0;Dt.meshes.forEach((g,T)=>{let O;if(g.lm){O=R(g);let $=new Uint16Array(g.nv*2),H=new Uint8Array(g.nv*4);for(let V=0;V<2;V++)ca(r,g.lm[0],g.nv,V,$,V,2);for(let V=0;V<3;V++)$i(r,g.lm[1],g.nv,V,H,V,4);if(g.gv!==void 0)$i(r,g.gv,g.nv,0,H,3,4);else for(let V=0;V<g.nv;V++)H[V*4+3]=g.g||0;O.setAttribute("aL",new Ae($,2,!1)),O.setAttribute("aS",new Ae(H,4,!0))}else O=R(g,g.lb);let U=new qe(O,j_(g.mat,g.lv,!!g.lm,g.dyn>=0&&Dt.dyns[g.dyn].kind==="belt"));U.name=g.lv+"|"+g.part+"|"+g.mat,U.userData.o=T;let k=Dt.mats[g.mat].x;U.userData.cast=!(k.glass||k.glow||k.decal||g.mat==="roadline"||g.mat==="sheer"||g.lv>=8),U.userData.depth=[k.cloth?"thru":"solid",k.cloth||0],(k.glass||k.cloth>.4||k.decal)&&(U.renderOrder=k.glass?6:k.decal?1:5),F(U,g.lv,g.part,g.dyn,g.dq)}),Dt.insts.forEach((g,T)=>{let O=ad(g.m),U=Dt.models[g.id];U.p.forEach((k,$)=>{let H=U.m[k.mat],V=new qe(R(k,g.lb[$]),Q_(g.id,k.mat,H,g.lv,g.tint,g));V.name=g.id+":"+k.mat,V.userData.o=Dt.meshes.length+T,V.userData.inst=T,V.userData.cast=!(H.glass||H.glow)&&g.lv<8,V.userData.depth=H.cut?["cut",H.cut,H.c]:["solid",0],H.glass&&(V.renderOrder=6),F(V,g.lv,g.part,g.dyn??-1,O.clone().multiply(k.dq))})}),Dt.geoReady=!0,en.updateMatrixWorld(!0),await s(.9)}async function _h(n,t,e){let i=0;for(let[s,r,o]of No){let[a,l,c]=o[n],h=s*8,u=new Uint8Array(r*3);for(let f=0;f<3;f++)$i(t,l,r,f,u,f,3);for(let f=0;f<r;f++){let p=u[f*3],v=h+f*8;e[v]=p+u[f*3+1]&255,e[v+1]=p,e[v+2]=p+u[f*3+2]&255,e[v+7]=a}if(c>=0)for(let f=0;f<3;f++)$i(t,c,r,f,e,h+4+f,8);else for(let f=0;f<r;f++)e[h+f*8+4]=e[h+f*8+5]=128,e[h+f*8+6]=0;++i%300===0&&await 0}}async function hd(n,t){Fo[n]??=await Zi(t),await _h(n,Fo[n],Es.array),Es.needsUpdate=!0,Q.uSkyId.value=n==="eve"?1:0}var br=new Map,xh=new Map,Ts=n=>n===void 0||n<0?{value:null}:Rs[n];function ud(n,t,e={}){let i=new Xi({glslVersion:Wi,vertexShader:ed,fragmentShader:nd,defines:n,uniforms:{...Q,uTint:{value:new P(1,1,1)},uP:{value:new ee(1,0,1,1)},uGlow:{value:new P},uCut:{value:.5},uAlpha:{value:1},uSheen:{value:0},uCoat:{value:0},uLit:{value:0},uNRep:{value:1},uWind:{value:0},uOff:{value:new Rt},...t},side:"DS"in n?Rn:ei});return e.blend&&(i.transparent=!0,i.depthWrite=!1,i.blending=aa,i.blendSrc=ws,i.blendDst=rr,i.blendSrcAlpha=ws,i.blendDstAlpha=rr,i.defines.BLEND=1,e.off&&(i.polygonOffset=!0,i.polygonOffsetFactor=-2,i.polygonOffsetUnits=-4)),e.a2c&&(i.alphaToCoverage=!0),i}var K_=new Set(["marbleT","athang","marble","marbleB","marbleW","tileK","tileB","tileW","granite","graniteS","graniteX","planks","planks2","terra","skirt","tvstone"]);function j_(n,t,e,i){let s=n+"|"+t+"|"+(e?1:0)+(i?"|belt":"");if(br.has(s))return br.get(s);let r=Dt.mats[n],o=r.x,a={},l=vh(r.tint).multiplyScalar(r.k||1),c={uTint:{value:l},uP:{value:new ee(r.rough,r.metal,r.ns,1)},uFade:ni[t]};i&&(c.uOff=Mh),e&&(a.LMAP=1),r.c!==void 0&&(a.MAP=1,c.tC=Ts(r.c)),r.n!==void 0&&r.ns>0&&(a.NMAP=1,c.tN=Ts(r.n),r.nrep&&(c.uNRep={value:r.nrep})),r.r!==void 0&&(a.RMAP=1,c.tR=Ts(r.r)),K_.has(n)&&e&&(a.FLOORR=1),(o.double||o.cloth)&&(a.DS=1);let h={};o.cloth&&(a.CLOTH=1,c.uSheen={value:o.cloth*1.3},o.cloth>.4&&(h.blend=1,c.uAlpha={value:.86})),["fabTeal","fabRust","fabGold","fabNavy","fabOlive","fabWine","silkM","silkG","silkY"].includes(n)&&(c.uSheen={value:.5}),o.glass&&(a.GLASS=1,h.blend=1,c.uAlpha={value:o.glass*(n==="glassF"?1:.35)}),o.decal&&(a.DECAL=1,h.blend=1,h.off=1),o.mirror&&(a.MIRROR=1),o.screen&&(a.SCREEN=o.screen==="f"?2:1,c.uScr=Oo[t+"|"+o.screen]??={value:0}),o.glow&&(a.GLOW=1,c.uGlow={value:vh(o.glow).multiplyScalar(o.lum)},c.uLit={value:o.always?1:0}),o.night&&(a.NIGHTW=/018/.test(o.night)?1:2,c.uGlow=bh,c.uFt={value:r.ft/58});let u=ud(a,c,h);return u.name=n,br.set(s,u),u}var Oo={},Mh={value:new Rt},bh={value:new P};function Q_(n,t,e,i,s,r){let o=r?.dyn>=0||e.glow,a=n+"|"+t+"|"+i+"|"+(s||"")+(e.e>=0?"|"+(r.dyn??""):"");if(br.has(a))return br.get(a);let l={},c={},h={uFade:ni[i],uP:{value:new ee(e.rough??1,e.metal??0,e.ns??1,-1)},uTint:{value:new P(...e.color||e.tint||[1,1,1])}};s&&h.uTint.value.multiply(new P(...s));let u=e;e.tile&&(u=Dt.tiles[e.tile],h.uTint.value.multiplyScalar(u.k||1),h.uP.value.set(1,0,1,1)),e.plain?(l.VCOL=1,h.uP.value.set(1,1,0,1),e.coat&&(h.uCoat={value:1}),e.glow&&(l.GLOW=1,h.uGlow={value:new P(1,.78,.5).multiplyScalar(6)})):(u.c>=0&&(l.MAP=1,h.tC=Ts(u.c)),u.n>=0&&(l.NMAP=1,h.tN=Ts(u.n)),u.r>=0&&(l.RMAP=1,e.tile||(l.METMAP=1),h.tR=Ts(u.r)),u.e>=0&&(l.EMAP=1,h.tE=Ts(u.e),h.uGlow={value:new P(1,.8,.55).multiplyScalar(5)})),e.cut&&(l.CUT=1,l.DS=1,h.uCut={value:e.cut},c.a2c=1,/plant|leaf|leaves|tree|grass|weed|shrub|fern|cala|anth|pach|peri|tulsi|nettle|gazan|jaca|olive|foliage|twig/i.test(n+t)&&(l.LEAF=1,h.uSheen={value:.55},(i===4||i===6||i>=8)&&(h.uWind={value:.018}))),e.double&&(l.DS=1),e.spray&&(l.NOFLIP=1,l.LEAF=1,h.uSheen={value:.5},h.uWind={value:.11}),e.sheen&&(h.uSheen={value:.45}),e.glass&&(l.GLASS=1,l.DS=1,c.blend=1,h.uAlpha={value:.12});let f=ud(l,h,c);return f.name=n+":"+t,br.set(a,f),f}function fd([n,t,e]){let i=n+t+(e??"");if(xh.has(i))return xh.get(i);let s={},r={uCut:{value:t},uThru:{value:t}};n==="cut"&&(s.CUT=1,r.tC=Rs[e]),n==="thru"&&(s.THRU=1);let o=new Xi({glslVersion:Wi,vertexShader:id,fragmentShader:sd,defines:s,uniforms:r,side:Rn,colorWrite:!1});return xh.set(i,o),o}var Xt,Rh={day:new P,eve:new P,night:new P(.5,.62,-.28).normalize()},da=Math.PI/180,xd=(n,t,e)=>e.set(Math.cos(t*da)*Math.cos(n*da),Math.sin(t*da),Math.cos(t*da)*Math.sin(n*da));xd(31,46,Rh.day);xd(163,13,Rh.eve);var Ai=(n,t,e)=>new P(n,t,e),_d=new In;_d.setAttribute("position",new Ae(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var yd=new _s,ey=new pr(-1,1,1,-1,0,1),Ch=new qe(_d);Ch.frustumCulled=!1;yd.add(Ch);var ny="precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Ns=(n,t,e={})=>new Xi({glslVersion:Wi,vertexShader:ny,fragmentShader:`precision highp float;precision highp int;in vec2 v;layout(location=0) out vec4 o;
`+n,uniforms:t,depthTest:!1,depthWrite:!1,...e});function Ps(n,t,e){Ch.material=n,Xt.setRenderTarget(t||null,e),Xt.render(yd,ey)}var Is=(n,t,e={})=>new Mn(n,t,{type:qi,format:yn,depthBuffer:!1,minFilter:Xe,magFilter:Xe,generateMipmaps:!1,...e}),Cs={uSat:{value:1},tA:{value:null},tB:{value:null},uMix:{value:0},uSky:{value:Ai(1,1,1)},uSun:Q.uSunD,uDisc:{value:Ai()},uTime:Q.uTime,uGnd:{value:Ai()},uMoon:{value:0},tEx:Q.tEx,uEnc:Q.uEnc,uKey:Q.uKey},iy=`const float PI=3.14159265;uniform sampler2D tA,tB;uniform float uMix,uTime,uMoon;uniform vec3 uSky,uSun,uDisc,uGnd;uniform float uSat;in vec3 d;layout(location=0) out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 n=normalize(d);vec2 uv=vec2(atan(n.z,n.x)/(2.*PI)+.5,acos(clamp(n.y,-1.,1.))/PI*2.*(512./518.));vec2 u2=vec2(uv.x,clamp(uv.y,.002,.985));u2.x+=uTime*.00006;vec2 gx=vec2(dFdx(uv.x),dFdy(uv.x));gx-=round(gx);
vec3 a=textureGrad(tA,u2,vec2(gx.x,dFdx(uv.y)),vec2(gx.y,dFdy(uv.y))).rgb;a+=(h(gl_FragCoord.xy)-.5)/255.;a=max(a,0.);vec3 c=a*a*4.;c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uSat)*uSky;float s=max(dot(n,uSun),0.);
c+=uDisc*(smoothstep(.99994,.99998,s)*220.+pow(s,1800.)*3.+pow(s,120.)*.12+pow(s,9.)*.018);
if(uMoon>.5){float r=acos(min(1.,s))/.012;if(r<1.)c=mix(c,vec3(.9,.92,.85)*(.75+.25*h(floor(n.xz*900.)))*.9,smoothstep(1.,.9,r));}
c=mix(c,uGnd,smoothstep(.0,-.05,n.y));o=vec4(enc(c),1.);}`,sy=new Xi({glslVersion:Wi,side:tn,depthWrite:!1,uniforms:Cs,vertexShader:"precision highp float;"+mh+"uniform mat4 projectionMatrix,viewMatrix;in vec3 position;out vec3 d;void main(){enk();d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;
`+gh+iy}),va=new qe(new wo(10,48,32),sy);va.frustumCulled=!1;va.renderOrder=-10;va.matrixAutoUpdate=!1;var Sh={};async function Go(n){if(Sh[n])return Sh[n];let t=await fetch(new URL("sky_"+n+".webp",document.baseURI)),e=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),i=new Re(e);return i.flipY=!1,i.wrapS=vs,i.minFilter=Xe,i.generateMipmaps=!1,i.needsUpdate=!0,Sh[n]=i}var xa={day:{sky:"day",id:"day",k:1,t:[1,1,1],lamp:.55,sun:[4.6,4.25,3.7],sunI:1,dir:"day",sat:.8,pic:[2.3,2.7,2.45],disc:[30,28,24],fog:[.42,.47,.52],far:.0016,night:0,amb:.002,lo:7e-4},eve:{sky:"eve",id:"eve",k:.42,t:[1,.98,1.02],lamp:1,sun:[2.9,1.62,.72],sunI:.42,dir:"eve",pic:[.3,.3,.35],disc:[7,3.4,1.4],fog:[.1,.088,.098],far:.0026,night:.9,amb:.0014,lo:.001},night:{sky:"night",id:"day",k:.011,t:[.55,.75,1.25],lamp:1,sun:[.016,.02,.03],sunI:1,dir:"night",pic:[.028,.032,.042],disc:[.02,.022,.028],fog:[.004,.005,.008],far:.003,night:.9,amb:[.0026,.0031,.0042],lo:.0025}},Ds="day",_a=n=>{Q.uFar.value=xa[Ds].far*n};async function Ph(n){let t=xa[n];Ds=n;let e=await Go(t.sky);Cs.tA.value=e,Cs.uSky.value.set(...t.pic),Cs.uDisc.value.set(...t.disc),Cs.uGnd.value.set(...t.fog).multiplyScalar(.5),Cs.uMoon.value=n==="night"?1:0,Cs.uSat.value=t.sat||1,Q.uSunD.value.copy(Rh[t.dir]),Q.uSunC.value.set(...t.sun).multiplyScalar(t.sunI),Q.uSkyK.value.set(t.k,t.lamp),Q.uSkyT.value.set(...t.t),t.amb.length?Q.uAmb.value.set(...t.amb):Q.uAmb.value.setScalar(t.amb),Ei.uniforms.lo.value=t.lo,Q.uFog.value.set(...t.fog),Q.uFar.value=t.far,bh.value.set(1,1,1).multiplyScalar(t.night),Wo()}var Th=new _s;Th.matrixWorldAutoUpdate=!1;var dn=new pr(-60,60,60,-60,1,400),Ah,Ti,Md=[],bd=[],Zn={still:!0,moving:!0};function dd(n){let t=new Mn(n,n,{depthBuffer:!0,stencilBuffer:!1,minFilter:Ye,magFilter:Ye,generateMipmaps:!1});return t.depthTexture=new mr(n,n,xi),t.depthTexture.format=Gi,t}function Sd(n){Ah=dd(n.shadow),Ti=dd(n.shadow),Ti.depthTexture.compareFunction=Po,Ti.depthTexture.minFilter=Ti.depthTexture.magFilter=Xe,Q.tSh.value=Ti.depthTexture,Q.uShP.value.set(1/n.shadow,n.shadow>3e3?1.9:1.3,n.taps,1);for(let t of As)if(t.userData.cast){let e=new qe(t.geometry,fd(t.userData.depth));e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld=t.matrixWorld,e.frustumCulled=!0,e.userData.src=t,(t.userData.dyn>=0?Md:bd).push(e)}}function Wo(n=4,t=14,e=0){let i=Q.uSunD.value,s=i.y<.4;dn.left=s?-46:-72,dn.right=s?46:72,dn.top=s?46:62,dn.bottom=s?-40:-62,dn.position.set(n,t,e).addScaledVector(i,190),dn.up.set(0,1,0),dn.lookAt(n,t,e),dn.near=20,dn.far=380,dn.updateProjectionMatrix(),dn.updateMatrixWorld(!0),Q.uShM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(dn.projectionMatrix).multiply(dn.matrixWorldInverse),Zn.still=!0}function pd(n,t,e){Th.children=n,Xt.autoClear=!1,Xt.setRenderTarget(t),e&&Xt.clear(!0,!0,!1),Xt.render(Th,dn)}function wd(){if(!Zn.still&&!Zn.moving)return;let n=o=>o.filter(a=>{let l=a.userData.src;for(;l;l=l.parent)if(!l.visible&&!l.userData.pvs)return!1;return!0});Zn.still&&pd(n(bd),Ah,!0);let t=Xt.getContext(),e=Xt.properties;Xt.setRenderTarget(Ti);let i=e.get(Ah).__webglFramebuffer,s=e.get(Ti).__webglFramebuffer,r=Ti.width;t.bindFramebuffer(t.READ_FRAMEBUFFER,i),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,s),t.blitFramebuffer(0,0,r,r,0,0,r,r,t.DEPTH_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),Xt.state.bindFramebuffer(t.FRAMEBUFFER,null),Xt.setRenderTarget(null),pd(n(Md),Ti,!1),Zn.still=Zn.moving=!1,Xt.setRenderTarget(null)}var wh,wr,Er,ma,ry=0,Us=[];function Ed(n){ry=Dt.groups.length;let t={};for(let[e,i,s,r,o,a]of Dt.zones)t[i]=[e,s,r,o,a];Dt.groups.forEach((e,i)=>{let s=t[e];if(!s||e==="terr"){let v=e==="terr"?[6,45.5,2]:e==="lift"?[-4.1,15.6,-7.7]:[23,6,1.5];Q.uPc.value[i].set(...v,0),Q.uB0.value[i].set(0,0,0,0),Q.uB1.value[i].set(0,0,0,0),Us.push({i,g:e,c:v,box:0,dirty:1});return}let[r,o,a,l,c]=s,h=r*10,u={hall:[-3.3,5.4,.2],hall2:[-4.2,5.6,-4.3],hall3:[-4.2,5.6,-3.4],park:[2,5,2],dress:[-9.2,5.4,7.1],puja:[-8.4,4.6,-2],cabin:[-6.2,5.5,-2]}[e],f=u?[u[0],h+u[1],u[2]]:[(o+a)/2,h+5.4,(l+c)/2],p=["ver","bal","bal3","park"].includes(e);Q.uPc.value[i].set(...f,0),Q.uB0.value[i].set(o,h,l,0),Q.uB1.value[i].set(p?a+40:a,h+9.6,c,1),Us.push({i,g:e,c:f,box:1,dirty:1})}),wh=new sa(n.probe,{type:qi,generateMipmaps:!0,minFilter:Cn,depthBuffer:!0}),wr=Is(2048,1408),ma=new ia(.15,500,wh),ma.matrixAutoUpdate=!0,Er=Ns(`uniform samplerCube tCube;uniform float uR,uS,uN,uLod;vec3 octD(vec2 e){vec3 q=vec3(e.x,1.-abs(e.x)-abs(e.y),e.y);if(q.y<0.)q.xz=(1.-abs(q.zx))*vec2(q.x<0.?-1.:1.,q.z<0.?-1.:1.);return normalize(q);}
vec2 ham(float i,float n){uint b=uint(i);b=(b<<16u)|(b>>16u);b=((b&0x55555555u)<<1u)|((b&0xAAAAAAAAu)>>1u);b=((b&0x33333333u)<<2u)|((b&0xCCCCCCCCu)>>2u);b=((b&0x0F0F0F0Fu)<<4u)|((b&0xF0F0F0F0u)>>4u);b=((b&0x00FF00FFu)<<8u)|((b&0xFF00FF00u)>>8u);return vec2(i/n,float(b)*2.3283064365386963e-10);}
void main(){vec2 e=(v*uS-1.)/(uS-2.)*2.-1.;if(abs(e.x)>1.){e=vec2(sign(e.x)*2.-e.x,-e.y);}if(abs(e.y)>1.){e=vec2(-e.x,sign(e.y)*2.-e.y);}vec3 N=octD(e);if(uR<.001){o=vec4(min(textureLod(tCube,N,0.).rgb,vec3(60.)),1.);return;}
vec3 up=abs(N.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),T=normalize(cross(up,N)),B=cross(N,T);vec3 s=vec3(0.);float w=0.;float a=uR*uR;for(float i=0.;i<uN;i++){vec2 x=ham(i,uN);float ph=6.2831853*x.x,ct,st;if(uR>.99){ct=sqrt(1.-x.y);st=sqrt(x.y);vec3 L=T*cos(ph)*st+B*sin(ph)*st+N*ct;s+=min(textureLod(tCube,L,uLod).rgb,vec3(20.));w+=1.;}else{ct=sqrt((1.-x.y)/(1.+(a*a-1.)*x.y));st=sqrt(1.-ct*ct);vec3 H=T*cos(ph)*st+B*sin(ph)*st+N*ct,L=2.*dot(N,H)*H-N;float nl=dot(N,L);if(nl>0.){s+=min(textureLod(tCube,L,uLod).rgb,vec3(20.))*nl;w+=nl;}}}o=vec4(s/w,1.);}`,{tCube:{value:wh.texture},uR:{value:0},uS:{value:256},uN:{value:24},uLod:{value:0}})}var zo,Eh,Sr,Xo=new Te(78,16/9,.2,300);Xo.position.set(14.35,7.7,3.1);Xo.lookAt(24,2.4,-7);Xo.updateMatrixWorld(!0);function Td(n){zo||(zo=Is(480,270,{depthBuffer:!0,samples:2}),Eh=new Mn(480,270,{depthBuffer:!1}),Sr=Ns("uniform sampler2D t,i;uniform float k,n;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 c=texture(t,v).rgb*k;c=c/(c+.75);c=mix(vec3(dot(c,vec3(.33))),c,.8);c+=(h(v*vec2(480.,270.)+n)-.5)*.05;c*=.94+.06*sin(v.y*270.*3.14159);vec4 q=texture(i,vec2(v.x,1.-v.y));o=vec4(mix(sqrt(max(c,0.)),q.rgb,q.a),1.);}",{t:{value:null},i:{value:null},k:{value:1},n:{value:0}}),Q.tScr.value=Eh.texture);let t=ce.key,e=ce.on;ce.on=!0,ce.apply(ce.at(17.5,7.7,3));let i=Q.uPl.value.y,s=Q.uMiOn.value;Q.uPl.value.y=0,Q.uMiOn.value=0,Xt.setRenderTarget(zo),Xt.clear(!0,!0,!1),Xt.render(en,Xo),Q.uPl.value.y=i,Q.uMiOn.value=s,ce.on=e,ce.apply(t),Sr.uniforms.t.value=zo.texture,Sr.uniforms.i.value=n,Sr.uniforms.k.value=Ds==="day"?.9:Ds==="eve"?3:16,Sr.uniforms.n.value=Math.random()*90,Ps(Sr,Eh)}var ay=[[256,0,0],[128,1024,.1],[64,1280,.28],[32,1344,.55],[32,1376,1]];function qo(n,t){wd();let e=Q.uProbe.value;Q.uProbe.value=n.seen?1:0;let i=Q.uPl.value.y;Q.uPl.value.y=0;let s=ce.on,r=ce.key;ce.on=!0,ce.apply(ce.at(...n.c)),ma.position.set(...n.c),ma.updateMatrixWorld(!0),Xt.autoClear=!0,en.add(va),ma.update(Xt,en),Xt.autoClear=!1,ce.on=s,ce.apply(r);let o=Math.log2(t.probe);ay.forEach(([a,l,c],h)=>{let u=2048/a,f=n.i%u*a,p=l+Math.floor(n.i/u)*a;Er.uniforms.uR.value=c,Er.uniforms.uS.value=a,Er.uniforms.uN.value=c>.9?64:32,Er.uniforms.uLod.value=h===0?0:Math.max(0,o-Math.log2(a)+h*.4+.6),wr.viewport.set(f,p,a,a),wr.scissor.set(f,p,a,a),wr.scissorTest=!0,Ps(Er,wr)}),Q.tPr.value=wr.texture,Q.uPl.value.y=i,Q.uProbe.value=e,n.dirty=0,n.seen=1,Q.uPc.value[n.i].w=1}var ce={on:!1,key:null,B:null,nb:0,cells:null,init(n,t,e){this.cells=t,this.nb=e;let i=new Uint8Array(e);for(let s in t)if(s[0]==="f")for(let r=0;r<e;r++)i[r]|=n[t[s]*e+r];this.B=new Uint8Array(n.length+e),this.B.set(n),this.B.set(i,n.length),t.far=n.length/e},at(n,t,e){return n<17&&n>-15.4&&e>-10.4&&e<10.4?`h${Math.max(0,Math.min(10,Math.floor((t-2.4)/5)))},${Math.max(0,Math.min(7,Math.floor((n+15)/4)))},${Math.max(0,Math.min(4,Math.floor((e+10)/4)))}`:`s${Math.max(0,Math.min(4,Math.floor((n-15)/8)))},${Math.max(0,Math.min(29,Math.floor((e+120)/8)))}`},apply(n){if((!this.on||!this.B)&&(n=null),n===this.key)return;this.key=n;let t=n===null?void 0:this.cells[n];if(t===void 0){for(let s of As)s.visible=!0;return}let e=t*this.nb,i=this.B;for(let s of As){let r=s.userData.o;s.visible=s.userData.lv===7||(i[e+(r>>3)]>>(r&7)&1)===1,s.userData.pvs=1}}},ga,bn=[],pa=[],Bo=0,Ls,Ar,Rr=[1,1],wi,fn=new Te,Ad=`vec3 dec(vec3 c){return c/max(.004,1.-max(c.r,max(c.g,c.b))*.25);}
`,ko=Ns(Ad+`uniform sampler2D t_;uniform vec2 p;uniform float first;vec4 smp(vec2 q){vec4 c=texture(t_,q);return first>.5?vec4(dec(c.rgb),1.):c;}
#define texture(a,b) smp(b)
void main(){vec3 a=texture(t,v+p*vec2(-1,-1)).rgb+texture(t,v+p*vec2(1,-1)).rgb+texture(t,v+p*vec2(-1,1)).rgb+texture(t,v+p*vec2(1,1)).rgb;vec3 b=texture(t,v).rgb*4.;vec3 c=texture(t,v+p*vec2(-2,-2)).rgb+texture(t,v+p*vec2(2,-2)).rgb+texture(t,v+p*vec2(-2,2)).rgb+texture(t,v+p*vec2(2,2)).rgb;vec3 d=texture(t,v+p*vec2(0,-2)).rgb+texture(t,v+p*vec2(0,2)).rgb+texture(t,v+p*vec2(-2,0)).rgb+texture(t,v+p*vec2(2,0)).rgb;o=vec4(min((a*.125+b*.03125+c*.03125+d*.0625),vec3(40.)),1.);}`,{t_:{value:null},p:{value:new Rt},first:{value:0}}),Vo=Ns("uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 a=texture(t,v).rgb*4.+(texture(t,v+p*vec2(-1,0)).rgb+texture(t,v+p*vec2(1,0)).rgb+texture(t,v+p*vec2(0,-1)).rgb+texture(t,v+p*vec2(0,1)).rgb)*2.+texture(t,v+p*vec2(-1,-1)).rgb+texture(t,v+p*vec2(1,-1)).rgb+texture(t,v+p*vec2(-1,1)).rgb+texture(t,v+p*vec2(1,1)).rgb;o=vec4(a/16.*k,1.);}",{t:{value:null},p:{value:new Rt},k:{value:1}},{transparent:!0,blending:aa,blendSrc:ws,blendDst:ws}),Ei=Ns("uniform sampler2D t,q;uniform float dt,lo,hi,first,uKey;void main(){float s=0.,w=0.,kp=uKey/pow(max(texture(q,vec2(.5)).r,1e-4),.82);for(int y=0;y<9;y++)for(int x=0;x<9;x++){vec2 u=(vec2(x,y)+.5)/9.;float k=exp(-dot(u-vec2(.5,.45),u-vec2(.5,.45))*5.);float l=dot(texture(t,u).rgb,vec3(.2126,.7152,.0722))/kp;s+=log2(clamp(l,lo,hi)+1e-5)*k;w+=k;}float a=exp2(s/w),b=texture(q,vec2(.5)).r;if(!(b>0.)||first>.5)b=a;o=vec4(b*exp2(clamp(log2(a/b),-3.,3.)*(1.-exp(-dt*(a>b?2.6:1.5)))),0.,0.,1.);}",{t:{value:null},q:{value:null},dt:{value:.016},lo:{value:.004},hi:{value:3},first:{value:1},uKey:Q.uKey}),Tr=Ns(Ad+`uniform sampler2D t,b;uniform float uT,uB,uVig,uFadeB,uEv;uniform vec2 px;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){vec3 c=dec(texture(t,v).rgb);vec3 bl=texture(b,v).rgb;c=mix(c,bl,uB)*uEv;vec2 q=v-.5;c*=1.-dot(q,q)*uVig;c=film(c*1.7);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.09);c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)/160.;o=vec4(c*uFadeB,1.);}`,{t:{value:null},b:{value:null},uT:Q.uTime,uB:{value:.05},uVig:{value:.5},uFadeB:{value:1},uEv:{value:1},px:{value:new Rt}}),md=Ns("uniform float v0;void main(){o=vec4(v0,0.,0.,1.);}",{v0:{value:.1}}),xM=Tr.uniforms,Rd=Ei.uniforms;function Cd(n,t){return wi=t,Xt=new bo({canvas:n,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),Xt.autoClear=!1,Xt.info.autoReset=!1,Xt.outputColorSpace=Yi,pa=[0,1].map(()=>Is(1,1,{minFilter:Ye,magFilter:Ye})),en.add(va),Xt}var Pd=()=>{Rr=[0,0]};function Id(n,t,e){Xt.setPixelRatio(1);let i=Math.max(2,Math.round(n*e)),s=Math.max(2,Math.round(t*e));if(Rr[0]===i&&Rr[1]===s)return;Rr=[i,s],Xt.setSize(i,s,!1);for(let a of[ga,Ls,Ar,...bn])a?.dispose();ga=Is(i,s,{depthBuffer:!0,samples:wi.msaa}),bn=[];let r=i,o=s;for(let a=0;a<6;a++)r=Math.max(2,r>>1),o=Math.max(2,o>>1),bn.push(Is(r,o));wi.planar?(Ls=Is(i>>1,s>>1,{depthBuffer:!0,generateMipmaps:!0,minFilter:Cn}),Q.tPl.value=Ls.texture):Ls=null,wi.mirror?(Ar=Is(wi.mirror,wi.mirror,{depthBuffer:!0,samples:Math.min(4,wi.msaa)}),Q.tMi.value=Ar.texture):Ar=null}var _M=new _n,Ki=Ai(),oy=Ai(),Ho=Ai(),gd=Ai();function vd(n,t,e,i,s,r){Ki.copy(t),Ho.subVectors(e,n.position),Ho.reflect(Ki).negate(),Ho.add(e);let o=Ai(0,0,-1).applyQuaternion(n.getWorldQuaternion(new un)).add(n.position);gd.subVectors(e,o).reflect(Ki).negate().add(e),fn.position.copy(Ho),fn.up.set(0,1,0).applyQuaternion(n.getWorldQuaternion(new un)).reflect(Ki),fn.lookAt(gd),fn.near=.1,fn.far=400,fn.updateMatrix(),fn.updateMatrixWorld(!0),fn.projectionMatrix.copy(n.projectionMatrix),fn.projectionMatrixInverse.copy(n.projectionMatrixInverse),fn.matrixWorldInverse.copy(fn.matrixWorld).invert(),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(fn.projectionMatrix).multiply(fn.matrixWorldInverse),Q.uClip.value.set(Ki.x,Ki.y,Ki.z,-e.dot(Ki)+r);let a=Q.uPl.value.y,l=Q.uMiOn.value,c=Q.uShP.value.z,h=Q.tPl.value,u=Q.tMi.value;Q.tPl.value=Q.tMi.value=null,Q.uPl.value.y=0,Q.uMiOn.value=0,Q.uShP.value.z=4,Xt.setRenderTarget(i),Xt.clear(!0,!0,!1),Xt.render(en,fn),Q.uPl.value.y=a,Q.uMiOn.value=l,Q.uShP.value.z=c,Q.tPl.value=h,Q.tMi.value=u,Q.uClip.value.set(0,0,0,1)}function Yo(n,t,e={}){if(Xt.info.reset(),wd(),e.probe&&qo(e.probe,wi),e.plane!==void 0&&Ls?(Q.uPl.value.set(e.plane,0,Math.log2(Ls.width/24),0),vd(n,Ai(0,1,0),oy.set(n.position.x,e.plane,n.position.z),Ls,Q.uPlM.value,.01),Q.uPl.value.y=1):Q.uPl.value.y=0,e.mirror&&Ar){let s=e.mirror;vd(n,s.n,s.c,Ar,Q.uMiM.value,-.02),Q.uMi.value.set(s.n.x,s.n.y,s.n.z,s.c.dot(s.n)),Q.uMiOn.value=1}else Q.uMiOn.value=0;let i=()=>{Q.tEx.value=pa[Bo].texture,Q.uEnc.value=1,Xt.setRenderTarget(ga),Xt.clear(!0,!0,!1),Xt.render(en,n),Q.uEnc.value=0;let s=ga.texture,r=Rr[0],o=Rr[1];bn.forEach((a,l)=>{ko.uniforms.first.value=l?0:1,ko.uniforms.t_.value=s,ko.uniforms.p.value.set(1/r,1/o),Ps(ko,a),s=a.texture,r=a.width,o=a.height}),Ei.uniforms.t.value=bn[bn.length-1].texture,Ei.uniforms.q.value=pa[Bo].texture,Ei.uniforms.dt.value=t,Bo^=1,Ps(Ei,pa[Bo])};if(Ei.uniforms.first.value){for(let s=0;s<2;s++){if(md.uniforms.v0.value=s?0:Ds==="day"?.3:.08,!s)for(let r of pa)Ps(md,r);i()}Ei.uniforms.first.value=0}if(i(),wi.bloom){for(let s=bn.length-1;s>0;s--)Vo.uniforms.t.value=bn[s].texture,Vo.uniforms.p.value.set(1/bn[s].width,1/bn[s].height),Vo.uniforms.k.value=1,Ps(Vo,bn[s-1]);Tr.uniforms.uB.value=.045/bn.length}else Tr.uniforms.uB.value=0;Tr.uniforms.t.value=ga.texture,Tr.uniforms.b.value=bn[0].texture,Ps(Tr,null)}var Cr=()=>{Ei.uniforms.first.value=1};function Pr(n,t){let e=n.m[12],i=n.m[14];if(n.kind==="door")return{px:e,pz:i,rot:n.open*t,tx:0,tz:0};if(n.kind==="slide")return{px:e,pz:i,rot:0,tx:n.by[0]*t,tz:n.by[2]*t};if(n.kind==="fold"){let s=1.42*t,r=Math.cos(s),o=Math.sin(s),a=n.k&1,l=i-n.d*n.k*n.w;return{px:e,pz:i,rot:(a?1:-1)*n.d*s,tx:a?-n.w*o:0,tz:l+n.d*n.k*n.w*r-i}}return null}var Ze={x:-4.1,z:-7.9,x0:-5.6,x1:-2.6,z0:-9.4,z1:-6.4,face:-6.1,a:-4.63,b:-2.83},Ih=-.5,Dh=-1.05,ly=(n,t)=>t<-118||t>118||n<15||n>51?null:n<19.6?t>-9.5&&t<2.4&&n<18?.02-.52*(n-15)/3:Ih:n<20.15?t>-10.5&&t<2.5?-.77:Ih+.03:n<45.85?Dh:Ih,Lh=(n,t,e,i=0)=>{let s=0;for(let r=0;r<n.length;r++){let[o,a]=n[r],[l,c]=n[(r+1)%n.length],h=Math.hypot(l-o,c-a)||1,u=((l-o)*(e-a)-(c-a)*(t-o))/h;if(!(Math.abs(u)<=i)){if(!s)s=Math.sign(u);else if(Math.sign(u)!==s)return!1}}return!0},Zo=class{constructor(t){this.J=t;let e=i=>i<6?i*10:0;this.solids=t.solids.filter(i=>i.lv!==7).map(i=>({c0:i.c[0],c2:i.c[2],x:i.c[0],z:i.c[2],hx:i.h[0],hz:i.h[2],y0:e(i.lv)+i.c[1]-i.h[1],y1:e(i.lv)+i.c[1]+i.h[1],ry0:i.ry,ry:i.ry,cs:Math.cos(i.ry),sn:Math.sin(i.ry),dyn:i.dyn??-1,off:!1,low:i.low,lv:i.lv})),this.floors=t.floors.filter(i=>i.lv<6).map(i=>({r:i.r,y:i.lv*10,m:i.m,lv:i.lv})),this.treads=t.treads.map(i=>({p:i.p,y:i.lv*10+i.y,lv:i.lv})),this.lift={y:10,open:{1:0,2:0,3:0}},this.B={};for(let i of this.solids)i.dyn>=0&&(this.B[i.dyn]??=[]).push(i)}pose(t,e,i,s,r=0,o=0,a=!1){for(let l of this.B[t]||[]){let c=l.c0-e,h=l.c2-i,u=Math.cos(s),f=Math.sin(s);l.x=e+c*u+h*f+r,l.z=i-c*f+h*u+o,l.ry=l.ry0+s,l.cs=Math.cos(l.ry),l.sn=Math.sin(l.ry),l.off=a}}ground(t,e,i,s=.86){let r=-99,o="paver",a=(c,h)=>{c<=i+s&&c>r&&(r=c,o=h)};for(let c of this.floors)c.y<=i+s&&c.y>r&&t>=c.r[0]&&t<=c.r[1]&&e>=c.r[2]&&e<=c.r[3]&&a(c.y,c.m);for(let c of this.treads)c.y<=i+s&&c.y>r&&Lh(c.p,t,e,.02)&&a(c.y,"graniteS");let l=ly(t,e);l!==null&&a(l,t>20.1&&t<45.9?"asphalt":"foot");for(let c of this.solids)c.low&&c.y1<=i+s&&c.y1>r&&this.dist(c,t,e)<=0&&a(c.y1,"rubber");return t>Ze.x0&&t<Ze.x1&&e>Ze.z0&&e<Ze.face&&Math.abs(this.lift.y-i)<s+.4&&a(this.lift.y,"marble"),r<-90?null:{y:r,m:o}}dist(t,e,i){let s=e-t.x,r=i-t.z,o=s*t.cs-r*t.sn,a=s*t.sn+r*t.cs,l=Math.abs(o)-t.hx,c=Math.abs(a)-t.hz;return l>0||c>0?Math.hypot(Math.max(l,0),Math.max(c,0)):Math.max(l,c)}push(t,e,i){for(let s=0;s<4;s++){let r=!1;for(let o of this.solids){if(o.off||o.y1<i+(o.low?9:.86)||o.y0>i+5.7)continue;let a=t.x-o.x,l=t.z-o.z;if(Math.abs(a)+Math.abs(l)>o.hx+o.hz+e+1)continue;let c=a*o.cs-l*o.sn,h=a*o.sn+l*o.cs,u=Math.max(-o.hx,Math.min(o.hx,c)),f=Math.max(-o.hz,Math.min(o.hz,h)),p=c-u,v=h-f,_=Math.hypot(p,v),m;if(!(_>=e)){if(_>1e-5)m=(e-_)/_,p*=m,v*=m;else{let d=o.hx-Math.abs(c),E=o.hz-Math.abs(h);d<E?(p=(d+e)*(c<0?-1:1),v=0):(v=(E+e)*(h<0?-1:1),p=0)}t.x+=p*o.cs+v*o.sn,t.z+=-p*o.sn+v*o.cs,r=!0}}if(!r)return}}over(t,e,i){let s=99;for(let r of this.treads)r.y>i+2.3&&r.y-.85<i+s&&r.y<i+9&&Lh(r.p,t,e,.05)&&(s=r.y-.85-i);for(let r of this.floors)r.y>i+2.3&&r.y-.5<i+s&&t>r.r[0]&&t<r.r[1]&&e>r.r[2]&&e<r.r[3]&&(s=r.y-.5-i);return s}low(t,e,i){return this.over(t,e,i)<4.55}wall(t,e,i){for(let s of this.treads)if(s.y>i+.86&&s.y<=i+2.3&&Lh(s.p,t,e,0))return!0;return!1}stand(t,e,i){let s=this.ground(t,e,i);if(!s||s.y<i-1.36||this.wall(t,e,i))return null;let r=s.y;for(let o=0;o<8;o++){let a=o*Math.PI/4,l=t+Math.cos(a)*.36,c=e+Math.sin(a)*.36;if(this.low(l,c,r))return null;let h=this.ground(l,c,r,1.75);if(!h||h.y<r-1.36-.35)return null}return s}shaft(t,e,i){let s=Ze,r=Math.round((i-.2)/10);if(i<9||i>39||t.z>s.face+.6||t.x<s.x0-.6||t.x>s.x1+.6){e.inLift=!1;return}let o=(this.lift.open[r]||0)>.75&&Math.abs(this.lift.y-r*10)<.06&&Math.abs(i-this.lift.y)<.5,a=o&&t.x>s.a+.42&&t.x<s.b-.42,l=(c,h,u)=>Math.min(u,Math.max(h,c));if(e.inLift){t.x=l(t.x,s.x0+.62,s.x1-.62),t.z=Math.max(t.z,s.z0+.66),a?t.z>s.z1-.3&&(t.x=l(t.x,s.a+.5,s.b-.5),t.z>s.face+.35&&(e.inLift=!1)):t.z=Math.min(t.z,s.z1-.62);return}if(t.x>s.x0&&t.x<s.x1&&t.z<s.face+.5){if(a){t.z<s.z1-.35&&(e.inLift=!0);return}t.z=s.face+.5}}atLift(t){return t.inLift&&t.z<Ze.z1-.45?2:t.x>Ze.a-.4&&t.x<Ze.b+.4&&t.z>Ze.z1-.7&&t.z<Ze.face+.75?1:0}},$o=class{constructor(t){this.W=t,this.x=22,this.z=2,this.feet=Dh,this.y=Dh,this.vx=this.vz=0,this.inLift=!1,this.walked=0,this.m="asphalt",this.moving=0}put(t,e,i){this.x=t,this.z=e;let s=this.W.ground(t,e,i+.3);this.feet=this.y=s?s.y:i,this.vx=this.vz=0,this.inLift=i>9&&t>Ze.x0&&t<Ze.x1&&e>Ze.z0&&e<Ze.z1-.3}step(t,e,i){let s=1-Math.exp(-t*11);this.vx+=(e-this.vx)*s,this.vz+=(i-this.vz)*s;let r=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.16)),o=this.W,a=this.x,l=this.z;for(let u=0;u<r;u++){let f=this.vx*t/r,p=this.vz*t/r;for(let[v,_]of[[f,p],[f,0],[0,p]]){if(!v&&!_&&(f||p))continue;let m={x:this.x+v,z:this.z+_};if(o.push(m,.5,this.feet),o.shaft(m,this,this.feet),Math.hypot(m.x-this.x,m.z-this.z)>.5)continue;let d=o.stand(m.x,m.z,this.feet);if(d){this.x=m.x,this.z=m.z,this.feet=d.y,this.m=d.m;break}}}let c=Math.hypot(this.x-a,this.z-l);this.moving=c/Math.max(t,1e-4),this.walked+=c,this.inLift&&(this.feet=o.lift.y);let h=this.feet-this.y;this.inLift&&Math.abs(h)<.4?this.y=this.feet:this.y+=h*(1-Math.exp(-t*(Math.abs(h)>1.4?30:11))),Math.abs(this.feet-this.y)<.002&&(this.y=this.feet)}};var ft=null,ji,jo,Ko,Dd=new Map,ya=!0;function Ci(){if(ft){ft.resume?.();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ft=new n,ji=ft.createGain(),ji.gain.value=ya?.8:0;let t=ft.createDynamicsCompressor();ji.connect(t),t.connect(ft.destination);let e=ft.sampleRate*2;jo=ft.createBuffer(1,e,ft.sampleRate);let i=jo.getChannelData(0);for(let o=0;o<e;o++)i[o]=Math.random()*2-1;let s=ft.createBuffer(2,ft.sampleRate*.9,ft.sampleRate);for(let o=0;o<2;o++){let a=s.getChannelData(o);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*(1-l/a.length)**4}Ko=ft.createConvolver(),Ko.buffer=s;let r=ft.createGain();r.gain.value=.22,Ko.connect(r),r.connect(ji)}function Ud(n){ya=!n,ji&&ji.gain.setTargetAtTime(n?0:.8,ft.currentTime,.05)}var $e=(n,t=0,e=1)=>{let i=ft.createGain();i.gain.value=n;let s=ft.createStereoPanner?ft.createStereoPanner():null;return s?(s.pan.value=Math.max(-1,Math.min(1,t)),i.connect(s),s.connect(ji),e&&s.connect(Ko)):i.connect(ji),i},Ce=(n,t,e,i,s,r,o,a=.003,l=null)=>{let c=ft.createBufferSource();c.buffer=jo,c.loop=!0;let h=ft.createBiquadFilter();h.type=t,h.frequency.setValueAtTime(e,r),l&&h.frequency.exponentialRampToValueAtTime(l,r+o),h.Q.value=i;let u=ft.createGain();u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(s,r+a),u.gain.exponentialRampToValueAtTime(4e-4,r+o),c.connect(h),h.connect(u),u.connect(n),c.start(r,Math.random()*1.5),c.stop(r+o+.05)},nn=(n,t,e,i,s,r="sine",o=null,a=.004)=>{let l=ft.createOscillator();l.type=r,l.frequency.setValueAtTime(t,i),o&&l.frequency.exponentialRampToValueAtTime(o,i+s);let c=ft.createGain();c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(e,i+a),c.gain.exponentialRampToValueAtTime(4e-4,i+s),l.connect(c),c.connect(n),l.start(i),l.stop(i+s+.05)},cy=/marble|tile|granite|traver/,hy=/plank|teak|oak/,uy=/rug|carpet|grass|hay|soil|rubber/,fy={step(n,t){let e=ft.currentTime,i=$e(t?.5:.32,(Math.random()-.5)*.2,n==="asphalt"||n==="foot"?0:1),s=.9+Math.random()*.2;uy.test(n)?Ce(i,"lowpass",420*s,.6,.5,e,.13,.012):hy.test(n)?(Ce(i,"lowpass",700*s,.8,.6,e,.09),nn(i,120*s,.5,e,.08,"sine",70)):cy.test(n)?(Ce(i,"bandpass",1500*s,.7,.55,e,.06),nn(i,170*s,.35,e,.05,"sine",90),Ce(i,"highpass",3600,.5,.12,e+.035,.05)):(Ce(i,"bandpass",900*s,.5,.5,e,.09,.006),Ce(i,"highpass",2600,.4,.1,e+.02,.08))},door(n,t){let e=ft.currentTime,i=$e(.55,n);if(t){Ce(i,"bandpass",2300,3,.5,e,.04),Ce(i,"bandpass",1300,4,.4,e+.06,.05);for(let s=0;s<5;s++)nn(i,300+Math.random()*160,.018,e+.18+s*.11,.1,"sawtooth",240+Math.random()*90)}else Ce(i,"lowpass",240,1,1,e+.5,.2),Ce(i,"bandpass",1900,3,.5,e+.52,.05)},gate(n){let t=ft.currentTime,e=$e(.7,n,0);for(let i=0;i<9;i++)Ce(e,"bandpass",900+Math.random()*1500,6,.28,t+i*.26+Math.random()*.1,.12),nn(e,140+Math.random()*60,.07,t+i*.26,.2,"triangle",110);Ce(e,"lowpass",260,1,.8,t+2.5,.3)},click(n){let t=ft.currentTime,e=$e(.5,n);Ce(e,"bandpass",3200,2,.6,t,.018),Ce(e,"bandpass",1500,2,.4,t+.012,.025)},bell(n,t=1180){let e=ft.currentTime,i=$e(.42,n);for(let[s,r,o]of[[1,.5,3.2],[2.01,.3,2.3],[2.98,.2,1.6],[4.1,.14,1],[5.4,.1,.7]])nn(i,t*s,r,e,o,"sine",null,.002);Ce(i,"highpass",5e3,.5,.2,e,.03)},ding(){let n=ft.currentTime,t=$e(.3);nn(t,880,.5,n,1.1),nn(t,1320,.22,n,.8),nn(t,698,.5,n+.28,1.3)},horn(n){let t=ft.currentTime,e=$e(.35,n,0);for(let i of[0,.22])nn(e,415,.35,t+i,.15,"square",null,.01),nn(e,520,.3,t+i,.15,"square",null,.01)},chirp(n){let t=ft.currentTime,e=$e(.35,n,0);nn(e,2100,.4,t,.09,"square"),nn(e,2100,.4,t+.16,.09,"square")},moo(n,t){let e=ft.currentTime,i=$e(.7,n),s=t?1.7:1,r=t?1.1:1.9,o=ft.createBiquadFilter(),a=ft.createBiquadFilter(),l=ft.createGain(),c=ft.createOscillator(),h=ft.createOscillator();c.type="sawtooth",h.type="triangle";for(let[u,f]of[[c,1],[h,.5]])u.frequency.setValueAtTime(118*s*f,e),u.frequency.linearRampToValueAtTime(152*s*f,e+r*.35),u.frequency.linearRampToValueAtTime(104*s*f,e+r),u.connect(o),u.start(e),u.stop(e+r+.1);o.type="lowpass",o.Q.value=3,o.frequency.setValueAtTime(230,e),o.frequency.linearRampToValueAtTime(720*s,e+r*.4),o.frequency.linearRampToValueAtTime(300,e+r),a.type="peaking",a.frequency.value=380*s,a.gain.value=9,o.connect(a),a.connect(l),l.connect(i),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(.42,e+.18),l.gain.setValueAtTime(.42,e+r*.7),l.gain.linearRampToValueAtTime(0,e+r)},punch(){let n=ft.currentTime,t=$e(.8);Ce(t,"lowpass",320,1,1,n,.12),nn(t,95,.8,n,.16,"sine",48)},ball(){let n=ft.currentTime,t=$e(.6);nn(t,130,.7,n,.2,"sine",80)},sit(){let n=ft.currentTime,t=$e(.35);Ce(t,"lowpass",520,.5,.5,n,.28,.06)},spark(){let n=ft.currentTime,t=$e(.4);for(let e=0;e<3;e++)Ce(t,"highpass",4e3,1,.5,n+e*.09,.02);Ce(t,"lowpass",500,.7,.7,n+.3,.35,.05)}},Me=(n,...t)=>{if(ft&&ya&&ft.state==="running")try{fy[n](...t)}catch{}},dy={water(n){Ve(n,"bandpass",1500,.6,.5),Ve(n,"highpass",4200,.5,.16)},shower(n){Ve(n,"highpass",2200,.3,.4),Ve(n,"bandpass",900,.5,.25)},fan(n){Ve(n,"lowpass",260,.6,.7,5.2,.25)},ac(n){Ve(n,"lowpass",420,.4,.4),Ri(n,100,.03)},gas(n){Ve(n,"lowpass",600,.5,.35)},belt(n){Ve(n,"lowpass",330,.8,.6,3,.3),Ri(n,82,.06)},wash(n){Ve(n,"lowpass",300,.8,.8,.7,.8),Ri(n,60,.05)},lift(n){Ri(n,92,.1),Ri(n,184,.04),Ve(n,"lowpass",300,.7,.25)},crank(n){Ve(n,"bandpass",820,1.4,.3,2.4,.5),Ve(n,"highpass",3200,.6,.05,9.5,.8)},film(n){for(let[t,e]of[[65.4,.05],[65.7,.045],[130.8,.03],[131.3,.026],[196.2,.014],[196.6,.012]])Ri(n,t,e);Ve(n,"lowpass",340,.5,.1,.07,.8),Ve(n,"bandpass",1100,.6,.025,.11,.9)},tv(n){Ve(n,"bandpass",700,1.2,.16,3.4,.9),Ve(n,"bandpass",1500,2,.06,5.3,.9),Ri(n,196,.012),Ri(n,246.9,.01),Ri(n,293.7,.01)},street(n){Ve(n,"lowpass",220,.4,.8,.11,.5),Ve(n,"bandpass",700,.4,.07,.07,.8)},night(n){for(let t of[4100,4550]){let e=ft.createOscillator(),i=ft.createGain(),s=ft.createOscillator(),r=ft.createGain();e.frequency.value=t,s.type="square",s.frequency.value=9+(t-4100)/200,r.gain.value=.006,i.gain.value=.006,s.connect(r),r.connect(i.gain),e.connect(i),i.connect(n),e.start(),s.start()}Ve(n,"lowpass",200,.4,.35,.09,.5)}};function Ve(n,t,e,i,s,r=0,o=0){let a=ft.createBufferSource();a.buffer=jo,a.loop=!0;let l=ft.createBiquadFilter();l.type=t,l.frequency.value=e,l.Q.value=i;let c=ft.createGain();if(c.gain.value=s,a.connect(l),l.connect(c),c.connect(n),a.start(0,Math.random()),r){let h=ft.createOscillator(),u=ft.createGain();h.frequency.value=r,u.gain.value=s*o,h.connect(u),u.connect(c.gain),h.start()}}function Ri(n,t,e){let i=ft.createOscillator(),s=ft.createGain();i.type="triangle",i.frequency.value=t,s.gain.value=e,i.connect(s),s.connect(n),i.start()}function Un(n,t,e,i=0){if(!ft||ft.state!=="running")return;let s=Dd.get(n);if(!s){if(e<.004)return;let r=$e(0,i,t!=="street"&&t!=="night");dy[t](r),s={g:r,v:0},Dd.set(n,s)}Math.abs(s.v-e)>.004&&(s.v=e,s.g.gain.setTargetAtTime(e,ft.currentTime,.12))}var py={d:5/6,S:1,R:9/8,G:5/4,P:3/2,D:5/3,s:2,r:9/4,g:5/2},Jo="10G2.2 12.2R.8 13S3 17S.8 17.8R.8 18.6G1.2 19.8P3.2 24D1.4 25.4P.9 26.3G1.2 27.5R1 28.5S3.2 33P1.6 34.6D1.2 35.8s4 41s.9 41.9D.9 42.8P1.1 43.9G1.1 45P3 49.5D1.2 50.7s1.2 51.9r1.4 53.3s4 59g1.6 60.6r1 61.6s1.2 62.8D1.4 64.2P3.4 69G1 70P1 71D1.3 72.3s4.2 78D1.1 79.1P1.1 80.2G1.2 81.4R1.2 82.6G3.2 87R1.2 88.2S1.2 89.4d1.4 90.8S5".split(" ").map(n=>{let t=/^([\d.]+)([A-Za-z])([\d.]+)$/.exec(n);return[+t[1],261.63*py[t[2]],+t[3]]});function my(n,t,e,i){let s=ft.currentTime+.02,r=ft.createGain(),o=ft.createOscillator(),a=ft.createGain();r.gain.setValueAtTime(0,s),r.gain.linearRampToValueAtTime(.3,s+.14),r.gain.setTargetAtTime(.22,s+.3,.4),r.gain.setTargetAtTime(0,s+i-.12,.13),r.connect(n),o.frequency.value=4.8,a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(t*.007,s+Math.min(i,.9)),o.connect(a),o.start(s),o.stop(s+i+.8);for(let[l,c,h]of[[1,1,"sine"],[2,.13,"sine"],[3,.05,"triangle"]]){let u=ft.createOscillator(),f=ft.createGain();u.type=h,f.gain.value=c,u.frequency.setValueAtTime(e*l,s),u.frequency.exponentialRampToValueAtTime(t*l,s+.1),a.connect(u.frequency),u.connect(f),f.connect(r),u.start(s),u.stop(s+i+.8)}Ce(n,"bandpass",t*2.1,2.5,.045,s,i,.08)}function Nd(n,t,e,i=0){if(!(!ft||!ya||ft.state!=="running"||e<.004||t<=n)){for(let s=Math.ceil(n/1.15);s*1.15<t;s++){let r=[196.2,261.63,261.63,130.8][s%4],o=ft.currentTime,a=$e(e*.16,i);for(let l=1;l<8;l++)nn(a,r*l*1.0007**l,.5/l**.8,o,3.6/l**.55,"sine",null,.006+l*.004)}Jo.forEach(([s,r,o],a)=>{s>=n&&s<t&&my($e(e*.5,i),r,a&&s-Jo[a-1][0]-Jo[a-1][2]<.2?Jo[a-1][1]:r*.985,o)})}}var Uh=4;function Fd(n,t){if(!ft||!ya||ft.state!=="running"||(Uh-=n,Uh>0))return;Uh=2+Math.random()*7;let e=ft.currentTime,i=$e(t,Math.random()*1.6-.8,0),s=2300+Math.random()*1900,r=2+Math.floor(Math.random()*5);for(let o=0;o<r;o++)nn(i,s*(1+Math.random()*.12),.16,e+o*(.11+Math.random()*.05),.09,"sine",s*(.8+Math.random()*.5),.01)}var cn=new oe,Ma=new oe,Lr=n=>n*n*(3-2*n),Pi=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Z={door:{},gate:{t:0,go:0},lamp:{},sw:{},fan:{},tv:{},ac:{},tap:{},hob:{},puja:{},run:!1,wash:!1,film:{on:!1,t:0,was:!0},car:0,sit:null,bag:{a:0,v:0},jhula:{a:0,v:0},ball:{x:0,z:0,vx:0,vz:0,y:0,vy:0},lift:{y:10,v:0,at:1,to:null,door:0,phase:"shut",wait:0,queue:null}},sn,Fs=[],Vd=()=>{},si={x:0,y:0,z:0,r:[1,0]};var Nh={},Pe={},Sn=n=>Ji.filter(t=>t.kind===n);var zd={v:0};function Hd(n,t){sn=n,Vd=t,Dt.groups.forEach(r=>{Z.lamp[r]=!0,Z.sw[r]=1}),Fs=Dt.uses.map((r,o)=>({...r,i:o,wy:r.lv<6?r.lv*10:0,cs:Math.cos(r.ry),sn:Math.sin(r.ry)}));let e=(r,o)=>Sn(o).filter(a=>a.level===r.lv).map(a=>({d:a,q:Math.hypot(a.m[12]-r.c[0],a.m[14]-r.c[2])})).sort((a,l)=>a.q-l.q);for(let r of Fs)r.kind==="tap"&&(r.t=e(r,r.label==="shower"?"shower":"water")[0]?.d),r.kind==="hob"&&(r.t=e(r,"burner")[0]?.d),r.kind==="puja"&&(r.fl=e(r,"flame").filter(o=>o.q<4.6).map(o=>o.d));let i=new Set(Fs.flatMap(r=>r.fl||[]).map(r=>r.id));for(let r of Sn("flame"))r.free=!i.has(r.id);for(let r of Fs)r.kind==="puja"&&(Z.puja[r.i]=!0);for(let r of["water","shower","burner"])for(let o of Sn(r))o.g.visible=!1;for(let r of As)r.userData.inst!==void 0&&(Nh[r.userData.inst]??=[]).push(r);let s=r=>Dt.insts.map((o,a)=>({I:o,k:a})).filter(o=>o.I.id===r);Pe.ball=s("fitball").map(r=>Nh[r.k]).flat(),Pe.cows=s("bull").filter(r=>r.I.lv===0).map(r=>Nh[r.k]);for(let r of[...Pe.ball||[],...Pe.cows.flat()])r.userData.home=r.matrix.clone();for(let r of Ji){let o=Pr(r,0);o&&sn.pose(r.id,o.px,o.pz,o.rot,o.tx,o.tz)}Fh(10)}var Qo=["ext","ver","bal","bal3","terr"],zh=n=>{for(let t of Qo)Z.lamp[t]=n},ii=(n,t)=>{n.g.matrix.copy(n.M).multiply(t),n.g.updateMatrixWorld(!0)};function Fh(n){Z.lift.y=n,sn.lift.y=n,be[7].position.y=n,be[7].updateMatrix(),be[7].updateMatrixWorld(!0)}var Ir=n=>{let t=n.m[12],e=n.m[14],i=n.m[13]+(n.level<6?n.level*10:0),s=t-si.x,r=e-si.z,o=Math.hypot(s,r,(i-si.y)*2.2);return{q:o,v:1/(1+(o/5)**2),pan:(s*si.r[0]+r*si.r[1])/Math.max(3,o)}},gy=n=>Pi(((n.c[0]-si.x)*si.r[0]+(n.c[2]-si.z)*si.r[1])/8,-1,1);function Gd(n){let t=n.dyn>=0?Z.door[n.dyn]:null;switch(n.kind){case"door":return(t?.go?"Close ":"Open ")+n.label;case"gate":return(Z.gate.go?"Close ":"Open ")+"the main gate";case"light":return(Z.lamp[n.g]?"Turn off ":"Turn on ")+n.label;case"fan":return Z.fan[n.of]?"Stop the fan":"Start the fan";case"tv":return n.film?Z.tv[n.scr]?"Stop the film":"Start the film":Z.tv[n.scr]?"Turn off the TV":"Watch TV";case"ac":return Z.ac[n.g]?"Turn off the AC":"Turn on the AC";case"tap":return(Z.tap[n.i]?"Close the ":"Open the ")+n.label;case"hob":return Z.hob[n.i]?"Turn off the gas":"Light the gas";case"sit":return n.label==="bed"||n.label==="charpai"?"Rest on the "+n.label:"Sit on the "+n.label;case"bell":return"Ring the bell";case"puja":return Z.puja[n.i]?"Put out the diyas":"Light the diyas";case"cow":return"Pat the "+n.label;case"car":return Z.car?"Lock the car":"Unlock the car";case"horn":return"Sound the horn";case"run":return Z.run?"Stop the treadmill":"Start the treadmill";case"punch":return"Punch the bag";case"ball":return"Push the gym ball";case"washer":return Z.wash?"Stop the washing machine":"Start the washing machine";case"liftcall":return Z.lift.at===n.lv&&Z.lift.door>.5?"Step into the lift":"Call the lift";case"liftgo":return"Go to floor "+n.to}return n.label}function Wd(n,t){let e=gy(n);switch(n.kind){case"door":{let i=Ji[n.dyn],s=i.pair?Ji.filter(o=>o.pair===i.pair):[i],r=Z.door[n.dyn]?.go?0:1;for(let o of s){let a=Z.door[o.id]??={t:0,go:0,d:o};a.go=r}Me("door",e,r);break}case"gate":Z.gate.go=Z.gate.go?0:1,Me("gate",e);break;case"light":Z.lamp[n.g]=!Z.lamp[n.g],Me("click",e);break;case"fan":Z.fan[n.of]=!Z.fan[n.of],Me("click",e);break;case"tv":{let i=Z.tv[n.scr]=!Z.tv[n.scr],s=Z.film;n.film&&(s.on=i,i?(s.t=0,s.was=Z.lamp.thea,Z.lamp.thea=!1):s.was&&(Z.lamp.thea=!0)),Me("click",e);break}case"ac":Z.ac[n.g]=!Z.ac[n.g],Me("chirp",e);break;case"tap":Z.tap[n.i]=!Z.tap[n.i],n.t&&(n.t.g.visible=Z.tap[n.i]);break;case"hob":Z.hob[n.i]=!Z.hob[n.i],n.t&&(n.t.g.visible=Z.hob[n.i]),Z.hob[n.i]?Me("spark"):Me("click",e);break;case"bell":Me("bell",e,n.c[1]<1?1650:1180);break;case"puja":Z.puja[n.i]=!Z.puja[n.i],Z.puja[n.i]&&Me("bell",e,1900);break;case"cow":Me("moo",e,n.calf);break;case"car":Z.car=Z.car?0:1,Me("chirp",e);break;case"horn":Me("horn",e);break;case"run":Z.run=!Z.run,Me("click",e);break;case"punch":Z.bag.v+=2.2,Z.bag.dx=Math.sign(n.c[0]-t.x)||1,Me("punch");break;case"ball":{let i=Z.ball,s=n.c[0]+i.x-t.x,r=n.c[2]+i.z-t.z,o=Math.hypot(s,r)||1;i.vx=s/o*3.4,i.vz=r/o*3.4,i.vy=4,Me("ball");break}case"washer":Z.wash=!Z.wash,Me("click",e);break;case"liftcall":Bd(n.lv);break;case"liftgo":Bd(n.to);break;case"sit":return"sit"}return null}function Bd(n){let t=Z.lift;if(Me("click",0),t.at===n&&t.phase!=="move"){t.phase="opening",t.wait=7;return}t.queue=n}function vy(n,t){let e=Z.lift,i=Math.abs(t.feet-e.y)<.6,s=i?sn.atLift(t):0,r=Math.hypot(t.x-Ze.x,t.z-Ze.z);if(e.phase==="opening")e.door=Math.min(1,e.door+n*.9),e.door===1&&(e.phase="open");else if(e.phase==="open")e.wait-=n,s===2&&!e.queue&&(e.wait=3),(e.wait<0||e.queue)&&s!==1&&(e.phase="closing");else if(e.phase==="closing")s===1?e.phase="opening":(e.door=Math.max(0,e.door-n*1.1),e.door===0&&(e.phase="shut"));else if(e.phase==="shut"&&e.queue)e.queue===e.at?(e.phase="opening",e.wait=7,e.queue=null):(e.to=e.queue,e.queue=null,e.phase="move",e.v=0);else if(e.phase==="move"){let o=e.to*10,a=o-e.y,l=Math.sign(a),c=Math.sqrt(2*2.4*Math.max(0,Math.abs(a)-.002));e.v=Math.min(e.v+2.4*n,4.2,c+.02);let h=e.v*n;Math.abs(a)<=h+.003?(Fh(o),e.at=e.to,e.v=0,e.phase="opening",e.wait=7,Me("ding")):Fh(e.y+l*h)}for(let o of[1,2,3])sn.lift.open[o]=e.at===o&&e.phase!=="move"?e.door:0;for(let o of Sn("liftdoor")){let a=Lr(sn.lift.open[o.lv]);o.last!==a&&(o.last=a,ii(o,cn.makeTranslation(o.by*a,0,0)))}Un("lift","lift",e.phase==="move"?.5/(1+(r/6)**2):0)}var kd=(n,t)=>(sn.B[n.id]||[]).some(e=>Math.abs(t.feet+2-(e.y0+2))<6&&sn.dist(e,t.x,t.z)<.46);function Dr(n,t,e,i,s){si={x:i.x,y:i.y,z:i.z,r:i.r};let r=!1;for(let a in Z.door){let l=Z.door[a],c=l.d;if(l.t===l.go)continue;let h=l.t;l.t=Pi(l.t+Math.sign(l.go-l.t)*n*(c.name==="wardrobe"?1.7:1.25));let u=Pr(c,(c.kind==="slide",Lr(l.t)));if(sn.pose(c.id,u.px,u.pz,u.rot,u.tx,u.tz),kd(c,e)){l.t=h;let f=Pr(c,Lr(h));sn.pose(c.id,f.px,f.pz,f.rot,f.tx,f.tz);continue}c.kind==="slide"?(c.g.matrix.copy(Ma.makeTranslation(u.tx,0,u.tz)).multiply(c.M),c.g.updateMatrixWorld(!0)):ii(c,cn.makeRotationY(u.rot)),r=!0}{let a=Z.gate;if(a.t!==a.go){let l=a.t;a.t=Pi(a.t+Math.sign(a.go-a.t)*n*.42);let c=Sn("fold").map(h=>[h,Pr(h,Lr(a.t))]);for(let[h,u]of c)sn.pose(h.id,u.px,u.pz,u.rot,u.tx,u.tz);if(c.some(([h])=>kd(h,e))){a.t=l;for(let[h]of c){let u=Pr(h,Lr(l));sn.pose(h.id,u.px,u.pz,u.rot,u.tx,u.tz)}}else{for(let[h,u]of c)h.g.matrix.copy(Ma.makeTranslation(u.tx,0,u.tz)).multiply(h.M).multiply(cn.makeRotationY(u.rot)),h.g.updateMatrixWorld(!0);r=!0}}}vy(n,e);let o=a=>Math.abs((a.level<6?a.level*10+a.m[13]:0)-i.y)<13;Dt.groups.forEach((a,l)=>{let c=Z.lamp[a]?1:0;Math.abs(Z.sw[a]-c)>.001&&(Z.sw[a]+=Pi(c-Z.sw[a],-n*9,n*9),Math.abs(Z.sw[a]-c)<.002&&(Z.sw[a]=c)),Q.uSw.value[l>>2].setComponent(l&3,l===0?Z.sw[a]:zd.v+(1-zd.v)*Z.sw[a])});for(let a of Sn("spin")){a.w??=0;let l=Z.fan[a.zone]?15:0;a.w+=(l-a.w)*(1-Math.exp(-n*(l?.9:.5))),a.w>.02&&(a.a=((a.a||0)+a.w*n)%(Math.PI*2),o(a)&&ii(a,cn.makeRotationY(a.a)));let c=Ir(a);Un("fan"+a.id,"fan",a.w/15*.5*c.v,c.pan)}for(let a of Fs){if(a.t&&(a.kind==="tap"||a.kind==="hob")){let l=a.kind==="tap"?Z.tap[a.i]:Z.hob[a.i];if(l||a.was){let c=Ir(a.t);if(Un("u"+a.i,a.kind==="hob"?"gas":a.label==="shower"?"shower":"water",l?.55*c.v:0,c.pan),a.was=l,l&&o(a.t)){let h=1+Math.sin(t*37+a.i)*.06;ii(a.t,a.kind==="hob"?cn.makeScale(1,.85+.25*Math.abs(Math.sin(t*21))+.1*Math.sin(t*47),1):cn.makeRotationY(t*3).scale(new P(h,1,2-h)))}}}if(a.kind==="ac"){let l=Z.ac[a.g];if(l||a.was){let c=Ir({m:[0,0,0,0,0,0,0,0,0,0,0,0,...a.c],level:a.lv});Un("u"+a.i,"ac",l?.4*c.v:0,c.pan),a.was=l}}if(a.kind==="tv"){let l=Z.tv[a.scr];if(l||a.was){let c=Ir({m:[0,0,0,0,0,0,0,0,0,0,0,0,...a.c],level:a.lv});if(Un("u"+a.i,a.film?"film":"tv",l?.6*c.v:0,c.pan),a.film&&l){let h=Z.film;(h.t<h.s||h.t-h.s>1)&&(h.s=h.t),Nd(h.s||0,h.t,.8*c.v,c.pan),h.s=h.t}a.was=l}}if(a.kind==="puja")for(let l of a.fl)l.g.visible=!!Z.puja[a.i]}for(let a of Sn("flame"))if(a.g.visible&&o(a)&&Math.hypot(a.m[12]-i.x,a.m[14]-i.z)<26){let l=Math.sin(t*9+a.id*5)*.09+Math.sin(t*23+a.id*3)*.06;ii(a,cn.set(1,l*.5,0,0,0,1+l,0,0,0,Math.sin(t*13+a.id)*.05,1,0,0,0,0,1))}for(let a of Sn("clock")){if(!o(a))continue;let l=new Date,c=l.getSeconds(),h=l.getMinutes()+c/60,u=l.getHours()%12+h/60,f=a.hand==="s"?c/60:a.hand==="m"?h/60:u/12;a.la!==f&&(a.la=f,ii(a,cn.makeRotationZ(-f*Math.PI*2)))}{let a=Z.bag;a.v+=(-a.a*7-a.v*.9)*n,a.a+=a.v*n;let l=Z.jhula,c=Z.sit?.swing?1:0;l.v+=(-l.a*4.2-l.v*(c?.02:.35))*n+(c&&Math.abs(l.a)<.17?Math.sign(l.v||1)*.055*n:0),l.a=Pi(l.a+l.v*n,-.24,.24);for(let h of Sn("swing")){let u=h.bag?a.a*.16:l.a;Math.abs(u-(h.la||0))>1e-4&&(h.la=u,ii(h,h.bag?cn.makeRotationZ(u*(a.dx||1)):cn.makeRotationX(u)),h.bag||(r=!0))}}if(Z.wash||Pe.wv>.01){Pe.wv=(Pe.wv||0)+((Z.wash?6:0)-(Pe.wv||0))*(1-Math.exp(-n));for(let a of Sn("drum")){a.a=(a.a||0)+Pe.wv*n,o(a)&&(cn.makeTranslation(...a.c).multiply(Ma.makeRotationZ(a.a)).multiply(Ma.makeTranslation(-a.c[0],-a.c[1],-a.c[2])),ii(a,cn));let l=Ir(a);Un("wash","wash",.6*l.v*Pe.wv/6,l.pan)}}{let a=Z.film;if(a.on){a.t=(a.t+n)%106;let l=Pi((a.t-4)/58),c=l*l*(3-2*l),h=26*Pi(a.t/1.5);Q.uFilmT.value=a.t,Q.uFilm.value.set((.05+.95*c)*h,(.06+.6*c)*h,(.13+.29*c)*h,1)}else Q.uFilm.value.w=0}for(let a of Sn("crank")){let l=Z.sit&&Z.sit.crank?7.5:0;a.w=(a.w||0)+(l-(a.w||0))*(1-Math.exp(-n*(l?1.2:1.35))),a.k===1&&Un("crank","crank",a.w>.3?.3*a.w/7.5:0),a.w>.02&&(a.a=((a.a||0)-a.w*n*(a.k||1))%(Math.PI*2),o(a)&&ii(a,cn.makeRotationX(a.a)))}Z.tv["2|2"]=Z.run;{let a=Sn("belt")[0];if(a){Pe.bv=(Pe.bv||0)+((Z.run?7:0)-(Pe.bv||0))*(1-Math.exp(-n*2)),Pe.bx=((Pe.bx||0)+Pe.bv*n)%6.6,Mh.value.y=-Pe.bx/6.6;let l=Ir(a);Un("belt","belt",Pe.bv/7*.6*l.v,l.pan)}}for(let a of Sn("sway"))if(o(a)){let l=Math.sin(t*1.1)*.05+Math.sin(t*2.3+1)*.025;ii(a,cn.set(1,0,0,0,0,1,0,0,0,-l,1,l*6.1,0,0,0,1))}{let a=Z.ball;if(Math.abs(a.vx)+Math.abs(a.vz)+Math.abs(a.vy)+a.y>.01){a.vy-=26*n,a.y+=a.vy*n,a.y<0&&(a.y=0,a.vy=a.vy<-1.2?-a.vy*.55:0);let l=Math.exp(-n*.9);a.vx*=l,a.vz*=l,a.x+=a.vx*n,a.z+=a.vz*n;let[c,h,u,f]=a.lim??=Fs.find(p=>p.kind==="ball").lim;(a.x<c||a.x>h)&&(a.x=Pi(a.x,c,h),a.vx*=-.6),(a.z<u||a.z>f)&&(a.z=Pi(a.z,u,f),a.vz*=-.6);for(let p of Pe.ball)p.matrix.copy(Ma.makeTranslation(a.x,a.y,a.z)).multiply(p.userData.home),p.updateMatrixWorld(!0)}}return Pe.cows.forEach((a,l)=>{if(Math.abs(i.y-5)>8||Math.hypot(i.x+10,i.z-3)>26)return;let c=Math.sin(t*1.5+l*2)*.006;for(let h of a){h.matrix.copy(h.userData.home);let u=h.userData.home.elements[13];h.matrix.premultiply(cn.set(1,0,0,0,0,1+c,0,0,0,0,1,0,0,0,0,1)),h.updateMatrixWorld(!0)}}),r&&Vd(),r}function Xd(n,t,e,i){let s={x:t-n.x,y:e-n.y,z:i-n.z},r=Math.hypot(s.x,s.y,s.z);s.x/=r,s.y/=r,s.z/=r;for(let o of sn.solids)if(!(o.off||o.lv===6||o.lv===8||o.dyn>=0||o.y1-o.y0<5||Math.abs((o.y0+o.y1)/2-n.y)>9)&&Oh(n,s,o.x,(o.y0+o.y1)/2,o.z,o.hx,(o.y1-o.y0)/2,o.hz,o.cs,o.sn,0)<r-.25)return!1;return!0}var xy=new Set(["light","fan","tv","ac"]);function Bh(n,t,e=6){let i=null,s=1e9,r=99;for(let o of sn.solids){if(o.off||o.lv===6||o.lv===8||Math.abs((o.y0+o.y1)/2-n.y)>9||o.dyn>=0||o.y1-o.y0<5)continue;let a=Oh(n,t,o.x,(o.y0+o.y1)/2,o.z,o.hx,(o.y1-o.y0)/2,o.hz,o.cs,o.sn,0);a<r&&(r=a)}for(let o of Fs){let a=o.wy,l=o.c[0],c=o.c[2],h=o.cs,u=o.sn;if(o.lv===7&&(a=Z.lift.y,l+=ua,c+=fa),Math.abs(a+o.c[1]-n.y)>9||Math.hypot(l-n.x,c-n.z)>e+7)continue;if(o.dyn>=0&&sn.B[o.dyn]){let _=sn.B[o.dyn][0];l=_.x,c=_.z,h=_.cs,u=_.sn}if(xy.has(o.kind)&&(n.x-l)*u+(n.z-c)*h<0)continue;let f=Math.max(...o.h)<.7?.22:.04,p=Oh(n,t,l,a+o.c[1],c,o.h[0]+f,o.h[1]+f,o.h[2]+f,h,u,1),v=o.kind==="gate"||o.kind==="car"||o.kind==="tv"?e+4:o.kind==="ac"?e+3:e;if(p<v&&p<r+(o.kind==="puja"?.95:.5)){let _=p-(f>.1?.8:0)+(o.kind==="sit"?.5:0);_<s&&(s=_,i=o)}}return i}function Oh(n,t,e,i,s,r,o,a,l,c,h){let u=n.x-e,f=n.z-s,p=u*l-f*c,v=u*c+f*l,_=t.x*l-t.z*c,m=t.x*c+t.z*l,d=-1e9,E=1e9;for(let[w,M,C]of[[p,_,r],[n.y-i,t.y,o],[v,m,a]]){if(Math.abs(M)<1e-7){if(Math.abs(w)>C)return 1e9;continue}let A=(-C-w)/M,R=(C-w)/M;if(A>R&&([A,R]=[R,A]),A>d&&(d=A),R<E&&(E=R),d>E)return 1e9}return E<0?1e9:d<0?h?.3:1e9:d}var qd={type:"change"},Vh={type:"start"},Zd={type:"end"},tl=new ur,Yd=new _n,yy=Math.cos(70*Of.DEG2RAD),He=new P,pn=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kh=1e-6,el=class extends Ao{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new un,this._lastTargetPosition=new P,this._quat=new un().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mi,this._sphericalDelta=new Mi,this._scale=1,this._panOffset=new P,this._rotateStart=new Rt,this._rotateEnd=new Rt,this._rotateDelta=new Rt,this._panStart=new Rt,this._panEnd=new Rt,this._panDelta=new Rt,this._dollyStart=new Rt,this._dollyEnd=new Rt,this._dollyDelta=new Rt,this._dollyDirection=new P,this._mouse=new Rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=by.bind(this),this._onPointerDown=My.bind(this),this._onPointerUp=Sy.bind(this),this._onContextMenu=Py.bind(this),this._onMouseWheel=Ty.bind(this),this._onKeyDown=Ay.bind(this),this._onTouchStart=Ry.bind(this),this._onTouchMove=Cy.bind(this),this._onMouseDown=wy.bind(this),this._onMouseMove=Ey.bind(this),this._interceptControlDown=Iy.bind(this),this._interceptControlUp=Ly.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qd),this.update(),this.state=he.NONE}update(t=null){let e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=He.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tl.origin.copy(this.object.position),tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tl.direction))<yy?this.object.lookAt(this.target):(Yd.setFromNormalAndCoplanarPoint(this.object.up,this.target),tl.intersectPlane(Yd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kh||this._lastTargetPosition.distanceToSquared(this.target)>kh?(this.dispatchEvent(qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function My(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function by(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Sy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zd),this.state=he.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function wy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=he.DOLLY;break;case bs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}break;case bs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Vh)}function Ey(n){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ty(n){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(n.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zd))}function Ay(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Ry(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=he.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=he.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Vh)}function Cy(n){switch(this._trackPointer(n),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=he.NONE}}function Py(n){this.enabled!==!1&&n.preventDefault()}function Iy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ly(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var es=10,$d=4.2,Nr=Math.PI/180,xe=(n,t,e)=>new P(n,t,e),Ge=n=>document.querySelector(n),Wh=matchMedia("(prefers-reduced-motion: reduce)").matches,Sa=["Ground floor","1st floor","2nd floor","3rd floor","4th floor","Roof"],Dy=["G","1","2","3","4","R"],et={focus:null,room:null,shown:[1,1,1,1,1,1],explode:!1,cut:!0,view:"exterior",on:!1},De,Le,Ie=null,ba=0,$n={r:0,b:0,t:0},Uy=0,Hh=!1,jd,il=[],Gh=Array.from({length:6},()=>({y:0,f:1})),sl={},Ue=(n=90)=>{ba=Math.max(ba,n)};var Ny=(n,t)=>xe(Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n));function wn(n,t,e,i,s){let r=innerWidth-$n.r,o=innerHeight-$n.b-$n.t,a=Math.tan(De.fov*Nr/2)*o/innerHeight,l=Math.tan(De.fov*Nr/2)*De.aspect*r/innerWidth;return{t:n.clone(),p:n.clone().addScaledVector(Ny(i*Nr,s*Nr),Math.max(t/l,e/a))}}var Qi=()=>innerWidth<640,Xh={exterior:()=>wn(xe(6,24,0),17,30,72,7),front:()=>wn(xe(12,24.5,0),12.5,29,90,1.5),street:()=>{let n=wn(xe(6,24,0),17,31,116,0),t=n.p.distanceTo(n.t);return{t:n.t,p:xe(6+Math.sin(116*Nr)*t,5.2,Math.cos(116*Nr)*t)}},gate:()=>wn(xe(15,5.6,.4),9.6,8,82,3),terrace:()=>wn(xe(6,43,0),12,8,58,26),back:()=>wn(xe(-3,25,0),18,32,-62,17),explode:()=>wn(xe(0,47,0),20,58,60,14),top:()=>et.focus===null?wn(xe(0,40,0),Qi()?11.5:17,Qi()?17:12,Qi()?90:0,89.2):wn(xe(0,et.focus*es+2,0),Qi()?11:16.5,Qi()?16.5:11.5,Qi()?90:0,89.2)},Qd=n=>n===5?wn(xe(-8,53,0),12.5,9,40,34):Qi()?wn(xe(.4,n*es+1.6,0),14.2,15,68,55):wn(xe(0,n*es+1.4,.2),17,12,36,50),Fy={pooja:[74,24],kitchen:[-62,48],dining:[18,48],living:[28,46],theatre:[150,46],wc1:[150,56],veranda:[62,34],master:[16,50],dress:[160,50],wc2:[165,54],gym:[58,46],balcony:[66,26],well2:[62,58],wc2b:[155,56],b1:[28,48],ward3:[160,50],wc3:[165,54],b2:[150,48],wc3b:[160,56],store:[160,52],balcony3:[66,26],terrace:[48,34],mumty:[160,46],util:[160,54],cabin:[70,40],liftroom:[30,46],cow:[46,38],park:[52,40],entry:[70,30],wc0:[24,54],tank:[150,26],solar:[160,34]},Oy=n=>{let[t,e,i,s]=n.r,r=Fy[n.id]||[24,50],o=Math.max(e-t,s-i)/2;return wn(xe((t+e)/2,n.l*es+(n.l===5?3.5:2.4),(i+s)/2),o+1,Math.min(o,5)+1.2,r[0],r[1])};function Fr(n,t=1250){Wh&&(t=1);let e=De.position.clone().sub(Le.target),i=n.p.clone().sub(n.t),s=new Mi().setFromVector3(e),r=new Mi().setFromVector3(i),o=r.theta-s.theta;o=Math.atan2(Math.sin(o),Math.cos(o)),Ie={t0:performance.now(),ms:t,b:Le.target.clone(),sa:s,sb:r,dt:o,v:n},Le.enabled=!1,Ue()}var zy=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function qh(){Wo(4,et.explode?40:14,0),Ue()}function ts(n,t){et.focus=n,et.room=null,n!==null?(et.explode=!1,et.shown[n]||(et.shown[n]=1),et.view="floor",Fr(Qd(n))):t||(et.view="exterior",Fr(Xh.exterior())),qh(),Os()}function Yh(n){et.focus!==n.l&&ts(n.l),et.room=n,Os(),Fr(Oy(n))}function By(n){et.explode=n==="explode",et.view=n,n!=="top"&&et.focus!==null&&(et.focus=null),et.room=null,Fr(Xh[n]()),qh(),Os()}var Jd={upN:xe(0,0,-1),upS:xe(0,0,1),upE:xe(1,0,0),upW:xe(-1,0,0)},Ur=xe(0,0,0);function tp(n){if(!et.on||(Le.enabled&&Le.update()&&Ue(40),ba<=0))return!1;ba--;let t=!1,e=Wh?1:1-Math.exp(-n*5.2),i=et.focus;Gh.forEach((a,l)=>{let c=i!==null&&l>i,h=et.shown[l]&&!c,u=c?16+(l-i)*9:et.explode?l*8.5:0,f=h?1:0,p=u-a.y,v=f-a.f;Math.abs(p)>.004||Math.abs(v)>.004?(a.y+=p*e,a.f+=v*Math.min(1,e*(c?.8:1.15)),t=!0):(a.y=u,a.f=f);let _=be[l];_.visible=a.f>.012,_.position.y=l*es+a.y,ni[l].value=a.f;let m=i===l||l<5&&(!et.shown[l+1]||et.explode);Dn[l].ceil.visible===m&&(Dn[l].ceil.visible=!m,t=!0)});{let a=i===null&&!et.explode?1:0,l=a-ni[8].value;Math.abs(l)>.004?(ni[8].value+=l*e,t=!0):ni[8].value=a,be[8].visible=ni[8].value>.012;let c=be[8].visible&&De.position.x<4;be[9].visible!==c&&(be[9].visible=c,Ue(4))}Ur.copy(De.position).sub(Le.target).normalize();let s=Ur.y>.9,r=Math.hypot(Ur.x,Ur.z)||1;for(let a=0;a<6;a++)for(let l of["upN","upS","upE","upW","upI"]){let c=sl[a+l]??={v:1,cut:!1},h=!1;i===a&&et.cut&&(s||l==="upI"?h=!0:h=(Ur.x*Jd[l].x+Ur.z*Jd[l].z)/r>(c.cut?.02:.16)),c.cut=h;let u=(h?0:1)-c.v;Math.abs(u)>.003?(c.v+=u*Math.min(1,e*1.5),t=!0):c.v=h?0:1;let f=Dn[a][l];f.visible=c.v>.004,f.scale.y=Math.max(.001,c.v),f.position.y=$d*(1-c.v)}{let a=Math.round(be[7].position.y/es);be[7].visible=!et.explode&&(i===null?!!et.shown[a]:i===a);let l=i!==null&&i<5?sl[i+"upI"].v:1,c=Dn[7].upI;c.visible=l>.004,c.scale.y=Math.max(.001,l),c.position.y=$d*(1-l)}if((t||ba%30===0)&&(be.forEach(a=>{a.updateMatrix();for(let l of a.children)l.updateMatrix()}),en.updateMatrixWorld(!0)),t?(jd.fast&&Uy++%3===0&&(Zn.still=!0),Hh=!0,Ue(60)):Hh&&(Hh=!1,Zn.still=!0,Ue(60)),Ie){let a=Math.min(1,(performance.now()-Ie.t0)/Ie.ms),l=zy(a),c=new Mi(Ie.sa.radius*(Ie.sb.radius/Ie.sa.radius)**l,Ie.sa.phi+(Ie.sb.phi-Ie.sa.phi)*l,Ie.sa.theta+Ie.dt*l);c.makeSafe(),Le.target.lerpVectors(Ie.b,Ie.v.t,l),De.position.setFromSpherical(c).add(Le.target),a>=1&&(Ie=null,Le.enabled=!0),Ue()}De.lookAt(Le.target),De.updateMatrixWorld(!0),ky(),Ge("#needle").style.transform=`rotate(${Le.getAzimuthalAngle()}rad)`;let o=i===null&&!et.explode&&et.shown.every(Boolean)&&Gh.every(a=>a.y===0&&a.f===1);return ce.on=o,ce.apply(o?"far":null),!0}var nl=xe(0,0,0);function ky(){if(!il.length)return;let n=[],t=et.room||Ie&&Ie.v.t.distanceTo(Le.target)>12;for(let e of il){nl.copy(e.v).project(De);let i=(nl.x+1)/2*innerWidth,s=(1-nl.y)/2*innerHeight;e.w||=e.b.offsetWidth;let r=e.w/2+3,o=t||nl.z>1||s<$n.t+14||s>innerHeight-$n.b-12||i<r||i>innerWidth-$n.r-r+8||n.some(a=>Math.abs(a.x-i)<a.w+r&&Math.abs(a.y-s)<31);e.b.style.transform=`translate(${i}px,${s}px) translate(-50%,-50%)`,e.b.classList.toggle("off",!!o),e.b.tabIndex=o?-1:0,o||n.push({x:i,y:s,w:r})}}function Vy(){let n=Ge("#pins");if(n.textContent="",il=[],et.focus!==null)for(let t of Dt.rooms.filter(e=>e.l===et.focus)){let e=document.createElement("button");e.className="pin",e.textContent=t.name,e.onclick=()=>Yh(t),n.append(e),il.push({b:e,r:t,w:0,v:xe((t.r[0]+t.r[1])/2,t.l*es+3.2,(t.r[2]+t.r[3])/2)})}}var Kd={eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',off:'<path d="M4 4l16 16M9.6 5.8A10 10 0 0 1 12 5.5C18.4 5.5 22 12 22 12a17 17 0 0 1-3.200 3.900M6.300 7.700A17 17 0 0 0 2 12s3.600 6.500 10 6.500a9.700 9.700 0 0 0 4-.850"/>'},Hy=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`;function Os(){if(!et.on)return;document.querySelectorAll("[data-lv]").forEach(e=>e.setAttribute("aria-pressed",et.focus===+e.dataset.lv)),document.querySelectorAll("[data-eye]").forEach(e=>{let i=+e.dataset.eye,s=!!et.shown[i];e.innerHTML=Hy(s?Kd.eye:Kd.off),e.setAttribute("aria-pressed",s),e.setAttribute("aria-label",(s?"Hide ":"Show ")+Sa[i])}),Ge("[data-all]").setAttribute("aria-pressed",et.focus===null&&!et.explode&&et.shown.every(Boolean)),document.querySelectorAll("[data-v]").forEach(e=>e.setAttribute("aria-pressed",et.view===e.dataset.v)),Ge("#walls").hidden=et.focus===null||et.focus===5,Ge("#walls").setAttribute("aria-pressed",!et.cut),Ge("#where").textContent=et.focus===null?et.explode?"Floors pulled apart":"The whole house":Sa[et.focus];let n=et.focus===null?[]:Dt.rooms.filter(e=>e.l===et.focus);Ge("#rooms").hidden=!n.length,Ge("#rooms").innerHTML=n.map(e=>`<button data-r="${Dt.rooms.indexOf(e)}" aria-pressed="${et.room===e}">${e.name}</button>`).join("");let t=Ge("#card");t.hidden=!et.room,et.room&&(t.querySelector("h2").textContent=et.room.name,t.querySelector(".meta").textContent=et.room.size+(et.room.here?` on the plan, ${et.room.here} in this plot`:"")+" \xB7 "+et.room.dir,t.querySelector(".why").textContent=et.room.why,Ge("#walkhere").hidden=!Dt.spots[et.room.id]),Vy(),ep(),Ue()}function ep(){let n=Ge("#lift").getBoundingClientRect(),t=Ge("#dock").getBoundingClientRect();$n={r:(innerWidth-n.left)*(Qi()?.8:1),b:innerHeight-t.top,t:Ge("header").getBoundingClientRect().bottom};let e=n.height;Ge("#lift").style.top=Math.max($n.t+8,Math.min(innerHeight*.47-e/2,t.top-8-e))+"px",Gy()}function Gy(){De.setViewOffset(innerWidth,innerHeight,$n.r/2,($n.b-$n.t)/2,innerWidth,innerHeight)}function Zh(){et.on&&(De.aspect=innerWidth/innerHeight,De.updateProjectionMatrix(),ep(),Ue())}function np(n,t){jd=t,De=new Te(34,innerWidth/innerHeight,1,900),Le=new el(De,n),Object.assign(Le,{enableDamping:!Wh,dampingFactor:.08,maxPolarAngle:Math.PI*.497,minDistance:9,maxDistance:190,zoomToCursor:!0,rotateSpeed:.75}),Le.enabled=!1,Le.addEventListener("change",()=>Ue(40)),Ge("#lift").innerHTML=[5,4,3,2,1,0].map(s=>`<div class="row"><button class="eye" data-eye="${s}"></button><button class="lv" data-lv="${s}" aria-label="Look inside: ${Sa[s]}">${Dy[s]}</button></div>`).join("")+'<button class="all" data-all>Full house</button>',Ge("#lift").onclick=s=>{let r=s.target.closest("button");if(r)if(r.dataset.lv){let o=+r.dataset.lv;ts(et.focus===o&&!et.room?null:o)}else if(r.dataset.eye){let o=+r.dataset.eye;if(et.shown[o]=et.shown[o]?0:1,et.focus===o&&!et.shown[o])return ts(null);Os(),Ue()}else et.shown.fill(1),et.explode=!1,ts(null)},Ge("#cams").onclick=s=>{let r=s.target.closest("button");r&&(r.dataset.v?By(r.dataset.v==="explode"&&et.explode?"exterior":r.dataset.v):r.id==="walls"&&(et.cut=!et.cut,Os()))},Ge("#card .x").onclick=()=>{et.room=null,Os(),Fr(Qd(et.focus))},Ge("#rooms").onclick=s=>{let r=s.target.closest("button");r&&Yh(Dt.rooms[+r.dataset.r])};let e=new To,i=null;n.addEventListener("pointerdown",s=>{et.on&&(i={x:s.clientX,y:s.clientY,t:performance.now()},Ie&&(Ie=null,Le.enabled=!0),Ue(40))}),n.addEventListener("pointerup",s=>{!et.on||!i||Math.hypot(s.clientX-i.x,s.clientY-i.y)>7||performance.now()-i.t>450||(e.setFromCamera(new Rt(s.clientX/innerWidth*2-1,1-s.clientY/innerHeight*2),De),Wy(e.ray))})}function Wy(n){let t=n.origin,e=n.direction,i=null,s=1e9;for(let o=0;o<6;o++){if(!be[o].visible||et.focus!==null&&o!==et.focus)continue;let a=be[o].position.y,l=new yi(xe(o===5?-13.5:-15,a,-10),xe(o===5?-2.3:15,a+(et.focus===o?.1:o===5?6:9.5),10)),c=n.intersectBox(l,xe(0,0,0));if(c){let h=c.distanceTo(t);h<s&&(s=h,i={i:o,p:c})}}if(!i)return;if(et.focus===null)return ts(i.i);let r=Dt.rooms.filter(o=>o.l===i.i).map(o=>({q:o,d:Math.max(o.r[0]-i.p.x,i.p.x-o.r[1],o.r[2]-i.p.z,i.p.z-o.r[3],0)})).sort((o,a)=>o.d-a.d)[0];r&&r.d<1&&Yh(r.q)}function ip(n){et.on=!0,_a(.35),be[9].visible=!1,Le.enabled=!0,ce.on=!1,ce.apply(null),Zh();let t=Xh.exterior();return et.focus=null,et.room=null,et.explode=!1,et.view="exterior",De.position.copy(t.p),Le.target.copy(t.t),n&&(De.position.lerp(n,.35),Fr(t,1600)),qh(),Os(),Ue(120),De}function sp(){et.on=!1,_a(1),Le.enabled=!1,Ie=null,Gh.forEach((t,e)=>{t.y=0,t.f=1,be[e].visible=!0,be[e].position.y=e*es,ni[e].value=1;for(let i in Dn[e]){let s=Dn[e][i];s.visible=!0,s.scale.y=1,s.position.y=0}}),et.shown.fill(1);for(let t in sl)sl[t].v=1;be[7].visible=be[8].visible=be[9].visible=!0;let n=Dn[7].upI;n.visible=!0,n.scale.y=1,n.position.y=0,ni[8].value=1,be.forEach(t=>{t.updateMatrix();for(let e of t.children)e.updateMatrix()}),en.updateMatrixWorld(!0),Wo()}var rp=()=>De;var bt=n=>document.querySelector(n),au=document.documentElement,ou=document.body,Kn=bt("#view"),Ca=Math.PI,ss=(n,t,e)=>Math.min(e,Math.max(t,n)),dl={get(n){try{return localStorage.getItem("arunodaya2."+n)}catch{return null}},set(n,t){try{localStorage.setItem("arunodaya2."+n,t)}catch{}}},Ii=matchMedia("(hover: none) and (pointer: coarse)").matches,qy=Math.min(innerWidth,innerHeight)<640;ou.dataset.touch=Ii?1:0;var rl=Math.min(devicePixelRatio||1,2),eu={low:{tex:"lo",msaa:4,pr:Math.min(rl,qy?1.6:1.1),planar:0,mirror:0,bloom:1,shadow:2048,taps:5,probe:64,aniso:2},mid:{tex:"lo",msaa:4,pr:Math.min(rl,1.5),planar:0,mirror:512,bloom:1,shadow:4096,taps:8,probe:64,aniso:4},high:{tex:"hi",msaa:4,pr:Math.min(rl,1.5),planar:1,mirror:1024,bloom:1,shadow:4096,taps:12,probe:128,aniso:8},ultra:{tex:"hi",msaa:8,pr:rl,planar:1,mirror:1536,bloom:1,shadow:4096,taps:20,probe:256,aniso:16}};function mp(){if(Ii)return"low";let n="";try{let t=document.createElement("canvas").getContext("webgl2"),e=t?.getExtension("WEBGL_debug_renderer_info");n=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):"",t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return/RTX|RX \d{4}|GTX 1[0-9]{3}|Arc|Apple M|Radeon Pro/i.test(n)?"high":/SwiftShader|llvmpipe|Basic Render/i.test(n)?"low":"mid"}var zs=new URLSearchParams(location.search).get("q")||dl.get("q")||"auto",we={...eu[eu[zs]?zs:mp()]},nu=null,dt={ui:"load",mood:"day",yaw:Ca/2,pitch:0,lock:!1,speed:+(dl.get("speed")||1),t:0},Fe,is,Vt,ue,ol=0,Jn=null,Gt=null,$h=0,Jh=1,ll=5.35,Pa="",ap=0,cl=null,Ne=null,op=0,Yy=0,Zy=0,pl=n=>{dt.ui=n,ou.dataset.ui=n},Or=(n,t)=>{bt("#bar").style.transform=`scaleX(${n})`,t&&(bt("#msg").textContent=t)},wa=()=>new Promise(n=>setTimeout(n,0)),Kh=["ground floor","1st floor","2nd floor","3rd floor","4th floor","roof"];function $y(){let{x:n,z:t,feet:e,inLift:i}=Vt;if(n>15)return"Outside, east road";if(i)return Z.lift.phase==="move"?"Lift, going to the "+Kh[Z.lift.to]:"Lift, "+Kh[Z.lift.at];let s=Math.round(e/10);if(Math.abs(e-s*10)>.4)return"Stairs";let r=null,o=1.6;for(let a of Fe.rooms){if(a.l!==s)continue;let l=Math.max(a.r[0]-n,n-a.r[1],a.r[2]-t,t-a.r[3],0);l<o&&(o=l,r=a)}return(r?r.name:"Passage")+", "+Kh[s]}var iu=async n=>{let t=await createImageBitmap(new Blob([n],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),e=new Re(t);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=e.magFilter=Xe,e.needsUpdate=!0,e.onUpdate=()=>{t.close(),e.onUpdate=null},e};async function Jy(){if(!document.createElement("canvas").getContext("webgl2"))throw new Error("no webgl2");Cd(Kn,we);let n=0,t=3e7,e=C=>{n+=C,Or(Math.min(.7,n/t*.7),`Fetching the house\u2026 ${Math.round(Math.min(99,n/t*100))}%`)};Fe=await od(we,e);let i=Fe.bytes,s=Fe.order.filter(C=>Fe.rank[C]<=1),r=Fe["tex_"+we.tex],o=s.reduce((C,A)=>C+r[A][2],0);t=i["scene.json"]+i["geo.png"]+i["v_day.png"]+i["v_lamp.png"]+i["lm_day.webp"]+i["lm_day_d.webp"]+i["lm_lamp.webp"]+i["lm_lamp_d.webp"]+i["pvs.png"]+i["sky_day.webp"]+o,ld(we);let a,l=new Promise(C=>{a=C}),c=s.length,h=["geo.png","v_day.png","v_lamp.png","pvs.png","lm_day.webp","lm_day_d.webp","lm_lamp.webp","lm_lamp_d.webp"].map(C=>Mr(C,e)),u=Go("day");nu=we.tex;let f=yh(we,C=>{c>0&&e(C)},(C,A)=>{A&&(Rs[C].value=A),Fe.rank[C]<=1&&--c===0&&a()}),[p,v,_,m,d,E,w,M]=await Promise.all(h);Or(.72,"Building the rooms\u2026"),await wa(),await cd(p,v,_,we,async C=>{Or(.72+C*.16),await wa()});for(let[C,A]of[["tL0",d],["tD0",E],["tL1",w],["tD1",M]])Q[C].value=await iu(A);Br.day=[Q.tL0.value,Q.tD0.value],ce.init(await Zi(m),Fe.cells,Fe.pvs.nb),await Promise.race([l,new Promise(C=>setTimeout(C,25e3))]),await u,f.then(()=>{dt.full=!0,Ue()}),is=new Zo(Fe);{let C=Fe.uses.find(F=>F.kind==="run");C&&(cl=[C.c[0],C.c[2]+(C.lz??2.2)]);let A=Fe.groups.indexOf("thea"),R=Fe.uses.find(F=>F.film);if(R){Q.uFz.value=A,Q.uFc.value.set(R.c[0],R.c[1]+R.lv*10,R.c[2]);let F=document.createElement("canvas");F.width=1024,F.height=288;let b=F.getContext("2d");b.textAlign="center",b.fillStyle="#fff",b.font='600 128px "Anek Latin",sans-serif';try{b.letterSpacing="18px"}catch{}b.fillText("ARUNODAYA",521,150),b.font='500 44px "Anek Latin",sans-serif';try{b.letterSpacing="6px"}catch{}b.fillText("the hour before sunrise",515,226);let g=new ra(F);g.flipY=!1,g.colorSpace="",g.premultiplyAlpha=!1,Q.tTtl.value=g}}Vt=new $o(is),Hd(is,()=>{Zn.moving=!0}),Sd(we),Ed(we);for(let C of Fe.mirrors){let A=C.lv===7;_p.push({c:new P(C.c[0]+(A?ua:0),C.c[1]+(A?10:C.lv*10),C.c[2]+(A?fa:0)),n:new P(...C.n),r:C.r,up:A?C.c[1]:null})}ue=new Te(66,1,.11,520),np(Kn,{get fast(){return!Ii}}),Or(.9,"Turning on the lights\u2026"),await wa(),await Ph("day"),su("day"),zh(!1);for(let C of Qo)Z.sw[C]=0;Dr(.001,0,Vt,ml),ue.position.set(43,6,9),ce.on=!1,La();try{await Xt.compileAsync(en,ue)}catch{}Or(.96),await wa();for(let C of Us)["ext","park","ver"].includes(C.g)&&(qo(C,we),await wa());Q.uProbe.value=1,Cr(),Or(1),pl("start"),bt("#load").classList.add("done"),setTimeout(()=>bt("#load").remove(),900),ol=performance.now(),requestAnimationFrame(yp)}var Br={},al=!1,su=n=>{au.dataset.mode=n==="night"?"night":"day",document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===n))};async function gp(n){if(al||n===dt.mood)return;al=!0,su(n);let t=xa[n],e=[Go(t.sky)];t.id==="eve"&&!Br.eve&&e.push(Promise.all(["lm_eve.webp","lm_eve_d.webp","v_eve.png"].map(s=>Mr(s))).then(async([s,r,o])=>{Br.eve=[await iu(s),await iu(r)],Br.v=o}));let i=setTimeout(()=>Qh("Fetching the evening light\u2026"),500);try{await Promise.all(e)}catch{clearTimeout(i),Qh("The evening light could not be fetched. Try again."),al=!1,su(dt.mood);return}clearTimeout(i),Qh(""),bt("#black").classList.add("on"),await new Promise(s=>setTimeout(s,300)),(Q.uSkyId.value?"eve":"day")!==t.id&&(await hd(t.id,t.id==="eve"?Br.v:null),[Q.tL0.value,Q.tD0.value]=Br[t.id]),await Ph(n),dt.mood=n;for(let s in Ra)delete Ra[s];dt.ui==="over"&&_a(.35),zh(n!=="day");for(let s of Qo)Z.sw[s]=n==="day"?0:1;Dr(.001,dt.t,Vt,ml);for(let s of Us)s.dirty=1,s.seen=0,Q.uPc.value[s.i].w=0;for(let s of Us)s.g===hu()&&qo(s,we);Cr(),Ue(200),al=!1,await new Promise(s=>setTimeout(s,120)),bt("#black").classList.remove("on")}var rn={},ze={id:null,x:0,y:0,bx:0,by:0},Oe={id:null,x:0,y:0,t:0,m:0},ul=!1,lu=(n,t,e)=>{dt.yaw-=n*e*dt.speed,dt.pitch=ss(dt.pitch-t*e*dt.speed,-1.45,1.45)},Vr=()=>dt.ui==="walk"&&!bt("#goto").open&&!bt("#sheet").open;function Bs(){if(!Ii)try{Kn.requestPointerLock?.()?.catch?.(()=>{dt.nolock=!0})}catch{dt.nolock=!0}}document.addEventListener("pointerlockchange",()=>{if(dt.lock=document.pointerLockElement===Kn,!dt.lock)for(let n in rn)rn[n]=!1;Ia()});document.addEventListener("pointerlockerror",()=>{dt.nolock=!0,Ia()});var Ia=()=>{bt("#paused").hidden=!(dt.ui==="walk"&&!Ii&&!dt.lock&&!dt.nolock&&!bt("#goto").open&&!bt("#sheet").open)},jh=0;document.addEventListener("mousemove",n=>{if(!Vr()||!(dt.lock||ul))return;let t=Math.hypot(n.movementX,n.movementY);if(t>160&&jh<t/5){jh=t/4;return}jh=t,lu(ss(n.movementX,-300,300),ss(n.movementY,-300,300),.0021)});addEventListener("keydown",n=>{if(bt("#goto").open||bt("#sheet").open||n.metaKey||n.ctrlKey||n.altKey)return;let t=n.key.toLowerCase();if(dt.ui==="walk"){if(rn[n.code]=!0,/^(arrow|\s)/.test(t)&&n.preventDefault(),n.repeat)return;if(t==="e"||t==="f"||t==="enter")kr();else if(t==="m"||t==="r")du();else if(t==="n")lp();else if(t==="l"&&Jn?.kind!=="light"){let e=hu();e!=="ext"&&(Z.lamp[e]=!Z.lamp[e],Me("click",0))}}else if(dt.ui==="over"){let e=["g","1","2","3","4","r"].indexOf(t);e>=0?ts(e):t==="escape"?et.room?bt("#card .x").click():ts(null):t==="n"&&lp()}});addEventListener("keyup",n=>{rn[n.code]=!1});addEventListener("blur",()=>{for(let n in rn)rn[n]=!1});var lp=()=>gp({day:"eve",eve:"night",night:"day"}[dt.mood]);Kn.addEventListener("pointerdown",n=>{if(Ci(),!!Vr()){if(n.pointerType==="mouse"){dt.lock?n.button===0&&kr():dt.nolock?(ul=!0,Oe.m=0,Oe.t=performance.now()):Bs();return}if(ze.id===null&&n.clientX<innerWidth*.45&&n.clientY>innerHeight*.3){ze.id=n.pointerId,ze.bx=n.clientX,ze.by=n.clientY,ze.x=ze.y=0;let t=bt("#stick");t.hidden=!1,t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",t.firstChild.style.transform=""}else Oe.id===null&&(Oe.id=n.pointerId,Oe.x=n.clientX,Oe.y=n.clientY,Oe.t=performance.now(),Oe.m=0);try{Kn.setPointerCapture(n.pointerId)}catch{}}});Kn.addEventListener("pointermove",n=>{if(n.pointerId===ze.id){let t=(n.clientX-ze.bx)/48,e=(n.clientY-ze.by)/48,i=Math.hypot(t,e),s=Math.min(1,i);i>0&&(t*=s/i,e*=s/i),ze.x=t,ze.y=e,ze.run=i>1.35,bt("#stick").firstChild.style.transform=`translate(${t*34}px,${e*34}px)`}else if(n.pointerId===Oe.id){let t=n.clientX-Oe.x,e=n.clientY-Oe.y;Oe.x=n.clientX,Oe.y=n.clientY,Oe.m+=Math.abs(t)+Math.abs(e),Vr()&&lu(t,e,.0052)}});var vp=n=>{if(n.pointerType==="mouse"){ul&&Oe.m<6&&performance.now()-Oe.t<300&&kr(),ul=!1;return}if(n.pointerId===ze.id)ze.id=null,ze.x=ze.y=0,ze.run=!1,bt("#stick").hidden=!0;else if(n.pointerId===Oe.id&&(Oe.id=null,n.type==="pointerup"&&Oe.m<9&&performance.now()-Oe.t<320&&Vr())){let t=Bh(ue.position,jy(n.clientX,n.clientY),7);t&&kr(t)}};Kn.addEventListener("pointerup",vp);Kn.addEventListener("pointercancel",vp);Kn.addEventListener("contextmenu",n=>n.preventDefault());var Ky=new P,jy=(n,t)=>Ky.set(n/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(ue).sub(ue.position).normalize();bt("#paused").onclick=()=>{Ci(),Bs(),setTimeout(()=>{dt.lock||(dt.nolock=!0,Ia())},700)};bt("#act").onclick=()=>{Ci(),kr()};var cp={};function Qy(n){let t=null;try{t=[...navigator.getGamepads?.()||[]].find(s=>s&&s.connected&&s.axes.length>=4)}catch{}if(!t)return null;let e=s=>Math.abs(s)<.16?0:(s-Math.sign(s)*.16)/.84;lu(e(t.axes[2])*900*n,e(t.axes[3])*700*n,.0032);let i=t.buttons[0]?.pressed;return i&&!cp.a&&kr(),cp.a=i,{x:e(t.axes[0]),y:e(t.axes[1]),run:t.buttons[10]?.pressed||t.buttons[7]?.value>.4}}function kr(n=Jn){if(Gt&&!(n&&n!==Gt.u&&n.kind!=="sit"))return xp();if(!n)return;if(Wd(n,Vt)==="sit"){Gt={u:n,back:{x:Vt.x,z:Vt.z,feet:Vt.feet},k:0,from:ue.position.clone()},Z.sit=n,Me("sit");let i=n.yaw+Ca-dt.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),Gt.dy=i,Gt.y0=dt.yaw,Gt.p0=dt.pitch}Jn=null,cu()}function xp(){Gt&&(Vt.put(Gt.back.x,Gt.back.z,Gt.back.feet),Ne={k:0,from:ue.position.clone(),ms:.55},Gt=null,Z.sit=null)}var hp=null;function cu(){let n=Gt&&!(Jn&&Jn!==Gt.u&&Jn.kind!=="sit")?"Stand up":Jn?Gd(Jn):"";if(n===hp)return;hp=n;let t=bt("#hint"),e=bt("#act");t.hidden=!n,t.querySelector("span").textContent=n,e.hidden=!n,e.textContent=n,bt("#dot").classList.toggle("hit",!!n)}var up;function Qh(n){let t=bt("#where");clearTimeout(up),n?(t.textContent=n,up=setTimeout(()=>{Pa=""},3500)):Pa=""}var hu=()=>{let{x:n,z:t}=Vt,e=Math.round((Vt.feet-.5)/10);for(let[i,s,r,o,a,l]of Fe.zones)if(i===e&&n>r&&n<o&&t>a&&t<l)return s;return"ext"},te=new P,uu=new P,Ea=new P,ml={x:0,y:0,z:0,r:[1,0]};function tM(n){let t=Qy(n);rn.ArrowLeft&&(dt.yaw+=1.9*n),rn.ArrowRight&&(dt.yaw-=1.9*n);let e=(rn.KeyW||rn.ArrowUp?1:0)-(rn.KeyS||rn.ArrowDown?1:0)-ze.y-(t?.y||0),i=(rn.KeyD?1:0)-(rn.KeyA?1:0)+ze.x+(t?.x||0);Vr()||(e=i=0);let s=Math.hypot(e,i);s>1&&(e/=s,i/=s),Gt&&s>.5&&Gt.k>=1&&xp();let r=Vt.x>15,o=rn.ShiftLeft||rn.ShiftRight||ze.run||t?.run,a=(o?9.5:5)*(r?1.15:1),l=Math.sin(dt.yaw),c=Math.cos(dt.yaw);Gt||Vt.step(n,(-l*e+c*i)*a,(-c*e-l*i)*a);let h=Z.run&&cl&&Math.abs(Vt.x-cl[0])<1&&Math.abs(Vt.z-cl[1])<2.2&&Math.abs(Vt.feet-20.55)<.4,u=h?6.5:Vt.moving;$h+=u*n/2.55*Ca;let f=ss(u/5,0,1.4)*(Gt?0:1),p=Math.sin($h*1),v=p>0?1:-1;v!==Jh&&u>1.2&&!Gt&&!Vt.inLift?(Jh=v,Me("step",Vt.m,u>6.5)):u<=1.2&&(Jh=v);let _=is.over(Vt.x,Vt.z,Vt.feet),m=Math.min(5.35,_-.3+Math.min(.25,Vt.feet-Vt.y));if(ll+=(m-ll)*(1-Math.exp(-n*12)),te.set(Vt.x+c*p*.035*f,Vt.y+ll+(Math.abs(Math.cos($h))-.6)*.085*f,Vt.z-l*p*.035*f),Gt){Gt.k=Math.min(1,Gt.k+n/.75);let d=Gt.k*Gt.k*(3-2*Gt.k),E=Gt.u,w=E.lv*10+E.eye[1],M=E.swing?Z.jhula.a:0;if(te.set(E.eye[0],w,E.eye[2]),E.swing){te.x+=-Math.sin(M)*0;let C=Math.sin(M)*5.6;te.x+=Math.sin(E.yaw)*-C,te.z+=Math.cos(E.yaw)*-C,te.y+=(1-Math.cos(M))*5.6}te.lerpVectors(Gt.from,te,d),Gt.k<1?(dt.yaw=Gt.y0+Gt.dy*d,dt.pitch=Gt.p0*(1-d)-.06*d):Gt.done||(Gt.done=!0)}if(Ne){Ne.k=Math.min(1,Ne.k+n/Ne.ms);let d=Ne.k*Ne.k*(3-2*Ne.k);te.lerpVectors(Ne.from,te,d),Ne.yaw!==void 0&&(dt.yaw=Ne.yaw+Ne.dy*d,dt.pitch=Ne.p+(Ne.p1-Ne.p)*d),Ne.k>=1&&(Ne=null)}ue.position.copy(te),ue.rotation.set(dt.pitch,dt.yaw,p*.0022*f,"YXZ"),ue.updateMatrixWorld(!0),uu.set(0,0,-1).applyQuaternion(ue.quaternion),ml={x:te.x,y:te.y,z:te.z,r:[c,-l]}}function eM(n){let t=Vt.x<15&&Vt.feet<39.5&&!["ver","bal","bal3","terr","park","cow"].includes(Aa),e=t?.16:Vt.x<15?.6:1,i=dt.mood==="night";Un("street","street",.3*e*(i?.5:1)),Un("night","night",i?e*.9:0),i||Fd(n,.5*e)}var nM=n=>{Rd.lo.value=Z.film.on&&n==="thea"?.05:xa[Ds].lo},Aa="ext";var _p=[];function iM(){let n=null,t=0;for(let e of _p){if(e.up!==null&&(e.c.y=e.up+Z.lift.y),Math.abs(e.c.y-te.y)>6)continue;Ea.subVectors(te,e.c);let i=Ea.dot(e.n),s=Ea.length();if(i<.15||s>15)continue;Ea.multiplyScalar(-1/s);let r=Ea.dot(uu);if(r<.2&&s>e.r*1.6)continue;let o=e.r*e.r*i/s**3*(.4+Math.max(0,r));o>t&&Xd(te,e.c.x+e.n.x*.3,e.c.y,e.c.z+e.n.z*.3)&&(t=o,n=e)}return n}var tu=0;var hl=0,Ta=[];function yp(n){if(requestAnimationFrame(yp),document.hidden){ol=n;return}let t=(n-ol)/1e3,e=ss(t,.001,.06);if(ol=n,dt.t+=e,Q.uTime.value=dt.t%3600,dt.stop)return;if(dt.ui==="over"){Dr(e,dt.t,Vt,{x:0,y:60,z:0,r:[1,0]})&&Ue(4),tp(e)&&Yo(rp(),e,{probe:fp()});return}if(dt.ui==="start"){let r=dt.t*.05,o=innerWidth/innerHeight;ue.fov=o<.8?76:62,ue.position.set(43.5,5.2,7.5+Math.sin(r)*2.2),ue.lookAt(8,o<.8?21:21.5,-.6),ue.updateProjectionMatrix(),ue.updateMatrixWorld(!0),te.copy(ue.position),Dr(e,dt.t,Vt,{x:42,y:5,z:8,r:[0,1]}),ce.on=!0,ce.apply(ce.at(te.x,te.y,te.z)),Yo(ue,e,{}),dp(t);return}if(tM(e),Dr(e,dt.t,Vt,ml),Aa=hu(),nM(Aa),(ap-=e)<0){ap=.2;let r=$y();r!==Pa&&(Pa=r,bt("#where").textContent=r),(!Gt||Gt.k>=1)&&(Jn=Vr()?Bh(ue.position,uu):null,Gt&&Jn===Gt.u&&(Jn=null),cu()),aM(),eM(.2)}ce.on=!0,ce.apply(ce.at(te.x,te.y,te.z));let i=Math.floor((te.y-.6)/10),s={probe:fp()};we.planar&&i>=1&&i<5&&te.x<15&&!["terr","bal","bal3","ver"].includes(Aa)&&(s.plane=i*10),we.mirror&&(s.mirror=iM());for(let r in Oo)Oo[r].value=Z.tv[r]?1.15:0;n-op>450&&Object.keys(Z.tv).some(r=>Z.tv[r]&&+r[0]===i&&!r.endsWith("f")&&!r.endsWith("|2")||Z.tv[r]&&r==="3|2"&&i===3)&&(op=n,Td(sM())),dt.nodraw||Yo(ue,e,s),dp(t)}var zr,ns;function sM(){zr||(zr=document.createElement("canvas"),zr.width=480,zr.height=270,ns=new ra(zr),ns.flipY=!1,ns.colorSpace="",ns.premultiplyAlpha=!1,ns.generateMipmaps=!1,ns.minFilter=Xe);let n=zr.getContext("2d");return n.clearRect(0,0,480,270),n.font='600 17px "Anek Latin",sans-serif',n.fillStyle="#fff",n.fillText("CAM 1  MAIN GATE",16,28),n.fillText(new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}),16,256),n.fillStyle="#ff4a3a",n.beginPath(),n.arc(458,22,6,0,7),n.fill(),ns.needsUpdate=!0,ns}function fp(){if(Zy++%(Ii?9:3))return null;let n=Us.filter(t=>t.dirty);return n.length?n.find(t=>t.g===Aa)||n.sort((t,e)=>Math.hypot(t.c[0]-te.x,(t.c[1]-te.y)*2,t.c[2]-te.z)-Math.hypot(e.c[0]-te.x,(e.c[1]-te.y)*2,e.c[2]-te.z))[0]:null}function dp(n){if(n>.4||dt.t<5||(Ta.push(n),Ta.length<50))return;let t=Ta.sort((e,i)=>e-i)[25];Ta.length=0,t>(Ii?1/34:1/50)?++tu>1&&hl<6&&(hl++,tu=0,hl===3&&we.planar?we.planar=0:we.pr=Math.max(.6,we.pr*.87),La(!0)):tu=0}function La(n){if(!Xt)return;let t=innerWidth,e=innerHeight;n&&Pd(),Id(t,e,we.pr),ue&&(ue.aspect=t/e,ue.fov=t<e?78:t/e>2?58:66,ue.updateProjectionMatrix()),Zh()}var pp;addEventListener("resize",()=>{clearTimeout(pp),pp=setTimeout(()=>La(),90)});var Ra={};function rM(n){if(Ra[n])return Ra[n];let t=document.createElement("canvas");t.width=432,t.height=296;let e=t.getContext("2d"),i=12.6;e.translate(216,148),e.scale(i,i);let o=au.dataset.mode==="night";e.fillStyle=o?"rgba(255,240,225,.1)":"rgba(120,90,60,.12)";for(let a of is.floors)a.lv===n&&e.fillRect(a.r[0],a.r[2],a.r[1]-a.r[0]+.03,a.r[3]-a.r[2]+.03);e.fillStyle=o?"rgba(255,240,225,.22)":"rgba(120,90,60,.24)";for(let a of is.solids)a.lv===n&&a.dyn<0&&a.y1-a.y0<6&&(e.save(),e.translate(a.x,a.z),e.rotate(-a.ry),e.fillRect(-a.hx,-a.hz,a.hx*2,a.hz*2),e.restore());e.strokeStyle=o?"rgba(255,240,225,.4)":"rgba(60,42,30,.4)",e.lineWidth=.07;for(let a of is.treads)a.lv===n&&(e.beginPath(),a.p.forEach((l,c)=>c?e.lineTo(...l):e.moveTo(...l)),e.closePath(),e.stroke());e.fillStyle=o?"#f4ece2":"#2b211b";for(let a of is.solids)a.lv===n&&a.dyn<0&&a.y1-a.y0>=6&&(e.save(),e.translate(a.x,a.z),e.rotate(-a.ry),e.fillRect(-a.hx,-a.hz,a.hx*2,a.hz*2),e.restore());return Ra[n]=t}var mn=bt("#map canvas").getContext("2d");function aM(){if(Ii)return;let n=ss(Math.round((Vt.feet-.3)/10),0,4);mn.clearRect(0,0,432,296);let t=ss(216+Vt.x*12.6,14,418),e=ss(148+Vt.z*12.6,14,282);mn.drawImage(rM(n),0,0),mn.save(),mn.translate(t,e),mn.rotate(-dt.yaw),mn.fillStyle=au.dataset.mode==="night"?"#e2553a":"#b8321c",mn.beginPath(),mn.moveTo(0,-15),mn.lineTo(10,11),mn.lineTo(0,5),mn.lineTo(-10,11),mn.closePath(),mn.fill(),mn.restore()}function gl(n,t){if(sp(),pl("walk"),La(),fu(),Gt=null,Z.sit=null,Pa="",Vt.vx=Vt.vz=0,n)Vt.put(n[0],n[1],n[2]),dt.yaw=n[3],dt.pitch=n[4]??-.04,Ne=null,Cr();else if(Vt.put(27,-3.4,-1.05),t){let e=new Vn().setFromQuaternion(ue.quaternion,"YXZ"),i=Ca/2+.12-e.y;i=Math.atan2(Math.sin(i),Math.cos(i)),Ne={k:0,ms:2.4,from:ue.position.clone(),yaw:e.y,dy:i,p:e.x,p1:.05},dt.yaw=e.y}else dt.yaw=Ca/2+.12,dt.pitch=.05,Cr();ll=5.35,Ta.length=0,Ii||(bt("#keys").hidden=!1,bt("#keys").style.opacity=1,clearTimeout(dt.kt),dt.kt=setTimeout(()=>{bt("#keys").style.opacity=0,setTimeout(()=>{bt("#keys").hidden=!0},900)},9e3)),Ia()}var fu=()=>{bt("#swap").innerHTML=dt.ui==="over"?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.500" r="1.800"/><path d="M12.500 8.500l-3 4 3.500 3v5.500M9.500 12.500l-1 4-3 3.500M12.500 8.500l2.500 3.500 3.500 1"/></svg><span>Walk</span>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V9l8-5 8 5v11M4 20h16M9 20v-6h6v6"/></svg><span class="wide">Whole house</span>',bt("#swap").setAttribute("aria-label",dt.ui==="over"?"Walk through the house":"See the whole house from outside")};function Mp(){document.exitPointerLock?.(),pl("over"),Gt=null,Z.sit=null,Ne=null,cu(),ip(ue.position.clone()),fu(),Cr(),bt("#paused").hidden=!0}var fl=n=>{bt("#black").classList.add("on"),setTimeout(()=>{n(),setTimeout(()=>bt("#black").classList.remove("on"),90)},300)};bt("#walkin").onclick=()=>{Ci(),Bs(),gl(null,!0)};bt("#seeall").onclick=()=>{Ci(),Mp()};bt("#swap").onclick=()=>{if(Ci(),dt.ui==="over"){let n=et.room&&Fe.spots[et.room.id];Bs(),fl(()=>gl(n||null))}else fl(Mp)};bt("#walkhere").onclick=()=>{Ci();let n=Fe.spots[et.room.id];Bs(),fl(()=>gl(n))};function du(){document.exitPointerLock?.(),bt("#goto").showModal(),bt("#paused").hidden=!0}bt("#places").onclick=du;bt("#map").onclick=du;function oM(){bt("#gl").innerHTML='<h3>Outside</h3><div class="list"><button data-s="gate">Road, in front of the gate</button></div>'+[0,1,2,3,4].map(n=>`<h3>${Sa[n]}</h3><div class="list">${Fe.rooms.filter(t=>t.l===n&&Fe.spots[t.id]).map(t=>`<button data-s="${t.id}">${t.name}</button>`).join("")}</div>`).join(""),bt("#gl").onclick=n=>{let t=n.target.closest("button");if(!t)return;bt("#goto").close(),Bs();let e=t.dataset.s;fl(()=>gl(e==="gate"?null:Fe.spots[e]))}}bt("#more").onclick=()=>{document.exitPointerLock?.(),bt("#sheet").showModal(),bt("#paused").hidden=!0};for(let n of["#goto","#sheet"]){let t=bt(n);t.querySelector(".x").onclick=()=>t.close(),t.addEventListener("click",e=>{e.target===t&&t.close()}),t.addEventListener("close",()=>{dt.ui==="walk"&&(Bs(),setTimeout(Ia,400))})}bt("#mode").onclick=n=>{let t=n.target.closest("button");t&&gp(t.dataset.m)};var bp=()=>document.querySelectorAll("[data-q]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.q===zs));bt("#quality").onclick=n=>{let t=n.target.closest("button");t&&(zs=t.dataset.q,dl.set("q",zs),Object.assign(we,eu[zs==="auto"?mp():zs]),hl=0,Q.uShP.value.z=we.taps,La(!0),Ue(),bp(),we.tex==="hi"&&nu==="lo"&&(nu="hi",yh(we,()=>{},(e,i)=>{i&&(Rs[e].value.dispose(),Rs[e].value=i,Ue(8))})))};bp();bt("#speed").value=dt.speed;bt("#speed").oninput=n=>{dt.speed=+n.target.value,dl.set("speed",dt.speed)};bt("#snd").onclick=n=>{Ci();let t=n.currentTarget.getAttribute("aria-pressed")!=="true";n.currentTarget.setAttribute("aria-pressed",t),Ud(!t)};var Sp=n=>{for(let t in Z.lamp)t!=="ext"&&t!=="lift"&&(Z.lamp[t]=n);Ue(60)};bt("#lamps").onclick=()=>Sp(!0);bt("#dark").onclick=()=>Sp(!1);Kn.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),Yy++)return;let t=document.createElement("div");t.id="paused",t.innerHTML="<span>The graphics card dropped the picture. Tap to load the house again.</span>",t.onclick=()=>location.reload(),ou.append(t)});pl("load");Jy().then(()=>{oM(),fu()}).catch(n=>{console.error(n);let t=bt("#msg");t&&(t.textContent=/webgl2/i.test(n.message)?"The 3D view needs a browser with WebGL 2 switched on.":"The house could not be loaded. Check the connection and reload the page.")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
