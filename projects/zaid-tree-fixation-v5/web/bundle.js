(()=>{var op=0,uu=1,ap=2;var va=1,cp=2,Qn=3,pn=0,vt=1,Ut=2,bi=0,ws=1,du=2,fu=3,pu=4,lp=5,Yi=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,_p=203,Uc=204,Fc=205,xp=206,yp=207,vp=208,Ep=209,Mp=210,bp=211,Sp=212,Tp=213,wp=214,Hc=0,Oc=1,Bc=2,Ps=3,kc=4,zc=5,Vc=6,Gc=7,Pd=0,Ap=1,Rp=2,Si=0,Cp=1,Pp=2,Ip=3,Ql=4,Lp=5,Dp=6,Np=7,mu="attached",Up="detached",Id=300,Is=301,Ls=302,mr=303,Wc=304,Ea=306,mn=1e3,Bn=1001,gr=1002,en=1003,eh=1004;var bs=1005;var Ft=1006,cr=1007;var fn=1008;var ii=1009,Ld=1010,Dd=1011,_r=1012,th=1013,Ki=1014,on=1015,qn=1016,nh=1017,ih=1018,Ds=1020,Nd=35902,Ud=1021,Fd=1022,wn=1023,Hd=1024,Od=1025,As=1026,Ns=1027,sh=1028,rh=1029,Bd=1030,oh=1031;var ah=1033,Lo=33776,Do=33777,No=33778,Uo=33779,Xc=35840,qc=35841,Yc=35842,Zc=35843,$c=36196,Kc=37492,Jc=37496,jc=37808,Qc=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,rl=37815,ol=37816,al=37817,cl=37818,ll=37819,hl=37820,ul=37821,Fo=36492,dl=36494,fl=36495,kd=36283,pl=36284,ml=36285,gl=36286;var Us=2300,Fs=2301,Qa=2302,gu=2400,_u=2401,xu=2402,Fp=2500;var zd=0,Ma=1,Ur=2,Hp=3200,Op=3201;var Vd=0,Bp=1,Ei="",wt="srgb",Ht="srgb-linear",ch="display-p3",ba="display-p3-linear",Oo="linear",Tt="srgb",Bo="rec709",ko="p3";var cs=7680;var yu=519,kp=512,zp=513,Vp=514,Gd=515,Gp=516,Wp=517,Xp=518,qp=519,_l=35044;var vu="300 es",ni=2e3,zo=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,lr=Math.PI/180,Hs=180/Math.PI;function An(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function lh(i,e){return(i%e+e)%e}function Yp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zp(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function $p(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function Kp(i,e=1){return e-Math.abs(lh(i,e*2)-e)}function Jp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function e0(i,e){return i+Math.random()*(e-i)}function t0(i){return i*(.5-Math.random())}function n0(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i0(i){return i*lr}function s0(i){return i*Hs}function r0(i){return(i&i-1)===0&&i!==0}function o0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function a0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function c0(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),l=a(t/2),o=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(c*h,l*u,l*d,c*o);break;case"YZY":i.set(l*d,c*h,l*u,c*o);break;case"ZXZ":i.set(l*u,l*d,c*h,c*o);break;case"XZX":i.set(c*h,l*m,l*f,c*o);break;case"YXY":i.set(l*f,c*h,l*m,c*o);break;case"ZYZ":i.set(l*m,l*f,c*h,c*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wd={DEG2RAD:lr,RAD2DEG:Hs,generateUUID:An,clamp:Nt,euclideanModulo:lh,mapLinear:Yp,inverseLerp:Zp,lerp:hr,damp:$p,pingpong:Kp,smoothstep:Jp,smootherstep:jp,randInt:Qp,randFloat:e0,randFloatSpread:t0,seededRandom:n0,degToRad:i0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:o0,floorPowerOfTwo:a0,setQuaternionFromProperEuler:c0,normalize:gt,denormalize:On},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,a,c,l,o){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,o)}set(e,t,n,s,r,a,c,l,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],l=n[6],o=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],v=s[4],_=s[7],A=s[2],b=s[5],E=s[8];return r[0]=a*x+c*M+l*A,r[3]=a*p+c*v+l*b,r[6]=a*g+c*_+l*E,r[1]=o*x+h*M+u*A,r[4]=o*p+h*v+u*b,r[7]=o*g+h*_+u*E,r[2]=d*x+f*M+m*A,r[5]=d*p+f*v+m*b,r[8]=d*g+f*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8];return t*a*h-t*c*o-n*r*h+n*c*l+s*r*o-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8],u=h*a-c*o,d=c*l-h*r,f=o*r-a*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*o-h*n)*x,e[2]=(c*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-c*t)*x,e[6]=f*x,e[7]=(n*l-o*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let l=Math.cos(r),o=Math.sin(r);return this.set(n*l,n*o,-n*(l*a+o*c)+a+e,-s*o,s*l,-s*(-o*a+l*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(ec.makeScale(e,t)),this}rotate(e){return this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ec=new nt;function Xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=xr("canvas");return i.style.display="block",i}var Mu={};function Ho(i){i in Mu||(Mu[i]=!0,console.warn(i))}function h0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function u0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function d0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var bu=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Su=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),js={[Ht]:{transfer:Oo,primaries:Bo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[wt]:{transfer:Tt,primaries:Bo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ba]:{transfer:Oo,primaries:ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Su),fromReference:i=>i.applyMatrix3(bu)},[ch]:{transfer:Tt,primaries:ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Su),fromReference:i=>i.applyMatrix3(bu).convertLinearToSRGB()}},f0=new Set([Ht,ba]),lt={enabled:!0,_workingColorSpace:Ht,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!f0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=js[e].toReference,s=js[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return js[i].primaries},getTransfer:function(i){return i===Ei?Oo:js[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(js[e].luminanceCoefficients)}};function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,xl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=xr("canvas")),ls.width=e.width,ls.height=e.height;let n=ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p0=0,Vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(nc(s[a].image)):r.push(nc(s[a]))}else r=nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m0=0,Xt=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Ft,a=fn,c=wn,l=ii,o=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=An(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=c,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Id;Xt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,o=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(o+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(o+1)/2,_=(f+1)/2,A=(g+1)/2,b=(h+d)/4,E=(u+x)/4,T=(m+p)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=E/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((o+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let c=0;c<a;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let l=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(c===0){e[t+0]=l,e[t+1]=o,e[t+2]=h,e[t+3]=u;return}if(c===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==d||o!==f||h!==m){let p=1-c,g=l*d+o*f+h*m+u*x,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let A=Math.sqrt(v),b=Math.atan2(A,g*M);p=Math.sin(p*b)/A,c=Math.sin(c*b)/A}let _=c*M;if(l=l*p+d*_,o=o*p+f*_,h=h*p+m*_,u=u*p+x*_,p===1-c){let A=1/Math.sqrt(l*l+o*o+h*h+u*u);l*=A,o*=A,h*=A,u*=A}}e[t]=l,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],l=n[s+1],o=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=c*m+h*u+l*f-o*d,e[t+1]=l*m+h*d+o*u-c*f,e[t+2]=o*m+h*f+c*d-l*u,e[t+3]=h*m-c*u-l*d-o*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,l=Math.sin,o=c(n/2),h=c(s/2),u=c(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+o*f*m,this._y=o*f*u-d*h*m,this._z=o*h*m+d*f*u,this._w=o*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+o*f*m,this._y=o*f*u-d*h*m,this._z=o*h*m-d*f*u,this._w=o*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-o*f*m,this._y=o*f*u+d*h*m,this._z=o*h*m+d*f*u,this._w=o*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-o*f*m,this._y=o*f*u+d*h*m,this._z=o*h*m-d*f*u,this._w=o*h*u+d*f*m;break;case"YZX":this._x=d*h*u+o*f*m,this._y=o*f*u+d*h*m,this._z=o*h*m-d*f*u,this._w=o*h*u-d*f*m;break;case"XZY":this._x=d*h*u-o*f*m,this._y=o*f*u-d*h*m,this._z=o*h*m+d*f*u,this._w=o*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],l=t[9],o=t[2],h=t[6],u=t[10],d=n+c+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-o)*f,this._z=(a-s)*f}else if(n>c&&n>u){let f=2*Math.sqrt(1+n-c-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+o)/f}else if(c>u){let f=2*Math.sqrt(1+c-n-u);this._w=(r-o)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-c);this._w=(a-s)/f,this._x=(r+o)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,l=t._y,o=t._z,h=t._w;return this._x=n*h+a*c+s*o-r*l,this._y=s*h+a*l+r*c-n*o,this._z=r*h+a*o+n*l-s*c,this._w=a*h-n*c-s*l-r*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,c=a*e._w+n*e._x+s*e._y+r*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-c*c;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let o=Math.sqrt(l),h=Math.atan2(o,c),u=Math.sin((1-t)*h)/o,d=Math.sin(t*h)/o;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,l=e.w,o=2*(a*s-c*n),h=2*(c*t-r*s),u=2*(r*n-a*t);return this.x=t+l*o+a*u-c*h,this.y=n+l*h+c*o-r*u,this.z=s+l*u+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*a-n*l,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new R,Tu=new tn,gn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),no.subVectors(this.max,Qs),hs.subVectors(e.a,Qs),us.subVectors(e.b,Qs),ds.subVectors(e.c,Qs),mi.subVectors(us,hs),gi.subVectors(ds,us),ki.subVectors(hs,ds);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,mi.z,0,-mi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!sc(t,hs,us,ds,no)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,hs,us,ds,no))?!1:(io.crossVectors(mi,gi),t=[io.x,io.y,io.z],sc(t,hs,us,ds,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new R,new R,new R,new R,new R,new R,new R,new R],Un=new R,to=new gn,hs=new R,us=new R,ds=new R,mi=new R,gi=new R,ki=new R,Qs=new R,no=new R,io=new R,zi=new R;function sc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let c=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),o=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,o,h),Math.min(l,o,h))>c)return!1}return!0}var g0=new gn,er=new R,rc=new R,_n=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):g0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(rc)),this.expandByPoint(er.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new R,oc=new R,so=new R,_i=new R,ac=new R,ro=new R,cc=new R,Os=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),c=_i.dot(this.direction),l=-_i.dot(so),o=_i.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-c,d=a*c-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*c)+d*(a*u+d+2*l)+o}else d=r,u=Math.max(0,-(a*d+c)),f=-u*u+d*(d+2*l)+o;else d=-r,u=Math.max(0,-(a*d+c)),f=-u*u+d*(d+2*l)+o;else d<=-m?(u=Math.max(0,-(-a*r+c)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+o):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+o):(u=Math.max(0,-(a*r+c)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+o);else d=a>0?-r:r,u=Math.max(0,-(a*d+c)),f=-u*u+d*(d+2*l)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oc).addScaledVector(so,d),f}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,l=n+a;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,l,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(n=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(n=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(c=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(c=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){ac.subVectors(t,e),ro.subVectors(n,e),cc.crossVectors(ac,ro);let a=this.direction.dot(cc),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;_i.subVectors(this.origin,e);let l=c*this.direction.dot(ro.crossVectors(_i,ro));if(l<0)return null;let o=c*this.direction.dot(ac.cross(_i));if(o<0||l+o>a)return null;let h=-c*_i.dot(cc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,a,c,l,o,h,u,d,f,m,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,o,h,u,d,f,m,x,p)}set(e,t,n,s,r,a,c,l,o,h,u,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=l,g[2]=o,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),l=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=c*h,x=c*u;t[0]=l*h,t[4]=-l*u,t[8]=o,t[1]=f+m*o,t[5]=d-x*o,t[9]=-c*l,t[2]=x-d*o,t[6]=m+f*o,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=o*h,x=o*u;t[0]=d+x*c,t[4]=m*c-f,t[8]=a*o,t[1]=a*u,t[5]=a*h,t[9]=-c,t[2]=f*c-m,t[6]=x+d*c,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=o*h,x=o*u;t[0]=d-x*c,t[4]=-a*u,t[8]=m+f*c,t[1]=f+m*c,t[5]=a*h,t[9]=x-d*c,t[2]=-a*o,t[6]=c,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=c*h,x=c*u;t[0]=l*h,t[4]=m*o-f,t[8]=d*o+x,t[1]=l*u,t[5]=x*o+d,t[9]=f*o-m,t[2]=-o,t[6]=c*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*o,m=c*l,x=c*o;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-c*h,t[2]=-o*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*o,m=c*l,x=c*o;t[0]=l*h,t[4]=-u,t[8]=o*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=c*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,x0)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),oo.crossVectors(un,xi),s[0]=xi.x,s[4]=oo.x,s[8]=un.x,s[1]=xi.y,s[5]=oo.y,s[9]=un.y,s[2]=xi.z,s[6]=oo.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],l=n[8],o=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],v=n[7],_=n[11],A=n[15],b=s[0],E=s[4],T=s[8],P=s[12],y=s[1],S=s[5],N=s[9],F=s[13],D=s[2],O=s[6],U=s[10],te=s[14],V=s[3],ie=s[7],re=s[11],le=s[15];return r[0]=a*b+c*y+l*D+o*V,r[4]=a*E+c*S+l*O+o*ie,r[8]=a*T+c*N+l*U+o*re,r[12]=a*P+c*F+l*te+o*le,r[1]=h*b+u*y+d*D+f*V,r[5]=h*E+u*S+d*O+f*ie,r[9]=h*T+u*N+d*U+f*re,r[13]=h*P+u*F+d*te+f*le,r[2]=m*b+x*y+p*D+g*V,r[6]=m*E+x*S+p*O+g*ie,r[10]=m*T+x*N+p*U+g*re,r[14]=m*P+x*F+p*te+g*le,r[3]=M*b+v*y+_*D+A*V,r[7]=M*E+v*S+_*O+A*ie,r[11]=M*T+v*N+_*U+A*re,r[15]=M*P+v*F+_*te+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],l=e[9],o=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15];return m*(+r*l*u-s*o*u-r*c*d+n*o*d+s*c*f-n*l*f)+x*(+t*l*f-t*o*d+r*a*d-s*a*f+s*o*h-r*l*h)+p*(+t*o*u-t*c*f-r*a*u+n*a*f+r*c*h-n*o*h)+g*(-s*c*h-t*l*u+t*c*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],o=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],M=u*p*o-x*d*o+x*l*f-c*p*f-u*l*g+c*d*g,v=m*d*o-h*p*o-m*l*f+a*p*f+h*l*g-a*d*g,_=h*x*o-m*u*o+m*c*f-a*x*f-h*c*g+a*u*g,A=m*u*l-h*x*l-m*c*d+a*x*d+h*c*p-a*u*p,b=t*M+n*v+s*_+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=M*E,e[1]=(x*d*r-u*p*r-x*s*f+n*p*f+u*s*g-n*d*g)*E,e[2]=(c*p*r-x*l*r+x*s*o-n*p*o-c*s*g+n*l*g)*E,e[3]=(u*l*r-c*d*r-u*s*o+n*d*o+c*s*f-n*l*f)*E,e[4]=v*E,e[5]=(h*p*r-m*d*r+m*s*f-t*p*f-h*s*g+t*d*g)*E,e[6]=(m*l*r-a*p*r-m*s*o+t*p*o+a*s*g-t*l*g)*E,e[7]=(a*d*r-h*l*r+h*s*o-t*d*o-a*s*f+t*l*f)*E,e[8]=_*E,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*g-t*u*g)*E,e[10]=(a*x*r-m*c*r+m*n*o-t*x*o-a*n*g+t*c*g)*E,e[11]=(h*c*r-a*u*r-h*n*o+t*u*o+a*n*f-t*c*f)*E,e[12]=A*E,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*p+t*u*p)*E,e[14]=(m*c*s-a*x*s-m*n*l+t*x*l+a*n*p-t*c*p)*E,e[15]=(a*u*s-h*c*s+h*n*l-t*u*l-a*n*d+t*c*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,l=e.z,o=r*a,h=r*c;return this.set(o*a+n,o*c-s*l,o*l+s*c,0,o*c+s*l,h*c+n,h*l-s*a,0,o*l-s*c,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,l=t._w,o=r+r,h=a+a,u=c+c,d=r*o,f=r*h,m=r*u,x=a*h,p=a*u,g=c*u,M=l*o,v=l*h,_=l*u,A=n.x,b=n.y,E=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+_)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(d+g))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(m+v)*E,s[9]=(p-M)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),c=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let o=1/r,h=1/a,u=1/c;return Fn.elements[0]*=o,Fn.elements[1]*=o,Fn.elements[2]*=o,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,a,c=ni){let l=this.elements,o=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(c===ni)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(c===zo)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=o,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=ni){let l=this.elements,o=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*o,f=(n+s)*h,m,x;if(c===ni)m=(a+r)*u,x=-2*u;else if(c===zo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=2*o,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fs=new R,Fn=new $e,_0=new R(0,0,0),x0=new R(1,1,1),xi=new R,oo=new R,un=new R,wu=new $e,Au=new tn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],l=s[1],o=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y0=0,Ru=new R,ps=new tn,$n=new $e,ao=new R,tr=new R,v0=new R,E0=new tn,Cu=new R(1,0,0),Pu=new R(0,1,0),Iu=new R(0,0,1),Lu={type:"added"},M0={type:"removed"},ms={type:"childadded",child:null},lc={type:"childremoved",child:null},Et=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Gn,n=new tn,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new nt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(tr,ao,this.up):$n.lookAt(ao,tr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ps.setFromRotationMatrix($n),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),ms.child=e,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let o=0,h=l.length;o<h;o++){let u=l[o];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,o=this.material.length;l<o;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=a(e.geometries),l=a(e.materials),o=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(c){let l=[];for(let o in c){let h=c[o];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new R(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new R,Kn=new R,hc=new R,Jn=new R,gs=new R,_s=new R,Du=new R,uc=new R,dc=new R,fc=new R,pc=new ot,mc=new ot,gc=new ot,Zi=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),Kn.subVectors(n,t),hc.subVectors(e,t);let a=Hn.dot(Hn),c=Hn.dot(Kn),l=Hn.dot(hc),o=Kn.dot(Kn),h=Kn.dot(hc),u=a*o-c*c;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(o*l-c*h)*d,m=(a*h-c*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,c,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(c,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),Kn.subVectors(e,t),Hn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Hn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;gs.subVectors(s,n),_s.subVectors(r,n),uc.subVectors(e,n);let l=gs.dot(uc),o=_s.dot(uc);if(l<=0&&o<=0)return t.copy(n);dc.subVectors(e,s);let h=gs.dot(dc),u=_s.dot(dc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*o;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(gs,a);fc.subVectors(e,r);let f=gs.dot(fc),m=_s.dot(fc);if(m>=0&&f<=m)return t.copy(r);let x=f*o-l*m;if(x<=0&&o>=0&&m<=0)return c=o/(o-m),t.copy(n).addScaledVector(_s,c);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Du.subVectors(r,s),c=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Du,c);let g=1/(p+x+d);return a=x*g,c=d*g,t.copy(n).addScaledVector(gs,a).addScaledVector(_s,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},co={h:0,s:0,l:0};function _c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=lh(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_c(a,r,e+1/3),this.g=_c(a,r,e),this.b=_c(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=tc(e.r),this.g=tc(e.g),this.b=tc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return lt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Nt(Qt.r*255,0,255))*65536+Math.round(Nt(Qt.g*255,0,255))*256+Math.round(Nt(Qt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),c=Math.min(n,s,r),l,o,h=(c+a)/2;if(c===a)l=0,o=0;else{let u=a-c;switch(o=h<=.5?u/(a+c):u/(2-a-c),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=o,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=wt){lt.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(co);let n=hr(yi.h,co.h,t),s=hr(yi.s,co.s,t),r=hr(yi.l,co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new qe;qe.NAMES=qd;var b0=0,xn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=An(),this.name="",this.type="Material",this.blending=ws,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fc&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let l=r[c];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xt=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ti=S0();function S0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let o=l-127;o<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):o<-14?(n[l]=1024>>-o-14,n[l|256]=1024>>-o-14|32768,s[l]=-o-1,s[l|256]=-o-1):o<=15?(n[l]=o+15<<10,n[l|256]=o+15<<10|32768,s[l]=13,s[l|256]=13):o<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let l=1;l<1024;++l){let o=l<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[l]=o|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(c[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function T0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Nt(i,-65504,65504),ti.floatView[0]=i;let e=ti.uint32View[0],t=e>>23&511;return ti.baseTable[t]+((e&8388607)>>ti.shiftTable[t])}function w0(i){let e=i>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[e]+(i&1023)]+ti.exponentTable[e],ti.floatView[0]}var Fr={toHalfFloat:T0,fromHalfFloat:w0},Dt=new R,lo=new xe,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var Xo=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},A0=0,Tn=new $e,xc=new Et,xs=new R,dn=new gn,nr=new gn,Wt=new R,Mt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?qo:Xo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];nr.setFromBufferAttribute(c),this.morphTargetsRelative?(Wt.addVectors(dn.min,nr.min),dn.expandByPoint(Wt),Wt.addVectors(dn.max,nr.max),dn.expandByPoint(Wt)):(dn.expandByPoint(nr.min),dn.expandByPoint(nr.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],l=this.morphTargetsRelative;for(let o=0,h=c.count;o<h;o++)Wt.fromBufferAttribute(c,o),l&&(xs.fromBufferAttribute(e,o),Wt.add(xs)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),c=[],l=[];for(let T=0;T<n.count;T++)c[T]=new R,l[T]=new R;let o=new R,h=new R,u=new R,d=new xe,f=new xe,m=new xe,x=new R,p=new R;function g(T,P,y){o.fromBufferAttribute(n,T),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,y),h.sub(o),u.sub(o),f.sub(d),m.sub(d);let S=1/(f.x*m.y-m.x*f.y);isFinite(S)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(S),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(S),c[T].add(x),c[P].add(x),c[y].add(x),l[T].add(p),l[P].add(p),l[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,P=M.length;T<P;++T){let y=M[T],S=y.start,N=y.count;for(let F=S,D=S+N;F<D;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new R,_=new R,A=new R,b=new R;function E(T){A.fromBufferAttribute(s,T),b.copy(A);let P=c[T];v.copy(P),v.sub(A.multiplyScalar(A.dot(P))).normalize(),_.crossVectors(b,P);let S=_.dot(l[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,S)}for(let T=0,P=M.length;T<P;++T){let y=M[T],S=y.start,N=y.count;for(let F=S,D=S+N;F<D;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,c=new R,l=new R,o=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.fromBufferAttribute(n,p),c.add(h),l.add(h),o.add(h),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,o.x,o.y,o.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(c,l){let o=c.array,h=c.itemSize,u=c.normalized,d=new o.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){c.isInterleavedBufferAttribute?f=l[x]*c.data.stride+c.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=o[f++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],o=e(l,n);t.setAttribute(c,o)}let r=this.morphAttributes;for(let c in r){let l=[],o=r[c];for(let h=0,u=o.length;h<u;h++){let d=o[h],f=e(d,n);l.push(f)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let o=a[c];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(e[o]=l[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let o=n[l];e.data.attributes[l]=o.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],h=[];for(let u=0,d=o.length;u<d;u++){let f=o[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],u=r[o];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new $e,Vi=new Os,ho=new _n,Uu=new R,uo=new R,fo=new R,po=new R,yc=new R,mo=new R,Fu=new R,go=new R,de=class extends Et{constructor(e=new Mt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(r&&c){mo.set(0,0,0);for(let l=0,o=r.length;l<o;l++){let h=c[l],u=r[l];h!==0&&(yc.fromBufferAttribute(u,e),a?mo.addScaledVector(yc,h):mo.addScaledVector(yc.sub(t),h))}t.add(mo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(ho.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ho,Uu)===null||Vi.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,l=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){let b=c.getX(_),E=c.getX(_+1),T=c.getX(_+2);s=_o(this,g,e,n,o,h,u,b,E,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let M=c.getX(p),v=c.getX(p+1),_=c.getX(p+2);s=_o(this,a,e,n,o,h,u,M,v,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],M=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){let b=_,E=_+1,T=_+2;s=_o(this,g,e,n,o,h,u,b,E,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let M=p,v=p+1,_=p+2;s=_o(this,a,e,n,o,h,u,M,v,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function R0(i,e,t,n,s,r,a,c){let l;if(e.side===vt?l=n.intersectTriangle(a,r,s,!0,c):l=n.intersectTriangle(s,r,a,e.side===pn,c),l===null)return null;go.copy(c),go.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(go);return o<t.near||o>t.far?null:{distance:o,point:go.clone(),object:i}}function _o(i,e,t,n,s,r,a,c,l,o){i.getVertexPosition(c,uo),i.getVertexPosition(l,fo),i.getVertexPosition(o,po);let h=R0(i,e,t,n,uo,fo,po,Fu);if(h){let u=new R;Zi.getBarycoord(Fu,uo,fo,po,u),s&&(h.uv=Zi.getInterpolatedAttribute(s,c,l,o,u,new xe)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,c,l,o,u,new xe)),a&&(h.normal=Zi.getInterpolatedAttribute(a,c,l,o,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:c,b:l,c:o,normal:new R,materialIndex:0};Zi.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var ke=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],o=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function m(x,p,g,M,v,_,A,b,E,T,P){let y=_/E,S=A/T,N=_/2,F=A/2,D=b/2,O=E+1,U=T+1,te=0,V=0,ie=new R;for(let re=0;re<U;re++){let le=re*S-F;for(let G=0;G<O;G++){let q=G*y-N;ie[x]=q*M,ie[p]=le*v,ie[g]=D,o.push(ie.x,ie.y,ie.z),ie[x]=0,ie[p]=0,ie[g]=b>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(G/E),u.push(1-re/T),te+=1}}for(let re=0;re<T;re++)for(let le=0;le<E;le++){let G=d+le+O*re,q=d+le+O*(re+1),z=d+(le+1)+O*(re+1),ee=d+(le+1)+O*re;l.push(G,q,ee),l.push(q,z,ee),V+=6}c.addGroup(f,V,P),f+=V,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function C0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var P0={clone:Bs,merge:rn},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yo=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new R,Hu=new xe,Ou=new xe,Ot=class extends Yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Ou),t.subVectors(Ou,Hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/o,s*=a.width/l,n*=a.height/o}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,vs=1,El=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ys,vs,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ys,vs,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ys,vs,e,t);a.layers=this.layers,this.add(a);let c=new Ot(ys,vs,e,t);c.layers=this.layers,this.add(c);let l=new Ot(ys,vs,e,t);l.layers=this.layers,this.add(l);let o=new Ot(ys,vs,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,l]=t;for(let o of t)this.remove(o);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,l,o,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,c),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,o),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zo=class extends Xt{constructor(e,t,n,s,r,a,c,l,o,h){e=e!==void 0?e:[],t=t!==void 0?t:Is,super(e,t,n,s,r,a,c,l,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ml=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ft}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vt,blending:bi});r.uniforms.tEquirect.value=t;let a=new de(s,r),c=t.minFilter;return t.minFilter===fn&&(t.minFilter=Ft),new El(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vc=new R,D0=new R,N0=new nt,ei=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vc.subVectors(n,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N0.getNormalMatrix(e),s=this.coplanarPoint(vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new _n,xo=new R,yr=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,s=e.elements,r=s[0],a=s[1],c=s[2],l=s[3],o=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],p=s[11],g=s[12],M=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,d-o,p-f,_-g).normalize(),n[1].setComponents(l+r,d+o,p+f,_+g).normalize(),n[2].setComponents(l+a,d+h,p+m,_+M).normalize(),n[3].setComponents(l-a,d-h,p-m,_-M).normalize(),n[4].setComponents(l-c,d-u,p-x,_-v).normalize(),t===ni)n[5].setComponents(l+c,d+u,p+x,_+v).normalize();else if(t===zo)n[5].setComponents(c,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U0(i){let e=new WeakMap;function t(c,l){let o=c.array,h=c.usage,u=o.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,o,h),c.onUploadCallback();let f;if(o instanceof Float32Array)f=i.FLOAT;else if(o instanceof Uint16Array)c.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)f=i.SHORT;else if(o instanceof Uint32Array)f=i.UNSIGNED_INT;else if(o instanceof Int32Array)f=i.INT;else if(o instanceof Int8Array)f=i.BYTE;else if(o instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:f,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,o){let h=l.array,u=l.updateRanges;if(i.bindBuffer(o,c),u.length===0)i.bufferSubData(o,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(o,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let o=e.get(c);if(o===void 0)e.set(c,t(c,l));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,l),o.version=c.version}}return{get:s,remove:r,update:a}}var kt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),l=Math.floor(s),o=c+1,h=l+1,u=e/c,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let M=g*d-a;for(let v=0;v<o;v++){let _=v*u-r;m.push(_,-M,0),x.push(0,0,1),p.push(v/c),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<c;M++){let v=M+o*g,_=M+o*(g+1),A=M+1+o*(g+1),b=M+1+o*g;f.push(v,_,b),f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,c1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:F0,alphahash_pars_fragment:H0,alphamap_fragment:O0,alphamap_pars_fragment:B0,alphatest_fragment:k0,alphatest_pars_fragment:z0,aomap_fragment:V0,aomap_pars_fragment:G0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:Z0,iridescence_fragment:$0,bumpmap_pars_fragment:K0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:cm,displacementmap_vertex:lm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:dm,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Rm,envmap_vertex:xm,fog_vertex:ym,fog_pars_vertex:vm,fog_fragment:Em,fog_pars_fragment:Mm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:wm,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Hm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:zm,map_fragment:Vm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:Jm,morphtarget_vertex:jm,normal_fragment_begin:Qm,normal_fragment_maps:eg,normal_pars_fragment:tg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:cg,opaque_fragment:lg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:dg,dithering_fragment:fg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:vg,skinbase_vertex:Eg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:wg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ng,background_vert:Ug,background_frag:Fg,backgroundCube_vert:Hg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:kg,depth_vert:zg,depth_frag:Vg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Zg,meshbasic_vert:$g,meshbasic_frag:Kg,meshlambert_vert:Jg,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:c1,points_vert:l1,points_frag:h1,shadow_vert:u1,shadow_frag:d1,sprite_vert:f1,sprite_frag:p1},Re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Vn={basic:{uniforms:rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:rn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:rn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:rn([Re.points,Re.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:rn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:rn([Re.common,Re.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:rn([Re.sprite,Re.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:rn([Re.common,Re.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:rn([Re.lights,Re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Vn.physical={uniforms:rn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var yo={r:0,b:0,g:0},Wi=new Gn,m1=new $e;function g1(i,e,t,n,s,r,a){let c=new qe(0),l=r===!0?0:1,o,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,_=m(M);_===null?g(c,l):_&&_.isColor&&(g(_,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Ea)?(h===void 0&&(h=new de(new ke(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Bs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(v.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Wi)),h.material.toneMapped=lt.getTransfer(_.colorSpace)!==Tt,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new de(new kt(2,2),new Rn({name:"BackgroundMaterial",uniforms:Bs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=lt.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function g(M,v){M.getRGB(yo,Yd(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,v,a)}return{getClearColor:function(){return c},setClearColor:function(M,v=1){c.set(M),l=v,g(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(c,l)},render:x,addToRenderList:p}}function _1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function c(y,S,N,F,D){let O=!1,U=u(F,N,S);r!==U&&(r=U,o(r.object)),O=f(y,F,N,D),O&&m(y,F,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(y,S,N,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function o(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,N){let F=N.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let O=D[S.id];O===void 0&&(O={},D[S.id]=O);let U=O[F];return U===void 0&&(U=d(l()),O[F]=U),U}function d(y){let S=[],N=[],F=[];for(let D=0;D<t;D++)S[D]=0,N[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:N,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,S,N,F){let D=r.attributes,O=S.attributes,U=0,te=N.getAttributes();for(let V in te)if(te[V].location>=0){let re=D[V],le=O[V];if(le===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function m(y,S,N,F){let D={},O=S.attributes,U=0,te=N.getAttributes();for(let V in te)if(te[V].location>=0){let re=O[V];re===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),D[V]=le,U++}r.attributes=D,r.attributesNum=U,r.index=F}function x(){let y=r.newAttributes;for(let S=0,N=y.length;S<N;S++)y[S]=0}function p(y){g(y,0)}function g(y,S){let N=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;N[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),D[y]!==S&&(i.vertexAttribDivisor(y,S),D[y]=S)}function M(){let y=r.newAttributes,S=r.enabledAttributes;for(let N=0,F=S.length;N<F;N++)S[N]!==y[N]&&(i.disableVertexAttribArray(N),S[N]=0)}function v(y,S,N,F,D,O,U){U===!0?i.vertexAttribIPointer(y,S,N,D,O):i.vertexAttribPointer(y,S,N,F,D,O)}function _(y,S,N,F){x();let D=F.attributes,O=N.getAttributes(),U=S.defaultAttributeValues;for(let te in O){let V=O[te];if(V.location>=0){let ie=D[te];if(ie===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),ie!==void 0){let re=ie.normalized,le=ie.itemSize,G=e.get(ie);if(G===void 0)continue;let q=G.buffer,z=G.type,ee=G.bytesPerElement,K=z===i.INT||z===i.UNSIGNED_INT||ie.gpuType===th;if(ie.isInterleavedBufferAttribute){let se=ie.data,Te=se.stride,we=ie.offset;if(se.isInstancedInterleavedBuffer){for(let De=0;De<V.locationSize;De++)g(V.location+De,se.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<V.locationSize;De++)p(V.location+De);i.bindBuffer(i.ARRAY_BUFFER,q);for(let De=0;De<V.locationSize;De++)v(V.location+De,le/V.locationSize,z,re,Te*ee,(we+le/V.locationSize*De)*ee,K)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)g(V.location+se,ie.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<V.locationSize;se++)p(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,q);for(let se=0;se<V.locationSize;se++)v(V.location+se,le/V.locationSize,z,re,le*ee,le/V.locationSize*se*ee,K)}}else if(U!==void 0){let re=U[te];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}M()}function A(){T();for(let y in n){let S=n[y];for(let N in S){let F=S[N];for(let D in F)h(F[D].object),delete F[D];delete S[N]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let N in S){let F=S[N];for(let D in F)h(F[D].object),delete F[D];delete S[N]}delete n[y.id]}function E(y){for(let S in n){let N=n[S];if(N[y.id]===void 0)continue;let F=N[y.id];for(let D in F)h(F[D].object),delete F[D];delete N[y.id]}}function T(){P(),a=!0,r!==s&&(r=s,o(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function x1(i,e,t){let n;function s(o){n=o}function r(o,h){i.drawArrays(n,o,h),t.update(h,n,1)}function a(o,h,u){u!==0&&(i.drawArraysInstanced(n,o,h,u),t.update(h,n,u))}function c(o,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(o,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<o.length;m++)a(o[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,o,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];for(let x=0;x<d.length;x++)t.update(m,n,d[x])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function y1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){let T=E===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==on&&!T)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=l(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:o,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function v1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ei,c=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):o();else{let M=r?0:n,v=M*4,_=g.clippingState||null;l.value=_,_=h(m,d,v,f);for(let A=0;A!==v;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function o(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(M,c),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function E1(i){let e=new WeakMap;function t(a,c){return c===mr?a.mapping=Is:c===Wc&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){let c=a.mapping;if(c===mr||c===Wc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let o=new Ml(l.height);return o.fromEquirectangularTexture(i,a),e.set(a,o),a.addEventListener("dispose",s),t(o.texture,a.mapping)}else return null}}return a}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=class extends Yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ss=4,Bu=[.125,.215,.35,.446,.526,.582],$i=20,Ec=new ks,ku=new qe,Mc=null,bc=0,Sc=0,Tc=!1,qi=(1+Math.sqrt(5))/2,Es=1/qi,zu=[new R(-qi,Es,0),new R(qi,Es,0),new R(-Es,0,qi),new R(Es,0,qi),new R(0,qi,-Es),new R(0,qi,Es),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mc,bc,Sc),this._renderer.xr.enabled=Tc,e.scissorTest=!1,vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:qn,format:wn,colorSpace:Ht,depthBuffer:!1},s=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M1(r)),this._blurMaterial=b1(r,e,t)}return s}_compileMaterial(e){let t=new de(this._lodPlanes[0],e);this._renderer.compile(t,Ec)}_sceneToCubeUV(e,t,n,s){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ku),h.toneMapping=Si,h.autoClear=!1;let f=new xt({name:"PMREM.Background",side:vt,depthWrite:!1,depthTest:!1}),m=new de(new ke,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(ku),x=!0);for(let g=0;g<6;g++){let M=g%3;M===0?(c.up.set(0,l[g],0),c.lookAt(o[g],0,0)):M===1?(c.up.set(0,0,l[g]),c.lookAt(0,o[g],0)):(c.up.set(0,l[g],0),c.lookAt(0,0,o[g]));let v=this._cubeSize;vo(s,M*v,g>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=e;let l=this._cubeSize;vo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=zu[(s-r-1)%zu.length];this._blur(e,r-1,r,a,c)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,c){let l=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],o),d=o.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):$i;p>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$i}`);let g=[],M=0;for(let E=0;E<$i;++E){let T=E/x,P=Math.exp(-T*T/2);g.push(P),E===0?M+=P:E<p&&(M+=2*P)}for(let E=0;E<g.length;E++)g[E]=g[E]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let _=this._sizeLods[s],A=3*_*(s>v-Ss?s-v+Ss:0),b=4*(this._cubeSize-_);vo(t,A,b,3*_,2*_),l.setRenderTarget(t),l.render(u,Ec)}};function M1(i){let e=[],t=[],n=[],s=i,r=i-Ss+1+Bu.length;for(let a=0;a<r;a++){let c=Math.pow(2,s);t.push(c);let l=1/c;a>i-Ss?l=Bu[a-i+Ss-1]:a===0&&(l=0),n.push(l);let o=1/(c-2),h=-o,u=1+o,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,p=2,g=1,M=new Float32Array(x*m*f),v=new Float32Array(p*m*f),_=new Float32Array(g*m*f);for(let b=0;b<f;b++){let E=b%3*2/3-1,T=b>2?0:-1,P=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];M.set(P,x*m*b),v.set(d,p*m*b);let y=[b,b,b,b,b,b];_.set(y,g*m*b)}let A=new Mt;A.setAttribute("position",new Bt(M,x)),A.setAttribute("uv",new Bt(v,p)),A.setAttribute("faceIndex",new Bt(_,g)),e.push(A),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(i,e,t){let n=new si(i,e,t);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function b1(i,e,t){let n=new Float32Array($i),s=new R(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Gu(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Wu(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function S1(i){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){let l=c.mapping,o=l===mr||l===Wc,h=l===Is||l===Ls;if(o||h){let u=e.get(c),d=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return t===null&&(t=new zs(i)),u=o?t.fromEquirectangular(c,u):t.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,e.set(c,u),u.texture;if(u!==void 0)return u.texture;{let f=c.image;return o&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new zs(i)),u=o?t.fromEquirectangular(c):t.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,e.set(c,u),c.addEventListener("dispose",r),u.texture):null}}}return c}function s(c){let l=0,o=6;for(let h=0;h<o;h++)c[h]!==void 0&&l++;return l===o}function r(c){let l=c.target;l.removeEventListener("dispose",r);let o=e.get(l);o!==void 0&&(e.delete(l),o.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function T1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function w1(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)e.remove(x[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let p=0,g=x.length;p<g;p++)e.update(x[p],i.ARRAY_BUFFER)}}function o(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){let A=M[v+0],b=M[v+1],E=M[v+2];d.push(A,b,b,E,E,A)}}else if(m!==void 0){let M=m.array;x=m.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let A=v+0,b=v+1,E=v+2;d.push(A,b,b,E,E,A)}}else return;let p=new(Xd(d)?qo:Xo)(d,1);p.version=x;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&o(u)}else o(u);return r.get(u)}return{get:c,update:l,getWireframeAttribute:h}}function A1(i,e,t){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function o(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];t.update(p,n,1)}function u(d,f,m,x){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)o(d[g]/a,f[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let g=0;for(let M=0;M<m;M++)g+=f[M];for(let M=0;M<x.length;M++)t.update(g,n,x[M])}}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=o,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function R1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C1(i,e,t){let n=new WeakMap,s=new ot;function r(a,c,l){let o=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(c);if(d===void 0||d.count!==u){let P=function(){E.dispose(),n.delete(c),c.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=c.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*A*4*u),E=new Go(b,_,A,u);E.type=on,E.needsUpdate=!0;let T=v*4;for(let y=0;y<u;y++){let S=p[y],N=g[y],F=M[y],D=_*A*4*y;for(let O=0;O<S.count;O++){let U=O*T;f===!0&&(s.fromBufferAttribute(S,O),b[D+U+0]=s.x,b[D+U+1]=s.y,b[D+U+2]=s.z,b[D+U+3]=0),m===!0&&(s.fromBufferAttribute(N,O),b[D+U+4]=s.x,b[D+U+5]=s.y,b[D+U+6]=s.z,b[D+U+7]=0),x===!0&&(s.fromBufferAttribute(F,O),b[D+U+8]=s.x,b[D+U+9]=s.y,b[D+U+10]=s.z,b[D+U+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new xe(_,A)},n.set(c,d),c.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<o.length;x++)f+=o[x];let m=c.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P1(i,e,t,n){let s=new WeakMap;function r(l){let o=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==o&&(e.update(u),s.set(u,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,o))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==o&&(d.update(),s.set(d,o))}return u}function a(){s=new WeakMap}function c(l){let o=l.target;o.removeEventListener("dispose",c),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:r,dispose:a}}var $o=class extends Xt{constructor(e,t,n,s,r,a,c,l,o,h=As){if(h!==As&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Ki),n===void 0&&h===Ns&&(n=Ds),super(null,s,r,a,c,l,h,n,o),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$d=new Xt,Xu=new $o(1,1),Kd=new Go,Jd=new vl,jd=new Zo,qu=[],Yu=[],Zu=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),Vt(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Vt(t,n)}}function H1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Vt(t,n)}}function O1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xu.compareFunction=Gd,r=Xu):r=$d,t.setTexture2D(e||r,s)}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jd,s)}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jd,s)}function $1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kd,s)}function K1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return H1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return $1}}function J1(i,e){i.uniform1fv(this.addr,e)}function j1(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Q1(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function e_(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function t_(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n_(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i_(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s_(i,e){i.uniform1iv(this.addr,e)}function r_(i,e){i.uniform2iv(this.addr,e)}function o_(i,e){i.uniform3iv(this.addr,e)}function a_(i,e){i.uniform4iv(this.addr,e)}function c_(i,e){i.uniform1uiv(this.addr,e)}function l_(i,e){i.uniform2uiv(this.addr,e)}function h_(i,e){i.uniform3uiv(this.addr,e)}function u_(i,e){i.uniform4uiv(this.addr,e)}function d_(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$d,r[a])}function f_(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jd,r[a])}function p_(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jd,r[a])}function m_(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function g_(i){switch(i){case 5126:return J1;case 35664:return j1;case 35665:return Q1;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return c_;case 36294:return l_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},Tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,e){i.seq.push(e),i.map[e.id]=e}function __(i,e,t){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,c=r[1],l=r[2]==="]",o=r[3];if(l&&(c=c|0),o===void 0||o==="["&&a+2===s){Ju(t,o===void 0?new bl(c,i,e):new Sl(c,i,e));break}else{let u=t.map[c];u===void 0&&(u=new Tl(c),Ju(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);__(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x_=37297,y_=0;function v_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}function E_(i){let e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(i),n;switch(e===t?n="":e===ko&&t===Bo?n="LinearDisplayP3ToLinearSRGB":e===Bo&&t===ko&&(n="LinearSRGBToLinearDisplayP3"),i){case Ht:case ba:return[n,"LinearTransferOETF"];case wt:case ch:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+v_(i.getShaderSource(e),a)}else return s}function M_(i,e){let t=E_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function b_(i,e){let t;switch(e){case Cp:t="Linear";break;case Pp:t="Reinhard";break;case Ip:t="Cineon";break;case Ql:t="ACESFilmic";break;case Dp:t="AgX";break;case Np:t="Neutral";break;case Lp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eo=new R;function S_(){lt.getLuminanceCoefficients(Eo);let i=Eo.x.toFixed(4),e=Eo.y.toFixed(4),t=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function w_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function ar(i){return i!==""}function ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(R_,P_)}var C_=new Map;function P_(i,e){let t=tt[e];if(t===void 0){let n=C_.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wl(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(I_,L_)}function L_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===va?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function N_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case Ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ls&&(e="ENVMAP_MODE_REFRACTION"),e}function F_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:e="ENVMAP_BLENDING_MULTIPLY";break;case Ap:e="ENVMAP_BLENDING_MIX";break;case Rp:e="ENVMAP_BLENDING_ADD";break}return e}function H_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,l=D_(t),o=N_(t),h=U_(t),u=F_(t),d=H_(t),f=T_(t),m=w_(r),x=s.createProgram(),p,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ar).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ar).join(`
`),g.length>0&&(g+=`
`)):(p=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),g=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?tt.tonemapping_pars_fragment:"",t.toneMapping!==Si?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),a=wl(a),a=ed(a,t),a=td(a,t),c=wl(c),c=ed(c,t),c=td(c,t),a=nd(a),c=nd(c),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=M+p+a,_=M+g+c,A=ju(s,s.VERTEX_SHADER,v),b=ju(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(S){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(b).trim(),O=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,b);else{let te=Qu(s,A,"vertex"),V=Qu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+te+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||D==="")&&(U=!1);U&&(S.diagnostics={runnable:O,programLog:N,vertexShader:{log:F,prefix:p},fragmentShader:{log:D,prefix:g}})}s.deleteShader(A),s.deleteShader(b),T=new Cs(s,x),P=A_(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let P;this.getAttributes=function(){return P===void 0&&E(this),P};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,x_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var B_=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rl(e),t.set(e,n)),n}},Rl=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function k_(i,e,t,n,s,r,a){let c=new Wo,l=new Al,o=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return o.add(y),y===0?"uv":`uv${y}`}function g(y,S,N,F,D){let O=F.fog,U=D.geometry,te=y.isMeshStandardMaterial?F.environment:null,V=(y.isMeshStandardMaterial?t:e).get(y.envMap||te),ie=V&&V.mapping===Ea?V.image.height:null,re=x[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let le=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=le!==void 0?le.length:0,q=0;U.morphAttributes.position!==void 0&&(q=1),U.morphAttributes.normal!==void 0&&(q=2),U.morphAttributes.color!==void 0&&(q=3);let z,ee,K,se;if(re){let ut=Vn[re];z=ut.vertexShader,ee=ut.fragmentShader}else z=y.vertexShader,ee=y.fragmentShader,l.update(y),K=l.getVertexShaderID(y),se=l.getFragmentShaderID(y);let Te=i.getRenderTarget(),we=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,Je=!!y.map,ce=!!y.matcap,L=!!V,Ee=!!y.aoMap,ye=!!y.lightMap,ge=!!y.bumpMap,Me=!!y.normalMap,Be=!!y.displacementMap,Pe=!!y.emissiveMap,I=!!y.metalnessMap,w=!!y.roughnessMap,W=y.anisotropy>0,ae=y.clearcoat>0,he=y.dispersion>0,oe=y.iridescence>0,Ne=y.sheen>0,X=y.transmission>0,j=W&&!!y.anisotropyMap,Ce=ae&&!!y.clearcoatMap,ne=ae&&!!y.clearcoatNormalMap,fe=ae&&!!y.clearcoatRoughnessMap,be=oe&&!!y.iridescenceMap,Le=oe&&!!y.iridescenceThicknessMap,pe=Ne&&!!y.sheenColorMap,ze=Ne&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,je=!!y.specularColorMap,H=!!y.specularIntensityMap,ue=X&&!!y.transmissionMap,Y=X&&!!y.thicknessMap,Q=!!y.gradientMap,_e=!!y.alphaMap,me=y.alphaTest>0,Ue=!!y.alphaHash,Ke=!!y.extensions,ct=Si;y.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Ve={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:z,fragmentShader:ee,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:we,instancingColor:we&&D.instanceColor!==null,instancingMorph:we&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ht,alphaToCoverage:!!y.alphaToCoverage,map:Je,matcap:ce,envMap:L,envMapMode:L&&V.mapping,envMapCubeUVHeight:ie,aoMap:Ee,lightMap:ye,bumpMap:ge,normalMap:Me,displacementMap:f&&Be,emissiveMap:Pe,normalMapObjectSpace:Me&&y.normalMapType===Bp,normalMapTangentSpace:Me&&y.normalMapType===Vd,metalnessMap:I,roughnessMap:w,anisotropy:W,anisotropyMap:j,clearcoat:ae,clearcoatMap:Ce,clearcoatNormalMap:ne,clearcoatRoughnessMap:fe,dispersion:he,iridescence:oe,iridescenceMap:be,iridescenceThicknessMap:Le,sheen:Ne,sheenColorMap:pe,sheenRoughnessMap:ze,specularMap:Ae,specularColorMap:je,specularIntensityMap:H,transmission:X,transmissionMap:ue,thicknessMap:Y,gradientMap:Q,opaque:y.transparent===!1&&y.blending===ws&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:me,alphaHash:Ue,combine:y.combine,mapUv:Je&&p(y.map.channel),aoMapUv:Ee&&p(y.aoMap.channel),lightMapUv:ye&&p(y.lightMap.channel),bumpMapUv:ge&&p(y.bumpMap.channel),normalMapUv:Me&&p(y.normalMap.channel),displacementMapUv:Be&&p(y.displacementMap.channel),emissiveMapUv:Pe&&p(y.emissiveMap.channel),metalnessMapUv:I&&p(y.metalnessMap.channel),roughnessMapUv:w&&p(y.roughnessMap.channel),anisotropyMapUv:j&&p(y.anisotropyMap.channel),clearcoatMapUv:Ce&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&p(y.sheenRoughnessMap.channel),specularMapUv:Ae&&p(y.specularMap.channel),specularColorMapUv:je&&p(y.specularColorMap.channel),specularIntensityMapUv:H&&p(y.specularIntensityMap.channel),transmissionMapUv:ue&&p(y.transmissionMap.channel),thicknessMapUv:Y&&p(y.thicknessMap.channel),alphaMapUv:_e&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||W),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Je||_e),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Je&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ut,flipSided:y.side===vt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ve.vertexUv1s=o.has(1),Ve.vertexUv2s=o.has(2),Ve.vertexUv3s=o.has(3),o.clear(),Ve}function M(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(v(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),y.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reverseDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.alphaToCoverage&&c.enable(20),y.push(c.mask)}function A(y){let S=x[y.type],N;if(S){let F=Vn[S];N=P0.clone(F.uniforms)}else N=y.uniforms;return N}function b(y,S){let N;for(let F=0,D=h.length;F<D;F++){let O=h[F];if(O.cacheKey===S){N=O,++N.usedTimes;break}}return N===void 0&&(N=new O_(i,S,y,r),h.push(N)),N}function E(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:A,acquireProgram:b,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:P}}function z_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,l){i.get(a)[c]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,p){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},i[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),e++,g}function c(u,d,f,m,x,p){let g=a(u,d,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function l(u,d,f,m,x,p){let g=a(u,d,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function o(u,d){t.length>1&&t.sort(u||V_),n.length>1&&n.sort(d||sd),s.length>1&&s.sort(d||sd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:o}}function G_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rd,i.set(n,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new qe};break;case"SpotLight":t={position:new R,direction:new R,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z_(i){let e=new W_,t=X_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new R);let s=new R,r=new $e,a=new $e;function c(o){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,M=0,v=0,_=0,A=0,b=0,E=0;o.sort(Y_);for(let P=0,y=o.length;P<y;P++){let S=o[P],N=S.color,F=S.intensity,D=S.distance,O=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(S.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(S.sh.coefficients[U],F);E++}else if(S.isDirectionalLight){let U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let te=S.shadow,V=t.get(S);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=S.shadow.matrix,M++}n.directional[f]=U,f++}else if(S.isSpotLight){let U=e.get(S);U.position.setFromMatrixPosition(S.matrixWorld),U.color.copy(N).multiplyScalar(F),U.distance=D,U.coneCos=Math.cos(S.angle),U.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),U.decay=S.decay,n.spot[x]=U;let te=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,te.updateMatrices(S),S.castShadow&&b++),n.spotLightMatrix[x]=te.matrix,S.castShadow){let V=t.get(S);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=O,_++}x++}else if(S.isRectAreaLight){let U=e.get(S);U.color.copy(N).multiplyScalar(F),U.halfWidth.set(S.width*.5,0,0),U.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=U,p++}else if(S.isPointLight){let U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),U.distance=S.distance,U.decay=S.decay,S.castShadow){let te=S.shadow,V=t.get(S);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=S.shadow.matrix,v++}n.point[m]=U,m++}else if(S.isHemisphereLight){let U=e.get(S);U.skyColor.copy(S.color).multiplyScalar(F),U.groundColor.copy(S.groundColor).multiplyScalar(F),n.hemi[g]=U,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==p||T.hemiLength!==g||T.numDirectionalShadows!==M||T.numPointShadows!==v||T.numSpotShadows!==_||T.numSpotMaps!==A||T.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,T.directionalLength=f,T.pointLength=m,T.spotLength=x,T.rectAreaLength=p,T.hemiLength=g,T.numDirectionalShadows=M,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=A,T.numLightProbes=E,n.version=q_++)}function l(o,h){let u=0,d=0,f=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,M=o.length;g<M;g++){let v=o[g];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:c,setupView:l,state:n}}function od(i){let e=new Z_(i),t=[],n=[];function s(h){o.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function c(){e.setup(t)}function l(h){e.setupView(t,h)}let o={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:o,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function $_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new od(i),e.set(s,[c])):r>=a.length?(c=new od(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cl=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function j_(i,e,t){let n=new yr,s=new xe,r=new xe,a=new ot,c=new Cl({depthPacking:Op}),l=new Pl,o={},h=t.maxTextureSize,u={[pn]:vt,[vt]:pn,[Ut]:Ut},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:K_,fragmentShader:J_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let g=this.type;this.render=function(b,E,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let P=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),N=i.state;N.setBlending(bi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==Qn&&this.type===Qn,D=g===Qn&&this.type!==Qn;for(let O=0,U=b.length;O<U;O++){let te=b[O],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||F===!0||D===!0){let le=this.type!==Qn?{minFilter:en,magFilter:en}:{};V.map!==null&&V.map.dispose(),V.map=new si(s.x,s.y,le),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let re=V.getViewportCount();for(let le=0;le<re;le++){let G=V.getViewport(le);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),N.viewport(a),V.updateMatrices(te,le),n=V.getFrustum(),_(E,T,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Qn&&M(V,T),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,y,S)};function M(b,E){let T=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new si(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,T,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,T,f,x,null)}function v(b,E,T,P){let y=null,S=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)y=S;else if(y=T.isPointLight===!0?l:c,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=y.uuid,F=E.uuid,D=o[N];D===void 0&&(D={},o[N]=D);let O=D[F];O===void 0&&(O=y.clone(),D[F]=O,E.addEventListener("dispose",A)),y=O}if(y.visible=E.visible,y.wireframe=E.wireframe,P===Qn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=T}return y}function _(b,E,T,P,y){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Qn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let F=e.update(b),D=b.material;if(Array.isArray(D)){let O=F.groups;for(let U=0,te=O.length;U<te;U++){let V=O[U],ie=D[V.materialIndex];if(ie&&ie.visible){let re=v(b,ie,P,y);b.onBeforeShadow(i,b,E,T,F,re,V),i.renderBufferDirect(T,null,F,re,b,V),b.onAfterShadow(i,b,E,T,F,re,V)}}}else if(D.visible){let O=v(b,D,P,y);b.onBeforeShadow(i,b,E,T,F,O,null),i.renderBufferDirect(T,null,F,O,b,null),b.onAfterShadow(i,b,E,T,F,O,null)}}let N=b.children;for(let F=0,D=N.length;F<D;F++)_(N[F],E,T,P,y)}function A(b){b.target.removeEventListener("dispose",A);for(let T in o){let P=o[T],y=b.target.uuid;y in P&&(P[y].dispose(),delete P[y])}}}var Q_={[Hc]:Oc,[Bc]:Vc,[kc]:Gc,[Ps]:zc,[Oc]:Hc,[Vc]:Bc,[Gc]:kc,[zc]:Ps};function ex(i){function e(){let H=!1,ue=new ot,Y=null,Q=new ot(0,0,0,0);return{setMask:function(_e){Y!==_e&&!H&&(i.colorMask(_e,_e,_e,_e),Y=_e)},setLocked:function(_e){H=_e},setClear:function(_e,me,Ue,Ke,ct){ct===!0&&(_e*=Ke,me*=Ke,Ue*=Ke),ue.set(_e,me,Ue,Ke),Q.equals(ue)===!1&&(i.clearColor(_e,me,Ue,Ke),Q.copy(ue))},reset:function(){H=!1,Y=null,Q.set(-1,0,0,0)}}}function t(){let H=!1,ue=!1,Y=null,Q=null,_e=null;return{setReversed:function(me){ue=me},setTest:function(me){me?K(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(me){Y!==me&&!H&&(i.depthMask(me),Y=me)},setFunc:function(me){if(ue&&(me=Q_[me]),Q!==me){switch(me){case Hc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=me}},setLocked:function(me){H=me},setClear:function(me){_e!==me&&(i.clearDepth(me),_e=me)},reset:function(){H=!1,Y=null,Q=null,_e=null}}}function n(){let H=!1,ue=null,Y=null,Q=null,_e=null,me=null,Ue=null,Ke=null,ct=null;return{setTest:function(Ve){H||(Ve?K(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ve){ue!==Ve&&!H&&(i.stencilMask(Ve),ue=Ve)},setFunc:function(Ve,ut,rt){(Y!==Ve||Q!==ut||_e!==rt)&&(i.stencilFunc(Ve,ut,rt),Y=Ve,Q=ut,_e=rt)},setOp:function(Ve,ut,rt){(me!==Ve||Ue!==ut||Ke!==rt)&&(i.stencilOp(Ve,ut,rt),me=Ve,Ue=ut,Ke=rt)},setLocked:function(Ve){H=Ve},setClear:function(Ve){ct!==Ve&&(i.clearStencil(Ve),ct=Ve)},reset:function(){H=!1,ue=null,Y=null,Q=null,_e=null,me=null,Ue=null,Ke=null,ct=null}}}let s=new e,r=new t,a=new n,c=new WeakMap,l=new WeakMap,o={},h={},u=new WeakMap,d=[],f=null,m=!1,x=null,p=null,g=null,M=null,v=null,_=null,A=null,b=new qe(0,0,0),E=0,T=!1,P=null,y=null,S=null,N=null,F=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,U=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(te)[1]),O=U>=1):te.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),O=U>=2);let V=null,ie={},re=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),G=new ot().fromArray(re),q=new ot().fromArray(le);function z(H,ue,Y,Q){let _e=new Uint8Array(4),me=i.createTexture();i.bindTexture(H,me),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Y;Ue++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ue+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return me}let ee={};ee[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),K(i.DEPTH_TEST),r.setFunc(Ps),ye(!1),ge(uu),K(i.CULL_FACE),L(bi);function K(H){o[H]!==!0&&(i.enable(H),o[H]=!0)}function se(H){o[H]!==!1&&(i.disable(H),o[H]=!1)}function Te(H,ue){return h[H]!==ue?(i.bindFramebuffer(H,ue),h[H]=ue,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function we(H,ue){let Y=d,Q=!1;if(H){Y=u.get(ue),Y===void 0&&(Y=[],u.set(ue,Y));let _e=H.textures;if(Y.length!==_e.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ue=_e.length;me<Ue;me++)Y[me]=i.COLOR_ATTACHMENT0+me;Y.length=_e.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function De(H){return f!==H?(i.useProgram(H),f=H,!0):!1}let Je={[Yi]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};Je[dp]=i.MIN,Je[fp]=i.MAX;let ce={[pp]:i.ZERO,[mp]:i.ONE,[gp]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Mp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[Ep]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[Sp]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[wp]:i.ONE_MINUS_CONSTANT_ALPHA};function L(H,ue,Y,Q,_e,me,Ue,Ke,ct,Ve){if(H===bi){m===!0&&(se(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),H!==lp){if(H!==x||Ve!==T){if((p!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,v=Yi),Ve)switch(H){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}g=null,M=null,_=null,A=null,b.set(0,0,0),E=0,x=H,T=Ve}return}_e=_e||ue,me=me||Y,Ue=Ue||Q,(ue!==p||_e!==v)&&(i.blendEquationSeparate(Je[ue],Je[_e]),p=ue,v=_e),(Y!==g||Q!==M||me!==_||Ue!==A)&&(i.blendFuncSeparate(ce[Y],ce[Q],ce[me],ce[Ue]),g=Y,M=Q,_=me,A=Ue),(Ke.equals(b)===!1||ct!==E)&&(i.blendColor(Ke.r,Ke.g,Ke.b,ct),b.copy(Ke),E=ct),x=H,T=!1}function Ee(H,ue){H.side===Ut?se(i.CULL_FACE):K(i.CULL_FACE);let Y=H.side===vt;ue&&(Y=!Y),ye(Y),H.blending===ws&&H.transparent===!1?L(bi):L(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);let Q=H.stencilWrite;a.setTest(Q),Q&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Be(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(H){P!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),P=H)}function ge(H){H!==op?(K(i.CULL_FACE),H!==y&&(H===uu?i.cullFace(i.BACK):H===ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),y=H}function Me(H){H!==S&&(O&&i.lineWidth(H),S=H)}function Be(H,ue,Y){H?(K(i.POLYGON_OFFSET_FILL),(N!==ue||F!==Y)&&(i.polygonOffset(ue,Y),N=ue,F=Y)):se(i.POLYGON_OFFSET_FILL)}function Pe(H){H?K(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+D-1),V!==H&&(i.activeTexture(H),V=H)}function w(H,ue,Y){Y===void 0&&(V===null?Y=i.TEXTURE0+D-1:Y=V);let Q=ie[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ie[Y]=Q),(Q.type!==H||Q.texture!==ue)&&(V!==Y&&(i.activeTexture(Y),V=Y),i.bindTexture(H,ue||ee[H]),Q.type=H,Q.texture=ue)}function W(){let H=ie[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(H){G.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),G.copy(H))}function pe(H){q.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function ze(H,ue){let Y=l.get(ue);Y===void 0&&(Y=new WeakMap,l.set(ue,Y));let Q=Y.get(H);Q===void 0&&(Q=i.getUniformBlockIndex(ue,H.name),Y.set(H,Q))}function Ae(H,ue){let Q=l.get(ue).get(H);c.get(ue)!==Q&&(i.uniformBlockBinding(ue,Q,H.__bindingPointIndex),c.set(ue,Q))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},V=null,ie={},h={},u=new WeakMap,d=[],f=null,m=!1,x=null,p=null,g=null,M=null,v=null,_=null,A=null,b=new qe(0,0,0),E=0,T=!1,P=null,y=null,S=null,N=null,F=null,G.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:K,disable:se,bindFramebuffer:Te,drawBuffers:we,useProgram:De,setBlending:L,setMaterial:Ee,setFlipSided:ye,setCullFace:ge,setLineWidth:Me,setPolygonOffset:Be,setScissorTest:Pe,activeTexture:I,bindTexture:w,unbindTexture:W,compressedTexImage2D:ae,compressedTexImage3D:he,texImage2D:fe,texImage3D:be,updateUBOMapping:ze,uniformBlockBinding:Ae,texStorage2D:Ce,texStorage3D:ne,texSubImage2D:oe,texSubImage3D:Ne,compressedTexSubImage2D:X,compressedTexSubImage3D:j,scissor:Le,viewport:pe,reset:je}}function ad(i,e,t,n){let s=tx(n);switch(t){case Ud:return i*e;case Hd:return i*e;case Od:return i*e*2;case sh:return i*e/s.components*s.byteLength;case rh:return i*e/s.components*s.byteLength;case Bd:return i*e*2/s.components*s.byteLength;case oh:return i*e*2/s.components*s.byteLength;case Fd:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case ah:return i*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Zc:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(e,8)/2;case $c:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fo:case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kd:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case ii:case Ld:return{byteLength:1,components:1};case _r:case Dd:case qn:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Ki:case th:case on:return{byteLength:4,components:1};case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function nx(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new xe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return f?new OffscreenCanvas(I,w):xr("canvas")}function x(I,w,W){let ae=1,he=Pe(I);if((he.width>W||he.height>W)&&(ae=W/Math.max(he.width,he.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ae*he.width),Ne=Math.floor(ae*he.height);u===void 0&&(u=m(oe,Ne));let X=w?m(oe,Ne):u;return X.width=oe,X.height=Ne,X.getContext("2d").drawImage(I,0,0,oe,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+oe+"x"+Ne+")."),X}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==en&&I.minFilter!==Ft}function g(I){i.generateMipmap(I)}function M(I,w,W,ae,he=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let oe=w;if(w===i.RED&&(W===i.FLOAT&&(oe=i.R32F),W===i.HALF_FLOAT&&(oe=i.R16F),W===i.UNSIGNED_BYTE&&(oe=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.R8UI),W===i.UNSIGNED_SHORT&&(oe=i.R16UI),W===i.UNSIGNED_INT&&(oe=i.R32UI),W===i.BYTE&&(oe=i.R8I),W===i.SHORT&&(oe=i.R16I),W===i.INT&&(oe=i.R32I)),w===i.RG&&(W===i.FLOAT&&(oe=i.RG32F),W===i.HALF_FLOAT&&(oe=i.RG16F),W===i.UNSIGNED_BYTE&&(oe=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RG8UI),W===i.UNSIGNED_SHORT&&(oe=i.RG16UI),W===i.UNSIGNED_INT&&(oe=i.RG32UI),W===i.BYTE&&(oe=i.RG8I),W===i.SHORT&&(oe=i.RG16I),W===i.INT&&(oe=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),W===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),W===i.UNSIGNED_INT&&(oe=i.RGB32UI),W===i.BYTE&&(oe=i.RGB8I),W===i.SHORT&&(oe=i.RGB16I),W===i.INT&&(oe=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),W===i.UNSIGNED_INT&&(oe=i.RGBA32UI),W===i.BYTE&&(oe=i.RGBA8I),W===i.SHORT&&(oe=i.RGBA16I),W===i.INT&&(oe=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),w===i.RGBA){let Ne=he?Oo:lt.getTransfer(ae);W===i.FLOAT&&(oe=i.RGBA32F),W===i.HALF_FLOAT&&(oe=i.RGBA16F),W===i.UNSIGNED_BYTE&&(oe=Ne===Tt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(I,w){let W;return I?w===null||w===Ki||w===Ds?W=i.DEPTH24_STENCIL8:w===on?W=i.DEPTH32F_STENCIL8:w===_r&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===Ds?W=i.DEPTH_COMPONENT24:w===on?W=i.DEPTH_COMPONENT32F:w===_r&&(W=i.DEPTH_COMPONENT16),W}function _(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==Ft?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w)}function b(I){let w=I.target;w.removeEventListener("dispose",b),P(w)}function E(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,ae=d.get(W);if(ae){let he=ae[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(I),Object.keys(ae).length===0&&d.delete(W)}n.remove(I)}function T(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,ae=d.get(W);delete ae[w.__cacheKey],a.memory.textures--}function P(I){let w=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let he=0;he<w.__webglFramebuffer[ae].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ae][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let ae=0,he=W.length;ae<he;ae++){let oe=n.get(W[ae]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(W[ae])}n.remove(I)}let y=0;function S(){y=0}function N(){let I=y;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),y+=1,I}function F(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function D(I,w){let W=n.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let ae=I.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,I,w);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function O(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){q(W,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function U(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){q(W,I,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function te(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){z(W,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let V={[mn]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},ie={[en]:i.NEAREST,[eh]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[cr]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},re={[kp]:i.NEVER,[qp]:i.ALWAYS,[zp]:i.LESS,[Gd]:i.LEQUAL,[Vp]:i.EQUAL,[Xp]:i.GEQUAL,[Gp]:i.GREATER,[Wp]:i.NOTEQUAL};function le(I,w){if(w.type===on&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ft||w.magFilter===cr||w.magFilter===bs||w.magFilter===fn||w.minFilter===Ft||w.minFilter===cr||w.minFilter===bs||w.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,V[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,V[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,V[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ie[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ie[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===en||w.minFilter!==bs&&w.minFilter!==fn||w.type===on&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function G(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let ae=w.source,he=d.get(ae);he===void 0&&(he={},d.set(ae,he));let oe=F(w);if(oe!==I.__cacheKey){he[oe]===void 0&&(he[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),he[oe].usedTimes++;let Ne=he[I.__cacheKey];Ne!==void 0&&(he[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&T(w)),I.__cacheKey=oe,I.__webglTexture=he[oe].texture}return W}function q(I,w,W){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let he=G(I,w),oe=w.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+W);let Ne=n.get(oe);if(oe.version!==Ne.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let X=lt.getPrimaries(lt.workingColorSpace),j=w.colorSpace===Ei?null:lt.getPrimaries(w.colorSpace),Ce=w.colorSpace===Ei||X===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ne=x(w.image,!1,s.maxTextureSize);ne=Be(w,ne);let fe=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Le=M(w.internalFormat,fe,be,w.colorSpace,w.isVideoTexture);le(ae,w);let pe,ze=w.mipmaps,Ae=w.isVideoTexture!==!0,je=Ne.__version===void 0||he===!0,H=oe.dataReady,ue=_(w,ne);if(w.isDepthTexture)Le=v(w.format===Ns,w.type),je&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,Le,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Le,ne.width,ne.height,0,fe,be,null));else if(w.isDataTexture)if(ze.length>0){Ae&&je&&t.texStorage2D(i.TEXTURE_2D,ue,Le,ze[0].width,ze[0].height);for(let Y=0,Q=ze.length;Y<Q;Y++)pe=ze[Y],Ae?H&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,pe.width,pe.height,fe,be,pe.data):t.texImage2D(i.TEXTURE_2D,Y,Le,pe.width,pe.height,0,fe,be,pe.data);w.generateMipmaps=!1}else Ae?(je&&t.texStorage2D(i.TEXTURE_2D,ue,Le,ne.width,ne.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,fe,be,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Le,ne.width,ne.height,0,fe,be,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Le,ze[0].width,ze[0].height,ne.depth);for(let Y=0,Q=ze.length;Y<Q;Y++)if(pe=ze[Y],w.format!==wn)if(fe!==null)if(Ae){if(H)if(w.layerUpdates.size>0){let _e=ad(pe.width,pe.height,w.format,w.type);for(let me of w.layerUpdates){let Ue=pe.data.subarray(me*_e/pe.data.BYTES_PER_ELEMENT,(me+1)*_e/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,me,pe.width,pe.height,1,fe,Ue,0,0)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,pe.width,pe.height,ne.depth,fe,pe.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Le,pe.width,pe.height,ne.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,pe.width,pe.height,ne.depth,fe,be,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Le,pe.width,pe.height,ne.depth,0,fe,be,pe.data)}else{Ae&&je&&t.texStorage2D(i.TEXTURE_2D,ue,Le,ze[0].width,ze[0].height);for(let Y=0,Q=ze.length;Y<Q;Y++)pe=ze[Y],w.format!==wn?fe!==null?Ae?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Le,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?H&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,pe.width,pe.height,fe,be,pe.data):t.texImage2D(i.TEXTURE_2D,Y,Le,pe.width,pe.height,0,fe,be,pe.data)}else if(w.isDataArrayTexture)if(Ae){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Le,ne.width,ne.height,ne.depth),H)if(w.layerUpdates.size>0){let Y=ad(ne.width,ne.height,w.format,w.type);for(let Q of w.layerUpdates){let _e=ne.data.subarray(Q*Y/ne.data.BYTES_PER_ELEMENT,(Q+1)*Y/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,fe,be,_e)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,be,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ne.width,ne.height,ne.depth,0,fe,be,ne.data);else if(w.isData3DTexture)Ae?(je&&t.texStorage3D(i.TEXTURE_3D,ue,Le,ne.width,ne.height,ne.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,be,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ne.width,ne.height,ne.depth,0,fe,be,ne.data);else if(w.isFramebufferTexture){if(je)if(Ae)t.texStorage2D(i.TEXTURE_2D,ue,Le,ne.width,ne.height);else{let Y=ne.width,Q=ne.height;for(let _e=0;_e<ue;_e++)t.texImage2D(i.TEXTURE_2D,_e,Le,Y,Q,0,fe,be,null),Y>>=1,Q>>=1}}else if(ze.length>0){if(Ae&&je){let Y=Pe(ze[0]);t.texStorage2D(i.TEXTURE_2D,ue,Le,Y.width,Y.height)}for(let Y=0,Q=ze.length;Y<Q;Y++)pe=ze[Y],Ae?H&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,fe,be,pe):t.texImage2D(i.TEXTURE_2D,Y,Le,fe,be,pe);w.generateMipmaps=!1}else if(Ae){if(je){let Y=Pe(ne);t.texStorage2D(i.TEXTURE_2D,ue,Le,Y.width,Y.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,be,ne)}else t.texImage2D(i.TEXTURE_2D,0,Le,fe,be,ne);p(w)&&g(ae),Ne.__version=oe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function z(I,w,W){if(w.image.length!==6)return;let ae=G(I,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let oe=n.get(he);if(he.version!==oe.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let Ne=lt.getPrimaries(lt.workingColorSpace),X=w.colorSpace===Ei?null:lt.getPrimaries(w.colorSpace),j=w.colorSpace===Ei||Ne===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let Q=0;Q<6;Q++)!Ce&&!ne?fe[Q]=x(w.image[Q],!0,s.maxCubemapSize):fe[Q]=ne?w.image[Q].image:w.image[Q],fe[Q]=Be(w,fe[Q]);let be=fe[0],Le=r.convert(w.format,w.colorSpace),pe=r.convert(w.type),ze=M(w.internalFormat,Le,pe,w.colorSpace),Ae=w.isVideoTexture!==!0,je=oe.__version===void 0||ae===!0,H=he.dataReady,ue=_(w,be);le(i.TEXTURE_CUBE_MAP,w);let Y;if(Ce){Ae&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ze,be.width,be.height);for(let Q=0;Q<6;Q++){Y=fe[Q].mipmaps;for(let _e=0;_e<Y.length;_e++){let me=Y[_e];w.format!==wn?Le!==null?Ae?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,me.width,me.height,Le,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,ze,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,me.width,me.height,Le,pe,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,ze,me.width,me.height,0,Le,pe,me.data)}}}else{if(Y=w.mipmaps,Ae&&je){Y.length>0&&ue++;let Q=Pe(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ze,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){Ae?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,fe[Q].width,fe[Q].height,Le,pe,fe[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,fe[Q].width,fe[Q].height,0,Le,pe,fe[Q].data);for(let _e=0;_e<Y.length;_e++){let Ue=Y[_e].image[Q].image;Ae?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Ue.width,Ue.height,Le,pe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,ze,Ue.width,Ue.height,0,Le,pe,Ue.data)}}else{Ae?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,pe,fe[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,Le,pe,fe[Q]);for(let _e=0;_e<Y.length;_e++){let me=Y[_e];Ae?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Le,pe,me.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,ze,Le,pe,me.image[Q])}}}p(w)&&g(i.TEXTURE_CUBE_MAP),oe.__version=he.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ee(I,w,W,ae,he,oe){let Ne=r.convert(W.format,W.colorSpace),X=r.convert(W.type),j=M(W.internalFormat,Ne,X,W.colorSpace);if(!n.get(w).__hasExternalTextures){let ne=Math.max(1,w.width>>oe),fe=Math.max(1,w.height>>oe);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,oe,j,ne,fe,w.depth,0,Ne,X,null):t.texImage2D(he,oe,j,ne,fe,0,Ne,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ge(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,he,n.get(W).__webglTexture,0,ye(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,he,n.get(W).__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ae=w.depthTexture,he=ae&&ae.isDepthTexture?ae.type:null,oe=v(w.stencilBuffer,he),Ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=ye(w);ge(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,oe,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,I)}else{let ae=w.textures;for(let he=0;he<ae.length;he++){let oe=ae[he],Ne=r.convert(oe.format,oe.colorSpace),X=r.convert(oe.type),j=M(oe.internalFormat,Ne,X,oe.colorSpace),Ce=ye(w);W&&ge(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,j,w.width,w.height):ge(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);let ae=n.get(w.depthTexture).__webglTexture,he=ye(w);if(w.depthTexture.format===As)ge(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(w.depthTexture.format===Ns)ge(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Te(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",he)};ae.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ae}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");se(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),K(w.__webglDepthbuffer[ae],I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),K(w.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(I,w,W){let ae=n.get(I);w!==void 0&&ee(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Te(I)}function De(I){let w=I.texture,W=n.get(I),ae=n.get(w);I.addEventListener("dispose",b);let he=I.textures,oe=I.isWebGLCubeRenderTarget===!0,Ne=he.length>1;if(Ne||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,a.memory.textures++),oe){W.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[X]=[];for(let j=0;j<w.mipmaps.length;j++)W.__webglFramebuffer[X][j]=i.createFramebuffer()}else W.__webglFramebuffer[X]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)W.__webglFramebuffer[X]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let X=0,j=he.length;X<j;X++){let Ce=n.get(he[X]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let X=0;X<he.length;X++){let j=he[X];W.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[X]);let Ce=r.convert(j.format,j.colorSpace),ne=r.convert(j.type),fe=M(j.internalFormat,Ce,ne,j.colorSpace,I.isXRRenderTarget===!0),be=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,fe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,W.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),K(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),le(i.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ee(W.__webglFramebuffer[X][j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else ee(W.__webglFramebuffer[X],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);p(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let X=0,j=he.length;X<j;X++){let Ce=he[X],ne=n.get(Ce);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),le(i.TEXTURE_2D,Ce),ee(W.__webglFramebuffer,I,Ce,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,0),p(Ce)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,ae.__webglTexture),le(X,w),w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ee(W.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,X,j);else ee(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,X,0);p(w)&&g(X),t.unbindTexture()}I.depthBuffer&&Te(I)}function Je(I){let w=I.textures;for(let W=0,ae=w.length;W<ae;W++){let he=w[W];if(p(he)){let oe=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ne=n.get(he).__webglTexture;t.bindTexture(oe,Ne),g(oe),t.unbindTexture()}}}let ce=[],L=[];function Ee(I){if(I.samples>0){if(ge(I)===!1){let w=I.textures,W=I.width,ae=I.height,he=i.COLOR_BUFFER_BIT,oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(I),X=w.length>1;if(X)for(let j=0;j<w.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let j=0;j<w.length;j++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[j]);let Ce=n.get(w[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,he,i.NEAREST),l===!0&&(ce.length=0,L.length=0,ce.push(i.COLOR_ATTACHMENT0+j),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ce.push(oe),L.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let j=0;j<w.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[j]);let Ce=n.get(w[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function ge(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Be(I,w){let W=I.colorSpace,ae=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Ht&&W!==Ei&&(lt.getTransfer(W)===Tt?(ae!==wn||he!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(o.width=I.naturalWidth||I.width,o.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(o.width=I.displayWidth,o.height=I.displayHeight):(o.width=I.width,o.height=I.height),o}this.allocateTextureUnit=N,this.resetTextureUnits=S,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=U,this.setTextureCube=te,this.rebindTextures=we,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ge}function ix(i,e){function t(n,s=Ei){let r,a=lt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.BYTE;if(n===Dd)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===th)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Ud)return i.ALPHA;if(n===Fd)return i.RGB;if(n===wn)return i.RGBA;if(n===Hd)return i.LUMINANCE;if(n===Od)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===Bd)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Kc||n===Jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Kc)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===dl||n===fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kd||n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Il=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xe=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},sx={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(o,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;o.inputState.pinching&&d>f+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=f-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",l=1,o=null,h=null,u=null,d=null,f=null,m=null,x=new Ll,p=t.getContextAttributes(),g=null,M=null,v=[],_=[],A=new xe,b=null,E=new Ot;E.layers.enable(1),E.viewport=new ot;let T=new Ot;T.layers.enable(2),T.viewport=new ot;let P=[E,T],y=new Il;y.layers.enable(1),y.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ee=v[z];return ee===void 0&&(ee=new ur,v[z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(z){let ee=v[z];return ee===void 0&&(ee=new ur,v[z]=ee),ee.getGripSpace()},this.getHand=function(z){let ee=v[z];return ee===void 0&&(ee=new ur,v[z]=ee),ee.getHandSpace()};function F(z){let ee=_.indexOf(z.inputSource);if(ee===-1)return;let K=v[ee];K!==void 0&&(K.update(z.inputSource,z.frame,o||a),K.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let z=0;z<v.length;z++){let ee=_[z];ee!==null&&(_[z]=null,v[z].disconnect(ee))}S=null,N=null,x.reset(),e.setRenderTarget(g),f=null,d=null,u=null,s=null,M=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){c=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(z){o=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new si(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ee=null,K=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?Ns:As,K=p.stencil?Ds:Ki);let Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new si(d.textureWidth,d.textureHeight,{format:wn,type:ii,depthTexture:new $o(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),o=null,a=await s.requestReferenceSpace(c),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(z){for(let ee=0;ee<z.removed.length;ee++){let K=z.removed[ee],se=_.indexOf(K);se>=0&&(_[se]=null,v[se].disconnect(K))}for(let ee=0;ee<z.added.length;ee++){let K=z.added[ee],se=_.indexOf(K);if(se===-1){for(let we=0;we<v.length;we++)if(we>=_.length){_.push(K),se=we;break}else if(_[we]===null){_[we]=K,se=we;break}if(se===-1)break}let Te=v[se];Te&&Te.connect(K)}}let U=new R,te=new R;function V(z,ee,K){U.setFromMatrixPosition(ee.matrixWorld),te.setFromMatrixPosition(K.matrixWorld);let se=U.distanceTo(te),Te=ee.projectionMatrix.elements,we=K.projectionMatrix.elements,De=Te[14]/(Te[10]-1),Je=Te[14]/(Te[10]+1),ce=(Te[9]+1)/Te[5],L=(Te[9]-1)/Te[5],Ee=(Te[8]-1)/Te[0],ye=(we[8]+1)/we[0],ge=De*Ee,Me=De*ye,Be=se/(-Ee+ye),Pe=Be*-Ee;if(ee.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Pe),z.translateZ(Be),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Te[10]===-1)z.projectionMatrix.copy(ee.projectionMatrix),z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let I=De+Be,w=Je+Be,W=ge-Pe,ae=Me+(se-Pe),he=ce*Je/w*I,oe=L*Je/w*I;z.projectionMatrix.makePerspective(W,ae,he,oe,I,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ie(z,ee){ee===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ee.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ee=z.near,K=z.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(K=x.depthFar)),y.near=T.near=E.near=ee,y.far=T.far=E.far=K,(S!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,N=y.far);let se=z.parent,Te=y.cameras;ie(y,se);for(let we=0;we<Te.length;we++)ie(Te[we],se);Te.length===2?V(y,E,T):y.projectionMatrix.copy(E.projectionMatrix),re(z,y,se)};function re(z,ee,K){K===null?z.matrix.copy(ee.matrixWorld):(z.matrix.copy(K.matrixWorld),z.matrix.invert(),z.matrix.multiply(ee.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ee.projectionMatrix),z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Hs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let le=null;function G(z,ee){if(h=ee.getViewerPose(o||a),m=ee,h!==null){let K=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let se=!1;K.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let we=0;we<K.length;we++){let De=K[we],Je=null;if(f!==null)Je=f.getViewport(De);else{let L=u.getViewSubImage(d,De);Je=L.viewport,we===0&&(e.setRenderTargetTextures(M,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(M))}let ce=P[we];ce===void 0&&(ce=new Ot,ce.layers.enable(we),ce.viewport=new ot,P[we]=ce),ce.matrix.fromArray(De.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(De.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Je.x,Je.y,Je.width,Je.height),we===0&&(y.matrix.copy(ce.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(ce)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let we=u.getDepthInformation(K[0]);we&&we.isValid&&we.texture&&x.init(e,we,s.renderState)}}for(let K=0;K<v.length;K++){let se=_[K],Te=v[K];se!==null&&Te!==void 0&&Te.update(se,ee,o||a)}le&&le(z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let q=new Zd;q.setAnimationLoop(G),this.setAnimationLoop=function(z){le=z},this.dispose=function(){}}},Xi=new Gn,ax=new $e;function cx(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Yd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&c(p,g)):g.isPointsMaterial?l(p,g,M,v):g.isSpriteMaterial?o(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=e.get(g),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,Xi.copy(_),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Xi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function c(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=v*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lx(i,e,t,n){let s={},r={},a=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function o(M,v){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));let A=v.program;n.updateUBOMapping(M,A);let b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function h(M){let v=u();M.__bindingPointIndex=v;let _=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<c;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,E=_.length;b<E;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let P=0,y=T.length;P<y;P++){let S=T[P];if(f(S,b,P,A)===!0){let N=S.__offset,F=Array.isArray(S.value)?S.value:[S.value],D=0;for(let O=0;O<F.length;O++){let U=F[O],te=x(U);typeof U=="number"||typeof U=="boolean"?(S.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+D,S.__data)):U.isMatrix3?(S.__data[0]=U.elements[0],S.__data[1]=U.elements[1],S.__data[2]=U.elements[2],S.__data[3]=0,S.__data[4]=U.elements[3],S.__data[5]=U.elements[4],S.__data[6]=U.elements[5],S.__data[7]=0,S.__data[8]=U.elements[6],S.__data[9]=U.elements[7],S.__data[10]=U.elements[8],S.__data[11]=0):(U.toArray(S.__data,D),D+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,A){let b=M.value,E=v+"_"+_;if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:A[E]=b.clone(),!0;{let T=A[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[E]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function m(M){let v=M.uniforms,_=0,A=16;for(let E=0,T=v.length;E<T;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,S=P.length;y<S;y++){let N=P[y],F=Array.isArray(N.value)?N.value:[N.value];for(let D=0,O=F.length;D<O;D++){let U=F[D],te=x(U),V=_%A,ie=V%te.boundary,re=V+ie;_+=ie,re!==0&&A-re<te.storage&&(_+=A-re),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=te.storage}}}let b=_%A;return b>0&&(_+=A-b),M.__size=_,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:o,dispose:g}}var Ko=class{constructor(e={}){let{canvas:t=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),m=new Int32Array(4),x=null,p=null,g=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=Si,this.toneMappingExposure=1;let v=this,_=!1,A=0,b=0,E=null,T=-1,P=null,y=new ot,S=new ot,N=null,F=new qe(0),D=0,O=t.width,U=t.height,te=1,V=null,ie=null,re=new ot(0,0,O,U),le=new ot(0,0,O,U),G=!1,q=new yr,z=!1,ee=!1,K=new $e,se=new $e,Te=new R,we=new ot,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function ce(){return E===null?te:1}let L=n;function Ee(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let B="webgl2";if(L=Ee(B,C),L===null)throw Ee(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ye,ge,Me,Be,Pe,I,w,W,ae,he,oe,Ne,X,j,Ce,ne,fe,be,Le,pe,ze,Ae,je,H;function ue(){ye=new T1(L),ye.init(),Ae=new ix(L,ye),ge=new y1(L,ye,e,Ae),Me=new ex(L),ge.reverseDepthBuffer&&Me.buffers.depth.setReversed(!0),Be=new R1(L),Pe=new z_,I=new nx(L,ye,Me,Pe,ge,Ae,Be),w=new E1(v),W=new S1(v),ae=new U0(L),je=new _1(L,ae),he=new w1(L,ae,Be,je),oe=new P1(L,he,ae,Be),Le=new C1(L,ge,I),ne=new v1(Pe),Ne=new k_(v,w,W,ye,ge,je,ne),X=new cx(v,Pe),j=new G_,Ce=new $_(ye),be=new g1(v,w,W,Me,oe,d,l),fe=new j_(v,oe,ge),H=new lx(L,Be,ge,Me),pe=new x1(L,ye,Be),ze=new A1(L,ye,Be),Be.programs=Ne.programs,v.capabilities=ge,v.extensions=ye,v.properties=Pe,v.renderLists=j,v.shadowMap=fe,v.state=Me,v.info=Be}ue();let Y=new Dl(v,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ye.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ye.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C!==void 0&&(te=C,this.setSize(O,U,!1))},this.getSize=function(C){return C.set(O,U)},this.setSize=function(C,B,Z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,U=B,t.width=Math.floor(C*te),t.height=Math.floor(B*te),Z===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(O*te,U*te).floor()},this.setDrawingBufferSize=function(C,B,Z){O=C,U=B,te=Z,t.width=Math.floor(C*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,B,Z,$){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,B,Z,$),Me.viewport(y.copy(re).multiplyScalar(te).round())},this.getScissor=function(C){return C.copy(le)},this.setScissor=function(C,B,Z,$){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,B,Z,$),Me.scissor(S.copy(le).multiplyScalar(te).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(C){Me.setScissorTest(G=C)},this.setOpaqueSort=function(C){V=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(C=!0,B=!0,Z=!0){let $=0;if(C){let k=!1;if(E!==null){let ve=E.texture.format;k=ve===ah||ve===oh||ve===rh}if(k){let ve=E.texture.type,Ie=ve===ii||ve===Ki||ve===_r||ve===Ds||ve===nh||ve===ih,He=be.getClearColor(),Oe=be.getClearAlpha(),Ye=He.r,Ze=He.g,Ge=He.b;Ie?(f[0]=Ye,f[1]=Ze,f[2]=Ge,f[3]=Oe,L.clearBufferuiv(L.COLOR,0,f)):(m[0]=Ye,m[1]=Ze,m[2]=Ge,m[3]=Oe,L.clearBufferiv(L.COLOR,0,m))}else $|=L.COLOR_BUFFER_BIT}B&&($|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Z&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",me,!1),j.dispose(),Ce.dispose(),Pe.dispose(),w.dispose(),W.dispose(),oe.dispose(),je.dispose(),H.dispose(),Ne.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Dn),Y.removeEventListener("sessionend",Lt),Bi.stop()};function Q(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=Be.autoReset,B=fe.enabled,Z=fe.autoUpdate,$=fe.needsUpdate,k=fe.type;ue(),Be.autoReset=C,fe.enabled=B,fe.autoUpdate=Z,fe.needsUpdate=$,fe.type=k}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ue(C){let B=C.target;B.removeEventListener("dispose",Ue),Ke(B)}function Ke(C){ct(C),Pe.remove(C)}function ct(C){let B=Pe.get(C).programs;B!==void 0&&(B.forEach(function(Z){Ne.releaseProgram(Z)}),C.isShaderMaterial&&Ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,Z,$,k,ve){B===null&&(B=De);let Ie=k.isMesh&&k.matrixWorld.determinant()<0,He=np(C,B,Z,$,k);Me.setMaterial($,Ie);let Oe=Z.index,Ye=1;if($.wireframe===!0){if(Oe=he.getWireframeAttribute(Z),Oe===void 0)return;Ye=2}let Ze=Z.drawRange,Ge=Z.attributes.position,mt=Ze.start*Ye,St=(Ze.start+Ze.count)*Ye;ve!==null&&(mt=Math.max(mt,ve.start*Ye),St=Math.min(St,(ve.start+ve.count)*Ye)),Oe!==null?(mt=Math.max(mt,0),St=Math.min(St,Oe.count)):Ge!=null&&(mt=Math.max(mt,0),St=Math.min(St,Ge.count));let Ct=St-mt;if(Ct<0||Ct===1/0)return;je.setup(k,$,He,Z,Oe);let ln,ft=pe;if(Oe!==null&&(ln=ae.get(Oe),ft=ze,ft.setIndex(ln)),k.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*ce()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(k.isLine){let We=$.linewidth;We===void 0&&(We=1),Me.setLineWidth(We*ce()),k.isLineSegments?ft.setMode(L.LINES):k.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else k.isPoints?ft.setMode(L.POINTS):k.isSprite&&ft.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ft.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let We=k._multiDrawStarts,Kt=k._multiDrawCounts,pt=k._multiDrawCount,Nn=Oe?ae.get(Oe).bytesPerElement:1,as=Pe.get($).currentProgram.getUniforms();for(let hn=0;hn<pt;hn++)as.setValue(L,"_gl_DrawID",hn),ft.render(We[hn]/Nn,Kt[hn])}else if(k.isInstancedMesh)ft.renderInstances(mt,Ct,k.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Kt=Math.min(Z.instanceCount,We);ft.renderInstances(mt,Ct,Kt)}else ft.render(mt,Ct)};function Ve(C,B,Z){C.transparent===!0&&C.side===Ut&&C.forceSinglePass===!1?(C.side=vt,C.needsUpdate=!0,eo(C,B,Z),C.side=pn,C.needsUpdate=!0,eo(C,B,Z),C.side=Ut):eo(C,B,Z)}this.compile=function(C,B,Z=null){Z===null&&(Z=C),p=Ce.get(Z),p.init(B),M.push(p),Z.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==Z&&C.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let $=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ve=k.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let He=ve[Ie];Ve(He,Z,k),$.add(He)}else Ve(ve,Z,k),$.add(ve)}),M.pop(),p=null,$},this.compileAsync=function(C,B,Z=null){let $=this.compile(C,B,Z);return new Promise(k=>{function ve(){if($.forEach(function(Ie){Pe.get(Ie).currentProgram.isReady()&&$.delete(Ie)}),$.size===0){k(C);return}setTimeout(ve,10)}ye.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ut=null;function rt(C){ut&&ut(C)}function Dn(){Bi.stop()}function Lt(){Bi.start()}let Bi=new Zd;Bi.setAnimationLoop(rt),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(C){ut=C,Y.setAnimationLoop(C),C===null?Bi.stop():Bi.start()},Y.addEventListener("sessionstart",Dn),Y.addEventListener("sessionend",Lt),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,B,E),p=Ce.get(C,M.length),p.init(B),M.push(p),se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(se),ee=this.localClippingEnabled,z=ne.init(this.clippingPlanes,ee),x=j.get(C,g.length),x.init(),g.push(x),Y.enabled===!0&&Y.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&$a(ve,B,-1/0,v.sortObjects)}$a(C,B,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(V,ie),Je=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Je&&be.addToRenderList(x,C),this.info.render.frame++,z===!0&&ne.beginShadows();let Z=p.state.shadowsArray;fe.render(Z,C,B),z===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=x.opaque,k=x.transmissive;if(p.setupLights(),B.isArrayCamera){let ve=B.cameras;if(k.length>0)for(let Ie=0,He=ve.length;Ie<He;Ie++){let Oe=ve[Ie];ou($,k,C,Oe)}Je&&be.render(C);for(let Ie=0,He=ve.length;Ie<He;Ie++){let Oe=ve[Ie];ru(x,C,Oe,Oe.viewport)}}else k.length>0&&ou($,k,C,B),Je&&be.render(C),ru(x,C,B);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,B),je.resetDefaultState(),T=-1,P=null,M.pop(),M.length>0?(p=M[M.length-1],z===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function $a(C,B,Z,$){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){$&&we.setFromMatrixPosition(C.matrixWorld).applyMatrix4(se);let Ie=oe.update(C),He=C.material;He.visible&&x.push(C,Ie,He,Z,we.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){let Ie=oe.update(C),He=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),we.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),we.copy(Ie.boundingSphere.center)),we.applyMatrix4(C.matrixWorld).applyMatrix4(se)),Array.isArray(He)){let Oe=Ie.groups;for(let Ye=0,Ze=Oe.length;Ye<Ze;Ye++){let Ge=Oe[Ye],mt=He[Ge.materialIndex];mt&&mt.visible&&x.push(C,Ie,mt,Z,we.z,Ge)}}else He.visible&&x.push(C,Ie,He,Z,we.z,null)}}let ve=C.children;for(let Ie=0,He=ve.length;Ie<He;Ie++)$a(ve[Ie],B,Z,$)}function ru(C,B,Z,$){let k=C.opaque,ve=C.transmissive,Ie=C.transparent;p.setupLightsView(Z),z===!0&&ne.setGlobalState(v.clippingPlanes,Z),$&&Me.viewport(y.copy($)),k.length>0&&Qr(k,B,Z),ve.length>0&&Qr(ve,B,Z),Ie.length>0&&Qr(Ie,B,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ou(C,B,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new si(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?qn:ii,minFilter:fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ve=p.state.transmissionRenderTarget[$.id],Ie=$.viewport||y;ve.setSize(Ie.z,Ie.w);let He=v.getRenderTarget();v.setRenderTarget(ve),v.getClearColor(F),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Je&&be.render(Z);let Oe=v.toneMapping;v.toneMapping=Si;let Ye=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),z===!0&&ne.setGlobalState(v.clippingPlanes,$),Qr(C,Z,$),I.updateMultisampleRenderTarget(ve),I.updateRenderTargetMipmap(ve),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ge=0,mt=B.length;Ge<mt;Ge++){let St=B[Ge],Ct=St.object,ln=St.geometry,ft=St.material,We=St.group;if(ft.side===Ut&&Ct.layers.test($.layers)){let Kt=ft.side;ft.side=vt,ft.needsUpdate=!0,au(Ct,Z,$,ln,ft,We),ft.side=Kt,ft.needsUpdate=!0,Ze=!0}}Ze===!0&&(I.updateMultisampleRenderTarget(ve),I.updateRenderTargetMipmap(ve))}v.setRenderTarget(He),v.setClearColor(F,D),Ye!==void 0&&($.viewport=Ye),v.toneMapping=Oe}function Qr(C,B,Z){let $=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ve=C.length;k<ve;k++){let Ie=C[k],He=Ie.object,Oe=Ie.geometry,Ye=$===null?Ie.material:$,Ze=Ie.group;He.layers.test(Z.layers)&&au(He,B,Z,Oe,Ye,Ze)}}function au(C,B,Z,$,k,ve){C.onBeforeRender(v,B,Z,$,k,ve),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,B,Z,$,C,ve),k.transparent===!0&&k.side===Ut&&k.forceSinglePass===!1?(k.side=vt,k.needsUpdate=!0,v.renderBufferDirect(Z,B,$,k,C,ve),k.side=pn,k.needsUpdate=!0,v.renderBufferDirect(Z,B,$,k,C,ve),k.side=Ut):v.renderBufferDirect(Z,B,$,k,C,ve),C.onAfterRender(v,B,Z,$,k,ve)}function eo(C,B,Z){B.isScene!==!0&&(B=De);let $=Pe.get(C),k=p.state.lights,ve=p.state.shadowsArray,Ie=k.state.version,He=Ne.getParameters(C,k.state,ve,B,Z),Oe=Ne.getProgramCacheKey(He),Ye=$.programs;$.environment=C.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(C.isMeshStandardMaterial?W:w).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",Ue),Ye=new Map,$.programs=Ye);let Ze=Ye.get(Oe);if(Ze!==void 0){if($.currentProgram===Ze&&$.lightsStateVersion===Ie)return lu(C,He),Ze}else He.uniforms=Ne.getUniforms(C),C.onBeforeCompile(He,v),Ze=Ne.acquireProgram(He,Oe),Ye.set(Oe,Ze),$.uniforms=He.uniforms;let Ge=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=ne.uniform),lu(C,He),$.needsLights=sp(C),$.lightsStateVersion=Ie,$.needsLights&&(Ge.ambientLightColor.value=k.state.ambient,Ge.lightProbe.value=k.state.probe,Ge.directionalLights.value=k.state.directional,Ge.directionalLightShadows.value=k.state.directionalShadow,Ge.spotLights.value=k.state.spot,Ge.spotLightShadows.value=k.state.spotShadow,Ge.rectAreaLights.value=k.state.rectArea,Ge.ltc_1.value=k.state.rectAreaLTC1,Ge.ltc_2.value=k.state.rectAreaLTC2,Ge.pointLights.value=k.state.point,Ge.pointLightShadows.value=k.state.pointShadow,Ge.hemisphereLights.value=k.state.hemi,Ge.directionalShadowMap.value=k.state.directionalShadowMap,Ge.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ge.spotShadowMap.value=k.state.spotShadowMap,Ge.spotLightMatrix.value=k.state.spotLightMatrix,Ge.spotLightMap.value=k.state.spotLightMap,Ge.pointShadowMap.value=k.state.pointShadowMap,Ge.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=Ze,$.uniformsList=null,Ze}function cu(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Cs.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function lu(C,B){let Z=Pe.get(C);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function np(C,B,Z,$,k){B.isScene!==!0&&(B=De),I.resetTextureUnits();let ve=B.fog,Ie=$.isMeshStandardMaterial?B.environment:null,He=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ht,Oe=($.isMeshStandardMaterial?W:w).get($.envMap||Ie),Ye=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!Z.morphAttributes.position,mt=!!Z.morphAttributes.normal,St=!!Z.morphAttributes.color,Ct=Si;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let ln=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=ln!==void 0?ln.length:0,We=Pe.get($),Kt=p.state.lights;if(z===!0&&(ee===!0||C!==P)){let Sn=C===P&&$.id===T;ne.setState($,C,Sn)}let pt=!1;$.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Kt.state.version||We.outputColorSpace!==He||k.isBatchedMesh&&We.batching===!1||!k.isBatchedMesh&&We.batching===!0||k.isBatchedMesh&&We.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&We.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&We.instancing===!1||!k.isInstancedMesh&&We.instancing===!0||k.isSkinnedMesh&&We.skinning===!1||!k.isSkinnedMesh&&We.skinning===!0||k.isInstancedMesh&&We.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&We.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&We.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&We.instancingMorph===!1&&k.morphTexture!==null||We.envMap!==Oe||$.fog===!0&&We.fog!==ve||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ne.numPlanes||We.numIntersection!==ne.numIntersection)||We.vertexAlphas!==Ye||We.vertexTangents!==Ze||We.morphTargets!==Ge||We.morphNormals!==mt||We.morphColors!==St||We.toneMapping!==Ct||We.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,We.__version=$.version);let Nn=We.currentProgram;pt===!0&&(Nn=eo($,B,k));let as=!1,hn=!1,Ka=!1,It=Nn.getUniforms(),pi=We.uniforms;if(Me.useProgram(Nn.program)&&(as=!0,hn=!0,Ka=!0),$.id!==T&&(T=$.id,hn=!0),as||P!==C){ge.reverseDepthBuffer?(K.copy(C.projectionMatrix),u0(K),d0(K),It.setValue(L,"projectionMatrix",K)):It.setValue(L,"projectionMatrix",C.projectionMatrix),It.setValue(L,"viewMatrix",C.matrixWorldInverse);let Sn=It.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,Te.setFromMatrixPosition(C.matrixWorld)),ge.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&It.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,hn=!0,Ka=!0)}if(k.isSkinnedMesh){It.setOptional(L,k,"bindMatrix"),It.setOptional(L,k,"bindMatrixInverse");let Sn=k.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),It.setValue(L,"boneTexture",Sn.boneTexture,I))}k.isBatchedMesh&&(It.setOptional(L,k,"batchingTexture"),It.setValue(L,"batchingTexture",k._matricesTexture,I),It.setOptional(L,k,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",k._indirectTexture,I),It.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",k._colorsTexture,I));let Ja=Z.morphAttributes;if((Ja.position!==void 0||Ja.normal!==void 0||Ja.color!==void 0)&&Le.update(k,Z,Nn),(hn||We.receiveShadow!==k.receiveShadow)&&(We.receiveShadow=k.receiveShadow,It.setValue(L,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(pi.envMap.value=Oe,pi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(pi.envMapIntensity.value=B.environmentIntensity),hn&&(It.setValue(L,"toneMappingExposure",v.toneMappingExposure),We.needsLights&&ip(pi,Ka),ve&&$.fog===!0&&X.refreshFogUniforms(pi,ve),X.refreshMaterialUniforms(pi,$,te,U,p.state.transmissionRenderTarget[C.id]),Cs.upload(L,cu(We),pi,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cs.upload(L,cu(We),pi,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&It.setValue(L,"center",k.center),It.setValue(L,"modelViewMatrix",k.modelViewMatrix),It.setValue(L,"normalMatrix",k.normalMatrix),It.setValue(L,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Sn=$.uniformsGroups;for(let ja=0,rp=Sn.length;ja<rp;ja++){let hu=Sn[ja];H.update(hu,Nn),H.bind(hu,Nn)}}return Nn}function ip(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function sp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,B,Z){Pe.get(C.texture).__webglTexture=B,Pe.get(C.depthTexture).__webglTexture=Z;let $=Pe.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let Z=Pe.get(C);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,Z=0){E=C,A=B,b=Z;let $=!0,k=null,ve=!1,Ie=!1;if(C){let Oe=Pe.get(C);if(Oe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Oe.__hasExternalTextures)I.rebindTextures(C,Pe.get(C.texture).__webglTexture,Pe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ge=C.depthTexture;if(Oe.__boundDepthTexture!==Ge){if(Ge!==null&&Pe.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ie=!0);let Ze=Pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[B])?k=Ze[B][Z]:k=Ze[B],ve=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?k=Pe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?k=Ze[Z]:k=Ze,y.copy(C.viewport),S.copy(C.scissor),N=C.scissorTest}else y.copy(re).multiplyScalar(te).floor(),S.copy(le).multiplyScalar(te).floor(),N=G;if(Me.bindFramebuffer(L.FRAMEBUFFER,k)&&$&&Me.drawBuffers(C,k),Me.viewport(y),Me.scissor(S),Me.setScissorTest(N),ve){let Oe=Pe.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,Z)}else if(Ie){let Oe=Pe.get(C.texture),Ye=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.__webglTexture,Z||0,Ye)}T=-1},this.readRenderTargetPixels=function(C,B,Z,$,k,ve,Ie){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(He=He[Ie]),He){Me.bindFramebuffer(L.FRAMEBUFFER,He);try{let Oe=C.texture,Ye=Oe.format,Ze=Oe.type;if(!ge.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-$&&Z>=0&&Z<=C.height-k&&L.readPixels(B,Z,$,k,Ae.convert(Ye),Ae.convert(Ze),ve)}finally{let Oe=E!==null?Pe.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,B,Z,$,k,ve,Ie){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(He=He[Ie]),He){let Oe=C.texture,Ye=Oe.format,Ze=Oe.type;if(!ge.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-$&&Z>=0&&Z<=C.height-k){Me.bindFramebuffer(L.FRAMEBUFFER,He);let Ge=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),L.readPixels(B,Z,$,k,Ae.convert(Ye),Ae.convert(Ze),0);let mt=E!==null?Pe.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,mt);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await h0(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.deleteBuffer(Ge),L.deleteSync(St),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,Z=0){C.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let $=Math.pow(2,-Z),k=Math.floor(C.image.width*$),ve=Math.floor(C.image.height*$),Ie=B!==null?B.x:0,He=B!==null?B.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Ie,He,k,ve),Me.unbindTexture()},this.copyTextureToTexture=function(C,B,Z=null,$=null,k=0){C.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1],B=arguments[2],k=arguments[3]||0,Z=null);let ve,Ie,He,Oe,Ye,Ze;Z!==null?(ve=Z.max.x-Z.min.x,Ie=Z.max.y-Z.min.y,He=Z.min.x,Oe=Z.min.y):(ve=C.image.width,Ie=C.image.height,He=0,Oe=0),$!==null?(Ye=$.x,Ze=$.y):(Ye=0,Ze=0);let Ge=Ae.convert(B.format),mt=Ae.convert(B.type);I.setTexture2D(B,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let St=L.getParameter(L.UNPACK_ROW_LENGTH),Ct=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ln=L.getParameter(L.UNPACK_SKIP_PIXELS),ft=L.getParameter(L.UNPACK_SKIP_ROWS),We=L.getParameter(L.UNPACK_SKIP_IMAGES),Kt=C.isCompressedTexture?C.mipmaps[k]:C.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Kt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,Ye,Ze,ve,Ie,Ge,mt,Kt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,Ye,Ze,Kt.width,Kt.height,Ge,Kt.data):L.texSubImage2D(L.TEXTURE_2D,k,Ye,Ze,ve,Ie,Ge,mt,Kt),L.pixelStorei(L.UNPACK_ROW_LENGTH,St),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,ft),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We),k===0&&B.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Me.unbindTexture()},this.copyTextureToTexture3D=function(C,B,Z=null,$=null,k=0){C.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,C=arguments[2],B=arguments[3],k=arguments[4]||0);let ve,Ie,He,Oe,Ye,Ze,Ge,mt,St,Ct=C.isCompressedTexture?C.mipmaps[k]:C.image;Z!==null?(ve=Z.max.x-Z.min.x,Ie=Z.max.y-Z.min.y,He=Z.max.z-Z.min.z,Oe=Z.min.x,Ye=Z.min.y,Ze=Z.min.z):(ve=Ct.width,Ie=Ct.height,He=Ct.depth,Oe=0,Ye=0,Ze=0),$!==null?(Ge=$.x,mt=$.y,St=$.z):(Ge=0,mt=0,St=0);let ln=Ae.convert(B.format),ft=Ae.convert(B.type),We;if(B.isData3DTexture)I.setTexture3D(B,0),We=L.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)I.setTexture2DArray(B,0),We=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Kt=L.getParameter(L.UNPACK_ROW_LENGTH),pt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Nn=L.getParameter(L.UNPACK_SKIP_PIXELS),as=L.getParameter(L.UNPACK_SKIP_ROWS),hn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ze),C.isDataTexture||C.isData3DTexture?L.texSubImage3D(We,k,Ge,mt,St,ve,Ie,He,ln,ft,Ct.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(We,k,Ge,mt,St,ve,Ie,He,ln,Ct.data):L.texSubImage3D(We,k,Ge,mt,St,ve,Ie,He,ln,ft,Ct),L.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nn),L.pixelStorei(L.UNPACK_SKIP_ROWS,as),L.pixelStorei(L.UNPACK_SKIP_IMAGES,hn),k===0&&B.generateMipmaps&&L.generateMipmap(We),Me.unbindTexture()},this.initRenderTarget=function(C){Pe.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,Me.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ch?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===ba?"display-p3":"srgb"}};var Jo=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new R,Er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var cd=new R,ld=new ot,hd=new ot,hx=new R,ud=new $e,Mo=new R,Ac=new _n,dd=new $e,Rc=new Os,jo=class extends de{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mu,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(s),e.ray.intersectsSphere(Ac)!==!1&&(dd.copy(s).invert(),Rc.copy(e.ray).applyMatrix4(dd),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ld.fromBufferAttribute(s.attributes.skinIndex,e),hd.fromBufferAttribute(s.attributes.skinWeight,e),cd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=hd.getComponent(r);if(a!==0){let c=ld.getComponent(r);ud.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(hx.copy(cd).applyMatrix4(ud),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},br=class extends Xt{constructor(e=null,t=1,n=1,s,r,a,c,l,o=en,h=en,u,d){super(null,a,c,l,o,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fd=new $e,ux=new $e,Qo=class i{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:ux;fd.multiplyMatrices(c,t[r]),fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new br(t,e,e,wn,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Mr),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Ji=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new $e,pd=new $e,bo=[],md=new gn,dx=new $e,ir=new de,sr=new _n,ji=class extends de{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),md.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),sr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),pd.multiplyMatrices(n,Ms),ir.matrixWorld=pd,ir.raycast(e,bo);for(let a=0,c=bo.length;a<c;a++){let l=bo[a];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(s*this.count),s,this.count,sh,on));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let c=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=c,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Sr=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ea=new R,ta=new R,gd=new $e,rr=new Os,So=new _n,Cc=new R,_d=new R,Vs=class extends Et{constructor(e=new Mt,t=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ea.fromBufferAttribute(t,s-1),ta.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ea.distanceTo(ta);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;gd.copy(s).invert(),rr.copy(e.ray).applyMatrix4(gd);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,o=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=o){let g=h.getX(x),M=h.getX(x+1),v=To(this,e,rr,l,g,M);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=To(this,e,rr,l,x,p);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=o){let g=To(this,e,rr,l,x,x+1);g&&t.push(g)}if(this.isLineLoop){let x=To(this,e,rr,l,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function To(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ea.fromBufferAttribute(a,s),ta.fromBufferAttribute(a,r),t.distanceSqToSegment(ea,ta,Cc,_d)>n)return;Cc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cc);if(!(l<e.near||l>e.far))return{distance:l,point:_d.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var xd=new R,yd=new R,na=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xd.fromBufferAttribute(t,s),yd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xd.distanceTo(yd);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends Vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Tr=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vd=new $e,Nl=new Os,wo=new _n,Ao=new R,sa=class extends Et{constructor(e=new Mt,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;vd.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(vd);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,o=n.index,u=n.attributes.position;if(o!==null){let d=Math.max(0,a.start),f=Math.min(o.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=o.getX(m);Ao.fromBufferAttribute(u,p),Ed(Ao,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Ao.fromBufferAttribute(u,m),Ed(Ao,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ed(i,e,t,n,s,r,a){let c=Nl.distanceSqToPoint(i);if(c<t){let l=new R;Nl.closestPointToPoint(i,l),l.applyMatrix4(n);let o=s.ray.origin.distanceTo(l);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(c),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wn=class extends Xt{constructor(e,t,n,s,r,a,c,l,o){super(e,t,n,s,r,a,c,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let c=0,l=r-1,o;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),o=n[s]-a,o<0)c=s+1;else if(o>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),l=t||(a.isVector2?new xe:new R);return l.copy(c).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],a=[],c=new R,l=new $e;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),c.crossVectors(s[f-1],s[f]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(Nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(c,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(c.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(c),o=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=o-this.aY;l=d*h-f*u+this.aX,o=d*u+f*h+this.aY}return n.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends wr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,e=0,t=0,n=0;function s(r,a,c,l){i=r,e=c,t=-3*r+3*a-2*c-l,n=2*r-2*a+c+l}return{initCatmullRom:function(r,a,c,l,o){s(a,c,o*(c-r),o*(l-a))},initNonuniformCatmullRom:function(r,a,c,l,o,h,u){let d=(a-r)/o-(c-r)/(o+h)+(c-a)/h,f=(c-a)/h-(l-a)/(h+u)+(l-c)/u;d*=h,f*=h,s(a,c,d,f)},calc:function(r){let a=r*r,c=a*r;return i+e*r+t*a+n*c}}}var Ro=new R,Pc=new uh,Ic=new uh,Lc=new uh,qt=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:l===0&&c===r-1&&(c=r-2,l=1);let o,h;this.closed||c>0?o=s[(c-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),o=Ro);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Pc.initNonuniformCatmullRom(o.x,u.x,d.x,h.x,m,x,p),Ic.initNonuniformCatmullRom(o.y,u.y,d.y,h.y,m,x,p),Lc.initNonuniformCatmullRom(o.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(o.x,u.x,d.x,h.x,this.tension),Ic.initCatmullRom(o.y,u.y,d.y,h.y,this.tension),Lc.initCatmullRom(o.z,u.z,d.z,h.z,this.tension));return n.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Md(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,c=i*i,l=i*c;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*c+r*i+t}function fx(i,e){let t=1-i;return t*t*e}function px(i,e){return 2*(1-i)*i*e}function mx(i,e){return i*i*e}function dr(i,e,t,n){return fx(i,e)+px(i,t)+mx(i,n)}function gx(i,e){let t=1-i;return t*t*t*e}function _x(i,e){let t=1-i;return 3*t*t*i*e}function xx(i,e){return 3*(1-i)*i*i*e}function yx(i,e){return i*i*i*e}function fr(i,e,t,n,s){return gx(i,e)+_x(i,t)+xx(i,n)+yx(i,s)}var ra=class extends Cn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(fr(e,s.x,r.x,a.x,c.x),fr(e,s.y,r.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Cn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(fr(e,s.x,r.x,a.x,c.x),fr(e,s.y,r.y,a.y,c.y),fr(e,s.z,r.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Cn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Cn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Cn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(e,s.x,r.x,a.x),dr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Cn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(e,s.x,r.x,a.x),dr(e,s.y,r.y,a.y),dr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),c=r-a,l=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Md(c,l.x,o.x,h.x,u.x),Md(c,l.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:qt,CubicBezierCurve:ra,CubicBezierCurve3:Fl,EllipseCurve:wr,LineCurve:oa,LineCurve3:Hl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:ca,SplineCurve:la}),Ol=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,c=this.curves[r],l=c.getLength(),o=l===0?0:1-a/l;return c.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],c=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(c);for(let o=0;o<l.length;o++){let h=l[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this}},Ar=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new aa(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let c=new ra(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new la(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+c,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,c,l){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,c,l),this}absellipse(e,t,n,s,r,a,c,l){let o=new wr(e,t,n,s,r,a,c,l);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ua=class i extends Mt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],a=[],c=[],l=[],o=[],h=1/t,u=new R,d=new xe,f=new R,m=new R,x=new R,p=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=t;M++){let v=n+M*h*s,_=Math.sin(v),A=Math.cos(v);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*A,a.push(u.x,u.y,u.z),d.x=M/t,d.y=b/(e.length-1),c.push(d.x,d.y);let E=l[3*b+0]*_,T=l[3*b+1],P=l[3*b+0]*A;o.push(E,T,P)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let _=v+M*e.length,A=_,b=_+e.length,E=_+e.length+1,T=_+1;r.push(A,b,T),r.push(E,T,b)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2)),this.setAttribute("normal",new Qe(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Rr=class i extends ua{constructor(e=1,t=1,n=4,s=8){let r=new Ar;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var et=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:l};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function M(){let _=new R,A=new R,b=0,E=(t-e)/n;for(let T=0;T<=r;T++){let P=[],y=T/r,S=y*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,D=F*l+c,O=Math.sin(D),U=Math.cos(D);A.x=S*O,A.y=-y*n+p,A.z=S*U,u.push(A.x,A.y,A.z),_.set(O,E,U).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-y),P.push(m++)}x.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let y=x[P][T],S=x[P+1][T],N=x[P+1][T+1],F=x[P][T+1];e>0&&(h.push(y,S,F),b+=3),t>0&&(h.push(S,N,F),b+=3)}o.addGroup(g,b,0),g+=b}function v(_){let A=m,b=new xe,E=new R,T=0,P=_===!0?e:t,y=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*y,0),d.push(0,y,0),f.push(.5,.5),m++;let S=m;for(let N=0;N<=s;N++){let D=N/s*l+c,O=Math.cos(D),U=Math.sin(D);E.x=P*U,E.y=p*y,E.z=P*O,u.push(E.x,E.y,E.z),d.push(0,y,0),b.x=O*.5+.5,b.y=U*.5*y+.5,f.push(b.x,b.y),m++}for(let N=0;N<s;N++){let F=A+N,D=S+N;_===!0?h.push(D,D+1,F):h.push(D+1,D,F),T+=3}o.addGroup(g,T,_===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nn=class i extends et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,c=Math.PI*2){super(0,e,t,n,s,r,a,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bl=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),o(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let v=new R,_=new R,A=new R;for(let b=0;b<t.length;b+=3)f(t[b+0],v),f(t[b+1],_),f(t[b+2],A),l(v,_,A,M)}function l(M,v,_,A){let b=A+1,E=[];for(let T=0;T<=b;T++){E[T]=[];let P=M.clone().lerp(_,T/b),y=v.clone().lerp(_,T/b),S=b-T;for(let N=0;N<=S;N++)N===0&&T===b?E[T][N]=P:E[T][N]=P.clone().lerp(y,N/S)}for(let T=0;T<b;T++)for(let P=0;P<2*(b-T)-1;P++){let y=Math.floor(P/2);P%2===0?(d(E[T][y+1]),d(E[T+1][y]),d(E[T][y])):(d(E[T][y+1]),d(E[T+1][y+1]),d(E[T+1][y]))}}function o(M){let v=new R;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let M=new R;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=p(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;a.push(_,1-A)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let v=a[M+0],_=a[M+2],A=a[M+4],b=Math.max(v,_,A),E=Math.min(v,_,A);b>.9&&E<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let M=new R,v=new R,_=new R,A=new R,b=new xe,E=new xe,T=new xe;for(let P=0,y=0;P<r.length;P+=9,y+=6){M.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),b.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),A.copy(M).add(v).add(_).divideScalar(3);let S=p(A);x(b,y+0,M,S),x(E,y+2,v,S),x(T,y+4,_,S)}}function x(M,v,_,A){A<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},da=class i extends Bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Cr=class extends Ar{constructor(e){super(e),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ar().fromJSON(s))}return this}},vx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let c,l,o,h,u,d,f;if(n&&(r=Tx(i,e,r,t)),i.length>80*t){c=o=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<c&&(c=u),d<l&&(l=d),u>o&&(o=u),d>h&&(h=d);f=Math.max(o-c,h-l),f=f!==0?32767/f:0}return Pr(r,a,t,c,l,f,0),a}};function Qd(i,e,t,n,s){let r,a;if(s===Fx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=bd(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=bd(r,i[r],i[r+1],a);return a&&Ta(a,a.next)&&(Lr(a),a=a.next),a}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ta(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Px(i,n,s,r);let c=i,l,o;for(;i.prev!==i.next;){if(l=i.prev,o=i.next,r?Mx(i,n,s,r):Ex(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),Lr(i),i=o.next,c=o.next;continue}if(i=o,i===c){a?a===1?(i=bx(Qi(i),e,t),Pr(i,e,t,n,s,r,2)):a===2&&Sx(i,e,t,n,s,r):Pr(Qi(i),e,t,n,s,r,1);break}}}function Ex(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,c=e.y,l=t.y,o=n.y,h=s<r?s<a?s:a:r<a?r:a,u=c<l?c<o?c:o:l<o?l:o,d=s>r?s>a?s:a:r>a?r:a,f=c>l?c>o?c:o:l>o?l:o,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ts(s,c,r,l,a,o,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let c=s.x,l=r.x,o=a.x,h=s.y,u=r.y,d=a.y,f=c<l?c<o?c:o:l<o?l:o,m=h<u?h<d?h:d:u<d?u:d,x=c>l?c>o?c:o:l>o?l:o,p=h>u?h>d?h:d:u>d?u:d,g=kl(f,m,e,t,n),M=kl(x,p,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=g&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Ts(c,h,l,u,o,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Ts(c,h,l,u,o,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Ts(c,h,l,u,o,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Ts(c,h,l,u,o,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ta(s,r)&&ef(s,n,n.next,r)&&Ir(s,r)&&Ir(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Lr(n),Lr(n.next),n=i=r),n=n.next}while(n!==i);return Qi(n)}function Sx(i,e,t,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&Dx(a,c)){let l=tf(a,c);a=Qi(a,a.next),l=Qi(l,l.next),Pr(a,e,t,n,s,r,0),Pr(l,e,t,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function Tx(i,e,t,n){let s=[],r,a,c,l,o;for(r=0,a=e.length;r<a;r++)c=e[r]*n,l=r<a-1?e[r+1]*n:i.length,o=Qd(i,c,l,n,!1),o===o.next&&(o.steiner=!0),s.push(Lx(o));for(s.sort(wx),r=0;r<s.length;r++)t=Ax(s[r],t);return t}function wx(i,e){return i.x-e.x}function Ax(i,e){let t=Rx(i,e);if(!t)return e;let n=tf(t,i);return Qi(n,n.next),Qi(t,t.next)}function Rx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let c=s,l=s.x,o=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ts(a<o?r:n,a,l,o,a<o?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Ir(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Cx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==c);return s}function Cx(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Px(i,e,t,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ix(s)}function Ix(i){let e,t,n,s,r,a,c,l,o=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,c=0,e=0;e<o&&(c++,n=n.nextZ,!!n);e++);for(l=o;c>0||l>0&&n;)c!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,c--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,o*=2}while(a>1);return i}function kl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ts(i,e,t,n,s,r,a,c){return(s-a)*(e-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(t-a)*(e-c)&&(t-a)*(r-c)>=(s-a)*(n-c)}function Dx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nx(i,e)&&(Ir(i,e)&&Ir(e,i)&&Ux(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Ta(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ta(i,e){return i.x===e.x&&i.y===e.y}function ef(i,e,t,n){let s=Po(Rt(i,e,t)),r=Po(Rt(i,e,n)),a=Po(Rt(t,n,i)),c=Po(Rt(t,n,e));return!!(s!==r&&a!==c||s===0&&Co(i,t,e)||r===0&&Co(i,n,e)||a===0&&Co(t,i,n)||c===0&&Co(t,e,n))}function Co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Po(i){return i>0?1:i<0?-1:0}function Nx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ir(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Ux(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tf(i,e){let t=new zl(i.i,i.x,i.y),n=new zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bd(i,e,t,n){let s=new zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Sd(e),Td(n,e);let a=e.length;t.forEach(Sd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Td(n,t[l]);let c=vx.triangulate(n,s);for(let l=0;l<c.length;l+=3)r.push(c.slice(l,l+3));return r}};function Sd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Td(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Dr=class i extends Mt{constructor(e=new Cr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let c=0,l=e.length;c<l;c++){let o=e[c];a(o)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(c){let l=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Hx,v,_=!1,A,b,E,T;g&&(v=g.getSpacedPoints(h),_=!0,d=!1,A=g.computeFrenetFrames(h,!1),b=new R,E=new R,T=new R),d||(p=0,f=0,m=0,x=0);let P=c.extractPoints(o),y=P.shape,S=P.holes;if(!pr.isClockWise(y)){y=y.reverse();for(let ce=0,L=S.length;ce<L;ce++){let Ee=S[ce];pr.isClockWise(Ee)&&(S[ce]=Ee.reverse())}}let F=pr.triangulateShape(y,S),D=y;for(let ce=0,L=S.length;ce<L;ce++){let Ee=S[ce];y=y.concat(Ee)}function O(ce,L,Ee){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(L,Ee)}let U=y.length,te=F.length;function V(ce,L,Ee){let ye,ge,Me,Be=ce.x-L.x,Pe=ce.y-L.y,I=Ee.x-ce.x,w=Ee.y-ce.y,W=Be*Be+Pe*Pe,ae=Be*w-Pe*I;if(Math.abs(ae)>Number.EPSILON){let he=Math.sqrt(W),oe=Math.sqrt(I*I+w*w),Ne=L.x-Pe/he,X=L.y+Be/he,j=Ee.x-w/oe,Ce=Ee.y+I/oe,ne=((j-Ne)*w-(Ce-X)*I)/(Be*w-Pe*I);ye=Ne+Be*ne-ce.x,ge=X+Pe*ne-ce.y;let fe=ye*ye+ge*ge;if(fe<=2)return new xe(ye,ge);Me=Math.sqrt(fe/2)}else{let he=!1;Be>Number.EPSILON?I>Number.EPSILON&&(he=!0):Be<-Number.EPSILON?I<-Number.EPSILON&&(he=!0):Math.sign(Pe)===Math.sign(w)&&(he=!0),he?(ye=-Pe,ge=Be,Me=Math.sqrt(W)):(ye=Be,ge=Pe,Me=Math.sqrt(W/2))}return new xe(ye/Me,ge/Me)}let ie=[];for(let ce=0,L=D.length,Ee=L-1,ye=ce+1;ce<L;ce++,Ee++,ye++)Ee===L&&(Ee=0),ye===L&&(ye=0),ie[ce]=V(D[ce],D[Ee],D[ye]);let re=[],le,G=ie.concat();for(let ce=0,L=S.length;ce<L;ce++){let Ee=S[ce];le=[];for(let ye=0,ge=Ee.length,Me=ge-1,Be=ye+1;ye<ge;ye++,Me++,Be++)Me===ge&&(Me=0),Be===ge&&(Be=0),le[ye]=V(Ee[ye],Ee[Me],Ee[Be]);re.push(le),G=G.concat(le)}for(let ce=0;ce<p;ce++){let L=ce/p,Ee=f*Math.cos(L*Math.PI/2),ye=m*Math.sin(L*Math.PI/2)+x;for(let ge=0,Me=D.length;ge<Me;ge++){let Be=O(D[ge],ie[ge],ye);se(Be.x,Be.y,-Ee)}for(let ge=0,Me=S.length;ge<Me;ge++){let Be=S[ge];le=re[ge];for(let Pe=0,I=Be.length;Pe<I;Pe++){let w=O(Be[Pe],le[Pe],ye);se(w.x,w.y,-Ee)}}}let q=m+x;for(let ce=0;ce<U;ce++){let L=d?O(y[ce],G[ce],q):y[ce];_?(E.copy(A.normals[0]).multiplyScalar(L.x),b.copy(A.binormals[0]).multiplyScalar(L.y),T.copy(v[0]).add(E).add(b),se(T.x,T.y,T.z)):se(L.x,L.y,0)}for(let ce=1;ce<=h;ce++)for(let L=0;L<U;L++){let Ee=d?O(y[L],G[L],q):y[L];_?(E.copy(A.normals[ce]).multiplyScalar(Ee.x),b.copy(A.binormals[ce]).multiplyScalar(Ee.y),T.copy(v[ce]).add(E).add(b),se(T.x,T.y,T.z)):se(Ee.x,Ee.y,u/h*ce)}for(let ce=p-1;ce>=0;ce--){let L=ce/p,Ee=f*Math.cos(L*Math.PI/2),ye=m*Math.sin(L*Math.PI/2)+x;for(let ge=0,Me=D.length;ge<Me;ge++){let Be=O(D[ge],ie[ge],ye);se(Be.x,Be.y,u+Ee)}for(let ge=0,Me=S.length;ge<Me;ge++){let Be=S[ge];le=re[ge];for(let Pe=0,I=Be.length;Pe<I;Pe++){let w=O(Be[Pe],le[Pe],ye);_?se(w.x,w.y+v[h-1].y,v[h-1].x+Ee):se(w.x,w.y,u+Ee)}}}z(),ee();function z(){let ce=s.length/3;if(d){let L=0,Ee=U*L;for(let ye=0;ye<te;ye++){let ge=F[ye];Te(ge[2]+Ee,ge[1]+Ee,ge[0]+Ee)}L=h+p*2,Ee=U*L;for(let ye=0;ye<te;ye++){let ge=F[ye];Te(ge[0]+Ee,ge[1]+Ee,ge[2]+Ee)}}else{for(let L=0;L<te;L++){let Ee=F[L];Te(Ee[2],Ee[1],Ee[0])}for(let L=0;L<te;L++){let Ee=F[L];Te(Ee[0]+U*h,Ee[1]+U*h,Ee[2]+U*h)}}n.addGroup(ce,s.length/3-ce,0)}function ee(){let ce=s.length/3,L=0;K(D,L),L+=D.length;for(let Ee=0,ye=S.length;Ee<ye;Ee++){let ge=S[Ee];K(ge,L),L+=ge.length}n.addGroup(ce,s.length/3-ce,1)}function K(ce,L){let Ee=ce.length;for(;--Ee>=0;){let ye=Ee,ge=Ee-1;ge<0&&(ge=ce.length-1);for(let Me=0,Be=h+p*2;Me<Be;Me++){let Pe=U*Me,I=U*(Me+1),w=L+ye+Pe,W=L+ge+Pe,ae=L+ge+I,he=L+ye+I;we(w,W,ae,he)}}}function se(ce,L,Ee){l.push(ce),l.push(L),l.push(Ee)}function Te(ce,L,Ee){De(ce),De(L),De(Ee);let ye=s.length/3,ge=M.generateTopUV(n,s,ye-3,ye-2,ye-1);Je(ge[0]),Je(ge[1]),Je(ge[2])}function we(ce,L,Ee,ye){De(ce),De(L),De(ye),De(L),De(Ee),De(ye);let ge=s.length/3,Me=M.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);Je(Me[0]),Je(Me[1]),Je(Me[3]),Je(Me[1]),Je(Me[2]),Je(Me[3])}function De(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Je(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ox(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let c=t[e.shapes[r]];n.push(c)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new i(n,e.options)}},Hx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],c=e[n*3],l=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new xe(r,a),new xe(c,l),new xe(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],c=e[t*3+1],l=e[t*3+2],o=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(c-h)<Math.abs(a-o)?[new xe(a,1-l),new xe(o,1-u),new xe(d,1-m),new xe(x,1-g)]:[new xe(c,1-l),new xe(h,1-u),new xe(f,1-m),new xe(p,1-g)]}};function Ox(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var st=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+c,Math.PI),o=0,h=[],u=new R,d=new R,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let M=[],v=g/n,_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let b=A/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+v*c),u.y=e*Math.cos(a+v*c),u.z=e*Math.sin(s+b*r)*Math.sin(a+v*c),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(b+_,1-v),M.push(o++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let v=h[g][M+1],_=h[g][M],A=h[g+1][M],b=h[g+1][M+1];(g!==0||a>0)&&f.push(v,_,b),(g!==n-1||l<Math.PI)&&f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jt=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],l=[],o=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),o.push(m/s),o.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,p=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,M=(s+1)*f+m;a.push(x,p,M),a.push(p,g,M)}this.setIndex(a),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yt=class i extends Mt{constructor(e=new ca(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new R,l=new R,o=new xe,h=new R,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function x(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),M(),g()}function p(v){h=e.getPointAt(v/t,h);let _=a.normals[v],A=a.binormals[v];for(let b=0;b<=s;b++){let E=b/s*Math.PI*2,T=Math.sin(E),P=-Math.cos(E);l.x=P*_.x+T*A.x,l.y=P*_.y+T*A.y,l.z=P*_.z+T*A.z,l.normalize(),d.push(l.x,l.y,l.z),c.x=h.x+n*l.x,c.y=h.y+n*l.y,c.z=h.z+n*l.z,u.push(c.x,c.y,c.z)}}function g(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let A=(s+1)*(v-1)+(_-1),b=(s+1)*v+(_-1),E=(s+1)*v+_,T=(s+1)*(v-1)+_;m.push(A,b,T),m.push(b,E,T)}}function M(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)o.x=v/t,o.y=_/s,f.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dt=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vd,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zt=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Io(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[c+l]}return s}function nf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case _u:r=e,c=2*t-n;break;case xu:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:a=e,l=2*n-t;break;case xu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-c),this._weightNext=o/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*p+(1.5+f)*x+.5*m,_=f*p-f*x;for(let A=0;A!==c;++A)r[A]=g*a[h+A]+M*a[o+A]+v*a[l+A]+_*a[u+A];return r}},Gl=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,o=l-c,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==c;++d)r[d]=a[o+d]*u+a[l+d]*h;return r}},Wl=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,a),e=!1;break}a=l}if(s!==void 0&&Bx(s))for(let c=0,l=s.length;c!==l;++c){let o=s[c];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,a=1;for(let c=1;c<r;++c){let l=!1,o=e[c],h=e[c+1];if(o!==h&&(c!==1||o!==e[0]))if(s)l=!0;else{let u=c*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(c!==a){e[a]=e[c];let u=c*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,l=a*n,o=0;o!==n;++o)t[l+o]=t[c+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Fs;var Ai=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Us;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Pn{};fa.prototype.ValueTypeName="color";var ri=class extends Pn{};ri.prototype.ValueTypeName="number";var Xl=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(n-t)/(s-t),o=e*c;for(let h=o+c;o!==h;o+=4)tn.slerpFlat(r,0,a,o-c,a,o,l);return r}},oi=class extends Pn{InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};oi.prototype.ValueTypeName="quaternion";oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Us;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends Pn{};ai.prototype.ValueTypeName="vector";var pa=class{constructor(e="",t=-1,n=[],s=Fp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(Vx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let c=0;c<r;c++){let l=[],o=[];l.push((c+r-1)%r,c,(c+1)%r),o.push(0,1,0);let h=kx(l);l=wd(l,1,h),o=wd(o,1,h),!s&&l[0]===0&&(l.push(r),o.push(o[0])),a.push(new ri(".morphTargetInfluences["+t[c].name+"]",l,o).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,l=e.length;c<l;c++){let o=e[c],h=o.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(o)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let p=[],g=[];nf(f,p,g,m),p.length!==0&&x.push(new u(d,p,g))}},s=[],r=e.name||"default",a=e.fps||30,c=e.blendMode,l=e.length||-1,o=e.hierarchy||[];for(let u=0;u<o.length;u++){let d=o[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let p=[],g=[];for(let M=0;M!==d[m].morphTargets.length;++M){let v=d[m];p.push(v.time),g.push(v.morphTarget===x?1:0)}s.push(new ri(".morphTargetInfluence["+x+"]",p,g))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(ai,f+".position",d,"pos",s),n(oi,f+".quaternion",d,"rot",s),n(ai,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,c)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return fa;case"quaternion":return oi;case"bool":case"boolean":return Ai;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zx(i.type);if(i.times===void 0){let t=[],n=[];nf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ql=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=o.length;u<d;u+=2){let f=o[u],m=o[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Gx=new ql,Xn=class{constructor(e){this.manager=e!==void 0?e:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},Yl=class extends Error{constructor(e,t){super(e),this.response=t}},Gs=class extends Xn{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:s});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,l=this.responseType;fetch(a).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let h=jn[e],u=o.body.getReader(),d=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){M();function M(){u.read().then(({done:v,value:_})=>{if(v)g.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,E=h.length;b<E;b++){let T=h[b];T.onProgress&&T.onProgress(A)}g.enqueue(_),M()}},v=>{g.error(v)})}}});return new Response(p)}else throw new Yl(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(l){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(h=>new DOMParser().parseFromString(h,c));case"json":return o.json();default:if(c===void 0)return o.text();{let u=/charset="?([^;"\s]*)"?/i.exec(c),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return o.arrayBuffer().then(m=>f.decode(m))}}}).then(o=>{Mi.add(e,o);let h=jn[e];delete jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(o)}}).catch(o=>{let h=jn[e];if(h===void 0)throw this.manager.itemError(e),o;delete jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(o)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Zl=class extends Xn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let c=xr("img");function l(){h(),Mi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function o(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",l,!1),c.removeEventListener("error",o,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),r.manager.itemStart(e),c.src=e,c}};var ma=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new br,c=new Gs(this.manager);return c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setPath(this.path),c.setWithCredentials(r.withCredentials),c.load(e,function(l){let o;try{o=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}o.image!==void 0?a.image=o.image:o.data!==void 0&&(a.image.width=o.width,a.image.height=o.height,a.image.data=o.data),a.wrapS=o.wrapS!==void 0?o.wrapS:Bn,a.wrapT=o.wrapT!==void 0?o.wrapT:Bn,a.magFilter=o.magFilter!==void 0?o.magFilter:Ft,a.minFilter=o.minFilter!==void 0?o.minFilter:Ft,a.anisotropy=o.anisotropy!==void 0?o.anisotropy:1,o.colorSpace!==void 0&&(a.colorSpace=o.colorSpace),o.flipY!==void 0&&(a.flipY=o.flipY),o.format!==void 0&&(a.format=o.format),o.type!==void 0&&(a.type=o.type),o.mipmaps!==void 0&&(a.mipmaps=o.mipmaps,a.minFilter=fn),o.mipmapCount===1&&(a.minFilter=Ft),o.generateMipmaps!==void 0&&(a.generateMipmaps=o.generateMipmaps),a.needsUpdate=!0,t&&t(a,o)},n,s),a}},Ws=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,a=new Zl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xs=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ga=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dc=new $e,Ad=new R,Rd=new R,Nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ad),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$l=class extends Nr{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_a=class extends Xs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $l}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cd=new $e,or=new R,Nc=new R,Kl=class extends Nr{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),Nc.copy(n.position),Nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nc),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd)}},xa=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jl=class extends Nr{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ci=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ya=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(o=>{t&&t(o),r.manager.itemEnd(e)}).catch(o=>{s&&s(o)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let l=fetch(e,c).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(o){return Mi.add(e,o),t&&t(o),r.manager.itemEnd(e),o}).catch(function(o){s&&s(o),Mi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(e,l),r.manager.itemStart(e)}};var dh="\\[\\]\\.:\\/",Wx=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",Xx="[^"+dh.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",fh),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Kx=new RegExp("^"+qx+Yx+Zx+$x+"$"),Jx=["material","materials","bones","map"],jl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(e){let t=Kx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=jl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function ph(i,e){if(e===zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ur||e===Ma){let t=i.getIndex();if(t===null){let a=[],c=i.getAttribute("position");if(c!==void 0){for(let l=0;l<c.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ur)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Or=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Eh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let o=Ci.extractUrlBase(e);a=Ci.resolveURL(o,this.path)}else a=Ci.extractUrlBase(e);this.manager.itemStart(e);let c=function(o){s?s(o):console.error(o),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Gs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(o){try{r.parse(o,a,function(h){t(h),r.manager.itemEnd(e)},c)}catch(h){c(h)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},c={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cf){try{a[it.KHR_BINARY_GLTF]=new Fh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new Gh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](o);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:a[u]=new yh;break;case it.KHR_DRACO_MESH_COMPRESSION:a[u]=new Hh(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[u]=new Oh;break;case it.KHR_MESH_QUANTIZATION:a[u]=new Bh;break;default:d.indexOf(u)>=0&&c[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}o.setExtensions(a),o.setPlugins(c),o.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xh=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],o,h=new qe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ht);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":o=new es(h),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new xa(h),o.distance=u;break;case"spot":o=new _a(h),o.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,o.angle=l.spot.outerConeAngle,o.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return o.position.set(0,0,0),o.decay=2,ci(o,l),l.intensity!==void 0&&(o.intensity=l.intensity),o.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(o),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(l){return n._getNodeRef(t.cache,c,l)})}},yh=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ht),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let c=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(c,c)}return Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let c=a.sheenColorFactor;t.sheenColor.setRGB(c[0],c[1],c[2],Ht)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let c=a.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(c[0],c[1],c[2],Ht),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Rh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let c=a.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(c[0],c[1],c[2],Ht),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Lh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],l=n.textureLoader;if(c.uri){let o=n.options.manager.getHandler(c.uri);o!==null&&(l=o)}return this.detectSupport().then(function(o){if(o)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Dh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],l=n.textureLoader;if(c.uri){let o=n.options.manager.getHandler(c.uri);o!==null&&(l=o)}return this.detectSupport().then(function(o){if(o)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nh=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let l=s.byteOffset||0,o=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(c,l,o);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Uh=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let o of s.primitives)if(o.mode!==In.TRIANGLES&&o.mode!==In.TRIANGLE_STRIP&&o.mode!==In.TRIANGLE_FAN&&o.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],l={};for(let o in a)c.push(this.parser.getDependency("accessor",a[o]).then(h=>(l[o]=h,l[o])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(o=>{let h=o.pop(),u=h.isGroup?h.children:[h],d=o[0].count,f=[];for(let m of u){let x=new $e,p=new R,g=new tn,M=new R(1,1,1),v=new ji(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(p,g,M));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];v.instanceColor=new Ji(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);Et.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},cf="glTF",Hr=12,sf={JSON:1313821514,BIN:5130562},Fh=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Hr,r=new DataView(e,Hr),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===sf.JSON){let o=new Uint8Array(e,Hr+a,c);this.content=n.decode(o)}else if(l===sf.BIN){let o=Hr+a;this.body=e.slice(o,o+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},l={},o={};for(let h in a){let u=zh[h]||h.toLowerCase();c[u]=a[h]}for(let h in e.attributes){let u=zh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ys[d.componentType];o[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}u(f)},c,o,Ht,d)})})}},Oh=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bh=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},wa=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=c*2,o=c*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*o,x=m-o,p=-2*f+3*d,g=f-d,M=1-p,v=g-d+u;for(let _=0;_!==c;_++){let A=a[x+_+c],b=a[x+_+l]*h,E=a[m+_+c],T=a[m+_]*h;r[_]=M*A+v*b+p*E+g*T}return r}},Qx=new tn,kh=class extends wa{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Qx.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rf={9728:en,9729:Ft,9984:eh,9985:cr,9986:bs,9987:fn},of={33071:Bn,33648:gr,10497:mn},mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Us},gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pn})),i.DefaultMaterial}function ts(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(i,e,t){let n=!1,s=!1,r=!1;for(let o=0,h=e.length;o<h;o++){let u=e[o];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],c=[],l=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;c.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(l)]).then(function(o){let h=o[0],u=o[1],d=o[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function iy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_h(t.attributes):e=i.indices+":"+_h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_h(i.targets[n]);return e}function _h(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var oy=new $e,Gh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let l=c.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ws(this.options.manager):this.textureLoader=new ya(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ts(r,c,s),ci(c,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(c)})).then(function(){for(let l of c.scenes)l.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,l=a.length;c<l;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,c)=>{let l=this.associations.get(a);l!=null&&this.associations.set(c,l);for(let[o,h]of a.children.entries())r(h,c.children[o])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ci.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=mh[s.type],c=Ys[s.componentType],l=s.normalized===!0,o=new c(s.count*a);return Promise.resolve(new Bt(o,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],l=mh[s.type],o=Ys[s.componentType],h=o.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(f&&f!==u){let g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(M);v||(x=new o(c,g*f,s.count*f/h),v=new vr(x,f/h),t.cache.add(M,v)),p=new Er(v,l,d%f/h,m)}else c===null?x=new o(s.count*l):x=new o(c,d,s.count*l),p=new Bt(x,l,m);if(s.sparse!==void 0){let g=mh.SCALAR,M=Ys[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new M(a[1],v,s.sparse.count*g),b=new o(a[2],_,s.sparse.count*l);c!==null&&(p=new Bt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,T=A.length;E<T;E++){let P=A[E];if(p.setX(P,b[E*l]),l>=2&&p.setY(P,b[E*l+1]),l>=3&&p.setZ(P,b[E*l+2]),l>=4&&p.setW(P,b[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(c=l)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],c=r.images[t],l=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let o=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||c.name||"",h.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(h.name=c.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=rf[d.magFilter]||Ft,h.minFilter=rf[d.minFilter]||fn,h.wrapS=of[d.wrapS]||mn,h.wrapT=of[d.wrapT]||mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=o,o}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],c=self.URL||self.webkitURL,l=a.uri||"",o=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){o=!0;let d=new Blob([u],{type:a.mimeType});return l=c.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let p=new Xt(x);p.needsUpdate=!0,d(p)}),t.load(Ci.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return o===!0&&c.revokeObjectURL(l),ci(u,a),u.userData.mimeType=a.mimeType||ry(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let l=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,l=this.cache.get(c);l||(l=new Tr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(c,l)),n=l}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,l=this.cache.get(c);l||(l=new Sr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(c,l)),n=l}if(s||r||a){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let l=this.cache.get(c);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(c,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return dt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,c={},l=r.extensions||{},o=[];if(l[it.KHR_MATERIALS_UNLIT]){let u=s[it.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),o.push(u.extendParams(c,r,t))}else{let u=r.pbrMetallicRoughness||{};if(c.color=new qe(1,1,1),c.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],Ht),c.opacity=d[3]}u.baseColorTexture!==void 0&&o.push(t.assignTexture(c,"map",u.baseColorTexture,wt)),c.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,c.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(o.push(t.assignTexture(c,"metalnessMap",u.metallicRoughnessTexture)),o.push(t.assignTexture(c,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),o.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=Ut);let h=r.alphaMode||gh.OPAQUE;if(h===gh.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,h===gh.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xt&&(o.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;c.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==xt&&(o.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xt){let u=r.emissiveFactor;c.emissive=new qe().setRGB(u[0],u[1],u[2],Ht)}return r.emissiveTexture!==void 0&&a!==xt&&o.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,wt)),Promise.all(o).then(function(){let u=new a(c);return r.name&&(u.name=r.name),ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&ts(s,u,r),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(l){return af(l,c,t)})}let a=[];for(let c=0,l=e.length;c<l;c++){let o=e[c],h=sy(o),u=s[h];if(u)a.push(u.promise);else{let d;o.extensions&&o.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(o):d=af(new Mt,o,t),s[h]={primitive:o,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let l=0,o=a.length;l<o;l++){let h=a[l].material===void 0?ty(this.cache):this.getDependency("material",a[l].material);c.push(h)}return c.push(t.loadGeometries(a)),Promise.all(c).then(function(l){let o=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],p=a[f],g,M=o[f];if(p.mode===In.TRIANGLES||p.mode===In.TRIANGLE_STRIP||p.mode===In.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new jo(x,M):new de(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===In.TRIANGLE_STRIP?g.geometry=ph(g.geometry,Ma):p.mode===In.TRIANGLE_FAN&&(g.geometry=ph(g.geometry,Ur));else if(p.mode===In.LINES)g=new na(x,M);else if(p.mode===In.LINE_STRIP)g=new Vs(x,M);else if(p.mode===In.LINE_LOOP)g=new ia(x,M);else if(p.mode===In.POINTS)g=new sa(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&iy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ci(g,r),p.extensions&&ts(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ts(s,u[0],r),u[0];let d=new Xe;r.extensions&&ts(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Wd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,c=[],l=[];for(let o=0,h=a.length;o<h;o++){let u=a[o];if(u){c.push(u);let d=new $e;r!==null&&d.fromArray(r.array,o*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[o])}return new Qo(c,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],l=[],o=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],x=f.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),c.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),o.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(o),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let M=0,v=d.length;M<v;M++){let _=d[M],A=f[M],b=m[M],E=x[M],T=p[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let P=n._createAnimationTracks(_,A,b,E,T);if(P)for(let y=0;y<P.length;y++)g.push(P[y])}return new pa(r,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let l=0,o=s.weights.length;l<o;l++)c.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=s.children||[];for(let o=0,h=c.length;o<h;o++)a.push(n.getDependency("node",c[o]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(o){let h=o[0],u=o[1],d=o[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,oy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],l=s._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(e)});return l&&c.push(l),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(o){return s._getNodeRef(s.cameraCache,r.camera,o)})),s._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(e)}).forEach(function(o){c.push(o)}),this.nodeCache[e]=Promise.all(c).then(function(o){let h;if(r.isBone===!0?h=new Mr:o.length>1?h=new Xe:o.length===1?h=o[0]:h=new Et,h!==o[0])for(let u=0,d=o.length;u<d;u++)h.add(o[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ci(h,r),r.extensions&&ts(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Xe;n.name&&(r.name=s.createUniqueName(n.name)),ci(r,n),n.extensions&&ts(t,r,n);let a=n.nodes||[],c=[];for(let l=0,o=a.length;l<o;l++)c.push(s.getDependency("node",a[l]));return Promise.all(c).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let o=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=o(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],c=e.name?e.name:e.uuid,l=[];Ii[r.path]===Ii.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(c);let o;switch(Ii[r.path]){case Ii.weights:o=ri;break;case Ii.rotation:o=oi;break;case Ii.position:case Ii.scale:o=ai;break;default:n.itemSize===1?o=ri:o=ai;break}let h=s.interpolation!==void 0?ey[s.interpolation]:Fs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new o(l[d]+"."+Ii[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof oi?kh:wa;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ay(i,e,t){let n=e.attributes,s=new gn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],l=c.min,o=c.max;if(l!==void 0&&o!==void 0){if(s.set(new R(l[0],l[1],l[2]),new R(o[0],o[1],o[2])),c.normalized){let h=Vh(Ys[c.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new R,l=new R;for(let o=0,h=r.length;o<h;o++){let u=r[o];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Vh(Ys[d.componentType]);l.multiplyScalar(x)}c.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let a=new _n;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function af(i,e,t){let n=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(l){i.setAttribute(c,l)})}for(let a in n){let c=zh[a]||a.toLowerCase();c in i.attributes||s.push(r(n[a],c))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(a)}return lt.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),ci(i,e),ay(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ny(i,e.targets,t):i})}var Aa=class extends ma{constructor(e){super(e),this.type=qn}parse(e){let a=function(T,P){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(P||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(P||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(P||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(P||""))}},u=function(T,P,y){P=P||1024;let N=T.pos,F=-1,D=0,O="",U=String.fromCharCode.apply(null,new Uint16Array(T.subarray(N,N+128)));for(;0>(F=U.indexOf(`
`))&&D<P&&N<T.byteLength;)O+=U,D+=U.length,N+=128,U+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(N,N+128)));return-1<F?(y!==!1&&(T.pos+=D+F+1),O+U.slice(0,F)):!1},d=function(T){let P=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,U;for((T.pos>=T.byteLength||!(O=u(T)))&&a(1,"no header found"),(U=O.match(P))||a(3,"bad initial token"),D.valid|=1,D.programtype=U[1],D.string+=O+`
`;O=u(T),O!==!1;){if(D.string+=O+`
`,O.charAt(0)==="#"){D.comments+=O+`
`;continue}if((U=O.match(y))&&(D.gamma=parseFloat(U[1])),(U=O.match(S))&&(D.exposure=parseFloat(U[1])),(U=O.match(N))&&(D.valid|=2,D.format=U[1]),(U=O.match(F))&&(D.valid|=4,D.height=parseInt(U[1],10),D.width=parseInt(U[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},f=function(T,P,y){let S=P;if(S<8||S>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);S!==(T[2]<<8|T[3])&&a(3,"wrong scanline width");let N=new Uint8Array(4*P*y);N.length||a(4,"unable to allocate buffer space");let F=0,D=0,O=4*S,U=new Uint8Array(4),te=new Uint8Array(O),V=y;for(;V>0&&D<T.byteLength;){D+4>T.byteLength&&a(1),U[0]=T[D++],U[1]=T[D++],U[2]=T[D++],U[3]=T[D++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=S)&&a(3,"bad rgbe scanline format");let ie=0,re;for(;ie<O&&D<T.byteLength;){re=T[D++];let G=re>128;if(G&&(re-=128),(re===0||ie+re>O)&&a(3,"bad scanline data"),G){let q=T[D++];for(let z=0;z<re;z++)te[ie++]=q}else te.set(T.subarray(D,D+re),ie),ie+=re,D+=re}let le=S;for(let G=0;G<le;G++){let q=0;N[F]=te[G+q],q+=S,N[F+1]=te[G+q],q+=S,N[F+2]=te[G+q],q+=S,N[F+3]=te[G+q],F+=4}V--}return N},m=function(T,P,y,S){let N=T[P+3],F=Math.pow(2,N-128)/255;y[S+0]=T[P+0]*F,y[S+1]=T[P+1]*F,y[S+2]=T[P+2]*F,y[S+3]=1},x=function(T,P,y,S){let N=T[P+3],F=Math.pow(2,N-128)/255;y[S+0]=Fr.toHalfFloat(Math.min(T[P+0]*F,65504)),y[S+1]=Fr.toHalfFloat(Math.min(T[P+1]*F,65504)),y[S+2]=Fr.toHalfFloat(Math.min(T[P+2]*F,65504)),y[S+3]=Fr.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let g=d(p),M=g.width,v=g.height,_=f(p.subarray(p.pos),M,v),A,b,E;switch(this.type){case on:E=_.length/4;let T=new Float32Array(E*4);for(let y=0;y<E;y++)m(_,y*4,T,y*4);A=T,b=on;break;case qn:E=_.length/4;let P=new Uint16Array(E*4);for(let y=0;y<E;y++)x(_,y*4,P,y*4);A=P,b=qn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:v,data:A,header:g.string,gamma:g.gamma,exposure:g.exposure,type:b}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,c){switch(a.type){case on:case qn:a.colorSpace=Ht,a.minFilter=Ft,a.magFilter=Ft,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,c)}return super.load(e,r,n,s)}};var Li={headW:1,headH:.93,jaw:.82,cheek:0,square:0,eyeSize:1,eyeSep:.285,eyeY:0,browW:1,mouthW:1,mouthY:0,nose:0,ears:0,torso:1.08,chestR:.31,waistR:.335,bellyR:.365,bellyY:.28,hipR:.365,shoulderX:.235,hipX:.13,legLen:1.3,armLen:1.12,stroke:.031,hand:.08},Ra=i=>({spineLen:i.torso+.2,chin:i.torso,headR:i.headW/2,headH:i.headH,thigh:i.legLen*.52,shin:i.legLen*.48,upperArm:i.armLen*.59,forearm:i.armLen*.41,stroke:i.stroke,hand:i.hand,foot:.22,inkHead:.055,inkTorso:.045,shoulderS:i.torso*.9,shoulderX:i.shoulderX,hipS:.07,hipX:i.hipX});function Br(i,e,t){let n=e*(i.headW/2),s=t*(i.headH/2);if(t<0){let r=Math.min(1,-t),a=1-(1-i.jaw)*Math.pow(r,1.6);if(n*=a,n*=1+i.cheek*Math.exp(-Math.pow((t+.28)/.34,2))*Math.abs(e),i.square>0&&t<-.55){let c=(-t-.55)/.45;s=i.headH/2*(-.55-.45*c*(1-.55*i.square)),n*=1+.22*i.square*c*Math.abs(e)}}else n*=1+i.cheek*.35*Math.exp(-Math.pow((t-.1)/.4,2))*Math.abs(e);return[n,s]}var Ca=i=>Math.max(1.08*i.headW,1.16*i.headH,2*(i.headH/2+(i.beard?.length??0)+.06));var li=i=>new R(i[0],i[1],i[2]);function Pa(i,e,t,n,s){let r=e.clone().sub(i),a=r.length(),c=a>1e-5?r.clone().divideScalar(a):new R(0,-1,0);a=Math.min(Math.max(a,Math.abs(t-n)+.02),(t+n)*.985);let l=i.clone().addScaledVector(c,a),o=(t*t+a*a-n*n)/(2*t*a),h=t*o,u=t*Math.sqrt(Math.max(0,1-o*o)),d=s.clone().addScaledVector(c,-s.dot(c));return d.lengthSq()<1e-8&&d.set(c.y,-c.x,.3),d.normalize(),{joint:i.clone().addScaledVector(c,h).addScaledVector(d,u),tip:l}}function yn(i,e,t=Li){let n=Ra(t),s=li(i.hips),[r,a]=i.lean??[0,0],c=new R(Math.sin(r),Math.cos(r)*Math.cos(a),Math.sin(a)*Math.cos(r)).normalize(),[l,o]=i.bend??[0,0],h=s.clone().addScaledVector(c,n.spineLen),u=s.clone().addScaledVector(c,n.spineLen/2).add(new R(l,0,o)),d=re=>{let le=1-re,G=s.clone().multiplyScalar(le*le).addScaledVector(u,2*le*re).addScaledVector(h,re*re),q=u.clone().sub(s).multiplyScalar(2*le).addScaledVector(h.clone().sub(u),2*re).normalize();return{p:G,tan:q}},f=i.turn,m=new R(Math.sin(f),0,Math.cos(f)),x=new R(-Math.cos(f),0,Math.sin(f)),p=d(n.chin/n.spineLen).p,g=i.head??{},M=d(1).tan.clone().multiplyScalar(.8).add(new R(0,.2,0)).normalize().applyAxisAngle(e,g.tilt??0),v=p.clone().addScaledVector(M,t.headH*.49).add(new R(g.dx??0,g.dy??0,0)),_=d(n.shoulderS/n.spineLen),A=d(n.hipS/n.spineLen),b=_.p.clone().addScaledVector(x,n.shoulderX),E=_.p.clone().addScaledVector(x,-n.shoulderX),T=A.p.clone().addScaledVector(x,n.hipX),P=A.p.clone().addScaledVector(x,-n.hipX),y=new R(0,-.4,0),S=i.elbowPoleR?li(i.elbowPoleR):m.clone().multiplyScalar(-.7).addScaledVector(x,.6).add(y),N=i.elbowPoleL?li(i.elbowPoleL):m.clone().multiplyScalar(-.7).addScaledVector(x,-.6).add(y),F=i.kneePoleR?li(i.kneePoleR):m.clone().addScaledVector(x,.3),D=i.kneePoleL?li(i.kneePoleL):m.clone().addScaledVector(x,-.3),O=Pa(b,li(i.handR),n.upperArm,n.forearm,S),U=Pa(E,li(i.handL),n.upperArm,n.forearm,N),te=Pa(T,li(i.footR.p),n.thigh,n.shin,F),V=Pa(P,li(i.footL.p),n.thigh,n.shin,D),ie=(re,le)=>{let G=le.toe??0;return re.clone().add(new R(Math.sin(le.heading)*Math.cos(G),-Math.sin(G),Math.cos(le.heading)*Math.cos(G)).multiplyScalar(n.foot))};return{spine:d,front:m,right:x,chin:p,head:v,headAxis:M,shoulderR:b,shoulderL:E,elbowR:O.joint,elbowL:U.joint,handR:O.tip,handL:U.tip,hipR:T,hipL:P,kneeR:te.joint,kneeL:V.joint,ankleR:te.tip,ankleL:V.tip,toeR:ie(te.tip,i.footR),toeL:ie(V.tip,i.footL)}}function hi(i,e,t,n,s){return[i[0]-Math.cos(e)*t+Math.sin(e)*s,i[1]+n,i[2]+Math.sin(e)*t+Math.cos(e)*s]}var vn="#321D26",hf="#2E1415",Pt="#2B1820",uf=i=>{let e=parseInt(i.slice(1),16);return new R((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)},cy=`
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW;
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,ly=`
uniform vec3 uColor; uniform sampler2D uMap; uniform float uUseMap;
uniform vec3 uShade; uniform float uBright; uniform float uRim; uniform float uSheen; uniform float uPaint; uniform vec3 uLight; uniform float uSheenBack;
// site light (neutral by default: 1,1,1 and no lamps = the approved look as it is): colour of the key light on the lit side,
// tint of the shaded side and up to 2 point lamps (lantern, match) that warm the side facing them
uniform vec3 uLightColor; uniform vec3 uAmbient; uniform vec3 uPLP[2]; uniform vec3 uPLC[2]; uniform float uPLF[2]; uniform float uPLR[2];
// in world METRES (vW): grate = sun coming through a barred hatch (stripes on the character); spot = point light with a strong falloff (match)
uniform vec4 uGrA; uniform vec4 uGrB; uniform vec3 uGrDir; uniform vec3 uGrC; uniform vec3 uSpotP; uniform vec3 uSpotC; uniform float uSpotF; uniform float uSpotR;
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW;
void main(){
  vec3 base = uUseMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(uLight); vec3 V = normalize(vV);
  // painted (uPaint): the shadow edge wobbles like a brush stroke and there is a second shadow patch with an edge; the sheen is a light patch of tone, not a plastic highlight
  float pulse = uPaint * (0.20 * sin(vUv.x * 18.85 + vUv.y * 7.0) * sin(vUv.y * 11.0 + 1.3) + 0.09 * sin(vUv.x * 31.42 + 2.0 + vUv.y * 4.0));
  float nl = dot(N, L) + pulse;
  float s = smoothstep(0.35, -0.7, nl);            // continuous gradient towards the side away from the light
  s = max(s, uPaint * 0.8 * smoothstep(-0.02, -0.22, nl));
  vec3 c = base * mix(vec3(1.0), uShade, s);
  c += uBright * smoothstep(0.15, 1.0, nl);          // lit side
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  c += uRim * fres * max(nl, 0.0);                  // rim of light on the edge that faces the light
  float h = dot(N, normalize(L + V));
  // uSheenBack (hair): at the back (u far from 0.5, same maths as backness() in hats.ts) the sheen narrows and drops, like the soft highlight seen from the front
  float phiU = (vUv.x - 0.5) * 6.2832, dBk = abs(atan(sin(phiU), cos(phiU))), xBk = clamp((dBk - 1.51) / 0.45, 0.0, 1.0);
  float kBk = uSheenBack * (1.0 - (1.0 - xBk) * (1.0 - xBk));
  if (uPaint > 0.0) c += uSheen * (1.0 - 0.8 * kBk) * smoothstep(mix(0.84, 0.9, kBk), mix(0.92, 0.99, kBk), h + pulse * 0.3) * (base * 0.55 + 0.2);
  else c += uSheen * pow(max(h, 0.0), 26.0);          // highlight streak (mug)
  c *= mix(uAmbient, uLightColor, smoothstep(-0.15, 0.55, nl));
  for (int i = 0; i < 2; i++) {
    if (uPLF[i] > 0.0) {
      vec3 d = uPLP[i] - vW; float r = length(d), at = 1.0 - smoothstep(0.0, uPLR[i], r);
      c += base * uPLC[i] * (uPLF[i] * at * at * smoothstep(-0.25, 0.7, dot(N, d / max(r, 1e-4))));
    }
  }
  if (uGrB.z > 0.0) {   // grate: walk from the point towards the sun up to the hatch plane and test whether it falls in a gap between bars and slats
    float t = (uGrA.w - vW.y) / max(-uGrDir.y, 1e-3); vec3 Q = vW - uGrDir * t; float lx = uGrA.y - uGrA.x, u = (Q.x - uGrA.x) / lx;
    float inside = step(0.0, t) * step(0.0, u) * step(u, 1.0) * (1.0 - smoothstep(uGrA.z - 0.03, uGrA.z, abs(Q.z)));
    float cell = fract(u * uGrB.x), dB = min(cell, 1.0 - cell) * lx / uGrB.x, gap = smoothstep(uGrB.y * 0.5, uGrB.y * 0.5 + 0.02, dB);
    if (uGrB.w > 0.0) { float dz = min(min(abs(Q.z + 0.3), abs(Q.z)), abs(Q.z - 0.3)); gap *= smoothstep(0.018, 0.034, dz); }
    c += base * uGrC * (uGrB.z * inside * gap * (0.3 + 0.7 * max(dot(N, -uGrDir), 0.0)));
  }
  if (uSpotF > 0.0) { vec3 d = uSpotP - vW; float r = length(d); c += base * uSpotC * (uSpotF / (1.0 + r * r / (uSpotR * uSpotR))) * smoothstep(-0.25, 0.8, dot(N, d / max(r, 1e-4))); }
  gl_FragColor = vec4(c, 1.0);
}`;function Gt(i){return new Rn({vertexShader:cy,fragmentShader:ly,side:i.side??pn,uniforms:{uColor:{value:uf(i.color??"#ffffff")},uMap:{value:i.map??null},uUseMap:{value:i.map?1:0},uShade:{value:new R(...i.shade??[.92,.89,.95])},uBright:{value:i.bright??.02},uRim:{value:i.rim??.06},uSheen:{value:i.sheen??0},uSheenBack:{value:i.sheenBack??0},uPaint:{value:i.paint??0},uLight:{value:new R(...i.light)},uLightColor:{value:new R(1,1,1)},uAmbient:{value:new R(1,1,1)},uPLP:{value:[new R,new R]},uPLC:{value:[new R,new R]},uPLF:{value:[0,0]},uPLR:{value:[1,1]},uGrA:{value:new ot},uGrB:{value:new ot},uGrDir:{value:new R(0,-1,0)},uGrC:{value:new R},uSpotP:{value:new R},uSpotC:{value:new R},uSpotF:{value:0},uSpotR:{value:1}}})}var cn=(i=vn,e=pn)=>new xt({color:i,side:e,toneMapped:!1}),zr=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Wh=(i,e=!1)=>{let t=new Wn(i);return t.wrapS=mn,t.anisotropy=8,t.generateMipmaps=!0,t.minFilter=fn,e&&(t.colorSpace=wt),t};function df(i,e,t,n){let a=zr(512,1024),c=a.getContext("2d");c.fillStyle=e,c.fillRect(0,0,512,1024);let l=.215,o=.116;c.fillStyle=i;for(let h=-.045;h<t;h+=l){let u=1024*(1-h/t),d=1024*(1-(h+o)/t);c.fillRect(0,d,512,u-d)}return n&&(c.fillStyle=n,c.beginPath(),c.ellipse(512*.5,1024*(1-.5/t),512*.05/(2*Math.PI*.33),1024*.05/t,0,0,Math.PI*2),c.fill()),Wh(a)}var Zs=i=>{let e=Math.sin(i*12.9898+4.1)*43758.5453;return e-Math.floor(e)};function ff(i,e,t,n,s){let c=s?1024:512,l=zr(1024,c),o=l.getContext("2d");o.fillStyle=i,o.fillRect(0,0,1024,c);for(let d=0;d<128;d++){let f=512*((s?s((d+.5)/128):n)/n),m=o.createLinearGradient(0,0,0,f);m.addColorStop(0,"rgba(255,225,190,0.16)"),m.addColorStop(.45,"rgba(0,0,0,0)"),m.addColorStop(1,"rgba(70,0,40,0.26)"),o.fillStyle=m,o.fillRect(d*8,0,8,c)}for(let d=0;d<5;d++){let f=Zs(d)*1024,m=(.45+.5*Zs(d+9))*512,x=90+80*Zs(d+20);for(let p of[-1,0,1]){let g=o.createRadialGradient(f+p*1024,m,4,f+p*1024,m,x);g.addColorStop(0,d%2?"rgba(70,0,40,0.16)":"rgba(255,220,180,0.13)"),g.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=g,o.fillRect(0,0,1024,512)}}o.fillStyle=e;let h=[[.22,3,.1],[.6,5,0],[.98,7,.45],[1.3,8,.1]];s&&h.push([1.64,8,.55],[1.98,7,.2],[2.3,5,.6]);let u=0;for(let[d,f,m]of h)for(let x=0;x<f;x++){u++;let p=d+.07*(Zs(u)-.5),g=.029*(.75+.55*Zs(u+50)),M=(x+m+.37+.25*(Zs(u+80)-.5))/f%1;if(p>(s?s(M):n)-.08)continue;let v=512*(p/n),_=g/(t*n)*512,A=g/(2*Math.PI*t*Math.sin(p))*1024;for(let b of[-1,0,1])o.beginPath(),o.ellipse((M+b)*1024,v,A,_,0,0,Math.PI*2),o.fill()}return Wh(l)}function pf(i,e){let s=zr(1024,640),r=s.getContext("2d"),a=h=>1024*(h/(2*Math.PI)+.5),c=h=>640*(1-h/e),l=.027*640/e,o=1024/(2*Math.PI*.35);r.lineJoin="round",r.lineCap="round",r.strokeStyle=vn,r.lineWidth=l;for(let h of i)if(h.t==="plain")r.fillStyle=h.color,r.fillRect(0,0,1024,640);else if(h.t==="stripes"){r.fillStyle=h.b,r.fillRect(0,0,1024,640),r.fillStyle=h.a;for(let u=-.045;u<e;u+=.215)r.fillRect(0,c(u+.116),1024,c(u)-c(u+.116))}else if(h.t==="band"){r.fillStyle=h.color,r.fillRect(0,c(h.s1),1024,c(h.s0)-c(h.s1));for(let u of[h.s0,h.s1])u>.02&&u<e-.02&&(r.beginPath(),r.moveTo(-9,c(u)),r.lineTo(1033,c(u)),r.stroke())}else if(h.t==="open"){let u=(h.a0+h.a1)/2+.05,d=(h.s0+h.s1)/2;r.fillStyle=h.inner,r.beginPath(),r.moveTo(a(-h.a0),c(h.s0)),r.quadraticCurveTo(a(-u),c(d),a(-h.a1),c(h.s1)),r.lineTo(a(h.a1),c(h.s1)),r.quadraticCurveTo(a(u),c(d),a(h.a0),c(h.s0)),r.closePath(),r.fill(),r.stroke()}else if(h.t==="panel")r.fillStyle=h.color,r.beginPath(),r.moveTo(a(-h.a),c(h.s1)),r.lineTo(a(h.a),c(h.s1)),r.quadraticCurveTo(a(h.a*1.08),c((h.s0+h.s1)/2),a(h.a*.9),c(h.s0)+20),r.lineTo(a(-h.a*.9),c(h.s0)+20),r.quadraticCurveTo(a(-h.a*1.08),c((h.s0+h.s1)/2),a(-h.a),c(h.s1)),r.closePath(),r.fill(),r.stroke();else if(h.t==="tail"){let u=a(h.ang),d=h.width*o,f=c(h.s1),m=c(h.s0);r.fillStyle=h.color,r.beginPath(),r.moveTo(u-d*.5,f-4),r.lineTo(u+d*.5,f-4),r.quadraticCurveTo(u+d*.95,(m+f)/2,u+d*.7,m),r.quadraticCurveTo(u+d*.1,m-d*.35,u-d*.45,m-d*.1),r.quadraticCurveTo(u-d*.75,(m+f)/2,u-d*.5,f-4),r.closePath(),r.fill(),r.stroke()}else if(h.t==="buttons"){r.fillStyle=h.color,r.lineWidth=l*.6;for(let u=0;u<h.n;u++){let d=h.n>1?h.s0+(h.s1-h.s0)*u/(h.n-1):h.s0;r.beginPath(),r.ellipse(a(h.ang),c(d),h.r*o,h.r*640/e,0,0,Math.PI*2),r.fill(),r.stroke()}r.lineWidth=l}else if(h.t==="ribs"){r.save(),r.strokeStyle=h.color,r.lineWidth=l*.7;for(let u=0;u<h.n;u++){let d=h.s0+(h.s1-h.s0)*u/Math.max(1,h.n-1);for(let f of[-1,1])r.beginPath(),r.moveTo(a(f*.12),c(d)),r.quadraticCurveTo(a(f*.5),c(d-.05),a(f*.95),c(d+.01)),r.stroke()}r.restore()}return Wh(s)}function Ia(){let i=zr(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.55,"rgba(255,255,255,0.75)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=new Wn(i);return n.colorSpace=wt,n}function $t(i,e,t,n,s,r,a,c){let l=-(a-t),o=r-e,h=Math.hypot(l,o)||1;l/=h,o/=h,i.beginPath(),i.moveTo(e,t),i.quadraticCurveTo(n+l*c,s+o*c,r,a),i.quadraticCurveTo(n-l*c,s-o*c,e,t),i.closePath(),i.fill(),i.save(),i.lineWidth=c*.45,i.beginPath(),i.moveTo(e,t),i.quadraticCurveTo(n,s,r,a),i.stroke(),i.restore()}function lf(i,e,t,n=!1){let s=e.markEye,r=s?Math.min(1,Math.max(0,s.open)):0,a=s?.scale??1,c=s?.glow??0;if(c>.01){let l=.34*(.6+.4*c),o=i.createRadialGradient(0,0,.02,0,0,l);o.addColorStop(0,`rgba(255,40,50,${.62*c})`),o.addColorStop(.45,`rgba(225,16,40,${.3*c})`),o.addColorStop(1,"rgba(200,0,30,0)"),i.save(),i.fillStyle=o,i.beginPath(),i.arc(0,0,l,0,Math.PI*2),i.fill(),i.restore()}if(n||(i.save(),i.fillStyle="#3a1a20",i.strokeStyle="#3a1a20",$t(i,t*.014,-.225,-t*.016,-.02,t*.01,.19,.0125),i.restore()),r<.06){$t(i,-.092,-.012,0,.034,.092,-.004,.03);return}i.save(),$t(i,-.096*a,0,0,-.006,.096*a,0,.033),i.fillStyle="#D9141E",i.beginPath(),i.ellipse(0,.004,.068*a,.1*.75*a*r,0,0,Math.PI),i.fill(),i.restore()}function mf(i,e,t,n){let s=i.cigar,r=s.side??1,a=i.mouthTilt??0,c=1.43*e+(i.mouthX??0)*n,l=.158+t*1.1,o=-.3+(s.ang??0),h=r*Math.cos(o)*(.6+.4*n),u=Math.sin(o);return{bx:c+r*.085*n*Math.cos(a),by:l+.014+r*.085*Math.sin(a),ang:Math.atan2(u,h),L:(s.kind==="cigarette"?.2:.29)*Math.hypot(h,u)}}function gf(i,e,t,n){let s=mf(i,e,t,n);return[s.bx+Math.cos(s.ang)*s.L,s.by+Math.sin(s.ang)*s.L]}function hy(i,e,t,n,s,r,a=Li){let l=zr(640,640),o=l.getContext("2d"),h=Ca(a),u=640/h;o.translate(640/2,640/2),o.scale(u,u),o.save(),o.beginPath();for(let _=0;_<=72;_++){let A=_/72*Math.PI*2,[b,E]=Br(a,Math.cos(A),Math.sin(A)),T=e*0+b*.985,P=-E*.985;_===0?o.moveTo(T,P):o.lineTo(T,P)}o.closePath(),a.beard&&o.rect(-a.beard.width*1.05,-.05,a.beard.width*2.1,a.headH/2+a.beard.length+.12),o.clip(),o.lineCap="round",o.lineJoin="round",o.strokeStyle=Pt,o.fillStyle=Pt;let d=(i.eyesY??0)+t+a.eyeY,f=a.eyeSep*n,m=Math.min(1,Math.max(0,i.blink??0)),x=Math.min(1,Math.max(0,i.shade??0));if(x>.01){let _=a.headW/2,A=a.headH/2,b=o.createRadialGradient(e-_*.34,-A*.42,_*.1,e,0,_*1.55);b.addColorStop(0,`rgba(255,255,255,${.5*x})`),b.addColorStop(.55,"rgba(255,255,255,0)"),b.addColorStop(1,`rgba(146,104,92,${.34*x})`),o.fillStyle=b,o.fillRect(-h/2,-h/2,h,h);let E=Math.min(1,Math.max(0,i.cheek??0));for(let T of[-1,1]){let P=e+T*_*.52*n,y=d+.17-E*.045,S=o.createRadialGradient(P-T*.03,y-.035,.01,P,y,.17);S.addColorStop(0,`rgba(255,255,255,${(.34+.3*E)*x})`),S.addColorStop(.72,"rgba(255,255,255,0)"),S.addColorStop(1,`rgba(150,100,88,${.2*x})`),o.fillStyle=S,o.beginPath(),o.ellipse(P,y,.16,.115,T*.25,0,Math.PI*2),o.fill(),E>.08&&(o.save(),o.strokeStyle=`rgba(90,52,48,${.26*E*x})`,o.lineWidth=.011,o.lineCap="round",o.beginPath(),o.moveTo(e+T*f*.42,d+.2-E*.03),o.quadraticCurveTo(e+T*f*.66,d+.235-E*.045,e+T*f*.58,d+.29-E*.03),o.stroke(),o.restore())}o.save(),o.strokeStyle=`rgba(150,104,92,${.2*x})`,o.lineWidth=.013,o.lineCap="round",o.beginPath(),o.moveTo(1.15*e-.012,d+.015),o.quadraticCurveTo(1.2*e+.026,d+.085,1.2*e+.004,d+.125),o.stroke(),o.restore()}if(r&&r.t==="patch"){let _=e+r.side*f/2;o.lineWidth=.02,o.beginPath(),o.moveTo(_-r.side*.8,d-.3),o.lineTo(_+r.side*.4,d+.15),o.stroke()}for(let _ of[-1,1]){let A=e+_*f/2,b=r&&r.t!=="mustache"&&r.t!=="stitched"&&r.side===_?r.t:null;if(b==="noEye")continue;if(o.save(),o.translate(A,d),o.scale(n,1),b==="patch"){o.beginPath(),o.ellipse(0,.005,.1,.09,0,0,Math.PI*2),o.fill(),o.restore();continue}let E=Math.min(1,m+(_===1?Math.min(1,Math.max(0,i.wink??0)):0)),T=1-E;if(x>.01){let y=o.createRadialGradient(0,-.02,.015,0,.01,.15);y.addColorStop(0,`rgba(146,100,90,${.26*x})`),y.addColorStop(1,"rgba(146,100,90,0)"),o.fillStyle=y,o.beginPath(),o.ellipse(0,.005,.135,.115,0,0,Math.PI*2),o.fill(),o.save(),o.strokeStyle=`rgba(90,52,48,${.42*x})`,o.lineWidth=.01,o.lineCap="round",o.beginPath(),o.moveTo(-.082,-.072),o.quadraticCurveTo(0,-.108,.082,-.07),o.stroke(),o.restore()}if(b==="slashV"){lf(o,i,_),o.restore();continue}i.brows&&b!=="slash"&&(o.save(),o.translate(0,-.118-i.brows.height),o.rotate(_*i.brows.ang),$t(o,-.085*a.eyeSize,.004,0,-.014,.085*a.eyeSize,.004,.04*a.browW),o.restore()),o.scale(a.eyeSize,a.eyeSize);let P=b==="slash"?"slash":E>.92?"line":i.eyes;if(P==="slash")$t(o,-.092,-.012,0,.034,.092,-.004,.03),o.save(),o.lineWidth=.008,$t(o,_*.085,-.25,_*.045,-.02,_*.035,.215,.011),o.restore();else if(P==="moon"||P==="line")$t(o,-.096,0,0,-.006,.096,0,.033),P==="moon"&&(o.beginPath(),o.ellipse(0,.004,.068,.1*(i.lid??.75)*T,0,0,Math.PI),o.fill(),x>.01&&T>.15&&(o.save(),o.fillStyle=`rgba(255,255,255,${.85*x})`,o.beginPath(),o.arc(-.024,.028*(i.lid??.75)*T,.013,0,Math.PI*2),o.fill(),o.strokeStyle=`rgba(90,52,48,${.5*x})`,o.lineWidth=.009,o.lineCap="round",o.beginPath(),o.moveTo(-.07,.052*T+.012),o.quadraticCurveTo(0,.082*T+.014,.07,.05*T+.012),o.stroke(),o.restore()));else if(P==="chevron")$t(o,_*.085,-.075*T,_*.005,-.0375*T,-_*.075,0,.03),$t(o,-_*.075,0,_*.005,.0375*T,_*.085,.075*T,.03);else if(P==="O"){let y=1-.52*Math.min(1,Math.max(0,i.lid??0)),S=.098*Math.max(T,.1)*y,N=i.look??[0,0];o.lineWidth=.015,o.fillStyle=s,o.beginPath(),o.ellipse(0,0,.068,S,0,0,Math.PI*2),o.fill(),o.stroke(),o.save(),o.beginPath(),o.ellipse(0,0,.068,S,0,0,Math.PI*2),o.clip(),o.fillStyle=Pt,o.beginPath(),o.ellipse(.026*N[0],.018*T+.026*N[1],.036,.046*T*y,0,0,Math.PI*2),o.fill(),x>.01&&(o.fillStyle=`rgba(255,255,255,${.9*x})`,o.beginPath(),o.arc(.026*N[0]-.014,.018*T+.026*N[1]-.016,.012,0,Math.PI*2),o.fill(),o.fillStyle=`rgba(146,100,90,${.35*x})`,o.fillRect(-.07,-S,.14,S*.42)),o.restore(),o.beginPath(),o.ellipse(0,0,.068,S,0,0,Math.PI*2),o.stroke()}else if(P==="arc")$t(o,-.09,.035*T,0,-.105*T,.09,.035*T,.032);else if(P==="blank")o.save(),o.lineWidth=.016,o.fillStyle="#fbfbf4",o.beginPath(),o.ellipse(0,0,.078,.092*Math.max(T,.1),0,0,Math.PI*2),o.fill(),o.stroke(),o.restore();else if(P==="ring")o.save(),o.lineWidth=.016,o.fillStyle="#fbfbf4",o.beginPath(),o.ellipse(0,0,.082,.07*Math.max(T,.1),0,0,Math.PI*2),o.fill(),o.stroke(),o.strokeStyle="#E0101A",o.lineWidth=.02,o.beginPath(),o.arc(0,0,.036,0,Math.PI*2),o.stroke(),o.fillStyle=Pt,o.beginPath(),o.arc(0,0,.016,0,Math.PI*2),o.fill(),o.restore();else if(P==="big"){let y=.118*Math.max(T,.08),S=i.look??[0,0];o.save(),o.lineWidth=.016,o.fillStyle="#F1FAF6",o.beginPath(),o.ellipse(0,0,.112,y,0,0,Math.PI*2),o.fill(),o.save(),o.clip();let N=.03*S[0],F=.012+.03*S[1];o.fillStyle="#8FD6E4",o.beginPath(),o.arc(N,F,.088,0,Math.PI*2),o.fill(),o.fillStyle=Pt,o.beginPath(),o.arc(N*1.25,F,.055,0,Math.PI*2),o.fill(),o.fillStyle="#ffffff",o.beginPath(),o.arc(N-.034,F-.04,.024,0,Math.PI*2),o.fill(),o.beginPath(),o.arc(N+.034,F+.034,.011,0,Math.PI*2),o.fill(),o.restore(),o.beginPath(),o.ellipse(0,0,.112,y,0,0,Math.PI*2),o.stroke(),o.restore()}if(a.lashes&&P!=="arc"){o.save(),o.strokeStyle=Pt,o.lineWidth=.013,o.lineCap="round";for(let y=0;y<3;y++){let S=_*(.055+y*.026),N=-.062-y*.012;o.beginPath(),o.moveTo(S,N),o.lineTo(S+_*.032,N-.034),o.stroke()}o.restore()}if(b==="scar"){o.save(),o.strokeStyle="#2a1410",o.lineCap="round",o.lineWidth=.0125,o.beginPath(),o.translate(_*.05,0),o.moveTo(-.046,.1),o.quadraticCurveTo(.002,.136,.046,.096),o.stroke(),o.lineWidth=.0105;for(let[y,S,N]of[[-.018,.1125,.22],[.02,.1115,-.24]])o.beginPath(),o.moveTo(y-.019*Math.sin(N),S-.019*Math.cos(N)),o.lineTo(y+.019*Math.sin(N),S+.019*Math.cos(N)),o.stroke();o.restore()}o.restore()}if(i.markEye&&i.markEye.side&&i.markEye.open>=.06&&(o.save(),o.translate(e+i.markEye.side*f/2,d),o.scale(n,1),o.fillStyle=s,o.beginPath(),o.ellipse(0,-.005,.125,.1,0,0,Math.PI*2),o.fill(),o.fillStyle=Pt,lf(o,i,i.markEye.side,!0),o.restore()),i.locks&&(o.save(),o.fillStyle=i.locks,o.strokeStyle=i.locks,$t(o,e-.05*n,-.5,e-.2*n,-.3,e-.115*n,d-.165,.06),$t(o,e+.16*n,-.5,e+.31*n,-.33,e+.235*n,d-.14,.052),$t(o,e+.02*n,-.5,e+.07*n,-.36,e+.035*n,d-.225,.04),$t(o,e-.36*n-.1,-.36,e-.4*n-.08,-.12,e-.36*n-.085,d+.035,.046),o.restore()),r&&r.t==="stitched"){let _=.445*a.headW*(.5+.5*n),A=d+.098,b=A+.03,E=A-.03,T=A+.022;o.save(),o.strokeStyle="#3a1a20",o.lineWidth=.0115,o.beginPath(),o.moveTo(e-_,b),o.quadraticCurveTo(e,E,e+_,T),o.stroke(),o.lineWidth=.0085;for(let P=0;P<14;P++){let y=(P+.5)/14,S=1-y,N=e-_+2*_*y,F=S*S*b+2*S*y*E+y*y*T,D=2*_,O=2*S*(E-b)+2*y*(T-E),U=Math.hypot(D,O),te=-O/U,V=D/U,ie=.0155+.003*(P%3);o.beginPath(),o.moveTo(N-te*ie,F-V*ie),o.lineTo(N+te*ie,F+V*ie),o.stroke()}o.strokeStyle=Pt,o.lineWidth=.0085,o.globalAlpha=.8;for(let P of[-1,1])o.beginPath(),o.moveTo(e+P*.022*n,d-.15),o.quadraticCurveTo(e+P*.012*n,d-.12,e+P*.026*n,d-.085),o.stroke(),o.beginPath(),o.moveTo(e+P*(f/2-.07*n),d+.058),o.quadraticCurveTo(e+P*f/2,d+.074,e+P*(f/2+.075*n),d+.05),o.stroke();o.restore()}if(i.patch){let _=i.patch,A=e+_.p*f/2,b=d-(_.raise??0)+.004,E=.64*Math.max(-1,Math.min(1,_.p));o.save(),o.strokeStyle="#1F1A22",o.lineWidth=.026,o.beginPath(),o.moveTo(A-.75,b-.75*E),o.lineTo(A+.75,b+.75*E),o.stroke(),o.translate(A,b),o.rotate((_.tilt??0)+Math.atan(E)*.5),o.scale(n,1),o.fillStyle="#1F1A22",o.beginPath(),o.moveTo(-.108,-.06),o.quadraticCurveTo(0,-.095,.108,-.06),o.quadraticCurveTo(.112,.06,0,.108),o.quadraticCurveTo(-.112,.06,-.108,-.06),o.closePath(),o.fill(),o.strokeStyle="rgba(255,255,255,0.2)",o.lineWidth=.011,o.beginPath(),o.moveTo(-.075,-.035),o.quadraticCurveTo(-.02,-.062,.05,-.05),o.stroke(),o.restore()}let p=.158+t*1.1+a.mouthY;if(a.blush){o.save(),o.fillStyle=`rgba(244,130,140,${.4*a.blush})`;for(let _ of[-1,1])o.beginPath(),o.ellipse(e+_*a.headW*.3*n,d+.13,.075,.042,_*.3,0,Math.PI*2),o.fill();o.restore()}if(a.wrinkles){o.save(),o.strokeStyle=Pt,o.globalAlpha=.75,o.lineWidth=.009,o.lineCap="round";for(let _=0;_<2;_++){let A=d-.19-_*.055;o.beginPath(),o.moveTo(e-a.headW*.24*n,A+.012),o.quadraticCurveTo(e,A-.02,e+a.headW*.24*n,A+.012),o.stroke()}for(let _ of[-1,1])o.beginPath(),o.moveTo(e+_*f*.32,d+.1),o.quadraticCurveTo(e+_*f*.52,d+.16,e+_*f*.44,p+.02),o.stroke(),o.beginPath(),o.moveTo(e+_*(f/2-.06*n),d+.085),o.quadraticCurveTo(e+_*f/2,d+.105,e+_*(f/2+.06*n),d+.08),o.stroke();o.restore()}if(o.restore(),o.save(),a.nose>0){o.save(),o.strokeStyle=Pt,o.lineWidth=.014*a.nose,o.lineCap="round";let _=1.2*e,A=d+.085,b=a.nose;o.beginPath(),o.moveTo(_-.012*b,A-.045*b),o.quadraticCurveTo(_+.035*b,A+.01*b,_+.028*b,A+.045*b),o.quadraticCurveTo(_,A+.062*b,_-.03*b,A+.045*b),o.stroke(),o.restore()}if(a.beard){let _=a.beard,A=_.width*n,b=p+.03,E=a.headH/2+_.length;o.save(),o.fillStyle=_.color,o.strokeStyle=Pt,o.lineWidth=.02,o.lineJoin="round",o.beginPath(),o.moveTo(e-A,d+.24),o.quadraticCurveTo(e-A*1.02,E-_.length*.4,e-A*.55,E-.03),o.quadraticCurveTo(e,E+.045,e+A*.55,E-.03),o.quadraticCurveTo(e+A*1.02,E-_.length*.4,e+A,d+.24),o.quadraticCurveTo(e+A*.62,b+.05,e+.13*n,b+.085),o.quadraticCurveTo(e,b+.115,e-.13*n,b+.085),o.quadraticCurveTo(e-A*.62,b+.05,e-A,d+.24),o.closePath(),o.fill(),o.stroke(),o.strokeStyle="rgba(90,80,90,0.55)",o.lineWidth=.008;for(let T=-3;T<=3;T++)o.beginPath(),o.moveTo(e+T*A*.2,b+.16),o.quadraticCurveTo(e+T*A*.24,(b+E)/2,e+T*A*.17,E-.05-Math.abs(T)*.018),o.stroke();o.restore()}let M={smirk:.07,line:.1,wavy:.2,teeth:.25,o:.07,laugh:.24,smile:.2,talk:1}[i.mouth]*(i.mouthScale??1)*a.mouthW,v=i.mouthOpen??1;if(x>.01){let _=Math.min(1,Math.max(0,i.jaw??0)),A=Math.min(1,Math.max(0,i.cheek??0)),b=1.43*e+(i.mouthX??0)*n,E=(i.mouth==="talk"?i.talk?.w??.14:M)*n;o.save(),o.strokeStyle=`rgba(90,52,48,${.45*x})`,o.lineCap="round";for(let T of[-1,1])o.lineWidth=.01,o.beginPath(),o.moveTo(b+T*(E/2+.012),p+.006-A*.02),o.quadraticCurveTo(b+T*(E/2+.045),p-.012-A*.035,b+T*(E/2+.062),p-.045-A*.04),o.stroke();o.strokeStyle=`rgba(150,104,92,${(.3+.35*_)*x})`,o.lineWidth=.013,o.beginPath(),o.moveTo(b-.11*n,p+.115+_*.055),o.quadraticCurveTo(b,p+.165+_*.075,b+.11*n,p+.115+_*.055),o.stroke(),o.restore()}if(o.save(),o.translate(1.43*e+(i.mouthX??0)*n,p),o.rotate(i.mouthTilt??0),o.scale(n,1),r&&r.t==="mustache"){o.save(),o.fillStyle=a.mustacheColor??Pt,o.scale(a.headW,1);for(let _ of[-1,1])o.beginPath(),o.moveTo(0,-.08),o.bezierCurveTo(_*.06,-.105,_*.15,-.06,_*.2,-.112),o.bezierCurveTo(_*.19,-.03,_*.08,-.022,0,-.048),o.closePath(),o.fill();o.restore()}if(o.fillStyle="#5C2027",o.lineWidth=.024,i.mouth==="smirk")o.fillStyle=Pt,$t(o,-M/2,.008,0,-.018,M/2,.01,.028);else if(i.mouth==="line")o.fillStyle=Pt,$t(o,-M/2,0,0,.003,M/2,0,.026);else if(i.mouth==="smile")o.fillStyle=Pt,$t(o,-M/2,-.01,0,.07,M/2,-.02,.026);else if(i.mouth==="wavy")o.beginPath(),o.moveTo(-M/2,.01),o.bezierCurveTo(-M*.3,-.05,-M*.15,-.05,0,0),o.bezierCurveTo(M*.15,.05,M*.3,.05,M/2,-.01),o.stroke();else if(i.mouth==="o")o.beginPath(),o.ellipse(0,.01,M/2,.045*v,0,0,Math.PI*2),o.fill(),o.stroke();else if(i.mouth==="talk"){let _=i.talk??{w:.12,h:0},A=_.w/2;if(_.h<.015)o.fillStyle=Pt,$t(o,-A,0,0,.004,A,0,.026);else{let b=()=>{o.beginPath(),_.round?o.ellipse(0,_.h*.4,A,_.h/2,0,0,Math.PI*2):(o.moveTo(-A,0),o.quadraticCurveTo(0,-.014,A,0),o.quadraticCurveTo(A*.85,_.h,0,_.h),o.quadraticCurveTo(-A*.85,_.h,-A,0),o.closePath())};b(),o.fill(),o.save(),b(),o.clip(),_.tongue&&(o.fillStyle="#E69A9C",o.beginPath(),o.ellipse(.01,_.h*1.02,A*.62,_.h*.42,0,0,Math.PI*2),o.fill()),_.teeth&&(o.fillStyle=s,o.fillRect(-A,-.03,2*A,.03+Math.min(.032,_.h*.38))),o.restore(),b(),o.stroke()}}else if(i.mouth==="teeth"||i.mouth==="laugh"){let _=(i.mouth==="laugh"?.2:.13)*v,A=()=>{o.beginPath(),o.moveTo(-M/2,-.012),o.quadraticCurveTo(0,.012,M/2,-.03),o.quadraticCurveTo(M*.28,_,-M*.08,_*.86),o.quadraticCurveTo(-M*.4,_*.62,-M/2,-.012),o.closePath()};A(),o.fill(),o.save(),A(),o.clip(),i.mouth==="laugh"&&(o.fillStyle="#E69A9C",o.beginPath(),o.ellipse(M*.06,_*1.02,M*.3,_*.42,0,0,Math.PI*2),o.fill()),o.fillStyle=s;let b=i.mouth==="laugh"?.03:.052;if(o.beginPath(),o.moveTo(-M/2,-.04),o.lineTo(M/2,-.05),o.lineTo(M/2,b-.012),o.quadraticCurveTo(0,b+.022,-M/2,b),o.closePath(),o.fill(),i.mouth==="teeth"){o.lineWidth=.009;for(let E=-1;E<=2;E++)o.beginPath(),o.moveTo(E*M/5.2,-.03),o.lineTo(E*M/5.2,b+.03),o.stroke()}o.restore(),o.lineWidth=.024,A(),o.stroke()}if(o.restore(),o.restore(),i.cigar){let _=i.cigar,A=_.kind==="cigarette",b=mf(i,e,t,n),E=b.L,T=_.side??1,P=A?.034:.07,y=_.unlit?0:Math.min(1,Math.max(0,_.ember??0)),S=!_.unlit;A||(o.strokeStyle=Pt,o.lineWidth=.02,o.lineCap="round",o.beginPath(),o.moveTo(b.bx-T*.21*n,b.by-.002),o.quadraticCurveTo(b.bx-T*.1*n,b.by+.014,b.bx+T*.012,b.by-.004),o.stroke()),o.save(),o.translate(b.bx,b.by),o.rotate(b.ang),o.lineCap="butt",o.lineJoin="round";let N=(ie,re,le,G)=>{let q=o.createLinearGradient(0,-G/2,0,G/2);return q.addColorStop(0,ie),q.addColorStop(.3,re),q.addColorStop(1,le),q},F=(ie,re,le,G)=>{o.beginPath(),o.moveTo(ie,-le/2),o.lineTo(re,-G/2),o.lineTo(re,G/2),o.lineTo(ie,le/2),o.closePath()},D=P*(A?1:.86),O=A?S?E*.9:E:S?E*.8:E,U=ie=>D+(P-D)*(ie/E);{let ie=o.createLinearGradient(0,P*.35,0,P*.35+.045);ie.addColorStop(0,"rgba(70,32,22,0.30)"),ie.addColorStop(1,"rgba(70,32,22,0)"),o.fillStyle=ie,o.beginPath(),o.moveTo(-.01,P*.3),o.lineTo(.1,P*.3),o.lineTo(.08,P*.35+.045),o.lineTo(0,P*.35+.045),o.closePath(),o.fill()}if(o.fillStyle=Pt,F(0,E+.012,D+.024,P+.024),o.fill(),A){o.fillStyle=N("#FFFFFF","#F4F1EC","#BDB7B0",P),F(.004,O,D,P),o.fill(),o.fillStyle=N("#F6E7C4","#E6CF9A","#B79A62",P),F(.004,E*.3,D,U(E*.3)),o.fill(),o.fillStyle="rgba(150,110,60,0.55)";for(let[ie,re]of[[.02,-.006],[.035,.007],[.05,-.002],[.012,.009]])o.beginPath(),o.arc(ie*E/.2,re,.0025,0,7),o.fill();o.strokeStyle="rgba(120,90,50,0.8)",o.lineWidth=.004,o.beginPath(),o.moveTo(E*.3,-P/2),o.lineTo(E*.3,P/2),o.stroke()}else{o.fillStyle=N("#B27A4E","#7E4A2A","#3E2213",P),F(.004,O,D,U(O)),o.fill(),o.save(),F(.004,O,D,U(O)),o.clip(),o.strokeStyle="rgba(48,24,12,0.5)",o.lineWidth=.005;for(let le=.1;le<O;le+=.042)o.beginPath(),o.moveTo(le,-P/2),o.quadraticCurveTo(le+.012,0,le+.03,P/2),o.stroke();o.strokeStyle="rgba(255,214,170,0.35)",o.lineWidth=.006,o.beginPath(),o.moveTo(.1,-P*.24),o.quadraticCurveTo(O*.55,-P*.3,O,-P*.2),o.stroke(),o.fillStyle="rgba(40,20,10,0.25)";for(let[le,G,q]of[[.15,.012,.006],[.2,-.004,.004],[.13,-.014,.004]])o.beginPath(),o.arc(le,G,q,0,7),o.fill();o.restore();let ie=.045,re=.085;o.fillStyle=N("#E0484A","#A3262A","#5E1014",P),F(ie,re,U(ie)+.004,U(re)+.004),o.fill(),o.fillStyle=N("#FFE9A0","#E2B23A","#8A6414",P),F(ie,ie+.008,U(ie)+.006,U(ie)+.006),o.fill(),F(re-.008,re,U(re)+.006,U(re)+.006),o.fill(),o.fillStyle="#F1C94E",o.beginPath(),o.arc((ie+re)/2,-P*.05,.007,0,7),o.fill()}if(S){let ie=O-.012,re=y>.02?`rgb(255,${Math.round(110+100*y)},${Math.round(40+70*y)})`:"#C9481F";o.fillStyle=N("#FF9B4A",re,"#7A1E0C",P),F(ie,O+.004,U(ie),U(O)),o.fill(),o.fillStyle=N("#E6E2DD","#BDB8B2","#77726E",P),F(O+.004,E,U(O)*.97,P*.95),o.fill(),o.strokeStyle="rgba(90,86,84,0.7)",o.lineWidth=.004;for(let le=0;le<3;le++){let G=O+.01+le*(E-O)/3.2;o.beginPath(),o.moveTo(G,-P/2),o.quadraticCurveTo(G+.008,0,G-.004,P/2),o.stroke()}o.fillStyle=Pt,o.beginPath(),o.ellipse(E+.003,0,P*.2+.01,P*.5+.01,0,0,7),o.fill(),o.fillStyle="#CFCAC4",o.beginPath(),o.ellipse(E+.003,0,P*.2,P*.48,0,0,7),o.fill(),o.fillStyle="#8F8A86";for(let[le,G]of[[-P*.25,P*.13],[P*.18,P*.15],[0,P*.09]])o.beginPath(),o.arc(E+.005,le,G,0,7),o.fill();if(y>.02){let le=o.createRadialGradient(O,0,.004,O,0,.14);le.addColorStop(0,`rgba(255,150,40,${.75*y})`),le.addColorStop(1,"rgba(255,90,20,0)"),o.fillStyle=le,o.beginPath(),o.arc(O,0,.14,0,Math.PI*2),o.fill()}}else o.fillStyle=Pt,o.beginPath(),o.ellipse(E+.002,0,P*.2+.008,P*.5+.008,0,0,7),o.fill(),o.fillStyle=A?"#A0703F":"#5A3219",o.beginPath(),o.ellipse(E+.002,0,P*.2,P*.48,0,0,7),o.fill();let te=A?.016:.022,V=D/2;o.fillStyle="rgba(40,18,10,0.35)",F(.012,.034,D,D),o.fill(),o.fillStyle=Pt,o.beginPath(),o.ellipse(.004,0,A?.011:.014,V+(A?.008:.01),0,0,Math.PI*2),o.fill(),o.strokeStyle=Pt,o.lineCap="round",o.lineWidth=A?.011:.014,o.beginPath(),o.moveTo(-te,-V*.35),o.quadraticCurveTo(.002,-V-(A?.014:.019),te,-V-.002),o.stroke(),o.lineWidth=A?.009:.012,o.beginPath(),o.moveTo(-te,V*.35),o.quadraticCurveTo(.002,V+(A?.012:.016),te,V+.002),o.stroke(),o.lineWidth=A?.011:.014,o.beginPath(),o.moveTo(-te-.016,0),o.lineTo(-.006,0),o.stroke(),o.restore()}return l}function _f(i,e,t,n,s,r,a=Li){let c=new Wn(hy(i,e,t,n,s,r,a));return c.colorSpace=wt,c.anisotropy=4,c}var kr=i=>uf(i);function La(i,e){let t=e?.color?kr(e.color):new R(1,1,1),n=e?.ambient?kr(e.ambient):new R(1,1,1),s=(e?.lamps??[]).slice(0,2);i.traverse(r=>{let c=r.material?.uniforms;if(!c?.uLightColor)return;c.uLightColor.value.copy(t),c.uAmbient.value.copy(n);for(let h=0;h<2;h++){let u=s[h];c.uPLF.value[h]=u?u.strength:0,u&&(c.uPLP.value[h].set(...u.pos),c.uPLC.value[h].copy(kr(u.color)),c.uPLR.value[h]=u.reach)}if(!c.uGrB)return;let l=e?.grate,o=e?.spot;c.uGrB.value.set(l?.n??0,l?.bar??0,l?l.strength:0,l?.slats?1:0),l&&(c.uGrA.value.set(l.x0,l.x1,l.z,l.y),c.uGrDir.value.set(...l.dir).normalize(),c.uGrC.value.copy(kr(l.color))),c.uSpotF.value=o?o.strength:0,o&&(c.uSpotP.value.set(...o.pos),c.uSpotC.value.copy(kr(o.color)),c.uSpotR.value=o.r0)})}var Ua=new Map;function Da(i,e,t){let n=[],s=[],r=[],a=i.length,c=e+1;for(let o=0;o<a;o++)for(let h=0;h<=e;h++){let u=h/e*Math.PI*2-Math.PI,[d,f]=i[o];t&&([d,f]=t(d,f,u)),n.push(d*Math.sin(u),f,d*Math.cos(u)),s.push(h/e,1-o/(a-1))}for(let o=0;o<a-1;o++)for(let h=0;h<e;h++){let u=o*c+h,d=u+c,f=u+1,m=d+1;r.push(u,d,f,d,m,f)}let l=new Mt;return l.setAttribute("position",new Qe(n,3)),l.setAttribute("uv",new Qe(s,2)),l.setIndex(r),l.computeVertexNormals(),l}var xf=(i,e)=>i.map((t,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],a=r[0]-s[0],c=r[1]-s[1],l=Math.hypot(a,c)||1;return a/=l,c/=l,[Math.max(0,t[0]-c*e),t[1]+a*e]}),Na=(i,e,t=[.74,.6,.62])=>Gt({color:i,shade:t,bright:.04,rim:.1,sheen:.5,paint:1,light:e,side:Ut}),yf=[[0,.4],[.14,.395],[.27,.365],[.36,.3],[.415,.2],[.43,.08],[.44,.045],[.52,.03],[.66,.022],[.78,.034],[.83,.03],[.8,.005],[.66,-.008],[.44,0],[0,0]],vf=[[0,.25],[.2,.24],[.33,.19],[.4,.08],[.42,.01],[.5,0],[.65,0],[.8,0],[.85,-.012],[.8,-.028],[.6,-.03],[.42,-.03],[0,-.03]],Xh=(i,e,t)=>{let n=Math.min(1,Math.max(0,(i-.42)/.43)),s=.5+.5*Math.cos(3*t);return[i<=.42?i:.42+(i-.42)*(1-.42*s),e+.34*Math.pow(n,1.3)*s]};function Ef(i,e){let t=JSON.stringify([i,e]),n=Ua.get(t);if(n)return n.clone();let s=new Xe,r=cn(vn,vt),a=cn(vn);if(i.t==="straw"){s.add(new de(Da(yf,56),Na(i.color,e,[.8,.62,.5])),new de(Da(xf(yf,.04),56),r));let c=new de(new et(.428,.445,.11,48,1,!0),Na(i.band,e));c.position.y=.13,s.add(c);for(let[l,o]of[[.185,.426],[.075,.448]]){let h=new de(new Jt(o,.012,6,56).rotateX(Math.PI/2),a);h.position.y=l,s.add(h)}s.position.y=.235,s.rotation.x=-.13}else{s.add(new de(Da(vf,72,Xh),Na(i.color,e,[.66,.6,.78])),new de(Da(xf(vf,.04),72,Xh),r));let c=[];for(let l=0;l<72;l++){let o=l/72*Math.PI*2,[h,u]=Xh(.845,-.006,o);c.push(new R(h*Math.sin(o),u,h*Math.cos(o)))}s.add(new de(new Yt(new qt(c,!0),144,.026,6,!0),Na(i.trim,e,[.8,.62,.45]))),s.position.y=.225,s.rotation.x=-.1}return Ua.set(t,s),s.clone()}function Fa(i){let e=Math.abs(Math.atan2(Math.sin(i),Math.cos(i))),t=Math.min(1,Math.max(0,(e-1.51)/.45));return 1-(1-t)*(1-t)}function qh(i,e,t,n,s,r,a){let c=s;if(a){let h=Math.min(1,Math.max(0,(t-a[0])/(a[1]-a[0])));c=s+(a[2]-s)*h*h*(3-2*h)}let l=Math.min(1,Math.max(0,(t-1.1)/.4)),o=r*(1-l*l*(3-2*l))+c;return[(i+o)*Math.sin(t)*Math.sin(n),(e+o)*Math.cos(t),(i+o)*Math.sin(t)*Math.cos(n)]}function Ha(i,e,t,n={}){let s=n.seg??96,r=n.rows??28,a=s+1,c=n.extra??0,l=n.vol??0,o=n.phi0??-Math.PI,h=[],u=[],d=[],f=[];for(let x=0;x<=r;x++)for(let p=0;p<=s;p++){let g=p/s*Math.PI*2+o,M=(t(g)+(n.more??0))*x/r,v=qh(i,e,M,g,c,l,n.low),_=new R(v[0]/(i*i),v[1]/(e*e),v[2]/(i*i)).normalize();h.push(v[0],v[1],v[2]),u.push(_.x,_.y,_.z),d.push(p/s,n.vTot?1-M/n.vTot:1-x/r)}for(let x=0;x<r;x++)for(let p=0;p<s;p++){let g=x*a+p,M=g+a,v=g+1,_=M+1;f.push(g,M,v,M,_,v)}let m=new Mt;return m.setAttribute("position",new Qe(h,3)),m.setAttribute("normal",new Qe(u,3)),m.setAttribute("uv",new Qe(d,2)),m.setIndex(f),m}function Yh(i,e,t,n){let s=n.n??240,r=[];for(let a=0;a<s;a++){let c=a/s*Math.PI*2-Math.PI;r.push(new R(...qh(i,e,t(c),c,n.extra??0,n.vol??0)))}return new Yt(new qt(r,!0),s*2,n.radius,6,!0)}var Vr=.513,Gr=.479,uy=2.9;function Mf(i,e){let t=JSON.stringify([i,e]),n=Ua.get(t);if(n)return n.clone();let s=i.vol??0,r=new Xe,a=p=>{let g=Fa(p),M=(p/(2*Math.PI)*(i.spikes??0)%1+1)%1,v=Math.abs(M*2-1)*2-1,_=i.theta+(i.amp??0)*v*(1-g);if(i.fall){let A=Math.abs(p-i.fall.phi);A>Math.PI&&(A=2*Math.PI-A),A<i.fall.width&&(_+=i.fall.length*(.5+.5*Math.cos(Math.PI*A/i.fall.width)))}return _+(uy-i.theta)*g},c=Gt({color:i.color,shade:[.62,.64,.74],bright:.05,rim:.1,sheen:.45,sheenBack:1,paint:1,light:e,side:Ut}),l=cn(vn,vt),o=p=>Gt({color:i.color,shade:[.62,.64,.74],bright:.05,rim:.1,sheen:.45*(1-.6*Fa(p)),paint:1,light:e,side:Ut});r.add(new de(Ha(Vr,Gr,a,{seg:176,vol:s}),c),new de(Ha(Vr,Gr,a,{seg:176,vol:s,extra:.04,more:.05,low:[1.05,1.4,.008]}),l)),r.add(new de(Yh(Vr,Gr,p=>a(p)+.023,{extra:.004,radius:.0145,vol:s,n:352}),cn(vn)));let h=i.tufts??0,u=new nn(.085,.17,20),d=new nn(.12,.245,20),f=new R(0,1,0),m=Vr+s,x=Gr+s;for(let p=0;p<h;p++){let g=p===0?.5:-Math.PI+(p-.5)*2*Math.PI/(h-1)+.25*Math.sin(p*2.1),v=qh(Vr,Gr,p===0?.04:.34,g,0,s),_=new R(v[0]/m,v[1]/x,v[2]/m).normalize(),A=_.clone().add(new R(0,.4,0)).normalize(),b=new Xe;b.position.set(v[0],v[1],v[2]).addScaledVector(A,.045),b.quaternion.setFromUnitVectors(f,A),b.scale.setScalar(.85+.3*(p*5%4)/3);let E=new de(d,l);E.position.y=.012,b.add(new de(u,o(g)),E),r.add(b)}return Ua.set(t,r),r.clone()}var Ba=new Map;var Oa=(i,e,t,n,s,r,a=.03)=>{let c=new de(new et(t,e,n,20),r);c.position.y=s;let l=new de(new et(t+a,e+a,n+2*a,20),cn(vn,vt));l.position.y=s,i.add(l,c)};function bf(i,e,t){let n=`sword|${i}|${e}|${t}`,s=Ba.get(n);if(s)return s.clone();let r=new Xe,a=(c,l=0)=>Gt({color:c,shade:[.7,.64,.72],bright:.05,rim:.1,sheen:l,paint:l?1:.5,light:t});return Oa(r,.03,.038,.68,-.22,a(i)),Oa(r,.072,.072,.03,.14,a("#F2B92E",.4),.024),Oa(r,.034,.034,.3,.305,a(e)),Ba.set(n,r),r.clone()}var hv=new xt({color:"#4a78d8",side:Ut,toneMapped:!1});function Sf(i,e="#F2B92E"){let t=`hook|${e}|${i}`,n=Ba.get(t);if(n)return n.clone();let s=new Xe,r=Gt({color:e,shade:[.78,.58,.42],bright:.07,rim:.14,sheen:.45,paint:1,light:i}),a=cn(vn,vt);Oa(s,.085,.1,.13,0,r,.026);let c=[[0,.06],[0,.17],[.035,.27],[.12,.335],[.215,.31],[.265,.22],[.25,.13],[.2,.075]].map(([m,x])=>new R(m,x,0)),l=new qt(c,!1,"centripetal"),o=c[c.length-1],h=l.getTangent(1).normalize(),u=new tn().setFromUnitVectors(new R(0,1,0),h);s.add(new de(new Yt(l,40,.034,10,!1),r),new de(new Yt(l,40,.06,10,!1),a));let d=new de(new nn(.034,.1,10),r);d.position.copy(o).addScaledVector(h,.05),d.quaternion.copy(u);let f=new de(new nn(.062,.17,10),a);return f.position.copy(o).addScaledVector(h,.058),f.quaternion.copy(u),s.add(d,f),Ba.set(t,s),s.clone()}function dy(i){let e=i.torso,t=e+.2,n=Math.min(.78,Math.max(i.bellyY+.24,.52)),s=[[0,i.hipR*.3],[.05,i.hipR*.86],[.15,i.hipR],[i.bellyY*e,i.bellyR],[n*e,i.waistR],[.82*e,i.chestR],[.97*e,i.chestR*.9],[e+.09,i.chestR*.58],[t,.02]];return s.sort((r,a)=>r[0]-a[0]),s.map(([r,a])=>({s:r,r:a}))}function fy(i,e){if(e<=i[0].s)return i[0].r;for(let t=1;t<i.length;t++)if(e<=i[t].s){let n=(e-i[t-1].s)/Math.max(1e-6,i[t].s-i[t-1].s),s=n*n*(3-2*n);return i[t-1].r+(i[t].r-i[t-1].r)*s}return i[i.length-1].r}var $h=[];for(let i=0;i<=44;i++)$h.push(i/44);var Wr=32;function Tf(i,e,t,n,s=0){let r=dy(t),a=t.torso+.2,c=new R,l=new R,o=n?.04+.02*Di(s,4):0,h=[],u=[],d=[],f=[],m=new R,x=new R,p=new R,g=new R;$h.forEach(_=>{let A=V=>{let ie=V*a;return{s:ie,r:fy(r,ie)}},b=A(Math.max(0,_-.001)),E=A(Math.min(1,_+.001)),T=A(_),P=E.s-b.s,y=E.r-b.r,S=Math.hypot(P,y)||1;P/=S,y/=S;let N=P,F=-y,{p:D,tan:O}=i.spine(T.s/a);m.copy(i.front).addScaledVector(O,-i.front.dot(O)).normalize(),x.crossVectors(O,m),n&&c.crossVectors(O,n).normalize();let U=o*Math.sin(Math.PI*Math.min(1,Math.max(0,(_-.08)/.62))),te=_<.3?Math.pow(1-_/.3,1.5):0;for(let V=0;V<=Wr;V++){let ie=(V/Wr-.5)*Math.PI*2,re=Math.cos(ie),le=Math.sin(ie);p.set(0,0,0).addScaledVector(m,re*N).addScaledVector(x,le*N).addScaledVector(O,F);let G=n?l.set(0,0,0).addScaledVector(m,re).addScaledVector(x,le).dot(c):0,q=T.r*(1+G*U),z=n?(1+.48*G)*(1-te)+1.62*te:1;g.copy(D).addScaledVector(m,re*q).addScaledVector(x,le*q).addScaledVector(p,e*z*(1+(n?.08:.2)*Math.sin(_*13+1))),h.push(g.x,g.y,g.z),u.push(p.x,p.y,p.z),d.push(V/Wr,T.s/a)}});let M=Wr+1;for(let _=0;_<$h.length-1;_++)for(let A=0;A<Wr;A++){let b=_*M+A,E=b+1,T=b+M,P=T+1;f.push(b,E,T,E,P,T)}let v=new Mt;return v.setAttribute("position",new Qe(h,3)),v.setAttribute("normal",new Qe(u,3)),v.setAttribute("uv",new Qe(d,2)),v.setIndex(f),v}var Zh=new Map;function at(i,e){return Zh.has(i)||Zh.set(i,e()),Zh.get(i)}var ka=.508,Kh=.462,$s=1.47,py=.012,my=-.1,gy=2.5,jh=i=>$s+(gy-$s)*Fa(i),_y=i=>jh(i*2*Math.PI-Math.PI/2);function wf(i){return Ha(ka,Kh,jh,{extra:i,more:i>0?.05:0,seg:96,rows:28,phi0:-Math.PI/2,vTot:2*$s,low:i>0?[1.55,1.8,.008]:void 0})}function Jh(i,e,t=Li){let{p:n,tan:s}=i.spine(e/(t.torso+.2)),r=i.front.clone().addScaledVector(s,-i.front.dot(s)).normalize();return{p:n,tan:s,e1:r,e2:new R().crossVectors(s,r)}}function xy(i,e,t){let n=Jh(i,e.s),s=n.e1.clone().multiplyScalar(Math.cos(e.ang)).addScaledVector(n.e2,Math.sin(e.ang)),r=e.az??0,a=n.p.clone().addScaledVector(s,.365*t+e.out),c=n.e1.clone().multiplyScalar(Math.cos(e.el)*Math.cos(r)).addScaledVector(s,Math.cos(e.el)*Math.sin(r)).addScaledVector(n.tan,Math.sin(e.el)).normalize();return{base:a,dir:c}}function yy(i){if(i.seed!==void 0)return i.seed;let e=JSON.stringify([i.bandana,i.stripeA,i.clothes??0,i.hat??0,i.hair??0]),t=7;for(let n=0;n<e.length;n++)t=(t*31+e.charCodeAt(n))%9973;return t}function Di(i,e){let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var Rf=(i,e)=>.99+.01*Math.cos(2*i-6.283*Di(e,1))+.007*Math.cos(3*i-6.283*Di(e,2)),vy=(i,e)=>{let t=Math.pow(Math.max(0,-Math.sin(i)),1.3);return .039+.016*Math.cos(i-.3*(Di(e,3)-.5))+.036*t*(1+.45*Math.cos(i))+.003*Math.sin(3*i+.7)+.002*Math.sin(5*i+2.1)};function Ey(i,e){let t=new st(1,48,32),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),c=Rf(Math.atan2(a,r),i),[l,o]=Br(e,r*c,a*c),h=1-(1-e.jaw)*Math.pow(Math.max(0,-a),1.6)*.45;n.setXYZ(s,l,o,n.getZ(s)*(e.headW/2)*.94*h)}return t.computeVertexNormals(),t}function My(i,e){let n=[0,0,0],s=[];for(let a=0;a<=96;a++){let c=a/96*Math.PI*2,l=vy(c,i),o=Rf(c,i),[h,u]=Br(e,Math.cos(c)*o,Math.sin(c)*o);n.push(h+l*Math.cos(c),u+l*Math.sin(c),0),a>0&&s.push(0,a,a+1)}let r=new Mt;return r.setAttribute("position",new Qe(n,3)),r.setIndex(s),r}function Af(i,e,t){let n=i.clone().lerp(e,.7),s=e.clone().lerp(t,.5),r=[];for(let a=0;a<=12;a++){let c=a/12,l=1-c;r.push(i.clone().multiplyScalar(l*l*l).addScaledVector(n,3*l*l*c).addScaledVector(s,3*l*c*c).addScaledVector(t,c*c*c))}return r}function ns(i,e,t,n,s){let r=new qt(t,!1,"centripetal"),a=new Yt(r,t.length>2?28:6,n,8,!1);e.push(a),i.add(new de(a,s));let c=at("ball",()=>new st(1,12,8));for(let l of[t[0],t[t.length-1]]){let o=new de(c,s);o.position.copy(l),o.scale.setScalar(n),i.add(o)}}function Cf(i,e,t){let n=e.shape??Li,s=JSON.stringify(n),r=Ra(n),a=new Xe,c=[],l=new R(...t.cam),o=l.clone().sub(new R(i.hips[0],i.hips[1]+1.5,i.hips[2])).normalize(),h=yn(i,o,n),u=t.light.join(","),d=yy(e),f=at("ink",()=>cn(vn)),m=at("inkB",()=>cn(vn,vt)),x=at("hand",()=>cn(hf)),p=e.clothes?at(`clothes3|${JSON.stringify(e.clothes)}|${u}`,()=>Gt({map:pf(e.clothes,r.spineLen),shade:[.64,.56,.76],bright:.06,rim:.14,paint:.6,light:t.light})):at(`clothes|${e.stripeA}|${e.stripeB}|${e.button}|${u}`,()=>Gt({map:df(e.stripeA,e.stripeB,r.spineLen,e.button),shade:[.84,.78,.88],bright:.04,rim:.1,paint:.5,light:t.light})),g=Tf(h,0,n,o,d),M=Tf(h,r.inkTorso,n,o,d);c.push(g,M),a.add(new de(g,p),new de(M,m));let v=a,_=c,A=i.rubber?.R?.length?[h.shoulderR,...i.rubber.R.map(X=>new R(...X))]:null,b=i.rubber?.L?.length?[h.shoulderL,...i.rubber.L.map(X=>new R(...X))]:null;A&&(h.handR=A[A.length-1].clone()),b&&(h.handL=b[b.length-1].clone()),ns(v,_,A??Af(h.shoulderR,h.elbowR,h.handR),A?r.stroke*(i.rubber?.r??1.12):r.stroke,f),ns(v,_,b??Af(h.shoulderL,h.elbowL,h.handL),b?r.stroke*(i.rubber?.r??1.12):r.stroke,f);for(let X of e.hangings??[]){let{base:j,dir:Ce}=xy(h,X,e.width??1),ne=bf(X.sheath,X.grip,t.light);ne.position.copy(j),ne.quaternion.setFromUnitVectors(new R(0,1,0),Ce),a.add(ne)}ns(v,_,[h.hipR,h.kneeR,h.ankleR],r.stroke,f),ns(v,_,[h.hipL,h.kneeL,h.ankleL],r.stroke,f),ns(v,_,[h.ankleR,h.toeR],r.stroke*1.1,f),ns(v,_,[h.ankleL,h.toeL],r.stroke*1.1,f);let E=at("ball",()=>new st(1,12,8)),T=at("ballF",()=>new st(1,24,16));for(let X of e.hook?[h.handR]:[h.handR,h.handL]){let j=new de(T,x);j.position.copy(X),j.scale.setScalar(r.hand*(X===h.handR&&A||X===h.handL&&b?i.rubber?.fist??1:1)),a.add(j)}if(e.hook){let X=Sf(t.light,e.hook.color),j=h.handL.clone().sub(h.elbowL).normalize(),Ce=o.clone().addScaledVector(j,-o.dot(j)).normalize(),ne=new R().crossVectors(j,Ce);X.position.copy(h.handL),X.quaternion.setFromRotationMatrix(new $e().makeBasis(ne,j,Ce)),X.rotateY(i.hook??0),a.add(X)}let P=i.coat??0;if(e.coatTail){let X=e.coatTail,j=Jh(h,.34,n),Ce=X.length??.78,ne=n.hipR+.012,fe=.62,be=26,Le=5,pe=h.kneeR.clone().add(h.kneeL).multiplyScalar(.5),ze=j.p.clone();ze.y-=Ce,ze.x+=(pe.x-j.p.x)*.55,ze.z+=(pe.z-j.p.z)*.55,ze.addScaledVector(j.e2,.16*P).addScaledVector(j.e1,-.05-.05*Math.abs(P));let Ae=Y=>{let Q=[],_e=[];for(let Ue=0;Ue<=Le;Ue++){let Ke=Ue/Le,ct=j.p.clone().lerp(ze,Ke),Ve=.06*Math.sin(Math.PI*Ke);for(let ut=0;ut<=be;ut++){let rt=fe+(2*Math.PI-2*fe)*ut/be,Dn=ne*(1+.42*Ke+.035*Ke*Math.sin(rt*5+d))+Ve+Y,Lt=ct.clone().addScaledVector(j.e1,Math.cos(rt)*Dn).addScaledVector(j.e2,Math.sin(rt)*Dn);Ue===Le&&(Lt.y-=Y+.02*Math.sin(rt*3+1)),Ue===0&&(Lt.y+=Y),Q.push(Lt.x,Lt.y,Lt.z)}}for(let Ue=0;Ue<Le;Ue++)for(let Ke=0;Ke<be;Ke++){let ct=Ue*(be+1)+Ke,Ve=ct+be+1;_e.push(ct,Ve,ct+1,ct+1,Ve,Ve+1)}let me=new Mt;return me.setAttribute("position",new Qe(Q,3)),me.setIndex(_e),me.computeVertexNormals(),c.push(me),me},je=at(`tail|${X.color}|${u}`,()=>Gt({color:X.color,shade:[.6,.56,.74],bright:.07,rim:.2,paint:.8,light:t.light})),H=at(`tailL|${X.lining??X.color}|${u}`,()=>Gt({color:X.lining??X.color,shade:[.6,.54,.7],bright:.03,rim:.05,paint:.8,light:t.light,side:vt})),ue=Ae(0);a.add(new de(ue,je),new de(ue,H),new de(Ae(.03),m))}if(e.furCollar){let X=e.furCollar,j=Jh(h,X.s??n.torso*.93,n),Ce=n.chestR+.04,ne=X.thick??.17,fe=at(`fur3|${X.color}|${u}`,()=>Gt({color:X.color,shade:[.8,.66,.62],bright:.05,rim:.14,paint:1,light:t.light})),be=at("furCone",()=>new nn(1,1,9,1).translate(0,.5,0)),Le=new R(0,1,0);for(let pe=0;pe<2;pe++){let ze=pe?15:12;for(let Ae=0;Ae<ze;Ae++){let je=Ae/ze*Math.PI*2+.28+pe*.21,H=Math.max(0,Math.cos(je)),ue=ne*(.84+.3*Di(d,20+Ae+pe*17))*(pe?.82:1),Y=j.e1.clone().multiplyScalar(Math.cos(je)).addScaledVector(j.e2,Math.sin(je)),Q=j.p.clone().addScaledVector(Y,Ce+pe*.1).addScaledVector(j.tan,.03*Math.sin(Ae*2.3)-.1*H-pe*.13),_e=new de(T,fe);_e.position.copy(Q),_e.scale.setScalar(ue);let me=new de(T,m);me.position.copy(Q),me.scale.setScalar(ue+.03),a.add(_e,me);let Ue=Y.clone().multiplyScalar(.9).addScaledVector(j.tan,(pe?-.75:.1)+.35*(Di(d,60+Ae+pe*31)-.5)).addScaledVector(j.e2,.3*Math.sin(Ae*1.9+pe)-.22*P).normalize(),Ke=new tn().setFromUnitVectors(Le,Ue),ct=ue*(1.75+.7*Di(d,90+Ae+pe*13)),Ve=new de(be,fe);Ve.position.copy(Q).addScaledVector(Ue,ue*.35),Ve.quaternion.copy(Ke),Ve.scale.set(ue*.74,ct,ue*.74);let ut=new de(be,m);ut.position.copy(Q).addScaledVector(Ue,ue*.35-.012),ut.quaternion.copy(Ke),ut.scale.set(ue*.74+.028,ct+.07,ue*.74+.028),a.add(Ve,ut)}}}let y=l.clone().sub(h.head),S=y.length();y.normalize();let N=.42,F=1-N/S,D=new Xe;D.position.copy(h.head).addScaledVector(y,N),D.scale.setScalar(F);let O=i.head?.turn??i.turn;D.quaternion.setFromUnitVectors(new R(0,1,0),h.headAxis).multiply(new tn().setFromAxisAngle(new R(0,1,0),O));let U=at(`skin|${e.skin}|${u}`,()=>Gt({color:e.skin,shade:e.skinShade,bright:.012,rim:0,paint:.3,light:t.light})),te=h.headAxis.clone().addScaledVector(y,-h.headAxis.dot(y)).normalize(),V=new R().crossVectors(te,y),ie=Math.atan2(y.x,y.z),re=O-ie;re=Math.atan2(Math.sin(re),Math.cos(re));let le=Math.min(1,Math.abs(Math.sin(re))),G=Math.max(-1,Math.min(1,i.face.rubber??0)),q=1-.085*le-.03*Math.abs(G),z=1+.04*le+.018*Math.abs(G),ee=1+.016*Math.max(-1,Math.min(1,i.face.outline??0)),K=Math.sign(re)*le*.055+G*.03,se=new de(at(`gRing3|${d}|${s}`,()=>My(d,n)),f);se.position.copy(D.position).addScaledVector(V,K*F),se.scale.set(F*q*ee,F*z*ee,F),se.quaternion.setFromRotationMatrix(new $e().makeBasis(V,te,y)),a.add(se);let Te=new de(at(`gSkin|${d}|${s}`,()=>Ey(d,n)),U);Te.position.copy(D.position).addScaledVector(V,K*F),Te.scale.set(F*q,F*z,F),Te.quaternion.copy(se.quaternion),a.add(Te);let we=new Xe;if(we.scale.set(n.headW,n.headH/.93,n.headW),D.add(we),e.hair&&we.add(Mf(e.hair,t.light)),e.hat){let X=Ef(e.hat,t.light);X.position.y+=i.head?.hatY??0,X.rotation.x+=i.head?.hatTilt??0,we.add(X)}if(e.hat===void 0){let X=at(`band|${e.bandana}|${u}`,()=>Gt({map:ff(e.bandana,e.dots,ka,$s,_y),shade:[.72,.56,.62],bright:.04,rim:.1,sheen:.5,paint:1,light:t.light})),j=at(`bandP|${e.bandana}|${u}`,()=>Gt({color:e.bandana,shade:[.72,.56,.62],bright:.04,rim:.1,paint:1,light:t.light})),Ce=new Xe;Ce.position.y=py+(i.head?.hatY??0),Ce.rotation.x=my+(i.head?.hatTilt??0),we.add(Ce),Ce.add(new de(at("gCap3",()=>wf(0)),X),new de(at("gCapH3",()=>wf(.042)),m));let ne=Kh*Math.cos($s),fe=ka*Math.sin($s);Ce.add(new de(at("gEdge3",()=>Yh(ka,Kh,jh,{extra:.004,radius:.027,n:192})),f));let be=2.3,Le=Math.sin(be)*(fe+.07),pe=Math.cos(be)*(fe+.07),ze=(Ae,je,H,ue,Y,Q,_e)=>{let me=new Xe;me.position.set(Ae,je,H),me.rotation.set(.25,0,_e);let Ue=new de(T,j);Ue.scale.set(ue,Y,Q);let Ke=new de(T,m);Ke.scale.set(ue+.03,Y+.03,Q+.03),me.add(Ue,Ke),Ce.add(me)};ze(Le,ne+0,pe,.062,.062,.06,0),ze(Le+.09,ne-.12,pe-.05,.05,.14,.022,.65),ze(Le-.03,ne-.15,pe-.08,.046,.13,.022,-.2)}if(n.ears>0)for(let X of[-1,1]){let j=n.ears,Ce=new R(X*n.headW*.485,-n.headH*.04,.02),ne=new de(T,U);ne.position.copy(Ce),ne.scale.set(.045*j,.085*j,.035*j);let fe=new de(T,m);fe.position.copy(Ce).z-=.012,fe.scale.set(.045*j+.024,.085*j+.024,.035*j+.024),D.add(ne,fe)}let De=i.head?.swing??0;if(e.hairs)for(let X=0;X<e.hairs;X++){let j=(X-(e.hairs-1)/2)*.34,Ce=X%2?1:-1,ne=Math.sin(j)*.2*n.headW,fe=(n.headH/2-.01)*Math.cos(j*.9),be=.2+.1*Di(d,30+X);ns(D,_,[new R(ne,fe-.03,.05),new R(ne+Ce*.02,fe+be*.7,.05),new R(ne+Ce*(.1+.25*be)+De*.1,fe+be,.05),new R(ne+Ce*(.2+.5*be)+De*.2,fe+be*.55-Math.abs(De)*.03,.05)],.0125,e.hairsColor?cn(e.hairsColor):f)}if(e.earring){let X=e.earring,j=at("hoopG",()=>new Jt(.052,.015,8,20)),Ce=at("hoopGh",()=>new Jt(.052,.027,8,20)),ne=at(`hoop|${X.color??"#F2B92E"}|${u}`,()=>Gt({color:X.color??"#F2B92E",shade:[.8,.6,.46],bright:.12,rim:.16,paint:1,light:t.light})),fe=new R(X.side*n.headW*.468,-n.headH*.22-.008*Math.abs(De),.1),be=new de(j,ne),Le=new de(Ce,m);for(let pe of[be,Le])pe.position.copy(fe),pe.rotation.set(0,X.side*.5,.25*De),D.add(pe)}if(e.ponytail){let X=e.ponytail,j=X.az??-2.3,Ce=X.length??.44,ne=new R(Math.sin(j),0,Math.cos(j)),fe=new R(Math.cos(j),0,-Math.sin(j)),be=new R(n.headW*.455*Math.sin(j),-n.headH*.22,n.headW*.455*Math.cos(j)),Le=9,pe=be,ze=at(`braid|${X.color}|${u}`,()=>Gt({color:X.color,shade:[.6,.6,.78],bright:.14,rim:.22,paint:1,light:t.light})),Ae=at(`braidB|${X.band}|${u}`,()=>Gt({color:X.band,shade:[.7,.58,.64],bright:.04,rim:.1,paint:1,light:t.light})),je=ue=>be.clone().addScaledVector(ne,.035+.03*Math.sin(Math.PI*Math.min(1,ue*1.6))).addScaledVector(fe,De*.26*ue*ue).add(new R(0,-.03-Ce*ue+.05*Math.abs(De)*ue*ue,0));for(let ue=0;ue<Le;ue++){let Y=ue/(Le-1),Q=.036-.014*Y,_e=je(Y).addScaledVector(fe,(ue%2?1:-1)*.011*(1-Y)),me=new de(T,ze);me.position.copy(_e),me.scale.set(Q,Q*1.5,Q);let Ue=new de(T,m);Ue.position.copy(_e),Ue.scale.set(Q+.02,Q*1.5+.02,Q+.02),D.add(me,Ue),pe=_e}let H=je(.04);for(let[ue,Y,Q,_e]of[[0,0,.03,.03],[-.06,.012,.045,.028],[.06,.012,.045,.028],[-.028,-.06,.016,.04],[.028,-.06,.016,.04]]){let me=H.clone().addScaledVector(fe,ue).addScaledVector(ne,.012).add(new R(0,Y,0)),Ue=new de(T,Ae);Ue.position.copy(me),Ue.scale.set(Q,_e,.022),Ue.lookAt(me.clone().add(ne));let Ke=new de(T,m);Ke.position.copy(me),Ke.scale.set(Q+.018,_e+.018,.04),Ke.quaternion.copy(Ue.quaternion),D.add(Ue,Ke)}a.userData.ponytail=pe.clone().multiplyScalar(F).applyQuaternion(D.quaternion).add(D.position)}if(i.face.patch){let X=i.face.patch,j=X.p*.285/2,Ce=(i.face.eyesY??0)-(X.raise??0)+.004,ne=.64*Math.max(-1,Math.min(1,X.p)),fe=[];for(let Le=0;Le<=16;Le++){let pe=2.05+(2*Math.PI-4.1)*Le/16,ze=.55,Ae=0;for(let je=0;je<3;je++)Ae=-(Ce+ne*(ze*Math.sin(pe)-j)),ze=.56*Math.sqrt(Math.max(.06,1-Ae/.53*(Ae/.53)));fe.push(new R(ze*Math.sin(pe),Ae,ze*Math.cos(pe)))}let be=new Yt(new qt(fe),32,.014,6,!1);c.push(be),D.add(new de(be,at("strap",()=>cn("#1F1A22"))))}a.add(D);let Je=Math.atan2(y.x,y.z),ce=O-Je;ce=Math.atan2(Math.sin(ce),Math.cos(ce));let L=Math.abs(ce),Ee=Math.sign(ce);if(L<2.6){let j=Math.PI/3,Ce=Math.PI/2,ne=L<=j?.5*Math.sin(L):L<=Ce?.433+.42*((L-j)/(Ce-j)):.853+.17*((L-Ce)/(Math.PI/4)),fe=Math.max(.3,1-.5*Math.min(1,L<=Math.PI/2?Math.sin(L):1+(L-Math.PI/2))),be=_f(i.face,Ee*ne/2,i.head?.faceY??0,fe,e.skin,e.mark,n);c.push(be);let Le=new xt({map:be,transparent:!0,toneMapped:!1,depthWrite:!1});c.push(Le);let pe=n.headW/2+.08,ze=Math.max(S-(N+pe),Math.min(.2,.6*F*(S-.52))),Ae=ze/S,je=Ca(n),H=new de(at(`gFace|${je}`,()=>new kt(je,je)),Le);H.position.copy(h.head).addScaledVector(y,S-ze),H.scale.setScalar(Ae);let ue=h.headAxis.clone().addScaledVector(y,-h.headAxis.dot(y)).normalize(),Y=new R().crossVectors(ue,y);if(H.quaternion.setFromRotationMatrix(new $e().makeBasis(Y,ue,y)),H.renderOrder=5,a.add(H),i.face.cigar&&(i.face.cigar.nose??0)>.01){let Q=i.face.cigar,_e=Q.nose,me=at("blobTex",()=>Ia()),Ue=H.position.clone().addScaledVector(Y,Ee*ne/2*Ae).addScaledVector(ue,-((i.face.eyesY??0)+(i.head?.faceY??0)+.125)*Ae);for(let Ke of[-1,1])for(let ct=0;ct<4;ct++){let Ve=((Q.t/16+ct/4)%1+1)%1,ut=new xt({map:me,color:"#F4F0EA",transparent:!0,opacity:.62*Math.min(1,Ve*6)*(1-Ve)*_e,depthWrite:!1,toneMapped:!1});c.push(ut);let rt=new de(at("gSmoke",()=>new kt(1,1)),ut);rt.position.copy(Ue).addScaledVector(Y,Ke*(.025+.2*Ve)*Ae).addScaledVector(ue,-(.02+.2*Ve-.16*Ve*Ve)*Ae),rt.scale.setScalar((.05+.17*Ve)*Ae),rt.quaternion.copy(H.quaternion),rt.renderOrder=7,a.add(rt);let Dn=new xt({map:me,color:"#7A7390",transparent:!0,opacity:.5*ut.opacity,depthWrite:!1,toneMapped:!1});c.push(Dn);let Lt=new de(rt.geometry,Dn);Lt.position.copy(rt.position),Lt.scale.copy(rt.scale).multiplyScalar(1.22),Lt.quaternion.copy(rt.quaternion),Lt.renderOrder=6,a.add(Lt)}}if(i.face.cigar){let Q=i.face.cigar,_e=gf(i.face,Ee*ne/2,i.head?.faceY??0,fe),me=new R(0,1,0).addScaledVector(y,-y.y).normalize(),Ue=H.position.clone().addScaledVector(Y,_e[0]*Ae).addScaledVector(ue,-_e[1]*Ae),Ke=at("blobTex",()=>Ia());for(let ct=0;ct<5;ct++){let Ve=((Q.t/34+ct/5)%1+1)%1,ut=new xt({map:Ke,color:"#F4F0EA",transparent:!0,opacity:.6*Math.min(1,Ve*7)*(1-Ve)*(Q.smoke??1),depthWrite:!1,toneMapped:!1});c.push(ut);let rt=new de(at("gSmoke",()=>new kt(1,1)),ut);rt.position.copy(Ue).addScaledVector(me,(.05+.75*Ve)*Ae).addScaledVector(Y,(.07*Math.sin(Ve*6+ct*2.1)+.12*Ve)*Ae),rt.scale.setScalar((.08+.22*Ve)*Ae),rt.quaternion.copy(H.quaternion),rt.renderOrder=7,a.add(rt);let Dn=new xt({map:Ke,color:"#7A7390",transparent:!0,opacity:.55*ut.opacity,depthWrite:!1,toneMapped:!1});c.push(Dn);let Lt=new de(rt.geometry,Dn);Lt.position.copy(rt.position),Lt.scale.copy(rt.scale).multiplyScalar(1.22),Lt.quaternion.copy(rt.quaternion),Lt.renderOrder=6,a.add(Lt)}}}let ye=t.ground??0,ge=at("blobTex",()=>Ia()),Me=at(`shadow|${t.shadow}|${t.shadowStrength}`,()=>new xt({map:ge,color:t.shadow??"#3A2018",transparent:!0,opacity:t.shadowStrength??.42,depthWrite:!1,toneMapped:!1})),Be=at("gPlane",()=>new kt(1,1).rotateX(-Math.PI/2)),Pe=(X,j,Ce,ne,fe)=>{let be=new de(Be,Me);be.position.set(X,ye+.004*fe,j),be.scale.set(Ce,1,ne),be.renderOrder=-2+fe,a.add(be)},I=-t.light[0],w=-t.light[2],W=Math.hypot(I,w)||1,ae=Math.max(0,i.hips[1]-ye),he=(h.ankleR.x+h.ankleL.x)/2*.5+i.hips[0]*.5,oe=(h.ankleR.z+h.ankleL.z)/2*.5+i.hips[2]*.5,Ne=t.shadowLength??1;if(Ne>1){let X=new de(Be,Me);X.position.set(he+I/W*.36*Ne,ye+.004,oe+w/W*.36*Ne),X.scale.set(1.05,1,1.1*Ne),X.rotation.y=Math.atan2(I,w),X.renderOrder=-1,a.add(X)}else Pe(he+I/W*.22,oe+w/W*.22,1.05+n.hipR*1.2-ae*.1,.8,1);for(let[X,j]of[[h.ankleR,h.toeR],[h.ankleL,h.toeL]]){let Ce=X.y-ye;Ce>.3||Pe((X.x+j.x)/2,(X.z+j.z)/2,.5*(1-Ce),.3*(1-Ce),2)}if(e.size&&e.size!==1){let X=Math.min(h.ankleR.y,h.ankleL.y,h.toeR.y,h.toeL.y)-r.stroke*1.1,j=e.size;a.scale.setScalar(j),a.position.set(i.hips[0]*(1-j),X*(1-j),i.hips[2]*(1-j)),a.userData.size={k:j,pivot:[i.hips[0],X,i.hips[2]]}}return La(a,t.site),a.userData.trash=c,a.userData.joints=h,a}function Pf(i){for(let e of i.userData.trash??[])e.dispose()}var za={closed:{w:.12,h:0},M:{w:.085,h:0},A:{w:.2,h:.17,teeth:1,tongue:1},E:{w:.24,h:.09,teeth:1},I:{w:.2,h:.055,teeth:1},O:{w:.12,h:.14,round:1},U:{w:.075,h:.08,round:1},L:{w:.16,h:.12,tongue:1},F:{w:.15,h:.04,teeth:1}};function by(i){let e=[],t=/([^aeiouy]*)([aeiouy]+)/g,n=i.toLowerCase(),s;for(;s=t.exec(n);){let r=s[1],a=s[2][0];e.push({vowel:a==="a"?"A":a==="e"?"E":a==="i"||a==="y"?"I":a==="o"?"O":"U",close:/[mbp]/.test(r)?"M":/[fv]/.test(r)?"F":/[lntd]/.test(r)?"L":void 0})}return e.length?e:[{vowel:"E"}]}function If(i,e){for(let t of e){if(i<t.f0||i>=t.f1)continue;let n=by(t.t),s=n.length,r=(t.f1-t.f0)/s,a=Math.min(s-1,Math.floor((i-t.f0)/r)),c=n[a],l=c.close&&r>=2&&i-(t.f0+a*r)<1?c.close:c.vowel;return{shape:l,mouth:za[l],talking:!0}}return{shape:"closed",mouth:za.closed,talking:!1}}var _t=(i,e=.75)=>new dt({color:i,roughness:e}),Va=()=>new xt({color:"#2a1a12",side:vt}),ht=(i,e,t=[0,0,0],n=[0,0,0],s=[1,1,1])=>{let r=new de(i,e);return r.position.set(...t),r.rotation.set(...n),r.scale.set(...s),r.castShadow=!0,r.receiveShadow=!0,r},Lf=(i,e,t)=>ht(new Yt(new qt(i),20,e,8),_t(t,.85)),Df={stripeA:"#0e857f",stripeB:"#f8eedf",bandana:"#f2b92e",dots:"#fff3e0",skin:"#fff6ec",skinShade:[.9,.87,.95],size:1,width:1,shape:{headW:1.02,headH:.98,jaw:.78,cheek:.08,square:.05,eyeSize:1.22,eyeSep:.3,eyeY:0,browW:1.2,mouthW:1.3,mouthY:.01,nose:0,ears:0,torso:1.02,chestR:.38,waistR:.3,bellyR:.32,bellyY:.3,hipR:.33,shoulderX:.33,hipX:.14,legLen:1.28,armLen:1.16,stroke:.038,hand:.09},clothes:[{t:"plain",color:"#0e857f"},{t:"panel",s0:.12,s1:.42,a:.34,color:"#f8eedf"},{t:"band",s0:.06,s1:.16,color:"#0a5f5a"},{t:"buttons",ang:.18,s0:.78,s1:1.02,n:2,r:.03,color:"#f8eedf"},{t:"buttons",ang:-.18,s0:.78,s1:1.02,n:2,r:.03,color:"#f8eedf"}],hat:null};function Sy(i){let e=yn(i,new R(0,0,1),Df.shape),t=new Xe,{head:n,front:s,right:r}=e,a=s.clone().multiplyScalar(-1),c=n.clone().add(new R(0,.34,0)).addScaledVector(a,.05);t.add(ht(new st(.52,24,14,0,Math.PI*2,0,Math.PI/2),_t("#f2b92e",.8),[c.x,c.y,c.z],[.18,i.turn,0],[1.02,.72,1.02])),t.add(ht(new st(.535,24,14,0,Math.PI*2,0,Math.PI/2),Va(),[c.x,c.y,c.z],[.18,i.turn,0],[1.02,.72,1.02]));let l=n.clone().addScaledVector(a,.62).add(new R(0,.3,0));t.add(ht(new et(.3,.34,.045,20),_t("#d99a16",.8),[l.x,l.y,l.z],[.35,i.turn,0],[1,1,1.25])),t.add(ht(new st(.07,12,8),_t("#d63a2a",.7),[c.x,c.y+.38,c.z]));let o=e.spine(.8).p,h=e.spine(.18).p,u=e.spine(.55).p.clone().addScaledVector(a,.48).addScaledVector(r,.3),d=new Xe;d.position.copy(u),d.rotation.y=i.turn,d.add(ht(new ke(.62,.78,.34),_t("#d63a2a",.85))),d.add(ht(new ke(.64,.3,.36),_t("#a82a1e",.85),[0,.26,0])),d.add(ht(new ke(.4,.34,.06),_t("#f2b92e",.8),[0,-.08,-.19])),d.add(ht(new ke(.65,.81,.37),Va())),t.add(d);for(let f of[1,-1])t.add(Lf([o.clone().addScaledVector(r,f*.3).addScaledVector(s,.3).add(new R(0,.22,0)),o.clone().addScaledVector(r,f*.36).addScaledVector(s,.42),h.clone().addScaledVector(r,f*.34).addScaledVector(s,.36).add(new R(0,.18,0))],.045,"#d63a2a"));return t}var Nf={stripeA:"#7a2434",stripeB:"#f3e3c2",bandana:"#f3e3c2",dots:"#fff3e0",skin:"#fff3e4",skinShade:[.9,.86,.94],size:1,width:1,shape:{headW:1.08,headH:.98,jaw:.95,cheek:.05,square:.7,eyeSize:1.05,eyeSep:.3,eyeY:0,browW:1.6,mouthW:1.1,mouthY:.02,nose:0,ears:0,mustacheColor:"#241611",torso:1.12,chestR:.46,waistR:.34,bellyR:.36,bellyY:.32,hipR:.36,shoulderX:.38,hipX:.15,legLen:1.36,armLen:1.22,stroke:.042,hand:.095},clothes:[{t:"plain",color:"#7a2434"},{t:"open",s0:.4,s1:1.32,a0:.16,a1:.42,inner:"#f3e3c2"},{t:"buttons",ang:.55,s0:.62,s1:1,n:3,r:.04,color:"#f2b92e"},{t:"buttons",ang:-.55,s0:.62,s1:1,n:3,r:.04,color:"#f2b92e"},{t:"band",s0:.16,s1:.32,color:"#f2b92e"}],hat:null,mark:{t:"mustache"}};function Ty(i){let e=yn(i,new R(0,0,1),Nf.shape),t=new Xe,{head:n,front:s,right:r}=e;for(let m=0;m<3;m++){let x=n.clone().add(new R(0,.3+m*.13,0)),p=.52-m*.05;t.add(ht(new Jt(p,.13,14,36),_t(m%2?"#e8d5ae":"#f7ecd2",.9),[x.x,x.y,x.z],[Math.PI/2-.12+m*.08,i.turn,(m-1)*.14],[1.04,1,.9]))}let a=n.clone().add(new R(0,.62,0));t.add(ht(new st(.34,20,14),_t("#f7ecd2",.9),[a.x,a.y,a.z],[0,i.turn,0],[1.1,.72,1])),t.add(ht(new st(.09,12,8),_t("#d63a2a",.6),[n.x+s.x*.5,n.y+.42,n.z+s.z*.5]));let c=n.clone().addScaledVector(r,.52).add(new R(0,.05,0));t.add(ht(new ke(.2,.62,.05),_t("#e8d5ae",.9),[c.x,c.y-.2,c.z],[.1,i.turn,.16]));let l=e.handR,o=new R(l.x+r.x*.22,.02,l.z+s.z*.1),h=l.clone().add(new R(0,.55,0)),u=h.clone().sub(o),d=u.length(),f=ht(new et(.045,.055,d,10),_t("#8a5a2b",.85));f.position.copy(o.clone().add(h).multiplyScalar(.5)),f.quaternion.setFromUnitVectors(new R(0,1,0),u.normalize()),t.add(f),t.add(ht(new st(.085,12,8),_t("#f2b92e",.4),[h.x,h.y,h.z]));for(let m of[.32,.62]){let x=o.clone().lerp(h,m);t.add(ht(new Jt(.06,.018,8,16),_t("#5d3d1c",.85),[x.x,x.y,x.z],[Math.PI/2,0,0]))}return t}var Uf={stripeA:"#23202a",stripeB:"#d63a2a",bandana:"#23202a",dots:"#fff3e0",skin:"#fff6ec",skinShade:[.9,.87,.95],size:1,width:1,shape:{headW:.86,headH:1.12,jaw:.55,cheek:.01,square:.15,eyeSize:1.1,eyeSep:.27,eyeY:0,browW:1.3,mouthW:1.22,mouthY:.02,nose:0,ears:0,torso:1.16,chestR:.34,waistR:.25,bellyR:.27,bellyY:.3,hipR:.29,shoulderX:.3,hipX:.13,legLen:1.52,armLen:1.28,stroke:.034,hand:.085},clothes:[{t:"plain",color:"#23202a"},{t:"open",s0:.36,s1:1.36,a0:.14,a1:.36,inner:"#d63a2a"},{t:"band",s0:.14,s1:.28,color:"#3d3848"},{t:"buttons",ang:.5,s0:.66,s1:.98,n:2,r:.035,color:"#c9ccd6"},{t:"buttons",ang:-.5,s0:.66,s1:.98,n:2,r:.035,color:"#c9ccd6"}],hat:null,hair:{color:"#17121c",theta:.35,amp:.03,spikes:4,tufts:1,vol:.01}},wy={pend:[0,0]};function Ay(i,e=wy){let t=yn(i,new R(0,0,1),Uf.shape),n=new Xe,{head:s,front:r,right:a}=t,c=r.clone().multiplyScalar(-1);for(let m=0;m<9;m++){let x=m/8,p=(x-.5)*1.85,g=s.clone().addScaledVector(r,Math.sin(p)*.44).add(new R(0,Math.cos(p)*.54+.08,0));n.add(ht(new ke(.21,.16,.3),_t("#17121c",.85),[g.x,g.y+.02,g.z],[Math.sin(p)*.6,i.turn,0]));let M=.44-Math.abs(x-.5)*.3;n.add(ht(new nn(.15,M,8),_t("#17121c",.85),[g.x,g.y+M/2+.02,g.z],[Math.sin(p)*.5,i.turn,0],[.78,1,1.55]))}let l=s.y+.44;for(let m of[1,-1]){let x=s.clone().addScaledVector(a,m*.2).addScaledVector(r,.54);n.add(ht(new ke(.34,.22,.05),_t("#17121c",.35),[x.x,l,x.z],[-.25,i.turn,0])),n.add(ht(new ke(.2,.05,.055),_t("#7fc4e8",.25),[x.x,l+.045,x.z+r.z*.01],[-.25,i.turn,0]))}let o=s.clone().addScaledVector(r,.56);n.add(ht(new ke(.14,.045,.05),_t("#17121c",.4),[o.x,l+.03,o.z],[-.25,i.turn,0]));let h=t.spine(.92).p,u=t.spine(.72).p,d=[];for(let m=0;m<=10;m++){let x=m/10,p=(x-.5)*Math.PI,g=Math.cos(p);d.push(h.clone().addScaledVector(a,Math.sin(p)*.3+e.pend[0]*g).addScaledVector(r,.3+Math.cos(p)*.1).add(new R(0,-.06-Math.cos(p)*.3+e.pend[1]*g,0)))}n.add(Lf(d,.022,"#c9ccd6"));let f=u.clone().addScaledVector(r,.42).addScaledVector(a,e.pend[0]).add(new R(0,.02+e.pend[1],0));return n.add(ht(new et(.09,.09,.035,18),_t("#e8eaf2",.3),[f.x,f.y,f.z],[Math.PI/2,i.turn,0])),n}var Ff={stripeA:"#f3e3c2",stripeB:"#2e7d4f",bandana:"#6b4a2f",dots:"#fff3e0",skin:"#fff8ef",skinShade:[.91,.88,.95],size:1,width:1,shape:{headW:.92,headH:1.02,jaw:.62,cheek:.03,square:.05,eyeSize:1.15,eyeSep:.29,eyeY:0,browW:1,mouthW:1,mouthY:.01,nose:0,ears:0,blush:.35,torso:1.06,chestR:.32,waistR:.27,bellyR:.29,bellyY:.3,hipR:.31,shoulderX:.29,hipX:.13,legLen:1.34,armLen:1.14,stroke:.032,hand:.082},clothes:[{t:"stripes",a:"#f3e3c2",b:"#2e7d4f"},{t:"band",s0:.1,s1:.22,color:"#2e7d4f"}],hat:null};function Ry(i){let e=yn(i,new R(0,0,1),Ff.shape),t=new Xe,{head:n,front:s,right:r}=e,a=n.clone().add(new R(0,.42,0)).addScaledVector(s,.04);t.add(ht(new st(.5,24,14),_t("#6b4a2f",.9),[a.x,a.y,a.z],[.1,i.turn,.05],[1.02,.42,1.02])),t.add(ht(new st(.515,24,14),Va(),[a.x,a.y,a.z],[.1,i.turn,.05],[1.02,.42,1.02]));let c=n.clone().addScaledVector(s,.55).add(new R(0,.36,0));t.add(ht(new et(.26,.3,.04,20),_t("#54381f",.9),[c.x,c.y,c.z],[.22,i.turn,0],[1.15,1,.9])),t.add(ht(new st(.06,12,8),_t("#54381f",.9),[a.x,a.y+.2,a.z]));for(let u of[1,-1]){let d=n.clone().addScaledVector(r,u*.16).addScaledVector(s,.7).add(new R(0,.06,0));t.add(ht(new Jt(.16,.03,10,28),_t("#3a2a1c",.5),[d.x,d.y,d.z],[0,i.turn,0]));let f=d.clone().addScaledVector(r,u*.16);t.add(ht(new ke(.04,.03,.4),_t("#3a2a1c",.5),[f.x,f.y+.05,f.z-s.z*.18],[0,i.turn,0]))}let l=n.clone().addScaledVector(s,.71).add(new R(0,.1,0));t.add(ht(new ke(.12,.03,.03),_t("#3a2a1c",.5),[l.x,l.y,l.z],[0,i.turn,0]));let o=e.handR,h=new Xe;return h.position.copy(o.clone().addScaledVector(s,.04).addScaledVector(r,-.08).add(new R(0,.1,0))),h.rotation.set(-.15,i.turn+.25,.1),h.add(ht(new ke(.44,.56,.09),_t("#2e7d4f",.8))),h.add(ht(new ke(.4,.52,.1),_t("#fff8ec",.9),[.02,0,.012])),h.add(ht(new ke(.3,.1,.105),_t("#f2b92e",.7),[.02,.14,.014])),h.add(ht(new ke(.46,.58,.11),Va())),t.add(h),t}var Hf=[{n:2,name:"KABIR",age:20,style:Df,face:{eyes:"arc",mouth:"laugh",mouthOpen:.85,mouthScale:1.25,brows:{ang:.2,height:.06},eyesY:.01},look:"Sporty \u2014 peeli ulti topi, teal hoodie, laal backpack, gol sar, badi hasi",buildExtras:Sy,handR:[.58,.46,.3],handL:[-.92,1.42,.42],finger:!0},{n:3,name:"VEER",age:25,style:Nf,face:{eyes:"moon",lid:.4,mouth:"teeth",mouthScale:1.1,mouthTilt:-.06,brows:{ang:.1,height:.03},eyesY:.01},look:"Desi strong \u2014 safed pagdi, moonchh, maroon kurta-cream vest, chaukor jabda, lathi grip",buildExtras:Ty,handR:[.72,1.02,.4],handL:[-1,1.3,.42],finger:!0},{n:4,name:"ZAID",age:23,style:Uf,face:{eyes:"moon",lid:.42,mouth:"smirk",mouthScale:1.45,mouthTilt:-.14,brows:{ang:.26,height:.07},eyesY:.01},look:"Cool \u2014 mohawk, kaali jacket-laal tee, chaandi chain, chashma maathe par, lamba patla",buildExtras:Ay,handR:[.56,.42,.3],handL:[-1.04,1.36,.42],finger:!0},{n:5,name:"RIHAN",age:21,style:Ff,face:{eyes:"O",mouth:"smile",mouthScale:1.08,brows:{ang:.14,height:.04},eyesY:.01},look:"Smart gentle \u2014 gola chashma, brown flat cap, cream-hari dhari sweater, kitaab grip",buildExtras:Ry,handR:[.44,.74,.52],handL:[-.96,1.3,.42],finger:!0}];var Ga=Hf[2];var kn={smug:{eyes:"moon",lid:.42,mouth:"smirk",mouthScale:1.45,mouthTilt:-.14,brows:{ang:.26,height:.07},eyesY:.01},smile:{eyes:"O",mouth:"smile",mouthScale:1.3,brows:{ang:.08,height:.02},eyesY:.01},grin:{eyes:"arc",mouth:"teeth",mouthScale:1.4,brows:{ang:.16,height:.05},eyesY:.01},laugh:{eyes:"arc",mouth:"laugh",mouthOpen:.95,mouthScale:1.32,brows:{ang:.2,height:.06},eyesY:.01},laugh2:{eyes:"chevron",mouth:"laugh",mouthOpen:.8,mouthScale:1.26,brows:{ang:.12,height:.03},eyesY:.01},shock:{eyes:"O",mouth:"o",mouthOpen:.95,brows:{ang:.32,height:.1},eyesY:.01},angry:{eyes:"moon",lid:.55,mouth:"teeth",mouthScale:1.22,brows:{ang:-.34,height:-.01},eyesY:.015},sad:{eyes:"moon",lid:.3,mouth:"wavy",mouthScale:1.1,mouthTilt:.08,brows:{ang:.3,height:.05},eyesY:.03},wink:{eyes:"moon",lid:.5,blink:.62,mouth:"smirk",mouthScale:1.35,mouthTilt:-.12,brows:{ang:.26,height:.08},eyesY:.01},talk:{eyes:"O",mouth:"talk",talk:za.A,brows:{ang:.1,height:.03},eyesY:.01}};var Wa=i=>Math.min(1,Math.max(0,i)),Ui=(i,e,t)=>i+(e-i)*t,Xr=i=>i*i*(3-2*i),Cy=(i,e,t)=>Xr(Wa((i-e)/(t-e))),Ks=(i,e,t,n,s)=>i<e?0:i<e+t?Xr((i-e)/t):i<e+t+n?1:i<e+t+n+s?1-Xr((i-e-t-n)/s):0;var Py=88,Tv=Py+8,ui={from:[-1.3,-.6],to:[-.28,.32],f0:0,f1:30,step:10.6},Ni={from:ui.to,to:[.6,.46],f0:72,f1:88,step:8},En={from:Ni.to,to:[.74,.48],f0:88,f1:97};function Of(i,e,t,n,s,r,a=.16){let c=[e[0]-i[0],e[1]-i[1]],l=Math.hypot(c[0],c[1]),o=c[0]/l,h=c[1]/l,u=-h,d=o,f=Wa((r-t)/(n-t)),m=[Ui(i[0],e[0],f),Ui(i[1],e[1],f)],x=l/((n-t)/s),p=M=>{let v=(r-t)/s+(M>0?0:1),_=Math.floor(v/2),A=v-_*2,b=M>0?_*2:_*2-1,E=S=>{let N=Math.max(-x*.5,Math.min(l,(S+.5)*x));return[i[0]+o*N+u*M*.11,i[1]+h*N+d*M*.11]};if(A<1){let S=E(b);return[S[0],0,S[1]]}let T=A-1,P=E(b),y=E(b+2);return[Ui(P[0],y[0],Xr(T)),Math.sin(T*Math.PI)*a,Ui(P[1],y[1],Xr(T))]},g=r>=t&&r<n?Math.sin((r-t)/s*Math.PI*2)*.045:0;return{body:m,feet:{R:p(1),L:p(-1)},bobD:g,stride:x}}function Bf(i){if(i<ui.f1){let t=Of(ui.from,ui.to,ui.f0,ui.f1,ui.step,i);return{x:t.body[0],z:t.body[1],bobD:t.bobD,feet:t.feet,moving:1}}if(i<Ni.f0)return{x:ui.to[0],z:ui.to[1],bobD:0,moving:0};if(i<Ni.f1){let t=Of(Ni.from,Ni.to,Ni.f0,Ni.f1,Ni.step,i,.2);return{x:t.body[0],z:t.body[1],bobD:t.bobD*1.3,feet:t.feet,moving:1.6}}if(i<En.f1){let t=1-Math.pow(1-Wa((i-En.f0)/(En.f1-En.f0)),2);return{x:Ui(En.from[0],En.to[0],t),z:Ui(En.from[1],En.to[1],t),bobD:-.03*Math.sin(Wa((i-En.f0)/(En.f1-En.f0))*Math.PI),moving:.6}}let e=Cy(i,108,126);return{x:Ui(En.to[0],.42,e),z:Ui(En.to[1],.52,e),bobD:0,moving:0}}function Iy(){let i=[],e=0,t=0,n=0,s=0,r=0,a=0,c=0,l=0,o=Bf(0),h=0;for(let u=0;u<150;u++){let d=Bf(u),f=(d.x-o.x)*30,m=(d.z-o.z)*30,x=Ks(u,54,3,15,6),p=Math.max(-.42,Math.min(.42,-f*.26))+x*.14*Math.sin(u*.5),g=Math.min(.3,Math.abs(f)*.1)+x*.09*Math.abs(Math.sin(u*.55));n+=(p-e)*.16-n*.22,e+=n,s+=(g-t)*.14-s*.24,t+=s;let M=(d.bobD-h)*30;a+=(-M*.05-r)*.2-a*.26,r+=a,l+=(-f*.22-c)*.15-l*.24,c+=l,i.push({scarf:[Math.max(-.5,Math.min(.5,e)),Math.max(-.1,Math.min(.42,t))],bagDy:r,bagRot:c}),o=d,h=d.bobD}return i}var wv=Iy();var qr={totalFrames:2319,lines:[{line:1,start_frame:0,end_frame:153,start:0,end:4.45,window_end:5.1,script:"If you plant a tree beside an empty road, cars will steer right into it.",text:"If you plant a tree beside an empty road, cars will steer right into it.",source_file:"lines/line01.wav",tts_speed:118,raw_duration:4.931,pause_cap_s:.12,atempo_factor:1,duration:4.45},{line:2,start_frame:153,end_frame:341,start:5.1,end:11.12,window_end:11.367,script:"You see, the road runs dead straight for miles, and the only thing beside it is this one tree.",text:"You see, the road runs dead straight for miles, and the only thing beside it is this one tree.",source_file:"lines/line02.wav",tts_speed:118,raw_duration:6.354,pause_cap_s:.12,atempo_factor:1,duration:6.02},{line:3,start_frame:341,end_frame:435,start:11.367,end:13.977,window_end:14.5,script:"But somehow, somebody hits it every week.",text:"But somehow, somebody hits it every week.",source_file:"lines/line03.wav",tts_speed:118,raw_duration:2.829,pause_cap_s:.12,atempo_factor:1,duration:2.61},{line:4,start_frame:435,end_frame:596,start:14.5,end:19.43,window_end:19.867,script:"So, the town nails a giant flashing arrow to it so nobody can miss it.",text:"So, the town nails a giant flashing arrow to it so nobody can miss it.",source_file:"lines/line04.wav",tts_speed:118,raw_duration:5.168,pause_cap_s:.12,atempo_factor:1,duration:4.93},{line:5,start_frame:596,end_frame:678,start:19.867,end:21.967,window_end:22.6,script:"Yet the crash is double.",text:"Yet the crash is double.",source_file:"lines/line05.wav",tts_speed:118,raw_duration:2.219,pause_cap_s:.12,atempo_factor:1,duration:2.1},{line:6,start_frame:678,end_frame:870,start:22.6,end:28.58,window_end:29,script:"The tow truck guy starts parking out there with a lawn chair, and he's never made more money in his life.",text:"The tow truck guy starts parking out there with a lawn chair, and he's never made more money in his life.",source_file:"lines/line06.wav",tts_speed:118,raw_duration:6.253,pause_cap_s:.12,atempo_factor:1,duration:5.98},{line:7,start_frame:870,end_frame:982,start:29,end:32.51,window_end:32.733,script:"Eventually, the sheriff drives out to see what's going on.",text:"Eventually, the sheriff drives out to see what's going on.",source_file:"lines/line07.wav",tts_speed:118,raw_duration:3.642,pause_cap_s:.12,atempo_factor:1,duration:3.51},{line:8,start_frame:982,end_frame:1160,start:32.733,end:38.023,window_end:38.667,script:"He goes 15 miles an hour with both hands on the wheel and slams right into it.",text:"He goes 15 miles an hour with both hands on the wheel and slams right into it.",source_file:"lines/line08.wav",tts_speed:118,raw_duration:5.439,pause_cap_s:.12,atempo_factor:1,duration:5.29},{line:9,start_frame:1160,end_frame:1420,start:38.667,end:46.587,window_end:47.333,script:"He climbs out furious, grabs an axe off the tow truck, and chops the thing down, while the tow truck guy watches his whole business fall over.",text:"He climbs out furious, grabs an axe off the tow truck, and chops the thing down, while the tow truck guy watches his whole business fall over.",source_file:"lines/line09.wav",tts_speed:118,raw_duration:8.049,pause_cap_s:.12,atempo_factor:1,duration:7.92},{line:10,start_frame:1420,end_frame:1659,start:47.333,end:54.573,window_end:55.3,script:"The second his cruiser's fixed, the sheriff drives back out to enjoy his nice empty road and plows straight into the stump.",text:"The second his cruiser's fixed, the sheriff drives back out to enjoy his nice empty road and plows straight into the stump.",source_file:"lines/line10.wav",tts_speed:118,raw_duration:7.371,pause_cap_s:.12,atempo_factor:1,duration:7.24},{line:11,start_frame:1659,end_frame:1736,start:55.3,end:57.64,window_end:57.867,script:"So, how does this keep happening?",text:"So, how does this keep happening?",source_file:"lines/line11.wav",tts_speed:118,raw_duration:2.558,pause_cap_s:.12,atempo_factor:1,duration:2.34},{line:12,start_frame:1736,end_frame:1823,start:57.867,end:60.337,window_end:60.767,script:"Well, it's called target fixation.",text:"Well, it's called target fixation.",source_file:"lines/line12.wav",tts_speed:118,raw_duration:2.591,pause_cap_s:.12,atempo_factor:1,duration:2.47},{line:13,start_frame:1823,end_frame:2134,start:60.767,end:70.897,window_end:71.133,script:"After miles of nothing, that tree sticks out like a lighthouse, especially with a giant flashing arrow pointing at it, so every driver's eyes lock onto it and won't let go.",text:"After miles of nothing, that tree sticks out like a lighthouse, especially with a giant flashing arrow pointing at it, so every driver's eyes lock onto it and won't let go.",source_file:"lines/line13.wav",tts_speed:118,raw_duration:10.286,pause_cap_s:.12,atempo_factor:1,duration:10.13},{line:14,start_frame:2134,end_frame:2304,start:71.133,end:76.553,window_end:76.8,script:"And while they stare, their hands slowly turn the wheel toward it, even when it's just a stump.",text:"And while they stare, their hands slowly turn the wheel toward it, even when it's just a stump.",source_file:"lines/line14.wav",tts_speed:118,raw_duration:5.744,pause_cap_s:.12,atempo_factor:1,duration:5.42}],words:[{t:"if",f0:0,f1:6},{t:"you",f0:6,f1:17},{t:"plant",f0:17,f1:23},{t:"a",f0:23,f1:28},{t:"tree",f0:28,f1:40},{t:"beside",f0:40,f1:60},{t:"an",f0:60,f1:65},{t:"empty",f0:65,f1:75},{t:"road",f0:75,f1:86},{t:"cars",f0:86,f1:92},{t:"will",f0:92,f1:98},{t:"steer",f0:98,f1:109},{t:"right",f0:109,f1:115},{t:"into",f0:115,f1:126},{t:"it",f0:126,f1:132},{t:"you",f0:153,f1:164},{t:"see",f0:164,f1:179},{t:"the",f0:179,f1:185},{t:"road",f0:185,f1:199},{t:"runs",f0:199,f1:204},{t:"dead",f0:204,f1:215},{t:"straight",f0:215,f1:226},{t:"for",f0:226,f1:231},{t:"miles",f0:231,f1:242},{t:"and",f0:242,f1:248},{t:"the",f0:248,f1:261},{t:"only",f0:261,f1:266},{t:"thing",f0:266,f1:272},{t:"beside",f0:272,f1:288},{t:"it",f0:288,f1:297},{t:"is",f0:297,f1:302},{t:"this",f0:302,f1:308},{t:"one",f0:308,f1:319},{t:"tree",f0:319,f1:330},{t:"but",f0:341,f1:346},{t:"somehow",f0:346,f1:367},{t:"somebody",f0:367,f1:383},{t:"hits",f0:383,f1:388},{t:"it",f0:388,f1:397},{t:"every",f0:397,f1:407},{t:"week",f0:407,f1:418},{t:"so",f0:435,f1:442},{t:"the",f0:442,f1:454},{t:"town",f0:454,f1:461},{t:"nails",f0:461,f1:474},{t:"a",f0:474,f1:481},{t:"giant",f0:481,f1:494},{t:"flashing",f0:494,f1:511},{t:"arrow",f0:511,f1:525},{t:"to",f0:525,f1:531},{t:"it",f0:531,f1:538},{t:"so",f0:538,f1:545},{t:"nobody",f0:545,f1:561},{t:"can",f0:561,f1:568},{t:"miss",f0:568,f1:574},{t:"it",f0:574,f1:581},{t:"yet",f0:596,f1:604},{t:"the",f0:604,f1:614},{t:"crash",f0:614,f1:621},{t:"is",f0:621,f1:629},{t:"double",f0:629,f1:657},{t:"the",f0:678,f1:683},{t:"tow",f0:683,f1:689},{t:"truck",f0:689,f1:697},{t:"guy",f0:697,f1:702},{t:"starts",f0:702,f1:710},{t:"parking",f0:710,f1:723},{t:"out",f0:723,f1:734},{t:"there",f0:734,f1:745},{t:"with",f0:745,f1:750},{t:"a",f0:750,f1:756},{t:"lawn",f0:756,f1:761},{t:"chair",f0:761,f1:779},{t:"and",f0:779,f1:785},{t:"he's",f0:785,f1:790},{t:"never",f0:790,f1:801},{t:"made",f0:801,f1:812},{t:"more",f0:812,f1:823},{t:"money",f0:823,f1:834},{t:"in",f0:834,f1:839},{t:"his",f0:839,f1:845},{t:"life",f0:845,f1:856},{t:"eventually",f0:870,f1:898},{t:"the",f0:898,f1:903},{t:"sheriff",f0:903,f1:914},{t:"drives",f0:914,f1:925},{t:"out",f0:925,f1:936},{t:"to",f0:936,f1:941},{t:"see",f0:941,f1:952},{t:"what's",f0:952,f1:958},{t:"going",f0:958,f1:968},{t:"on",f0:968,f1:974},{t:"he",f0:982,f1:989},{t:"goes",f0:989,f1:1008},{t:"15",f0:1008,f1:1014},{t:"miles",f0:1014,f1:1027},{t:"an",f0:1027,f1:1033},{t:"hour",f0:1033,f1:1051},{t:"with",f0:1051,f1:1058},{t:"both",f0:1058,f1:1064},{t:"hands",f0:1064,f1:1071},{t:"on",f0:1071,f1:1077},{t:"the",f0:1077,f1:1088},{t:"wheel",f0:1088,f1:1101},{t:"and",f0:1101,f1:1107},{t:"slams",f0:1107,f1:1113},{t:"right",f0:1113,f1:1120},{t:"into",f0:1120,f1:1133},{t:"it",f0:1133,f1:1139},{t:"he",f0:1160,f1:1166},{t:"climbs",f0:1166,f1:1171},{t:"out",f0:1171,f1:1185},{t:"furious",f0:1185,f1:1211},{t:"grabs",f0:1211,f1:1217},{t:"an",f0:1217,f1:1222},{t:"axe",f0:1222,f1:1234},{t:"off",f0:1234,f1:1239},{t:"the",f0:1239,f1:1245},{t:"tow",f0:1245,f1:1250},{t:"truck",f0:1250,f1:1262},{t:"and",f0:1262,f1:1270},{t:"chops",f0:1270,f1:1275},{t:"the",f0:1275,f1:1281},{t:"thing",f0:1281,f1:1286},{t:"down",f0:1286,f1:1292},{t:"while",f0:1292,f1:1310},{t:"the",f0:1310,f1:1316},{t:"tow",f0:1316,f1:1321},{t:"truck",f0:1321,f1:1327},{t:"guy",f0:1327,f1:1332},{t:"watches",f0:1332,f1:1343},{t:"his",f0:1343,f1:1349},{t:"whole",f0:1349,f1:1360},{t:"business",f0:1360,f1:1379},{t:"fall",f0:1379,f1:1385},{t:"over",f0:1385,f1:1396},{t:"the",f0:1420,f1:1426},{t:"second",f0:1426,f1:1438},{t:"his",f0:1438,f1:1444},{t:"cruiser's",f0:1444,f1:1461},{t:"fixed",f0:1461,f1:1473},{t:"the",f0:1473,f1:1483},{t:"sheriff",f0:1483,f1:1495},{t:"drives",f0:1495,f1:1506},{t:"back",f0:1506,f1:1512},{t:"out",f0:1512,f1:1524},{t:"to",f0:1524,f1:1530},{t:"enjoy",f0:1530,f1:1541},{t:"his",f0:1541,f1:1547},{t:"nice",f0:1547,f1:1562},{t:"empty",f0:1562,f1:1568},{t:"road",f0:1568,f1:1589},{t:"and",f0:1589,f1:1595},{t:"plows",f0:1595,f1:1600},{t:"straight",f0:1600,f1:1612},{t:"into",f0:1612,f1:1624},{t:"the",f0:1624,f1:1630},{t:"stump",f0:1630,f1:1635},{t:"so",f0:1659,f1:1665},{t:"how",f0:1665,f1:1675},{t:"does",f0:1675,f1:1687},{t:"this",f0:1687,f1:1694},{t:"keep",f0:1694,f1:1709},{t:"happening",f0:1709,f1:1728},{t:"well",f0:1736,f1:1743},{t:"it's",f0:1743,f1:1752},{t:"called",f0:1752,f1:1765},{t:"target",f0:1765,f1:1782},{t:"fixation",f0:1782,f1:1808},{t:"after",f0:1823,f1:1833},{t:"miles",f0:1833,f1:1843},{t:"of",f0:1843,f1:1848},{t:"nothing",f0:1848,f1:1859},{t:"that",f0:1859,f1:1864},{t:"tree",f0:1864,f1:1884},{t:"sticks",f0:1884,f1:1889},{t:"out",f0:1889,f1:1899},{t:"like",f0:1899,f1:1909},{t:"a",f0:1909,f1:1914},{t:"lighthouse",f0:1914,f1:1940},{t:"especially",f0:1940,f1:1963},{t:"with",f0:1963,f1:1968},{t:"a",f0:1968,f1:1975},{t:"giant",f0:1975,f1:1985},{t:"flashing",f0:1985,f1:1995},{t:"arrow",f0:1995,f1:2005},{t:"pointing",f0:2005,f1:2021},{t:"at",f0:2021,f1:2031},{t:"it",f0:2031,f1:2041},{t:"so",f0:2041,f1:2046},{t:"every",f0:2046,f1:2057},{t:"driver's",f0:2057,f1:2067},{t:"eyes",f0:2067,f1:2077},{t:"lock",f0:2077,f1:2082},{t:"onto",f0:2082,f1:2097},{t:"it",f0:2097,f1:2102},{t:"and",f0:2102,f1:2107},{t:"won't",f0:2107,f1:2113},{t:"let",f0:2113,f1:2120},{t:"go",f0:2120,f1:2125},{t:"and",f0:2134,f1:2140},{t:"while",f0:2140,f1:2152},{t:"they",f0:2152,f1:2158},{t:"stare",f0:2158,f1:2177},{t:"their",f0:2177,f1:2189},{t:"hands",f0:2189,f1:2195},{t:"slowly",f0:2195,f1:2201},{t:"turn",f0:2201,f1:2207},{t:"the",f0:2207,f1:2213},{t:"wheel",f0:2213,f1:2225},{t:"toward",f0:2225,f1:2237},{t:"it",f0:2237,f1:2250},{t:"even",f0:2250,f1:2262},{t:"when",f0:2262,f1:2271},{t:"it's",f0:2271,f1:2277},{t:"just",f0:2277,f1:2283},{t:"a",f0:2283,f1:2289},{t:"stump",f0:2289,f1:2295}],captions:[{f0:0,f1:64,text:"PLANT A TREE BY"},{f0:65,f1:152,text:"AN EMPTY ROAD..."},{f0:153,f1:241,text:"DEAD STRAIGHT"},{f0:242,f1:340,text:"FOR MILES"},{f0:341,f1:382,text:"SOMEBODY HITS IT"},{f0:383,f1:434,text:"EVERY WEEK"},{f0:435,f1:510,text:"A GIANT FLASHING"},{f0:511,f1:595,text:"ARROW ON IT"},{f0:596,f1:613,text:"YET THE CRASH"},{f0:614,f1:677,text:"IS DOUBLE"},{f0:678,f1:755,text:"TOW TRUCK GUY"},{f0:756,f1:869,text:"MAKES A FORTUNE"},{f0:870,f1:935,text:"THE SHERIFF DRIVES"},{f0:936,f1:981,text:"OUT TO SEE"},{f0:982,f1:1063,text:"15 MILES AN HOUR..."},{f0:1064,f1:1159,text:"SLAMS INTO IT"},{f0:1160,f1:1274,text:"HE GRABS AN AXE"},{f0:1275,f1:1419,text:"AND CHOPS IT DOWN"},{f0:1420,f1:1529,text:"BACK OUT HE GOES..."},{f0:1530,f1:1658,text:"INTO THE STUMP"},{f0:1659,f1:1686,text:"HOW DOES THIS"},{f0:1687,f1:1735,text:"KEEP HAPPENING?"},{f0:1736,f1:1751,text:"TARGET"},{f0:1752,f1:1822,text:"FIXATION"},{f0:1823,f1:1984,text:"EYES LOCK ONTO IT"},{f0:1985,f1:2133,text:"AND WON'T LET GO"},{f0:2134,f1:2212,text:"HANDS TURN THE WHEEL"},{f0:2213,f1:2318,text:"TOWARD IT"}]};var ss=qr.totalFrames,Yr=qr.words,$r=qr.captions,Kr=qr.lines,J=i=>Kr[Math.min(Math.max(i-1,0),Kr.length-1)].start_frame,bt=i=>Kr[Math.min(Math.max(i-1,0),Kr.length-1)].end_frame,zf=.55,Ln=i=>i/zf,Zr=i=>Math.min(1,Math.max(0,i)),At=(i,e,t)=>i+(e-i)*t,zn=(i,e,t)=>{let n=Zr((i-e)/Math.max(1,t-e));return n*n*(3-2*n)};var Xa=i=>(globalThis.__ZR_ASSET_BASE||"/public/zaid_ricks/")+i,Mn=new R(3.4,0,0),Vf=Ga.style.shape;function tu(i,e,t){return{...Ga.style,...i,shape:{...Vf,stroke:.058,hand:.115,...e},clothes:t,hair:void 0}}var Gf=tu({stripeA:"#8a6d3b",stripeB:"#5d4a26"},{headW:.98,headH:1,jaw:.85,square:.55,chestR:.42,waistR:.34,bellyR:.38,legLen:1.42,torso:1.1,mustacheColor:"#3a2a1a"},[{t:"plain",color:"#8a6d3b"},{t:"panel",s0:.3,s1:1.25,a:.12,color:"#6e562c"},{t:"band",s0:.12,s1:.26,color:"#3a2c18"},{t:"buttons",ang:.4,s0:.7,s1:1.05,n:2,r:.045,color:"#f2b92e"}]),Wf=tu({stripeA:"#e86a17",stripeB:"#2c3a5e"},{headW:1.02,headH:.96,jaw:.7,chestR:.4,waistR:.36,bellyR:.44,bellyY:.26,legLen:1.3,torso:1.04},[{t:"plain",color:"#2c3a5e"},{t:"panel",s0:.25,s1:1.3,a:.3,color:"#e86a17"},{t:"band",s0:.12,s1:.24,color:"#1c2438"}]),Xf=tu({stripeA:"#0e857f",stripeB:"#f8eedf"},{headW:.94,headH:1.02,jaw:.65,chestR:.36,waistR:.29,legLen:1.4,torso:1.08},[{t:"plain",color:"#0e857f"},{t:"band",s0:.12,s1:.24,color:"#0a5f5a"}]),Fe=(i,e=.8)=>new dt({color:i,roughness:e});var Se=(i,e,t=[0,0,0],n=[0,0,0],s=[1,1,1])=>{let r=new de(i,e);return r.position.set(...t),r.rotation.set(...n),r.scale.set(...s),r.castShadow=!0,r.receiveShadow=!0,r};function Dy(i){let e=yn(i,new R(0,0,1),Gf.shape),t=new Xe,{head:n,front:s,right:r}=e,a=n.clone().add(new R(0,.34,0));t.add(Se(new et(.72,.76,.08,24),Fe("#5d4a26",.85),[a.x,a.y,a.z],[.05,i.turn,0])),t.add(Se(new et(.42,.5,.34,24),Fe("#8a6d3b",.85),[a.x,a.y+.18,a.z],[.05,i.turn,0])),t.add(Se(new et(.505,.505,.08,24),Fe("#3a2c18",.8),[a.x,a.y+.05,a.z],[.05,i.turn,0]));let c=e.spine(.82).p.clone().addScaledVector(s,.46).addScaledVector(r,-.2);t.add(Se(new et(.16,.16,.05,6),Fe("#f2b92e",.3),[c.x,c.y,c.z],[Math.PI/2,i.turn,0]));let l=e.spine(.16).p.clone().addScaledVector(r,.42);return t.add(Se(new ke(.16,.3,.2),Fe("#3a2c18",.8),[l.x,l.y,l.z],[0,i.turn,.1])),t}function Ny(i){let e=yn(i,new R(0,0,1),Wf.shape),t=new Xe,{head:n,front:s}=e,r=n.clone().add(new R(0,.36,0));t.add(Se(new st(.54,24,14,0,Math.PI*2,0,Math.PI/2),Fe("#d63a2a",.8),[r.x,r.y,r.z],[.1,i.turn,0],[1.02,.7,1.02]));let a=n.clone().addScaledVector(s,.58).add(new R(0,.3,0));t.add(Se(new et(.3,.34,.04,20),Fe("#a82a1e",.8),[a.x,a.y,a.z],[.22,i.turn,0],[1.1,1,1.2]));let c=n.clone().addScaledVector(s,.4).add(new R(0,-.42,0));return t.add(Se(new st(.24,18,12),Fe("#2a1c12",.95),[c.x,c.y,c.z],[0,i.turn,0],[1.05,.8,.65])),t}function Uy(i){let e=yn(i,new R(0,0,1),Xf.shape),t=new Xe,{head:n}=e,s=n.clone().add(new R(0,.3,-.04));return t.add(Se(new st(.54,24,14,0,Math.PI*2,0,Math.PI/2),Fe("#241611",.9),[s.x,s.y,s.z],[.12,i.turn,0],[.98,.78,.98])),t}var qf={...Ga.style,shape:{...Vf,stroke:.056,hand:.11}},Fy={zaid:qf,sheriff:Gf,tow:Wf,driver:Xf};function Hy(i){let e=yn(i,new R(0,0,1),qf.shape),t=new Xe,{head:n,front:s,right:r}=e;for(let m=0;m<9;m++){let x=m/8,p=(x-.5)*1.85,g=n.clone().addScaledVector(s,Math.sin(p)*.44).add(new R(0,Math.cos(p)*.54+.08,0));t.add(Se(new ke(.2,.15,.28),Fe("#17121c",.85),[g.x,g.y+.02,g.z],[Math.sin(p)*.6,i.turn,0]));let M=.42-Math.abs(x-.5)*.28;t.add(Se(new nn(.14,M,8),Fe("#17121c",.85),[g.x,g.y+M/2+.02,g.z],[Math.sin(p)*.5,i.turn,0],[.75,1,1.5]))}let a=n.y+.33,c=Fe("#14141c",.35),l=new Zt({color:1714746,roughness:.05,clearcoat:1,transparent:!0,opacity:.92});for(let m of[1,-1]){let x=n.clone().addScaledVector(r,m*.165).addScaledVector(s,.47),p=Se(new st(.115,20,14),l,[x.x,a,x.z],[-.32,i.turn,0],[1.25,.85,.3]);t.add(p);let g=Se(new Jt(.115,.018,8,28),c,[x.x,a,x.z],[-.32+Math.PI/2*0,i.turn,0],[1.25,.85,1]);g.rotation.set(0,i.turn,0),g.rotateX(-.32),t.add(g);let M=Se(new ke(.07,.02,.012),Fe("#bfe4f7",.15),[x.x+s.x*.055,a+.05,x.z+s.z*.055],[-.32,i.turn,.5]);t.add(M);let v=n.clone().addScaledVector(r,m*.46).addScaledVector(s,-.05),_=[new R(x.x+r.x*m*.14,a+.04,x.z+r.z*m*.14),new R(v.x,a+.02,v.z)];t.add(new de(new Yt(new qt(_),8,.02,6),c))}let o=n.clone().addScaledVector(s,.52);t.add(Se(new ke(.09,.028,.04),c,[o.x,a+.05,o.z],[-.32,i.turn,0]));let h=e.spine(.94).p,u=e.spine(.78).p,d=[];for(let m=0;m<=12;m++){let x=m/12,p=(x-.5)*Math.PI;d.push(h.clone().addScaledVector(r,Math.sin(p)*.26).addScaledVector(s,.34+Math.cos(p)*.07).add(new R(0,-.04-Math.cos(p)*.24,0)))}t.add(new de(new Yt(new qt(d),32,.013,6),new dt({color:14212326,metalness:.85,roughness:.25})));let f=u.clone().addScaledVector(s,.4).add(new R(0,.1,0));return t.add(Se(new et(.055,.055,.022,18),new dt({color:15264498,metalness:.85,roughness:.2}),[f.x,f.y,f.z],[Math.PI/2,i.turn,0])),t}var Oy={zaid:Hy,sheriff:Dy,tow:Ny,driver:Uy};function Yf(i,e){let t=Fy[i.kind],n=t.shape,s=i.sit??0,r=n.legLen*.96-.036+(i.bobD??0)-(i.crouchD??0)-s*.45,a=hi([Ln(i.x),r+Ln(i.y??0),Ln(i.z)],i.turn,.08,0,0),c=[Ln(i.x),.034+Ln(i.y??0),Ln(i.z)],l=_=>{let A=(n.armLen??1.12)*.92,b=n.torso*.97,E=Math.sign(_[0]||1)*(n.shoulderX??.26),T=_[0]-E,P=_[1]-b,y=_[2]-.05,S=Math.hypot(T,P,y),N=S>A?A/S:1;return hi(a,i.turn,E+T*N,b+P*N,.05+y*N)},o={hips:a,turn:i.turn,lean:i.lean??[-.04,-.02],head:{tilt:i.headTilt??.04,turn:i.headTurn??i.turn,dy:0},footR:i.feet?{p:[Ln(i.feet.R[0]),Ln(i.feet.R[1])+.034,Ln(i.feet.R[2])],heading:i.turn-.3}:s>.5?{p:hi(c,i.turn,.34,0,.85),heading:i.turn}:{p:hi(c,i.turn,.3,0,0),heading:i.turn-.55},footL:i.feet?{p:[Ln(i.feet.L[0]),Ln(i.feet.L[1])+.034,Ln(i.feet.L[2])],heading:i.turn+.3}:s>.5?{p:hi(c,i.turn,-.34,0,.85),heading:i.turn}:{p:hi(c,i.turn,-.38,.1,.24),heading:i.turn+.5,toe:.45},kneePoleR:hi([0,0,0],i.turn,.9,0,.45),kneePoleL:hi([0,0,0],i.turn,-.25,0,1),handR:l(i.handR),handL:l(i.handL),face:i.face},h=Cf(o,t,e),u=Oy[i.kind](o);{let _=e.cam[0]-a[0],A=e.cam[2]-a[2],b=Math.hypot(_,A)||1;u.position.set(_/b*.3,0,A/b*.3)}h.add(u);let d=yn(o,new R(0,0,1),n),f=Fe("#241a20",.85),m=(_,A,b=f)=>{let E=new de(new st(A,16,12),b);return E.position.copy(_),E.castShadow=!0,h.add(E),E},x=d.head.clone();x.y-=n.headH*.34;let p=d.spine(.94).p,g=x.clone().sub(p),M=g.length(),v=new de(new et(.17,.24,M+.22,14),Fe("#f6ead9",.8));v.position.copy(p).addScaledVector(g,.5),v.quaternion.setFromUnitVectors(new R(0,1,0),g.normalize()),v.castShadow=!0,h.add(v),m(d.shoulderR,.13),m(d.shoulderL,.13),m(d.elbowR,.075),m(d.elbowL,.075),m(d.hipR,.12),m(d.hipL,.12),m(d.kneeR,.08),m(d.kneeL,.08),m(d.handR,.085),m(d.handL,.085);for(let _ of[d.handR,d.handL]){for(let b=0;b<4;b++){let E=new de(new Rr(.028,.09,4,8),f);E.position.copy(_).add(new R((b-1.5)*.055,-.07,.07)),E.rotation.x=1.15,E.castShadow=!0,h.add(E)}let A=new de(new Rr(.03,.08,4,8),f);A.position.copy(_).add(new R(.1,-.03,.05)),A.rotation.z=-.8,h.add(A)}for(let[_,A]of[[d.ankleR,d.toeR],[d.ankleL,d.toeL]]){let b=A.clone().sub(_),E=Math.max(.2,b.length()),T=new de(new ke(.22,.14,E+.24),Fe(i.kind==="zaid"?"#d63a2a":i.kind==="sheriff"?"#3a2a18":i.kind==="tow"?"#2c2c34":"#e8e4da",.55));T.position.copy(_).addScaledVector(b,.45),T.position.y=Math.max(.055,T.position.y),T.rotation.y=Math.atan2(b.x,b.z),T.castShadow=!0,h.add(T);let P=new de(new ke(.24,.055,E+.28),Fe("#f4f0e6",.7));P.position.copy(T.position),P.position.y-=.055,P.rotation.y=T.rotation.y,h.add(P)}return h.traverse(_=>{let A=_;A.isMesh&&(A.castShadow=!0)}),i.scale&&h.scale.setScalar(i.scale),h}function nu(i){let e=0,t=-1;return Yr.forEach((n,s)=>{let r=i-n.f0;if(r>=0&&r<8){let a=Math.exp(-r/2.6);a>e&&(e=a,t=s)}}),{p:e,idx:t}}var By={grin:kn.grin,shock:kn.shock,smirk:kn.smile,angry:kn.angry,sad:kn.sad,proud:kn.smug,tired:kn.sad,laugh:kn.laugh,wink:kn.wink,smile:kn.smile},ky={grin:.8,shock:.05,smirk:.6,angry:.3,sad:.1,proud:.55,tired:.15,laugh:.95,wink:.7,smile:.65};function is(i,e,t,n=[0,0],s=0){let r=By[e],{p:a}=nu(i),c=t?If(i,Yr):{talking:!1,mouth:void 0},l=i%127<4?[.65,1,1,.5][i%127]:0,o=c.talking?Math.min(1,c.mouth.h/.17):r.mouth==="o"||r.mouth==="laugh"?.7:r.mouth==="teeth"?.45:.12;return{eyes:r.eyes,lid:Math.max(.02,Math.min(1,(r.lid??.15)-(t?.16+a*.18:0))),blink:e==="wink"?0:l,wink:e==="wink"?.9:0,mouth:c.talking?"talk":r.mouth,talk:c.talking?{...c.mouth,w:c.mouth.w*1.3,h:c.mouth.h*(.9+.35*a)}:void 0,mouthScale:(r.mouthScale??1.3)*(1+(t?a*.06:0)),mouthTilt:r.mouthTilt??0,mouthOpen:.55+.45*Math.max(a,o),brows:{ang:(r.brows?.ang??.1)+(t?Math.sign(r.brows?.ang||1)*a*.14:0),height:(r.brows?.height??.03)+(t?(r.brows?.height??0)>.02?a*.085:-a*.025:0)},eyesY:(r.eyesY??.01)-(t?a*.025:0),look:n,cheek:Math.min(1,ky[e]+(t?a*.3:0)),jaw:o,shade:1,outline:t?a*.95-.15:0,rubber:Math.max(-1,Math.min(1,s*14))}}function Jr(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Wn(n);return s.colorSpace=wt,s.anisotropy=4,s}function qa(i,e,t){let n=Jr(128,128,r=>{let a=r.createRadialGradient(64,64,6,64,64,62);a.addColorStop(0,"rgba(20,14,8,0.85)"),a.addColorStop(1,"rgba(20,14,8,0)"),r.fillStyle=a,r.fillRect(0,0,128,128)}),s=new de(new kt(i,e),new xt({map:n,transparent:!0,opacity:t,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.y=.015,s.renderOrder=2,s}function Zf(i){return new Zt({color:i,metalness:.25,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.9})}function kf(i,e,t={}){let n=i.clone(!0),s=Zf(e),r=new Zt({color:1054238,roughness:.05,transparent:!0,opacity:.82,clearcoat:1,depthWrite:!1,side:Ut});n.traverse(l=>{let o=l;if(!o.isMesh)return;let h=o.material?.name||"",u=[],d=l;for(;d;)u.push(d.name||""),d=d.parent;if(u.some(f=>/^(engine|frame-|suspension|escape|column|center-console|brake-)/.test(f))){o.visible=!1;return}if(u.some(f=>f.startsWith("generic-tire"))||u.some(f=>f.startsWith("generic-wheel"))){o.visible=!1;return}o.castShadow=h==="Car_Paint_-_All_Colors",h==="Car_Paint_-_All_Colors"?o.material=s:h.startsWith("Glass_ext")||h.startsWith("Glass_-_Clear")?(o.material=r,o.renderOrder=6):h.startsWith("Glass_-_Red")&&(o.material=new dt({color:11541018,roughness:.25,emissive:4195589}))}),n.scale.x=1.05,n.position.y=-.032;let a=new Xe;a.add(n);let c=[];for(let[l,o]of[[.87,1.57],[-.87,1.57],[.87,-1.34],[-.87,-1.34]]){let h=new Xe,u=Se(new et(.385,.385,.3,36),Fe("#0b0c0e",.95),[0,0,0],[0,0,Math.PI/2]);h.add(u);for(let d=0;d<18;d++){let f=d/18*Math.PI*2;h.add(Se(new ke(.31,.045,.11),Fe("#17181c",.98),[0,Math.sin(f)*.385,Math.cos(f)*.385],[f,0,0]))}h.add(Se(new et(.16,.16,.32,20),Fe("#3a3f46",.5),[0,0,0],[0,0,Math.PI/2]));for(let d of[-1,1]){let f=Se(new et(.21,.21,.02,24),Fe("#c9ced4",.3),[d*.15,0,0],[0,0,Math.PI/2]);h.add(f);for(let m=0;m<5;m++)h.add(Se(new ke(.02,.36,.05),Fe("#9aa1a8",.35),[d*.16,0,0],[m*Math.PI*2/5,0,0]))}h.position.set(l,.375,o),a.add(h),c.push(h)}a.add(qa(3.1,5.9,.75));{let l=Jr(256,128,(o,h,u)=>{o.fillStyle="#f4f2ea",o.fillRect(0,0,h,u),o.strokeStyle="#1c2a4a",o.lineWidth=8,o.strokeRect(6,6,h-12,u-12),o.fillStyle="#1c2a4a",o.font="900 58px Arial",o.textAlign="center",o.fillText("ZAID-1",h/2,u/2+22)});for(let o of[2.52,-2.42]){let h=new de(new kt(.52,.26),new dt({map:l,roughness:.4}));h.position.set(0,.52,o),o<0&&(h.rotation.y=Math.PI),a.add(h)}for(let o of[-.62,.62]){let h=Se(new st(.13,14,10),new dt({color:16774872,emissive:6706466,roughness:.15}),[o,.68,2.46]);h.scale.set(1.5,.7,.5),a.add(h);let u=Se(new ke(.42,.13,.05),new dt({color:12589080,emissive:5570560,roughness:.25}),[o,.78,-2.44]);a.add(u)}a.add(Se(new ke(1.7,.16,.1),Fe("#14161a",.6),[0,.34,2.5]));for(let o of[-1.02,1.02])a.add(Se(new ke(.1,.2,.3),s,[o,1.06,.95]))}if(t.cruiser){let l=new Xe;l.add(Se(new ke(1.15,.09,.34),Fe("#1c1c22",.5),[0,1.52,-.15]));let o=Se(new ke(.52,.11,.3),new dt({color:14032671,emissive:6684672,roughness:.3}),[-.29,1.53,-.15]),h=Se(new ke(.52,.11,.3),new dt({color:2052054,emissive:2662,roughness:.3}),[.29,1.53,-.15]);l.add(o,h),a.add(l),a.__lights=[o,h];let u=Jr(512,256,(d,f,m)=>{d.fillStyle="#f4f4f2",d.fillRect(0,0,f,m),d.fillStyle="#1c2a4a",d.font="900 76px Arial",d.textAlign="center",d.fillText("SHERIFF",f/2,m/2+28)});for(let d of[-1,1]){let f=new de(new kt(1.28,.54),new dt({map:u,roughness:.4}));f.position.set(d*1.05,.72,0),f.rotation.y=d*Math.PI/2,a.add(f)}}return{group:a,body:n,wheels:c}}function zy(){let i=new Xe,e=Zf(15231511);i.add(Se(new ke(2,1.05,1.7),e,[0,1.05,1.9])),i.add(Se(new ke(1.9,.75,.12),new Zt({color:1054238,roughness:.06,clearcoat:1}),[0,1.32,2.72],[-.12,0,0])),i.add(Se(new ke(2.05,.32,1.1),e,[0,.62,2.95])),i.add(Se(new ke(2.1,.18,4.6),Fe("#3a3f46",.6),[0,.78,-.7])),i.add(Se(new ke(2.1,.5,.14),Fe("#2c3036",.6),[0,1.1,.95]));let t=Se(new ke(.16,.16,2.6),Fe("#c8ccd2",.35),[0,1.75,-1.6],[.5,0,0]);i.add(t);let n=Se(new et(.018,.018,1.5,8),Fe("#22262b",.5),[0,1.35,-2.75]);i.add(n),i.add(Se(new Jt(.13,.035,8,18,Math.PI*1.4),Fe("#8a9098",.35),[0,.55,-2.75],[0,0,2.4]));for(let[r,a]of[[.95,2.6],[-.95,2.6],[.95,-1.7],[-.95,-1.7]]){let c=new Xe;c.add(Se(new et(.46,.46,.34,26),Fe("#0b0c0e",.95),[0,0,0],[0,0,Math.PI/2])),c.add(Se(new et(.24,.24,.36,20),Fe("#c9ced4",.35),[0,0,0],[0,0,Math.PI/2])),c.position.set(r,.45,a),i.add(c)}let s=Jr(512,160,(r,a,c)=>{r.fillStyle="#fff",r.fillRect(0,0,a,c),r.fillStyle="#c24e0a",r.font="900 74px Arial",r.textAlign="center",r.fillText("TOW 24H",a/2,c/2+26)});for(let r of[-1,1]){let a=new de(new kt(1.5,.47),new dt({map:s,roughness:.4}));a.position.set(r*1.02,.95,1.9),a.rotation.y=r*Math.PI/2,i.add(a)}return i.add(qa(3.2,7.4,.75)),i}async function $f(i,e){e.toneMapping=Ql,e.toneMappingExposure=1.06,e.shadowMap.enabled=!0,e.shadowMap.type=va;{let G=document.createElement("canvas");G.width=16,G.height=512;let q=G.getContext("2d"),z=q.createLinearGradient(0,0,0,512);z.addColorStop(0,"#6fa8dc"),z.addColorStop(.45,"#a9cde9"),z.addColorStop(.8,"#f2e2c4"),z.addColorStop(1,"#f7ecd2"),q.fillStyle=z,q.fillRect(0,0,16,512);let ee=new Wn(G);ee.colorSpace=wt,i.background=ee}let t=new zs(e),n=await new Aa().loadAsync(Xa("sky.hdr"));n.mapping=mr,i.environment=t.fromEquirectangular(n).texture,i.environmentIntensity=.16;let s=new es(16773596,4.6);s.position.set(14,18,-10),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:80}),s.shadow.bias=-4e-4,s.shadow.normalBias=.02,i.add(s,s.target),i.add(new ga(13623538,10126440,.35));let r=new es(15659766,.4);r.position.set(-12,6,14),i.add(r);let a=new Ws,c=async(G,q,z,ee=!0)=>{let K=await a.loadAsync(Xa(G));return K.wrapS=K.wrapT=mn,K.repeat.set(q,z),K.anisotropy=8,ee&&(K.colorSpace=wt),K},l=new de(new kt(7,190),new dt({map:await c("asphalt_diff.jpg",3,60),normalMap:await c("asphalt_nor.jpg",3,60,!1),roughnessMap:await c("asphalt_rough.jpg",3,60,!1),roughness:1,color:13289148}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,i.add(l);for(let G of[-1,1]){let q=new de(new ke(60,.1,190),new dt({map:await c("grass_diff.jpg",26,60),normalMap:await c("grass_nor.jpg",26,60,!1),roughness:1,color:11125886}));q.position.set(G*(3.5+30),.02,0),q.receiveShadow=!0,i.add(q);let z=new de(new kt(.14,190),Fe("#e8e4d4",.85));z.rotation.x=-Math.PI/2,z.position.set(G*3.25,.012,0),i.add(z)}for(let G=-88;G<90;G+=6){let q=new de(new kt(.16,2.6),Fe("#f2d24a",.8));q.rotation.x=-Math.PI/2,q.position.set(0,.012,G),i.add(q)}for(let[G,q,z]of[[-70,-95,34],[62,-110,42],[-55,95,30],[75,80,36]]){let ee=Se(new st(z,28,18),Fe("#8fae7c",1),[G,-z*.62,q]);ee.scale.y=.42,ee.castShadow=!1,i.add(ee);let K=Se(new st(z*.62,24,16),Fe("#7d9c6c",1),[G+z*.55,-z*.4,q+6]);K.scale.y=.4,K.castShadow=!1,i.add(K)}let o=new nn(.05,.17,6);o.translate(0,.085,0);let h=new ji(o,new dt({color:6130238,roughness:1}),500);{let G=new Et,q=12345,z=()=>(q=q*16807%2147483647,q/2147483647);for(let ee=0;ee<500;ee++){let K=z()<.5?-1:1;G.position.set(K*(3.8+z()*7),.05,-26+z()*52),G.rotation.set((z()-.5)*.4,z()*3,(z()-.5)*.4),G.scale.setScalar(.7+z()*.9),G.updateMatrix(),h.setMatrixAt(ee,G.matrix)}}i.add(h);{let G=4242,q=()=>(G=G*16807%2147483647,G/2147483647);for(let K=0;K<26;K++){let se=new de(new kt(.05+q()*.05,.8+q()*2.2),new xt({color:2894374,transparent:!0,opacity:.55}));se.rotation.x=-Math.PI/2,se.rotation.z=q()*3,se.position.set((q()-.5)*6,.014,-40+q()*80),i.add(se)}for(let K of[1.15,1.85,2.2]){let se=[];for(let we=0;we<=20;we++){let De=we/20;se.push(new R(K+(Mn.x-.9-K)*De*De,.016,-18+De*15.2))}let Te=new de(new Yt(new qt(se),32,.085,6),new xt({color:1710101,transparent:!0,opacity:.5}));Te.scale.y=.12,i.add(Te)}for(let K=-42;K<=42;K+=7)for(let se of[-1,1]){let Te=Se(new ke(.09,.62,.09),Fe("#e8e4da",.6),[se*3.85,.31,K]),we=Se(new ke(.11,.12,.03),new dt({color:se<0?14039594:16238622,emissive:se<0?5570560:5587968,roughness:.3}),[se*3.85,.56,K-.06]);i.add(Te,we)}let z=[];for(let K=-56;K<=56;K+=14)i.add(Se(new et(.09,.13,6.4,10),Fe("#5a4632",.95),[-10.5,3.2,K])),i.add(Se(new ke(1.7,.12,.12),Fe("#5a4632",.95),[-10.5,5.9,K])),z.push(new R(-11.25,5.95,K),new R(-11.25,5.55,K+7));for(let K of[-11.25,-9.75]){let se=z.map(Te=>new R(K,Te.y,Te.z));i.add(new de(new Yt(new qt(se),64,.018,5),Fe("#22262b",.6)))}for(let K=-34;K<=34;K+=2.4){if(Math.abs(K)<3)continue;let se=(q()-.5)*.14;i.add(Se(new ke(.11,1.05,.11),Fe("#8a6a44",.95),[7.6,.52,K],[se,0,se]))}for(let K of[.42,.82])i.add(Se(new ke(.06,.11,68),Fe("#9a7a50",.95),[7.6,K,0]));for(let K=0;K<60;K++){let se=q()<.5?-1:1,Te=se*(4+q()*6),we=-30+q()*60,De=Se(new da(.09+q()*.17,0),Fe("#8d8a82",1),[Te,.07,we],[q()*3,q()*3,0]);i.add(De)}let ee=["#e85a7a","#f7c81e","#ffffff","#b07ae8"];for(let K=0;K<90;K++){let se=q()<.5?-1:1,Te=se*(3.9+q()*4.5),we=-28+q()*56;i.add(Se(new et(.012,.016,.3,6),Fe("#4a7a34",1),[Te,.2,we])),i.add(Se(new st(.04,10,8),Fe(ee[K%4],.7),[Te,.38,we]))}for(let K=0;K<9;K++){let se=new Xe,Te=-55+q()*110,we=26+q()*14,De=-80+q()*130;for(let Je=0;Je<5;Je++){let ce=new de(new st(2.2+q()*2.6,14,10),new dt({color:16777215,roughness:1,transparent:!0,opacity:.92}));ce.position.set(Je*2.6-5+q(),q()*1.2,q()*2),ce.scale.y=.45,se.add(ce)}se.position.set(Te,we,De),i.add(se)}for(let[K,se,Te]of[[-16,-38,1],[15,-46,1.2],[-19,30,.9],[18,38,1.1],[-14,52,1]]){let we=new Xe;we.add(Se(new et(.16,.26,2.2,10),Fe("#5d4230",1),[0,1.1,0]));for(let De=0;De<6;De++)we.add(Se(new st(.85+q()*.5,10,8),Fe(De%2?"#5d8a44":"#6f9a50",1),[(q()-.5)*1.8,2.8+q()*1.2,(q()-.5)*1.8]));we.position.set(K,0,se),we.scale.setScalar(Te),i.add(we)}}let u=(await new Or().loadAsync(Xa("tree.glb"))).scene,d=new Xe;d.position.copy(Mn),i.add(d);let f=Jr(256,512,(G,q,z)=>{G.fillStyle="#6b4a30",G.fillRect(0,0,q,z);for(let ee=0;ee<90;ee++){G.strokeStyle=ee%3?"#54381f":"#85603c",G.lineWidth=3+ee%5,G.beginPath();let K=ee*37%q;G.moveTo(K,0),G.bezierCurveTo(K+14,z*.33,K-12,z*.66,K+8,z),G.stroke()}});f.wrapS=f.wrapT=mn,f.repeat.set(3,2);let m=new dt({map:f,roughness:1}),x=Se(new et(.3,.55,3,18),m,[0,1.5,0]);d.add(x);for(let G=0;G<5;G++){let q=G/5*Math.PI*2;d.add(Se(new et(.09,.16,1.1,8),m,[Math.cos(q)*.42,.1,Math.sin(q)*.42],[Math.sin(q)*1.15,0,-Math.cos(q)*1.15]))}for(let G=0;G<7;G++){let q=G/7*Math.PI*2+.4,z=Se(new et(.06,.17,2.6,8),m,[Math.cos(q)*.95,3.15,Math.sin(q)*.95],[Math.sin(q)*.85,0,-Math.cos(q)*.85]);d.add(z)}d.add(Se(new et(.13,.28,1.5,10),m,[0,3.3,0]));let p=await c("grass_diff.jpg",1,1),g=new ji(new st(.34,8,6),new dt({map:p,roughness:1,color:11062396,flatShading:!0}),340);{let G=new Et,q=new qe,z=999,ee=()=>(z=z*16807%2147483647,z/2147483647);for(let K=0;K<340;K++){let se=ee()*Math.PI*2,Te=.35+ee()*2.5,we=3.35+ee()*2.1;G.position.set(Math.cos(se)*Te,we,Math.sin(se)*Te),G.rotation.set(ee()*3,ee()*3,ee()*3),G.scale.set(1+ee(),.55+ee()*.4,1+ee()),G.updateMatrix(),g.setMatrixAt(K,G.matrix),g.setColorAt(K,q.setHSL(.25+ee()*.06,.52,.36+ee()*.18))}}g.castShadow=!0,d.add(g),d.add(qa(4.6,4.6,.6));let M=new Xe;M.position.copy(Mn),M.visible=!1,i.add(M),M.add(Se(new et(.4,.55,.75,18),m,[0,.37,0]));let v=Se(new et(.4,.4,.05,18),Fe("#c8a878",.9),[0,.77,0]);M.add(v);for(let G=0;G<4;G++)M.add(Se(new nn(.09,.4,6),Fe("#a8825a",.9),[(G-1.5)*.18,.9,(G%2-.5)*.3],[(G-1.5)*.3,0,(G-1.5)*.25]));M.add(qa(2.2,2.2,.6));let _=new Xe;_.position.set(Mn.x-.35,2.45,.62),_.rotation.y=Math.PI/2-.35,i.add(_);let A=[];{let G=Se(new ke(2.2,.85,.09),Fe("#f7c81e",.5));_.add(G);let q=new Cr;q.moveTo(-.85,-.14),q.lineTo(.25,-.14),q.lineTo(.25,-.34),q.lineTo(.9,0),q.lineTo(.25,.34),q.lineTo(.25,.14),q.lineTo(-.85,.14),q.closePath();let z=new dt({color:1842210,roughness:.5,emissive:0});A.push(z);let ee=new de(new Dr(q,{depth:.05,bevelEnabled:!1}),z);ee.position.z=.05,_.add(ee);let K=new de(new Dr(q,{depth:.05,bevelEnabled:!1}),z);K.position.z=-.1,K.rotation.y=Math.PI,_.add(K);for(let se=0;se<8;se++){let Te=new dt({color:16747546,emissive:0,roughness:.3});A.push(Te);let we=Se(new st(.075,12,10),Te,[-.95+se*.27,.34,.08]);_.add(we);let De=Te.clone();A.push(De),_.add(Se(new st(.075,12,10),De,[-.95+se*.27,-.34,.08])),_.add(Se(new st(.075,12,10),Te,[-.95+se*.27,.34,-.08])),_.add(Se(new st(.075,12,10),De,[-.95+se*.27,-.34,-.08]))}}_.visible=!1;let b=new Xe;for(let G of[-1,1])b.add(Se(new ke(.07,3.1,.05),Fe("#b8bcc2",.4),[G*.26,1.55,0]));for(let G=0;G<8;G++)b.add(Se(new et(.028,.028,.52,10),Fe("#8a9098",.4),[0,.35+G*.36,0],[0,0,Math.PI/2]));b.position.set(Mn.x-1.35,0,1.45),b.rotation.z=.32,b.rotation.y=.5,b.visible=!1,i.add(b);let E=await new Or().loadAsync(Xa("generic_sedan.glb")),P=[409644,11541034,2051994,15262938,5909130,14252566].map(G=>{let q=kf(E.scene,G);return q.group.visible=!1,i.add(q.group),q}),y=kf(E.scene,15790318,{cruiser:!0});y.group.visible=!1,i.add(y.group);let S=zy();S.visible=!1,S.position.set(6.4,0,9.5),S.rotation.y=Math.PI+.25,i.add(S);let N=new Xe,F=Fe("#2a7ab8",.7);N.add(Se(new ke(.62,.06,.55),F,[0,.42,0],[.12,0,0]));for(let G=0;G<4;G++)N.add(Se(new ke(.62,.13,.045),Fe(G%2?"#e8f2f8":"#2a7ab8",.7),[0,.56+G*.19,-.26-G*.065],[-.35,0,0]));for(let G of[-1,1])N.add(Se(new ke(.09,.05,.5),F,[G*.36,.62,.02]));for(let[G,q]of[[.27,.22],[-.27,.22],[.27,-.22],[-.27,-.22]])N.add(Se(new et(.025,.025,.48,8),Fe("#c8ccd2",.4),[G,.21,q],[q>0?.18:-.18,0,G>0?-.1:.1]));N.position.set(4.7,0,4.3),N.rotation.y=-2.2,N.visible=!1,i.add(N);let D=new Xe;D.add(Se(new et(.045,.055,1.25,10),Fe("#8a5a2b",.85),[0,0,0])),D.add(Se(new ke(.46,.32,.07),Fe("#9aa1a8",.3),[.16,.4,0])),D.add(Se(new ke(.1,.3,.045),Fe("#c8ccd2",.25),[.36,.4,0])),D.visible=!1,i.add(D);let O=new Xe;O.add(Se(new et(.028,.034,.42,10),Fe("#8a5a2b",.85))),O.add(Se(new ke(.2,.09,.09),Fe("#6a7078",.35),[0,.24,0])),O.visible=!1,i.add(O);let U=new Xe;U.add(Se(new Jt(.34,.045,12,36),Fe("#1c1c22",.6))),U.add(Se(new ke(.62,.07,.05),Fe("#2c2c34",.6))),U.add(Se(new et(.11,.11,.08,18),Fe("#3a3a44",.5),[0,0,0],[Math.PI/2,0,0])),U.visible=!1,i.add(U);let te=[],V=[],ie=[];for(let G=0;G<26;G++){let q=new de(new st(.3,10,8),new dt({color:14210252,roughness:1,transparent:!0,opacity:0}));q.visible=!1,i.add(q),te.push(q)}for(let G=0;G<22;G++){let q=Se(new ke(.16,.05,.07),Fe("#c8a878",.9));q.visible=!1,i.add(q),V.push(q)}for(let G=0;G<14;G++){let q=new de(new kt(.3,.15),new dt({color:8042602,roughness:.8,side:Ut}));q.visible=!1,i.add(q),ie.push(q)}let re=new de(new Jt(.85,.05,10,40),new xt({color:16765498,transparent:!0,opacity:0}));re.position.set(Mn.x,2.6,0),i.add(re);let le=new Xe;return le.scale.setScalar(zf),i.add(le),{chars:le,treePivot:d,stump:M,arrow:_,arrowMats:A,cars:P,cruiser:y,tow:S,chair:N,ladder:b,axe:D,hammer:O,smoke:te,chips:V,notes:ie,ring:re,wheelProp:U,grassBlades:h}}var Vy=(i,e=.55)=>Math.abs(Math.sin(i*e))*.05,Gy=(i,e,t,n,s=.55,r=.34)=>{let a=Math.sin(i*s),c=Math.sin(n),l=Math.cos(n);return{R:[e+c*a*r+l*.14,Math.max(0,Math.cos(i*s))*.09,t+l*a*r-c*.14],L:[e-c*a*r-l*.14,Math.max(0,-Math.cos(i*s))*.09,t-l*a*r+c*.14]}},Wy=(i,e=.55,t=.4)=>{let n=Math.sin(i*e);return[[.55,.35+n*.12,.35+n*t],[-.55,.35-n*.12,.35-n*t]]};function jr(i){let e=[],{p:t,idx:n}=nu(i),s=n>=0&&n%2===0?1:-1,r=.04+s*t*.14,a=E=>Ks(i,E,4,14,6),c=-.4,l=3.6,o=2.6,h="smirk",u=[.7,.75,.5],d=[-.5,.4,.4],f,m=0,x=0,p=0,g=[-.04,-.02],M=0,v=[.4,0],_=[.56,.42,.3],A=[-.56,.48,.28],b=(E,T,P)=>[At(E[0],T[0],P),At(E[1],T[1],P),At(E[2],T[2],P)];if(i<J(2)){c=-.8,l=5.2,o=2.45;let E=bt(1)-14,T=a(J(1)+24);i>=E-4?(h="shock",u=[.85,1.3,.35],d=[-.85,1.3,.35],g=[.1,0],p=.08,v=[.85,-.1]):(h="smirk",u=b(_,[-1.04,1.36,.42],T),d=A,v=[.6,0])}else if(i<J(3)){c=-.8,l=5.6,o=2.4,h="smirk";let E=zn(i,J(2)+18,J(2)+52),T=a(J(2)+128);u=b(b(_,[1,.95,.2],Math.sin(E*Math.PI)),[-1.04,1.36,.42],T),d=A,v=[.7,0]}else if(i<J(4)){c=-.6,l=3.6,o=2.5,h="grin";let E=Math.floor((i-J(3))/30)%3,T=[J(3)+30,J(3)+62,J(3)+94].some(P=>i>=P&&i<P+8)?1:0;u=[.62,.72+E*.2+T*.3,.55],d=[-.62,.62+T*.25,.5],T&&(h="shock",p=.06),v=[.7,0]}else if(i<J(5)){let E=zn(i,J(4),J(4)+26);c=At(-1.7,Mn.x-1.5,E),l=At(2.2,1.55,E),o=At(.9,.62,E),x=E*1.55,h="proud";let T=i>J(4)+30?Math.max(0,Math.sin((i-J(4)-30)*.55)):0;u=[.62,.95+T*.55,.62],d=[-.5,.85,.6],g=[-.06-T*.1,-.02],M=-T*.03,f={R:[c+.15,x*.92,l-.1],L:[c-.18,x*.92+.34,l+.12]},v=[.5,-.2]}else if(i<J(6)){if(c=-2.3,l=3.8,o=2.5,i>=bt(5)-20)h="shock",u=[.85,1.3,.35],d=[-.85,1.3,.35],p=.08;else{h="proud";let E=a(J(5)+8);u=b(_,[-1.04,1.36,.42],E),d=A}v=[.8,0]}else if(i<J(7)){c=-2.3,l=4.6,o=2.55,h=Math.floor((i-J(6))/6)%3===1?"laugh":"grin";let T=.75+Math.abs(Math.sin(i*.55))*.45;u=[.8,T,.4],d=[-.8,T-.12,.4],M=Math.abs(Math.sin(i*.55))*.05,g=[-.08,.04],v=[.65,0]}else if(i<J(9)){if(c=-2.6,l=2.6,o=2.5,i>=bt(8)-14)h="shock",u=[.85,1.3,.35],d=[-.85,1.3,.35],p=.08;else{h="smirk";let E=Math.sin(i*.16)*.1;u=[.42,.78+E,.68],d=[-.42,.78-E,.68]}v=[.8,0]}else if(i<J(10)){c=-2.4,l=5.2,o=2.55;let E=Math.sin((i-J(9)-100)*.34);i>J(9)+190?(h="laugh",u=[.8,1.25,.4],d=[-.8,1.15,.4],M=Math.abs(Math.sin(i*.55))*.05):(h="grin",u=[.6,.85+Math.max(0,E)*.6,.55],d=[-.35,.7+Math.max(0,E)*.45,.58],g=[-E*.12,-.02]),v=[.7,0]}else if(i<J(11)){if(c=-1.8,l=3.4,o=2.5,i>=bt(10)-16)h="shock",u=[.85,1.3,.35],d=[-.85,1.3,.35],p=.08;else{h="smirk";let E=a(J(10)+30);u=b(_,[-1.04,1.36,.42],E),d=A}v=[.8,0]}else if(i<J(12)){c=-.6,l=3.8,o=.35,h="sad";let E=Ks(i,J(11)+6,6,26,8);u=b(_,[.95,.95,.45],E),d=b(A,[-.95,.95,.45],E),M=E*.04,v=[0,-.3]}else if(i<J(13)){c=-.6,l=3.6,o=.35,h="proud";let E=a(J(12)+34);d=b(A,[-1.04,1.36,.42],E),u=_,v=[0,0]}else if(i<J(14)){c=-1.2,l=3.6,o=.55,h="smirk";let E=Ks(i,J(13)+150,5,30,7),T=a(J(13)+205);u=b(b(_,[.35,1.32,.55],E),[-1.04,1.36,.42],T),d=A,v=[.45,0]}else if(c=.4,l=-4.4,o=.45,i>ss-78){h="wink";let E=Ks(i,ss-76,4,34,8);d=b(A,[-1.04,1.36,.42],E),u=_,v=[0,0]}else{h="smirk";let E=Math.sin(i*.13)*.14;u=[.42,.78+E,.68],d=[-.42,.78-E,.68],v=[.6,0]}if(e.push({kind:"zaid",x:c,z:l,y:x,turn:o,face:is(i,h,!0,v,s*t*.02),handR:u,handL:d,feet:f,sit:m,crouchD:p,headTilt:r,headTurn:o+s*t*.1,bobD:M+t*.025,lean:[g[0]+t*.03,g[1]]}),i>=J(6)){let E=zn(i,J(6),J(6)+24),T=i<J(9),P=zn(i,J(9)+40,J(9)+58),y=At(5.4,4.7,E),S=At(6.4,4.3,E),N=Math.sin(i*.9);e.push({kind:"tow",x:y,z:S,turn:-2.2+P*.5,sit:E,face:is(i,i>=J(9)?"shock":Math.floor(i/6)%3===1?"laugh":"grin",!1,[-.6,.2]),handR:T?[.42,.55+N*.14,.62]:[.85,1.3,.4],handL:T?[-.42,.5-N*.1,.62]:[-.85,1.3,.4],headTilt:T?.22+Math.sin(i*.9)*.06:-.15,headTurn:-2+Math.sin(i*.45)*.08,bobD:T?Math.abs(Math.sin(i*.55))*.035:P*-.1,lean:[P*-.35,-.05]})}if(i>=J(7)&&i<J(9)){let E=Ya(i);e.push({kind:"sheriff",x:E.x-.25,z:E.z+.3,y:-.34,turn:E.yaw,sit:1,face:is(i,i>J(8)+60?"shock":"proud",!1,[.7,0]),handR:[.38,.72+Math.sin(i*.13)*.07,.72],handL:[-.38,.72-Math.sin(i*.13)*.07,.72],headTurn:E.yaw+.55+Math.sin(i*.09)*.1,headTilt:.05+t*.03})}if(i>=J(9)&&i<J(10)){let E=J(9),T=zn(i,E+14,E+52),P=zn(i,E+66,E+96),y=At(1.6,4.7,T),S=At(-1.2,5.4,T),N=2.6;P>0&&(y=At(4.7,Mn.x-1.25,P),S=At(5.4,.9,P),N=At(2.6,2.15,P));let F=i>E+14&&i<E+52||i>E+66&&i<E+96,D=E+100,O=i>=D,U=O?Math.sin((i-D)*.34):0,[te,V]=Wy(i,.62,.5);e.push({kind:"sheriff",x:y,z:S,turn:N,face:is(i,"angry",!1,[.5,.15]),handR:O?[.55,.8+Math.max(0,U)*.95,.6]:F?te:[.6,.5,.5],handL:O?[-.2,.75+Math.max(0,U)*.6,.62]:F?V:[-.6,.5,.5],feet:F?Gy(i,y,S,N,.62,.4):void 0,bobD:F?Vy(i,.62):0,crouchD:O?Math.max(0,-U)*.22:0,headTilt:O?U*.14:.06,headTurn:N+.3,lean:[O?-U*.24:-.1,-.06]})}if(i>=J(10)&&i<J(11)){let E=Ya(i);e.push({kind:"sheriff",x:E.x-.25,z:E.z+.3,y:-.34,turn:E.yaw,sit:1,face:is(i,i>bt(10)-26?"shock":"proud",!1,[.7,0]),handR:[.38,.72+Math.sin(i*.13)*.07,.72],handL:[-.38,.72-Math.sin(i*.13)*.07,.72],headTurn:E.yaw+.55+Math.sin(i*.09)*.1,headTilt:.05})}for(let E of[{start:0,crashF:bt(1)-14,fromZ:-17,laneX:.9},{start:J(3),crashF:J(3)+30,fromZ:-15,laneX:.9},{start:J(3)+34,crashF:J(3)+62,fromZ:-15,laneX:.4},{start:J(3)+66,crashF:J(3)+94,fromZ:-15,laneX:1.3},{start:J(5),crashF:bt(5)-16,fromZ:-16,laneX:.5},{start:J(5)+10,crashF:bt(5)-12,fromZ:-17,laneX:1.5}])if(i>=E.start&&i<E.crashF+34){let T=Fi(i,E.start,E.crashF,E.fromZ,E.laneX);e.push({kind:"driver",x:T.x-.25,z:T.z+.3,y:-.34,turn:T.yaw,sit:1,face:is(i,i>=E.crashF-12?"shock":"proud",!1,[.8,0]),handR:[.38,.72,.72],handL:[-.38,.72,.72],headTurn:T.yaw+.6})}if(i>=J(12)){let E=iu(i);e.push({kind:"sheriff",x:E.x-.25,z:E.z+.3,y:-.34,turn:E.yaw,sit:1,face:is(i,"shock",!1,[.95,-.1]),handR:[.38,.72+Math.sin(i*.11)*.09,.72],handL:[-.38,.72-Math.sin(i*.11)*.09,.72],headTurn:E.yaw+.62+Math.sin(i*.08)*.12,headTilt:.08})}return e}function Fi(i,e,t,n=-34,s=.9){let r=Zr((i-e)/Math.max(1,t-e)),a=r*r*(.35+.65*r),c=At(n,-2.62,a),l=zn(i,e+(t-e)*.45,t),o=At(s,Mn.x-.55,l*l),h=l*.34,u=i>=t?Math.exp(-(i-t)/7):0;return{x:o,z:c+u*.14,yaw:h,pitch:u*.05*Math.sin((i-t)*1.4),hit:u,t:r}}function Ya(i){if(i<J(10)){let s=J(7),r=bt(8)-8;if(i<J(8)){let a=zn(i,s,J(8));return{x:At(.9,1.15,a),z:At(-19,-11,a),yaw:.03,pitch:0,hit:0}}return Fi(i,J(8),r,-11,1.15)}let e=J(10)+8,t=bt(10)-10,n=Fi(i,e,t,-16,.9);return{...n,z:n.z-.15}}function iu(i){let e=J(12),t=ss-26;return Fi(i,e,t,-17,.9)}function su(i){let e=jr(i),t=e[0],n=D=>new R(D.x,(D.y??0)+(D.sit?1.28:1.62),D.z),s=(D,O=2.9,U=.55)=>{let te=n(D),V=D.turn+U;return{pos:new R(te.x+Math.sin(V)*O,te.y+.12,te.z+Math.cos(V)*O),look:te.clone().add(new R(0,-.18,0))}},r=e.find(D=>D.kind==="sheriff"),a=e.find(D=>D.kind==="tow"),c=e.find(D=>D.kind==="driver"),l=(D,O,U,te)=>({t:D,pos:O,look:U,fov:te}),o=s(t),h=s(t,2.65,-.5),u=[Mn.x-.4,1.5,-.4],d=Fi(i,0,bt(1)-14,-17),f=Fi(i,J(5),bt(5)-16,-16,.5),m=Ya(i),x=iu(i),p=(D,O=5.5,U=-5.2)=>({pos:[D.x+U-2.6,2.1,D.z+O-4.2],look:[D.x+.3,.95,D.z+.4]}),g=[{f0:0,f1:J(2),keys:[l(0,p(d).pos,p(d).look,52),l(.5,p(d).pos,p(d).look,50),l(.78,[-5.4,2,-7.2],[1.9,1.3,-.8],50),l(.9,[-5.2,1.95,-6.8],[1.9,1.3,-.8],50),l(1,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46)]},{f0:J(2),f1:J(3),keys:[l(0,[h.pos.x,h.pos.y,h.pos.z],[h.look.x,h.look.y,h.look.z],46),l(.35,[-4.8,2.6,7.8],[1.6,1.5,1.2],52),l(.62,[-5,3,-1],[1.8,1.7,1.4],52),l(.85,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(1,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46)]},{f0:J(3),f1:J(4),keys:[l(0,[-5.4,2,-7.2],[1.9,1.3,-.8],50),l(.3,[-5.2,1.95,-6.8],[1.9,1.3,-.8],50),l(.44,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(.62,[9.6,2.4,-7.6],[2,1.3,-.6],52),l(.8,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(1,[-5.4,2,-7.2],[1.9,1.3,-.8],50)]},{f0:J(4),f1:J(5),keys:[l(0,[-.9,2.3,5.6],[2.1,2,.9],48),l(.35,[-.6,2.35,5.2],[2.2,2.05,.8],48),l(.65,[.4,2.5,4.6],[2.5,2.3,.4],48),l(.88,[1,2.5,4.2],[2.7,2.4,.2],47),l(1,[1,2.5,4.2],[2.7,2.4,.2],47)]},{f0:J(5),f1:J(6),keys:[l(0,p(f).pos,p(f).look,52),l(.55,p(f).pos,p(f).look,50),l(.82,[-5.4,2,-7.2],[1.9,1.3,-.8],50),l(.93,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(1,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46)]},{f0:J(6),f1:J(7),keys:[l(0,a?[s(a,2.9,.6).pos.x,1.45,s(a,2.9,.6).pos.z]:[2,1.6,8],a?[a.x,1,a.z]:[4.7,1,4.3],46),l(.4,a?[s(a,2.9,.6).pos.x,1.45,s(a,2.9,.6).pos.z]:[2,1.6,8],a?[a.x,1,a.z]:[4.7,1,4.3],46),l(.68,[.6,2.2,10.6],[4.6,1.1,4.6],52),l(.88,a?[s(a,3,-.5).pos.x,1.5,s(a,3,-.5).pos.z]:[2,1.6,8],a?[a.x,1,a.z]:[4.7,1,4.3],46),l(1,a?[s(a,3,-.5).pos.x,1.5,s(a,3,-.5).pos.z]:[2,1.6,8],a?[a.x,1,a.z]:[4.7,1,4.3],46)]},{f0:J(7),f1:J(8),keys:[l(0,p(m).pos,p(m).look,52),l(.4,p(m).pos,p(m).look,50),l(.7,p(m).pos,p(m).look,50),l(1,p(m).pos,p(m).look,50)]},{f0:J(8),f1:J(9),keys:[l(0,p(m).pos,p(m).look,52),l(.55,p(m).pos,p(m).look,50),l(.72,p(m).pos,p(m).look,50),l(.86,[-6.2,2.1,-8.2],[2,1.2,-.9],52),l(.92,[-2.6,1.7,-4.6],[2.2,1.1,-1.2],48),l(1,[-2.6,1.7,-4.6],[2.2,1.1,-1.2],48)]},{f0:J(9),f1:J(10),keys:[l(0,[-2.2,1.9,4.8],r?[r.x,1.3,r.z]:[2.8,1.3,.8],50),l(.3,[.2,1.9,6.4],[3.4,1.3,1.6],50),l(.55,[5.6,2,5.2],[2.7,1.35,.7],50),l(.78,[.2,2.3,7.4],[3.8,1.2,.8],52),l(1,a?[s(a,2.9,.6).pos.x,1.45,s(a,2.9,.6).pos.z]:[2,1.6,8],a?[a.x,1,a.z]:[4.7,1,4.3],46)]},{f0:J(10),f1:J(11),keys:[l(0,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(.28,p(m).pos,p(m).look,52),l(.62,p(m).pos,p(m).look,50),l(.86,[-3.4,1.8,-5.2],[3,.9,-.6],50),l(1,[-2.4,1.65,-4.2],[2.4,.95,-1],48)]},{f0:J(11),f1:J(12),keys:[l(0,[h.pos.x,h.pos.y,h.pos.z],[h.look.x,h.look.y,h.look.z],44),l(.42,[h.pos.x,h.pos.y,h.pos.z],[h.look.x,h.look.y,h.look.z],44),l(.72,[-3.2,2.1,6.2],[1.4,1.2,1.6],52),l(1,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46)]},{f0:J(12),f1:J(13),keys:[l(0,r?[s(r,3.1,.7).pos.x,1.75,s(r,3.1,.7).pos.z]:[0,1.5,-14],r?[r.x,1.25,r.z]:[3.4,1,0],46),l(.45,[1,1.5,-6.8],[3.4,.95,0],52),l(.75,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(1,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46)]},{f0:J(13),f1:J(14),keys:[l(0,[1.1,1.5,-6.2],[3.4,.95,0],52),l(.22,r?[s(r,3.1,.7).pos.x,1.75,s(r,3.1,.7).pos.z]:[0,1.5,-12],r?[r.x,1.25,r.z]:[3.4,1,0],46),l(.45,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],46),l(.68,[1.3,1.45,-5.2],[3.4,.9,0],50),l(.86,r?[s(r,3.1,-.6).pos.x,1.75,s(r,3.1,-.6).pos.z]:[0,1.5,-10],r?[r.x,1.25,r.z]:[3.4,1,0],46),l(1,[1.4,1.45,-4.8],[3.4,.9,0],50)]},{f0:J(14),f1:ss,keys:[l(0,p(x).pos,p(x).look,52),l(.6,p(x).pos,p(x).look,50),l(.78,p(x).pos,p(x).look,50),l(.86,[-3.4,1.85,-5.4],[3,.9,-.6],50),l(.9,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],44),l(1,[o.pos.x,o.pos.y,o.pos.z],[o.look.x,o.look.y,o.look.z],44)]}],M=g.find(D=>i>=D.f0&&i<D.f1)||g[g.length-1],v=Zr((i-M.f0)/Math.max(1,M.f1-M.f0)),_=0;for(;_<M.keys.length-2&&v>M.keys[_+1].t;)_++;let A=M.keys[_],b=M.keys[_+1],E=Zr((v-A.t)/Math.max(1e-6,b.t-A.t)),T=E<.38?E*E*.55:E>.72?1-(1-E)*(1-E)*.9:.079+(E-.38)*2.55,P=Zr(T),y=Math.sin(i*.05)*.035,S=new R(At(A.pos[0],b.pos[0],P)+y,At(A.pos[1],b.pos[1],P)+Math.sin(i*.037)*.025,At(A.pos[2],b.pos[2],P)),N=new R(At(A.look[0],b.look[0],P),At(A.look[1],b.look[1],P),At(A.look[2],b.look[2],P)),F=[bt(1)-14,J(3)+30,J(3)+62,J(3)+94,bt(5)-16,bt(8)-8,bt(10)-10,ss-26];for(let D of F){let O=i-D;O>=0&&O<9&&(S.y+=Math.sin(O*2.4)*.05*Math.exp(-O/3))}return{pos:S,look:N,fov:At(A.fov??52,b.fov??52,P)}}function Qh(i,e,t,n=0){i.group.visible=!0;let s=(e.hit??0)*.11;i.group.position.set(e.x,s,e.z),i.group.rotation.set(e.pitch,e.yaw,(e.hit??0)*.045*Math.sin(t*1.7)),i.body.scale.z=1-(e.hit??0)*.045,i.body.position.z=-(e.hit??0)*.1,i.wheels.forEach(r=>{r.rotation.x=n})}var eu=i=>i/.385;function Kf(i,e){let t=J(9)+100,n=zn(e,t+52,t+92),s=n*n*(.4+.6*n)*1.48+(n>=1?Math.sin((e-t-92)*.5)*.02*Math.exp(-(e-t-92)/12):0);i.treePivot.rotation.z=s;{let u=0;for(let d of[bt(1)-14,J(3)+30,J(3)+62,J(3)+94,bt(5)-16,bt(8)-8]){let f=e-d;f>=0&&f<26&&(u+=Math.sin(f*1.9)*.016*Math.exp(-f/8))}i.treePivot.rotation.x=u}i.treePivot.visible=n<.98,i.stump.visible=n>.55;let r=e>=J(4)+34;if(i.arrow.visible=r&&n<.98,i.arrow.visible){let u=Math.floor(e/9)%2===0;i.arrowMats.forEach((d,f)=>{d.emissive.setHex(u===(f%2===0)?16742912:1707264),d.emissiveIntensity=u===(f%2===0)?1.6:.2}),i.arrow.position.set(Mn.x-.35+Math.sin(s)*2.45,2.45*Math.cos(s),.62),i.arrow.rotation.z=s}if(i.ladder.visible=e>=J(4)-6&&e<J(5)+10,i.tow.visible=e>=J(6)-20,i.chair.visible=e>=J(6),i.chair.visible){let u=zn(e,J(9)+44,J(9)+62);i.chair.rotation.x=-u*1.25,i.chair.position.y=u*.12}let a=jr(e)[0];if(i.hammer.visible=e>=J(4)+20&&e<J(5),i.hammer.visible){let u=Math.max(0,Math.sin((e-J(4)-30)*.55));i.hammer.position.set(a.x+.88,(a.y??0)+1.58+u*.3,a.z-.68),i.hammer.rotation.z=-.7+u*.9}let c=jr(e).find(u=>u.kind==="sheriff");if(i.axe.visible=!!c&&e>=J(9)+58&&e<J(10),i.axe.visible&&c){let u=e>=t,d=u?Math.sin((e-t)*.34):0;i.axe.position.set(c.x+Math.sin(c.turn)*.55,1.15+Math.max(0,d)*.55,c.z+Math.cos(c.turn)*.55),i.axe.rotation.set(u?-.4-d*1.15:.5,c.turn,.25)}i.cars.forEach(u=>{u.group.visible=!1});let l=[{car:0,start:0,crashF:bt(1)-14,fromZ:-17},{car:1,start:J(3),crashF:J(3)+30,fromZ:-15},{car:2,start:J(3)+34,crashF:J(3)+62,fromZ:-15,laneX:.4},{car:3,start:J(3)+66,crashF:J(3)+94,fromZ:-15,laneX:1.3},{car:4,start:J(5),crashF:bt(5)-16,fromZ:-16,laneX:.5},{car:5,start:J(5)+10,crashF:bt(5)-12,fromZ:-17,laneX:1.5}];for(let u of l)if(e>=u.start&&e<u.crashF+34){let d=Fi(e,u.start,u.crashF,u.fromZ,u.laneX);Qh(i.cars[u.car],d,e,eu(d.z))}if(i.cruiser.group.visible=!1,e>=J(7)&&e<J(9)+20||e>=J(10)&&e<J(11)+16){let u=Ya(e);Qh(i.cruiser,u,e,eu(u.z));let d=i.cruiser.group.__lights;d&&d.forEach((f,m)=>{let x=Math.floor(e/7)%2===m;f.material.emissiveIntensity=x?2.4:.25})}if(e>=J(12)){let u=iu(e);Qh(i.cruiser,u,e,eu(u.z));let d=i.cruiser.group.__lights;d&&d.forEach((f,m)=>{f.material.emissiveIntensity=Math.floor(e/7)%2===m?2.4:.25})}if(i.wheelProp.visible=e>=J(12)&&e<J(13),i.wheelProp.visible){let u=su(e),d=u.look.clone().sub(u.pos).normalize();i.wheelProp.scale.setScalar(.55),i.wheelProp.position.copy(u.pos).addScaledVector(d,1.2).add(new R(0,-.52,0)),i.wheelProp.lookAt(u.pos);let f=zn(e,J(12)+20,J(13)-6);i.wheelProp.rotation.z=-f*.85}let o=e>=J(11)&&e<J(13)?.75+Math.sin(e*.3)*.2:0;i.ring.material.opacity=o,i.ring.scale.setScalar(1+Math.sin(e*.22)*.1),i.ring.position.y=n>.5?.8:2.6;let h=[...l.map(u=>u.crashF),bt(8)-8,bt(10)-10,ss-26];i.smoke.forEach((u,d)=>{let f=!1;for(let m of h){let x=e-m-d%5*3;if(x>=0&&x<30){f=!0;let p=d/i.smoke.length*Math.PI*2;u.position.set(Mn.x-.7+Math.cos(p)*x*.03,.5+x*.035+d%4*.16,Math.sin(p)*x*.03-.4),u.scale.setScalar(.55+x*.055),u.material.opacity=.5*(1-x/30);break}}u.visible=f}),i.chips.forEach((u,d)=>{let f=t+18+Math.floor(d/7)*18,m=e-f-d%7*2;if(m>=0&&m<30){u.visible=!0;let x=-.06-d%5*.025,p=.16-m*.012;u.position.set(Mn.x-.45+x*m,Math.max(.05,.85+p*m-m*m*.006),.7+(d*37%10-5)*.05+m*.01),u.rotation.set(m*.4+d,d*1.3,m*.3)}else u.visible=!1}),i.notes.forEach((u,d)=>{let f=e-(J(9)+46)-d*3;f>=0&&f<55?(u.visible=!0,u.position.set(4.7+Math.sin(d*2.4+f*.14)*(.3+f*.035),1.15+Math.sin(f*.16+d)*.35-f*.012,4.3+Math.cos(d*1.9)*f*.03),u.rotation.set(f*.22+d,f*.17,d)):e>=J(6)&&e<J(9)&&d<4?(u.visible=!0,u.position.set(4.55+d*.09,.98+Math.sin(e*.9+d)*.05,3.95),u.rotation.set(-.7,-2.2,d*.24)):u.visible=!1}),i.grassBlades.rotation.z=Math.sin(e*.09)*.012}function Jf(){let i=[],e=Fi(bt(1)-14,0,bt(1)-14,-30);i.push(`hook crash car x=${e.x.toFixed(2)} z=${e.z.toFixed(2)} nose z=${(e.z+2.5).toFixed(2)} tree z=0 gap=${Math.abs(e.z+2.62).toFixed(2)}m`),i.push(`frames=${ss} lines=${Kr.length} words=${Yr.length} captions=${$r.length}`);let t=$r.filter(s=>s.text.split(" ").length>4);i.push(`captions >4 shabd: ${t.length}`);let n=0;for(let s of Yr){let r=s.f0,a=-1;for(let c=Math.max(0,s.f0-3);c<=s.f0+8;c++){let l=nu(Math.max(0,c)).p;l>a&&(a=l,r=c)}n=Math.max(n,Math.abs(r-s.f0))}return i.push(`source acting: shabd ${Yr.length}, emotion pulse peak vs onset max farq ${n} frame`),i.push("bhavein bolte waqt: onset par unchai badhti hai (faceAt p*0.085), sar tilt alternate har shabd"),i}globalThis.__ZR_ASSET_BASE=globalThis.__ZR_ASSET_BASE||"/public/zaid_ricks/";var os=Math.min(1,Math.max(.5,parseFloat(new URLSearchParams(location.search).get("scale")||"1"))),an=Math.round(540*os),bn=Math.round(960*os),Oi=new Ko({antialias:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});Oi.setSize(an,bn);Oi.setPixelRatio(1);Oi.shadowMap.enabled=!0;document.body.appendChild(Oi.domElement);var di=document.createElement("div");di.style.cssText=`position:fixed;left:0;right:0;bottom:${Math.round(196*os)}px;text-align:center;font-family:'Arial Black',Arial,sans-serif;font-weight:900;text-transform:uppercase;line-height:1.16;pointer-events:none;white-space:nowrap`;document.body.appendChild(di);var Za=document.createElement("div");Za.style.cssText="position:fixed;left:0;right:0;bottom:64px;text-align:center;font-family:'Arial Black',Arial,sans-serif;font-weight:900;text-transform:uppercase;line-height:1.08;pointer-events:none;display:none";Za.innerHTML='<div style="color:#fff;-webkit-text-stroke:7px #140d0d;paint-order:stroke;font-size:88px">TREE =</div><div style="color:#ffd23a;-webkit-text-stroke:7px #140d0d;paint-order:stroke;font-size:96px">MAGNET?</div>';document.body.appendChild(Za);var Qf=document.createElement("div");Qf.style.cssText="position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse 80% 70% at 50% 48%, rgba(0,0,0,0) 62%, rgba(30,20,10,0.22) 100%)";document.body.appendChild(Qf);var jf=document.createElement("canvas").getContext("2d"),ep=!1;function Xy(i){if(ep){di.style.display="none";return}let e=$r.find(a=>i>=a.f0&&i<=a.f1);if(!e){di.style.display="none";return}let t=e.text.split(" "),n=Math.round(37*os),s=()=>(jf.font=`900 ${n}px 'Arial Black', Arial, sans-serif`,t.reduce((a,c)=>a+jf.measureText(c).width,0)+(t.length-1)*14+18);for(;s()>an-44*os&&n>14;)n-=1;let r=1+Math.max(0,1-(i-e.f0)/5)*.08;di.style.display="block",di.style.fontSize=n+"px",di.style.transform=`scale(${r})`,di.innerHTML=t.map((a,c)=>`<span style="color:${c===t.length-1?"#ffd23a":"#fff"};-webkit-text-stroke:5px #1a1010;paint-order:stroke;margin-right:14px">${a}</span>`).join("")}var tp=new Jo,Hi=new Ot(52,an/bn,.03,400),rs=null,Js=null;globalThis.__READY=!1;globalThis.__report=()=>Jf();globalThis.__profile=i=>{let e=performance.now();globalThis.__setFrame(i);let t=performance.now();globalThis.__capture(i);let n=performance.now();return`setFrame ${Math.round(t-e)}ms capture ${Math.round(n-t)}ms`};$f(tp,Oi).then(i=>{rs=i,globalThis.__setFrame(parseInt(new URLSearchParams(location.search).get("frame")||"30")),globalThis.__READY=!0,globalThis.ready=!0}).catch(i=>{console.error(i)});globalThis.__setFrame=i=>{if(!rs)return;let e=su(i);Hi.position.copy(e.pos),Hi.up.set(0,1,0),Hi.lookAt(e.look),Hi.fov=e.fov,Hi.updateProjectionMatrix(),Hi.updateMatrixWorld(),Kf(rs,i),Js&&(rs.chars.remove(Js),Js.children.forEach(s=>Pf(s)));let t=rs.chars.worldToLocal(Hi.position.clone()),n={cam:[t.x,t.y,t.z],light:[.58,.75,-.4],ground:0,shadow:"#3A2018",shadowStrength:.3,shadowLength:1.15};Js=new Xe;for(let s of jr(i))Js.add(Yf(s,n));rs.chars.add(Js),La(rs.chars,{color:"#fff3e0",ambient:"#dfe8f2",lamps:[]}),Xy(i),Oi.render(tp,Hi)};var fi=document.createElement("canvas");fi.id="c";fi.width=an;fi.height=bn;fi.style.display="none";document.body.appendChild(fi);function qy(i,e){let t=$r.find(u=>e>=u.f0&&e<=u.f1);if(!t)return;let n=t.text.split(" "),s=Math.round(37*os),r=()=>(i.font=`900 ${s}px 'Arial Black', Arial, sans-serif`,n.reduce((u,d)=>u+i.measureText(d).width,0)+(n.length-1)*14+18);for(;r()>an-44*os&&s>14;)s-=1;i.font=`900 ${s}px 'Arial Black', Arial, sans-serif`,i.textAlign="left",i.textBaseline="middle",i.lineJoin="round";let a=n.map(u=>i.measureText(u).width),c=a.reduce((u,d)=>u+d,0)+(n.length-1)*14,l=(an-c)/2,o=bn-220,h=1+Math.max(0,1-(e-t.f0)/5)*.08;i.save(),i.translate(an/2,o),i.scale(h,h),i.translate(-an/2,-o),n.forEach((u,d)=>{i.strokeStyle="#1a1010",i.lineWidth=9,i.strokeText(u,l,o),i.fillStyle=d===n.length-1?"#ffd23a":"#ffffff",i.fillText(u,l,o),l+=a[d]+14}),i.restore()}globalThis.__capture=i=>{globalThis.__setFrame(i);let e=fi.getContext("2d");e.drawImage(Oi.domElement,0,0);let t=e.createRadialGradient(an/2,bn*.48,bn*.3,an/2,bn*.48,bn*.62);return t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(30,20,10,0.22)"),e.fillStyle=t,e.fillRect(0,0,an,bn),qy(e,i),fi.toDataURL("image/jpeg",.9)};globalThis.__thumbMode=i=>{ep=i,Za.style.display=i?"block":"none",i&&(di.style.display="none")};globalThis.__thumb=i=>{globalThis.__setFrame(i);let e=fi.getContext("2d");e.drawImage(Oi.domElement,0,0);let t=e.createLinearGradient(0,bn*.52,0,bn);return t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(10,16,12,0.72)"),e.fillStyle=t,e.fillRect(0,0,an,bn),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",[["TREE =","#ffffff"],["MAGNET?","#ffd23a"]].forEach(([s,r],a)=>{let c=96;for(e.font=`900 ${c}px 'Arial Black', Arial, sans-serif`;e.measureText(s).width>an-36&&c>30;)c-=2,e.font=`900 ${c}px 'Arial Black', Arial, sans-serif`;let l=bn-215+a*102;e.strokeStyle="#140d0d",e.lineWidth=16,e.strokeText(s,an/2,l),e.fillStyle=r,e.fillText(s,an/2,l)}),fi.toDataURL("image/png")};globalThis.renderFrame=i=>{globalThis.__capture(i)};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
