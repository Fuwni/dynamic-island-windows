/* three.js, MIT, threejs.org */
(()=>{var Sf=0,Dl=1,wf=2;var aa=1,Tf=2,ir=3,Gn=0,on=1,xt=2,ds=0,sr=1,Nl=2,Fl=3,Ul=4,ps=5;var ms=100,Af=101,Ef=102,Rf=103,Cf=104,Pf=200,Bo=201,If=202,Lf=203,Ol=204,oa=205,Df=206,Nf=207,Ff=208,Uf=209,Of=210,Bf=211,zf=212,kf=213,Gf=214,po=0,mo=1,go=2,oi=3,vo=4,xo=5,bo=6,yo=7,Bl=0,Vf=1,Hf=2,Vn=0,zl=1,kl=2,Gl=3,Vl=4,Hl=5,ql=6,Wl=7,yl="attached",qf="detached",Xl=300,Ui=301,Yi=302,ca=303,la=304,Tn=1e3,rn=1001,Os=1002,It=1003,rr=1004;var ua=1005;var Ct=1006,zo=1007;var sn=1008;var cn=1009,Kl=1010,jl=1011,ar=1012,ko=1013,Cn=1014,Kt=1015,$t=1016,Go=1017,Vo=1018,gs=1020,Yl=35902,Jl=35899,Zl=1021,$l=1022,mn=1023,ci=1026,mi=1027,or=1028,Ho=1029,Ji=1030,qo=1031;var Wo=1033,ha=33776,fa=33777,da=33778,pa=33779,Xo=35840,Ko=35841,jo=35842,Yo=35843,Jo=36196,Zo=37492,$o=37496,Qo=37488,ec=37489,ma=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,cc=37814,lc=37815,uc=37816,hc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,vc=36494,xc=36495,bc=36283,yc=36284,ga=36285,_c=36286;var cs=2300,ls=2301,ho=2302,_l=2303,Ml=2400,Sl=2401,wl=2402,Wf=2500;var Ql=0,va=1,cr=2,Xf=3200;var Mc=0,Kf=1,Qt="",Jt="srgb",an="srgb-linear",Br="linear",Pt="srgb";var fo=7680;var jf=519,Yf=512,Jf=513,Zf=514,xa=515,$f=516,Qf=517,eu=518,tu=519,nu=35044,iu=35048;var su="300 es",Bn=2e3,Bs=2001;function Mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sm.Float16Array=Float16Array);function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=zs("canvas");return i.style.display="block",i}var Ih={},ks=null;function zr(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function td(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=td(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=td(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zn(...i){let e=i.join(" ");e in Ih||(Ih[e]=!0,et(...i))}function nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var id={[po]:po,[go]:bo,[vo]:vo,[oi]:xo,[mo]:mo,[bo]:go,[yo]:yo,[xo]:oi},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Ur=Math.PI/180,us=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function ru(i,e){return(i%e+e)%e}function Tm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Am(i,e,t){return i!==e?(t-i)/(e-i):0}function Or(i,e,t){return(1-t)*i+t*e}function Em(i,e,t,n){return Or(i,e,1-Math.exp(-t*n))}function Rm(i,e=1){return e-Math.abs(ru(i,e*2)-e)}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lm(i,e){return i+Math.random()*(e-i)}function Dm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&(Lh=i);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fm(i){return i*Ur}function Um(i){return i*us}function Om(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ba(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zm(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+n)/2),u=a((e+n)/2),p=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(c*u,o*p,o*f,c*l);break;case"YZY":i.set(o*f,c*u,o*p,c*l);break;case"ZXZ":i.set(o*p,o*f,c*u,c*l);break;case"XZX":i.set(c*u,o*x,o*m,c*l);break;case"YXY":i.set(o*m,c*u,o*x,c*l);break;case"ZYZ":i.set(o*x,o*m,c*u,c*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ou(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wc={DEG2RAD:Ur,RAD2DEG:us,generateUUID:gi,clamp:_t,euclideanModulo:ru,mapLinear:Tm,inverseLerp:Am,lerp:Or,damp:Em,pingpong:Rm,smoothstep:Cm,smootherstep:Pm,randInt:Im,randFloat:Lm,randFloatSpread:Dm,seededRandom:Nm,degToRad:Fm,radToDeg:Um,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:ba,setQuaternionFromProperEuler:zm,normalize:ou,denormalize:au},tt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],M=r[a+3];if(p!==M||o!==f||l!==m||u!==x){let v=o*f+l*m+u*x+p*M;v<0&&(f=-f,m=-m,x=-x,M=-M,v=-v);let g=1-c;if(v<.9995){let y=Math.acos(v),T=Math.sin(y);g=Math.sin(g*y)/T,c=Math.sin(c*y)/T,o=o*g+f*c,l=l*g+m*c,u=u*g+x*c,p=p*g+M*c}else{o=o*g+f*c,l=l*g+m*c,u=u*g+x*c,p=p*g+M*c;let y=1/Math.sqrt(o*o+l*l+u*u+p*p);o*=y,l*=y,u*=y,p*=y}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],p=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return e[t]=c*x+u*p+o*m-l*f,e[t+1]=o*x+u*f+l*p-c*m,e[t+2]=l*x+u*m+c*f-o*p,e[t+3]=u*x-c*p-o*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),p=c(r/2),f=o(n/2),m=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*u*p+l*m*x,this._y=l*m*p-f*u*x,this._z=l*u*x+f*m*p,this._w=l*u*p-f*m*x;break;case"YXZ":this._x=f*u*p+l*m*x,this._y=l*m*p-f*u*x,this._z=l*u*x-f*m*p,this._w=l*u*p+f*m*x;break;case"ZXY":this._x=f*u*p-l*m*x,this._y=l*m*p+f*u*x,this._z=l*u*x+f*m*p,this._w=l*u*p-f*m*x;break;case"ZYX":this._x=f*u*p-l*m*x,this._y=l*m*p+f*u*x,this._z=l*u*x-f*m*p,this._w=l*u*p+f*m*x;break;case"YZX":this._x=f*u*p+l*m*x,this._y=l*m*p+f*u*x,this._z=l*u*x-f*m*p,this._w=l*u*p-f*m*x;break;case"XZY":this._x=f*u*p-l*m*x,this._y=l*m*p-f*u*x,this._z=l*u*x+f*m*p,this._w=l*u*p+f*m*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],p=t[10],f=n+c+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-o)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>c&&n>p){let m=2*Math.sqrt(1+n-c-p);this._w=(u-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(c>p){let m=2*Math.sqrt(1+c-n-p);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+u)/m}else{let m=2*Math.sqrt(1+p-n-c);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(o+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},le=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),p=2*(r*n-a*t);return this.x=t+o*l+a*p-c*u,this.y=n+o*u+c*l-r*p,this.z=s+o*p+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new le,Dh=new vt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],p=n[7],f=n[2],m=n[5],x=n[8],M=s[0],v=s[3],g=s[6],y=s[1],T=s[4],w=s[7],P=s[2],S=s[5],d=s[8];return r[0]=a*M+c*y+o*P,r[3]=a*v+c*T+o*S,r[6]=a*g+c*w+o*d,r[1]=l*M+u*y+p*P,r[4]=l*v+u*T+p*S,r[7]=l*g+u*w+p*d,r[2]=f*M+m*y+x*P,r[5]=f*v+m*T+x*S,r[8]=f*g+m*w+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],p=u*a-c*l,f=c*o-u*r,m=l*r-a*o,x=t*p+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=p*M,e[1]=(s*l-u*n)*M,e[2]=(c*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*o)*M,e[5]=(s*r-c*t)*M,e[6]=m*M,e[7]=(n*o-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new it,Nh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qt?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var yt=km();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,_o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=zs("canvas")),Ms.width=e.width,Ms.height=e.height;let s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Vm=0,Zc=new le,Wt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rn,s=rn,r=Ct,a=sn,c=mn,o=cn,l=i.DEFAULT_ANISOTROPY,u=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=gi(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Xl;Wt.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],p=o[8],f=o[1],m=o[5],x=o[9],M=o[2],v=o[6],g=o[10];if(Math.abs(u-f)<.01&&Math.abs(p-M)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+M)<.1&&Math.abs(x+v)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,w=(m+1)/2,P=(g+1)/2,S=(u+f)/4,d=(p+M)/4,b=(x+v)/4;return T>w&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=d/n):w>P?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=d/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((v-x)*(v-x)+(p-M)*(p-M)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(v-x)/y,this.y=(p-M)/y,this.z=(f-u)/y,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Be(0,0,e,t),this.scissorTest=!1,this.viewport=new Be(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,p,f,m,x,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,p,f,m,x,M,v)}set(e,t,n,s,r,a,c,o,l,u,p,f,m,x,M,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=o,g[2]=l,g[6]=u,g[10]=p,g[14]=f,g[3]=m,g[7]=x,g[11]=M,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*p,x=c*u,M=c*p;t[0]=o*u,t[4]=-o*p,t[8]=l,t[1]=m+x*l,t[5]=f-M*l,t[9]=-c*o,t[2]=M-f*l,t[6]=x+m*l,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,m=o*p,x=l*u,M=l*p;t[0]=f+M*c,t[4]=x*c-m,t[8]=a*l,t[1]=a*p,t[5]=a*u,t[9]=-c,t[2]=m*c-x,t[6]=M+f*c,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,m=o*p,x=l*u,M=l*p;t[0]=f-M*c,t[4]=-a*p,t[8]=x+m*c,t[1]=m+x*c,t[5]=a*u,t[9]=M-f*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,m=a*p,x=c*u,M=c*p;t[0]=o*u,t[4]=x*l-m,t[8]=f*l+M,t[1]=o*p,t[5]=M*l+f,t[9]=m*l-x,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,m=a*l,x=c*o,M=c*l;t[0]=o*u,t[4]=M-f*p,t[8]=x*p+m,t[1]=p,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=m*p+x,t[10]=f-M*p}else if(e.order==="XZY"){let f=a*o,m=a*l,x=c*o,M=c*l;t[0]=o*u,t[4]=-p,t[8]=l*u,t[1]=f*p+M,t[5]=a*u,t[9]=m*p-x,t[2]=x*p-m,t[6]=c*u,t[10]=M*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,qm)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Vi.crossVectors(n,Ln),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Vi.crossVectors(n,Ln)),Vi.normalize(),Fa.crossVectors(Ln,Vi),s[0]=Vi.x,s[4]=Fa.x,s[8]=Ln.x,s[1]=Vi.y,s[5]=Fa.y,s[9]=Ln.y,s[2]=Vi.z,s[6]=Fa.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],p=n[5],f=n[9],m=n[13],x=n[2],M=n[6],v=n[10],g=n[14],y=n[3],T=n[7],w=n[11],P=n[15],S=s[0],d=s[4],b=s[8],N=s[12],I=s[1],O=s[5],U=s[9],L=s[13],G=s[2],K=s[6],Y=s[10],j=s[14],se=s[3],Q=s[7],ue=s[11],pe=s[15];return r[0]=a*S+c*I+o*G+l*se,r[4]=a*d+c*O+o*K+l*Q,r[8]=a*b+c*U+o*Y+l*ue,r[12]=a*N+c*L+o*j+l*pe,r[1]=u*S+p*I+f*G+m*se,r[5]=u*d+p*O+f*K+m*Q,r[9]=u*b+p*U+f*Y+m*ue,r[13]=u*N+p*L+f*j+m*pe,r[2]=x*S+M*I+v*G+g*se,r[6]=x*d+M*O+v*K+g*Q,r[10]=x*b+M*U+v*Y+g*ue,r[14]=x*N+M*L+v*j+g*pe,r[3]=y*S+T*I+w*G+P*se,r[7]=y*d+T*O+w*K+P*Q,r[11]=y*b+T*U+w*Y+P*ue,r[15]=y*N+T*L+w*j+P*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],p=e[6],f=e[10],m=e[14],x=e[3],M=e[7],v=e[11],g=e[15],y=o*m-l*f,T=c*m-l*p,w=c*f-o*p,P=a*m-l*u,S=a*f-o*u,d=a*p-c*u;return t*(M*y-v*T+g*w)-n*(x*y-v*P+g*S)+s*(x*T-M*P+g*d)-r*(x*w-M*S+v*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],p=e[9],f=e[10],m=e[11],x=e[12],M=e[13],v=e[14],g=e[15],y=t*c-n*a,T=t*o-s*a,w=t*l-r*a,P=n*o-s*c,S=n*l-r*c,d=s*l-r*o,b=u*M-p*x,N=u*v-f*x,I=u*g-m*x,O=p*v-f*M,U=p*g-m*M,L=f*g-m*v,G=y*L-T*U+w*O+P*I-S*N+d*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/G;return e[0]=(c*L-o*U+l*O)*K,e[1]=(s*U-n*L-r*O)*K,e[2]=(M*d-v*S+g*P)*K,e[3]=(f*S-p*d-m*P)*K,e[4]=(o*I-a*L-l*N)*K,e[5]=(t*L-s*I+r*N)*K,e[6]=(v*w-x*d-g*T)*K,e[7]=(u*d-f*w+m*T)*K,e[8]=(a*U-c*I+l*b)*K,e[9]=(n*I-t*U-r*b)*K,e[10]=(x*S-M*w+g*y)*K,e[11]=(p*w-u*S-m*y)*K,e[12]=(c*N-a*O-o*b)*K,e[13]=(t*O-n*N+s*b)*K,e[14]=(M*T-x*P-v*y)*K,e[15]=(u*P-p*T+f*y)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,p=c+c,f=r*l,m=r*u,x=r*p,M=a*u,v=a*p,g=c*p,y=o*l,T=o*u,w=o*p,P=n.x,S=n.y,d=n.z;return s[0]=(1-(M+g))*P,s[1]=(m+w)*P,s[2]=(x-T)*P,s[3]=0,s[4]=(m-w)*S,s[5]=(1-(f+g))*S,s[6]=(v+y)*S,s[7]=0,s[8]=(x+T)*d,s[9]=(v-y)*d,s[10]=(1-(f+M))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),c=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let l=1/a,u=1/c,p=1/o;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=p,jn.elements[9]*=p,jn.elements[10]*=p,t.setFromRotationMatrix(jn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=Bn,o=!1){let l=this.elements,u=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),x,M;if(o)x=r/(a-r),M=a*r/(a-r);else if(c===Bn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(c===Bs)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=p,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Bn,o=!1){let l=this.elements,u=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),x,M;if(o)x=1/(a-r),M=a/(a-r);else if(c===Bn)x=-2/(a-r),M=-(a+r)/(a-r);else if(c===Bs)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=p,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new le,jn=new We,Hm=new le(0,0,0),qm=new le(1,1,1),Vi=new le,Fa=new le,Ln=new le,Uh=new We,Oh=new vt,kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kt.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,Bh=new le,ws=new vt,Si=new We,Ua=new le,Ar=new le,Xm=new le,Km=new vt,zh=new le(1,0,0),kh=new le(0,1,0),Gh=new le(0,0,1),Vh={type:"added"},jm={type:"removed"},Ts={type:"childadded",child:null},$c={type:"childremoved",child:null},Qc=!0,el=!0,Vt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new kt,n=new vt,s=new le(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new it}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ar,Ua,this.up):Si.lookAt(Ua,Ar,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(Si),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let p=o[l];r(e.shapes,p)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=e}};Vt.DEFAULT_UP=new le(0,1,0);var Qn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ym={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),g=this._getHandJoint(l,M);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=u.position.distanceTo(p.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},is={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=ru(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tl(a,r,e+1/3),this.g=tl(a,r,e),this.b=tl(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return yt.workingToColorSpace(dn.copy(this),e),Math.round(_t(dn.r*255,0,255))*65536+Math.round(_t(dn.g*255,0,255))*256+Math.round(_t(dn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let p=a-c;switch(l=u<=.5?p/(a+c):p/(2-a-c),a){case n:o=(s-r)/p+(s<r?6:0);break;case s:o=(r-n)/p+2;break;case r:o=(n-s)/p+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Jt){yt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(is),Yn.s===0&&(Yn.h=is.h),is.s===0&&(is.h=Yn.h);let n=Or(Yn.h,is.h,t),s=Or(Yn.s,is.s,t),r=Or(Yn.l,is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ot;ot.NAMES=sd;var ei=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kt,this.environmentIntensity=1,this.environmentRotation=new kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new le,wi=new le,nl=new le,Ti=new le,As=new le,Es=new le,Hh=new le,il=new le,sl=new le,rl=new le,al=new Be,ol=new Be,cl=new Be,Gr=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),wi.subVectors(n,t),nl.subVectors(e,t);let a=Jn.dot(Jn),c=Jn.dot(wi),o=Jn.dot(nl),l=wi.dot(wi),u=wi.dot(nl),p=a*l-c*c;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(l*o-c*u)*f,x=(a*u-c*o)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,Ti)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ti.x),o.addScaledVector(a,Ti.y),o.addScaledVector(c,Ti.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return al.setScalar(0),ol.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),cl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),wi.subVectors(e,t),Jn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;As.subVectors(s,n),Es.subVectors(r,n),il.subVectors(e,n);let o=As.dot(il),l=Es.dot(il);if(o<=0&&l<=0)return t.copy(n);sl.subVectors(e,s);let u=As.dot(sl),p=Es.dot(sl);if(u>=0&&p<=u)return t.copy(s);let f=o*p-u*l;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(As,a);rl.subVectors(e,r);let m=As.dot(rl),x=Es.dot(rl);if(x>=0&&m<=x)return t.copy(r);let M=m*l-o*x;if(M<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(Es,c);let v=u*x-m*p;if(v<=0&&p-u>=0&&m-x>=0)return Hh.subVectors(r,s),c=(p-u)/(p-u+(m-x)),t.copy(s).addScaledVector(Hh,c);let g=1/(v+M+f);return a=M*g,c=f*g,t.copy(n).addScaledVector(As,a).addScaledVector(Es,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Ba.subVectors(this.max,Er),Rs.subVectors(e.a,Er),Cs.subVectors(e.b,Er),Ps.subVectors(e.c,Er),!ll(Jm,Rs,Cs,Ps,Ba)))return!1;Hi.subVectors(Cs,Rs),qi.subVectors(Ps,Cs),ss.subVectors(Rs,Ps);let t=[0,-Hi.z,Hi.y,0,-qi.z,qi.y,0,-ss.z,ss.y,Hi.z,0,-Hi.x,qi.z,0,-qi.x,ss.z,0,-ss.x,-Hi.y,Hi.x,0,-qi.y,qi.x,0,-ss.y,ss.x,0];return ll(t,Rs,Cs,Ps,Ba)?(za.crossVectors(Hi,qi),t=[za.x,za.y,za.z],ll(t,Rs,Cs,Ps,Ba)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new le,new le,new le,new le,new le,new le,new le,new le],Zn=new le,Oa=new Nn,Rs=new le,Cs=new le,Ps=new le,Hi=new le,qi=new le,ss=new le,Er=new le,Ba=new le,za=new le,rs=new le,Jm=[1,0,0,0,1,0,0,0,1];function ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let c=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),o=e.dot(rs),l=t.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var jt=new le,ka=new tt,Zm=0,gt=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):au(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.array)}};var qs=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=new Nn,Rr=new le,ul=new le,pn=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(ul)),this.expandByPoint(Rr.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qm=0,On=new We,hl=new Vt,Is=new le,Dn=new Nn,Cr=new Nn,si=new le,Ga=new le,Va=new le,St=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mm(e)?Ws:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,Dn.min),Va.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Cr.setFromBufferAttribute(c),this.morphTargetsRelative?(Ga.addVectors(Dn.min,Cr.min),Va.addVectors(Dn.max,Cr.max),Dn.expandByPoint(Ga),Dn.expandByPoint(Va)):(Dn.expandByPoint(Cr.min),Dn.expandByPoint(Cr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(si));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)si.fromBufferAttribute(c,l),o&&(Is.fromBufferAttribute(e,l),si.add(Is)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)c[N]=new le,o[N]=new le;let u=new le,p=new le,f=new le,m=new tt,x=new tt,M=new tt,v=new le,g=new le;function y(N,I,O){l[N]=l[I]=l[O]=1,u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,I),f.fromBufferAttribute(n,O),m.fromBufferAttribute(r,N),x.fromBufferAttribute(r,I),M.fromBufferAttribute(r,O),p.sub(u),f.sub(u),x.sub(m),M.sub(m);let U=1/(x.x*M.y-M.x*x.y);isFinite(U)&&(v.copy(p).multiplyScalar(M.y).addScaledVector(f,-x.y).multiplyScalar(U),g.copy(f).multiplyScalar(x.x).addScaledVector(p,-M.x).multiplyScalar(U),c[N].add(v),c[I].add(v),c[O].add(v),o[N].add(g),o[I].add(g),o[O].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,I=T.length;N<I;++N){let O=T[N],U=O.start,L=O.count;for(let G=U,K=Math.min(e.count,U+L);G<K;G+=3)y(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new le,P=new le,S=new le,d=new le;function b(N){S.fromBufferAttribute(s,N),d.copy(S);let I=c[N];w.copy(I),w.sub(S.multiplyScalar(S.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),P.crossVectors(d,I);let U=P.dot(o[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,U)}for(let N=0,I=n.count;N<I;++N)l[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new le,r=new le,a=new le,c=new le,o=new le,l=new le,u=new le,p=new le;if(e)for(let f=0,m=e.count;f<m;f+=3){let x=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),c.fromBufferAttribute(n,x),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,v),c.add(u),o.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,p=c.normalized,f=new l.constructor(o.length*u),m=0,x=0;for(let M=0,v=o.length;M<v;M++){c.isInterleavedBufferAttribute?m=o[M]*c.data.stride+c.offset:m=o[M]*u;for(let g=0;g<u;g++)f[x++]=l[m++]}return new gt(f,u,p)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,p=l.length;u<p;u++){let f=l[u],m=e(f,n);o.push(m)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let p=0,f=l.length;p<f;p++){let m=l[p];u.push(m.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],p=r[l];for(let f=0,m=p.length;f<m;f++)u.push(p[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new le,Ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):au(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ou(e,this.data.array)}},fl=new le,e0=new le,t0=new it,$n=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fl.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),s=this.coplanarPoint(fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n0=0,An=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=sr,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=oa,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new le,dl=new le,Ha=new le,qa=new le,Ki=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),c=qa.dot(this.direction),o=-qa.dot(Ha),l=qa.lengthSq(),u=Math.abs(1-a*a),p,f,m,x;if(u>0)if(p=a*o-c,f=a*c-o,x=r*u,p>=0)if(f>=-x)if(f<=x){let M=1/u;p*=M,f*=M,m=p*(p+a*f+2*c)+f*(a*p+f+2*o)+l}else f=r,p=Math.max(0,-(a*f+c)),m=-p*p+f*(f+2*o)+l;else f=-r,p=Math.max(0,-(a*f+c)),m=-p*p+f*(f+2*o)+l;else f<=-x?(p=Math.max(0,-(-a*r+c)),f=p>0?-r:Math.min(Math.max(-r,-o),r),m=-p*p+f*(f+2*o)+l):f<=x?(p=0,f=Math.min(Math.max(-r,-o),r),m=f*(f+2*o)+l):(p=Math.max(0,-(a*r+c)),f=p>0?r:Math.min(Math.max(-r,-o),r),m=-p*p+f*(f+2*o)+l);else f=a>0?-r:r,p=Math.max(0,-(a*f+c)),m=-p*p+f*(f+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(dl).addScaledVector(Ha,f),m}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(c=(e.min.z-f.z)*p,o=(e.max.z-f.z)*p):(c=(e.max.z-f.z)*p,o=(e.min.z-f.z)*p),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,p=e.x-a.x,f=e.y-a.y,m=e.z-a.z,x=t.x-a.x,M=t.y-a.y,v=t.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,w=Math.abs(o),P=Math.abs(l),S=Math.abs(u),d,b,N,I,O,U,L,G,K,Y,j,se;if(w>=P&&w>=S?(N=o,U=p,K=x,se=g,o>=0?(d=l,b=u,I=f,O=m,L=M,G=v,Y=y,j=T):(d=u,b=l,I=m,O=f,L=v,G=M,Y=T,j=y)):P>=S?(N=l,U=f,K=M,se=y,l>=0?(d=u,b=o,I=m,O=p,L=v,G=x,Y=T,j=g):(d=o,b=u,I=p,O=m,L=x,G=v,Y=g,j=T)):(N=u,U=m,K=v,se=T,u>=0?(d=o,b=l,I=p,O=f,L=x,G=M,Y=g,j=y):(d=l,b=o,I=f,O=p,L=M,G=x,Y=y,j=g)),N===0)return null;let Q=d/N,ue=b/N,pe=1/N,xe=I-Q*U,Ee=O-ue*U,ce=L-Q*K,be=G-ue*K,Re=Y-Q*se,Pe=j-ue*se,Me=Re*be-Pe*ce,Ie=xe*Pe-Ee*Re,Xe=ce*Ee-be*xe;if(s){if(Me<0||Ie<0||Xe<0)return null}else if((Me<0||Ie<0||Xe<0)&&(Me>0||Ie>0||Xe>0))return null;let Ge=Me+Ie+Xe;if(Ge===0)return null;let He=pe*(Me*U+Ie*K+Xe*se);return(Ge>0?He<0:He>0)?null:this.at(He/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wh=new We,as=new Ki,Wa=new pn,Xh=new le,Xa=new le,Ka=new le,ja=new le,Kh=new le,jh=new le,Yh=new le,Ya=new tt,Ja=new tt,Za=new tt,pl=new Be,$a=new Be,Jh=new le,Qa=new le,Lt=class extends Vt{constructor(e=new St,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){$a.setScalar(0);for(let l=0,u=a.length;l<u;l++){let p=o[l];p!==0&&(pl.fromBufferAttribute(a[l],t),c?$a.addScaledVector(pl,p):$a.addScaledVector(pl.sub(n),p))}n.add($a)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Wa.containsPoint(as.origin)===!1&&(as.intersectSphere(Wa,Xh)===null||as.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),as.copy(e.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){let v=f[x],g=a[v.materialIndex],y=Math.max(v.start,m.start),T=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let w=y,P=T;w<P;w+=3){let S=c.getX(w),d=c.getX(w+1),b=c.getX(w+2);s=eo(this,g,e,n,l,u,p,S,d,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let v=x,g=M;v<g;v+=3){let y=c.getX(v),T=c.getX(v+1),w=c.getX(v+2);s=eo(this,a,e,n,l,u,p,y,T,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){let v=f[x],g=a[v.materialIndex],y=Math.max(v.start,m.start),T=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let w=y,P=T;w<P;w+=3){let S=w,d=w+1,b=w+2;s=eo(this,g,e,n,l,u,p,S,d,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let v=x,g=M;v<g;v+=3){let y=v,T=v+1,w=v+2;s=eo(this,a,e,n,l,u,p,y,T,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function i0(i,e,t,n,s,r,a,c){let o;if(e.side===on?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Gn,c),o===null)return null;Qa.copy(c),Qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qa);return l<t.near||l>t.far?null:{distance:l,point:Qa.clone(),object:i}}function eo(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,Xa),i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",l,ja);let u=i0(i,e,t,n,Xa,Ka,ja,Jh);if(u){let p=new le;Gr.getBarycoord(Jh,Xa,Ka,ja,p),s&&(i.getVertexAttribute("uv",c,Ya),i.getVertexAttribute("uv",o,Ja),i.getVertexAttribute("uv",l,Za),u.uv=new tt().addScaledVector(Ya,p.x).addScaledVector(Ja,p.y).addScaledVector(Za,p.z)),r&&(i.getVertexAttribute("uv1",c,Ya),i.getVertexAttribute("uv1",o,Ja),i.getVertexAttribute("uv1",l,Za),u.uv1=new tt().addScaledVector(Ya,p.x).addScaledVector(Ja,p.y).addScaledVector(Za,p.z)),a&&(i.getVertexAttribute("normal",c,Kh),i.getVertexAttribute("normal",o,jh),i.getVertexAttribute("normal",l,Yh),u.normal=new le().addScaledVector(Kh,p.x).addScaledVector(jh,p.y).addScaledVector(Yh,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:c,b:o,c:l,normal:new le,materialIndex:0};Gr.getNormal(Xa,Ka,ja,f.normal),u.face=f,u.barycoord=p}return u}var Pr=new Be,Zh=new Be,$h=new Be,Qh=new Be,Ir=new Be,to=new le,ml=new pn,ef=new We,gl=new Ki,Vr=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yl,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(s),e.ray.intersectsSphere(ml)!==!1&&(ef.copy(s).invert(),gl.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ir.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ir),n.x=Ir.x,n.y=Ir.y,n.z=Ir.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Be,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zh.fromBufferAttribute(s.attributes.skinIndex,e),$h.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Pr.copy(t),t.set(0,0,0,0)):(Pr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=$h.getComponent(r);if(a!==0){let c=Zh.getComponent(r);Qh.copy(Pr).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(Qh,a)}}return t.isVector4&&(t.w=Pr.w),t.applyMatrix4(this.bindMatrixInverse)}},js=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ti=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=It,u=It,p,f){super(null,a,c,o,l,u,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new We,s0=new We,Hr=class i{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:s0;tf.multiplyMatrices(c,t[r]),tf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ti(t,e,e,mn,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(et("Skeleton: No bone found with UUID:",r),a=new js),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Gt=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new We,nf=new We,no=[],sf=new Nn,r0=new We,Lr=new Lt,Dr=new pn,qr=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),sf.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Dr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),nf.multiplyMatrices(n,Ls),Lr.matrixWorld=nf,Lr.raycast(e,no);for(let a=0,c=no.length;a<c;a++){let o=no[a];o.instanceId=r,o.object=this,t.push(o)}no.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,or,Kt));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new pn,a0=new tt(.5,.5),io=new le,hi=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],p=r[5],f=r[6],m=r[7],x=r[8],M=r[9],v=r[10],g=r[11],y=r[12],T=r[13],w=r[14],P=r[15];if(s[0].setComponents(l-a,m-u,g-x,P-y).normalize(),s[1].setComponents(l+a,m+u,g+x,P+y).normalize(),s[2].setComponents(l+c,m+p,g+M,P+T).normalize(),s[3].setComponents(l-c,m-p,g-M,P-T).normalize(),n)s[4].setComponents(o,f,v,w).normalize(),s[5].setComponents(l-o,m-f,g-v,P-w).normalize();else if(s[4].setComponents(l-o,m-f,g-v,P-w).normalize(),t===Bn)s[5].setComponents(l+o,m+f,g+v,P+w).normalize();else if(t===Bs)s[5].setComponents(o,f,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=a0.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(io.x=s.normal.x>0?e.max.x:e.min.x,io.y=s.normal.y>0?e.max.y:e.min.y,io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new We,wo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new le,Ao=new le,af=new We,Nr=new Ki,so=new pn,vl=new le,of=new le,hs=class extends Vt{constructor(e=new St,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)To.fromBufferAttribute(t,s-1),Ao.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=To.distanceTo(Ao);e.setAttribute("lineDistance",new Mt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;af.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(af);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let M=m,v=x-1;M<v;M+=l){let g=u.getX(M),y=u.getX(M+1),T=ro(this,e,Nr,o,g,y,M);T&&t.push(T)}if(this.isLineLoop){let M=u.getX(x-1),v=u.getX(m),g=ro(this,e,Nr,o,M,v,x-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let M=m,v=x-1;M<v;M+=l){let g=ro(this,e,Nr,o,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){let M=ro(this,e,Nr,o,x-1,m,x-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function ro(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(To.fromBufferAttribute(c,s),Ao.fromBufferAttribute(c,r),t.distanceSqToSegment(To,Ao,vl,of)>n)return;vl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vl);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new le,lf=new le,Wr=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cf.fromBufferAttribute(t,s),lf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(lf);e.setAttribute("lineDistance",new Mt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xr=class extends hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Js=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uf=new We,Tl=new Ki,ao=new pn,oo=new le,En=class extends Vt{constructor(e=new St,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;uf.copy(s).invert(),Tl.copy(e.ray).applyMatrix4(uf);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=n.index,p=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=f,M=m;x<M;x++){let v=l.getX(x);oo.fromBufferAttribute(p,v),hf(oo,v,o,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let x=f,M=m;x<M;x++)oo.fromBufferAttribute(p,x),hf(oo,x,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function hf(i,e,t,n,s,r,a){let c=Tl.distanceSqToPoint(i);if(c<t){let o=new le;Tl.closestPointToPoint(i,o),o.applyMatrix4(n);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Kr=class extends Wt{constructor(e=[],t=Ui,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends Wt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Wt{constructor(e,t,n=Cn,s,r,a,c=It,o=It,l,u=ci,p=1){if(u!==ci&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jr=class extends kn{constructor(e,t=Cn,n=Ui,s,r,a=It,c=It,o,l=ci){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zs=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],p=[],f=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(p,2));function x(M,v,g,y,T,w,P,S,d,b,N){let I=w/d,O=P/b,U=w/2,L=P/2,G=S/2,K=d+1,Y=b+1,j=0,se=0,Q=new le;for(let ue=0;ue<Y;ue++){let pe=ue*O-L;for(let xe=0;xe<K;xe++){let Ee=xe*I-U;Q[M]=Ee*y,Q[v]=pe*T,Q[g]=G,l.push(Q.x,Q.y,Q.z),Q[M]=0,Q[v]=0,Q[g]=S>0?1:-1,u.push(Q.x,Q.y,Q.z),p.push(xe/d),p.push(1-ue/b),j+=1}}for(let ue=0;ue<b;ue++)for(let pe=0;pe<d;pe++){let xe=f+pe+K*ue,Ee=f+pe+K*(ue+1),ce=f+(pe+1)+K*(ue+1),be=f+(pe+1)+K*ue;o.push(xe,Ee,be),o.push(Ee,ce,be),se+=6}c.addGroup(m,se,N),m+=se,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jr=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,p=e/c,f=t/o,m=[],x=[],M=[],v=[];for(let g=0;g<u;g++){let y=g*f-a;for(let T=0;T<l;T++){let w=T*p-r;x.push(w,-y,0),M.push(0,0,1),v.push(T/c),v.push(1-g/o)}}for(let g=0;g<o;g++)for(let y=0;y<c;y++){let T=y+l*g,w=y+l*(g+1),P=y+1+l*(g+1),S=y+1+l*g;m.push(T,w,S),m.push(w,P,S)}this.setIndex(m),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(M,3)),this.setAttribute("uv",new Mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ff(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var rd={clone:vs,merge:gn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new le().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eo=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fs=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ro=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function u0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[c+o]}return s}function h0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,c=2*t-n;break;case wl:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,o=2*n-t;break;case wl:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),M=x*x,v=M*x,g=-f*v+2*f*M-f*x,y=(1+f)*v+(-1.5-2*f)*M+(-.5+f)*x+1,T=(-1-m)*v+(1.5+m)*M+.5*x,w=m*v-m*M;for(let P=0;P!==c;++P)r[P]=g*a[u+P]+y*a[l+P]+T*a[o+P]+w*a[p+P];return r}},Io=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),p=1-u;for(let f=0;f!==c;++f)r[f]=a[l+f]*p+a[o+f]*u;return r}},Lo=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Do=class extends fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,p=this.outTangents;if(!u||!p){let x=(n-t)/(s-t),M=1-x;for(let v=0;v!==c;++v)r[v]=a[l+v]*M+a[o+v]*x;return r}let f=c*2,m=e-1;for(let x=0;x!==c;++x){let M=a[l+x],v=a[o+x],g=m*f+x*2,y=p[g],T=p[g+1],w=e*f+x*2,P=u[w],S=u[w+1],d=d0(n,t,y,P,s);r[x]=ad(d,M,T,S,v)}return r}};function ad(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function f0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function d0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=ad(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=f0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fr(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Do(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case ls:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break;case _l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fr(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fr(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){at("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){at("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&wm(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let p=c*n,f=p-n,m=p+n;for(let x=0;x!==n;++x){let M=t[p+x];if(M!==t[f+x]||M!==t[m+x]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let p=c*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ls;var Ii=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=cs;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Zr.prototype.ValueTypeName="color";var Li=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Li.prototype.ValueTypeName="number";var No=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)vt.slerpFlat(r,0,a,l-c,a,l,o);return r}},Di=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=cs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};ji.prototype.ValueTypeName="vector";var $r=class{constructor(e="",t=-1,n=[],s=Wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(m0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=u0(o);o=df(o,1,u),l=df(l,1,u),!s&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new Li(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let p=u[1],f=s[p];f||(s[p]=f=[]),f.push(l)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Zr;case"quaternion":return Di;case"bool":case"boolean":return Ii;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p0(i.type);if(i.times===void 0){let n=[],s=[];h0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Fr(i.settings)&&(t.settings={inTangents:Xi(i.settings.inTangents,Float32Array),outTangents:Xi(i.settings.outTangents,Float32Array)}),t}var ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fo=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=l.length;p<f;p+=2){let m=l[p],x=l[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new Fo,di=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Al=class extends Error{constructor(e,t){super(e),this.response=t}},$s=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ri[e],p=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0,M=0,v=new ReadableStream({start(g){y();function y(){p.read().then(({done:T,value:w})=>{if(T)g.close();else{M+=w.byteLength;let P=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:m});for(let S=0,d=u.length;S<d;S++){let b=u[S];b.onProgress&&b.onProgress(P)}g.enqueue(w),y()}},T=>{g.error(T)})}}});return new Response(v)}else throw new Al(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(c),f=p&&p[1]?p[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{ai.add(`file:${e}`,l);let u=Ri[e];delete Ri[e];for(let p=0,f=u.length;p<f;p++){let m=u[p];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=Ri[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let p=0,f=u.length;p<f;p++){let m=u[p];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ds=new WeakMap,Uo=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Ds.get(a);p===void 0&&(p=[],Ds.set(a,p)),p.push({onLoad:t,onError:s})}return a}let c=zs("img");function o(){u(),t&&t(this);let p=Ds.get(this)||[];for(let f=0;f<p.length;f++){let m=p[f];m.onLoad&&m.onLoad(this)}Ds.delete(this),r.manager.itemEnd(e)}function l(p){u(),s&&s(p),ai.remove(`image:${e}`);let f=Ds.get(this)||[];for(let m=0;m<f.length;m++){let x=f[m];x.onError&&x.onError(p)}Ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Qr=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,a=new Uo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qs=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var xl=new We,vf=new le,xf=new le,er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},co=new le,lo=new vt,ri=new le,ea=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,lo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(co,lo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new le,bf=new tt,yf=new tt,Zt=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,bf,yf),t.subVectors(yf,bf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},El=class extends er{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ta=class extends Qs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new El}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rl=class extends er{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},na=class extends Qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pi=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends er{constructor(){super(new pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Cl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Mn=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bl=new WeakMap,sa=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{bl.has(a)===!0?(s&&s(bl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ai.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bl.set(o,l),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=-90,Fs=1,tr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ns,Fs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ns,Fs,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Ns,Fs,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Ns,Fs,e,t);c.layers=this.layers,this.add(c);let o=new Zt(Ns,Fs,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Ns,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,f,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",g0=new RegExp("["+lu+"]","g"),uu="[^"+lu+"]",v0="[^"+lu.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",uu),b0=/(WCOD+)?/.source.replace("WCOD",v0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),M0=new RegExp("^"+x0+b0+y0+_0+"$"),S0=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],Pl=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=M0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(t.objectIndex)||uo.includes(s)||uo.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Pl;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var _f=new We,ra=class{constructor(e,t,n=0,s=1/0){this.ray=new Ki(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,n=[]){return Il(e,this,n,t),n.sort(Mf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Il(e[s],this,n,t);return n.sort(Mf),n}};function Mf(i,e){return i.distance-e.distance}function Il(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)Il(r[a],e,t,!0)}}var Ll=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Ci=w0();function w0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function T0(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),Ci.floatView[0]=i;let e=Ci.uint32View[0],t=e>>23&511;return Ci.baseTable[t]+((e&8388607)>>Ci.shiftTable[t])}function A0(i){let e=i>>10;return Ci.uint32View[0]=Ci.mantissaTable[Ci.offsetTable[e]+(i&1023)]+Ci.exponentTable[e],Ci.floatView[0]}var nr=class{static toHalfFloat(e){return T0(e)}static fromHalfFloat(e){return A0(e)}};function hu(i,e,t,n){let s=E0(n);switch(t){case Zl:return i*e;case or:return i*e/s.components*s.byteLength;case Ho:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Wo:return i*e*4/s.components*s.byteLength;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case jo:return Math.max(i,8)*Math.max(e,8)/2;case Jo:case Zo:case Qo:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case ma:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case vc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ga:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E0(i){switch(i){case cn:case Kl:return{byteLength:1,components:1};case ar:case jl:case $t:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Cn:case ko:case Kt:return{byteLength:4,components:1};case Yl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){let e=new WeakMap;function t(o,l){let u=o.array,p=o.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,p),o.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,u){let p=l.array,f=l.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,p);else{f.sort(s);let m=0;for(let x=1;x<f.length;x++){let M=f[m],v=f[x];v.start<=M.start+M.count+1?M.count=Math.max(M.count,v.start+v.count-M.start):(++m,f[m]=v)}f.length=m+1;for(let x=0,M=f.length;x<M;x++){let v=f[x];i.bufferSubData(u,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Eg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,pv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ov=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Jv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zv=`#define PHONG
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
}`,$v=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Qv=`#define STANDARD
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
}`,ex=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ox=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:F0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:z0,begin_vertex:k0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:q0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Y0,color_pars_fragment:J0,color_pars_vertex:Z0,color_vertex:$0,common:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:_g,envmap_vertex:hg,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:vg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:bg,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Eg,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:zg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:qg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Yg,normal_pars_vertex:Jg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:cv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:fv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:vv,skinnormal_vertex:xv,specularmap_fragment:bv,specularmap_pars_fragment:yv,tonemapping_fragment:_v,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Ev,worldpos_vertex:Rv,background_vert:Cv,background_frag:Pv,backgroundCube_vert:Iv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Fv,depth_frag:Uv,distance_vert:Ov,distance_frag:Bv,equirect_vert:zv,equirect_frag:kv,linedashed_vert:Gv,linedashed_frag:Vv,meshbasic_vert:Hv,meshbasic_frag:qv,meshlambert_vert:Wv,meshlambert_frag:Xv,meshmatcap_vert:Kv,meshmatcap_frag:jv,meshnormal_vert:Yv,meshnormal_frag:Jv,meshphong_vert:Zv,meshphong_frag:$v,meshphysical_vert:Qv,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:cx},Ma=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zs(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ds});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),c=t.minFilter;return t.minFilter===sn&&(t.minFilter=Ct),new tr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tr(1,10,null),this._boxMesh=new Lt(new Zs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(i,e,t){return new Ma(i,{minFilter:sn,generateMipmaps:e,type:$t,colorSpace:an,depthBuffer:t})}function ur(i,e,t){return new yn({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:on,blending:ds,depthTest:!1,depthWrite:!1})}function cd(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ld(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lx=256,ud=256,ux=512,pu=class{constructor(e){this._cubeMapGenerator=new Ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ba(6/r),16),lx),c=Math.min(2*a,ud),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rc(a,!1,!1),n.texture.minFilter=Ct);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hx());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(p.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ba(s),ud),ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hx(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var qe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},xi={basic:{uniforms:gn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:gn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:gn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:gn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:gn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ot(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:gn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:gn([qe.points,qe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:gn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:gn([qe.common,qe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:gn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:gn([qe.sprite,qe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:gn([qe.common,qe.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:gn([qe.lights,qe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};xi.physical={uniforms:gn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Tc={r:0,b:0,g:0},fx=new We,Pd=new it;Pd.set(-1,0,0,0,1,0,0,0,1);function dx(i,e,t,n,s,r){let a=new ot(0),c=s===!0?0:1,o,l,u=null,p=0,f=null,m=new WeakMap,x=null;function M(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Ui||d===Yi||d===ca||d===la)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(P):S=e.get(S)}return S}function v(P){let S=P.background,d=m.get(P);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(P,d));let b=P.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==b){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;x===null&&(x=new pu(i)),d.renderTarget=x.fromTexture(S,b,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function g(P){let S=!1,d=M(P);d===null?T(a,c):d&&d.isColor&&(T(d,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(P,S){let d=M(S);d&&d.isCubeTexture?(l===void 0&&(l=new Lt(new Zs(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:vs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pd),l.material.toneMapped=yt.getTransfer(d.colorSpace)!==Pt,(u!==d||p!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,p=d.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new Lt(new Jr(2,2),new yn({name:"BackgroundMaterial",uniforms:vs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=yt.getTransfer(d.colorSpace)!==Pt,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||p!==d.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,u=d,p=d.version,f=i.toneMapping),o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null))}function T(P,S){P.getRGB(Tc,cu(i)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,S,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(P,S=1){a.set(P),c=S,T(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,T(a,c)},render:g,addToRenderList:y,dispose:w}}function px(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function c(O,U,L,G,K){let Y=!1,j=p(O,G,L,U);r!==j&&(r=j,l(r.object)),Y=m(O,G,L,K),Y&&x(O,G,L,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(O,U,L,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function o(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function p(O,U,L,G){let K=G.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let j=O.isInstancedMesh===!0?O.id:0,se=Y[j];se===void 0&&(se={},Y[j]=se);let Q=se[L.id];Q===void 0&&(Q={},se[L.id]=Q);let ue=Q[K];return ue===void 0&&(ue=f(o()),Q[K]=ue),ue}function f(O){let U=[],L=[],G=[];for(let K=0;K<t;K++)U[K]=0,L[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:G,object:O,attributes:{},index:null}}function m(O,U,L,G){let K=r.attributes,Y=U.attributes,j=0,se=L.getAttributes();for(let Q in se)if(se[Q].location>=0){let pe=K[Q],xe=Y[Q];if(xe===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),pe===void 0||pe.attribute!==xe||xe&&pe.data!==xe.data)return!0;j++}return r.attributesNum!==j||r.index!==G}function x(O,U,L,G){let K={},Y=U.attributes,j=0,se=L.getAttributes();for(let Q in se)if(se[Q].location>=0){let pe=Y[Q];pe===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(pe=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(pe=O.instanceColor));let xe={};xe.attribute=pe,pe&&pe.data&&(xe.data=pe.data),K[Q]=xe,j++}r.attributes=K,r.attributesNum=j,r.index=G}function M(){let O=r.newAttributes;for(let U=0,L=O.length;U<L;U++)O[U]=0}function v(O){g(O,0)}function g(O,U){let L=r.newAttributes,G=r.enabledAttributes,K=r.attributeDivisors;L[O]=1,G[O]===0&&(i.enableVertexAttribArray(O),G[O]=1),K[O]!==U&&(i.vertexAttribDivisor(O,U),K[O]=U)}function y(){let O=r.newAttributes,U=r.enabledAttributes;for(let L=0,G=U.length;L<G;L++)U[L]!==O[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function T(O,U,L,G,K,Y,j){j===!0?i.vertexAttribIPointer(O,U,L,K,Y):i.vertexAttribPointer(O,U,L,G,K,Y)}function w(O,U,L,G){M();let K=G.attributes,Y=L.getAttributes(),j=U.defaultAttributeValues;for(let se in Y){let Q=Y[se];if(Q.location>=0){let ue=K[se];if(ue===void 0&&(se==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),se==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor)),ue!==void 0){let pe=ue.normalized,xe=ue.itemSize,Ee=e.get(ue);if(Ee===void 0)continue;let ce=Ee.buffer,be=Ee.type,Re=Ee.bytesPerElement,Pe=be===i.INT||be===i.UNSIGNED_INT||ue.gpuType===ko;if(ue.isInterleavedBufferAttribute){let Me=ue.data,Ie=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Xe=ue.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ge=0;Ge<Q.locationSize;Ge++)g(Q.location+Ge,Me.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ge=0;Ge<Q.locationSize;Ge++)v(Q.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Ge=0;Ge<Q.locationSize;Ge++)T(Q.location+Ge,xe/Q.locationSize,be,pe,Ie*Re,(Xe+xe/Q.locationSize*Ge)*Re,Pe)}else{if(ue.isInstancedBufferAttribute){for(let Me=0;Me<Q.locationSize;Me++)g(Q.location+Me,ue.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Me=0;Me<Q.locationSize;Me++)v(Q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Me=0;Me<Q.locationSize;Me++)T(Q.location+Me,xe/Q.locationSize,be,pe,xe*Re,xe/Q.locationSize*Me*Re,Pe)}}else if(j!==void 0){let pe=j[se];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(Q.location,pe);break;case 3:i.vertexAttrib3fv(Q.location,pe);break;case 4:i.vertexAttrib4fv(Q.location,pe);break;default:i.vertexAttrib1fv(Q.location,pe)}}}}y()}function P(){N();for(let O in n){let U=n[O];for(let L in U){let G=U[L];for(let K in G){let Y=G[K];for(let j in Y)u(Y[j].object),delete Y[j];delete G[K]}}delete n[O]}}function S(O){if(n[O.id]===void 0)return;let U=n[O.id];for(let L in U){let G=U[L];for(let K in G){let Y=G[K];for(let j in Y)u(Y[j].object),delete Y[j];delete G[K]}}delete n[O.id]}function d(O){for(let U in n){let L=n[U];for(let G in L){let K=L[G];if(K[O.id]===void 0)continue;let Y=K[O.id];for(let j in Y)u(Y[j].object),delete Y[j];delete K[O.id]}}}function b(O){for(let U in n){let L=n[U],G=O.isInstancedMesh===!0?O.id:0,K=L[G];if(K!==void 0){for(let Y in K){let j=K[Y];for(let se in j)u(j[se].object),delete j[se];delete K[Y]}delete L[G],Object.keys(L).length===0&&delete n[U]}}}function N(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:N,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:v,disableUnusedAttributes:y}}function mx(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==mn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){let b=d===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==cn&&d!==Kt&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:P,samples:S}}function vx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,c=new it,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,m){let x=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,g=i.get(p);if(!s||x===null||x.length===0||r&&!v)r?u(null):l();else{let y=r?0:n,T=y*4,w=g.clippingState||null;o.value=w,w=u(x,f,T,m);for(let P=0;P!==T;++P)w[P]=t[P];g.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,f,m,x){let M=p!==null?p.length:0,v=null;if(M!==0){if(v=o.value,x!==!0||v===null){let g=m+M*4,y=f.matrixWorldInverse;c.getNormalMatrix(y),(v===null||v.length<g)&&(v=new Float32Array(g));for(let T=0,w=m;T!==M;++T,w+=4)a.copy(p[T]).applyMatrix4(y,c),a.normal.toArray(v,w),v[w+3]=a.constant}o.value=v,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}var hd=256,xx=3,bx=20,Id=256,Ld=16,yx=3,_x=new le,Mx=new ot,Cc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=_x}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=o.autoClear,f=o.autoClearColor,m=o.autoClearDepth,x=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(Mx));let v=new tr(n,s,u);return v.position.copy(c),v.update(o,e),o.autoClear=p,o.autoClearColor=f,o.autoClearDepth=m,o.autoClearStencil=x,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hd,ba(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===Yi?this._setSize(e.image.length===0?hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rc(e,!1,!1),n=Math.log2(e)-xx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sx(),this._integrationMaterial=wx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ld);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-yx)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(Id*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sx(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Id}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wx(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ld}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tx(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ax(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===ca||m===la)if(e.has(f)){let x=e.get(f).texture;return c(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let M=new Ma(x.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",l),c(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,x=m===ca||m===la,M=m===Ui||m===Yi;if(x||M){let v=t.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Cc(i)),v=x?n.fromEquirectangular(f,v):n.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{let y=f.image;return x&&y&&y.height>0||M&&y&&o(y)?(n===null&&(n=new Cc(i)),v=x?n.fromEquirectangular(f):n.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function c(f,m){return m===ca?f.mapping=Ui:m===la&&(f.mapping=Yi),f}function o(f){let m=0,x=6;for(let M=0;M<x;M++)f[M]!==void 0&&m++;return m===x}function l(f){let m=f.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Ex(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Rx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(x){let M=x.attributes;for(let v in M)e.update(M[v],i.ARRAY_BUFFER)}function p(x){let M=x.index,v=x.attributes.position,g=0;if(v===void 0)return;let y=M!==null?M.count:v.count-1,T=v.count>=65535?Ws:qs,w=new T(Math.ceil(y/3)*6,1),P=w.array;if(M!==null){let d=M.array;g=M.version;for(let b=0,N=0;b<y;b+=3){let I=d[b+0],O=d[b+1],U=d[b+2];P[N++]=I,P[N++]=O,P[N++]=O,P[N++]=U,P[N++]=U,P[N++]=I}}else{g=v.version;for(let d=0,b=0;d<y;d+=3){let N=d+0,I=d+1,O=d+2;P[b++]=N,P[b++]=I,P[b++]=I,P[b++]=O,P[b++]=O,P[b++]=N}}w.version=g;let S=r.get(x);S&&e.remove(S),r.set(x,w)}function f(x){let M=r.get(x);if(M){let v=x.index;v!==null&&M.version<v.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let M=s[x].deref();M!==void 0&&o(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:m}}function Cx(i,e,t){let n;function s(p){n=p}let r,a;function c(p){r=p.type,a=p.bytesPerElement}function o(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function l(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),t.update(f,n,m))}function u(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let M=0;for(let v=0;v<m;v++)M+=f[v];t.update(M,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Px(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ix(i,e,t){let n=new WeakMap,s=new Be;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,f=n.get(c);if(f===void 0||f.count!==p){let N=function(){d.dispose(),n.delete(c),c.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],T=0;m===!0&&(T=1),x===!0&&(T=2),M===!0&&(T=3);let w=c.attributes.position.count*T,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*P*4*p),d=new kr(S,w,P,p);d.type=Kt,d.needsUpdate=!0;let b=T*4;for(let I=0;I<p;I++){let O=v[I],U=g[I],L=y[I],G=w*P*4*I;for(let K=0;K<O.count;K++){let Y=K*b;m===!0&&(s.fromBufferAttribute(O,K),S[G+Y+0]=s.x,S[G+Y+1]=s.y,S[G+Y+2]=s.z,S[G+Y+3]=0),x===!0&&(s.fromBufferAttribute(U,K),S[G+Y+4]=s.x,S[G+Y+5]=s.y,S[G+Y+6]=s.z,S[G+Y+7]=0),M===!0&&(s.fromBufferAttribute(L,K),S[G+Y+8]=s.x,S[G+Y+9]=s.y,S[G+Y+10]=s.z,S[G+Y+11]=L.itemSize===4?s.w:1)}}f={count:p,texture:d,size:new tt(w,P)},n.set(c,f),c.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let x=c.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lx(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,p=l.geometry,f=e.get(l,p);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var Dx={[zl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function Nx(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new St;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let p=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(u,p),m=new pi(-1,1,1,-1,0,1),x=null,M=null,v=!1,g,y=null,T=[],w=!1,P=performance.now();this.setSize=function(S,d){a.setSize(S,d),c!==null&&c.setSize(S,d),o!==null&&o.setSize(S,d);for(let b=0;b<T.length;b++){let N=T[b];N.setSize&&N.setSize(S,d)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let d=a.width,b=a.height;T.length>0&&c===null&&(c=new Xt(d,b,{type:$t,depthBuffer:!1,stencilBuffer:!1}),o=new Xt(d,b,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&l===null&&(l=new kn(d,b),r===!0&&(l.format=mi,l.type=gs)),a.dispose(),a.depthTexture=N?l:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<T.length;I++){let O=T[I];O.setSize&&O.setSize(d,b),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(S,d){if(v||S.toneMapping===Vn&&T.length===0)return!1;if(y=d,d!==null){let b=d.width,N=d.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return w===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Vn,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,v=!0;let d=performance.now(),b=(d-P)/1e3;P=d;let N=a,I=c;for(let O=0;O<T.length;O++){let U=T[O];U.enabled!==!1&&(U.render(S,I,N,b),U.needsSwap!==!1&&(N=I,I=I===c?o:c))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,p.defines={},yt.getTransfer(x)===Pt&&(p.defines.SRGB_TRANSFER="");let O=Dx[M];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(y),S.render(f,m),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var Dd=new Wt,Nd=new kn(1,1),Fd=new jr(1),Ud=new kr,Od=new So,Bd=new Kr,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),tn(t,n)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),tn(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),tn(t,n)}}function Vx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Lc(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function Jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lc(Nd):r=Dd,t.setTexture2D(e||r,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Od,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lc(Fd):r=Bd,t.setTextureCube(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ud,s)}function eb(i){switch(i){case 5126:return Fx;case 35664:return Ux;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Hx;case 35668:case 35672:return qx;case 35669:case 35673:return Wx;case 5125:return Xx;case 36294:return Kx;case 36295:return jx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Qx}}function tb(i,e){i.uniform1fv(this.addr,e)}function nb(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function ib(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function sb(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function rb(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ab(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ob(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cb(i,e){i.uniform1iv(this.addr,e)}function lb(i,e){i.uniform2iv(this.addr,e)}function ub(i,e){i.uniform3iv(this.addr,e)}function hb(i,e){i.uniform4iv(this.addr,e)}function fb(i,e){i.uniform1uiv(this.addr,e)}function db(i,e){i.uniform2uiv(this.addr,e)}function pb(i,e){i.uniform3uiv(this.addr,e)}function mb(i,e){i.uniform4uiv(this.addr,e)}function gb(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lc(Nd):a=Dd;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function vb(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Od,r[a])}function xb(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lc(Fd):a=Bd;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function bb(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ud,r[a])}function yb(i){switch(i){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return cb;case 35667:case 35671:return lb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return bb}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function vd(i,e){i.seq.push(e),i.map[e.id]=e}function _b(i,e,t){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){vd(t,l===void 0?new mu(c,i,e):new gu(c,i,e));break}else{let p=t.map[c];p===void 0&&(p=new vu(c),vd(t,p)),t=p}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);_b(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function xd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mb=37297,Sb=0;function wb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var bd=new it;function Tb(i){yt._getMatrix(bd,yt.workingColorSpace,i);let e=`mat3( ${bd.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wb(i.getShaderSource(e),c)}else return r}function Ab(i,e){let t=Tb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eb={[zl]:"Linear",[kl]:"Reinhard",[Gl]:"Cineon",[Vl]:"ACESFilmic",[ql]:"AgX",[Wl]:"Neutral",[Hl]:"Custom"};function Rb(i,e){let t=Eb[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new le;function Cb(){yt.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Ib(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function _a(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(Db,Nb)}function Nb(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xu(t)}var Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(Fb,Ub)}function Ub(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ob={[aa]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Bb(i){return Ob[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zb={[Yi]:"ENVMAP_MODE_REFRACTION"};function kb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Vb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[i.combine]||"ENVMAP_BLENDING_NONE"}function Hb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=Bb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kb(t),p=Vb(t),f=Pb(t),m=Ib(r),x=s.createProgram(),M,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),v.length>0&&(v+=`
`)):(M=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),v=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?bt.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=xu(a),a=_d(a,t),a=Md(a,t),c=xu(c),c=_d(c,t),c=Md(c,t),a=Sd(a),c=Sd(c),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=g+M+a,T=g+v+c,w=xd(s,s.VERTEX_SHADER,y),P=xd(s,s.FRAGMENT_SHADER,T);s.attachShader(x,w),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(P)||"",G=O.trim(),K=U.trim(),Y=L.trim(),j=!0,se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,P);else{let Q=yd(s,w,"vertex"),ue=yd(s,P,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+Q+`
`+ue)}else G!==""?et("WebGLProgram: Program Info Log:",G):(K===""||Y==="")&&(se=!1);se&&(I.diagnostics={runnable:j,programLog:G,vertexShader:{log:K,prefix:M},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(w),s.deleteShader(P),d=new lr(s,x),b=Lb(s,x)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,Mb)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=P,this}var qb=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}};function Wb(i){return i===Ji||i===ma||i===ga}function Xb(i,e,t,n,s,r){let a=new Vs,c=new bu,o=new Set,l=[],u=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return o.add(d),d===0?"uv":`uv${d}`}function x(d,b,N,I,O,U){let L=I.fog,G=O.geometry,K=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,j=e.get(d.envMap||K,Y),se=f[d.type],Q=n.precision;d.precision!==null&&(Q=n.getMaxPrecision(d.precision),Q!==d.precision&&et("WebGLProgram.getParameters:",d.precision,"not supported, using",Q,"instead."));let ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pe=ue!==void 0?ue.length:0,xe=0;G.morphAttributes.position!==void 0&&(xe=1),G.morphAttributes.normal!==void 0&&(xe=2),G.morphAttributes.color!==void 0&&(xe=3);let Ee,ce,be,Re;if(se){let te=xi[se];Ee=te.vertexShader,ce=te.fragmentShader}else{Ee=d.vertexShader,ce=d.fragmentShader;let te=c.getVertexShaderStage(d),Se=c.getFragmentShaderStage(d);c.update(d,te,Se),be=te.id,Re=Se.id}let Pe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,Xe=O.isBatchedMesh===!0,Ge=!!d.map,He=!!d.matcap,Ye=!!j,ze=Ye&&j.isPMREMTexture===!0,lt=!!d.aoMap,st=!!d.lightMap,ut=!!d.bumpMap&&d.wireframe===!1,ct=!!d.normalMap,rt=!!d.displacementMap,pt=!!d.emissiveMap,oe=!!d.metalnessMap,Oe=!!d.roughnessMap,Ke=d.anisotropy>0,H=d.clearcoat>0,q=d.diffuseRoughness>0,ee=d.dispersion>0,ne=d.retroreflectivity>0,re=d.iridescence>0,ve=d.sheen>0,Te=d.transmission>0,Ae=Ke&&!!d.anisotropyMap,C=H&&!!d.clearcoatMap,h=H&&!!d.clearcoatNormalMap,_=H&&!!d.clearcoatRoughnessMap,A=q&&!!d.diffuseRoughnessMap,E=re&&!!d.iridescenceMap,F=re&&!!d.iridescenceThicknessMap,k=ve&&!!d.sheenColorMap,B=ve&&!!d.sheenRoughnessMap,V=!!d.specularMap,W=!!d.specularColorMap,ie=!!d.specularIntensityMap,D=Te&&!!d.transmissionMap,J=Te&&!!d.thicknessMap,z=!!d.gradientMap,X=!!d.alphaMap,ae=d.alphaTest>0,me=!!d.alphaHash,_e=!!d.extensions,he=Vn;d.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(he=i.toneMapping);let Fe=ze?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,$={shaderID:se,shaderType:d.type,shaderName:d.name,vertexShader:Ee,fragmentShader:ce,defines:d.defines,customVertexShaderID:be,customFragmentShaderID:Re,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Q,batching:Xe,batchingColor:Xe&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ge,matcap:He,envMap:Ye,envMapMode:Ye&&j.mapping,envMapPMREM:ze,envMapMaxLod:ze?Fe.length-1:null,envMapSize:ze?Fe[0].width:null,aoMap:lt,lightMap:st,bumpMap:ut,normalMap:ct,displacementMap:rt,emissiveMap:pt,normalMapObjectSpace:ct&&d.normalMapType===Kf,normalMapTangentSpace:ct&&d.normalMapType===Mc,packedNormalMap:ct&&d.normalMapType===Mc&&Wb(d.normalMap.format),metalnessMap:oe,roughnessMap:Oe,anisotropy:Ke,anisotropyMap:Ae,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:h,clearcoatRoughnessMap:_,diffuseRoughness:q,diffuseRoughnessMap:A,dispersion:ee,retroreflection:ne,iridescence:re,iridescenceMap:E,iridescenceThicknessMap:F,sheen:ve,sheenColorMap:k,sheenRoughnessMap:B,specularMap:V,specularColorMap:W,specularIntensityMap:ie,transmission:Te,transmissionMap:D,thicknessMap:J,gradientMap:z,opaque:d.transparent===!1&&d.blending===sr&&d.alphaToCoverage===!1,alphaMap:X,alphaTest:ae,alphaHash:me,combine:d.combine,mapUv:Ge&&m(d.map.channel),aoMapUv:lt&&m(d.aoMap.channel),lightMapUv:st&&m(d.lightMap.channel),bumpMapUv:ut&&m(d.bumpMap.channel),normalMapUv:ct&&m(d.normalMap.channel),displacementMapUv:rt&&m(d.displacementMap.channel),emissiveMapUv:pt&&m(d.emissiveMap.channel),metalnessMapUv:oe&&m(d.metalnessMap.channel),roughnessMapUv:Oe&&m(d.roughnessMap.channel),anisotropyMapUv:Ae&&m(d.anisotropyMap.channel),clearcoatMapUv:C&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:A&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:E&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:F&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:k&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:B&&m(d.sheenRoughnessMap.channel),specularMapUv:V&&m(d.specularMap.channel),specularColorMapUv:W&&m(d.specularColorMap.channel),specularIntensityMapUv:ie&&m(d.specularIntensityMap.channel),transmissionMapUv:D&&m(d.transmissionMap.channel),thicknessMapUv:J&&m(d.thicknessMap.channel),alphaMapUv:X&&m(d.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ct||Ke),vertexNormals:!!G.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Ge||X),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||G.attributes.normal===void 0&&ct===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:xe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(te=>te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ge&&d.map.isVideoTexture===!0&&yt.getTransfer(d.map.colorSpace)===Pt,decodeVideoTextureEmissive:pt&&d.emissiveMap.isVideoTexture===!0&&yt.getTransfer(d.emissiveMap.colorSpace)===Pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===xt,flipSided:d.side===on,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:_e&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&d.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return $.vertexUv1s=o.has(1),$.vertexUv2s=o.has(2),$.vertexUv3s=o.has(3),o.clear(),$}function M(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let N in d.defines)b.push(N),b.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(v(b,d),g(b,d)),b.push(d.customProgramCacheKey),b.join()}function v(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function g(d,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let b=f[d.type],N;if(b){let I=xi[b];N=rd.clone(I.uniforms)}else N=d.uniforms;return N}function T(d,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new Hb(i,b,d,s),l.push(N),u.set(b,N)),N}function w(d){if(--d.usedTimes===0){let b=l.indexOf(d);l[b]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function P(d){c.remove(d)}function S(){c.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:P,programs:l,dispose:S}}function Kb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function c(f,m,x,M,v,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:m,material:x,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=x,y.materialVariant=a(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=v,y.group=g),e++,y}function o(f,m,x,M,v,g,y){y.reversedDepth===!0&&(v=-v);let T=c(f,m,x,M,v,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function l(f,m,x,M,v,g){let y=c(f,m,x,M,v,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,m){t.length>1&&t.sort(f||jb),n.length>1&&n.sort(m||Td),s.length>1&&s.sort(m||Td)}function p(){for(let f=e,m=i.length;f<m;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:p,sort:u}}function Yb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ad,i.set(n,[a])):s>=r.length?(a=new Ad,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new ot};break;case"SpotLight":t={position:new le,direction:new le,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new le,halfWidth:new le,halfHeight:new le};break}return i[e.id]=t,t}}}function Zb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $b=0;function Qb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ey(i){let e=new Jb,t=Zb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new le,r=new We,a=new We;function c(l){let u=0,p=0,f=0,m=0,x=0,M=0,v=0,g=0,y=0,T=0,w=0,P=0,S=0,d=0,b=0,N=0;l.sort(Qb);for(let O=0,U=l.length;O<U;O++){let L=l[O],G=L.color,K=L.intensity,Y=L.distance,j=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ji?j=L.shadow.map.texture:j=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*K,p+=G.g*K,f+=G.b*K;else if(L.isSunLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,ue=t.get(L);ue.shadowIntensity=Q.intensity,ue.shadowBias=Q.bias,ue.shadowNormalBias=Q.normalBias,ue.shadowRadius=Q.radius,ue.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=ue,n.sunShadowMap[x]=j;let pe=Q.getViewportCount();for(let xe=0;xe<pe;xe++)n.sunShadowMatrix[M+xe]=Q.getMatrix(xe),n.sunShadowCascade[M+xe]=Q._cascadeData[xe];M+=pe,x++}n.sun[m]=se,m++}else if(L.isDirectionalLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,ue=t.get(L);ue.shadowIntensity=Q.intensity,ue.shadowBias=Q.bias,ue.shadowNormalBias=Q.normalBias,ue.shadowRadius=Q.radius,ue.shadowMapSize=Q.mapSize,n.directionalShadow[v]=ue,n.directionalShadowMap[v]=j,n.directionalShadowMatrix[v]=L.shadow.matrix,P++}n.directional[v]=se,v++}else if(L.isSpotLight){let se=e.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(G).multiplyScalar(K),se.distance=Y,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,n.spot[y]=se;let Q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Q.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[y]=Q.matrix,L.castShadow){let ue=t.get(L);ue.shadowIntensity=Q.intensity,ue.shadowBias=Q.bias,ue.shadowNormalBias=Q.normalBias,ue.shadowRadius=Q.radius,ue.shadowMapSize=Q.mapSize,n.spotShadow[y]=ue,n.spotShadowMap[y]=j,d++}y++}else if(L.isRectAreaLight){let se=e.get(L);se.color.copy(G).multiplyScalar(K),se.halfWidth.set(L.width*.5,0,0),se.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=se,T++}else if(L.isPointLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let Q=L.shadow,ue=t.get(L);ue.shadowIntensity=Q.intensity,ue.shadowBias=Q.bias,ue.shadowNormalBias=Q.normalBias,ue.shadowRadius=Q.radius,ue.shadowMapSize=Q.mapSize,ue.shadowCameraNear=Q.camera.near,ue.shadowCameraFar=Q.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=se,g++}else if(L.isHemisphereLight){let se=e.get(L);se.skyColor.copy(L.color).multiplyScalar(K),se.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[w]=se,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=f;let I=n.hash;(I.sunLength!==m||I.directionalLength!==v||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==T||I.hemiLength!==w||I.numSunShadows!==x||I.numDirectionalShadows!==P||I.numPointShadows!==S||I.numSpotShadows!==d||I.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=v,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,I.sunLength=m,I.directionalLength=v,I.pointLength=g,I.spotLength=y,I.rectAreaLength=T,I.hemiLength=w,I.numSunShadows=x,I.numDirectionalShadows=P,I.numPointShadows=S,I.numSpotShadows=d,I.numSpotMaps=b,n.version=$b++)}function o(l,u){let p=0,f=0,m=0,x=0,M=0,v=0,g=u.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let w=l[y];if(w.isSunLight){let P=n.sun[p];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),f++}else if(w.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let P=n.point[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let P=n.hemi[v];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),v++}}}return{setup:c,setupView:o,state:n}}function Ed(i){let e=new ey(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function c(p){n.push(p)}function o(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function ty(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new Ed(i),e.set(s,[c])):r>=a.length?(c=new Ed(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sy=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],ry=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],Rd=new We,ya=new le,du=new le;function ay(i,e,t){let n=new hi,s=new tt,r=new tt,a=new Be,c=new Ro,o=new Co,l={},u=t.maxTextureSize,p={[Gn]:on,[on]:Gn,[xt]:xt},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Lt(x,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let g=this.type;this.render=function(S,d,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===Tf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ds),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&d.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(K=>K.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,K=S.length;G<K;G++){let Y=S[G],j=Y.shadow;if(j===void 0){et("WebGLShadowMap:",Y,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let se=j.getFrameExtents();s.multiply(se),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,j.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Q,j.map===null||L===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===ir){if(Y.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Xt(s.x,s.y,{format:Ji,type:$t,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),j.map.texture.name=Y.name+".shadowMap",j.map.depthTexture=new kn(s.x,s.y,Kt),j.map.depthTexture.name=Y.name+".shadowMapDepth",j.map.depthTexture.format=ci,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=It,j.map.depthTexture.magFilter=It}else Y.isPointLight?(j.map=new Ma(s.x),j.map.depthTexture=new jr(s.x,Cn)):(j.map=new Xt(s.x,s.y),j.map.depthTexture=new kn(s.x,s.y,Cn)),j.map.depthTexture.name=Y.name+".shadowMap",j.map.depthTexture.format=ci,this.type===aa?(j.map.depthTexture.compareFunction=Q?eu:xa,j.map.depthTexture.minFilter=Ct,j.map.depthTexture.magFilter=Ct):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=It,j.map.depthTexture.magFilter=It);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ue=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Y.isPointLight!==!0&&j.updateMatrices(Y,b);let pe=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:b.layers;for(let xe=0;xe<ue;xe++){let Ee=j.getCamera(xe);if(Y.isPointLight){let ce=j.camera,be=j.matrix,Re=Y.distance||ce.far;Re!==ce.far&&(ce.far=Re,ce.updateProjectionMatrix()),ya.setFromMatrixPosition(Y.matrixWorld),ce.position.copy(ya),du.copy(ce.position),du.add(sy[xe]),ce.up.copy(ry[xe]),ce.lookAt(du),ce.updateMatrixWorld(),be.makeTranslation(-ya.x,-ya.y,-ya.z),Rd.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Rd,ce.coordinateSystem,ce.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(j.map),i.clear());let ce=j.getViewport(xe);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),U.viewport(a)}n=j.getFrustum(xe),w(d,b,Ee,Y,pe,this.type)}j.isPointLightShadow!==!0&&this.type===ir&&y(j,b),j.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(N,I,O)};function y(S,d){let b=e.update(M);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xt(s.x,s.y,{format:Ji,type:$t}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,b,f,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,b,m,M,null)}function T(S,d,b,N){let I=null,O=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)I=O;else if(I=b.isPointLight===!0?o:c,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let U=I.uuid,L=d.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let K=G[L];K===void 0&&(K=I.clone(),G[L]=K,d.addEventListener("dispose",P)),I=K}if(I.visible=d.visible,I.wireframe=d.wireframe,N===ir?I.side=d.shadowSide!==null?d.shadowSide:d.side:I.side=d.shadowSide!==null?d.shadowSide:p[d.side],I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=b}return I}function w(S,d,b,N,I,O){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===ir)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let G=e.update(S),K=S.material;if(Array.isArray(K)){let Y=G.groups;for(let j=0,se=Y.length;j<se;j++){let Q=Y[j],ue=K[Q.materialIndex];if(ue&&ue.visible){let pe=T(S,ue,N,O);S.onBeforeShadow(i,S,d,b,G,pe,Q),i.renderBufferDirect(b,null,G,pe,S,Q),S.onAfterShadow(i,S,d,b,G,pe,Q)}}}else if(K.visible){let Y=T(S,K,N,O);S.onBeforeShadow(i,S,d,b,G,Y,null),i.renderBufferDirect(b,null,G,Y,S,null),S.onAfterShadow(i,S,d,b,G,Y,null)}}let L=S.children;for(let G=0,K=L.length;G<K;G++)w(L[G],d,b,N,I,O)}function P(S){S.target.removeEventListener("dispose",P);for(let b in l){let N=l[b],I=S.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function oy(i,e){function t(){let D=!1,J=new Be,z=null,X=new Be(0,0,0,0);return{setMask:function(ae){z!==ae&&!D&&(i.colorMask(ae,ae,ae,ae),z=ae)},setLocked:function(ae){D=ae},setClear:function(ae,me,_e,he,Fe){Fe===!0&&(ae*=he,me*=he,_e*=he),J.set(ae,me,_e,he),X.equals(J)===!1&&(i.clearColor(ae,me,_e,he),X.copy(J))},reset:function(){D=!1,z=null,X.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,z=null,X=null,ae=null;return{setReversed:function(me){if(J!==me){let _e=e.get("EXT_clip_control");me?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),J=me;let he=ae;ae=null,this.setClear(he)}},getReversed:function(){return J},setTest:function(me){me?Me(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(me){z!==me&&!D&&(i.depthMask(me),z=me)},setFunc:function(me){if(J&&(me=id[me]),X!==me){switch(me){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case oi:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=me}},setLocked:function(me){D=me},setClear:function(me){ae!==me&&(ae=me,J&&(me=1-me),i.clearDepth(me))},reset:function(){D=!1,z=null,X=null,ae=null,J=!1}}}function s(){let D=!1,J=null,z=null,X=null,ae=null,me=null,_e=null,he=null,Fe=null;return{setTest:function($){D||($?Me(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function($){J!==$&&!D&&(i.stencilMask($),J=$)},setFunc:function($,te,Se){(z!==$||X!==te||ae!==Se)&&(i.stencilFunc($,te,Se),z=$,X=te,ae=Se)},setOp:function($,te,Se){(me!==$||_e!==te||he!==Se)&&(i.stencilOp($,te,Se),me=$,_e=te,he=Se)},setLocked:function($){D=$},setClear:function($){Fe!==$&&(i.clearStencil($),Fe=$)},reset:function(){D=!1,J=null,z=null,X=null,ae=null,me=null,_e=null,he=null,Fe=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},p={},f={},m=new WeakMap,x=[],M=null,v=!1,g=null,y=null,T=null,w=null,P=null,S=null,d=null,b=new ot(0,0,0),N=0,I=!1,O=null,U=null,L=null,G=null,K=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,se=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=se>=1):Q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=se>=2);let ue=null,pe={},xe=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),ce=new Be().fromArray(xe),be=new Be().fromArray(Ee);function Re(D,J,z,X){let ae=new Uint8Array(4),me=i.createTexture();i.bindTexture(D,me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<z;_e++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(J+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return me}let Pe={};Pe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Me(i.DEPTH_TEST),a.setFunc(oi),ct(!1),rt(Dl),Me(i.CULL_FACE),st(ds);function Me(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ie(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Xe(D,J){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[D]===J?!1:(i.bindFramebuffer(D,J),f[D]=J,!0)}function Ge(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function He(D,J){let z=x,X=!1;if(D){z=m.get(J),z===void 0&&(z=[],m.set(J,z));let ae=D.textures;if(z.length!==ae.length||z[0]!==i.COLOR_ATTACHMENT0){for(let me=0,_e=ae.length;me<_e;me++)z[me]=i.COLOR_ATTACHMENT0+me;z.length=ae.length,X=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,X=!0);X&&i.drawBuffers(z)}function Ye(D){return M!==D?(i.useProgram(D),M=D,!0):!1}let ze={[ms]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};ze[Rf]=i.MIN,ze[Cf]=i.MAX;let lt={[Pf]:i.ZERO,[Bo]:i.ONE,[If]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function st(D,J,z,X,ae,me,_e,he,Fe,$){if(D===ds){v===!0&&(Ie(i.BLEND),v=!1);return}if(v===!1&&(Me(i.BLEND),v=!0),D!==ps){if(D!==g||$!==I){if((y!==ms||P!==ms)&&(i.blendEquation(i.FUNC_ADD),y=ms,P=ms),$)switch(D){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",D);break}else switch(D){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",D);break}T=null,w=null,S=null,d=null,b.set(0,0,0),N=0,g=D,I=$}return}ae=ae||J,me=me||z,_e=_e||X,(J!==y||ae!==P)&&(i.blendEquationSeparate(ze[J],ze[ae]),y=J,P=ae),(z!==T||X!==w||me!==S||_e!==d)&&(i.blendFuncSeparate(lt[z],lt[X],lt[me],lt[_e]),T=z,w=X,S=me,d=_e),(he.equals(b)===!1||Fe!==N)&&(i.blendColor(he.r,he.g,he.b,Fe),b.copy(he),N=Fe),g=D,I=!1}function ut(D,J){D.side===xt?Ie(i.CULL_FACE):Me(i.CULL_FACE);let z=D.side===on;J&&(z=!z),ct(z),D.blending===sr&&D.transparent===!1?st(ds):st(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let X=D.stencilWrite;c.setTest(X),X&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(D){O!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),O=D)}function rt(D){D!==Sf?(Me(i.CULL_FACE),D!==U&&(D===Dl?i.cullFace(i.BACK):D===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),U=D}function pt(D){D!==L&&(j&&i.lineWidth(D),L=D)}function oe(D,J,z){D?(Me(i.POLYGON_OFFSET_FILL),(G!==J||K!==z)&&(G=J,K=z,a.getReversed()&&(J=-J,z=-z),i.polygonOffset(J,z))):Ie(i.POLYGON_OFFSET_FILL)}function Oe(D){D?Me(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function Ke(D){D===void 0&&(D=i.TEXTURE0+Y-1),ue!==D&&(i.activeTexture(D),ue=D)}function H(D,J,z){z===void 0&&(ue===null?z=i.TEXTURE0+Y-1:z=ue);let X=pe[z];X===void 0&&(X={type:void 0,texture:void 0},pe[z]=X),(X.type!==D||X.texture!==J)&&(ue!==z&&(i.activeTexture(z),ue=z),i.bindTexture(D,J||Pe[D]),X.type=D,X.texture=J)}function q(){let D=pe[ue];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(D){at("WebGLState:",D)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(D){at("WebGLState:",D)}}function re(){try{i.texSubImage2D(...arguments)}catch(D){at("WebGLState:",D)}}function ve(){try{i.texSubImage3D(...arguments)}catch(D){at("WebGLState:",D)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(D){at("WebGLState:",D)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(D){at("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){at("WebGLState:",D)}}function h(){try{i.texStorage3D(...arguments)}catch(D){at("WebGLState:",D)}}function _(){try{i.texImage2D(...arguments)}catch(D){at("WebGLState:",D)}}function A(){try{i.texImage3D(...arguments)}catch(D){at("WebGLState:",D)}}function E(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function F(D,J){p[D]!==J&&(i.pixelStorei(D,J),p[D]=J)}function k(D){ce.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ce.copy(D))}function B(D){be.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),be.copy(D))}function V(D,J){let z=l.get(J);z===void 0&&(z=new WeakMap,l.set(J,z));let X=z.get(D);X===void 0&&(X=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,X,X),z.set(D,X))}function W(D,J,z){let ae=l.get(J).get(D);o[ae]!==z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,z),o[ae]=z)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},ue=null,pe={},f={},o={},m=new WeakMap,x=[],M=null,v=!1,g=null,y=null,T=null,w=null,P=null,S=null,d=null,b=new ot(0,0,0),N=0,I=!1,O=null,U=null,L=null,G=null,K=null,ce.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:Me,disable:Ie,bindFramebuffer:Xe,getBoundFramebuffer:Ge,drawBuffers:He,useProgram:Ye,setBlending:st,setMaterial:ut,setFlipSided:ct,setCullFace:rt,setLineWidth:pt,setPolygonOffset:oe,setScissorTest:Oe,activeTexture:Ke,bindTexture:H,unbindTexture:q,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:_,texImage3D:A,pixelStorei:F,getParameter:E,updateUBOMapping:V,uniformBlockBinding:W,texStorage2D:C,texStorage3D:h,texSubImage2D:re,texSubImage3D:ve,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ae,scissor:k,viewport:B,reset:ie}}function cy(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,p=new Set,f,m=new WeakMap,x=new Set,M=new FinalizationRegistry(C=>x.delete(C)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,h){return v?new OffscreenCanvas(C,h):zs("canvas")}function y(C,h,_){let A=1,E=Ae(C);if((E.width>_||E.height>_)&&(A=_/Math.max(E.width,E.height)),A<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let F=Math.floor(A*E.width),k=Math.floor(A*E.height);f===void 0&&(f=g(F,k));let B=h?g(F,k):f;return B.width=F,B.height=k,B.getContext("2d").drawImage(C,0,0,F,k),et("WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+F+"x"+k+")."),B}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),C;return C}function T(C){return C.type===Kt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){i.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,h,_,A,E,F=!1){if(C!==null){if(i[C]!==void 0)return i[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let k;A&&(k=e.get("EXT_texture_norm16"),k||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=h;if(h===i.RED&&(_===i.FLOAT&&(B=i.R32F),_===i.HALF_FLOAT&&(B=i.R16F),_===i.UNSIGNED_BYTE&&(B=i.R8),_===i.UNSIGNED_SHORT&&k&&(B=k.R16_EXT),_===i.SHORT&&k&&(B=k.R16_SNORM_EXT)),h===i.RED_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.R8UI),_===i.UNSIGNED_SHORT&&(B=i.R16UI),_===i.UNSIGNED_INT&&(B=i.R32UI),_===i.BYTE&&(B=i.R8I),_===i.SHORT&&(B=i.R16I),_===i.INT&&(B=i.R32I)),h===i.RG&&(_===i.FLOAT&&(B=i.RG32F),_===i.HALF_FLOAT&&(B=i.RG16F),_===i.UNSIGNED_BYTE&&(B=i.RG8),_===i.UNSIGNED_SHORT&&k&&(B=k.RG16_EXT),_===i.SHORT&&k&&(B=k.RG16_SNORM_EXT)),h===i.RG_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.RG8UI),_===i.UNSIGNED_SHORT&&(B=i.RG16UI),_===i.UNSIGNED_INT&&(B=i.RG32UI),_===i.BYTE&&(B=i.RG8I),_===i.SHORT&&(B=i.RG16I),_===i.INT&&(B=i.RG32I)),h===i.RGB_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.RGB8UI),_===i.UNSIGNED_SHORT&&(B=i.RGB16UI),_===i.UNSIGNED_INT&&(B=i.RGB32UI),_===i.BYTE&&(B=i.RGB8I),_===i.SHORT&&(B=i.RGB16I),_===i.INT&&(B=i.RGB32I)),h===i.RGBA_INTEGER&&(_===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),_===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),_===i.UNSIGNED_INT&&(B=i.RGBA32UI),_===i.BYTE&&(B=i.RGBA8I),_===i.SHORT&&(B=i.RGBA16I),_===i.INT&&(B=i.RGBA32I)),h===i.RGB&&(_===i.UNSIGNED_SHORT&&k&&(B=k.RGB16_EXT),_===i.SHORT&&k&&(B=k.RGB16_SNORM_EXT),_===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),_===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),h===i.RGBA){let V=F?Br:yt.getTransfer(E);_===i.FLOAT&&(B=i.RGBA32F),_===i.HALF_FLOAT&&(B=i.RGBA16F),_===i.UNSIGNED_BYTE&&(B=V===Pt?i.SRGB8_ALPHA8:i.RGBA8),_===i.UNSIGNED_SHORT&&k&&(B=k.RGBA16_EXT),_===i.SHORT&&k&&(B=k.RGBA16_SNORM_EXT),_===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),_===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function d(C,h){let _;return C?h===null||h===Cn||h===gs?_=i.DEPTH24_STENCIL8:h===Kt?_=i.DEPTH32F_STENCIL8:h===ar&&(_=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Cn||h===gs?_=i.DEPTH_COMPONENT24:h===Kt?_=i.DEPTH_COMPONENT32F:h===ar&&(_=i.DEPTH_COMPONENT16),_}function b(C,h){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Ct?Math.log2(Math.max(h.width,h.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?h.mipmaps.length:1}function N(C){let h=new WeakRef(C);n.get(C).__ref=h,x.add(h),M.register(C,h,h)}function I(C){let h=n.get(C).__ref;h!==void 0&&(x.delete(h),M.unregister(h))}function O(C){L(C.target)}function U(C){G(C.target)}function L(C){C.removeEventListener("dispose",O),I(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&p.delete(C)}function G(C){C.removeEventListener("dispose",U),I(C),se(C)}function K(){for(let C of x){let h=C.deref();h!==void 0&&(h.isRenderTarget===!0?G(h):L(h))}x.clear(),p.clear()}function Y(C){let h=n.get(C);if(h.__webglInit===void 0)return;let _=C.source,A=m.get(_);if(A){let E=A[h.__cacheKey];E.usedTimes--,E.usedTimes===0&&j(C),Object.keys(A).length===0&&m.delete(_)}n.remove(C)}function j(C){let h=n.get(C);i.deleteTexture(h.__webglTexture);let _=C.source,A=m.get(_);delete A[h.__cacheKey],a.memory.textures--}function se(C){let h=n.get(C);h.__depthDisposeCallback&&h.__depthDisposeCallback();let _=C.depthTexture;if(_&&_.renderTarget===C&&L(_),C.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(h.__webglFramebuffer[E]))for(let F=0;F<h.__webglFramebuffer[E].length;F++)i.deleteFramebuffer(h.__webglFramebuffer[E][F]);else i.deleteFramebuffer(h.__webglFramebuffer[E]);h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer[E])}else{if(Array.isArray(h.__webglFramebuffer))for(let E=0;E<h.__webglFramebuffer.length;E++)i.deleteFramebuffer(h.__webglFramebuffer[E]);else i.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&i.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let E=0;E<h.__webglColorRenderbuffer.length;E++)h.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(h.__webglColorRenderbuffer[E]);h.__webglDepthRenderbuffer&&i.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let A=C.textures;for(let E=0,F=A.length;E<F;E++){let k=n.get(A[E]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(A[E])}n.remove(C)}let Q=0;function ue(){Q=0}function pe(){return Q}function xe(C){Q=C}function Ee(){let C=Q;return C>=s.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,C}function ce(C){let h=[];return h.push(C.wrapS),h.push(C.wrapT),h.push(C.wrapR||0),h.push(C.magFilter),h.push(C.minFilter),h.push(C.anisotropy),h.push(C.internalFormat),h.push(C.format),h.push(C.type),h.push(C.generateMipmaps),h.push(C.mipmapsAutoUpdate),h.push(C.premultiplyAlpha),h.push(C.flipY),h.push(C.unpackAlignment),h.push(C.colorSpace),h.join()}function be(C,h){let _=n.get(C);if(C.isVideoTexture&&ve(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&_.__version!==C.version){let A=C.image;if(A===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(A.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{st(_,C,h);return}}else C.isExternalTexture&&(_.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,_.__webglTexture,i.TEXTURE0+h)}function Re(C,h){let _=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&_.__version!==C.version){st(_,C,h);return}else C.isExternalTexture&&(_.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,_.__webglTexture,i.TEXTURE0+h)}function Pe(C,h){let _=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&_.__version!==C.version){st(_,C,h);return}t.bindTexture(i.TEXTURE_3D,_.__webglTexture,i.TEXTURE0+h)}function Me(C,h){let _=n.get(C);if(C.version>0&&_.__version!==C.version){ut(_,C,h);return}t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+h)}let Ie={[Tn]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[Os]:i.MIRRORED_REPEAT},Xe={[It]:i.NEAREST,[rr]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[sn]:i.LINEAR_MIPMAP_LINEAR},Ge={[Yf]:i.NEVER,[tu]:i.ALWAYS,[Jf]:i.LESS,[xa]:i.LEQUAL,[Zf]:i.EQUAL,[eu]:i.GEQUAL,[$f]:i.GREATER,[Qf]:i.NOTEQUAL};function He(C,h){let _=h.magFilter,A=h.minFilter;if(h.type===Kt&&h.format!==ci&&h.format!==mi&&e.has("OES_texture_float_linear")===!1&&((_!==It||A!==It&&A!==rr)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),_=It,A=A!==It&&A!==Ct&&h.mipmaps.length>0?rr:It),i.texParameteri(C,i.TEXTURE_WRAP_S,Ie[h.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ie[h.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ie[h.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Xe[_]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Xe[A]),h.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ge[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===It||h.minFilter!==ua&&h.minFilter!==sn||h.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||n.get(h).__currentAnisotropy){let E=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),n.get(h).__currentAnisotropy=h.anisotropy}}}function Ye(C,h){let _=!1;C.__webglInit===void 0&&(C.__webglInit=!0,h.addEventListener("dispose",O),N(h));let A=h.source,E=m.get(A);E===void 0&&(E={},m.set(A,E));let F=ce(h);if(F!==C.__cacheKey){E[F]===void 0&&(E[F]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,_=!0),E[F].usedTimes++;let k=E[C.__cacheKey];k!==void 0&&(E[C.__cacheKey].usedTimes--,k.usedTimes===0&&j(h)),C.__cacheKey=F,C.__webglTexture=E[F].texture}return _}function ze(C,h,_){return Math.floor(Math.floor(C/_)/h)}function lt(C,h,_,A){let F=C.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,h.width,h.height,_,A,h.data);else{F.sort((ie,D)=>ie.start-D.start);let k=0;for(let ie=1;ie<F.length;ie++){let D=F[k],J=F[ie],z=D.start+D.count,X=ze(J.start,h.width,4),ae=ze(D.start,h.width,4);J.start<=z+1&&X===ae&&ze(J.start+J.count-1,h.width,4)===X?D.count=Math.max(D.count,J.start+J.count-D.start):(++k,F[k]=J)}F.length=k+1;let B=t.getParameter(i.UNPACK_ROW_LENGTH),V=t.getParameter(i.UNPACK_SKIP_PIXELS),W=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,h.width);for(let ie=0,D=F.length;ie<D;ie++){let J=F[ie],z=Math.floor(J.start/4),X=Math.ceil(J.count/4),ae=z%h.width,me=Math.floor(z/h.width),_e=X,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,ae,me,_e,he,_,A,h.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,B),t.pixelStorei(i.UNPACK_SKIP_PIXELS,V),t.pixelStorei(i.UNPACK_SKIP_ROWS,W)}}function st(C,h,_){let A=i.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(A=i.TEXTURE_2D_ARRAY),h.isData3DTexture&&(A=i.TEXTURE_3D);let E=Ye(C,h),F=h.source;t.bindTexture(A,C.__webglTexture,i.TEXTURE0+_);let k=n.get(F);if(F.version!==k.__version||E===!0){if(t.activeTexture(i.TEXTURE0+_),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let he=yt.getPrimaries(yt.workingColorSpace),Fe=h.colorSpace===Qt?null:yt.getPrimaries(h.colorSpace),$=h.colorSpace===Qt||he===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment);let V=y(h.image,!1,s.maxTextureSize);V=Te(h,V);let W=r.convert(h.format,h.colorSpace),ie=r.convert(h.type),D=S(h.internalFormat,W,ie,h.normalized,h.colorSpace,h.isVideoTexture);He(A,h);let J,z=h.mipmaps,X=h.isVideoTexture!==!0,ae=k.__version===void 0||E===!0,me=F.dataReady,_e=b(h,V);if(h.isDepthTexture)D=d(h.format===mi,h.type),ae&&(X?t.texStorage2D(i.TEXTURE_2D,1,D,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,D,V.width,V.height,0,W,ie,null));else if(h.isDataTexture)if(z.length>0){X&&ae&&t.texStorage2D(i.TEXTURE_2D,_e,D,z[0].width,z[0].height);for(let he=0,Fe=z.length;he<Fe;he++)J=z[he],X?me&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,W,ie,J.data):t.texImage2D(i.TEXTURE_2D,he,D,J.width,J.height,0,W,ie,J.data);h.generateMipmaps=!1}else X?(ae&&t.texStorage2D(i.TEXTURE_2D,_e,D,V.width,V.height),me&&lt(h,V,W,ie)):t.texImage2D(i.TEXTURE_2D,0,D,V.width,V.height,0,W,ie,V.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){X&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,D,z[0].width,z[0].height,V.depth);for(let he=0,Fe=z.length;he<Fe;he++)if(J=z[he],h.format!==mn)if(W!==null)if(X){if(me)if(h.layerUpdates.size>0){let $=hu(J.width,J.height,h.format,h.type);for(let te of h.layerUpdates){let Se=J.data.subarray(te*$/J.data.BYTES_PER_ELEMENT,(te+1)*$/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,te,J.width,J.height,1,W,Se)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,V.depth,W,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,D,J.width,J.height,V.depth,0,J.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,V.depth,W,ie,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,D,J.width,J.height,V.depth,0,W,ie,J.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{X&&ae&&t.texStorage2D(i.TEXTURE_2D,_e,D,z[0].width,z[0].height);for(let he=0,Fe=z.length;he<Fe;he++)J=z[he],h.format!==mn?W!==null?X?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,W,J.data):t.compressedTexImage2D(i.TEXTURE_2D,he,D,J.width,J.height,0,J.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?me&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,W,ie,J.data):t.texImage2D(i.TEXTURE_2D,he,D,J.width,J.height,0,W,ie,J.data)}else if(h.isDataArrayTexture)if(X){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,D,V.width,V.height,V.depth),me)if(h.layerUpdates.size>0){let he=hu(V.width,V.height,h.format,h.type);for(let Fe of h.layerUpdates){let $=V.data.subarray(Fe*he/V.data.BYTES_PER_ELEMENT,(Fe+1)*he/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,V.width,V.height,1,W,ie,$)}h.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,W,ie,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,V.width,V.height,V.depth,0,W,ie,V.data);else if(h.isData3DTexture)X?(ae&&t.texStorage3D(i.TEXTURE_3D,_e,D,V.width,V.height,V.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,W,ie,V.data)):t.texImage3D(i.TEXTURE_3D,0,D,V.width,V.height,V.depth,0,W,ie,V.data);else if(h.isFramebufferTexture){if(ae)if(X)t.texStorage2D(i.TEXTURE_2D,_e,D,V.width,V.height);else{let he=V.width,Fe=V.height;for(let $=0;$<_e;$++)t.texImage2D(i.TEXTURE_2D,$,D,he,Fe,0,W,ie,null),he>>=1,Fe>>=1}}else if(h.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==he){he.appendChild(V),p.add(h),he.onpaint=Se=>{let Ne=Se.changedElements;for(let ke of p)Ne.includes(ke.image)&&(ke.needsUpdate=!0)},he.requestPaint();return}let Fe;try{Fe=he.getElementImageDefaultSize(V)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;he.requestPaint();return}let $=Math.ceil(Fe.width),te=Math.ceil(Fe.height);if($===0||te===0)return;(ae||C.__width!==$||C.__height!==te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$,te,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=$,C.__height=te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,V,{width:$,height:te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(z.length>0){if(X&&ae){let he=Ae(z[0]);t.texStorage2D(i.TEXTURE_2D,_e,D,he.width,he.height)}for(let he=0,Fe=z.length;he<Fe;he++)J=z[he],X?me&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,W,ie,J):t.texImage2D(i.TEXTURE_2D,he,D,W,ie,J);h.generateMipmaps=!1}else if(X){if(ae){let he=Ae(V);t.texStorage2D(i.TEXTURE_2D,_e,D,he.width,he.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W,ie,V)}else t.texImage2D(i.TEXTURE_2D,0,D,W,ie,V);T(h)&&h.mipmapsAutoUpdate===!0&&w(A),k.__version=F.version,h.onUpdate&&h.onUpdate(h)}C.__version=h.version}function ut(C,h,_){if(h.image.length!==6)return;let A=Ye(C,h),E=h.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+_);let F=n.get(E);if(E.version!==F.__version||A===!0){t.activeTexture(i.TEXTURE0+_);let k=yt.getPrimaries(yt.workingColorSpace),B=h.colorSpace===Qt?null:yt.getPrimaries(h.colorSpace),V=h.colorSpace===Qt||k===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let W=h.isCompressedTexture||h.image[0].isCompressedTexture,ie=h.image[0]&&h.image[0].isDataTexture,D=[];for(let te=0;te<6;te++)!W&&!ie?D[te]=y(h.image[te],!0,s.maxCubemapSize):D[te]=ie?h.image[te].image:h.image[te],D[te]=Te(h,D[te]);let J=D[0],z=r.convert(h.format,h.colorSpace),X=r.convert(h.type),ae=S(h.internalFormat,z,X,h.normalized,h.colorSpace),me=h.isVideoTexture!==!0,_e=F.__version===void 0||A===!0,he=E.dataReady,Fe=b(h,J);He(i.TEXTURE_CUBE_MAP,h);let $;if(h.isDepthTexture){if(ae=d(h.format===mi,h.type),_e)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ae,J.width,J.height);else for(let te=0;te<6;te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,J.width,J.height,0,z,X,null)}else if(W){me&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ae,J.width,J.height);for(let te=0;te<6;te++){$=D[te].mipmaps;for(let Se=0;Se<$.length;Se++){let Ne=$[Se];h.format!==mn?z!==null?me?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,Ne.width,Ne.height,z,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,ae,Ne.width,Ne.height,0,Ne.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,Ne.width,Ne.height,z,X,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,ae,Ne.width,Ne.height,0,z,X,Ne.data)}}}else{if($=h.mipmaps,me&&_e){$.length>0&&Fe++;let te=Ae(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ae,te.width,te.height)}for(let te=0;te<6;te++)if(ie){me?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,D[te].width,D[te].height,z,X,D[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,D[te].width,D[te].height,0,z,X,D[te].data);for(let Se=0;Se<$.length;Se++){let ke=$[Se].image[te].image;me?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,ke.width,ke.height,z,X,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,ae,ke.width,ke.height,0,z,X,ke.data)}}else{me?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,z,X,D[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ae,z,X,D[te]);for(let Se=0;Se<$.length;Se++){let Ne=$[Se];me?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,z,X,Ne.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,ae,z,X,Ne.image[te])}}}T(h)&&h.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),F.__version=E.version,h.onUpdate&&h.onUpdate(h)}C.__version=h.version}function ct(C,h,_,A,E,F){let k=r.convert(_.format,_.colorSpace),B=r.convert(_.type),V=S(_.internalFormat,k,B,_.normalized,_.colorSpace),W=n.get(h),ie=n.get(_);if(ie.__renderTarget=h,!W.__hasExternalTextures){let D=Math.max(1,h.width>>F),J=Math.max(1,h.height>>F);E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?t.texImage3D(E,F,V,D,J,h.depth,0,k,B,null):t.texImage2D(E,F,V,D,J,0,k,B,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),re(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,E,ie.__webglTexture,0,ne(h)):(E===i.TEXTURE_2D||E>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,A,E,ie.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(C,h,_){if(i.bindRenderbuffer(i.RENDERBUFFER,C),h.depthBuffer){let A=h.depthTexture,E=A&&A.isDepthTexture?A.type:null,F=d(h.stencilBuffer,E),k=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(h)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(h),F,h.width,h.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(h),F,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,F,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,C)}else{let A=h.textures;for(let E=0;E<A.length;E++){let F=A[E],k=r.convert(F.format,F.colorSpace),B=r.convert(F.type),V=S(F.internalFormat,k,B,F.normalized,F.colorSpace);re(h)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(h),V,h.width,h.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(h),V,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,V,h.width,h.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(C,h,_){let A=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let E=n.get(h.depthTexture);E.__renderTarget=h;let F=A?h.depthTexture.image[0]:h.depthTexture.image;(!E.__webglTexture||F.width!==h.width||F.height!==h.height)&&(F.width=h.width,F.height=h.height,h.depthTexture.needsUpdate=!0),A?Me(h.depthTexture,0):be(h.depthTexture,0);let k=E.__webglTexture,B=ne(h),V=A?i.TEXTURE_CUBE_MAP_POSITIVE_X+_:i.TEXTURE_2D,W=h.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(h.depthTexture.format===ci)re(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,V,k,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,W,V,k,0);else if(h.depthTexture.format===mi)re(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,V,k,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,W,V,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(C){let h=n.get(C),_=C.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==C.depthTexture){let A=C.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),A){let E=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,A.removeEventListener("dispose",E)};A.addEventListener("dispose",E),h.__depthDisposeCallback=E}h.__boundDepthTexture=A}if(C.depthTexture&&!h.__autoAllocateDepthBuffer)if(_)for(let A=0;A<6;A++)pt(h.__webglFramebuffer[A],C,A);else C.texture.mipmaps.length>0?pt(h.__webglFramebuffer[0],C,0):pt(h.__webglFramebuffer,C,0);else if(_){h.__webglDepthbuffer=[];for(let A=0;A<6;A++)if(t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[A]),h.__webglDepthbuffer[A]===void 0)h.__webglDepthbuffer[A]=i.createRenderbuffer(),rt(h.__webglDepthbuffer[A],C,!1);else{let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=h.__webglDepthbuffer[A];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,F)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=i.createRenderbuffer(),rt(h.__webglDepthbuffer,C,!1);else{let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=h.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,F)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(C,h,_){let A=n.get(C);h!==void 0&&ct(A.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_!==void 0&&oe(C)}function Ke(C){let h=C.texture,_=n.get(C),A=n.get(h);C.addEventListener("dispose",U),N(C);let E=C.textures,F=C.isWebGLCubeRenderTarget===!0,k=E.length>1;if(k||(A.__webglTexture===void 0&&(A.__webglTexture=i.createTexture()),A.__version=h.version,a.memory.textures++),F){_.__webglFramebuffer=[];for(let B=0;B<6;B++)if(h.mipmaps.length>0){_.__webglFramebuffer[B]=[];for(let V=0;V<h.mipmaps.length;V++)_.__webglFramebuffer[B][V]=i.createFramebuffer()}else _.__webglFramebuffer[B]=i.createFramebuffer()}else{if(h.mipmaps.length>0){_.__webglFramebuffer=[];for(let B=0;B<h.mipmaps.length;B++)_.__webglFramebuffer[B]=i.createFramebuffer()}else _.__webglFramebuffer=i.createFramebuffer();if(k)for(let B=0,V=E.length;B<V;B++){let W=n.get(E[B]);W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){_.__webglMultisampledFramebuffer=i.createFramebuffer(),_.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,_.__webglMultisampledFramebuffer);for(let B=0;B<E.length;B++){let V=E[B];_.__webglColorRenderbuffer[B]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_.__webglColorRenderbuffer[B]);let W=r.convert(V.format,V.colorSpace),ie=r.convert(V.type),D=S(V.internalFormat,W,ie,V.normalized,V.colorSpace,C.isXRRenderTarget===!0),J=ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,_.__webglColorRenderbuffer[B])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(_.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(_.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture),He(i.TEXTURE_CUBE_MAP,h);for(let B=0;B<6;B++)if(h.mipmaps.length>0)for(let V=0;V<h.mipmaps.length;V++)ct(_.__webglFramebuffer[B][V],C,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,V);else ct(_.__webglFramebuffer[B],C,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);T(h)?w(i.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(k){for(let B=0,V=E.length;B<V;B++){let W=E[B],ie=n.get(W),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ie.__webglTexture),He(D,W),ct(_.__webglFramebuffer,C,W,i.COLOR_ATTACHMENT0+B,D,0),T(W)&&w(D)}t.unbindTexture()}else{let B=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,A.__webglTexture),He(B,h),h.mipmaps.length>0)for(let V=0;V<h.mipmaps.length;V++)ct(_.__webglFramebuffer[V],C,h,i.COLOR_ATTACHMENT0,B,V);else ct(_.__webglFramebuffer,C,h,i.COLOR_ATTACHMENT0,B,0);T(h)?w(B):h.mipmaps.length>0&&i.texParameteri(B,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&oe(C)}function H(C){let h=C.textures;for(let _=0,A=h.length;_<A;_++){let E=h[_];if(T(E)&&E.mipmapsAutoUpdate===!0){let F=P(C),k=n.get(E).__webglTexture;t.bindTexture(F,k),w(F),t.unbindTexture()}}}let q=[];function ee(C){if(C.samples>0){if(re(C)===!1){let h=C.textures,_=C.width,A=C.height,E=i.COLOR_BUFFER_BIT,F=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(C),B=h.length>1;if(B)for(let W=0;W<h.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let W=0;W<h.length;W++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(E|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(E|=i.STENCIL_BUFFER_BIT)),B){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[W]);let ie=n.get(h[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,_,A,0,0,_,A,E,i.NEAREST),o===!0&&(q.length=0,q.push(i.COLOR_ATTACHMENT0+W),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&q.push(F),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),B)for(let W=0;W<h.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,k.__webglColorRenderbuffer[W]);let ie=n.get(h[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let h=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[h])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function re(C){let h=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function ve(C){let h=a.render.frame;u.get(C)!==h&&(u.set(C,h),C.update())}function Te(C,h){let _=C.colorSpace,A=C.format,E=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||_!==an&&_!==Qt&&(yt.getTransfer(_)===Pt?(A!==mn||E!==cn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",_)),h}function Ae(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=ue,this.getTextureUnits=pe,this.setTextureUnits=xe,this.setTexture2D=be,this.setTexture2DArray=Re,this.setTexture3D=Pe,this.setTextureCube=Me,this.rebindTextures=Oe,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=re,this.dispose=K}function ly(i,e){function t(n,s=Qt){let r,a=yt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===jl)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===$l)return i.RGB;if(n===mn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===or)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===ha||n===fa||n===da||n===pa)if(a===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===Ko||n===jo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Zo||n===$o||n===Qo||n===ec||n===ma||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===Zo)return a===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===vc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===yc||n===ga||n===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:uy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,p=null,f=null,m=null,x=null,M=typeof XRWebGLBinding<"u",v=new _u,g={},y=t.getContextAttributes(),T=null,w=null,P=[],S=[],d=new tt,b=null,N=null,I=new Zt;I.viewport=new Be;let O=new Zt;O.viewport=new Be;let U=[I,O],L=new Oo,G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let be=P[ce];return be===void 0&&(be=new Hs,P[ce]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ce){let be=P[ce];return be===void 0&&(be=new Hs,P[ce]=be),be.getGripSpace()},this.getHand=function(ce){let be=P[ce];return be===void 0&&(be=new Hs,P[ce]=be),be.getHandSpace()};function Y(ce){let be=S.indexOf(ce.inputSource);if(be===-1)return;let Re=P[be];Re!==void 0&&(Re.update(ce.inputSource,ce.frame,l||a),Re.dispatchEvent({type:ce.type,data:ce.inputSource}))}function j(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",se);for(let ce=0;ce<P.length;ce++){let be=S[ce];be!==null&&(S[ce]=null,P[ce].disconnect(be))}G=null,K=null,v.reset();for(let ce in g)delete g[ce];if(e.setRenderTarget(T),m=null,f=null,p=null,s=null,w=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),N!==null){let ce=N.camera;ce.fov=N.fov,ce.zoom=N.zoom,ce.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){c=ce,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ce){l=ce},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",j),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Pe=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?mi:ci,Pe=y.stencil?gs:Cn);let Ie={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ie),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Xt(f.textureWidth,f.textureHeight,{format:mn,type:cn,depthTexture:new kn(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Xt(m.framebufferWidth,m.framebufferHeight,{format:mn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function se(ce){for(let be=0;be<ce.removed.length;be++){let Re=ce.removed[be],Pe=S.indexOf(Re);Pe>=0&&(S[Pe]=null,P[Pe].disconnect(Re))}for(let be=0;be<ce.added.length;be++){let Re=ce.added[be],Pe=S.indexOf(Re);if(Pe===-1){for(let Ie=0;Ie<P.length;Ie++)if(Ie>=S.length){S.push(Re),Pe=Ie;break}else if(S[Ie]===null){S[Ie]=Re,Pe=Ie;break}if(Pe===-1)break}let Me=P[Pe];Me&&Me.connect(Re)}}function Q(ce,be){be===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(be.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let be=ce.near,Re=ce.far;v.texture!==null&&(v.depthNear>0&&(be=v.depthNear),v.depthFar>0&&(Re=v.depthFar)),L.near=O.near=I.near=be,L.far=O.far=I.far=Re,(G!==L.near||K!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,K=L.far),L.layers.mask=ce.layers.mask|6,I.layers.mask=L.layers.mask&-5,O.layers.mask=L.layers.mask&-3;let Pe=ce.parent,Me=L.cameras;Q(L,Pe);for(let Ie=0;Ie<Me.length;Ie++)Q(Me[Ie],Pe);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&ce.isPerspectiveCamera&&(N={camera:ce,fov:ce.fov,zoom:ce.zoom}),ue(ce,L,Pe)};function ue(ce,be,Re){Re===null?ce.matrix.copy(be.matrixWorld):(ce.matrix.copy(Re.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(be.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(be.projectionMatrix),ce.projectionMatrixInverse.copy(be.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=us*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&m===null))return o},this.setFoveation=function(ce){o=ce,f!==null&&(f.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(ce){return g[ce]};let pe=null;function xe(ce,be){if(u=be.getViewerPose(l||a),x=be,u!==null){let Re=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Pe=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Ge=0;Ge<Re.length;Ge++){let He=Re[Ge],Ye=null;if(m!==null)Ye=m.getViewport(He);else{let lt=p.getViewSubImage(f,He);Ye=lt.viewport,Ge===0&&(e.setRenderTargetTextures(w,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(w))}let ze=U[Ge];ze===void 0&&(ze=new Zt,ze.layers.enable(Ge),ze.viewport=new Be,U[Ge]=ze),ze.matrix.fromArray(He.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(He.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ge===0&&(L.matrix.copy(ze.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(ze)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let Ge=p.getDepthInformation(Re[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(Ge,s.renderState)}if(Me&&Me.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let Ge=0;Ge<Re.length;Ge++){let He=Re[Ge].camera;if(He){let Ye=g[He];Ye||(Ye=new Yr,g[He]=Ye);let ze=p.getCameraImage(He);Ye.sourceTexture=ze}}}}for(let Re=0;Re<P.length;Re++){let Pe=S[Re],Me=P[Re];Pe!==null&&Me!==void 0&&Me.update(Pe,be,l||a)}pe&&pe(ce,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),x=null}let Ee=new Cd;Ee.setAnimationLoop(xe),this.setAnimationLoop=function(ce){pe=ce},this.dispose=function(){}}},fy=new We,zd=new it;zd.set(-1,0,0,0,1,0,0,0,1);function dy(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,cu(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,y,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),p(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,w)):g.isMeshMatcapMaterial?(r(v,g),x(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),M(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&c(v,g)):g.isPointsMaterial?o(v,g,y,T):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===on&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===on&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,w=y.envMapRotation;T&&(v.envMap.value=T,v.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(zd),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function c(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function o(v,g,y,T){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*y,v.scale.value=T*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function p(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,y){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,g){g.matcap&&(v.matcap.value=g.matcap)}function M(v,g){let y=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function py(i,e,t,n){let s={},r={};function a(y,T){let w=T.program;n.uniformBlockBinding(y,w,s[y.id])}function c(y,T){let w=s[y.id];w===void 0&&(x(y),w=o(y),s[y.id]=w,y.addEventListener("dispose",v));let P=T.program;n.updateUBOMapping(y,P);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function o(y){let T=i.createBuffer(),w=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],w=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,d=w.length;S<d;S++){let b=w[S];if(Array.isArray(b))for(let N=0,I=b.length;N<I;N++)u(b[N],S,N,P);else u(b,S,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,w,P){if(f(y,T,w,P)===!0){let S=y.__offset,d=y.value;if(Array.isArray(d)){let b=0;for(let N=0;N<d.length;N++){let I=d[N],O=M(I,!0);p(I,y.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function p(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function f(y,T,w,P){let S=y.value,d=T+"_"+w;if(Array.isArray(S)){P[d]===void 0&&(P[d]=[]);let b=P[d],N=!1;for(let I=0;I<S.length;I++)m(S[I],b,I)===!0&&(N=!0);return N}return m(S,P,d)}function m(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let P=T[w];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function x(y){let T=y.uniforms,w=0,P=16;for(let d=0,b=T.length;d<b;d++){let N=Array.isArray(T[d])?T[d]:[T[d]];for(let I=0,O=N.length;I<O;I++){let U=N[I],L=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(T[d])||Array.isArray(U.value),K=w;for(let j=0,se=L.length;j<se;j++){let Q=L[j],ue=M(Q,G),pe=w%P,xe=pe%ue.boundary,Ee=pe+xe;w+=xe,Ee!==0&&P-Ee<ue.storage&&(w+=P-Ee),j===0&&(K=w),w+=ue.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((w-K)/Float32Array.BYTES_PER_ELEMENT),U.__offset=K}}let S=w%P;return S>0&&(w+=P-S),y.__size=w,y.__cache={},this}function M(y,T){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(y){let T=y.target;T.removeEventListener("dispose",v),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:c,dispose:g}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function gy(){return vi===null&&(vi=new ti(my,16,16,Ji,$t),vi.name="DFG_LUT",vi.minFilter=Ct,vi.magFilter=Ct,vi.wrapS=rn,vi.wrapT=rn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Pc=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=cn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=m,v=new Set([Wo,qo,Ho]),g=new Set([cn,Cn,ar,gs,Go,Vo]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,S=null,d=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,U=null,L=null,G=null,K=null;this._outputColorSpace=Jt;let Y=0,j=0,se=null,Q=-1,ue=null,pe=new Be,xe=new Be,Ee=null,ce=new ot(0),be=0,Re=t.width,Pe=t.height,Me=1,Ie=null,Xe=null,Ge=new Be(0,0,Re,Pe),He=new Be(0,0,Re,Pe),Ye=!1,ze=new hi,lt=new wo,st=!1,ut=!1,ct=new We,rt=new le,pt=new Be,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ke(){return se===null?Me:1}let H=n;function q(R,Z){return t.getContext(R,Z)}let ee,ne,re,ve,Te,Ae,C,h,_,A,E,F,k,B,V,W,ie,D,J,z,X,ae,me;try{let R={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",te,!1),H===null){let Z="webgl2";if(H=q(Z,R),H===null)throw q(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(R){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",te,!1),at("WebGLRenderer: "+R.message),R}function _e(){ee=new Ex(H),ee.init(),X=new ly(H,ee),ne=new gx(H,ee,e,X),re=new oy(H,ee),ne.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),L=H.createFramebuffer(),G=H.createFramebuffer(),K=H.createFramebuffer(),ve=new Px(H),Te=new Kb,Ae=new cy(H,ee,re,Te,ne,X,ve),C=new Ax(I),h=new C0(H),ae=new px(H,h),_=new Rx(H,h,ve,ae),A=new Lx(H,_,h,ae,ve),D=new Ix(H,ne,Ae),V=new vx(Te),E=new Xb(I,C,ee,ne,ae,V),F=new dy(I,Te),k=new Yb,B=new ty(ee),ie=new dx(I,C,re,A,x,o),W=new ay(I,A,ne),me=new py(H,ve,ne,re),J=new mx(H,ee,ve),z=new Cx(H,ee,ve),ve.programs=E.programs,I.capabilities=ne,I.extensions=ee,I.properties=Te,I.renderLists=k,I.shadowMap=W,I.state=re,I.info=ve}M!==cn&&(N=new Nx(M,t.width,t.height,c,s,r));let he=new Mu(I,H);this.xr=he,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(R){R===void 0||R===Me||(Me=R,this.setSize(Re,Pe,!1))},this.getSize=function(R){return R.set(Re,Pe)},this.setSize=function(R,Z,ge=!0){if(he.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=R,Pe=Z,t.width=Math.floor(R*Me),t.height=Math.floor(Z*Me),ge===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(Re*Me,Pe*Me).floor()},this.setDrawingBufferSize=function(R,Z,ge){Re=R,Pe=Z,Me=ge,t.width=Math.floor(R*ge),t.height=Math.floor(Z*ge),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,R,Z)},this.setEffects=function(R){if(M===cn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Z=0;Z<R.length;Z++)if(R[Z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(pe)},this.getViewport=function(R){return R.copy(Ge)},this.setViewport=function(R,Z,ge,fe){R.isVector4?Ge.set(R.x,R.y,R.z,R.w):Ge.set(R,Z,ge,fe),re.viewport(pe.copy(Ge).multiplyScalar(Ke()).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,Z,ge,fe){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,Z,ge,fe),re.scissor(xe.copy(He).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(R){re.setScissorTest(Ye=R)},this.setOpaqueSort=function(R){Ie=R},this.setTransparentSort=function(R){Xe=R},this.getClearColor=function(R){return R.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,ge=!0){let fe=0;if(R){let de=!1;if(se!==null){let Le=se.texture.format;de=v.has(Le)}if(de){let Le=se.texture.type,Je=g.has(Le),De=ie.getClearColor(),Ve=ie.getClearAlpha(),je=De.r,nt=De.g,Tt=De.b;Je?(y[0]=je,y[1]=nt,y[2]=Tt,y[3]=Ve,H.clearBufferuiv(H.COLOR,0,y)):(T[0]=je,T[1]=nt,T[2]=Tt,T[3]=Ve,H.clearBufferiv(H.COLOR,0,T))}else fe|=H.COLOR_BUFFER_BIT}Z&&(fe|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(fe|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&H.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",te,!1),N!==null&&N.dispose(),ie.dispose(),k.dispose(),B.dispose(),Ae.dispose(),Te.dispose(),C.dispose(),A.dispose(),_.dispose(),ae.dispose(),me.dispose(),E.dispose(),he.dispose(),he.removeEventListener("sessionstart",mt),he.removeEventListener("sessionend",ft),Dt.stop()};function Fe(R){R.preventDefault(),zr("WebGLRenderer: Context Lost."),O=!0}function $(){zr("WebGLRenderer: Context Restored."),O=!1;let R=ve.autoReset,Z=W.enabled,ge=W.autoUpdate,fe=W.needsUpdate,de=W.type;_e(),ve.autoReset=R,W.enabled=Z,W.autoUpdate=ge,W.needsUpdate=fe,W.type=de}function te(R){at("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Se(R){let Z=R.target;Z.removeEventListener("dispose",Se),Ne(Z)}function Ne(R){ke(R),Te.remove(R)}function ke(R){let Z=Te.get(R).programs;Z!==void 0&&(Z.forEach(function(ge){E.releaseProgram(ge)}),(R.isShaderMaterial||R.isNodeMaterial)&&E.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ge,fe,de,Le){Z===null&&(Z=oe);let Je=de.isMesh&&de.matrixWorld.determinantAffine()<0,De=wr(R,Z,ge,fe,de);re.setMaterial(fe,Je);let Ve=ge.index,je=1;if(fe.wireframe===!0){if(Ve=_.getWireframeAttribute(ge),Ve===void 0)return;je=2}let nt=ge.drawRange,Tt=ge.attributes.position,Qe=nt.start*je,At=(nt.start+nt.count)*je;Le!==null&&(Qe=Math.max(Qe,Le.start*je),At=Math.min(At,(Le.start+Le.count)*je)),Ve!==null?(Qe=Math.max(Qe,0),At=Math.min(At,Ve.count)):Tt!=null&&(Qe=Math.max(Qe,0),At=Math.min(At,Tt.count));let qt=At-Qe;if(qt<0||qt===1/0)return;ae.setup(de,fe,De,ge,Ve);let Ot,Nt=J;if(Ve!==null&&(Ot=h.get(Ve),Nt=z,Nt.setIndex(Ot)),de.isMesh)fe.wireframe===!0?(re.setLineWidth(fe.wireframeLinewidth*Ke()),Nt.setMode(H.LINES)):Nt.setMode(H.TRIANGLES);else if(de.isLine){let un=fe.linewidth;un===void 0&&(un=1),re.setLineWidth(un*Ke()),de.isLineSegments?Nt.setMode(H.LINES):de.isLineLoop?Nt.setMode(H.LINE_LOOP):Nt.setMode(H.LINE_STRIP)}else de.isPoints?Nt.setMode(H.POINTS):de.isSprite&&Nt.setMode(H.TRIANGLES);if(de.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Nt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let un=de._multiDrawStarts,$e=de._multiDrawCounts,xn=de._multiDrawCount,Rt=Ve?h.get(Ve).bytesPerElement:1,ts=Te.get(fe).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)ts.setValue(H,"_gl_DrawID",hn),Nt.render(un[hn]/Rt,$e[hn])}else if(de.isInstancedMesh)Nt.renderInstances(Qe,qt,de.count);else if(ge.isInstancedBufferGeometry){let un=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,$e=Math.min(ge.instanceCount,un);Nt.renderInstances(Qe,qt,$e)}else Nt.render(Qe,qt)};function dt(R,Z,ge,fe){U!==null&&R.isNodeMaterial&&U.setObject(fe,R),st===!0&&V.setState(R,ge,!1),R.transparent===!0&&R.side===xt&&R.forceSinglePass===!1?(R.side=on,R.needsUpdate=!0,Qi(R,Z,fe),R.side=Gn,R.needsUpdate=!0,Qi(R,Z,fe),R.side=xt):Qi(R,Z,fe)}this.compile=function(R,Z,ge=null){ge===null&&(ge=R),U!==null&&U.renderStart(R,Z,ge),S=B.get(ge),S.init(Z),b.push(S),ge.traverseVisible(function(de){de.isLight&&de.layers.test(Z.layers)&&(S.pushLight(de),de.castShadow&&S.pushShadow(de))}),R!==ge&&R.traverseVisible(function(de){de.isLight&&de.layers.test(Z.layers)&&(S.pushLight(de),de.castShadow&&S.pushShadow(de))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),ut=this.localClippingEnabled,st=V.init(this.clippingPlanes,ut),st===!0&&V.setGlobalState(this.clippingPlanes,Z),U!==null&&W.render(S.state.shadowsArray,ge,Z);let fe=new Set;return R.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Le=de.material;if(Le)if(Array.isArray(Le))for(let Je=0;Je<Le.length;Je++){let De=Le[Je];dt(De,ge,Z,de),fe.add(De)}else dt(Le,ge,Z,de),fe.add(Le)}),S=b.pop(),U!==null&&U.renderEnd(),fe},this.compileAsync=function(R,Z,ge=null){let fe=this.compile(R,Z,ge);return new Promise(de=>{function Le(){if(fe.forEach(function(Je){let Ve=Te.get(Je).currentProgram;(Ve===void 0||Ve.isReady())&&fe.delete(Je)}),fe.size===0){de(R);return}setTimeout(Le,10)}ee.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ue=null;function ht(R){Ue&&Ue(R)}function mt(){Dt.stop()}function ft(){Dt.start()}let Dt=new Cd;Dt.setAnimationLoop(ht),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(R){Ue=R,he.setAnimationLoop(R),R===null?Dt.stop():Dt.start()},he.addEventListener("sessionstart",mt),he.addEventListener("sessionend",ft),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;U!==null&&U.renderStart(R,Z);let ge=he.enabled===!0&&he.isPresenting===!0,fe=N!==null&&(se===null||ge)&&N.begin(I,se);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(Z),Z=he.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,Z,se),S=B.get(R,b.length),S.init(Z),S.state.textureUnits=Ae.getTextureUnits(),b.push(S),ct.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?lt.setFromArrayCamera(Z):ze.setFromProjectionMatrix(ct,Bn,Z.reversedDepth),ut=this.localClippingEnabled,st=V.init(this.clippingPlanes,ut),P=k.get(R,d.length),P.init(),d.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Je=I.xr.getDepthSensingMesh();Je!==null&&wn(Je,Z,-1/0,I.sortObjects)}wn(R,Z,0,I.sortObjects),P.finish(),U!==null&&U.updateLights(S.state.lightsArray),I.sortObjects===!0&&P.sort(Ie,Xe),Oe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Oe&&ie.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),st===!0&&V.beginShadows();let de=S.state.shadowsArray;if(W.render(de,R,Z),st===!0&&V.endShadows(),(fe&&N.hasRenderPass())===!1){let Je=P.opaque,De=P.transmissive;if(S.setupLights(),Z.isArrayCamera){let Ve=Z.cameras;if(De.length>0)for(let je=0,nt=Ve.length;je<nt;je++){let Tt=Ve[je];Pn(Je,De,R,Tt)}Oe&&ie.render(R);for(let je=0,nt=Ve.length;je<nt;je++){let Tt=Ve[je];Bt(P,R,Tt,Tt.viewport)}}else De.length>0&&Pn(Je,De,R,Z),Oe&&ie.render(R),Bt(P,R,Z)}se!==null&&j===0&&(Ae.updateMultisampleRenderTarget(se),Ae.updateRenderTargetMipmap(se)),fe&&N.end(I),R.isScene===!0&&R.onAfterRender(I,R,Z),ae.resetDefaultState(),Q=-1,ue=null,b.pop(),b.length>0?(S=b[b.length-1],Ae.setTextureUnits(S.state.textureUnits),st===!0&&V.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?P=d[d.length-1]:P=null,U!==null&&U.renderEnd()};function wn(R,Z,ge,fe){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ge=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Je=Z.isArrayCamera?lt:ze;if(!R.frustumCulled||R.intersectsFrustum(Je)){fe&&pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);let De=A.update(R),Ve=R.material;Ve.visible&&P.push(R,De,Ve,ge,pt.z,null,Z)}}else if(R.isMesh||R.isLine||R.isPoints){let Je=Z.isArrayCamera?lt:ze;if(!R.frustumCulled||R.intersectsFrustum(Je)){let De=A.update(R),Ve=R.material;if(fe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pt.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),pt.copy(De.boundingSphere.center)),pt.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Ve)){let je=De.groups;for(let nt=0,Tt=je.length;nt<Tt;nt++){let Qe=je[nt],At=Ve[Qe.materialIndex];At&&At.visible&&P.push(R,De,At,ge,pt.z,Qe,Z)}}else Ve.visible&&P.push(R,De,Ve,ge,pt.z,null,Z)}}}let Le=R.children;for(let Je=0,De=Le.length;Je<De;Je++)wn(Le[Je],Z,ge,fe)}function Bt(R,Z,ge,fe){let{opaque:de,transmissive:Le,transparent:Je}=R;S.setupLightsView(ge),st===!0&&V.setGlobalState(I.clippingPlanes,ge),fe&&re.viewport(pe.copy(fe)),de.length>0&&ki(de,Z,ge),Le.length>0&&ki(Le,Z,ge),Je.length>0&&ki(Je,Z,ge),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Pn(R,Z,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[fe.id]===void 0){let Qe=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[fe.id]=new Xt(1,1,{generateMipmaps:!0,type:Qe?$t:cn,minFilter:sn,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Le=S.state.transmissionRenderTarget[fe.id],Je=fe.viewport||pe;Le.setSize(Je.z*I.transmissionResolutionScale,Je.w*I.transmissionResolutionScale);let De=I.getRenderTarget(),Ve=I.getActiveCubeFace(),je=I.getActiveMipmapLevel();I.setRenderTarget(Le),I.getClearColor(ce),be=I.getClearAlpha(),be<1&&I.setClearColor(16777215,.5),I.clear(),Oe&&ie.render(ge);let nt=I.toneMapping;I.toneMapping=Vn;let Tt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),S.setupLightsView(fe),st===!0&&V.setGlobalState(I.clippingPlanes,fe),ki(R,ge,fe),Ae.updateMultisampleRenderTarget(Le),Ae.updateRenderTargetMipmap(Le),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let At=0,qt=Z.length;At<qt;At++){let Ot=Z[At],{object:Nt,geometry:un,material:$e,group:xn}=Ot;if($e.side===xt&&Nt.layers.test(fe.layers)){let Rt=$e.side;$e.side=on,$e.needsUpdate=!0,In(Nt,ge,fe,un,$e,xn),$e.side=Rt,$e.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ae.updateMultisampleRenderTarget(Le),Ae.updateRenderTargetMipmap(Le))}I.setRenderTarget(De,Ve,je),I.setClearColor(ce,be),Tt!==void 0&&(fe.viewport=Tt),I.toneMapping=nt}function ki(R,Z,ge){let fe=Z.isScene===!0?Z.overrideMaterial:null;for(let de=0,Le=R.length;de<Le;de++){let Je=R[de],{object:De,geometry:Ve,group:je}=Je,nt=Je.material;nt.allowOverride===!0&&fe!==null&&(nt=fe),De.layers.test(ge.layers)&&In(De,Z,ge,Ve,nt,je)}}function In(R,Z,ge,fe,de,Le){U!==null&&de.isNodeMaterial&&U.setObject(R,de),R.onBeforeRender(I,Z,ge,fe,de,Le),R.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),de.onBeforeRender(I,Z,ge,fe,R,Le),de.transparent===!0&&de.side===xt&&de.forceSinglePass===!1?(de.side=on,de.needsUpdate=!0,I.renderBufferDirect(ge,Z,fe,de,R,Le),de.side=Gn,de.needsUpdate=!0,I.renderBufferDirect(ge,Z,fe,de,R,Le),de.side=xt):I.renderBufferDirect(ge,Z,fe,de,R,Le),R.onAfterRender(I,Z,ge,fe,de,Le)}function La(R){let Z=0;for(let ge of R)ge.texture!==null&&Z++;return Z}function Qi(R,Z,ge){Z.isScene!==!0&&(Z=oe);let fe=Te.get(R),de=S.state.lights,Le=S.state.shadowsArray,Je=de.state.version,De=E.getParameters(R,de.state,Le,Z,ge,S.state.lightProbeGridArray),Ve=E.getProgramCacheKey(De),je=fe.programs;fe.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Z.environment:null,fe.fog=Z.fog;let nt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;fe.envMap=C.get(R.envMap||fe.environment,nt),fe.envMapRotation=fe.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",Se),je=new Map,fe.programs=je,fe.programVariants=new Map);let Tt=je.get(Ve);if(Tt!==void 0){if(fe.currentProgram===Tt&&fe.lightsStateVersion===Je)return Sr(R,De),Tt}else De.uniforms=E.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,ge,De),R.onBeforeCompile(De,I),Tt=E.acquireProgram(De,Ve),je.set(Ve,Tt),fe.uniforms=De.uniforms;let Qe=fe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=V.uniform),Sr(R,De),fe.needsLights=Da(R),fe.lightsStateVersion=Je,fe.needsLights&&(Qe.ambientLightColor.value=de.state.ambient,Qe.sunLights.value=de.state.sun,Qe.sunLightShadows.value=de.state.sunShadow,Qe.directionalLights.value=de.state.directional,Qe.directionalLightShadows.value=de.state.directionalShadow,Qe.spotLights.value=de.state.spot,Qe.spotLightShadows.value=de.state.spotShadow,Qe.rectAreaLights.value=de.state.rectArea,Qe.ltc_1.value=de.state.rectAreaLTC1,Qe.ltc_2.value=de.state.rectAreaLTC2,Qe.pointLights.value=de.state.point,Qe.pointLightShadows.value=de.state.pointShadow,Qe.hemisphereLights.value=de.state.hemi,Qe.sunShadowMatrix.value=de.state.sunShadowMatrix,Qe.sunShadowCascade.value=de.state.sunShadowCascade,Qe.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Qe.spotLightMatrix.value=de.state.spotLightMatrix,Qe.spotLightMap.value=de.state.spotLightMap,Qe.pointShadowMatrix.value=de.state.pointShadowMatrix),fe.numLightProbeGrids=La(S.state.lightProbeGridArray),fe.currentProgram=Tt,fe.uniformsList=null,Tt}function es(R,Z,ge,fe,de){let Le=Te.get(R),Je=Le.currentProgram.id+","+fe+","+de,De=Le.programVariants.get(Je);return De===void 0?(De=Qi(R,Z,ge),Le.programVariants.set(Je,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=fe,Le.toneMapping=de),De}function Mr(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=lr.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Sr(R,Z){let ge=Te.get(R);ge.outputColorSpace=Z.outputColorSpace,ge.batching=Z.batching,ge.batchingColor=Z.batchingColor,ge.instancing=Z.instancing,ge.instancingColor=Z.instancingColor,ge.instancingMorph=Z.instancingMorph,ge.skinning=Z.skinning,ge.morphTargets=Z.morphTargets,ge.morphNormals=Z.morphNormals,ge.morphColors=Z.morphColors,ge.morphTargetsCount=Z.morphTargetsCount,ge.numClippingPlanes=Z.numClippingPlanes,ge.numIntersection=Z.numClipIntersection,ge.vertexAlphas=Z.vertexAlphas,ge.vertexTangents=Z.vertexTangents,ge.toneMapping=Z.toneMapping}function wr(R,Z,ge,fe,de){Z.isScene!==!0&&(Z=oe),Ae.resetTextureUnits();let Le=Z.fog,Je=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?Z.environment:null,De=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:yt.workingColorSpace,Ve=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,je=C.get(fe.envMap||Je,Ve),nt=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Tt=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Qe=!!ge.morphAttributes.position,At=!!ge.morphAttributes.normal,qt=!!ge.morphAttributes.color,Ot=Vn;fe.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ot=I.toneMapping);let Nt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,un=Nt!==void 0?Nt.length:0,$e=Te.get(fe),xn=S.state.lights;if(st===!0&&(ut===!0||R!==ue)){let zt=R===ue&&fe.id===Q;V.setState(fe,R,zt)}let Rt=!1,ts=!1;fe.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==xn.state.version||de.isBatchedMesh&&$e.batching===!1||!de.isBatchedMesh&&$e.batching===!0||de.isBatchedMesh&&$e.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&$e.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&$e.instancing===!1||!de.isInstancedMesh&&$e.instancing===!0||de.isSkinnedMesh&&$e.skinning===!1||!de.isSkinnedMesh&&$e.skinning===!0||de.isInstancedMesh&&$e.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&$e.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&$e.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&$e.instancingMorph===!1&&de.morphTexture!==null||$e.envMap!==je||fe.fog===!0&&$e.fog!==Le||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==V.numPlanes||$e.numIntersection!==V.numIntersection)||$e.vertexAlphas!==nt||$e.vertexTangents!==Tt||$e.morphTargets!==Qe||$e.morphNormals!==At||$e.morphColors!==qt||$e.morphTargetsCount!==un||$e.numLightProbeGrids!==La(S.state.lightProbeGridArray)?Rt=!0:($e.outputColorSpace!==De||$e.toneMapping!==Ot)&&(ts=!0):(Rt=!0,$e.__version=fe.version);let hn=$e.currentProgram;(Rt===!0||ts===!0)&&(hn=ts===!0?es(fe,Z,de,De,Ot):Qi(fe,Z,de),U&&fe.isNodeMaterial&&U.onUpdateProgram(fe,hn,$e));let Na=!1,Gi=!1,ns=!1,Et=hn.getUniforms(),nn=$e.uniforms;if(re.useProgram(hn.program)&&(Na=!0,Gi=!0,ns=!0),fe.id!==Q&&(Q=fe.id,Gi=!0),Na||ue!==R){re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(H,"projectionMatrix",R.projectionMatrix),Et.setValue(H,"viewMatrix",R.matrixWorldInverse);let Yt=Et.map.cameraPosition;Yt!==void 0&&Yt.setValue(H,rt.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&Et.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Et.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),ue!==R&&(ue=R,Gi=!0,ns=!0)}if($e.needsLights&&(xn.state.sunShadowMap.length>0&&Et.setValue(H,"sunShadowMap",xn.state.sunShadowMap,Ae),xn.state.directionalShadowMap.length>0&&Et.setValue(H,"directionalShadowMap",xn.state.directionalShadowMap,Ae),xn.state.spotShadowMap.length>0&&Et.setValue(H,"spotShadowMap",xn.state.spotShadowMap,Ae),xn.state.pointShadowMap.length>0&&Et.setValue(H,"pointShadowMap",xn.state.pointShadowMap,Ae)),de.isSkinnedMesh){Et.setOptional(H,de,"bindMatrix"),Et.setOptional(H,de,"bindMatrixInverse");let zt=de.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Et.setValue(H,"boneTexture",zt.boneTexture,Ae))}de.isBatchedMesh&&(Et.setOptional(H,de,"batchingTexture"),Et.setValue(H,"batchingTexture",de._matricesTexture,Ae),Et.setOptional(H,de,"batchingIdTexture"),Et.setValue(H,"batchingIdTexture",de._indirectTexture,Ae),Et.setOptional(H,de,"batchingColorTexture"),de._colorsTexture!==null&&Et.setValue(H,"batchingColorTexture",de._colorsTexture,Ae));let Kn=ge.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&D.update(de,ge,hn),(Gi||$e.receiveShadow!==de.receiveShadow)&&($e.receiveShadow=de.receiveShadow,Et.setValue(H,"receiveShadow",de.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&Z.environment!==null&&(nn.envMapIntensity.value=Z.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=gy()),Gi){if(Et.setValue(H,"toneMappingExposure",I.toneMappingExposure),$e.needsLights&&Tr(nn,ns),Le&&fe.fog===!0&&F.refreshFogUniforms(nn,Le),F.refreshMaterialUniforms(nn,fe,Me,Pe,S.state.transmissionRenderTarget[R.id]),$e.needsLights&&$e.numLightProbeGrids>0){let zt=w,Yt=0;for(let ii of S.state.lightProbeGridArray)ii.texture!==null&&(zt.textures[Yt]=ii.texture,zt.min[Yt]=ii.boundingBox.min,zt.max[Yt]=ii.boundingBox.max,zt.resolution[Yt]=ii.resolution,zt.intensity[Yt]=ii.intensity,Yt++);for(let ii in zt)zt[ii].length=Yt;nn.probesSH.value=zt.textures,nn.probesMin.value=zt.min,nn.probesMax.value=zt.max,nn.probesResolution.value=zt.resolution,nn.probesIntensity.value=zt.intensity}lr.upload(H,Mr($e),nn,Ae)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(lr.upload(H,Mr($e),nn,Ae),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Et.setValue(H,"center",de.center),Et.setValue(H,"modelViewMatrix",de.modelViewMatrix),Et.setValue(H,"normalMatrix",de.normalMatrix),Et.setValue(H,"modelMatrix",de.matrixWorld),fe.uniformsGroups!==void 0){let zt=fe.uniformsGroups;for(let Yt=0,ii=zt.length;Yt<ii;Yt++){let Ph=zt[Yt];me.update(Ph,hn),me.bind(Ph,hn)}}return hn}function Tr(R,Z){R.ambientLightColor.needsUpdate=Z,R.sunLights.needsUpdate=Z,R.sunLightShadows.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Da(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(R,Z,ge){let fe=Te.get(R);fe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Te.get(R.texture).__webglTexture=Z,Te.get(R.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){let ge=Te.get(R);ge.__webglFramebuffer=Z,ge.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,ge=0){se=R,Y=Z,j=ge;let fe=null,de=!1,Le=!1;if(R){let De=Te.get(R);if(De.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(H.FRAMEBUFFER,De.__webglFramebuffer),pe.copy(R.viewport),xe.copy(R.scissor),Ee=R.scissorTest,re.viewport(pe),re.scissor(xe),re.setScissorTest(Ee),Q=-1;return}else if(De.__webglFramebuffer===void 0)Ae.setupRenderTarget(R);else if(De.__hasExternalTextures)Ae.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(De.__boundDepthTexture!==nt){if(nt!==null&&Te.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Le=!0);let je=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[Z])?fe=je[Z][ge]:fe=je[Z],de=!0):R.samples>0&&Ae.useMultisampledRTT(R)===!1?fe=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?fe=je[ge]:fe=je,pe.copy(R.viewport),xe.copy(R.scissor),Ee=R.scissorTest}else pe.copy(Ge).multiplyScalar(Me).round(),xe.copy(He).multiplyScalar(Me).round(),Ee=Ye;if(ge!==0&&(fe=L),re.bindFramebuffer(H.FRAMEBUFFER,fe)&&re.drawBuffers(R,fe),re.viewport(pe),re.scissor(xe),re.setScissorTest(Ee),de){let De=Te.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Z,De.__webglTexture,ge)}else if(Le){let De=Z;for(let Ve=0;Ve<R.textures.length;Ve++){let je=Te.get(R.textures[Ve]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ve,je.__webglTexture,ge,De)}}else if(R!==null&&ge!==0){let De=Te.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,De.__webglTexture,ge)}Q=-1};function _s(R){let Z=Te.get(R);return(Z.__readFormat!==R.format||Z.__readType!==R.type)&&(Z.__readFormat=R.format,Z.__readType=R.type,Z.__formatReadable=ne.textureFormatReadable(R.format),Z.__typeReadable=ne.textureTypeReadable(R.type)),Z}this.readRenderTargetPixels=function(R,Z,ge,fe,de,Le,Je,De=0){if(!(R&&R.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Ve=Ve[Je]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let je=re.getBoundFramebuffer(H.READ_FRAMEBUFFER);re.bindFramebuffer(H.READ_FRAMEBUFFER,Ve);try{let nt=R.textures[De],Tt=nt.format,Qe=nt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let At=_s(nt);if(At.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-fe&&ge>=0&&ge<=R.height-de&&H.readPixels(Z,ge,fe,de,X.convert(Tt),X.convert(Qe),Le)}finally{re.bindFramebuffer(H.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ge,fe,de,Le,Je,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Ve=Ve[Je]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(Z>=0&&Z<=R.width-fe&&ge>=0&&ge<=R.height-de){let je=re.getBoundFramebuffer(H.READ_FRAMEBUFFER);re.bindFramebuffer(H.READ_FRAMEBUFFER,Ve);let nt=R.textures[De],Tt=nt.format,Qe=nt.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+De);let At=_s(nt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qt),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(Z,ge,fe,de,X.convert(Tt),X.convert(Qe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(H.READ_FRAMEBUFFER,je);let Ot=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nd(H,Ot,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(qt),H.deleteSync(Ot),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,ge=0){let fe=Math.pow(2,-ge),de=Math.floor(R.image.width*fe),Le=Math.floor(R.image.height*fe),Je=Z!==null?Z.x:0,De=Z!==null?Z.y:0;Ae.setTexture2D(R,0),re.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ge,0,0,Je,De,de,Le),re.unbindTexture()},this.copyTextureToTexture=function(R,Z,ge=null,fe=null,de=0,Le=0){let Je,De,Ve,je,nt,Tt,Qe,At,qt,Ot=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(ge!==null)Je=ge.max.x-ge.min.x,De=ge.max.y-ge.min.y,Ve=ge.isBox3?ge.max.z-ge.min.z:1,je=ge.min.x,nt=ge.min.y,Tt=ge.isBox3?ge.min.z:0;else{let Et=Math.pow(2,-de);Je=Math.floor(R.width*Et),De=Math.floor(R.height*Et),R.isDataArrayTexture?Ve=Ot.depth:R.isData3DTexture?Ve=Math.floor(Ot.depth*Et):Ve=1,je=0,nt=0,Tt=0}fe!==null?(Qe=fe.x,At=fe.y,qt=fe.z):(Qe=0,At=0,qt=0);let Nt=X.convert(Z.format),un=X.convert(Z.type),$e;Z.isData3DTexture?(Ae.setTexture3D(Z,0),$e=H.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ae.setTexture2DArray(Z,0),$e=H.TEXTURE_2D_ARRAY):(Ae.setTexture2D(Z,0),$e=H.TEXTURE_2D),re.activeTexture(H.TEXTURE0),re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),re.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);let xn=re.getParameter(H.UNPACK_ROW_LENGTH),Rt=re.getParameter(H.UNPACK_IMAGE_HEIGHT),ts=re.getParameter(H.UNPACK_SKIP_PIXELS),hn=re.getParameter(H.UNPACK_SKIP_ROWS),Na=re.getParameter(H.UNPACK_SKIP_IMAGES);re.pixelStorei(H.UNPACK_ROW_LENGTH,Ot.width),re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ot.height),re.pixelStorei(H.UNPACK_SKIP_PIXELS,je),re.pixelStorei(H.UNPACK_SKIP_ROWS,nt),re.pixelStorei(H.UNPACK_SKIP_IMAGES,Tt);let Gi=R.isDataArrayTexture||R.isData3DTexture,ns=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){let Et=Te.get(R),nn=Te.get(Z),Kn=Te.get(Et.__renderTarget),zt=Te.get(nn.__renderTarget);re.bindFramebuffer(H.READ_FRAMEBUFFER,Kn.__webglFramebuffer),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Yt=0;Yt<Ve;Yt++)Gi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.get(R).__webglTexture,de,Tt+Yt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.get(Z).__webglTexture,Le,qt+Yt)),H.blitFramebuffer(je,nt,je+Je,nt+De,Qe,At,Qe+Je,At+De,H.DEPTH_BUFFER_BIT,H.NEAREST);re.bindFramebuffer(H.READ_FRAMEBUFFER,null),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(de!==0||R.isRenderTargetTexture||Te.has(R)){let Et=Te.get(R),nn=Te.get(Z);re.bindFramebuffer(H.READ_FRAMEBUFFER,G),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,K);for(let Kn=0;Kn<Ve;Kn++)Gi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Et.__webglTexture,de,Tt+Kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Et.__webglTexture,de),ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,nn.__webglTexture,Le,qt+Kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,nn.__webglTexture,Le),de!==0?H.blitFramebuffer(je,nt,je+Je,nt+De,Qe,At,Qe+Je,At+De,H.COLOR_BUFFER_BIT,H.NEAREST):ns?H.copyTexSubImage3D($e,Le,Qe,At,qt+Kn,je,nt,Je,De):H.copyTexSubImage2D($e,Le,Qe,At,je,nt,Je,De);re.bindFramebuffer(H.READ_FRAMEBUFFER,null),re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ns?R.isDataTexture||R.isData3DTexture?H.texSubImage3D($e,Le,Qe,At,qt,Je,De,Ve,Nt,un,Ot.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D($e,Le,Qe,At,qt,Ot.width,Ot.height,Ve,Nt,Ot.data):H.texSubImage3D($e,Le,Qe,At,qt,Je,De,Ve,Nt,un,Ot):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,Qe,At,Je,De,Nt,un,Ot.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,Qe,At,Ot.width,Ot.height,Nt,Ot.data):H.texSubImage2D(H.TEXTURE_2D,Le,Qe,At,Je,De,Nt,un,Ot);re.pixelStorei(H.UNPACK_ROW_LENGTH,xn),re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt),re.pixelStorei(H.UNPACK_SKIP_PIXELS,ts),re.pixelStorei(H.UNPACK_SKIP_ROWS,hn),re.pixelStorei(H.UNPACK_SKIP_IMAGES,Na),Le===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&H.generateMipmap($e),re.unbindTexture()},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&Ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ae.setTextureCube(R,0):R.isData3DTexture?Ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ae.setTexture2DArray(R,0):Ae.setTexture2D(R,0),re.unbindTexture()},this.resetState=function(){Y=0,j=0,se=null,re.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var vy=new Float64Array(1),pS=new Int32Array(vy.buffer);function Su(i,e){if(e===Ql)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===cr||e===va){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===cr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kd(i){let e=new Map,t=new Map,n=i.clone();return Gd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Gd(i.children[n],e.children[n],t)}var Dc=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Nc(t,wt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nc(t,wt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new qu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Fi.extractUrlBase(e);a=Fi.resolveURL(l,this.path)}else a=Fi.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new $s(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Xd){try{a[wt.KHR_BINARY_GLTF]=new Wu(e)}catch(p){s&&s(p);return}r=JSON.parse(a[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $u(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](l);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[p.name]=p,a[p.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let p=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(p){case wt.KHR_MATERIALS_UNLIT:a[p]=new Ru;break;case wt.KHR_DRACO_MESH_COMPRESSION:a[p]=new Xu(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:a[p]=new Ku;break;case wt.KHR_MESH_QUANTIZATION:a[p]=new ju;break;default:f.indexOf(p)>=0&&c[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function xy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ht(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ot(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],an);let p=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new ia(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new na(u),l.distance=p;break;case"spot":l=new ta(u),l.distance=p,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),yi(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},Ru=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return ui}extendParams(e,t,n){let s=[];e.color=new ot(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],an)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Jt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(r[0],r[1],r[2],an),Promise.all(s)}},Ou=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(r[0],r[1],r[2],an),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Jt)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ht(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=Ht(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Vu=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},Hu=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},Nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,u=s.count,p=s.byteStride,f=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,p,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*p);return a.decodeGltfBuffer(new Uint8Array(m),u,p,f,s.mode,s.filter),m})})}else return null}},qu=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(u=>(o[l]=u,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),p=u.isGroup?u.children:[u],f=l[0].count,m=[];for(let x of p){let M=new We,v=new le,g=new vt,y=new le(1,1,1),T=new qr(x.geometry,x.material,f);for(let P=0;P<f;P++)o.TRANSLATION&&v.fromBufferAttribute(o.TRANSLATION,P),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,P),o.SCALE&&y.fromBufferAttribute(o.SCALE,P),T.setMatrixAt(P,M.compose(v,g,y));let w=null;for(let P in o)if(P==="_COLOR_0"){let S=o[P];T.instanceColor=new Gt(S.array,S.itemSize,S.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(w===null){let d=T.geometry;w=new St,w.name=d.name;for(let b in d.attributes)w.setAttribute(b,d.attributes[b]);for(let b in d.morphAttributes)w.morphAttributes[b]=d.morphAttributes[b];d.index!==null&&w.setIndex(d.index),w.morphTargetsRelative=d.morphTargetsRelative;for(let b of d.groups)w.addGroup(b.start,b.count,b.materialIndex);d.boundingBox!==null&&(w.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(w.boundingSphere=d.boundingSphere.clone()),w.drawRange.start=d.drawRange.start,w.drawRange.count=d.drawRange.count,w.userData=Object.assign({},d.userData),T.geometry=w}let S=o[P];w.setAttribute(P,new Gt(S.array,S.itemSize,S.normalized))}Vt.prototype.copy.call(T,x),this.parser.assignFinalMaterial(T),m.push(T)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},Xd="glTF",Sa=12,Vd={JSON:1313821514,BIN:5130562},Wu=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Sa,r=new DataView(e,Sa),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Vd.JSON){let l=new Uint8Array(e,Sa+a,c);this.content=n.decode(l)}else if(o===Vd.BIN){let l=Sa+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let u in a){let p=Ju[u]||u.toLowerCase();c[p]=a[u]}for(let u in e.attributes){let p=Ju[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],m=fr[f.componentType];l[p]=m.name,o[p]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(p,f){s.decodeDracoFile(u,function(m){for(let x in m.attributes){let M=m.attributes[x],v=o[x];v!==void 0&&(M.normalized=v)}p(m)},c,l,an,f)})})}},Ku=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ju=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},Fc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,u=s-t,p=(n-t)/u,f=p*p,m=f*p,x=e*l,M=x-l,v=-2*m+3*f,g=m-f,y=1-v,T=g-f+p;for(let w=0;w!==c;w++){let P=a[M+w+c],S=a[M+w+o]*u,d=a[x+w+c],b=a[x+w]*u;r[w]=y*P+T*S+v*d+g*b}return r}},by=new vt,Yu=class extends Fc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return by.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hd={9728:It,9729:Ct,9984:rr,9985:zo,9986:ua,9987:sn},qd={33071:rn,33648:Os,10497:Tn},wu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yy={CUBICSPLINE:void 0,LINEAR:ls,STEP:cs},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _y(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new fs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),i.DefaultMaterial}function xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function My(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let p=e[l];if(p.POSITION!==void 0&&(n=!0),p.NORMAL!==void 0&&(s=!0),p.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],c=[],o=[];for(let l=0,u=e.length;l<u;l++){let p=e[l];if(n){let f=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):i.attributes.position;a.push(f)}if(s){let f=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):i.attributes.normal;c.push(f)}if(r){let f=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):i.attributes.color;o.push(f)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let u=l[0],p=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=p),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Sy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wy(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Au(t.attributes):e=i.indices+":"+Au(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Au(i.targets[n]);return e}function Au(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ty(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ay=new We,$u=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $s(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return xs(r,c,s),yi(c,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,u]of a.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Fi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=wu[s.type],c=fr[s.componentType],o=s.normalized===!0,l=new c(s.count*a);return Promise.resolve(new gt(l,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=wu[s.type],l=fr[s.componentType],u=l.BYTES_PER_ELEMENT,p=u*o,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,M,v;if(m&&m!==p){let g=Math.floor(f/m),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(y);T||(M=new l(c,g*m,s.count*m/u),T=new Xs(M,m/u),t.cache.add(y,T)),v=new Ks(T,o,f%m/u,x)}else c===null?M=new l(s.count*o):M=new l(c,f,s.count*o),v=new gt(M,o,x);if(s.sparse!==void 0){let g=wu.SCALAR,y=fr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,P=new y(a[1],T,s.sparse.count*g),S=new l(a[2],w,s.sparse.count*o);c!==null&&(v=new gt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let d=0,b=P.length;d<b;d++){let N=P[d];if(v.setX(N,S[d*o]),o>=2&&v.setY(N,S[d*o+1]),o>=3&&v.setZ(N,S[d*o+2]),o>=4&&v.setW(N,S[d*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=x}return v})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Hd[f.magFilter]||Ct,u.minFilter=Hd[f.minFilter]||sn,u.wrapS=qd[f.wrapS]||Tn,u.wrapT=qd[f.wrapT]||Tn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==It&&u.minFilter!==Ct,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(m,x){t.parse(f,m,x)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let m=new Blob([f],{type:a.mimeType});return o=c.createObjectURL(m),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(m,x){let M=m;t.isImageBitmapLoader===!0&&(M=function(v){let g=new Wt(v);g.needsUpdate=!0,m(g)}),t.load(Fi.resolveURL(f,r.path),M,void 0,x)})})}let p=u.then(function(f){return l===!0&&c.revokeObjectURL(o),yi(f,a),f.userData.mimeType=a.mimeType||Ty(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=p,p}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new Js,An.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new Ys,An.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(s||r||a){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return fs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},l=[];if(o[wt.KHR_MATERIALS_UNLIT]){let p=s[wt.KHR_MATERIALS_UNLIT];a=p.getMaterialType(),l.push(p.extendParams(c,r,t))}else{let p=r.pbrMetallicRoughness||{};if(c.color=new ot(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let f=p.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],an),c.opacity=f[3]}p.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",p.baseColorTexture,Jt)),c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=xt);let u=r.alphaMode||Tu.OPAQUE;if(u===Tu.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===Tu.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ui&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let p=r.normalTexture.scale;c.normalScale.set(p,p)}if(r.occlusionTexture!==void 0&&a!==ui&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ui){let p=r.emissiveFactor;c.emissive=new ot().setRGB(p[0],p[1],p[2],an)}return r.emissiveTexture!==void 0&&a!==ui&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(l).then(function(){let p=new a(c);return r.name&&(p.name=r.name),yi(p,r),t.associations.set(p,{materials:e}),r.extensions&&xs(s,p,r),p})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return Wd(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],u=wy(l),p=s[u];if(p)a.push(p.promise);else{let f;l.extensions&&l.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Wd(new St,l,t),l.mode===Hn.TRIANGLE_STRIP?f=f.then(m=>Su(m,va)):l.mode===Hn.TRIANGLE_FAN&&(f=f.then(m=>Su(m,cr))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let u=a[o].material===void 0?_y(this.cache):this.getDependency("material",a[o].material);c.push(u)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),u=o[o.length-1],p=[];for(let m=0,x=u.length;m<x;m++){let M=u[m],v=a[m],g,y=l[m];if(v.mode===Hn.TRIANGLES||v.mode===Hn.TRIANGLE_STRIP||v.mode===Hn.TRIANGLE_FAN||v.mode===void 0){let T=r.isSkinnedMesh===!0,w=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");T&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&w?new Vr(M,y):new Lt(M,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(v.mode===Hn.LINES)g=new Wr(M,y);else if(v.mode===Hn.LINE_STRIP)g=new hs(M,y);else if(v.mode===Hn.LINE_LOOP)g=new Xr(M,y);else if(v.mode===Hn.POINTS)g=new En(M,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&Sy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),yi(g,r),v.extensions&&xs(s,g,v),t.assignFinalMaterial(g),p.push(g)}for(let m=0,x=p.length;m<x;m++)t.associations.set(p[m],{meshes:e,primitives:m});if(p.length===1)return r.extensions&&xs(s,p[0],r),p[0];let f=new Qn;r.extensions&&xs(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,x=p.length;m<x;m++)f.add(p[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(wc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new pi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,c=[],o=[];for(let l=0,u=a.length;l<u;l++){let p=a[l];if(p){c.push(p);let f=new We;r!==null&&f.fromArray(r.array,l*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hr(c,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],o=[],l=[],u=[];for(let p=0,f=s.channels.length;p<f;p++){let m=s.channels[p],x=s.samplers[m.sampler],M=m.target,v=M.node,g=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;M.node!==void 0&&(a.push(this.getDependency("node",v)),c.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",y)),l.push(x),u.push(M))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(u)]).then(function(p){let f=p[0],m=p[1],x=p[2],M=p[3],v=p[4],g=[];for(let T=0,w=f.length;T<w;T++){let P=f[T],S=m[T],d=x[T],b=M[T],N=v[T];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let I=n._createAnimationTracks(P,S,d,b,N);if(I)for(let O=0;O<I.length;O++)g.push(I[O])}let y=new $r(r,void 0,g);return yi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)a.push(n.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let u=l[0],p=l[1],f=l[2];f!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(f,Ay)});for(let m=0,x=p.length;m<x;m++)u.add(p[m]);if(u.userData.pivot!==void 0&&p.length>0){let m=u.userData.pivot,x=p[0];u.pivot=new le().fromArray(m),u.position.x-=m[0],u.position.y-=m[1],u.position.z-=m[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new js:l.length>1?u=new Qn:l.length===1?u=l[0]:u=new Vt,u!==l[0])for(let p=0,f=l.length;p<f;p++)u.add(l[p]);if(r.name&&(u.userData.name=r.name,u.name=a),yi(u,r),r.extensions&&xs(n,u,r),r.matrix!==void 0){let p=new We;p.fromArray(r.matrix),u.applyMatrix4(p)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let p=s.associations.get(u);s.associations.set(u,{...p})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Qn;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&xs(t,r,n);let a=n.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(s.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let u=0,p=o.length;u<p;u++){let f=o[u];f.parent!==null?r.add(kd(f)):r.add(f)}let l=u=>{let p=new Map;for(let[f,m]of s.associations)(f instanceof An||f instanceof Wt)&&p.set(f,m);return u.traverse(f=>{let m=s.associations.get(f);m!=null&&p.set(f,m)}),p};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(m){m.morphTargetInfluences&&o.push(m.name?m.name:m.uuid)}Zi[r.path]===Zi.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let u;switch(Zi[r.path]){case Zi.weights:u=Li;break;case Zi.rotation:u=Di;break;case Zi.translation:case Zi.scale:u=ji;break;default:n.itemSize===1?u=Li:u=ji;break}let p=s.interpolation!==void 0?yy[s.interpolation]:ls,f=this._getArrayFromAccessor(n);for(let m=0,x=o.length;m<x;m++){let M=new u(o[m]+"."+Zi[r.path],t.array,f,p);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Di?Yu:Fc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ey(i,e,t){let n=e.attributes,s=new Nn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new le(o[0],o[1],o[2]),new le(l[0],l[1],l[2])),c.normalized){let u=Zu(fr[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new le,o=new le;for(let l=0,u=r.length;l<u;l++){let p=r[l];if(p.POSITION!==void 0){let f=t.json.accessors[p.POSITION],m=f.min,x=f.max;if(m!==void 0&&x!==void 0){if(o.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),o.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),o.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),f.normalized){let M=Zu(fr[f.componentType]);o.multiplyScalar(M)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let a=new pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Wd(i,e,t){let n=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){i.setAttribute(c,o)})}for(let a in n){let c=Ju[a]||a.toLowerCase();c in i.attributes||s.push(r(n[a],c))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(a)}return yt.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),yi(i,e),Ey(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?My(i,e.targets,t):i})}var Kd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function c(g){for(var y=new Uint8Array(g.length),T=0;T<g.length;++T){var w=g.charCodeAt(T);y[T]=w>96?w-97:w>64?w-39:w+4}for(var P=0,T=0;T<g.length;++T)y[P++]=y[T]<60?n[y[T]]:(y[T]-60)*64+y[++T];return y.buffer.slice(0,P)}function o(g,y,T,w,P,S,d){var b=g.exports.sbrk,N=w+3&-4,I=b(N*P),O=b(S.length),U=new Uint8Array(g.exports.memory.buffer);U.set(S,O);var L=y(I,w,P,O,S.length);if(L==0&&d&&d(I,N,P),T.set(U.subarray(I,I+w*P)),b(I-b(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],f=0;function m(g){var y={object:new Worker(g),pending:0,requests:{}};return y.object.onmessage=function(T){var w=T.data;y.pending-=w.count,y.requests[w.id][w.action](w.value),delete y.requests[w.id]},y}function x(g){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+o.toString()+v.toString(),T=new Blob([y],{type:"text/javascript"}),w=URL.createObjectURL(T),P=p.length;P<g;++P)p[P]=m(w);for(var P=g;P<p.length;++P)p[P].object.postMessage({});p.length=g,URL.revokeObjectURL(w)}function M(g,y,T,w,P){for(var S=p[0],d=1;d<p.length;++d)p[d].pending<S.pending&&(S=p[d]);return new Promise(function(b,N){var I=new Uint8Array(T),O=++f;S.pending+=g,S.requests[O]={resolve:b,reject:N},S.object.postMessage({id:O,count:g,size:y,source:I,mode:w,filter:P},[I.buffer])})}function v(g){var y=g.data;self.ready.then(function(T){if(!y.id)return self.close();try{var w=new Uint8Array(y.count*y.size);o(T,T.exports[y.mode],w,y.count,y.size,y.source,T.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:w},[w.buffer])}catch(P){self.postMessage({id:y.id,count:y.count,action:"reject",value:P})}})}return{ready:a,supported:!0,useWorkers:function(g){x(g)},decodeVertexBuffer:function(g,y,T,w,P){o(r,r.exports.meshopt_decodeVertexBuffer,g,y,T,w,r.exports[l[P]])},decodeIndexBuffer:function(g,y,T,w){o(r,r.exports.meshopt_decodeIndexBuffer,g,y,T,w)},decodeIndexSequence:function(g,y,T,w){o(r,r.exports.meshopt_decodeIndexSequence,g,y,T,w)},decodeGltfBuffer:function(g,y,T,w,P,S){o(r,r.exports[u[P]],g,y,T,w,r.exports[l[S]])},decodeGltfBufferAsync:function(g,y,T,w,P){return p.length>0?M(g,y,T,u[w],l[P]):a.then(function(){var S=new Uint8Array(g*y);return o(r,r.exports[u[w]],S,g,y,T,r.exports[l[P]]),S})}}})();var jd=`
precision highp float; precision highp int; precision highp sampler2DShadow;
#define PI 3.14159265
#define sat(x) clamp(x, 0., 1.)
uniform vec3 uSun, uSunC, uSH[9], uCam; uniform vec4 uNut; uniform float uTime, uGap;
uniform sampler2D uEnv, uSharp, uLeaf; uniform vec4 uLeafO, uLens;
float soft(float d) { float c = abs(1. / uLens.x - 1. / d); return c * c / (c + uLens.z) * uLens.y; }
#if defined(SHADOWS) && defined(FRAG)
uniform sampler2DShadow uShadow; uniform mat4 uShM; uniform vec4 uShT; uniform vec4 uNutS;
#ifdef FAR
uniform sampler2DShadow uFar; uniform mat4 uFarM; uniform vec4 uFarT;
#endif
#endif
vec3 dec(vec3 c) { return (exp2(c * LOGMAX) - 1.) / 16.; }
vec2 dir2uv(vec3 d) { return vec2(.5 + atan(d.x, -d.z) / (2. * PI), .5 + asin(clamp(d.y, -1., 1.)) / PI); }
/* \u043F\u043E\u0433\u043E\u0434\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A: x \u0437\u0430\u043A\u0430\u0442, y \u043D\u043E\u0447\u044C */
uniform vec3 uAmb; uniform vec4 uMood, uFire; float vn3(vec3 p);
vec3 deepC(vec3 d) { float y = d.y, s = max(0., dot(d, uSun)); vec3 c = mix(vec3(.006, .034, .046), vec3(.010, .105, .135), smoothstep(-.7, .06, y)); c = mix(c, vec3(.085, .300, .290), smoothstep(-.02, .80, y)); return c + vec3(1., .60, .27) * (pow(s, 4.) * .34 + pow(s, 22.) * .7); }
vec3 night(vec3 d) { float y = max(d.y, 0.), s = max(0., dot(d, uSun)); return mix(vec3(.0085, .0165, .0290), vec3(.0011, .0026, .0085), smoothstep(0., .50, y)) + vec3(.16, .24, .40) * (pow(s, 14.) * .035 + pow(s, 700.) * .5); }
vec3 fire(vec3 p, vec3 n) { if (uFire.w <= 0.) return vec3(0); vec3 d = uFire.xyz - p; float l2 = dot(d, d); return vec3(1., .40, .10) * uFire.w * sat(dot(n, d) / sqrt(l2) * .55 + .45) / (1. + l2 / 11000.); }
vec3 mood(vec3 c, vec3 d) { if (uMood.x > 0.) { float l = dot(c, vec3(.3, .5, .2)), y = max(d.y, 0.), s = max(0., dot(normalize(d.xz + 1e-4), normalize(uSun.xz))); vec3 g = mix(vec3(1.30, .56, .27), vec3(.36, .33, .60), smoothstep(-.05, .50, y)); g = mix(g, vec3(2.6, .95, .26), pow(s, 5.) * exp(-y * 4.5)); c = mix(c, l * g, uMood.x); } if (uMood.z > 0.) { float l = dot(c, vec3(.25, .5, .25)); float w = vn3(d * vec3(2.6, 6., 2.6) + 5.) * .6 + vn3(d * vec3(6., 15., 6.) + 2.) * .4, y = max(d.y, 0.); vec3 g = mix(vec3(.50, .55, .54), vec3(.17, .20, .23), smoothstep(.0, .55, y)) * mix(.55, 1.35, smoothstep(.25, .75, w)); g = mix(g, vec3(.62, .66, .62), exp(-y * 14.) * .5); vec3 o = mix(vec3(l), c, .55) * vec3(.62, .70, .70); c = mix(c, mix(g, o, mix(.62, .30, smoothstep(-.10, .16, d.y))), uMood.z * .96); } if (uMood.y > 0.) c = mix(c, night(d), uMood.y); if (uMood.w > 0.) c = mix(c, deepC(d), uMood.w); return c * uAmb; }
vec3 env(vec3 d) { return mood(dec(textureLod(uEnv, dir2uv(d), 0.).rgb), d); }
vec3 sky(vec3 n) { return uAmb * mix(vec3(1), vec3(.80, .58, .62), uMood.x) * mix(vec3(1), vec3(1.25, 1.06, .88), uMood.z) * mix(vec3(1), vec3(.009, .016, .034), uMood.y) * max(vec3(0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3. * n.z * n.z - 1.) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
/* \u0440\u0435\u043B\u044C\u0435\u0444 \u0443\u0434\u0430\u0440\u0430 */
uniform sampler2D uDig; uniform float uBang; uniform vec2 uDigO; float digH(vec2 q) { q = (q - uDigO) / 56. + .5; return all(lessThan(abs(q - .5), vec2(.497))) ? textureLod(uDig, q, 0.).r : 0.; }
vec3 digN(vec2 q) { float e = .36; return vec3(digH(q - vec2(e, 0)) - digH(q + vec2(e, 0)), 0., digH(q - vec2(0, e)) - digH(q + vec2(0, e))) / (2. * e); }
float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(0, 1);
  return mix(mix(mix(hash3(i), hash3(i + e.yxx), f.x), mix(hash3(i + e.xyx), hash3(i + e.yyx), f.x), f.y), mix(mix(hash3(i + e.xxy), hash3(i + e.yxy), f.x), mix(hash3(i + e.xyy), hash3(i + 1.), f.x), f.y), f.z); }
/* \u043C\u043E\u043A\u0440\u044B\u0439 \u043F\u0435\u0441\u043E\u043A: x \u0432\u0435\u0437\u0434\u0435, y \u043A\u0440\u0430\u0439 \u0432\u043E\u043B\u043D\u044B, zw \u043E\u0442\u043A\u0443\u0434\u0430 \u043E\u043D\u0430 \u043F\u0440\u0438\u0448\u043B\u0430; \u043B\u0443\u043D\u043A\u0438 \u043E\u0442 \u043A\u0430\u043F\u0435\u043B\u044C */
uniform vec4 uWet, uSpot; uniform float uPit;
float wetAt(vec2 q) { if (uWet.x <= 0. && uWet.y < -90.) return 0.; float s = dot(q, uWet.zw) + (vn(q * .11) - .5) * 7. + (vn(q * .5) - .5) * 1.6; return max(uWet.x * smoothstep(0., .35, uWet.x * 1.5 - vn(q * .22) * .5), uWet.y > -90. ? smoothstep(1.2, -1.2, s - uWet.y) : 0.); }
uniform float uLeafK;
float leaf(vec3 p) { if (uLeafK <= 0.) return 1.; vec2 q = p.xz - uSun.xz / uSun.y * p.y, w = vec2(sin(uTime * .5 + q.y * .01), cos(uTime * .37 + q.x * .012)) * 2.2 + vec2(sin(uTime * 1.3 + q.x * .05), 0) * .5; q += w; q.y = -q.y; return 1. - uLeafK + uLeafK * mix(.03, 1., texture(uLeaf, .5 + (mat2(uLeafO.z, uLeafO.w, -uLeafO.w, uLeafO.z) * q + uLeafO.xy) / 360.).r); }
#if defined(SHADOWS) && defined(FRAG)
float shadow(vec3 p, vec3 n, float r) {
  float pre = 1.; if (uNutS.w > 0.) { vec3 d = uNutS.xyz - p; float al = dot(d, uSun), pe = .25 + max(al, 0.) * .045; if (al > 0.) pre = 1. - uNutS.w * smoothstep(6.4 + pe, 6.4 - pe, length(d - uSun * al)) * min(1., 40. / (pe * pe)); }
  vec3 q = (uShM * vec4(p + n * uShT.z, 1)).xyz; if (any(greaterThan(abs(q.xy - .5), vec2(.495)))) {
  #ifdef FAR
    q = (uFarM * vec4(p + n * uFarT.z, 1)).xyz; if (any(greaterThan(abs(q.xy - .5), vec2(.497)))) return pre; float s = 0., a = hash(gl_FragCoord.xy) * 6.283; for (int i = 0; i < 4; i++) { float t = a + float(i) * 1.571; s += texture(uFar, vec3(q.xy + vec2(cos(t), sin(t)) * uFarT.x * 1.1, q.z - uFarT.y)); } return pre * s * .25;
  #else
    return pre;
  #endif
  }
  float a = hash(gl_FragCoord.xy) * 6.283, s = 0.; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < SHN; i++) { float k = (float(i) + .5) / float(SHN), t = float(i) * 2.4; s += texture(uShadow, vec3(q.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * r * uShT.x, q.z - uShT.y)); }
  return pre * s / float(SHN);
}
#else
float shadow(vec3 p, vec3 n, float r) { return 1.; }
#endif
/* \u043D\u0435\u0431\u043E, \u0437\u0430\u043A\u0440\u044B\u0442\u043E\u0435 \u043A\u043E\u043A\u043E\u0441\u043E\u043C \u0438 \u0440\u0430\u043A\u043E\u043C */
float occ1(vec3 p, vec3 n, vec4 s) { vec3 d = s.xyz - p; float l2 = dot(d, d), l = sqrt(l2), c = dot(n, d) / l; return sat(1. - sat(c * .75 + .25) * min(1., s.w * s.w / l2)); }
uniform vec4 uOcc[3];
float occ(vec3 p, vec3 n) { return occ1(p, n, uNut) * occ1(p, n, uOcc[0]) * occ1(p, n, uOcc[1]); }
float ggx(vec3 n, vec3 v, vec3 l, float r) { vec3 h = normalize(v + l); float a = r * r, nh = sat(dot(n, h)), d = nh * nh * (a * a - 1.) + 1., nl = sat(dot(n, l)), nv = sat(dot(n, v)) + 1e-3, k = a * .5; return a * a / (PI * d * d) * nl / (4. * (nl * (1. - k) + k) * (nv * (1. - k) + k)) * (.04 + .96 * pow(1. - sat(dot(v, h)), 5.)); }
float fres(float c) { return .04 + .96 * pow(1. - sat(c), 5.); }
`,wa="uniform mat4 uVP; varying vec3 vP, vN;",Ta=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,Yd="void main() { gl_FragColor = vec4(1); }",Qu=`${wa} void place(out vec3 p, out vec3 n) { p = position; n = normal; if (uBang > 0.) { p.y += digH(p.xz); n = normalize(n / n.y + digN(p.xz)); } } void more() {} ${Ta}`,Jd=`
varying vec3 vP, vN; uniform sampler2D uCol, uNrm, uLit; uniform float uTile; uniform vec3 uFade; 
#ifdef MESO
uniform sampler2D uMesoN, uMesoC; uniform float uMeso;
#endif
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); vec2 q = vP.xz; float dist = length(cameraPosition - vP);
  vec2 a = vec2(q.x, -q.y) / uTile, b = mat2(.8, .6, -.6, .8) * vec2(q.x, -q.y) / (uTile * .83) + .37; float m = smoothstep(.42, .58, vn(q * .21 + 7.) * .7 + vn(q * .9) * .3);
  float bi = log2(1. + soft(dist) * .9); vec3 col = mix(texture(uCol, a, bi).rgb, texture(uCol, b, bi).rgb, m); col *= col; vec4 n4 = mix(texture(uNrm, a, bi), texture(uNrm, b, bi), m), l4 = mix(texture(uLit, a, bi), texture(uLit, b, bi), m);
  vec3 g = n4.xyz * 2. - 1.; g.xy = mix(g.xy, mat2(.8, -.6, .6, .8) * g.xy, m); vec3 n = normalize(N + vec3(g.x, 0, -g.y) * .9);
  #ifdef MESO
  vec2 mq = vec2(q.x, -q.y); vec3 mn = texture(uMesoN, mq / 200. + .31).xyz * 2. - 1.; N = normalize(N + vec3(mn.x, 0, -mn.y) * uMeso * smoothstep(5., 14., length(q))); n = normalize(n + vec3(mn.x, 0, -mn.y) * .5); vec3 mc = texture(uMesoC, mq / 37.5, bi).rgb * 2.; col *= mc * mc * vec3(1.02, 1., .97);
  #endif
  float macro = vn(q * .045) * .6 + vn(q * .13 + 3.) * .4; col *= mix(vec3(.93, .92, .90), vec3(1.08, 1.07, 1.04), macro); col *= vec3(1.10, 1.03, .95);
  float wt = wetAt(q); if (uPit > 0.) for (int k = 0; k < 2; k++) { float cs = k > 0 ? 1.35 : 2.6; vec2 g2 = q / cs + float(k) * 7.3, i0 = floor(g2); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 i = i0 + vec2(x, y); if (hash(i + 3.3) > uPit * .55) continue; vec2 d = g2 - i - .5 - (vec2(hash(i), hash(i + 7.)) - .5) * .7; float R = .16 + .16 * hash(i + 11.), r = length(d) / R; if (r > 1.9) continue; float h = r < 1. ? -.75 * r : .9 * exp(-pow((r - 1.18) / .26, 2.)) * (r < 1.18 ? -1. : 1.); vec2 u = d / max(length(d), 1e-3); n = normalize(n - vec3(u.x, 0, u.y) * h * 1.15); N = normalize(N - vec3(u.x, 0, u.y) * h * .8); col *= r < 1. ? mix(.62, 1., r * r) : 1.; } }
  col *= mix(1., .40, wt); float nl = max(0., dot(N, uSun)), flat_ = uSun.y, lit = l4.r * nl / flat_, ao = l4.g, sh = shadow(vP, N, SHR) * leaf(vP), o = occ(vP, N);
  vec3 L = uSunC / PI * lit * sh, A = sky(normalize(N + n * .4)) * ao * o; A += vec3(.035, .018, .008) * (1. - o) * uSunC.r / PI;
  vec3 c = col * (L + A * (1. + .25 * col)); float r = .32; c += uSunC * ggx(n, v, uSun, r) * step(.35, l4.r) * sh * .8;
  if (wt > 0.) { vec3 wn = normalize(mix(n, vec3(0, 1, 0), .72)); c += env(reflect(-v, wn)) * fres(dot(wn, v)) * wt * .9 + uSunC * ggx(wn, v, uSun, .16) * sh * wt * .5; } vec2 fq = vP.xz - uSpot.xy; c *= mix(1., mix(.5, 1., smoothstep(9., 23., length(fq - vec2(-1.4, 4.) * uSpot.w))), uSpot.z); vec3 pd = normalize(vP - vec3(uSpot.x, 9, uSpot.y)); c = mix(c, env(pd), uFade.z * smoothstep(uFade.x, uFade.y, length(fq)));
  gl_FragColor = vec4(c, 1. - (1. - uFade.z) * smoothstep(85., 180., length(vP.xz)));
}`,eh=`${wa} attribute vec4 iPos, iQ, iCol; attribute vec3 iVel; varying vec4 vCol; varying vec3 vO; varying float vAo;
uniform float uPush, uGrow;
vec3 rot(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void place(out vec3 p, out vec3 n) { vec4 q = iQ; float fl = length(iVel); if (fl > 0.) { float a = uPush * fl * 1.5 + uTime * .02 * fl; q = normalize(vec4(q.xyz * cos(a) + q.w * vec3(sin(a), 0, 0), q.w * cos(a))); }
  n = rot(q, normal); p = iPos.xyz + rot(q, position) * iPos.w * uGrow; p += vec3(iVel.x, 0, iVel.z) * uPush + vec3(0, iVel.y * sin(min(uPush, 1.) * 1.57), 0); if (uBang > 0.) { if (length(iVel) > 0.) p = mix(p, iPos.xyz, uBang); p.y += digH(iPos.xz) - (p.y > 2.4 || iPos.y > .75 ? uBang * 9. : 0.); } }
void more() { vCol = iCol; vO = position; vAo = smoothstep(-.9, .75, rot(iQ, position).y); if (length(iVel) > 0.) vAo = 1.; } ${Ta}`,Zd=`
varying vec3 vP, vN, vO; varying vec4 vCol; varying float vAo;
void main() {
  vec3 fn = normalize(cross(dFdx(vP), dFdy(vP))), n0 = normalize(vN), v = normalize(cameraPosition - vP); if (dot(fn, v) < 0.) fn = -fn; vec3 n = normalize(mix(n0, fn, .35)); if (dot(n, v) < 0.) n = normalize(n - v * dot(n, v) * 1.02);
  float glass = vCol.a, k = vn3(vO * 3.1 + vCol.rgb * 40.); vec3 col = vCol.rgb * vCol.rgb * vec3(1.12, .99, .80); col *= mix(.72, 1.18, k) * mix(1., .46, wetAt(vP.xz)); n = normalize(n + (vec3(vn3(vO * 6.), vn3(vO * 6. + 9.), vn3(vO * 6. + 21.)) - .5) * .35);
  float sh = shadow(vP, n0, SHR) * leaf(vP), o = occ(vP, n), nl = dot(n, uSun), ao = mix(.30, 1., vAo);
  float dif = mix(max(0., nl), sat(nl * .6 + .4) * .92, glass * .75), back = pow(sat(dot(-v, uSun)), 2.) * glass * .8 * sat(.7 - nl);
  vec3 c = col * (uSunC / PI * (dif + back) * sh * mix(.75, 1., vAo) + sky(normalize(n + vec3(0, .7, 0))) * ao * o + vec3(.035, .018, .008) * (1. - o) * uSunC.r / PI);
  vec3 rf = refract(-v, n, .66), tr = env(rf) * mix(col * 1.5, vec3(1., .93, .80), .25) * ao * o; c = mix(c, tr * (.5 + .7 * sh), glass * .40);
  float r = mix(.42, .16, glass), f = fres(dot(n, v)); c += env(reflect(-v, n)) * vec3(1., .95, .88) * f * ao * o * mix(.25, .6, glass) + uSunC * ggx(n, v, uSun, r) * sh * 1.3;
  gl_FragColor = vec4(c, 1);
}`,th=`${wa} varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vO = position; vU = uv; } ${Ta}`,$d=`
varying vec3 vP, vN, vO; varying vec2 vU; uniform mat4 modelMatrix; uniform sampler2D uCol, uNrm;
void main() {
  vec3 col = texture(uCol, vU).rgb, m = texture(uNrm, vU).rgb; col *= col; col = mix(vec3(dot(col, vec3(.3, .6, .1))), col, .82); float cap = smoothstep(.62, .86, vO.z / length(vO)), d1 = vn3(vO * vec3(34., 34., 12.) + 3.), d2 = vn3(vO * 95.); col *= mix(1., .42 + .75 * d1 + .35 * d2, .25 + .65 * cap); vec2 g = m.xy * 2. - 1.; float ao = m.z; ao *= ao;
  vec3 N = normalize(vN), ax = normalize(mat3(modelMatrix) * vec3(0, 0, 1)), T = normalize(cross(ax, N)), B = cross(N, T), n = normalize(T * (g.x + (d1 - .5) * .5 * cap) + B * (g.y + (d2 - .5) * .7 * cap) + N * sqrt(max(.04, 1. - dot(g, g)))), v = normalize(cameraPosition - vP);
  float sh = shadow(vP, N, SHR * 1.6) * leaf(vP), nl = sat(dot(n, uSun)) * smoothstep(-.12, .18, dot(N, uSun)); vec3 F = normalize(B + T * g.x * .6 - n * dot(B, n));
  float tl = dot(F, uSun), tv = dot(F, v), sp = pow(sat(sqrt(1. - tl * tl) * sqrt(1. - tv * tv) - tl * tv), 26.) * sat(dot(N, uSun) + .15);
  vec3 un = sky(n); un *= mix(1., mix(.45, .8, sat(-uSun.x * N.x + .5)), sat(-N.y * 1.2)); float rim = pow(1. - sat(dot(N, v)), 3.);
  vec3 c = col * (uSunC / PI * nl * sh * mix(.6, 1., ao) * 1.7 + un * ao * 1.15) + uSunC * sp * sh * ao * .016 * vec3(1, .86, .66) + col * uSunC * rim * sat(dot(-v, uSun) * .7 + .5) * .10 * sh;
  gl_FragColor = vec4(c, 1);
}`,dr=`${wa} uniform sampler2D uPts; uniform mat4 modelMatrix_; uniform float uPx, uLong; attribute vec2 iWC; attribute vec3 iC; varying vec3 vC, vT; varying float vA, vS;
vec3 pt0(int i) { i = clamp(i, 0, 8) + gl_InstanceID * 9; return texelFetch(uPts, ivec2(i % 1152, i / 1152), 0).xyz; }
vec3 pt(int i) { i = clamp(i, 0, 16); int j = i / 2; return i % 2 == 0 ? pt0(j) : (pt0(j) + pt0(j + 1)) * .5625 - (pt0(j - 1) + pt0(j + 2)) * .0625; }
vec3 bend(vec3 p, float t, float l) { vec3 w = (modelMatrix_ * vec4(p, 1)).xyz; float k = t * t * l * l * .055; return w + k * vec3(.3 * sin(uTime * .7 + iC.r * 90.), 1. + .15 * sin(uTime * .9 + iC.g * 70.), .3 * cos(uTime * .6 + iC.b * 80.)); }
void place(out vec3 p, out vec3 n) { int i = int(position.y + .5); float t = position.y / 16.; vec3 a = pt(i); float l = length(pt(16) - pt(0)) * 13.5, w = iWC.y;
  vec3 c = bend(a, t, l * w), c0 = bend(pt(i - 1), max(0., t - .0625), l * w), c1 = bend(pt(i + 1), min(1., t + .0625), l * w); vec3 T = normalize(c1 - c0);
  #ifdef DEPTH
  vec3 e = uSun; float mn = 0.;
  #else
  vec3 e = cameraPosition - c; float mn = .5 * uPx * length(e); e = normalize(e);
  #endif
  float r = iWC.x * mix(1., .35, t), rr = max(r, mn); vec3 s = normalize(cross(T, e)); p = c + s * position.x * rr; n = normalize(e + s * position.x * .8);
  #ifndef DEPTH
  vT = T; vA = r / rr; vS = position.x;
  #endif
}
void more() { vC = iC; } ${Ta}`,Uc=`
varying vec3 vP, vN, vC, vT; varying float vA, vS;
void main() {
  vec3 T = normalize(vT), n = normalize(vN), v = normalize(cameraPosition - vP), out_ = normalize(vP - uNut.xyz); float tl = dot(T, uSun), tv = dot(T, v), sl = sqrt(max(0., 1. - tl * tl)), sv = sqrt(max(0., 1. - tv * tv));
  float sh = shadow(vP, out_, SHR) * leaf(vP), bk = pow(sat(dot(-v, uSun) * .5 + .5), 3.); vec3 col = vC * vC * vec3(.92, 1.04, .92);
  vec3 c = col * (uSunC / PI * (sl * mix(.55, 1., sat(dot(n, uSun))) * 1.3 + bk * 1.4) * sh + sky(out_) * .85) + uSunC * pow(sat(sl * sv - tl * tv), 40.) * sh * .035 * vec3(1, .85, .62);
  gl_FragColor = vec4(c, vA * (1. - .25 * vS * vS));
}`,Oi=`${wa} attribute vec4 color; varying vec4 vC; varying vec3 vO; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vC = color; vO = position; } ${Ta}`,pr=`
varying vec3 vP, vN, vO; varying vec4 vC; uniform vec4 uMat;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP), col = mix(vC.rgb, vC.rgb * vC.rgb * 1.5, .6); if (dot(N, v) < 0.) N = -N; 
  #ifdef SQ
  col = vC.rgb * vC.rgb;
  #endif
  float eye = step(max(col.r, col.g), .012), e = .02; vec3 q = vO * uMat.x; float h = vn3(q) + .5 * vn3(q * 2.7);
  vec3 g = vec3(vn3(q + vec3(e, 0, 0) * 4.) + .5 * vn3((q + vec3(e, 0, 0) * 4.) * 2.7), vn3(q + vec3(0, e, 0) * 4.) + .5 * vn3((q + vec3(0, e, 0) * 4.) * 2.7), vn3(q + vec3(0, 0, e) * 4.) + .5 * vn3((q + vec3(0, 0, e) * 4.) * 2.7)) - h; vec3 n = normalize(N - g * uMat.y * (1. - eye));
  #ifdef STONE
  { float g1 = vn3(vO * 9.), g2 = vn3(vO * 21. + 4.), g3 = vn3(vO * 46.), l = vn3(vO * vec3(.35, 1.6, .5) + 2.); vec3 a = vec3(vn3(vO * 14.), vn3(vO * 14. + 9.), vn3(vO * 14. + 17.)) + .7 * vec3(vn3(vO * 33.), vn3(vO * 33. + 9.), vn3(vO * 33. + 17.)) - .85; n = normalize(n + a * .62); col *= mix(vec3(.74, .72, .70), vec3(1.16, 1.12, 1.05), l) * (.55 + .45 * g1 + .35 * g2 + .25 * g3); col = mix(col, vec3(.46, .43, .38), smoothstep(.70, .86, g2) * .55); col *= mix(1., .45, smoothstep(.72, .88, g3 * .6 + g1 * .4)); }
  #endif
  col *= mix(1., .62 + .5 * h, uMat.w * (1. - eye)); float pit = smoothstep(.62, .80, vn3(vO * uMat.x * 1.9 + 3.)); col *= 1. - pit * .35 * uMat.w * (1. - eye);
  float sh = shadow(vP, N, SHR) * leaf(vP), o = occ1(vP, N, uNut), ao = mix(.30, 1., sat(vC.a * 1.6)), nl = dot(n, uSun), r = mix(uMat.z, .08, eye), f = mix(.04 + .16 * pow(1. - sat(dot(n, v)), 4.), fres(dot(n, v)), eye);
  vec3 c = col * (uSunC / PI * (sat(nl) + .22 * sat(nl * .5 + .5) * vec3(1., .5, .3) * (1. - eye)) * sh + sky(n) * ao * o + fire(vP, n) * ao); c += env(reflect(-v, n)) * f * ao * mix(.45, 1., eye) + uSunC * ggx(n, v, uSun, r) * sh;
  gl_FragColor = vec4(c, 1);
}`,Qd="varying vec3 vP, vN; varying vec3 vL; void main() { vec4 w = modelMatrix * vec4(position, 1); vP = w.xyz; vL = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",ep=`
varying vec3 vP, vN, vL; uniform vec4 uDrop; uniform float uDropA;
void main() {
  vec3 n = normalize(vN), v = normalize(vP - cameraPosition), t = refract(v, n, 1. / 1.333); vec3 q = vP - uDrop.xyz; float b = dot(q, t), l = -b + sqrt(max(0., b * b - dot(q, q) + uDrop.w * uDrop.w)); vec3 q2 = q + t * l, n2 = -normalize(q2), d = refract(t, n2, 1.333); if (dot(d, d) < .1) d = reflect(t, n2);
  vec3 p2 = uDrop.xyz + q2; vec3 c = dec(textureLod(uSharp, dir2uv(d) - vec2(uDropA, 0.), 0.).rgb) * 1.15; vec3 o = p2 - uNut.xyz; float B = dot(o, d), D = B * B - dot(o, o) + uNut.w * uNut.w; if (D > 0. && -B + sqrt(D) > 0.) c = mix(c, vec3(.045, .022, .010) * (1. + 2. * uSunC.r / PI * .2), smoothstep(0., 9., D));
  float cs = pow(sat(dot(d, uSun)), 220.); c += uSunC * cs * 6.; float f = fres(-dot(n, v)); c = mix(c * .97, env(reflect(v, n)), f) + uSunC * ggx(n, -v, uSun, .07) * .8; c *= mix(.55, 1., smoothstep(0., .35, -dot(n, v)));
  gl_FragColor = vec4(c, 1);
}`,tp=`uniform float uTau, uPx, uFloor; uniform vec3 uAir, uOff; attribute vec3 aV; attribute vec4 aS; varying vec4 vI; varying vec3 vP;
void main() { float t = uTau - (aS.z > 5. ? aS.z - 10. : aS.z); if (aS.z > 5. && uTau < .22 && uFloor > .5) t = 0.; vI = vec4(aS.y, 0, aS.x, t); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (t <= 0.) return; float k = aS.w, e = (1. - exp(-k * t)) / k; vec3 p = position + uOff; p.xz += aV.xz * e + uAir.xz * (t - e) * (.5 + aS.y); p.y += (aV.y + 981. / k) * e - 981. * t / k + uAir.y * (t - e);
  if (uFloor > .5 && p.y < digH(p.xz) + .02) return; float r = aS.x;
  #ifdef DUST
  r *= r > 1. ? 1. + t * 2.6 : 1.; p.y = max(p.y, r > 1. ? .4 * r : 0.); vI.y = r > 1. ? .0075 * exp(-t * 1.8) * smoothstep(0., .05, t) : exp(-t * .5);
  #else
  vI.y = 1.;
  #endif
  vP = p; vec4 v = viewMatrix * vec4(p, 1); float px = 2. * r / (uPx * max(.5, -v.z)); if (-v.z < 1.5) return; float mn = 1.35; if (px < mn) { vI.y *= px * px / (mn * mn); px = mn; } gl_Position = projectionMatrix * v; gl_PointSize = min(px * 1.25, 640.); }`,np=`varying vec4 vI; varying vec3 vP;
void main() { vec2 c = (gl_PointCoord * 2. - 1.) * 1.25; float s = vI.x, r = length(c); vec3 v = normalize(cameraPosition - vP); float fw = pow(sat(dot(-v, uSun)), 7.);
  #ifdef DUST
  float a = vI.y * (vI.z > 1. ? pow(sat(1. - r * r), 1.6) : smoothstep(1., .4, r) * .75); if (a < .004) discard; vec3 col = vec3(.62, .52, .40); gl_FragColor = vec4(col * (uSunC / PI * (.55 + 2.6 * fw) + sky(vec3(0, 1, 0)) * .8), a); return;
  #else
  float an = atan(c.y, c.x), rad = .92 + .13 * sin(an * 3. + s * 40.) + .09 * sin(an * 5. + s * 91.) + .05 * sin(an * 8. + s * 17.); if (r > rad) discard; vec3 n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad; vec3 q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.5); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v);
  float k = fract(s * 57.31), g = fract(s * 913.7); vec3 col = k < .42 ? vec3(.62, .50, .34) : k < .64 ? vec3(.50, .33, .16) : k < .80 ? vec3(.74, .68, .57) : k < .88 ? vec3(.045, .038, .033) : k < .95 ? vec3(.25, .10, .035) : vec3(.60, .28, .18); float gl = k < .64 ? .75 : .1; col *= .75 + .5 * g;
  #ifdef CRUMB
  col = mix(vec3(.24, .13, .055), vec3(.42, .27, .13), g); gl = .35;
  #endif
  if (vI.y < .98 && hash(gl_FragCoord.xy + s * 99.) > vI.y) discard;
  float nl = dot(n, uSun), sh = uNutS.w > 0. ? 1. : 1. - .8 * smoothstep(6.4, 5.4, length(cross(vP - uNut.xyz, uSun))) * step(dot(vP - uNut.xyz, uSun), 0.); vec3 l = col * (uSunC / PI * (sat(nl) + gl * .7 * sat(-nl * .8 + .3) * (.35 + 2.2 * fw)) * sh + sky(n) * .95); l += uSunC * ggx(n, v, uSun, .22) * sh * .8 + env(reflect(-v, n)) * fres(dot(n, v)) * .35;
  float tw = fract(sin(floor(uTime * 7. + s * 60.) * 12.9 + s * 781.) * 43758.5); l += uSunC * step(.986, tw) * fw * gl * 3.2 * smoothstep(1., .2, r); gl_FragColor = vec4(l, 1);
  #endif
}`,ip="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",sp="varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; uniform float uAlpha; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec2 z = vec2(512, 256), u = dir2uv(normalize(uIV * (p.xyz / p.w))) * z - .5, i = floor(u), f = u - i; f = f * f * f * (f * (f * 6. - 15.) + 10.) * .35 + f * .65; vec3 d = normalize(uIV * (p.xyz / p.w)), c = mood(dec(textureLod(uEnv, (i + f + .5) / z, 0.).rgb), d); if (uMood.x > 0.) c += uSunC * uMood.x * (smoothstep(.99935, .99975, dot(d, uSun)) * 3.2 + pow(sat(dot(d, uSun)), 700.) * .55 + pow(sat(dot(d, uSun)), 60.) * .10); gl_FragColor = vec4(c, uAlpha); }",nh=`precision highp float; varying vec2 vU; uniform vec4 uDof; uniform vec2 uZ, uPx; uniform float uHor, uInf; uniform sampler2D uC, uD;
float lin(float z) { return z >= 1. ? 1e7 : 2. * uZ.x * uZ.y / (uZ.y + uZ.x - (z * 2. - 1.) * (uZ.y - uZ.x)); }
float coc(float z, float y) { if (z >= 1. && uInf < .5) return uDof.w * .8 * smoothstep(.045, .012, y - uHor); float d = lin(z), c = 1. / uDof.x - 1. / d; c *= abs(c) / (abs(c) + uDof.z) * (c < 0. ? .62 : 1.); return clamp(c * uDof.y, -uDof.w, uDof.w * .8); }`,ih="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0, 1); }",rp=`${nh} void main() { vec3 s = vec3(0); float w = 0., c = 1e3, far = 0.; for (int i = 0; i < 4; i++) { vec2 u = vU + (vec2(i & 1, i >> 1) - .5) * uPx; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); float k = 1. / (1. + max(a.r, max(a.g, a.b)) * .25), q = coc(texture2D(uD, u).r, u.y); s += a * k; w += k; c = min(c, q); far = max(far, q); } gl_FragColor = vec4(s / w, c < 0. ? c : far); }`,ap=`precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform vec4 uDof;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() { vec4 c0 = texture2D(uC, vU); float R = uDof.w * .5, a0 = hash(gl_FragCoord.xy) * 6.283, me = max(0., c0.a) * .5; vec3 f = c0.rgb, n = vec3(0); float fw = 1., nw = 0., nc = 0.;
  for (int i = 0; i < TAPS; i++) { float k = (float(i) + .5) / float(TAPS), r = sqrt(k) * R, a = float(i) * 2.39996 + a0; vec4 s = texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx); float sc = s.a * .5;
    float w = smoothstep(r - 1., r + 1., sc) * smoothstep(r - 1., r + 1., me + 1.); f += s.rgb * w; fw += w; float q = smoothstep(r - 1., r + 1., -sc) * R * R / max(1., sc * sc) / float(TAPS); n += s.rgb * q; nw += q; nc -= q * sc; }
  f /= fw; float A = clamp(nw, 0., 1.) * smoothstep(.4, 2.2, nc / max(nw, 1e-3)); if (nw > 0.) n /= nw; gl_FragColor = vec4(mix(f, n, A), max(A, smoothstep(.3, 1.9, me))); }`,op="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; void main() { vec4 s = vec4(0); float w = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec4 a = texture2D(uC, vU + vec2(x, y) * uPx); float k = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.) / (1. + dot(a.rgb, vec3(.08))); s += a * k; w += k; } gl_FragColor = s / w; }",cp="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform float uCut; void main() { vec3 s = vec3(0); float w = 0.; for (int i = 0; i < 24; i++) { float k = (float(i) + .5) / 24., r = sqrt(k), a = float(i) * 2.39996; float g = exp(-2.5 * k); s += max(vec3(0), min(texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx).rgb, vec3(24)) - uCut) * g; w += g; } gl_FragColor = vec4(s / w, 1); }",lp=`${nh} uniform mat4 uBack; uniform vec3 uKeep; float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
bool kept(vec2 u) { float d = lin(texture2D(uD, u).r); return d > uKeep.x && d < uKeep.y; }
void main() { vec4 c = texture2D(uC, vU); if (kept(vU)) { gl_FragColor = c; return; } float z = texture2D(uD, vU).r; vec4 q = uBack * vec4(vec3(vU, z) * 2. - 1., 1.); vec2 v = (q.xy / q.w * .5 + .5 - vU) * uKeep.z; float l = length(v / uPx); if (l < .7) { gl_FragColor = c; return; } v *= min(1., 160. * uPx.y / length(v)); vec4 s = vec4(0); float w = 0., j = hash(gl_FragCoord.xy); for (int i = 0; i < 14; i++) { vec2 u = vU + v * ((float(i) + j) / 14. - .5); if (kept(u)) continue; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); s += vec4(a, 1); } gl_FragColor = s.w > 0. ? vec4(s.rgb / s.w, 1) : c; }`,Oc=`${nh} uniform sampler2D uB, uG; uniform float uExp, uSeed;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
//GLASS//
vec3 agx(vec3 v) { v = mat3(.842479, .0423283, .0423756, .0784336, .878469, .0784336, .0792237, .0791661, .879142) * v; v = clamp((log2(max(v, 1e-9)) + 12.47393) / 16.5, 0., 1.); vec3 x = v * v, y = x * x; v = 15.5 * y * x - 40.14 * y * v + 31.96 * y - 6.868 * x * v + .4298 * x + .1191 * v - .00232;
  float l = dot(v, vec3(.2126, .7152, .0722)); v = pow(max(v, 0.), vec3(1.5)); l = dot(v, vec3(.2126, .7152, .0722)); v = l + (v - l) * 1.18; return mat3(1.19688, -.0528969, -.0529716, -.0980209, 1.1519, -.0980435, -.0990297, -.0989612, 1.15107) * v; }
void main() { vec4 a = texture2D(uC, vU), b = texture2D(uB, vU); vec3 c = mix(a.rgb, b.rgb, b.a); c += texture2D(uG, vU).rgb * .16;
#ifdef GLASS
c = sandOn(c);
#endif
#ifdef DIVE
c = dive(c);
#endif
c = agx(c * uExp * vec3(1.035, 1., .955)); float g = hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.xy + 77. + uSeed) - 1.; c += g * .010; gl_FragColor = vec4(c, 1); }`;var Bi={sh:[[.30973,.29901,.28582],[-.16937,-.0888,.00779],[-.05955,-.05777,-.05851],[-.04199,-.04627,-.05113],[-.00647,-.01391,-.02443],[.02167,.00684,-.01249],[.00252,.00662,.01188],[.02503,.0344,.04157],[.01971,.02432,.02846]],exp:2.6,tile:10.6,sun:[-.69529,.54464,-.46898],sunC:[5.6,4.9559999999999995,4.06],log:6.022367813028454,step:.06784264656514177};var Ce=(i,e,t)=>i+(e-i)*t,Ze=(i,e,t)=>Math.min(t,Math.max(e,i)),we=(i,e,t)=>(t=Ze((t-i)/(e-i),0,1),t*t*(3-2*t)),ye=(i,e,t)=>new le(i,e,t),vn=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Bc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ut=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s*=s*(3-2*s),r*=r*(3-2*r),Ce(Ce(Bc(t,n),Bc(t+1,n),s),Ce(Bc(t,n+1),Bc(t+1,n+1),s),r)};var bs=13.5,qn=.05,sh=22,Cy=30;async function up({U:i,LIGHT:e,LEVELS:t,L:n,opt:s,maps:r,models:a,hairB:c,mat:o,add:l}){let{sCol:u,sNrm:p,sLit:f,nCol:m,nNrm:x,meso:M}=r,{grains:v,nutG:g,life:y}=a,T=new ei,w=[],P=(q,ee,ne,re=!0)=>l(q,ee,ne,re,T,w),S,d=(q,ee)=>{let ne=Math.hypot(q,ee),re=ee*.95+q*.3+(Ut(q*.03+5,ee*.05)-.5)*11,ve=re*.72,Te=Math.atan2(ee,q),Ae=(Math.sin(ve)+.28*Math.sin(2*ve+.9))*.4*we(7,26,ne)*Ce(.45,1.1,Ut(q*.04,ee*.04));Ae+=(Ut(q*.42,ee*.42)-.5)*.34+(Ut(q*1.3+9,ee*1.3)-.5)*.13;let C=1+.16*Math.sin(Te*3+1)+.5*(Ut(Te*5+20,1)-.5);return Ae*we(170,60,ne)-4.6*we(48,185,ne)-.55*Math.exp(-((ne/4.1)**2))+.32*C*Math.exp(-(((ne-6.4*C)/1.6)**2))};{let ne=h=>h<96?.2*60**(h/95):h<216?12+(h-95)*.74:100.8*1.8849206349206349**((h-215)/34),re=new Float32Array(36e4),ve=new Float32Array(250*480*3),Te=new Uint32Array(249*480*6),Ae=0;for(let h=0;h<250;h++){let _=ne(h);for(let A=0;A<480;A++){let E=A/480*6.283185,F=Math.cos(E)*_,k=Math.sin(E)*_,B=.12,V=(h*480+A)*3,W=ye(d(F-B,k)-d(F+B,k),2*B,d(F,k-B)-d(F,k+B)).normalize();if(re.set([F,d(F,k)-.045,k],V),W.toArray(ve,V),h<249){let ie=h*480+(A+1)%480;Te.set([h*480+A,ie,h*480+A+480,ie,ie+480,h*480+A+480],Ae),Ae+=6}}}let C=new St;C.setAttribute("position",new gt(re,3)),C.setAttribute("normal",new gt(ve,3)),C.setIndex(new gt(Te,1)),S=P(C,o(Qu,Jd,{uCol:{value:u},uNrm:{value:p},uLit:{value:f},uTile:{value:e.tile},uFade:{value:new le(62,140,1)},...M&&{uMesoN:{value:M[0]},uMesoC:{value:M[1]},uMeso:{value:.8}}},{side:xt,blending:ps},M?{MESO:1}:{}),Qu,!1),S.renderOrder=-1}let b=vn(8),N=()=>Math.sqrt(-2*Math.log(b()+1e-9))*Math.cos(6.283185*b()),I=Array.from({length:12},()=>({p:[],q:[],c:[],v:[]})),O=[];{let q=[[.8,.71,.57,.9],[.74,.56,.35,.62],[.9,.86,.78,.12],[.085,.072,.062,.05],[.47,.25,.11,.15],[.82,.57,.46,.1],[.5,.46,.4,.25]],ee=[.44,.66,.79,.845,.9,.94,1],ne=[.14,.28,.42,.55,.67,.77,.86,.94,.955,.97,.996,1],re=(_,A)=>_.findIndex(E=>A<E),ve=[],Te=.158;for(let _=-29;_<29;_+=Te)for(let A=-29;A<29;A+=Te){let[E,F]=[_*Math.cos(qn)-A*Math.sin(qn),A*Math.cos(qn)+_*Math.sin(qn)],k=we(1,.74,Math.hypot((E+1)/28,(F-4)/18));b()<k*.92&&ve.push([_+(b()-.5)*Te*1.5,A+(b()-.5)*Te*1.5])}for(let _=ve.length-1;_>0;_--){let A=b()*(_+1)|0;[ve[_],ve[A]]=[ve[A],ve[_]]}ve.length=Math.min(ve.length,t[2].n);{let _=new Map(ve.map(A=>[A,b()*(Math.abs(A[0]*Math.cos(qn)-A[1]*Math.sin(qn))<11?.5:1)]));ve.sort((A,E)=>_.get(A)-_.get(E))}for(let _=0;_<620;_++){let A=b()*6.283,E=1.5+b()*9,F=Math.sin(A)*E,k=Math.cos(A)*E;ve.unshift([k,F,.1+2.2*b()**2.2*we(12,4,E)])}let Ae=new vt,C=new kt;for(let[_,[A,E,F=0]]of ve.entries()){if(_>=t[2].n)break;let k=!F&&_%260===7,B=Math.hypot(A,E),V=F?.026+b()*.05:k?.16+b()*.15:Ze(.08*Math.exp(N()*.3),.03,.17),W=k?8+(b()*3|0):re(ne,b()),ie=F||V<.082&&B>1.2&&B<8.6&&b()<.55*we(8.6,4,B),D=F?[1,.93,.82,.06]:q[k?[2,5,2,6][b()*4|0]:re(ee,b())],J=Math.exp(N()*.13),z=W>7&&W<10?.55:1,X=I[W],ae=ie?we(8.6,2,B)*(.35+b()):0;X.p.push(A,d(A,E)+F+V*(ie?.5:-.25+b()*.85)*z,E,V),C.set(N()*.9*z,b()*6.283,N()*.9*z),Ae.setFromEuler(C),X.q.push(Ae.x,Ae.y,Ae.z,Ae.w),X.c.push(...[0,1,2].map(me=>Math.sqrt(Ze(D[me]*J*Math.exp(N()*.035),0,1))*255),D[3]*255),X.v.push(A/(B||1)*ae*2.3,ae*(.1+b()*b()*1.5),E/(B||1)*ae*2.3)}let h=o(eh,Zd);Object.keys(v).sort().forEach((_,A)=>{let E=I[A],F=new Mn;F.index=v[_].index,F.setAttribute("position",v[_].attributes.position),F.setAttribute("normal",v[_].attributes.normal);let k=(V,W,ie,D=Float32Array,J=!1)=>F.setAttribute(V,new Gt(new D(W),ie,J));k("iPos",E.p,4),k("iQ",E.q,4),k("iCol",E.c,4,Uint8Array,!0),k("iVel",E.v,3),F.userData.n=E.p.length/4;let B=P(F,h,eh);O.push(B)})}let U=()=>O.forEach(q=>{q.geometry.instanceCount=Math.ceil(q.geometry.userData.n*n().n/t[2].n)}),L=new Map,G=(q,ee,ne,re)=>{let ve=Math.cos(re),Te=Math.sin(re);L.set(q,I.map(Ae=>{let C=new Float32Array(Ae.p.length);for(let h=0;h<C.length;h+=4){let _=Ae.p[h],A=Ae.p[h+2],E=Ae.p[h+1]-d(_,A),F=ee+_*ve+A*Te,k=ne+A*ve-_*Te;C.set([F,d(F,k)+E,k,E>.3?0:Ae.p[h+3]],h)}return new Gt(C,4)}))},K=q=>{let ee=L.get(q);O.forEach((ne,re)=>{let ve=ee?ee[re]:Y[re];ne.geometry.attributes.iPos!==ve&&ne.geometry.setAttribute("iPos",ve)})},Y=O.map(q=>q.geometry.attributes.iPos),j=new We().makeRotationX(-Math.PI/2),se=new We,Q=P(g.nut,o(th,$d,{uCol:{value:m},uNrm:{value:x}}),th);Q.matrixAutoUpdate=!1;let ue={l:ye(),r:.52},pe={uPts:{value:null},modelMatrix_:{value:se}};{let q=new DataView(c),ee=q.getUint32(0,!0),ne=12,re=ee+ne+1,ve=1152,Te=Math.ceil(re*9/ve),Ae=new Float32Array(ve*Te*4),C=new Float32Array(re*2),h=new Uint8Array(re*3),_=4;for(let B=0;B<ee;B++){let V=[0,1,2].map(W=>q.getInt16(_+W*2,!0)/32767);_+=6;for(let W=0;W<9;W++){if(W)for(let ie=0;ie<3;ie++)V[ie]+=q.getInt8(_++)/127*e.step;Ae.set(V,(B*9+W)*4)}C[B*2]=q.getUint8(_++)/255*.004*bs,C[B*2+1]=1;for(let W=0;W<3;W++)h[B*3+W]=q.getUint8(_++)}ue.fill=(B,V)=>{for(let W=0;W<=ne;W++){let ie=vn(W*91+5),D=W===ne,J=ie()*6.283,z=D?0:1.6+ie()*3.4,X=D?null:ye(Math.cos(J)*(1+ie()*5),9.5+ie()*7,Math.sin(J)*(1+ie()*4.5)),ae=ye(ie()-.5,.9,ie()-.5).normalize(),me=ye(ie()-.5,ie()-.5,ie()-.5).multiplyScalar(1.6);for(let _e=0;_e<9;_e++){let he=_e/8,Fe=D?V(he):X.clone().addScaledVector(ae,z*he).addScaledVector(me,Math.sin(he*3.1+W)*.8);Fe.applyMatrix4(B),Ae.set(Fe.toArray(),((ee+W)*9+_e)*4)}C[(ee+W)*2]=D?.02:.012+ie()*.012,C[(ee+W)*2+1]=0,h.set(D?[150,112,74]:[[150,110,72],[112,78,46],[182,142,98]][W%3],(ee+W)*3)}pe.uPts.value.needsUpdate=!0,E.attributes.iWC.needsUpdate=E.attributes.iC.needsUpdate=!0};let A=(B,V)=>{for(let W=0;W<36;W++)[Ae[B*36+W],Ae[V*36+W]]=[Ae[V*36+W],Ae[B*36+W]]};pe.uPts.value=new ti(Ae,ve,Te,mn,Kt),pe.uPts.value.needsUpdate=!0;let E=new Mn,F=[],k=[];for(let B=0;B<17;B++)F.push(-1,B,0,1,B,0),B<16&&k.push(B*2,B*2+1,B*2+2,B*2+1,B*2+3,B*2+2);E.setAttribute("position",new Mt(F,3)),E.setIndex(k),E.setAttribute("iWC",new Gt(C,2)),E.setAttribute("iC",new Gt(h,3,!0)),E.instanceCount=re,ue.hair=P(E,o(dr,Uc,pe,{transparent:!0,side:xt}),dr),ue.hair.renderOrder=5}let xe={};for(let[q,ee]of[["shell",[4.2,.8,.38,.55]],["crab",[9,1.1,.36,.5]],["cockle",[11,.35,.5,.35]],["cockle2",[11,.35,.5,.35]],["cerith",[8,.5,.45,.5]],["coral",[9,1.6,.7,.5]]]){let ne=P(y[q],o(Oi,pr,{uMat:{value:new Be(...ee)}},{side:xt}),Oi);ne.matrixAutoUpdate=!1,xe[q]=ne}let Ee=(q,ee)=>[q*Math.cos(qn)+ee*Math.sin(qn),ee*Math.cos(qn)-q*Math.sin(qn)],ce=(q,ee,ne,re,ve=1,Te=0,Ae=0,C=0)=>{[ee,ne]=Ee(ee,ne),re+=qn,xe[q].matrix.compose(ye(ee,d(ee,ne)+C,ne),new vt().setFromEuler(new kt(Te,re,Ae,"YXZ")),ye(ve,ve,ve)).multiply(j),xe[q].matrixWorldNeedsUpdate=!0},be=new Lt(g.drop,o(Qd,ep,{uDrop:{value:new Be},uDropA:{value:0}}));be.frustumCulled=!1,be.matrixAutoUpdate=!1,T.add(be);let Re=[],Pe=new Lt(new St,o(ip,sp,{uIP:{value:new We},uIV:{value:new it},uAlpha:{value:1}},{depthTest:!1,depthWrite:!1,blending:ps}));Pe.geometry.setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3)),Pe.frustumCulled=!1,Pe.renderOrder=-9,T.add(Pe);let Me=new kt(.62,.25,.52),Ie=new vt,Xe=new vt,Ge=ye(),He=0,Ye=0,ze="",lt=(q,ee)=>{Q.position.copy(q),Q.quaternion.copy(ee),se.makeRotationFromQuaternion(ee).multiply(j).scale(ye(bs,bs,bs)).setPosition(q),Q.matrix.copy(se),Q.matrixWorldNeedsUpdate=!0,i.uNut.value.set(q.x,q.y,q.z,6.35)},st=q=>{let ee=q>20&&q<86.5;[S,...O,...Object.values(xe)].forEach(ne=>{ne.visible=ee}),be.visible=q<30.1},ut={},ct=(q,ee)=>{for(let ne in ut){let[re,ve,Te]=ut[ne],Ae=Math.hypot(ve,Te),C=Math.max(0,q-.02-Ae/210),h=74-Ae*2.4,_=h/490,A=C<_?C:_,E=Ze(C-_,0,_*.35),F=h*A-490*A*A+(h*.35*E-490*E*E),k=A/_*.55*(Ae%1>.5?1:-1),B=xe[ne];B.matrix.copy(re),B.matrix.elements[13]=0,B.matrix.elements[12]=B.matrix.elements[14]=0,B.matrix.premultiply(new We().makeRotationAxis(ye(Te/Ae,0,-ve/Ae),k*(1-.6*A/_))),B.matrix.setPosition(ve*(1+.06*A/_),re.elements[13]+ee(ve,Te)+F,Te*(1+.06*A/_)),B.matrixWorldNeedsUpdate=!0}},rt=()=>{for(let q in xe){let ee=xe[q].matrix.clone();ut[q]=[ee,ee.elements[12],ee.elements[14]]}},pt=(q,ee)=>{let ne=(q-sh)/(Cy-sh);Ie.setFromEuler(Me).premultiply(Xe.setFromAxisAngle(ye(0,1,0),qn+.22)),Xe.setFromAxisAngle(ye(.35,.9,.25).normalize(),-.1+ne*.2+ee*.0016),Ie.premultiply(Xe),se.makeRotationFromQuaternion(Ie).multiply(j).scale(ye(bs,bs,bs));let re=g.nut.attributes.position;He=1e3;for(let Te=0;Te<re.count;Te+=3)He=Math.min(He,Ge.fromBufferAttribute(re,Te).applyMatrix4(se).y);let ve=3-.35*ne-.25*(1-Math.exp(-ee/60));i.uGap.value=ve,lt(ye(0,ve-He,0),Ie),i.uPush.value=.25+ne*.5+.25*(1-Math.exp(-ee/25))},oe=q=>{if(ze===q)return;ze=q;let ee=q==="ph",ne=ee?[-2.9,11,-.2,.95]:[-10.4,6.2,-.1,1.12];for(let E of["shell","crab"])ce(E,ne[0],ne[1],ne[2],ne[3],0,0,.06);{let[E,F]=Ee(ne[0]-.55*ne[3],ne[1]);i.uOcc.value[0].set(E,d(E,F)+1.1*ne[3],F,1*ne[3])}ce("cockle",ee?5.4:8.8,ee?10.6:8.6,.7,1.25,.28,.1,-.1),ce("cockle2",ee?1.4:-4.6,ee?14.2:11.4,2.4,1,-.3,.2,-.05),ce("cerith",ee?6.6:11.6,ee?3.8:3.2,1,1.15,Math.PI/2-.12,0,.2),ce("coral",ee?-2.2:2.6,ee?15.4:12.6,.5,1,0,.15,.06),pt(sh,0);let re=se.clone().invert(),ve=i.uNut.value,Te=(E,F,k)=>([E,k]=Ee(E,k),ye(E,F,k)),Ae=ee?Te(-5.7,-3,2.6):Te(-6.6,-2.2,2.2),C=ye(ve.x,ve.y,ve.z),h=C.clone().add(Te(-5.5,1.1,1.6)),_=ue.r*1.3,A=C.clone().add(Ae);ue.fill(re,E=>h.clone().lerp(A.clone().setY(A.y+_),E).add(ye(-Math.sin(E*3.14)*.75,Math.sin(E*3.14)*.5,.2*Math.sin(E*6)))),ue.l.copy(A).applyMatrix4(re);{let[E,F,k]=ee?Oe.ph:Oe.pc;i.uLeafO.value.set(E,F,Math.cos(k),Math.sin(k))}rt()},Oe={pc:s.leaf||[46,-10,1.2],ph:s.leaf||[34,-10,.7]},Ke=null;return{scene:T,casters:w,frame:(q,ee)=>{Q.visible=ue.hair.visible=!q.bare,q.bare?(Ke??=i.uOcc.value[0].clone(),Object.values(xe).forEach(ve=>{ve.visible=!1}),i.uNut.value.set(0,-99,0,.1),i.uOcc.value[0].set(0,-99,0,.1)):Ke&&(i.uOcc.value[0].copy(Ke),Ke=null),Pe.visible=q.pano>0,Pe.material.uniforms.uAlpha.value=q.pano,S.material.uniforms.uFade.value.z=q.pano,Pe.material.uniforms.uIP.value.copy(ee.projectionMatrixInverse),Pe.material.uniforms.uIV.value.setFromMatrix4(ee.matrixWorld);let ne=ye().copy(ue.l).applyMatrix4(se);be.matrix.makeScale(ue.r,ue.r,ue.r).setPosition(ne),be.matrix.multiply(j),be.matrixWorldNeedsUpdate=!0,be.material.uniforms.uDrop.value.set(ne.x,ne.y,ne.z,ue.r);let re=ye().subVectors(ne,ee.position);be.material.uniforms.uDropA.value=(Math.atan2(re.x,-re.z)+1.66)/6.283185},H:d,nut:Q,nutM:se,drop:ue,dropM:be,skyO:Pe,land:S,things:xe,setNut:lt,look:st,jump:ct,spread:G,settle:K,turn:Ee,uNutS:i.uNutS.value,pose:pt,layout:oe,amount:U,get low(){return He}}}var Fn=`
uniform sampler2D uSky, uHgt, uWav, uSandN, uSandC, uRip, uDirt; uniform vec4 uReg; uniform vec4 uGust; uniform float uSea; uniform vec4 uHole;
#define PALE vec3(.60, .475, .315)
vec2 suv(vec3 d) { return vec2(.5 + atan(d.x, -d.z) / (2. * PI), sqrt(max(0., asin(clamp(d.y, -1., 1.))) / (.5 * PI))); }
vec3 clear(vec3 d, float l) { return mood(dec(textureLod(uSky, suv(d), l).rgb), d); }
vec4 land(vec2 q) { vec4 h = texture(uHgt, (q - uReg.xy) / uReg.z); if (uReg.w > 0.) { vec2 u = (q - uReg.xy) / uReg.z; h = mix(vec4(uSea - 2600., 1., 0., 0.), h, smoothstep(0., .05, min(min(u.x, u.y), min(1. - u.x, 1. - u.y)))); } return h; }
float swash(vec2 q) { return uSea + 3.2 * sin(uTime * .55 + vn(q * .0016) * 9.) + 1.4 * sin(uTime * .9 + vn(q * .004 + 7.) * 7.); }
vec3 haze(vec3 c, vec3 p, vec3 v) { float d = length(cameraPosition - p); vec3 h = clear(normalize(vec3(-v.x, .035, -v.z)), 3.); return mix(h * .92, c, exp(-d / 210000.)); }
float gust(vec2 q, float t) { float x = dot(q, vec2(.83, -.55)) * .0011 - t * .33; return uGust.x + uGust.y * smoothstep(.35, .8, vn(vec2(x, 3.))); }
float tex(vec2 q, float s) { return vn(q * s) * .6 + vn(q * s * 2.7 + 5.) * .4; }
/* \u0441\u0443\u0445\u043E\u0439 \u0438 \u043C\u043E\u043A\u0440\u044B\u0439 \u043F\u0435\u0441\u043E\u043A */
#ifdef FRAG
vec3 sandAlb(vec2 q, float l, float lod) { vec3 a = texture(uSandC, q / 37.5, l).rgb * 2., b = texture(uSandC, q.yx / 141. + .3, l).rgb * 2.; float m = vn(q * .011); vec3 c = PALE * mix(a * a, b * b, .35 + .3 * lod); return c * mix(vec3(.90, .885, .86), vec3(1.10, 1.09, 1.07), vn(q * .0031) * .55 + m * .45); }
vec3 sandNrm(vec2 q, float l, float rp) { vec2 n = (texture(uSandN, q / 200. + .31, l).xy * 2. - 1.) * .9 + (texture(uSandN, q.yx / 67., l).xy * 2. - 1.) * .55 + (texture(uSandN, q / 710., l).xy * 2. - 1.) * .55; vec2 r = (texture(uRip, vec2(q.x * .72 + q.y * .22, q.y) / 190. + (vn(q * .006) - .5) * .5, l).xy * 2. - 1.) * rp; return vec3(n.x + r.x, 0, -n.y + r.y); }
#endif
`,zc="uniform mat4 uVP; varying vec3 vP, vN;",kc=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,rh=`${Fn}${zc} uniform float uSink; void place(out vec3 p, out vec3 n) { p = vec3(position.x + uCam.x, 0, position.z + uCam.z); p.y = land(p.xz).r - uSink * smoothstep(190., 90., length(p.xz)); n = vec3(0, 1, 0); } void more() {} ${kc}`,hp=`${Fn}
varying vec3 vP, vN;
void main() {
  vec2 q = vP.xz; vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), e = 45.; vec4 h = land(q); float rise = h.r - swash(q);
  vec3 N = normalize(vec3(land(q - vec2(e, 0)).r - land(q + vec2(e, 0)).r, 2. * e, land(q - vec2(0, e)).r - land(q + vec2(0, e)).r));
  float wet = smoothstep(17., 5., h.r - uSea - 5. + 9. * (vn(q * .012) - .5)), film = smoothstep(4.2, .3, rise), dry = 1. - wet;
  vec3 d = sandNrm(q, 0., .75 * dry); vec3 n = normalize(N + d * mix(.62, .10, wet));
  vec3 col = sandAlb(q, 0., smoothstep(200., 3000., dist)); float gr = hash(floor(q * 9.)); col *= mix(1., .72 + .56 * gr, smoothstep(420., 40., dist) * .8 * dry);
  float veg = smoothstep(26., 62., h.r + 26. * (tex(q, .0052) - .5) + 9. * (vn(q * .05) - .5)); vec3 lit = mix(vec3(.17, .115, .062), vec3(.075, .088, .026), smoothstep(.42, .62, tex(q + 90., .009))) * (.55 + .9 * vn(q * .16)); col = mix(col, lit, veg * .93); n = normalize(n + veg * .6 * (vec3(vn(q * .09), 0, vn(q * .09 + 9.)) - .5) * vec3(1, 0, 1));
  float wrack = smoothstep(.0, 1.5, 3. - abs(h.r - uSea - 19. - 5. * vn(q * .009))) * smoothstep(.60, .74, vn(q * .055) * .7 + vn(q * .21) * .3); col = mix(col, vec3(.085, .055, .03), wrack * .75);
  col *= mix(vec3(1), vec3(.40, .37, .345), wet); float hl = length((q - uHole.xy) * vec2(1., 1.15)) / uHole.z; col *= mix(1., mix(.03, 1., smoothstep(.55, 1.05, hl)), uHole.w); n = normalize(n + uHole.w * vec3(q.x - uHole.x, 0, q.y - uHole.y) / uHole.z * (smoothstep(.9, 1.25, hl) * smoothstep(2.6, 1.4, hl) * .5 - smoothstep(1.1, .7, hl) * .8));
  float sh = shadow(vP, N, SHR), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .55, veg) + uSunC * .035 * PALE + fire(vP, n));
  float f = fres(dot(normalize(N + d * .04), v)); vec3 R = reflect(-v, normalize(N + d * mix(.10, .015, film))); R.y = abs(R.y); c = mix(c, clear(R, mix(3.5, 1., film)), f * wet * mix(.55, 1., film)); c += uSunC * ggx(normalize(N + d * .16), v, uSun, mix(.42, .16, film)) * sh * wet * .6;
  float spark = step(.9965, hash(floor(q * 3.1) + floor(dot(v, vec3(37., 11., 23.)) * 4.))) * smoothstep(900., 200., dist) * dry * (1. - veg); c += uSunC * spark * sh * .55;
  float lace = texture(uDirt, q / 105. + vec2(uTime * .002, 0)).r, edge = smoothstep(7.5, .5, rise) * smoothstep(-1., .4, rise); c = mix(c, vec3(.86, .90, .92) * (uSunC / PI * .8 * sh + sky(vec3(0, 1, 0)) * .9), smoothstep(.50, .72, lace + edge * .55 - .22) * edge * .85); if (uMood.y > 0.) c += vec3(.03, .46, .60) * uMood.y * edge * (.10 + 1.3 * smoothstep(.40, .75, lace + edge * .5 - .15));
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,fp=`precision highp float; varying vec2 vU; uniform float uT; uniform vec4 uW[NW];
void main() { vec3 s = vec3(0); float foam = 0.; for (int i = 0; i < NW; i++) { vec4 w = uW[i]; float k = length(w.xy) * 6.2831853, a = 6.2831853 * dot(w.xy, vU) - uT * w.z + float(i) * 1.7, c = cos(a), q = sin(a); s += vec3(-w.xy / length(w.xy) * k * w.w * q, w.w * c); foam += k * k * w.w * c; } gl_FragColor = vec4(s, foam); }`,ah=`${Fn} uniform vec4 uTl; varying vec3 vP; varying float vE; void main() { vec3 p = vec3(position.x + uCam.x, 0, position.z + uCam.z); float r = length(position.xz); vec4 l = land(p.xz); vE = l.g; vec4 a = textureLod(uWav, p.xz / uTl.x, clamp(log2(r / 700.), 0., 8.)); p.y = mix(swash(p.xz), uSea, smoothstep(0., 60., uSea - l.r)) + a.z * uTl.x * vE; p.xz -= a.xy * uTl.x * .011 * vE; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }`,dp=`${Fn}
uniform vec4 uTl; varying vec3 vP; varying float vE;
float caus(vec2 p, float t) { p = mod(p * .021, 6.2831853) - 250.; vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float s = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + s) / .005), p.y / (cos(i.y + s) / .005))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }
void main() {
  vec2 q = vP.xz; vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP); vec4 l = land(q); float E = mix(.22, 1., l.g);
  vec2 s = texture(uWav, q / uTl.x).xy * vE + texture(uWav, mat2(.8, .6, -.6, .8) * q / uTl.y + uTime * .004).xy * .62 * E + texture(uWav, mat2(.6, -.8, .8, .6) * q / uTl.z - uTime * .011).xy * .40 * mix(.5, 1., E);
  vec3 n = normalize(vec3(-s.x, 1, -s.y)); float far = smoothstep(1500., 60000., dist); n = normalize(mix(n, vec3(0, 1, 0), far * .55)); if (dot(n, v) < .02) n = normalize(n + v * (.03 - dot(n, v)));
  vec3 t = refract(-v, n, .75); float lev = mix(swash(q), uSea, smoothstep(0., 60., uSea - l.r)), D = max(0., lev - l.r); vec2 b = q; for (int i = 0; i < 3; i++) { b = q + t.xz / -t.y * D; D = max(0., lev - land(b).r); D = min(D, 2600.); }
  vec4 lb = land(b); float path = D / -t.y / 100., dn = D / uSun.y / 100. * .8, sh = shadow(vec3(vP.x, lev, vP.z), vec3(0, 1, 0), SHR);
  vec3 alb = sandAlb(b, 0., 1.) * 1.05; float dm = D / 100., cor = smoothstep(.50, .66, tex(b, .0026) * .62 + tex(b + 77., .012) * .38 + lb.b * .32) * smoothstep(.35, 1.1, dm) * (.35 + .65 * lb.b); alb = mix(alb, mix(vec3(.115, .10, .052), vec3(.20, .13, .085), vn(b * .06)) * (.5 + vn(b * .11)), cor * .92);
  vec3 bn = normalize(vec3(0, 1, 0) + sandNrm(b, 0., .8) * .55 * (1. - cor)); float ca = mix(1., caus(b + n.xz * 14., uTime * .75) * 1.55 + .42, smoothstep(.06, .6, dm) * exp(-dm * .24) * smoothstep(9000., 1500., dist));
  vec3 A = vec3(.40, .058, .032), sc = vec3(.010, .105, .145); vec3 bot = alb * (uSunC / PI * uSun.y * ca * (.45 + .55 * sat(dot(bn, uSun) / uSun.y)) * .92 * sh * exp(-A * dn) + sky(vec3(0, 1, 0)) * .8 * exp(-A * dm)); vec3 tr = exp(-(A + vec3(.030, .040, .034)) * path); vec3 inw = sc * (uSunC / PI * uSun.y * mix(.4, 1., sh) + sky(vec3(0, 1, 0)) * .6) * (1. - exp(-path * vec3(.55, .42, .40))); vec3 w = bot * tr + inw * exp(-A * min(path, 7.) * .30);
  float F = .02 + .98 * pow(1. - sat(dot(n, v)), 5.); F = mix(F, F * .72, far); vec3 R = reflect(-v, n); R.y = abs(R.y) + .012; vec3 c = mix(w, clear(normalize(R), 1.2 + 2. * far), F);
  float rg = mix(.075, .22, smoothstep(300., 20000., dist)); c += uSunC * min(ggx(n, v, uSun, rg), 26.) * sh * .9;
  float lace = texture(uDirt, b / 118. + s * .1).r * .6 + texture(uDirt, q.yx / 263. + s * .05).r * .5, fo = smoothstep(8., 0., lev - l.r + 2.) * .75;
  float br = l.a, ph = fract(uTime * .11 + vn(q * .0012) * 1.6 + l.r * .006), roll = smoothstep(0., .12, ph) * exp(-ph * 3.2); fo = max(fo, br * (.38 + 1.1 * roll)); fo = max(fo, smoothstep(.55, 1.2, texture(uWav, q / uTl.x).a * uTl.x * .0021 * vE) * .5 * smoothstep(12000., 2000., dist) * smoothstep(.3, .9, l.g));
  float fm = smoothstep(.72 - fo * .72, 1.02 - fo * .55, lace + fo * .12); fm *= smoothstep(0., .06, fo); c = mix(c, vec3(.88, .92, .94) * (uSunC / PI * (.55 + .45 * sat(dot(n, uSun))) * sh + sky(n) * .95), fm * .93); if (uMood.y > 0.) { float up = smoothstep(26., 2., lev - l.r); c += vec3(.03, .46, .60) * uMood.y * (up * (.16 + .9 * lace * lace) + fm * .55 + br * .35 * roll * lace + smoothstep(3000., 20000., dist) * smoothstep(44., 4., lev - l.r) * 1.1); vec3 fd = uFire.xyz - vP; float fl = length(fd); c += vec3(1., .40, .10) * uFire.w * pow(sat(dot(reflect(-v, normalize(n * vec3(.6, 1., .6))), fd / fl)), 90.) * .9 * smoothstep(3000., 300., fl); }
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,pp=`precision highp float; varying vec2 vU; vec2 h2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float wo(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + h2(mod(i + g, n)) - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
float vs(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h2(mod(i, n)).x, h2(mod(i + vec2(1, 0), n)).x, f.x), mix(h2(mod(i + vec2(0, 1), n)).x, h2(mod(i + 1., n)).x, f.x), f.y); }
void main() { vec2 w = vU + (vec2(vs(vU, 7.), vs(vU + .5, 7.)) - .5) * .10; float l = 1. - smoothstep(0., .20, wo(w, 6.)), m = 1. - smoothstep(0., .26, wo(w + .2, 14.)), k = 1. - smoothstep(0., .35, wo(vU, 31.)); gl_FragColor = vec4(clamp((l * .75 + m * .45) * (.55 + .5 * k) * (.55 + .8 * vs(vU + .3, 5.)), 0., 1.), 0, 0, 1); }`,mp=`precision highp float; varying vec2 vU; float h(vec2 p) { p = mod(p, 8.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vs(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float H(vec2 u) { float a = u.y * 17. + 1.9 * vs(u * 8.) + .55 * vs(u * 8. * 2. + 3.), f = fract(a); return (f < .68 ? f / .68 : (1. - f) / .32) * (.55 + .6 * vs(u * 8. + 5.)); }
void main() { float e = 1. / 512.; vec2 u = vU; gl_FragColor = vec4(vec2(H(u - vec2(e, 0)) - H(u + vec2(e, 0)), H(u - vec2(0, e)) - H(u + vec2(0, e))) * 1.35 + .5, 0, 1); }`,oh=`
vec3 sway(vec3 b, float h, float t) { float g = gust(b.xz, t), k = h * h * .0000145; return vec3(.83, 0, -.55) * k * (g * 2.4 + sin(t * .9 + b.x * .01) * .6 * (.3 + g) + sin(t * 2.1 + b.z * .02) * .15); }`,ch=`${Fn}${zc}${oh} attribute vec4 iA, iB; attribute vec3 iC; attribute vec4 color; varying vec4 vC; varying vec3 vW;
void place(out vec3 p, out vec3 n) { float a = iB.x, tl = iB.y, c = cos(a), s = sin(a), r = length(position), g = gust(iC.xz, uTime), ph = iB.z * 6.283;
  vec3 q = position, m = normal; float ct = cos(tl), st = sin(tl); q = vec3(q.x * ct - q.y * st, q.x * st + q.y * ct, q.z); m = vec3(m.x * ct - m.y * st, m.x * st + m.y * ct, m.z);
  float al = uv.y, fl = color.a * 6.283, big = r * r * .000036; q.y += big * (sin(uTime * 1.35 + ph) * (4. + 13. * g) - g * 11.); q.z += big * (sin(uTime * 1.05 + ph * 1.7) * (3. + 9. * g) + g * 7. * sin(a));
  q += normal * al * al * (sin(uTime * (4.2 + 2.2 * color.a) + fl + r * .02) * (.5 + 2.6 * g)) + vec3(0, 1, 0) * al * al * sin(uTime * 2.7 + fl * 2.) * (.4 + 1.6 * g);
  p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) * iA.w + iA.xyz + sway(iC, iA.y - iC.y, uTime); n = vec3(m.x * c + m.z * s, m.y, m.z * c - m.x * s); }
void more() { vC = color; vC.rgb = color.rgb * color.rgb * vec3(.60, .70, .66) * (.80 + .40 * iB.w); vW = vec3(uv, length(position)); } ${kc}`,gp=`${Fn}
varying vec3 vP, vN, vW; varying vec4 vC;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 col = vC.rgb, tv = vec3(1); float x = vW.x;
  #ifdef VEIN
  float w = fwidth(x) + 1e-4, k = step(.001, vW.y), mr = smoothstep(.055 + w, .02, abs(x - .5)) * k, fr = x * 15., lw = fwidth(fr), ln = (1. - smoothstep(.10, .24 + lw, abs(fract(fr) - .5))) * smoothstep(1.1, .3, lw) * k; float cr = smoothstep(.55, .75, vn(vec2(x * 40., vW.y * 46.))) * smoothstep(.8, .1, lw) * k; col *= 1. - .16 * ln + .25 * mr; tv = vec3(1. - .42 * ln - .5 * mr - .14 * cr); N = normalize(N + (x - .5) * .5 * dFdx(vP) * 0. + vec3(ln, 0, ln) * .06); col *= .86 + .28 * vn(vec2(x * 8., vW.y * 24.) + vC.a * 50.); col = mix(col, vec3(.20, .115, .045), smoothstep(.80, .90, vn(vec2(x * 4., vW.y * 13.) + vC.a * 90.)) * .55 * k * step(.55, fract(vC.a * 7.3)));
  #endif
  float sh = shadow(vP, N, SHR * 1.2), nl = dot(N, uSun), ao = mix(.34, 1., smoothstep(20., 230., vW.z)); vec3 up = mix(N, vec3(0, 1, 0), .35);
  float dry = smoothstep(.0, .06, col.r - col.g); vec3 T = col * mix(vec3(2.9, 3.0, .60), vec3(1.5, 1.2, .8), dry) * tv; vec3 c = col * (uSunC / PI * max(0., nl) * sh + sky(normalize(up)) * ao) + T * (uSunC / PI * max(0., -nl) * sh * .85 + sky(-N) * ao * .30) + col * fire(vP, N) * 1.4;
  float f = fres(dot(N, v)); c += clear(normalize(reflect(-v, N) * vec3(1, .9, 1) + vec3(0, .12, 0)), 4.) * f * ao * .32 * (1. - dry) + uSunC * ggx(N, v, uSun, .34) * sh * .5;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,lh=`${Fn}${zc}${oh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x); vec3 q = position * iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; p += sway(iA.xyz, q.y, uTime); n = vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s); } void more() { vC = color; vO = position; vU = uv; } ${kc}`,vp=`${Fn}
varying vec3 vP, vN, vO; varying vec4 vC; varying vec2 vU;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), a = vU.x * 6.283; vec2 cs = vec2(cos(a), sin(a)); float r = vU.y + .10 * (vn3(vec3(cs * 1.6, vU.y * .4)) - .5), f = fract(r), id = floor(r);
  float st = vn3(vec3(cs * 17., vO.y * .05)) * .6 + vn3(vec3(cs * 46., vO.y * .12)) * .4, lum = vn3(vec3(cs * 3., vO.y * .035 + id * 3.)); float scar = smoothstep(.16, .02, f) + smoothstep(.93, 1., f) * .8, crack = smoothstep(.66, .78, st) * smoothstep(.12, .3, f);
  vec3 col = mix(vec3(.205, .172, .138), vec3(.315, .275, .225), lum) * (.62 + .62 * st) * (.75 + .5 * vC.r); col *= 1. - .50 * scar; col *= 1. - .45 * crack; col = mix(col, vec3(.34, .35, .27), smoothstep(.62, .74, vn3(vO * .06 + 4.)) * .35); float br = vC.a; col *= mix(1., .7, br);
  vec3 g = vec3(0, 1, 0) * (smoothstep(.22, 0., f) - smoothstep(.86, 1., f)) * .55 + normalize(cross(vec3(0, 1, 0), N)) * (vn3(vec3(cs * 17. + .25 * vec2(-cs.y, cs.x), vO.y * .05)) - vn3(vec3(cs * 17. - .25 * vec2(-cs.y, cs.x), vO.y * .05))) * 1.1; vec3 n = normalize(N + g * smoothstep(3500., 400., dist));
  float sh = shadow(vP, N, SHR * 1.2), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .72, scar) + fire(vP, n) + uSunC * .10 * PALE * sat(.6 - n.y) * exp(-max(0., vP.y) / 260.)); c += uSunC * ggx(n, v, uSun, .62) * sh * .4;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,mr=`${Fn}${zc}${oh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO;
#ifdef BIRD
attribute vec4 iD;
#endif
void place(out vec3 p, out vec3 n) { vec3 q = position, m = normal; float ys = iB.z;
  #ifdef CROWN
  ys = 1.;
  #endif
  #ifdef CRAB
  float id = uv.x * 16., t = uv.y; if (id > .5 && id < 8.5) { float ph = uCrab.x * 1.7 + mod(id, 2.) * 3.14 + id * .4; q.y += max(0., sin(ph)) * 1.0 * t * uCrab.y; q.z += cos(ph) * .9 * t * uCrab.y; }
  #endif
  #ifdef BIRD
  float w = uv.x * uv.y, an = iD.x * w + iD.y * w * w; float sx = sign(q.x); if (uv.y > .5) { float r = abs(q.x) - 3.; q = vec3(sx * (3. + r * cos(an)), q.y + r * sin(an), q.z); m = vec3(m.x * cos(an) - sx * m.y * sin(an), m.y * cos(an) + sx * m.x * sin(an), m.z); } { float cr = cos(iD.z), sr = sin(iD.z), cq = cos(iD.w), sq = sin(iD.w); q = vec3(q.x * cr - q.y * sr, q.x * sr + q.y * cr, q.z); q = vec3(q.x, q.y * cq - q.z * sq, q.y * sq + q.z * cq); m = vec3(m.x * cr - m.y * sr, m.x * sr + m.y * cr, m.z); m = vec3(m.x, m.y * cq - m.z * sq, m.y * sq + m.z * cq); }
  #endif
  float c = cos(iB.x), s = sin(iB.x); q *= iA.w; p = vec3(q.x * c + q.z * s, q.y * ys, q.z * c - q.x * s) + iA.xyz; n = normalize(vec3(m.x * c + m.z * s, m.y / ys, m.z * c - m.x * s));
  #ifdef CROWN
  p += sway(iB.yzw, p.y - iB.z, uTime);
  #endif
  #ifdef BUSH
  float g = gust(p.xz, uTime); p.xz += vec2(.83, -.55) * q.y * .035 * (g * 1.4 + sin(uTime * 3. + color.a * 9. + p.x * .03) * (.2 + g)); 
  #endif
}
void more() { vC = color; vC.rgb *= color.rgb; vO = position; } ${kc}`.replace("void place","uniform vec2 uCrab; void place"),Gc=`${Fn}
varying vec3 vP, vN, vO; varying vec4 vC; uniform vec4 uMat;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP), col = vC.rgb; if (dot(N, v) < 0. && uMat.w < .5) N = -N; vec3 q = vO * uMat.x; float e = .35, h = vn3(q) * .6 + vn3(q * 2.9) * .4, hx = vn3(q + vec3(e, 0, 0)) * .6 + vn3((q + vec3(e, 0, 0)) * 2.9) * .4, hy = vn3(q + vec3(0, e, 0)) * .6 + vn3((q + vec3(0, e, 0)) * 2.9) * .4, hz = vn3(q + vec3(0, 0, e)) * .6 + vn3((q + vec3(0, 0, e)) * 2.9) * .4;
  vec3 n = normalize(N - (vec3(hx, hy, hz) - h) * uMat.y); col *= 1. + (h - .5) * uMat.y * .9; float eye = step(max(col.r, col.g), .02) * step(.9, vC.a);
  #ifdef CROWN
  float fb = smoothstep(.85, .95, vC.a); col *= mix(1., .62 + .7 * h, fb);
  #endif
  float sh = shadow(vP, N, SHR * 1.2), nl = dot(n, uSun); vec3 c = col * (uSunC / PI * max(0., nl) * sh + sky(n) * .92 + fire(vP, n) + uSunC * .10 * PALE * sat(.4 - n.y) * exp(-max(0., vP.y) / 300.));
  #ifdef BUSH
  c += col * vec3(2., 2.3, .6) * uSunC / PI * max(0., -nl * .8 + .15) * sh * .4;
  #endif
  c += clear(normalize(reflect(-v, n) * vec3(1, .9, 1) + vec3(0, .15, 0)), 3.) * min(fres(dot(n, v)), mix(.09, 1., eye)) * mix(mix(.35, .10, uMat.w), 1., eye) + uSunC * ggx(n, v, uSun, mix(uMat.z, .08, eye)) * sh * mix(.6, .12, uMat.w * (1. - eye));
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,xp=`${Fn}
varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = clear(normalize(vec3(d.x, max(d.y, .0015), d.z)), 0.); float s = dot(d, uSun); c += uSunC * (smoothstep(.99990, .99996, s) * 160. + pow(sat(s), 1600.) * 2.0 + pow(sat(s), 130.) * .13) * (1. - uMood.y); if (uMood.y > 0.) { vec3 st = vec3(0); for (int k = 0; k < 2; k++) { vec3 q = d * (k == 0 ? 150. : 320.), i = floor(q), f = fract(q) - .5; float h = hash(i.xy + i.z * 31.7 + float(k)); if (h > .978) { float b = fract(h * 7919.); st += mix(vec3(1., .82, .62), vec3(.72, .85, 1.), fract(h * 331.)) * smoothstep(k == 0 ? .19 : .28, .02, length(f)) * (b * b * b * 1.5 + .06) * (.8 + .2 * sin(uTime * 2. + h * 900.)); } } float mw = exp(-pow(dot(d, normalize(vec3(.62, .30, -.72))) * 3.4, 2.)); c += st * smoothstep(.0, .25, d.y) * uMood.y * (1. + mw) + vec3(.0035, .0048, .0085) * mw * (.4 + vn3(d * 7.)) * smoothstep(0., .4, d.y) * uMood.y; c += vec3(.75, .85, 1.) * smoothstep(.99985, .99991, s) * 2.6 * uMood.y; } gl_FragColor = vec4(c, 1); }`,Vc=`precision highp float; varying vec2 vU; uniform vec4 uReg; uniform float uSea; uniform vec4 uRing; uniform vec3 uPass;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float fb(vec2 p) { return (vn(p) * .5 + vn(p * 2.03 + 7.) * .25 + vn(p * 4.1 + 3.) * .125 + vn(p * 8.3 + 9.) * .0625) / .9375; }
void main() {
  vec2 q = (uReg.xy + vU * uReg.z) / 100.; float r0 = length(q), k0 = smoothstep(16., 70., r0); vec2 w = q + (vec2(fb(q * .022), fb(q * .022 + 31.)) - .5) * 26. * k0; vec2 c = w - uRing.xy; float s = length(vec2(max(abs(c.x) - uRing.z, 0.), c.y)) - uRing.w;
  float an = atan(c.y, c.x), wd = 12.5 + k0 * (9. * (vn(vec2(an * 2.2 + 4., 2.)) - .52) + 3. * (vn(vec2(an * 9., 5.)) - .5)), di = s + wd, dO = wd - s, pz = q.y - uPass.y - 3. * sin(q.x * .05), gp = q.x > uPass.x ? abs(pz) - 16. : 99.; float d = min(min(di, dO), gp);
  float cut = 99.; for (int i = 0; i < 3; i++) { vec2 g = vec2(i == 0 ? -38. : i == 1 ? 14. : -118., -1.); if (c.y < 0.) cut = min(cut, abs(c.x - g.x - 5. * sin(q.y * .1)) - 5. - 3. * float(i)); } d = min(d, mix(99., cut, step(cut, 40.)));
  float up = d < 9. ? .055 * d : .495 + .62 * (1. - exp(-(d - 9.) * .16)); up += k0 * (fb(q * .11) - .5) * .35 * smoothstep(2., 9., d);
  float lag = -max(.075 * -d, 0.); { float e = max(-d, 0.); lag = -(3.4 * (1. - exp(-e * .045 / 1.7)) + .55 * (1. - exp(-e * .10))); }
  float pr = smoothstep(.60, .74, fb(q * .055 + 3.)) * smoothstep(9., 20., -d); lag += pr * min(2.2, -lag * .72);
  float e = max(s - wd, 0.) , oc = -.55 * (1. - exp(-e * .16)) + .22 * smoothstep(18., 28., e) - .42 * max(0., e - 31. - 5. * (fb(q * .06) - .5)); oc = max(oc, -30.) + (fb(q * .16) - .5) * .35 * smoothstep(3., 12., e);
  float out_ = smoothstep(-2., 3., s), sea = mix(lag, oc, out_); float h = d > 0. ? up : mix(sea, max(sea, .055 * d), smoothstep(-7., 0., d));
  float pm = q.x > uPass.x ? smoothstep(17., 7., abs(pz)) : 0.; h = mix(h, min(h, -5.2 + 1.2 * fb(q * .1)), pm);
  vec2 iq = q - uRing.xy - vec2(-uRing.z + 4., 0.); float il = 8.5 - length(iq * vec2(.9, 1.05)) + 2.5 * (fb(q * .16) - .5); h = max(h, il > 0. ? .055 * il + .10 * smoothstep(0., 6., il) : il * .11);
  float flat_ = smoothstep(2., 10., e) * smoothstep(36., 30., e) * out_, cor = max(max(flat_ * smoothstep(.38, .62, fb(q * .09 + 11.)), pr), q.x > uPass.x - 8. ? smoothstep(24., 17., abs(pz)) * smoothstep(10., 15., abs(pz)) * .9 : 0.); cor = max(cor, smoothstep(26., 31., e) * out_ * smoothstep(60., 34., e));
  float br = smoothstep(22., 30., e) * smoothstep(42., 33., e) * out_ * (1. - smoothstep(26., 12., abs(pz)) * step(uPass.x, q.x)) * smoothstep(.25, .6, vn(q * .035 + 2.) + .25);
  float ex = mix(.10, mix(.22, 1., smoothstep(24., 60., e)), out_); ex = max(ex, pm * .42);
  gl_FragColor = vec4(h * 100. + uSea, ex, cor, br);
}`;var Hc=-50,Wn=[-24500,-15500,48e3],qc=[-50,-66.5,90,70],Py=[60,-60],yp=[4200,900,230],Iy=2.39996,Ly=64,gr={at:[305,0,-275],top:[-262.2,835,243.4]},Dy=[[197.1,925,-14],[240.6,715,-14.1],[142.8,1075,5.8],[330.9,605,11.1]];async function _p({gl:i,U:e,L:t,add:n,mat:s,veg:r,blitTo:a,maps:c}){let o=vn(5),l=new ei,u=[],p=ye(),f=new Vt,m={uSky:{value:c.sky},uHgt:{value:null},uWav:{value:null},uSandN:{value:c.sandN},uSandC:{value:c.sandC},uRip:{value:null},uDirt:{value:null},uReg:{value:new Be(...Wn,0)},uGust:{value:new Be(.12,.45,0,0)},uSea:{value:Hc},uHole:{value:new Be(0,0,3,0)},uTl:{value:new Be(...yp,0)},uSink:{value:0},uCrab:{value:new tt}},x=(h,_,A={},E={},F={})=>s(h,_,{...m,...A},E,{FAR:1,...F}),M=(h,_,A,E={},F=!0)=>n(h,_,A,F,l,u,E),v=(h,_={})=>new Xt(h,h,{type:$t,depthBuffer:!1,wrapS:Tn,wrapT:Tn,minFilter:sn,generateMipmaps:!0,..._}),g=v(1024,{wrapS:rn,wrapT:rn,minFilter:Ct,generateMipmaps:!1}),y={uReg:m.uReg,uSea:m.uSea,uRing:{value:new Be(...qc)},uPass:{value:ye(...Py,0)}};a(Vc,y,g),m.uHgt.value=g.texture;let T=[-45e3,-46650,8e4],w=null,P=h=>{h&&!w&&(w=v(t.far?2048:1024,{wrapS:rn,wrapT:rn,minFilter:Ct,generateMipmaps:!1}),m.uReg.value.set(...T,0),a(Vc,y,w)),m.uHgt.value=(h?w:g).texture,m.uReg.value.set(...h?T:Wn,h?1:0)},S=new Xt(512,512,{type:Kt,depthBuffer:!1});a(Vc,y,S);let d=new Float32Array(512*512*4);i.readRenderTargetPixels(S,0,0,512,512,d),S.dispose();let b=(h,_)=>{let A=Ze((h-Wn[0])/Wn[2]*512-.5,0,510.9),E=Ze((_-Wn[1])/Wn[2]*512-.5,0,510.9),F=A|0,k=E|0,B=A-F,V=E-k,W=(ie,D)=>d[(D*512+ie)*4];return Ce(Ce(W(F,k),W(F+1,k),B),Ce(W(F,k+1),W(F+1,k+1),B),V)},N=v(1024,{type:cn,anisotropy:4});a(pp,{},N),m.uDirt.value=N.texture;let I=v(512,{type:cn,anisotropy:4});a(mp,{},I),m.uRip.value=I.texture;let O=36,U=[];for(let h=0;h<O;h++){let _=1.2*1.105**h*(.9+o()*.2),A=2.86+(o()+o()-1)*Ce(.5,1.5,h/O),E=Math.round(_*Math.cos(A))||1,F=Math.round(_*Math.sin(A)),k=Math.hypot(E,F)*6.2832;U.push(new Be(E,F,Math.sqrt(981*k/yp[0])*.8,(h<5?.034:.03)*(.7+o()*.6)/k))}let L={uT:{value:0},uW:{value:U}},G=v(t.wave||512,{anisotropy:4});m.uWav.value=G.texture;let K=h=>{L.uT.value=h,a(fp,L,G,{NW:O})},Y=(h,_,A,E,F=1)=>{let k=new Float32Array((A*E+1)*3),B=new Uint32Array((A-1)*E*6+E*3),V=0;for(let ie=0;ie<A;ie++){let D=h*(_/h)**(ie/(A-1))**F;for(let J=0;J<E;J++){let z=(J+(ie&1)*.5)/E*6.283185;if(k.set([Math.cos(z)*D,0,Math.sin(z)*D],(ie*E+J+1)*3),ie<A-1){let X=(J+1)%E,ae=ie*E+1,me=ae+E;B.set(ie&1?[ae+J,ae+X,me+X,ae+J,me+X,me+J]:[ae+J,ae+X,me+J,ae+X,me+X,me+J],V),V+=6}}}for(let ie=0;ie<E;ie++)B.set([0,1+(ie+1)%E,1+ie],V),V+=3;let W=new St;return W.setAttribute("position",new gt(k,3)),W.setIndex(new gt(B,1)),W},j=M(Y(20,42e3,t.far?230:170,t.far?384:256),x(rh,hp,{},{side:xt}),rh,{},!1),se=M(Y(30,3e6,t.far?280:190,t.far?448:288),x(ah,dp,{},{side:xt}),ah,{},!1);se.renderOrder=2,j.renderOrder=1;let Q=M(new St().setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3)),x("varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",xp,{uIP:{value:new We},uIV:{value:new it}},{depthWrite:!1,depthFunc:oi}),"",{},!1);Q.renderOrder=9;let ue=[{hero:1,x:gr.at[0],z:gr.at[2],y:0,s:1,yaw:0,top:gr.top,k:-1,tint:.5}],pe=(h,_,A)=>ue.every(E=>Math.hypot(E.x-h,E.z-_)>A),xe=(h,_)=>Math.atan2(b(h,_+500)-b(h,_-500),b(h+500,_)-b(h-500,_)),Ee=(h,_,A,E=1,F)=>{let k=b(h,_);if(k<Hc+32)return;let B=F??Math.PI+xe(h,_)+(o()-.5)*1.7;ue.push({x:h,z:_,y:k-6,k:A,s:E,yaw:-B,top:Dy[A],tint:o()})};Ee(-760,130,3,1,2.6);for(let[h,_,A]of[[14,6,0],[17,2,1],[15,-4,2],[-3,-9,1],[-9,-10,0],[4,-10,2],[10,-8,0],[-15,-8,2],[21,5,3],[-16,4,0],[-23,1,1],[25,-2,0],[30,5,1]])Ee(h*100,-_*100,A,.9+o()*.25);for(let h=0;h<9e3&&ue.length<(t.far?210:150);h++){let _=Wn[0]+o()*Wn[2],A=Wn[1]+o()*36e3;b(_,A)>Hc+46+o()*40&&Math.hypot(_,A)>1200&&pe(_,A,250+o()*330)&&Ee(_,A,o()*4|0,.75+o()*.42)}{let h=[(qc[0]-qc[2]+4)*100,qc[1]*100];Ee(h[0]+120,h[1]-90,1,1,.6),Ee(h[0]-210,h[1]+160,0,.86,2.4)}let ce=ue.map(h=>{let _=h.hero?28:21+(o()*6|0),A=Math.cos(h.yaw),E=Math.sin(h.yaw),F=h.x+(h.top[0]*A+h.top[2]*E)*h.s,k=h.z+(h.top[2]*A-h.top[0]*E)*h.s,B=h.y+h.top[1]*h.s;return h.cx=F,h.cy=B,h.cz=k,Array.from({length:_},(V,W)=>{let ie=W/(_-1),D=Ze(Math.round(ie*7.6-.3+(o()-.5)*.7),0,7),J=h.s*(.9+o()*.16);return{t:D,d:[F,B+6-ie*34*h.s,k,J,W*Iy+h.tint*9+(o()-.5)*.35,(o()-.5)*.22,o(),o(),h.x,h.y,h.z]}})});ce[0]=ce[0].filter(h=>{let _=h.d[4],A=Math.cos(_)*-.45-Math.sin(_)*.89;return h.t<2||A<(h.t<4?.9:.3)});let be=Array(8).fill(0);ce.flat().forEach(h=>be[h.t]++);let Re=(h,_,A)=>{let E=new Mn;E.index=h.index;for(let F in h.attributes)E.setAttribute(F,h.attributes[F]);for(let[F,k]of _)E.setAttribute(F,new Gt(new Float32Array(A*k),k).setUsage(iu));return E.instanceCount=0,E},Pe=["a","b","c"],Me=Pe.map(h=>x(ch,gp,{},{side:xt},h==="a"?{VEIN:1}:{})),Ie=Pe.map((h,_)=>Array.from({length:8},(A,E)=>M(Re(r[`l${E}${h}`],[["iA",4],["iB",4],["iC",3]],_?be[E]:Math.min(be[E],Ly)),Me[_],ch))),Xe=x(lh,vp,{},{side:xt}),Ge=[-1,0,1,2,3].map(h=>{let _=ue.filter(F=>F.k===h),A=M(Re(r[h<0?"trunk":`t${h}`],[["iA",4],["iB",4]],_.length),Xe,lh),E=A.geometry.attributes;return _.forEach((F,k)=>{E.iA.setXYZW(k,F.x,F.y,F.z,F.s),E.iB.setXYZW(k,F.yaw,0,0,F.tint)}),A.geometry.instanceCount=_.length,A}),He="",Ye=(h,_)=>{let A=[],E=new hi;_||E.setFromProjectionMatrix(new We().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let F=ue.map(V=>{if(_)return 1;let W=Math.hypot(V.cx-h.position.x,V.cz-h.position.z,(V.cy-h.position.y)*.5)+Math.max(0,h.position.y-4e3);return W<1500||E.intersectsSphere(new pn(ye(V.cx,V.cy,V.cz),620))?W<t.lodA?0:W<t.lodB?1:2:-1});A.push(...F);let k=A.join();if(k===He)return;He=k;let B=Ie.map(()=>Array(8).fill(0));ue.forEach((V,W)=>{if(!(F[W]<0))for(let ie of ce[W]){let D=F[W];!D&&B[0][ie.t]>=Ie[0][ie.t].geometry.attributes.iA.count&&(D=1);let J=Ie[D][ie.t].geometry.attributes,z=B[D][ie.t]++,X=ie.d;J.iA.setXYZW(z,X[0],X[1],X[2],X[3]),J.iB.setXYZW(z,X[4],X[5],X[6],X[7]),J.iC.setXYZ(z,X[8],X[9],X[10])}}),Ie.forEach((V,W)=>V.forEach((ie,D)=>{let J=ie.geometry;J.instanceCount=B[W][D],ie.visible=B[W][D]>0,ie.userData.on=ie.visible;for(let z of["iA","iB","iC"])J.attributes[z].needsUpdate=!0}))},ze=(h,_,A,E,F=!0)=>{let k=M(Re(r[h],E.BIRD?[["iA",4],["iB",4],["iD",4]]:[["iA",4],["iB",4]],_.length),x(mr,Gc,{uMat:{value:new Be(...A)}},{side:xt},E),mr,E,F),B=k.geometry.attributes;return _.forEach((V,W)=>{B.iA.setXYZW(W,...V[0]),B.iB.setXYZW(W,...V[1])}),k.geometry.instanceCount=_.length,k},lt=ze("crown",[[[...gr.at,1],[0,...gr.at]]],[.55,.9,.6,0],{CROWN:1}),st=[[],[],[]],ut=[];for(let h=0;h<14e3&&st[0].length+st[1].length+ut.length<(t.far?420:260);h++){let _=h<700,A=_?(o()-.5)*7e3:Wn[0]+o()*Wn[2],E=_?(o()-.1)*1800:Wn[1]+o()*36e3,F=b(A,E);if(F<Hc+62+o()*30||Math.hypot(A,E)<1050||A>0&&A<900&&E<200)continue;let k=.7+o()*1.25,B=[[A,F-8,E,k*(_?1:1.35)],[o()*6.28,0,.62+o()*.4,0]];_?st[o()*2|0].push(B):ut.push(B)}let ct=[.05,.25,.5,1];ze("bush0",st[0],ct,{BUSH:1}),ze("bush1",st[1],ct,{BUSH:1}),ze("bushc",ut,ct,{BUSH:1});let rt=(h,_,A,E=1,F=0)=>[[h,b(h,_)+F,_,A],[o()*6.28,0,E,0]],pt=[.09,.9,.6,0];ze("rock0",[rt(1480,-330,.9),rt(2650,420,1.1),rt(-1750,-260,.8)],pt,{}),ze("rock1",[rt(1560,-250,1),rt(1390,-385,.7),rt(-1660,-190,1.1),rt(740,420,.7)],pt,{}),ze("rock2",[rt(1610,-390,.6),rt(3300,-350,1),rt(-2900,100,1)],pt,{}),ze("drift0",[rt(1050,-520,1,1,2),rt(-1200,-560,.8,1,2)],[.16,.8,.7,0],{}),ze("drift1",[rt(620,210,.8,1,2),rt(2100,-480,1,1,2)],[.16,.8,.7,0],{});let oe=ze("crabg",[rt(0,0,1)],[6,.5,.4,0],{CRAB:1}),Oe=ze("bird",Array.from({length:18},()=>[[0,0,0,1],[0,0,1,0]]),[.3,.05,.5,0],{BIRD:1}),Ke=Array.from({length:18},(h,_)=>{let A=1300+o()*1700,E=-770-o()*130+Math.max(0,A-2600)*.1,F=(3e3-A)/1700;return{x:A,z:E,h:b(A,E),yaw:o()*6.28,go:4.3+F*.55+o()*.35,a:2.5+(o()-.5)*.9,f:1+o()*.3,ph:o()*9,up:.8+o()*.5,i:_}}),H=[560,-318],q=(h,_,A)=>{let E=(_-h.go)/1.45,F=Oe.geometry.attributes,k=h.i;if(E<0){F.iA.setXYZW(k,h.x,h.h+4,h.z,1),F.iB.setXYZW(k,h.yaw,0,1,0),F.iD.setXYZW(k,1.15,-2.9,0,.25);return}let B=420*E+330*E*E,V=h.h+4+520*h.up*E+90*E*E,W=h.a+Math.sin(E*1.3+h.ph)*.35,ie=h.x+Math.cos(W)*B,D=h.z-Math.sin(W)*B*.8,J=Math.sin(A*21*h.f+h.ph);F.iA.setXYZW(k,ie,V,D,1),F.iB.setXYZW(k,W-Math.PI/2,0,1,0),F.iD.setXYZW(k,.15+J*.85,-.5*Math.cos(A*21*h.f+h.ph)-.2,Math.sin(E*2+h.ph)*.35,-.42*Math.exp(-E))},ee=(h,_)=>{Ke.forEach(W=>q(W,h,_));for(let W of["iA","iB","iD"])Oe.geometry.attributes[W].needsUpdate=!0;Oe.visible=h<8.5;let A=Ze((h-5.45)/.75,0,1),E=A*A*(3-2*A),F=H[0]+46*(1-E),k=H[1]+30*(1-E),B=oe.geometry.attributes,V=we(.86,1,A);B.iA.setXYZW(0,F,b(F,k)-V*9,k,1.25),B.iB.setXYZW(0,.55,0,1,0),B.iA.needsUpdate=B.iB.needsUpdate=!0,oe.visible=h<8.5&&V<.99,m.uCrab.value.set(A*26,A>0&&A<1?1:.12),m.uHole.value.set(...H,4.2,1)},ne=[[0,205,2.5,-49,100,3.2,-58],[1.2,166,1.8,-56,74,3.6,-52],[2.3,124,1.25,-59.6,42,3.4,-36],[3.4,84,1.05,-47,12,3.4,-11],[4.5,48,.95,-29.5,4.5,3.6,-4.4],[5.5,21,.75,-13.2,2.4,3.2,-2],[6.3,8.4,.75,-5.2,1.7,3.6,-1.4],[7.05,3.5,3,-1,.7,7.6,-.5],[8,1.35,7.35,1.05,.1,8.75,-.35]],re=(h,_)=>{let A=0;for(;A<ne.length-2&&h>ne[A+1][0];)A++;let E=ne[A],F=ne[A+1],k=F[0]-E[0],B=Ze((h-E[0])/k,0,1),V=(W,ie)=>W<=0?(ne[1][ie]-ne[0][ie])/(ne[1][0]-ne[0][0]):W>=ne.length-1?(ne[W][ie]-ne[W-1][ie])/(ne[W][0]-ne[W-1][0])*.35:(ne[W+1][ie]-ne[W-1][ie])/(ne[W+1][0]-ne[W-1][0]);return[0,1,2].map(W=>{let ie=_+W,D=B*B,J=D*B;return((2*J-3*D+1)*E[ie]+(J-2*D+B)*k*V(A,ie)+(3*D-2*J)*F[ie]+(J-D)*k*V(A+1,ie))*100})},ve=(h,_,A)=>{p.copy(A.position),K(_),ee(h,_),Ye(A),Q.material.uniforms.uIP.value.copy(A.projectionMatrixInverse),Q.material.uniforms.uIV.value.setFromMatrix4(A.matrixWorld)},Te=(h,_)=>{let A=[h,_,h].map(k=>(k*=.1031,k-Math.floor(k))),E=A[0]*(A[1]+33.33)+A[1]*(A[2]+33.33)+A[2]*(A[0]+33.33);A=A.map(k=>k+E);let F=(A[0]+A[1])*A[2];return F-Math.floor(F)},Ae=(h,_)=>{let A=Math.floor(h),E=Math.floor(_),F=(h-A)**2*(3-2*(h-A)),k=(_-E)**2*(3-2*(_-E));return Ce(Ce(Te(A,E),Te(A+1,E),F),Ce(Te(A,E+1),Te(A+1,E+1),F),k)};return{scene:l,casters:u,high:P,gustAt:(h,_,A)=>m.uGust.value.x+m.uGust.value.y*we(.35,.8,Ae((h*.83-_*.55)*.0011-A*.33,3)),birds:Oe,update:ve,spline:re,spread:Ye,H:b,I:m,HERO:gr,palms:ue,reset:()=>{He=""}}}var Ny='"Segoe UI Variable Text","Segoe UI",Inter,sans-serif',Fy={weather:'<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.6 1.4A3.4 3.4 0 0 1 17 18z"/><path d="M16 4.5v-1M20 8h1M19 5l.8-.8"/>',timer:'<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M10 3h4"/>',share:'<path d="M12 15V4M8 7.5L12 4l4 3.5M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',zip:'<path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11.5zM10 4v2M12 6v2M10 8v2M12 10v2"/><rect x="9.5" y="13" width="3" height="4" rx="1"/>',swap:'<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>',prev:'<path class="fill" d="M18 6v12l-8-6z"/><path d="M7 6v12"/>',next:'<path class="fill" d="M6 6v12l8-6z"/><path d="M17 6v12"/>',pause:'<path d="M9 6v12M15 6v12" stroke-width="3.6"/>',drop:'<path d="M12 3.5c3.4 4.3 5.6 7 5.6 10a5.6 5.6 0 0 1-11.2 0c0-3 2.200-5.700 5.600-10z"/>',wind:'<path d="M4 9h10a2.6 2.6 0 1 0-2.500-3.300M4 13h14a2.800 2.800 0 1 1-2.700 3.600M4 17h7"/>'},Wc=[{t:"\u041F\u0440\u0438\u0431\u043E\u0439",a:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",bg:"c1.webp",c:"#7fc4de",len:204},{t:"\u041E\u0433\u043D\u0438 \u0432 \u0437\u0430\u043B\u0438\u0432\u0435",a:"\u0422\u0438\u0445\u0438\u0439 \u044D\u0444\u0438\u0440",bg:"c2.webp",c:"#7fe0ee",len:178},{t:"\u041F\u0435\u0441\u043E\u043A",a:"\u0414\u043E\u043B\u0433\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430",bg:"c3.webp",c:"#ff9a5c",len:231}],Un={pill:[13.2,2.9],home:[17,8.2],tall:[12.4,14.8],music:[15,2.9],timer:[15,2.9],msg:[15,3.35],file:[15,5.9],rain:[15,5.9]};function Mp({touch:i,base:e=""}){let t=document.createElement("canvas"),n=i?72:104,s=17.4,r=15;t.width=Math.round(s*n),t.height=Math.round(r*n);let a=t.getContext("2d"),c={};for(let U of Wc){let L=new Image;L.src=e+U.bg,c[U.bg]=L}let o=600,l=116,u=(U,L,G,K,Y,j)=>{a.beginPath(),a.roundRect(U,L,G,K,Y),a.fillStyle=j,a.fill()},p=(U,L,G,K)=>{a.beginPath(),a.arc(U,L,G,0,7),a.fillStyle=K,a.fill()},f=(U,L,G,K,Y=600,j="#fff",se="left")=>{a.font=`${Y} ${K}px ${Ny}`,a.fillStyle=j,a.textAlign=se,a.textBaseline="middle",a.fillText(U,L,G)},m=(U,L,G,K,Y)=>{a.save(),a.beginPath(),a.roundRect(L,G,K,K,Y),a.clip(),c[U]?.complete&&a.drawImage(c[U],L,G,K,K),a.restore()},x={},M=U=>x[U]||=(()=>{let L=document.createElement("div");return L.innerHTML=`<svg viewBox="0 0 24 24">${Fy[U]}</svg>`,[...L.firstChild.children].map(G=>{let K=j=>+G.getAttribute(j)||0,Y=new Path2D(G.getAttribute("d")||void 0);return G.tagName==="circle"&&Y.arc(K("cx"),K("cy"),K("r"),0,7),G.tagName==="rect"&&Y.roundRect(K("x"),K("y"),K("width"),K("height"),K("rx")),[G.classList.contains("fill"),Y,K("stroke-width")]})})(),v=(U,L,G,K,Y="#fff",j=1.6)=>{a.save(),a.translate(L-K/2,G-K/2),a.scale(K/24,K/24),a.strokeStyle=a.fillStyle=Y,a.lineCap=a.lineJoin="round";for(let[se,Q,ue]of M(U))a.lineWidth=ue||j,se?a.fill(Q):a.stroke(Q);a.restore()},g=(U,L,G,K,Y,j)=>{for(let se=0;se<K;se++){let Q=G*Ze(.25+.75*Math.abs(Math.sin(j*(3.1+se*.37)+se*1.9)),.2,1);u(U+se*G*.24,L-Q/2,G*.13,Q,G*.065,Y)}},y=(U,L,G,K,Y,j)=>{a.lineWidth=K,a.lineCap="round",a.strokeStyle="rgba(255,255,255,.16)",a.beginPath(),a.arc(U,L,G,0,7),a.stroke(),a.strokeStyle=Y,a.beginPath(),a.arc(U,L,G,-1.571,-1.571+6.283*j),a.stroke()},T={},w=(U,L,G,K,Y="Idle")=>{let j=T[U]||=new Pets.Pet(U);j.Mood=Y,a.save(),a.translate(L,G),a.scale(K/30,K/30),j.draw(a),a.restore()},P=(U,L,G,K,Y)=>{let j=a.createLinearGradient(0,L,0,L+K);j.addColorStop(0,"#242424"),j.addColorStop(1,"#181818"),u(U,L,G,K,Y,j)},S=()=>new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"}),d=()=>new Date().toLocaleDateString("ru",{weekday:"long",day:"numeric",month:"long"}),b={pet:"fox",tr:2,left:1500,temp:29,msg:"\u0421\u043A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u0442 \u043E\u0441\u0442\u0440\u043E\u0432",who:"\u0410\u043D\u044F"},N=U=>`${U/60|0}:${String(U%60|0).padStart(2,"0")}`,I={pill(){w(b.pet,26,14,88),f(S(),o/2,l/2+2,42,600,"#fff","center"),v("weather",o-122,l/2,34),f(`${b.temp}\xB0`,o-32,l/2+2,30,600,"#fff","right")},home(U){let L=Wc[b.tr];if(o<600){P(14,14,206,206,46),w(b.pet,32,52,170),f(S(),240,66,78,650),f(d().split(", ")[0]+",",243,124,23,400,"#b0b0b0"),f(d().split(", ")[1]||"",243,154,23,400,"#b0b0b0"),P(14,234,o-28,118,46),v("weather",66,293,58),f(`${b.temp}\xB0`,116,294,52,600),f("\u041C\u0430\u043B\u0435",o-40,294,26,400,"#b0b0b0","right"),P(14,366,o-28,l-380,46),m(L.bg,32,384,104,26),f(L.t,156,416,32),f(L.a,156,454,24,400,"#a5a5a5"),g(o-96,434,50,5,L.c,U);let K=U%L.len/L.len;u(34,518,o-68,8,4,"#3a3a3a"),u(34,518,(o-68)*K,8,4,"#fff")}else{P(14,14,176,l-28,44),w(b.pet,30,92,146),f(S(),214,66,78,650),f(d(),217,122,21,400,"#b0b0b0"),P(o-194,14,180,134,44),v("weather",o-148,58,44),f(`${b.temp}\xB0`,o-34,58,46,600,"#fff","right"),f("\u041C\u0430\u043B\u0435",o-34,112,20,400,"#b0b0b0","right"),P(204,160,o-218,l-174,44),m(L.bg,222,178,82,20),f(L.t,322,203,27),f(L.a,322,236,20,400,"#a5a5a5"),g(o-90,218,48,5,L.c,U);let K=U%L.len/L.len;u(222,284,o-254,6,3,"#3a3a3a"),u(222,284,(o-254)*K,6,3,"#fff")}},music(U){let L=Wc[b.tr];w(b.pet,26,14,88,"Music"),m(L.bg,128,24,68,18),f(L.t,214,44,28),f(L.a,214,76,20,400,"#a5a5a5"),g(o-92,58,54,5,L.c,U)},timer(U){let L=b.left;y(62,l/2,27,6,"#ff9f0a",L/1500),f(N(L),o/2,l/2+2,46,600,"#ff9f0a","center"),w(b.pet,o-118,14,88,"Think")},msg(){p(72,l/2,42,"#2a9fd8"),f("\u0410",72,l/2+2,38,600,"#fff","center"),f(b.who,136,44,27),a.save(),a.beginPath(),a.rect(136,62,o-176,50),a.clip(),f(b.msg.slice(0,Math.round(b.msg.length*(b.type??1))),136,84,25,400,"#c4c4c4"),a.restore()},file(){[["share","\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F"],["zip","\u0421\u0436\u0430\u0442\u044C \u0432 ZIP"],["swap","\u0421\u0434\u0435\u043B\u0430\u0442\u044C PDF"]].forEach(([U,L],G)=>{let K=18+G*190;P(K,18,184,142,34),v(U,K+92,72,46,"#fff",1.4),f(L,K+92,128,20,500,"#fff","center")}),a.globalAlpha*=b.file??1,u(34,180,26,34,4,"#fff"),u(34,196,26,11,0,"#2f7ddb"),f("\u043E\u0442\u0447\u0451\u0442.docx",74,198,22,500),f("240 \u041A\u0411",o-34,198,19,400,"#a5a5a5","right")},rain(){f(`${b.temp}\xB0`,32,66,84,600),f("\u041B\u0438\u0432\u0435\u043D\u044C",36,130,26,500),f("\u041C\u0430\u043B\u0435",36,164,21,400,"#a5a5a5"),v("weather",226,62,62),[["drop","94%"],["wind","11 \u043C/\u0441"]].forEach(([U,L],G)=>{v(U,208,126+G*42,28,"#a5a5a5"),f(L,234,127+G*42,21,500,"#d8d8d8")});for(let U=0;U<8;U++){let L=352+U*29,G=[96,124,108,70,44,26,16,12][U];u(L,34,15,146,8,"#262626"),u(L,180-G,15,G,8,"#4aa3e8"),U%2===0&&f(String((new Date().getHours()+U)%24),L+8,204,17,400,"#a5a5a5","center")}}};return I.tall=I.home,{cv:t,draw:(U,L,G,K,Y,j,se)=>{for(let Q in T)T[Q].tick(Math.min(.05,se));a.setTransform(1,0,0,1,0,0),a.fillStyle="#000",a.fillRect(0,0,t.width,t.height);for(let[Q,ue]of[[G,1-Ze(Y*3.5,0,1)],[K,Ze((Y-.28)*2,0,1)]]){if(ue<=0||!Q)continue;let[pe,xe]=Un[Q],Ee=n/40;o=pe*40,l=xe*40,a.setTransform(Ee,0,0,Ee,t.width/2-o/2*Ee,t.height/2-l/2*Ee),a.globalAlpha=ue,a.save(),a.beginPath(),a.roundRect(0,0,o,l,Math.min(l/2,68)),a.clip(),I[Q](j),a.restore();let ce=a.createLinearGradient(0,0,o,0);ce.addColorStop(.06,"rgba(255,140,80,0)"),ce.addColorStop(.5,"rgba(255,140,80,.55)"),ce.addColorStop(.94,"rgba(255,140,80,0)"),a.globalAlpha=1}},S:b,CW:s,CH:r,TR:Wc,mix:Ce,pets:T}}var Ea=`
float caus(vec2 p, float t) { p = mod(p * .052, 6.2831853) - 250.; vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float s = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + s) / .005), p.y / (cos(i.y + s) / .005))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }
vec3 murk(vec3 c, vec3 P) { vec3 d = P - cameraPosition; float l = length(d); return c * exp(-l * vec3(.0031, .0017, .0015)) + deepC(d / l) * (1. - exp(-max(0., l - 60.) * vec3(.0030, .0025, .0024))); }
vec3 under(vec3 col, vec3 n, vec3 N, vec3 P, float ao, float thin) { vec2 s = P.xz - uSun.xz / uSun.y * P.y; float ca = .28 + 2.2 * caus(s, uTime * .55) + .35 * vn(s * .03 + uTime * .1), sh = shadow(P, N, SHR), nl = dot(n, uSun); vec3 key = uSunC * vec3(1.02, 1.02, .80); vec3 am = mix(vec3(.035, .075, .080), vec3(.20, .40, .40), n.y * .5 + .5); return col * (key / PI * (sat(nl) * ca + thin * sat(-nl * .7 + .3) * .5) * sh + am * ao); }`,uh="uniform mat4 uVP; varying vec3 vP, vN;",hh=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,fh=`${uh} void place(out vec3 p, out vec3 n) { p = position; n = normal; } void more() {} ${hh}`,Sp=`${Fn}${Ea} varying vec3 vP, vN;
void main() { vec2 q = vP.xz * 1.6; vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float l = length(cameraPosition - vP); vec3 g = sandNrm(q, 0., 1.5 * smoothstep(900., 200., l)); vec3 n = normalize(N + g * .85); vec3 col = sandAlb(q, 0., .3) * vec3(1.02, 1., .94); float gr = hash(floor(vP.xz * 7.)); col *= mix(1., .7 + .6 * gr, smoothstep(330., 120., l) * .7); float al = smoothstep(.56, .76, tex(q, .02) * .7 + tex(q + 40., .07) * .3); col = mix(col, vec3(.11, .115, .055), al * .45);
  vec3 c = under(col, n, N, vP, .85, 0.); c += uSunC * ggx(n, v, uSun, .5) * .05; gl_FragColor = vec4(murk(c, vP), 1); }`,dh=`${uh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO, vT; uniform float uSway;
void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x), h = position.y; vec3 q = position; q.x += uSway * h * h * .0016 * (sin(uTime * .9 + iA.x * .03) + .4 * sin(uTime * 2.1 + h * .1 + iA.z)); q.z += uSway * h * h * .0010 * sin(uTime * 1.2 + iA.z * .04); q *= iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; n = normalize(vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s)); }
void more() { vC = color; vO = position; vT = iB.yzw; } ${hh}`,wp=`${Ea} varying vec3 vP, vN, vO, vT; varying vec4 vC; uniform vec4 uMat;
void main() { vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 q = vO * uMat.x; float e = .08, h = vn3(q) + .5 * vn3(q * 2.6), l = length(cameraPosition - vP), f = smoothstep(420., 90., l); vec3 g = vec3(vn3(q + vec3(e, 0, 0)) + .5 * vn3((q + vec3(e, 0, 0)) * 2.6), vn3(q + vec3(0, e, 0)) + .5 * vn3((q + vec3(0, e, 0)) * 2.6), vn3(q + vec3(0, 0, e)) + .5 * vn3((q + vec3(0, 0, e)) * 2.6)) - h; vec3 n = normalize(N - g * uMat.y * 6. * f);
  vec3 col = vC.rgb * vC.rgb * vT; col *= mix(1., .45 + .75 * h, f * uMat.w); col = mix(col, vec3(.10, .11, .05), smoothstep(.62, .82, vn3(vO * .22 + vT * 9.)) * uMat.z); vec3 c = under(col, n, N, vP, sat(vC.a * 1.5), .5); c += col * pow(1. - sat(dot(n, v)), 3.) * vec3(.5, .75, .65) * vC.a; gl_FragColor = vec4(murk(c, vP), 1); }`,ph=`${uh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying float vS;
void place(out vec3 p, out vec3 n) { float a = iA.x + uTime * iB.x, w = uTime * (7. + 3. * iA.z) + iA.x * 40.; vec3 q = position; q.z += color.a * color.a * sin(w - q.x * .45) * 1.5 + sin(w - 1.2 - q.x * .3) * .12; q *= iB.y; vec2 R = vec2(215. + iA.y, 78. + iA.y * .45); vec3 b = vec3(cos(a) * R.x + 30., iB.z + sin(a * 2. + iA.z * 6.) * 9., sin(a) * R.y - 150. + iB.w); vec2 d = normalize(vec2(-sin(a) * R.x, cos(a) * R.y)) * sign(iB.x); p = b + vec3(q.x * d.x - q.z * d.y, q.y, q.x * d.y + q.z * d.x); n = vec3(normal.x * d.x - normal.z * d.y, normal.y, normal.x * d.y + normal.z * d.x); }
void more() { vC = color; vS = position.y; } ${hh}`,Tp=`${Ea} varying vec3 vP, vN; varying vec4 vC; varying float vS; void main() { vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 col = vC.rgb * vC.rgb; vec3 c = under(col, N, N, vP, 1., .2); c += (deepC(reflect(-v, N)) * .35 + uSunC * ggx(N, v, uSun, .25) * .5) * .6; gl_FragColor = vec4(murk(c, vP), 1); }`,Ap="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",Ep=`${Ea} varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = deepC(d); if (d.y > .01) { float l = (300. - cameraPosition.y) / d.y; vec2 q = cameraPosition.xz + d.xz * l; float w = vn(q * .02 + uTime * .25) + .5 * vn(q * .055 - uTime * .4), g = pow(sat(w / 1.5), 5.) * 3.2 + caus(q * .5, uTime * .5) * .5; c += vec3(.85, .80, .52) * g * exp(-l * .0024) * (.4 + 2.4 * pow(sat(dot(normalize(d + vec3(0, .35, 0)), uSun)), 3.)); } gl_FragColor = vec4(c, 1); }`,Rp="attribute vec4 iA; varying vec3 vQ; varying float vL; uniform vec3 uRight; void main() { vec3 b = vec3(iA.x, 300., iA.y) - uSun * position.y * 330.; b += uRight * position.x * iA.z * (.55 + .7 * position.y); vQ = vec3(position.xy, iA.w); vec4 e = viewMatrix * vec4(b, 1); vL = -e.z; gl_Position = projectionMatrix * e; }",Cp="varying vec3 vQ; varying float vL; void main() { float x = vQ.x, a = pow(1. - x * x, 2.) * smoothstep(1., .35, vQ.y); a *= .35 + .9 * vn(vec2(x * 2.4 + vQ.z * 30., uTime * .22 + vQ.z * 9.)) * vn(vec2(x * 7. + vQ.z * 13., uTime * .35)) * 1.6; a *= smoothstep(30., 160., vL) * exp(-vL * .0016); gl_FragColor = vec4(vec3(.95, .86, .55) * a * .16, 0.); }",Pp="attribute vec4 iP, iS; varying vec2 vQ; varying vec4 vS; varying vec3 vP; void main() { vec2 q = position.xy; float w = 1. + .035 * sin(uTime * 2.3 + iP.x) * (q.y * q.y - q.x * q.x); vec3 c = iP.xyz + vec3(sin(uTime * .37 + iP.y) * 1.8, sin(uTime * .8 + iP.x) * 1.6, 0.); vec4 e = viewMatrix * vec4(c, 1); e.xy += q * iP.w * iS.y * w; vP = c; vQ = q; vS = iS; gl_Position = projectionMatrix * e; }",Ip=`${Ea} varying vec2 vQ; varying vec4 vS; varying vec3 vP; uniform sampler2D uAtlas;
void main() { float r2 = dot(vQ, vQ); if (r2 > 1.) discard; float z = sqrt(1. - r2), aa = smoothstep(1., .965, r2); mat3 M = transpose(mat3(viewMatrix)); vec3 n = M * vec3(vQ, z), v = normalize(cameraPosition - vP); float F = pow(1. - z, 2.6); float a0 = sin(uTime * .5 + vS.z * 6.) * .10; vec2 p = mat2(cos(a0), sin(a0), -sin(a0), cos(a0)) * vQ * mix(1.36, 1.06, z); p = p / 1.62 + .5; vec4 t = vec4(0); if (p.x > 0. && p.y > 0. && p.x < 1. && p.y < 1.) { vec2 u = (vec2(mod(floor(vS.x + .5), 8.), floor((vS.x + .5) / 8.)) + vec2(p.x, 1. - p.y)) / vec2(8., 5.); t = texture(uAtlas, vec2(u.x, 1. - u.y)); } vec3 pt = t.rgb * t.rgb * 1.02;
  vec3 R = reflect(-v, n); vec3 c = pt * t.a; float a = t.a; vec3 ir = .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + F * 1.6 + vn(vQ * 2. + vS.z * 9. + uTime * .1))); vec3 rm = (deepC(R) * 1.5 + vec3(.10, .20, .18) + ir * .16) * F * 1.5; float up = smoothstep(.945, .985, dot(n, normalize(M * vec3(-.50, .62, .60)))) * .75 + smoothstep(.965, .995, dot(n, normalize(M * vec3(.46, -.60, .66)))) * .28; c = c * (1. - F * .6) + rm + vec3(1., .93, .78) * up * .95; a = max(a * (1. - F * .3), F * .62 + up * .7 + .05); float l = length(cameraPosition - vP); vec3 k = exp(-l * vec3(.0030, .0013, .0012)); c = c * k + deepC(-v) * (1. - k) * a * .9; gl_FragColor = vec4(c, a) * aa; }`,Lp="attribute vec4 aS; uniform float uPx; uniform vec4 uPop; varying float vA; void main() { vec3 p; float r; if (aS.w > .8) { float t = uPop.w; vec3 d = normalize(vec3(sin(aS.x * 91.), cos(aS.y * 77.) + .3, sin(aS.z * 57.))); p = uPop.xyz + d * 15. * (1. - exp(-t * 5.)) * (.5 + aS.y) + vec3(0., t * t * 30., 0.); r = .5 * (.4 + aS.x) * step(t, 1.6) * smoothstep(1.6, 1., t); } else { float c = floor(aS.x * 7.), h = fract(aS.y + uTime * (.045 + .05 * aS.z)); p = vec3(sin(c * 2.4) * 170. + 40., h * 300., -40. - 190. * fract(c * .37)) + vec3(sin(uTime * 1.7 + aS.y * 40.), 0., cos(uTime * 1.3 + aS.z * 40.)) * (1.5 + 9. * h * aS.z); r = .25 + .8 * aS.w * aS.w; } vec4 e = viewMatrix * vec4(p, 1); vA = min(1., r / (uPx * -e.z) * .8) * exp(e.z * .002); gl_Position = r > 0. ? projectionMatrix * e : vec4(2., 2., 2., 1.); gl_PointSize = clamp(2. * r / (uPx * -e.z), 1.5, 40.); }",Dp="varying float vA; void main() { vec2 c = gl_PointCoord * 2. - 1.; float r = dot(c, c); if (r > 1.) discard; float a = (.16 + pow(r, 3.) * .8 + smoothstep(.12, .0, length(c + vec2(.35, .38))) * .9) * vA; gl_FragColor = vec4(vec3(.62, .82, .72) * a, a * .5); }",Np=`uniform vec4 uDive; uniform vec3 uTone; uniform vec2 uCss;
float dn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 dive(vec3 c) { float t = uDive.w; vec2 q = vec2(vU.x * uCss.x / uCss.y, vU.y); float L = uDive.x + .040 * sin(q.x * 2.6 + t * 1.7) + .016 * sin(q.x * 7.4 + t * 2.9 + 1.) + .05 * (dn(vec2(q.x * 3.1 + t * .6, t * 1.3)) - .5) + .012 * (dn(vec2(q.x * 21., t * 3.)) - .5), d = L - vU.y; if (d > 0.) { vec2 rf = vec2(dn(q * 4. + t) - .5, dn(q * 4. + 9. - t) - .5) * .06 * uDive.y; vec3 b = texture2D(uC, clamp(vU + rf, .002, .998)).rgb; vec3 m = uTone * mix(.35, 1.25, vU.y) * (.75 + .5 * dn(q * 2.2 + vec2(0., -t * .7))); float w = 0., fo; for (int k = 0; k < 4; k++) { float s = 7. + 9. * float(k * k); vec2 g = q * s + vec2(sin(t * 1.4 + q.y * 5. + float(k)) * .35, -t * (1.6 + .9 * float(k)) * s * .11), i = floor(g), f = g - i - .5 - (vec2(hash(i), hash(i + 7.)) - .5) * .5; float R = .14 + .26 * hash(i + 3.), r = length(f) / R; if (hash(i + 11.) < .42 && r < 1.) w += (.10 + .75 * pow(r, 5.) + smoothstep(.30, .1, length(f / R + vec2(.34, -.36)))) * (1. - .16 * float(k)); }
  fo = dn(q * 5. + vec2(t * .4, -t * 1.5)) * .55 + dn(q * 13. + vec2(-t * .5, -t * 2.6)) * .30 + dn(q * 34. - vec2(0., t * 4.)) * .15; float fm = smoothstep(.62, .30, d + (1. - fo) * .34) * smoothstep(.30, .72, fo + .28 * smoothstep(.16, .0, d)); vec3 u = m + uTone * w * 1.1; u = mix(u, uTone * 2.6 + .12, fm * .85); c = mix(mix(b, m, .35 * uDive.y), u, uDive.y); }
  c *= 1. - .55 * smoothstep(.016, .004, abs(d + .004)) * step(uDive.x, 1.1); c += (uTone * 1.5 + .1) * smoothstep(.007, .001, abs(d - .006)) * step(uDive.x, 1.1); return c; }`,Uy="float fb(vec2 p) { return vn(p) * .55 + vn(p * 2.1 + 3.) * .28 + vn(p * 4.3 + 7.) * .17; }",Fp="uniform vec4 uAt; varying vec2 vQ; varying float vD; void main() { vQ = position.xy; vec4 b = viewMatrix * vec4(uAt.xyz, 1); vec3 up = normalize((viewMatrix * vec4(0, 1, 0, 0)).xyz); float top = abs(up.z); vec2 u = normalize(up.xy + vec2(0., 1e-3)); vec2 r = vec2(u.y, -u.x); b.xy += r * vQ.x * uAt.w * .62 + u * (vQ.y - .10) * uAt.w * mix(1.35, .5, top); vD = -b.z; gl_Position = projectionMatrix * b; }",Up=`${Uy} varying vec2 vQ; varying float vD; void main() { float t = uTime, y = vQ.y, f = 0.; for (int k = 0; k < 3; k++) { float K = float(k), ox = (K - 1.) * .24 + .06 * sin(t * 1.7 + K * 2.), hh = K == 1. ? 1. : .58 + .16 * sin(t * 2.3 + K * 3.), yy = y / hh; float w = (fb(vec2(vQ.x * 1.9 + K * 5., y * 1.7 - t * 2.1)) - .5) * .95 * smoothstep(.0, .8, y) + sin(t * 3.7 + y * 6. + K) * .05 * y; float x = vQ.x - ox * (1. - .6 * y) + w, r = .40 * pow(sat(yy * 2.6 + .25), .6) * pow(sat(1. - yy), .75) + .015; float n = fb(vec2(x * 3.4 + K * 9., y * 2.6 - t * 3.1)); f = max(f, smoothstep(1., .15, abs(x) / r) * smoothstep(1., .45, yy + (n - .4) * .7) * (.55 + .7 * n)); } f *= smoothstep(-.02, .10, y); vec3 c = mix(vec3(1., .13, .012), vec3(1., .40, .055), smoothstep(.10, .55, f)); c = mix(c, vec3(1., .74, .30), smoothstep(.60, 1.05, f)); gl_FragColor = vec4(c * f * 2.6, f * .7); }`,Op="uniform vec4 uAt; uniform float uMinR; varying vec2 vQ; void main() { vQ = position.xy * 2. - vec2(0., 1.); vec4 b = viewMatrix * vec4(uAt.xyz + vec3(0., 22., 0.), 1); float r = max(uAt.w * 1.5, uMinR * -b.z); b.xy += vQ * r; b.z += 40.; gl_Position = projectionMatrix * b; }",Bp="varying vec2 vQ; uniform float uCore; void main() { float r = length(vQ), a = pow(sat(1. - r), 2.6); gl_FragColor = vec4(vec3(1., .40, .10) * (a * .30 + uCore * smoothstep(.40, .16, r) * 2.4), 0.); }",zp="attribute vec4 aS; uniform vec4 uAt; uniform float uPx; varying float vA; void main() { float t = fract(aS.x + uTime * (.22 + .25 * aS.y)); vec3 p = uAt.xyz + vec3(sin(aS.z * 40.) * 9. + sin(uTime * 1.3 + aS.x * 30.) * 16. * t, 20. + t * (120. + 130. * aS.w), cos(aS.z * 40.) * 9. + cos(uTime * 1.1 + aS.y * 30.) * 16. * t); vec4 e = viewMatrix * vec4(p, 1); vA = (1. - t) * step(aS.w, .8) * smoothstep(6000., 2500., -e.z); gl_Position = projectionMatrix * e; gl_PointSize = vA > 0. ? clamp(1.8 / (uPx * -e.z), 1.5, 7.) : 0.; }",kp="varying float vA; void main() { float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vec3(1., .45, .10) * vA * smoothstep(1., .1, r) * 3.5, 0.); }",Gp="attribute vec4 iP, iS; varying vec2 vQ; varying vec4 vS; varying vec3 vP; void main() { vec2 q = position.xy; vec3 f = cameraPosition - iP.xyz; f.y = 0.; f = normalize(f); vec3 r = vec3(f.z, 0., -f.x); float br = 1. + .025 * sin(uTime * 1.9 + iP.x); vec3 p = iP.xyz + r * q.x * iP.w + vec3(0., (q.y * .5 + .5) * iP.w * 2. * .80 * br, 0.); vP = p; vQ = q; vS = iS; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }",Vp="varying vec2 vQ; varying vec4 vS; varying vec3 vP; uniform sampler2D uAtlas; void main() { vec2 p = vQ * .5 + .5; p.y = .10 + p.y * .80; vec2 u = (vec2(mod(floor(vS.x + .5), 8.), floor((vS.x + .5) / 8.)) + vec2(p.x, 1. - p.y)) / vec2(8., 5.); vec4 t = texture(uAtlas, vec2(u.x, 1. - u.y)); if (t.a < .5) discard; vec3 col = t.rgb * t.rgb, f = uFire.xyz - vP, v = normalize(cameraPosition - vP), r = vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x); float l2 = dot(f, f), sd = sat(dot(normalize(f), normalize(r * vQ.x * .9 + v * .6 + vec3(0., vQ.y * .3, 0.))) * .75 + .25); gl_FragColor = vec4(col * (vec3(1., .46, .16) * uFire.w * .85 * sd / (1. + l2 / 9000.) + vec3(.022, .032, .055)), 1); }";var By=ye(0,1,0),zy=new We,ky=(i,e)=>new vt().setFromRotationMatrix(zy.lookAt(i,e,By)),vr={transparent:!0,depthWrite:!1,blending:ps,blendSrc:Bo,blendDst:oa},ys=86.45,xr=91;function Hp({U:i,L:e,mat:t,add:n,far:s,cap:r,reef:a,camp:c,opt:o}){let l=r.touch,u=vn(77),p=new ei,f=[],m=r.F.S,x=(h,_,A,E=0)=>{let F=new Lt(h,_);return F.frustumCulled=!1,F.renderOrder=E,A.add(F),F},M=(h,_,A)=>{let E=new Mn;E.index=h.index;for(let F in h.attributes)E.setAttribute(F,h.attributes[F]);for(let[F,k,B=4]of _)E.setAttribute(F,new Gt(k,B));return E.instanceCount=A,E},v=(h,_,A,E)=>{let F=new St;return F.setAttribute("position",new Mt([h,A,0,_,A,0,h,E,0,_,E,0],3)),F.setIndex([0,1,2,1,3,2]),F},g=typeof Pets>"u"?null:Pets,y=g?g.ALL.map(h=>h[0]):[],T=l?112:160,w=document.createElement("canvas");w.width=T*8,w.height=T*5;let P=w.getContext("2d"),S=new ni(w);S.colorSpace=Qt,S.minFilter=sn,S.generateMipmaps=!0,S.premultiplyAlpha=!1;let d=y.map(h=>new g.Pet(h)),b=-1,N=0,I=(h,_)=>{let A=b<0;if(!A&&Math.abs(h-b)<1/14)return;let E=Ze(h-b,.01,.1);b=h,d.forEach((F,k)=>{if(F.Mood=_(k),F.tick(E),!A&&k%2!==N)return;let B=T*.8/30,V=k%8*T,W=(k/8|0)*T;P.save(),P.beginPath(),P.rect(V,W,T,T),P.clip(),P.clearRect(V,W,T,T),P.translate(V+T*.1,W+(T-22*B)/2),P.scale(B,B),F.draw(P),P.restore()}),N^=1,S.needsUpdate=!0},O=(h,_)=>10*(Ut(h*.008+3,_*.008)-.5)+5*(Ut(h*.021,_*.021+9)-.5)+26*we(-60,-420,_)*(.4+Ut(h*.006+7,_*.004))+22*we(120,330,Math.abs(h-20))*Ut(h*.01+1,_*.012)+.8*Math.sin(_*.55+2.2*Ut(h*.03,_*.02)*3)*we(-260,60,_);{let _=l?150:230,A=[],E=[],F=[];for(let B=0;B<_;B++){let V=240-(1.0125**B-1)/(1.0125**(_-1)-1)*1500;for(let W=0;W<200;W++){let ie=(W/199-.5)*(330+(240-V)*2.6),D=1.2,J=ye(O(ie-D,V)-O(ie+D,V),2*D,O(ie,V-D)-O(ie,V+D)).normalize();if(A.push(ie,O(ie,V),V),E.push(J.x,J.y,J.z),W<199&&B<_-1){let z=B*200+W;F.push(z,z+1,z+200,z+1,z+200+1,z+200)}}}let k=new St;k.setAttribute("position",new Mt(A,3)),k.setAttribute("normal",new Mt(E,3)),k.setIndex(F),n(k,t(fh,Sp,{...s.I},{side:xt}),fh,!1,p,f)}let U={rockr:[[118,-48,1,.4,[.75,.8,.7]],[-128,-96,.95,2.2,[.7,.75,.68]],[205,-170,1.6,1.1,[.7,.8,.7]],[-20,-285,1.7,3,[.7,.8,.72]],[-250,-240,1.9,.3,[.7,.8,.7]]],table:[[132,-52,1.15,.3,[1,.92,.8],21],[-22,-275,1.7,1.8,[.9,1,.8],34],[226,-150,1.5,2.2,[1,.85,.8],36],[-150,-110,.8,.9,[1.1,.9,.7],20]],stag:[[84,-22,1.05,.6,[1.15,.95,.75]],[-98,-52,.95,2.4,[.8,.9,1.25]],[172,-78,1.3,1.4,[1.1,.9,.8]],[-190,-190,1.6,3.4,[1,.95,.8]],[60,-210,1.5,.2,[.85,.9,1.2]],[128,24,.62,4,[.8,.9,1.25]]],stag2:[[104,8,.72,1.9,[1.3,.85,.95]],[-72,-78,.85,.4,[1.2,.85,.8]],[15,-165,1.2,2.7,[1.25,.85,.95]],[150,-20,.8,3.6,[1.05,1.05,.7]],[-265,-160,1.6,1.2,[1.2,.9,.8]]],brain:[[52,6,.62,.5,[1,1,.8]],[-64,-18,.8,2,[.95,1.05,.8]],[96,-96,1.2,1,[1,.95,.75]],[-116,12,.55,3,[1.1,.95,.7]],[40,-240,1.7,0,[1,1,.8]]],sponge:[[142,6,.95,.2,[1.1,.8,.9]],[-110,-88,1.1,1.6,[1.1,.85,.6]],[186,-110,1.5,2.6,[1,.8,.95]],[-38,-200,1.4,.8,[1.1,.85,.7]]],fan:[[160,-62,1.35,-.35,[1.2,.8,.95],18],[-138,-66,1.1,.35,[1.1,.85,.6],6],[92,-190,1.7,.1,[1.2,.8,1]],[-8,-250,1.5,-.2,[1.2,.85,.7],24]]},L={rockr:[.5,.9,.5,.6],table:[1.1,.5,.15,.5],stag:[2.6,.45,.1,.4],stag2:[2.8,.45,.08,.4],brain:[1.5,.8,.15,.8],sponge:[1.6,.7,.1,.6],fan:[2.4,.4,.05,.5]};for(let h in U){let _=U[h],A=new Float32Array(_.length*4),E=new Float32Array(_.length*4);_.forEach(([F,k,B,V,W,ie=0],D)=>{F*=.84,k=k*.9+72,B*=1.22,A.set([F,O(F,k)+ie*1.1-1.5*B,k,B],D*4),E.set([V,...W],D*4)}),n(M(a[h],[["iA",A],["iB",E]],_.length),t(dh,wp,{uMat:{value:new Be(...L[h])},uSway:{value:h==="fan"?1:0}},{side:xt}),dh,!0,p,f)}for(let[h,_,A]of[["fish0",l?16:34,1],["fish1",l?14:28,-1]]){let E=new Float32Array(_*4),F=new Float32Array(_*4);for(let k=0;k<_;k++)E.set([(A>0?3.6:.6)+(u()-.5)*1.5,(u()-.5)*80,u(),u()],k*4),F.set([A*(.055+u()*.006),.75+u()*.5,(A>0?96:70)+(u()-.5)*46,(u()-.5)*50],k*4);n(M(a[h],[["iA",E],["iB",F]],_),t(ph,Tp,{},{side:xt}),ph,!1,p,f)}let G=new St().setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3)),K=x(G,t(Ap,Ep,{uIP:{value:new We},uIV:{value:new it}},{depthWrite:!1,depthFunc:oi}),p,5),Y=15,j=new Float32Array(Y*4);for(let h=0;h<Y;h++)j.set([-330+h*52+u()*30,-40-u()*330,16+u()*34,u()],h*4);let se={uRight:{value:ye(1,0,0)}};{let h=new St,_=[],A=[];for(let E=0;E<=8;E++)for(let F=0;F<=8;F++)if(_.push(F/4-1,E/8,0),F<8&&E<8){let k=E*9+F;A.push(k,k+1,k+9,k+1,k+10,k+9)}h.setAttribute("position",new Mt(_,3)),h.setIndex(A),x(M(h,[["iA",j]],Y),t(Rp,Cp,se,{...vr,side:xt}),p,6)}let Q=l?15:28,ue=new Float32Array(Q*4),pe=new Float32Array(Q*4),xe={uAtlas:{value:S}},Ee=M(v(-1,1,-1,1),[["iP",ue],["iS",pe]],Q),ce=x(Ee,t(Pp,Ip,xe,vr),p,8),be="",Re=[],Pe={pc:{pos:[0,62,235],to:[0,64,0],fov:38},ph:{pos:[0,66,250],to:[0,62,0],fov:50}},Me=(h,_)=>{let A=`${h}x${_}`;if(A===be)return;be=A;let E=h<_,F=Pe[E?"ph":"pc"],k=vn(E?12:31),B=h/_,V=Math.tan(F.fov*Math.PI/360),W=[],ie=[];W.push(E?[0,.62,.82,.16]:[.4,.62,.36,.2]);for(let J=0;J<Q;J++)for(let z=0;z<900;z++){let X=E?150+190*(J/Q)**1.3:150+230*(J/Q)**1.2,ae=(E?8.2:9.6)+k()*3,me=ae/(X*V),_e=E?k()*1.7-.85:-.12+k()*1.05,he=E?-.36+k()*1.05:-.52+k()*1.36;if(!(Math.abs(_e)+me/B>.97||Math.abs(he)+me>.95)&&!W.some(([Fe,$,te,Se])=>Math.abs(_e-Fe)*B<(te+.012)*B+me&&Math.abs(he-$)<Se+me+.02&&(Se!==te||Math.hypot((_e-Fe)*B,he-$)<Se+me+.03))){W.push([_e,he,me,me]),ie.push([_e*X*V*B,F.pos[1]+he*X*V,F.pos[2]-X,ae]);break}}ie.sort((J,z)=>J[2]-z[2]),Ee.instanceCount=ie.length;let D=y.map((J,z)=>z).filter(J=>!["santa","reindeer","elf","eyes","pulse"].includes(y[J])).sort((J,z)=>(J*17+5)%40-(z*17+5)%40);ie.forEach((J,z)=>{ue.set(J,z*4),Re[z]=D[z%D.length],pe.set([Re[z],1,k(),0],z*4)}),Ee.attributes.iP.needsUpdate=Ee.attributes.iS.needsUpdate=!0},Ie={uPop:{value:new Be(0,0,0,9)}};{let h=l?260:620,_=new Float32Array(h*4);for(let F=0;F<_.length;F++)_[F]=u();let A=new St;A.setAttribute("position",new gt(new Float32Array(h*3),3)),A.setAttribute("aS",new gt(_,4));let E=new En(A,t(Lp,Dp,Ie,vr));E.frustumCulled=!1,E.renderOrder=9,p.add(E)}let Xe={i:-1,t:9},Ge=(h,_)=>{if(_<ys+.4||_>xr-.6||Xe.t<.9)return!1;let A=-1,E=1e9,F=ye();for(let V=0;V<Ee.instanceCount;V++){F.fromArray(ue,V*4);let W=h.distanceToPoint(F),ie=F.distanceTo(h.origin);W<ue[V*4+3]*1.1&&ie<E&&(E=ie,A=V)}if(A<0)return!1;Xe.i=A,Xe.t=0,Ie.uPop.value.set(ue[A*4],ue[A*4+1],ue[A*4+2],0);let k=y.indexOf(m.pet),B=Re[A];return m.pet=y[B],Re[A]=k<0?B:k,!0},He=-13600,Ye=-6650,ze=s.H(He,Ye),lt={uAt:{value:new Be(He,ze+4,Ye,74)}},st={...lt,uMinR:{value:0},uCore:{value:0}},ut=[],ct=n(c,t(Oi,pr,{uMat:{value:new Be(.4,.7,.7,.3)}},{side:xt},{SQ:1}),Oi,!0,s.scene,s.casters);ct.position.set(He,ze-1,Ye),ct.scale.setScalar(1.45),ut.push(ct);let rt=l?9:11,pt=["cat","bunny","panda","bear","mouse","fox","robot","dog","frog","penguin","koala"],oe=new Float32Array(rt*4),Oe=new Float32Array(rt*4);for(let h=0;h<rt;h++){let _=-.7+h/(rt-1)*2.75+(u()-.5)*.08,A=128+h%2*44+u()*10,E=He-Math.cos(_)*A*1.05+14,F=Ye-Math.sin(_)*A;oe.set([E,s.H(E,F)-2,F,29+u()*7],h*4),Oe.set([Math.max(0,y.indexOf(pt[h])),1,0,0],h*4)}ut.push(x(M(v(-1,1,-1,1),[["iP",oe],["iS",Oe]],rt),t(Gp,Vp,xe,{side:xt}),s.scene,3),x(v(-1,1,0,1),t(Fp,Up,lt,vr),s.scene,12),x(v(-1,1,0,1),t(Op,Bp,st,{...vr,depthTest:!0}),s.scene,13));{let _=new Float32Array(184);for(let F=0;F<_.length;F++)_[F]=u();let A=new St;A.setAttribute("position",new gt(new Float32Array(138),3)),A.setAttribute("aS",new gt(_,4));let E=new En(A,t(zp,kp,lt,vr));E.frustumCulled=!1,E.renderOrder=14,s.scene.add(E),ut.push(E)}ut.forEach(h=>{h.visible=!1});let Ke=ye(-.34,.86,-.38).normalize(),H=h=>h<85.5||h>92.1?null:h<ys?[we(85.5,86.2,h)*1.42-.14,.96]:h<90.3?[1.4,1-we(ys+.05,87.35,h)]:h<xr?[1.4,we(90.3,90.9,h)]:[1.28-we(91.05,92,h)*1.5,.96*(1-we(91.7,92.1,h))],q=h=>(h=Ze(h,0,1),1-Math.exp(-5.5*h)*Math.cos(h*6.2)*(1-h)),ee=(h,_,A,E,F)=>{let k=A<E,B=Pe[k?"ph":"pc"],V=(h-ys)/(xr-ys),W=ye(...B.pos),ie=ye(...B.to);Me(A,E),W.x+=F.x*7+5*Math.sin(V*3-1),W.y+=-F.y*5+Ce(16,0,we(0,.28,V))+26*we(.8,1,V)+Math.sin(_*.5)*.8,W.z+=Ce(26,0,we(0,.4,V)),ie.y+=80*we(.8,1,V);let D=ky(W,ie);i.uSun.value.copy(Ke),i.uSunC.value.set(6.4,4.7,2.9),i.uMood.value.set(0,0,0,1),i.uAmb.value.setScalar(1),i.uFire.value.w=0,I(_,ae=>ae%5===1?"Sleep":ae%5===3?"Music":ae%7===4?"Think":"Idle");let J=q((h-87)/1.2),z=Un.pill,X=ye(k?0:33,B.pos[1]+(k?45:27.5),96);return r.show(h>86.9&&h<90.9),r.set({p:ye(X.x,X.y+Math.sin(_*.8)*.9,X.z),quat:new vt().setFromEuler(new kt(.1*Math.sin(_*.6),(k?0:-.16)+.06*Math.sin(_*.43),.035*Math.sin(_*.7),"YXZ")),scale:(k?2.9:2.7)*J,box:[z[0],z[1],z[1]/2,1.05],a:"pill",b:"pill",k:1,t:_,wet:0}),se.uRight.value.set(1,0,0).applyQuaternion(D),{pos:W,q:D,fov:B.fov*(k?Ze(.46/(A/E),1,1.12):Ze(1.5/(A/E),1,1.2)),sx:0,sy:0,near:6,far:4e3,focus:165,lens:1.4,blur:.018,near_:!1,isle:0,deep:1,pano:0,shC:ye(30,30,-60),shR:230,shD:500,exp:k?1:Ce(1,.86,we(86.4,87.6,h))}},ne=(h,_,A)=>{let E=_<A,F=we(94.3,98.7,h),k=F*F,B=E?50:36,V=Math.tan(B*Math.PI/360),W=_/A,ie=34400/(E?.8:.44),D=ie/W/V/2;return{ph:E,k:F,fov:B,tn:V,A:W,top:D,cx:-5e3,cz:-6650}},re=(h,_,A,E,F)=>{s.high(h>97);let k=ne(h,A,E),{ph:B,fov:V,tn:W,A:ie,top:D}=k,J=Ze((h-94.2)/4.6,0,1),z=J*J*J*(J*(J*6-15)+10),X=we(91,94,h),ae=He+(B?430:400),me=Ye+(B?500:330),_e=Ce(1.75,1,X),he=Ce(-22,ze+(B?105:78),we(91,93.2,h)),Fe=Math.log(ze+90+50),$=J>0?Math.exp(Ce(Fe,Math.log(D+50),z))-50+(he-ze-90)*(1-z):he,te=ye(He+(ae-He)*_e,$,Ye+(me-Ye)*_e),Se=ye(He,ze+(B?60:44),Ye),Ne=Math.atan2(te.x-Se.x,te.z-Se.z),ke=Math.atan2(Se.y-te.y,Math.hypot(te.x-Se.x,te.z-Se.z)),dt=we(.05,.62,J),Ue=new vt().setFromEuler(new kt(Ce(ke,-Math.PI/2,we(.12,.72,J)),Ne*(1-dt),0,"YXZ")),ht=we(.1,1,J),mt=Se.clone().sub(te).applyQuaternion(Ue.clone().invert()),ft=Ce(B?0:.06,(He-k.cx)/((D+50)*W*ie),ht)+mt.x/(mt.z*W*ie),Dt=Ce(B?.1:-.1,B?.3:.26,ht)+mt.y/(mt.z*W);i.uMood.value.set(0,1,0,0),i.uAmb.value.setScalar(1),i.uSunC.value.set(.04,.064,.115);let wn=.82+.18*Ut(_*5.1,3)+.1*Math.sin(_*11);i.uFire.value.set(He,ze+52,Ye,3.1*wn),st.uMinR.value=.03*W*we(.3,.9,J)*(B?.9:1.2),st.uCore.value=we(.45,.85,J),I(_,Pn=>Pn%4===1?"Music":Pn%4===3?"Sleep":"Idle"),r.show(!1);let Bt=te.distanceTo(Se);return{pos:te,q:Ue,fov:V,sx:ft,sy:Dt,near:J>.3?60:14,far:4e6,focus:J>.1?Math.max(600,$):Bt,lens:Ce(.9,.1,we(0,.2,J)),soft:.0045,isle:1,near_:!1,pano:0,shC:ye(He,ze+50,Ye),shR:420,shD:900,exp:Ce(2,3.6,we(.45,.85,J)),shut:.15}};return{set:{scene:p,casters:f},cv:w,frame:h=>{K.material.uniforms.uIP.value.copy(h.projectionMatrixInverse),K.material.uniforms.uIV.value.setFromMatrix4(h.matrixWorld)},tick:h=>{if(Xe.i<0)return;Xe.t+=h,Ie.uPop.value.w=Xe.t;let _=Xe.i,A=Ee.attributes.iS;A.setY(_,Xe.t<.12?1+Xe.t*1.6:Xe.t<.5?0:q((Xe.t-.5)/.9)),Xe.t>.3&&A.setX(_,Re[_]),A.needsUpdate=!0,Xe.t>1.7&&(Xe.i=-1,A.setY(_,1))},tap:Ge,dive:H,ring:(h,_,A,E)=>{let F=ne(h,_,A),k=(F.top+50)*F.tn,B=A/2/k;return{x:_/2,y:A*(.5-(F.ph?.3:.26)/2),w:34400*B,h:16400*B,fx:_/2+(He-F.cx)*B,k:we(98,99.2,h)}},light:h=>{h||s.high(!1),ut.forEach(_=>{_.visible=h})},shot:(h,_,A,E,F)=>h<xr?ee(h,_,A,E,F):re(h,_,A,E,F)}}var br=22,mh=30,Gy=ye(0,1,0),Vy=new We,Ra=(i,e,t=0)=>{let n=new vt().setFromRotationMatrix(Vy.lookAt(i,e,Gy));return t?n.multiply(new vt().setFromAxisAngle(ye(0,0,1),t)):n};function qp({U:i,near:e,far:t,tale:n,cap:s,mouse:r,film:a,opt:c}){let o={pc:{fov:33,d:[45,39],a:[-.21,.21],h:[5,3.9],look:7.2,sx:.285,sy:-.02,f:[38,33]},ph:{fov:47,d:[45,40],a:[-.13,.13],h:[9.2,7.6],look:7.4,sx:.02,sy:.4,f:[38.5,34]}},l=(d,b,N)=>{let I=b<N,O=I?o.ph:o.pc,U=we(br,mh,d)*.6+(d-br)/(mh-br)*.4,L=Ce(...O.a,U)+r.x*.035,G=Ce(...O.d,U),K=Math.max(2.1,Ce(...O.h,U)-r.y*.7),Y=O.fov*(I?Ze(.46/(b/N),1,1.12):Ze(1.5/(b/N),1,1.18)),j=ye(Math.sin(L)*G,K,Math.cos(L)*G),se=Math.tan(Y*Math.PI/360)*G;return{pos:j,q:Ra(j,ye(0,K,0)),fov:Y,sx:I?O.sx:O.sx*Ze(2.5-.94*b/N,.86,1.42),sy:(K-O.look)/se+O.sy,near:4,far:600,focus:Ce(...O.f,U),lens:1.05,near_:!0,isle:0,pano:1,shC:ye(1.5,3,3.5),shR:21,shD:45}},u=(d,b,N,I)=>{let O=N<I,U=ye(...t.spline(d,1)),L=ye(...t.spline(d,4)),G=d/8,K=t.H(U.x,U.z);return U.y=Math.max(U.y,K+40)+Math.sin(b*1.3)*1.5,{pos:U,q:Ra(U,L,Math.sin(d*.8)*.05*(1-G)),fov:O?68:50,sx:0,sy:0,near:14,far:4e6,focus:Ce(3e3,260,we(6.2,8,d)),lens:.9,soft:.0045,isle:1,pano:0,near_:!1,shC:U.clone().lerp(L,.55).setY(150),shR:Ce(2600,700,we(3.5,7,d)),shD:4e3,shut:.28}},p=[[8,135,-83,105,10,57,-35],[9.4,52,-46,74,-40,40,-40],[11,22,-20,48,-6,9,-4],[13.2,13,-8,42,0,3.2,0],[16,9.5,-5,41.4,0,2.2,0]],f=(d,b,N)=>{let I=0;for(;I<d.length-2&&b>d[I+1][0];)I++;let O=d[I],U=d[I+1],L=U[0]-O[0],G=Ze((b-O[0])/L,0,1),K=(se,Q)=>se<=0||se>=d.length-1?0:(d[se+1][Q]-d[se-1][Q])/(d[se+1][0]-d[se-1][0]),Y=G*G,j=Y*G;return[0,1,2].map(se=>{let Q=N+se;return(2*j-3*Y+1)*O[Q]+(j-2*Y+G)*L*K(I,Q)+(3*Y-2*j)*U[Q]+(j-Y)*L*K(I+1,Q)})},m=(d,b,N=0)=>new vt().setFromEuler(new kt(b,d,N,"YXZ")),x=ye(0,818,0),M=(d,b,N,I)=>{let O=N<I,U=we(8,12,d),L=ye().lerpVectors(x,n.nut,U*.8),G=ye(...f(p,d,1)).add(L),K=ye(...f(p,d,4)).add(L),Y=l(br,N,I);return G.x+=r.x*1.4,G.y-=r.y*1.1,{pos:G,q:Ra(G,K),fov:Ce(O?68:50,Y.fov,we(8,12.5,d)),sx:Y.sx*.55*we(9.5,13,d),sy:Y.sy*.5*we(9.5,13,d),near:3,far:4e6,focus:Ce(260,G.distanceTo(n.nut)-4,we(8.6,11.8,d)),lens:Ce(.9,1.3,U),blur:.024,isle:1,pano:0,near_:!0,shC:L,shR:Ce(700,330,U),shD:1600,shut:.4}},v=(d,b,N,I)=>{let O=l(br,N,I),U=we(16,21.8,d),L=Math.atan2(9.5,41.4),G=42.5,K=Math.atan2(O.pos.x,O.pos.z),Y=Ce(L,K,U),j=n.nut,se=Ce(G,Math.hypot(O.pos.x,O.pos.z),U),Q=O.pos.y-n.stillY,ue=ye(j.x+Math.sin(Y)*se,j.y+Ce(-5,Q,we(16,19,d)),j.z+Math.cos(Y)*se),pe=Math.max(0,2.6-ue.y);ue.y+=pe;let xe=we(20.6,21.9,d),Ee=n.nut.clone().lerp(O.shC,we(20.4,21.4,d));return{pos:ue,q:m(Y,Ce(Math.atan2(7.2,42.5),0,we(16,20.5,d)),-.07*Math.sin(U*Math.PI)),fov:O.fov,sx:Ce(O.sx*.55,O.sx,U),sy:Ce(O.sy*.5,O.sy,we(16,21.5,d)),near:4,far:xe>=1?600:4e6,focus:Ce(se-4,O.focus,U),lens:Ce(1.3,1.05,U),blur:Ce(.024,.03,U),isle:xe<1?1:0,pano:xe,near_:!0,shC:Ee,shR:Ce(330,21,we(19.6,21.2,d)),shD:Ce(1600,60,we(19.6,21.2,d)),shut:.5,keep:[se-11,se+9]}},g=(d,b,N,I)=>{let O=N<I,U=l(mh,N,I),L=n.tau,G=we(32.1,33.7,d),K=L>0?Math.exp(-L*9):0,Y=O?1.05:.92,j=we(33.5,38,d);U.pos.add(ye(Math.sin(L*170)*.1,Math.sin(L*210+1)*.16+.5*we(0,.12,L),.5*we(0,.2,L)).multiplyScalar(K+.3*(1-G)));let se=Math.atan2(U.pos.x,U.pos.z);U.q=m(Ce(se,se+.3,G),Y*G+.05*j+.1*Math.sin(G*Math.PI),.16*Math.sin(G*Math.PI)-.05*j),U.pos.lerp(ye(Math.sin(se)*33,3.4,Math.cos(se)*33),G),U.fov=Ce(U.fov,O?72:60,G),U.sx*=1-G,U.sy*=1-G;let Q=we(32,32.7,d);return{...U,isle:Q>0?1:0,pano:1-Q,far:Q>0?4e6:600,near:Q>0?3:4,focus:Ce(U.focus,90,we(.5,1,G)),lens:Ce(1.05,.3,G),blur:.024,shR:Ce(21,24,G),shut:.5}},y=d=>d?ye(-.6,12.2,5):ye(-1.2,8.9,4.5),T=d=>(d=Ze(d,0,1),1-Math.exp(-5.5*d)*Math.cos(d*6.2)*(1-d)),w=(d,b,N,I)=>{let O=N<I,U=y(O),L=[[46,-.05,0,0],[47.6,-.12,-.6,0],[49.8,-.74,.8,0],[52,.66,2.6,0],[54,.16,.6,0]],[G,K]=f(L,Ze(d,46,54),1),Y=O?42:37,j=ye(U.x+Math.sin(G)*Y+r.x*1.6,U.y+K-r.y*1.2,U.z+Math.cos(G)*Y),se=ye(U.x*(O?1:.6),U.y-(O?1.5:.6),U.z);return{pos:j,q:Ra(j,se),fov:O?47:33,sx:O?0:.2*we(46,47.8,d),sy:O?.22:-.02,near:4,far:600,focus:Y-1,lens:.85,near_:!0,isle:0,pano:1,shC:ye(2,4,5),shR:23,shD:50}},P=(d,b,N,I,O,U)=>{let L=Math.tan(d.fov*Math.PI/360);return ye((O-d.sx)*I*L*b/N,(U-d.sy)*I*L,-I).applyQuaternion(d.q).add(d.pos)},S=(d,b,N,I,O)=>{let U=d>39.15&&d<54.01;if(s.show(U),!U){O.pill=null;return}let L=N<I,G=L?.74:.95,K=we(46.4,47.9,d),Y=P(O,N,I,30,0,L?.2:.06),j=y(L),se=Y.lerp(ye(j.x,j.y+.25*Math.sin(b*.9),j.z),K),Q=Ra(O.pos,ye(O.pos.x,O.pos.y,O.pos.z-1)),ue=O.q.clone().slerp(new vt().setFromEuler(new kt(.02*Math.sin(b*.7),.05*Math.sin(b*.5),.012*Math.sin(b*.6))),K),pe=L?"tall":"home",xe=T((d-47.7)/1.5),Ee=Un.pill,ce=Un[pe],be=Math.max(Ee[0],Ce(Ee[0],ce[0],xe)),Re=Ce(Ee[1],ce[1],xe),Pe=Ce(G,L?.92:1,K);if(s.set({p:se,quat:ue,scale:Pe,box:[be,Re,Math.min(Re/2,Ce(Ee[1]/2,1.75,Ze(xe,0,1))),Ce(1.15,1,xe)],a:"pill",b:pe,k:we(47.7,48.7,d),t:b}),d<46.8){let Me=Math.tan(O.fov*Math.PI/360)*30,Ie=I/2/Me*G;O.pill=[N/2,I/2*(1-(L?.2:.06)),Ee[0]/2*Ie,Ee[1]/2*Ie]}};return n.at(br,0),n.stillY=n.nut.y,(d,b,N,I)=>{if(a.free)return a.free(d,b,N,I);if(d<54&&a.acts?.hide(),(d>=8||!n.done)&&n.at(Math.max(8,d),b),n.done=d<8,d<8)return u(d,b,N,I);if(d<16)return M(d,b,N,I);if(d<22)return v(d,b,N,I);if(d<=30)return s.show(!1),l(d,N,I);if(d<39.15)return s.show(!1),g(d,b,N,I);let O=a.acts,U=a.end;if(U&&U.light(d>=xr),d>=ys&&U)return O.hide(),U.shot(d,b,N,I,r);if(d>=54&&O)return O.shot(d,b,N,I,r);let L=w(Math.min(d,54),b,N,I);return S(Math.min(d,54),b,N,I,L),L}}var gh=[0,825,0],Hy=7.1,ln=160,vh=56,yr=[10.5,-5.5],_r=30.12;function Wp({U:i,L:e,near:t,far:n,mat:s,add:r}){let a=vn(77),c=()=>Math.sqrt(-2*Math.log(a()+1e-9))*Math.cos(6.283185*a()),{scene:o,casters:l,nut:u,nutM:p,H:f}=t,m=new vt,x=new vt().setFromEuler(new kt(.16,.5,-.1)),M=new vt,v=ye(0,1,0),g=new Uint16Array(ln*ln),y=new ti(g,ln,ln,or,$t);y.minFilter=y.magFilter=Ct,y.needsUpdate=!0,i.uDig.value=y;let T=0,w=-1,P=(q,ee,ne=T)=>{if(ne<=0)return 0;let re=Math.hypot(q,ee)+1e-4,ve=q/re,Te=ee/re,Ae=1+.2*(Ut(ve*1.7+5,Te*1.7+5)-.5)+.14*(Ut(ve*5+9,Te*5+9)-.5),C=8.4*Ae*(1-Math.exp(-ne/.045))+.01,h=3.3*(1-Math.exp(-ne/.024))*(1-.3*we(.1,.55,ne)),_=re/C,A=Ut(q*.8+3,ee*.8+9)-.5,E=_<1?-h*(1-_*_)*(1+.1*A):0;E+=1.35*(1-Math.exp(-ne/.055))*Math.exp(-(((_-1.1)/(_<1.1?.17:.3))**2))*(.7+1*Ut(ve*6+20,Te*6+20)+.5*A),E+=.22*(1-Math.exp(-ne/.12))*Math.exp(-Math.max(0,_-1.1)*1.4)*(_>1?1+2*A:0);let F=C+128*(1-Math.exp(-ne*1.6)),k=(re-F)/1.7;E+=Math.exp(-ne*5.5)*.75*(Math.exp(-k*k)-.55*Math.exp(-((k+1.7)**2)))*we(0,.03,ne);let B=Math.hypot(q-yr[0],ee-yr[1])/4.4,V=we(.28,.75,ne);return E+=V*(-1.15*Math.exp(-(B**4))+.42*Math.exp(-(((B-1.22)/.22)**2))*(1+A)),E},S=q=>{if(!(Math.abs(q-w)<1e-5)){w=T=q;for(let ee=0;ee<ln;ee++)for(let ne=0;ne<ln;ne++)g[ee*ln+ne]=q<=0?0:nr.toHalfFloat(P(((ne+.5)/ln-.5)*vh,((ee+.5)/ln-.5)*vh));y.needsUpdate=!0}},d=new Float32Array(ln*ln),b=(q,ee,ne)=>{d.fill(0);let re=ln/vh;ne((ve,Te,Ae,C,h)=>{let _=(ve-q)*re+ln/2-.5,A=(Te-ee)*re+ln/2-.5,E=Ae*re*1.9;for(let F=Math.max(1,Math.ceil(A-E));F<=Math.min(ln-2,A+E);F++)for(let k=Math.max(1,Math.ceil(_-E));k<=Math.min(ln-2,_+E);k++){let B=((k-_)**2+(F-A)**2)/(Ae*re)**2,V=F*ln+k,W=C*Math.exp(-B*1.6)-C*.38*Math.exp(-((Math.sqrt(B)-1.25)**2)*9);d[V]=h?Math.min(d[V],W):d[V]+W}});for(let ve=0;ve<d.length;ve++)g[ve]=nr.toHalfFloat(d[ve]);i.uDigO.value.set(q,ee),y.needsUpdate=!0},N=()=>{w=-1,i.uDigO.value.set(0,0)},I=34,O=new Float32Array(1152*4),U=new ti(O,1152,1,mn,Kt),L=Array.from({length:I},(q,ee)=>{let ne=a()*6.283,re=Math.sqrt(a()),ve=a()*6.283;return{a:ye(Math.cos(ne)*re*.5,-.1+a()*.5,Math.sin(ne)*re*.5),b:ye(Math.cos(ne)*(.3+re*1.5),6.15-re*.5,Math.sin(ne)*(.3+re*1.5)),out:.15+a()*.5,cut:ee<5?15.2+ee*.18:12.5+3*Math.pow(a(),.8),f:.25+a()*.5,ph:a()*9,c:ye(Math.cos(ve),a()-.3,Math.sin(ve))}}),G=new Mn;{let q=[],ee=[];for(let ve=0;ve<17;ve++)q.push(-1,ve,0,1,ve,0),ve<16&&ee.push(ve*2,ve*2+1,ve*2+2,ve*2+1,ve*2+3,ve*2+2);G.setAttribute("position",new Mt(q,3)),G.setIndex(ee);let ne=[],re=[];for(let ve=0;ve<I*2;ve++){let Te=L[ve>>1];ne.push(.018+Te.out*.042,0),re.push(...[[176,132,84],[150,104,62],[198,158,108],[126,86,52]][(ve>>1)%4])}G.setAttribute("iWC",new Gt(new Float32Array(ne),2)),G.setAttribute("iC",new Gt(new Uint8Array(re),3,!0)),G.instanceCount=I*2}let K=r(G,s(dr,Uc,{uPts:{value:U},modelMatrix_:{value:new We},uLong:{value:1}},{side:xt,transparent:!0}),dr,!0,o,l);K.renderOrder=6;let Y=ye(),j=ye(),se=ye(),Q=ye(),ue=ye(),pe=(q,ee,ne,re)=>{let ve=u.position,Te=m;for(let Ae=0;Ae<I;Ae++){let C=L[Ae],h=Ze((q-C.cut)*2.2,0,1),_=q<C.cut;Y.copy(C.a).add(ne),j.copy(C.b).applyQuaternion(Te).add(ve),se.addVectors(Y,j).multiplyScalar(.5);let A=1-we(12.2,15.9,q)*.8;se.addScaledVector(C.c,C.out*A);let E=1.4+C.out*2.2;for(let F=0;F<9;F++){let k=F/8,B=(Ae*2*9+F)*4,V=B+36;if(_){let W=k*C.f;Q.copy(Y).multiplyScalar((1-W)**2).addScaledVector(se,2*W*(1-W)).addScaledVector(j,W*W),Q.toArray(O,B);let ie=1-k*(1-C.f);Q.copy(Y).multiplyScalar((1-ie)**2).addScaledVector(se,2*ie*(1-ie)).addScaledVector(j,ie*ie),Q.toArray(O,V)}else{let W=1-Math.exp(-h*5),ie=Math.sin(ee*7+C.ph)*.1*Math.exp(-h*2)+Math.sin(ee*1.4+C.ph)*.05;Q.copy(Y).addScaledVector(C.c,k*k*E*.55*W+ie*k).add(ue.set(0,-k*E*(.35+.5*C.f)+k*k*W*C.c.y*.7,0)),Q.toArray(O,B),ue.copy(C.b).normalize().applyQuaternion(Te);let D=re;Q.copy(j).addScaledVector(ue,k*E*.55*(1-D*.6)).addScaledVector(C.c,k*(.35+.65*k)*E*(.62-.1*D)+(ie+D*.2*Math.sin(ee*38+C.ph-k*5))*k).add(ue.set(0,k*E*D*(.5+C.f*1.6)-k*k*.25*E*(1-D),0)),Q.toArray(O,V)}}}U.needsUpdate=!0},xe={uTau:{value:0},uAir:{value:ye(26,3,9)},uOff:{value:ye(0,0,0)},uFloor:{value:1}},Ee={uTau:{value:0},uAir:{value:ye(16,0,-10)},uOff:{value:ye(0,0,0)},uFloor:{value:0}},ce=(q,ee,ne,re,ve)=>{let Te=new Float32Array(q*3),Ae=new Float32Array(q*3),C=new Float32Array(q*4);for(let A=0;A<q;A++){let[E,F,k]=ee(A/q);Te.set(E,A*3),Ae.set(F,A*3),C.set(k,A*4)}let h=new St;h.setAttribute("position",new gt(Te,3)),h.setAttribute("aV",new gt(Ae,3)),h.setAttribute("aS",new gt(C,4)),h.userData.n=q;let _=new En(h,s(tp,np,{...ne},ve,re));return _.frustumCulled=!1,o.add(_),_},be=(q=.03,ee=.42)=>Ze(q*Math.exp(c()*ee),.01,.11),Re=q=>.16/(q*20)**1.25,Pe=()=>{let q=a()*6.283,ee=Ut(Math.cos(q)*6+20,Math.sin(q)*6+20)**2*1.6+Ut(Math.cos(q)*17+40,Math.sin(q)*17+40)**3*1.5,ne=2.6+5.2*Math.sqrt(a()),re=330*(ne/2.4)**-1.35*(.62+ee*.85)*(1+c()*.07),ve=.88+c()*.05+.12*(ee-.5),Te=ne/8;return[[Math.cos(q)*ne,-2.2*(1-Te*Te)+.2,Math.sin(q)*ne],[Math.cos(q)*Math.cos(ve)*re+c()*5,Math.sin(ve)*re*1.15,Math.sin(q)*Math.cos(ve)*re+c()*5],[be(.034),a(),a()*.01+ne*.0012]]},Me=()=>{let q=a(),ee=a()*6.283,ne=Math.sqrt(a())*Ce(.75,.28,q),re=Ce(90,330,q**.8)*(.94+a()*.12);return[[Math.cos(ee)*ne,-2,Math.sin(ee)*ne],[Math.cos(ee)*ne*13+6,re,Math.sin(ee)*ne*13+c()*3],[be(.024,.3),a(),.085+a()*.035]]},Ie=()=>{let q=Ce(.62,1.46,a()**.7),ee=a()*30,ne=6.6-.45*ee+c()*(7+ee*.32),re=32-.89*ee+c()*(7+ee*.32),ve=a()<.22;return[[ne*.06,-.5,re*.06],[ne/q,490*q+c()*8,re/q],[ve?.045+a()*a()*.08:be(.032,.45),a(),10+a()*.03]]},Xe=8e4,Ge=Array.from({length:Xe},(q,ee)=>ee%20<9?Pe:ee%20<11?Me:Ie),He=q=>{let[ee,ne,re]=q,ve=Re(re[0]);return[ee,ne,[...re,ve]]},Ye=ce(Xe,q=>He(Ge[Math.min(Xe-1,Math.round(q*Xe))]()),xe,{},{}),ze=ce(9e3,()=>{let q=a()*6.283,ee=a()<.35,ne=ee?a():3+a()*5,re=ee?60+a()*260:40+a()*170,ve=ee?1.4:.5+a()*.6;return[[Math.cos(q)*ne,0,Math.sin(q)*ne],[Math.cos(q)*Math.cos(ve)*re,Math.sin(ve)*re,Math.sin(q)*Math.cos(ve)*re],[a()<.05?1.6+a()*3.4:.01+a()*a()*.06,a(),a()*.06,3.4+a()*6]]},xe,{DUST:1},{transparent:!0,depthWrite:!1});ze.renderOrder=8;let lt=ce(420,()=>{let q=L[a()*I|0],ee=a()<.4,ne=ee?.01+a()*.012:be(.02,.5);return[[c()*.55,a()*1.4-.6,c()*.55],[c()*9,c()*7,c()*9],[ne,a(),q.cut-12+a()*a()*1.2,ee?9:Re(ne)*3]]},Ee,{CRUMB:1},{}),st=()=>{Ye.geometry.setDrawRange(0,Math.min(Xe,e().fly))},ut=ye(),ct=ye(),rt=ye(),pt=ye(),oe=new vt,Oe=(q,ee)=>{m.copy(ee),t.setNut(q,ee)},Ke=q=>{let ee=n.gustAt(305,-275,q),ne=825*825*145e-7,re=ne*(ee*2.4+Math.sin(q*.9+3.05)*.6*(.3+ee)+Math.sin(q*2.1-5.5)*.15);return[.83*re,-.55*re]};return{at:(q,ee)=>{let ne=n.I.uGust.value,re=we(12.2,13.6,q)*(1-we(16,17.5,q));ne.x=.1+1*re,ne.y=.45-.25*re;let[ve,Te]=Ke(ee);ut.set(gh[0]+ve,gh[1],gh[2]+Te);let Ae=0;if(t.uNutS.w=0,t.look(q),q<=22){t.pose(22,ee),pt.copy(u.position),oe.copy(u.quaternion);let _=Ze((q-16)/6,0,1),A=_<.86?_/.93:1-3.84*(1-_)**2,E=we(12.3,15.9,q)*2.3*(1-we(16,17.5,q)),F=q<16?1:1-we(16,18,q),k=.05*Math.sin(q*4.1)*re*F+.012*Math.sin(ee*1.3)*F;ct.set(ut.x+k*30,ut.y-Hy-E,ut.z),rt.copy(ct).lerp(pt,we(0,1,A)),rt.y=ct.y+(pt.y-ct.y)*A*A,M.copy(x).multiply(m.setFromAxisAngle(ye(.2,.1,1).normalize(),k*1.5)),m.copy(M).slerp(oe,we(0,1,A*.82+_*.18)),Oe(rt,m.clone()),Ae=Ze(A*1.6,0,1)*(1-we(.84,1,_)),pe(q,ee,ut,Ae),S(0),t.uNutS.w=q>16?1-we(21.2,21.8,q):0}else if(q<=30)t.pose(q,ee),m.copy(u.quaternion),pe(q,ee,ut.set(0,900,0),0),S(0);else{t.pose(30,ee),pt.copy(u.position),oe.copy(u.quaternion);let _=Ze((q-30)/(_r-30),0,1),A=q<_r?0:q<33?(q-_r)*.15:q<37?.432+(q-33)*.24:1.392+(q-37)*.3;S(Math.min(A,1.6));let E=i.uGap.value;if(A<=0)rt.copy(pt).setY(pt.y-E*_*_);else{let F=Math.max(0,A-.05),k=1-Math.exp(-F/.2),B=(ie,D)=>Math.max(0,D*(A-ie)-490*(A-ie)**2)*(A>ie?1:0),V=yr[0]*k,W=yr[1]*k;rt.set(V,f(V,W)+P(V,W)+6.25-1.5*(1-Math.exp(-A/.012))*Math.exp(-F/.04)-.55*we(.25,.7,A)+B(.045,66)+B(.19,27)+B(.252,11),W)}M.setFromAxisAngle(ye(yr[1],0,-yr[0]).normalize(),Math.hypot(rt.x,rt.z)/6.4),Oe(rt,M.multiply(oe)),pe(q,ee,ut.set(0,900,0),0),t.jump(A,P),xe.uTau.value=A}let C=q>8&&q<22,h=q>_r&&q<40;K.visible=q>8&&q<55.7,G.instanceCount=I*2,lt.visible=C,Ee.uTau.value=Math.max(0,q-12),Ee.uOff.value.copy(ut),Ye.visible=ze.visible=h,i.uBang.value=q>_r?we(0,.05,T):0},amount:st,dig:P,stamp:b,unstamp:N,hang:ut,strands:K,grains:Ye,dust:ze,HIT:_r,get tau(){return T},get nut(){return u.position}}}var xh=`uniform vec4 uBox; uniform mat4 uCap; uniform vec3 uPull, uLag; uniform vec2 uGrab; uniform float uSig, uBurst, uScale;
float near_(vec2 l) { vec2 d = l - uGrab; return exp(-dot(d, d) / (uSig * uSig)); }
float sdB(vec2 c) { vec2 d = abs(c) - uBox.xy * .5 + uBox.z; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uBox.z; }
float grainy(vec2 l) { return clamp(near_(l) * length(uPull) * .20 - .05, 0., 1.); }`,Xp=`uniform mat4 uVP; varying vec3 vP, vN, vL; varying float vE; attribute vec2 aC, aD; attribute vec4 aQ; ${xh}
void place(out vec3 p, out vec3 n) { float e = min(.42, uBox.w * .46); vec2 xy = (aC * (uBox.xy * .5 - uBox.z) + aD * (uBox.z - e + e * aQ.x)) * aQ.w; vec3 l = vec3(xy, aQ.z * (uBox.w * .5 - e + e * aQ.y)); vec3 m = normalize(vec3(aD * aQ.x, aQ.z * aQ.y) + 1e-5); float w = near_(xy); vec2 g = -2. * (xy - uGrab) / (uSig * uSig) * w; m = normalize(m - vec3(g, 0.) * dot(uPull, m) * .8);
#ifndef DEPTH
vL = l;
#endif
l += uPull * w; p = (uCap * vec4(l, 1)).xyz; n = normalize(mat3(uCap) * m); }
void more() { vE = aQ.w; }
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,qy=`varying vec3 vP, vN, vL; varying float vE; uniform sampler2D uFace; uniform vec2 uFs; uniform float uShow, uDrip; ${xh}
vec3 sharp(vec3 d) { return mood(dec(textureLod(uSharp, dir2uv(d), 0.).rgb), d); }
void main() { vec2 cell = floor(vL.xy * 13.); float gone = max(grainy(vL.xy), uBurst); if (hash(cell + floor(vL.z * 9.)) < gone * 1.25) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = .045 + .955 * pow(1. - nv, 5.); vec3 r = reflect(-v, n), R = sharp(r); float sh = shadow(vP, n, SHR); float ed = -sdB(vL.xy), front = step(.0, vL.z), g = 1. - smoothstep(.20, .235, ed); float side = 1. - smoothstep(uBox.w * .5 - .30, uBox.w * .5 - .24, abs(vL.z)); 
  vec3 sp = uSunC * (ggx(n, v, uSun, .09) * 1.2 + ggx(n, v, uSun, .30) * .25) * sh; vec3 col;
  vec3 t = refract(-v, n, .67); vec3 body = vec3(.0035) + R * F * .62; if (front > .5 && g < 1.) { vec2 u = vL.xy / uFs + .5; vec3 f = texture2D(uFace, u).rgb; f *= f; body += f * .62 * uShow; }
  vec3 rim = sharp(t) * vec3(.80, .90, .93) * .80 + R * (F * 1.1 + .05) + vec3(.02, .03, .032); float core = side * smoothstep(.55, .95, nv) ; rim = mix(rim, vec3(.006) + R * F * 1.1, core * .92); rim *= mix(1., .35, smoothstep(.10, .215, ed) * front);
  col = mix(body, rim, max(g, 1. - front)) + sp; if (uDrip > 0.) for (int k = 0; k < 3; k++) { float cs = k == 0 ? 1.35 : k == 1 ? .62 : .26; vec2 c = vL.xy / cs + float(k) * 3.7; if (k == 0) c.y += uTime * .05 * hash(vec2(floor(c.x), 4.)) * 6.; vec2 i = floor(c), q = fract(c) - .5 - (vec2(hash(i), hash(i + 5.)) - .5) * .5; q.y *= k == 0 ? (q.y > 0. ? .62 : 1.) : .88; float R = (.12 + .20 * hash(i + 9.)), an = atan(q.y, q.x), d = length(q) / (R * (1. + .10 * sin(an * 2. + hash(i) * 6.) + .06 * sin(an * 3. + 2.))); if (d > 1. || hash(i + 3.) > uDrip * (k == 0 ? .20 : k == 1 ? .46 : .55)) continue; vec3 m = normalize(n * sqrt(1.02 - d * d) + mat3(uCap) * vec3(q / R, 0.) * .85); vec2 u = (vL.xy - q * cs * 1.7) / uFs + .5; vec3 f = texture2D(uFace, u).rgb; f *= f; vec3 rf = sharp(refract(-v, m, .8) * vec3(1., -1., 1.)); col = (g < .5 ? f * .6 * uShow : col * .6) + rf * .16 * smoothstep(.2, 1., d) * smoothstep(1., .82, d) + sharp(reflect(-v, m)) * (.04 + .5 * pow(d, 6.)) * .9 + uSunC * ggx(m, v, uSun, .12) * .8; col *= mix(.45, 1., smoothstep(1., .86, d)); col += vec3(.55) * smoothstep(.30, .12, length(q / R - vec2(-.32, .38))) * uAmb; break; }
  gl_FragColor = vec4(col, 1); }`,Wy=`uniform float uPx; attribute vec4 aS; varying vec4 vI; varying vec3 vP; varying vec2 vF; ${xh}
void main() { vec2 l = position.xy * uBox.xy * .5; float d = sdB(l); if (d > -.05) { vec2 q = l; l *= .5; for (int i = 0; i < 6; i++) { vec2 m = (l + q) * .5; if (sdB(m) < -.05) l = m; else q = m; } } float w = near_(l), s = grainy(l), b = uBurst; float on = max(smoothstep(aS.y * .8, aS.y * .8 + .12, s), smoothstep(aS.y * .35, aS.y * .35 + .25, b)); vF = l; vI = vec4(aS.y, on, 0, 0); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (on <= 0.) return;
  vec3 pull = mix(uPull, uLag, aS.z); vec3 p = vec3(l, position.z * uBox.w * .5) + pull * w * (1. + .12 * (aS.w - .5)); vec3 j = vec3(sin(aS.y * 91.), sin(aS.z * 77. + 1.), sin(aS.w * 83. + 2.)); float sp = length(pull) * w; p += j * (sp * .085 + .02) * (1. - .5 * w); p.y -= sp * .10 * aS.w * aS.w; vec3 dir = normalize(vec3(l * .5, position.z * .8) + j * 1.6); p += dir * b * (1.2 + 5.5 * aS.z * aS.z) + vec3(0, -3.2 * b * b * aS.w, 0); p = (uCap * vec4(p, 1)).xyz; vP = p; vec4 e = viewMatrix * vec4(p, 1); float r = aS.x * uScale * mix(.6, 1.1, on); gl_Position = projectionMatrix * e; gl_PointSize = clamp(2.5 * r / (uPx * -e.z), 1., 60.); }`,Xy=`varying vec4 vI; varying vec3 vP; varying vec2 vF; uniform sampler2D uFace; uniform vec2 uFs;
void main() { vec2 c = (gl_PointCoord * 2. - 1.) * 1.2; float s = vI.x, r = length(c), an = atan(c.y, c.x), rad = .95 + .11 * sin(an * 3. + s * 40.) + .07 * sin(an * 5. + s * 91.); if (r > rad) discard; vec3 v = normalize(cameraPosition - vP), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad; vec3 q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.3); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v);
  vec3 f = texture2D(uFace, vF / uFs + .5).rgb; f *= f; float k = fract(s * 57.3); vec3 col = k < .55 ? vec3(.016, .015, .016) : k < .8 ? vec3(.62, .48, .32) : vec3(.30, .24, .18); col = mix(col, f, step(.03, max(f.r, max(f.g, f.b))) * .85); vec3 l = col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) + sky(n)) + f * .25 + uSunC * ggx(n, v, uSun, .2) + env(reflect(-v, n)) * fres(dot(n, v)) * .6; gl_FragColor = vec4(l, 1); }`;function Kp({U:i,mat:e,add:t,scene:n,casters:s,opt:r}){let a=matchMedia("(pointer: coarse)").matches,c=Mp({touch:a,base:r.base||""}),o=new ni(c.cv);o.colorSpace=Qt,o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=sn;let l={uBox:{value:new Be(13.2,2.9,1.45,1.2)},uCap:{value:new We},uPull:{value:ye(0,0,0)},uLag:{value:ye(0,0,0)},uGrab:{value:new tt},uSig:{value:3},uBurst:{value:0},uScale:{value:1},uFace:{value:o},uFs:{value:new tt(c.CW,c.CH)},uShow:{value:1},uDrip:{value:0}},u=[];for(let pe=0;pe<4;pe++){let xe=[[1,1],[-1,1],[-1,-1],[1,-1]],[Ee,ce]=[xe[pe],xe[(pe+1)%4]];for(let Pe=0;Pe<=16;Pe++){let Me=(pe+Pe/16)*Math.PI/2;u.push([Ee[0],Ee[1],Math.cos(Me),Math.sin(Me)])}let be=(pe+1)*Math.PI/2,Re=pe%2?8:16;for(let Pe=1;Pe<Re;Pe++)u.push([Ce(Ee[0],ce[0],Pe/Re),Ce(Ee[1],ce[1],Pe/Re),Math.cos(be),Math.sin(be)])}u.push(u[0]);let p=[];for(let pe=0;pe<12;pe++)p.push([0,1,1,pe/12]);for(let pe=0;pe<=8;pe++){let xe=(1-pe/8)*Math.PI/2;p.push([Math.cos(xe),Math.sin(xe),1,1])}for(let pe=0;pe<=8;pe++){let xe=pe/8*Math.PI/2;p.push([Math.cos(xe),Math.sin(xe),-1,1])}for(let pe=11;pe>=0;pe--)p.push([0,1,-1,pe/12]);let f=u.length,m=[],x=[],M=[],v=[];p.forEach((pe,xe)=>u.forEach((Ee,ce)=>{if(m.push(Ee[0],Ee[1]),x.push(Ee[2],Ee[3]),M.push(...pe),xe<p.length-1&&ce<f-1){let be=xe*f+ce,Re=be+f;v.push(be,Re,be+1,be+1,Re,Re+1)}}));let g=new St;g.setAttribute("position",new gt(new Float32Array(m.length/2*3),3)),g.setAttribute("aC",new Mt(m,2)),g.setAttribute("aD",new Mt(x,2)),g.setAttribute("aQ",new Mt(M,4)),g.setIndex(v);let y=t(g,e(Xp,qy,l,{side:xt}),Xp,!0,n,s),T=vn(31),w=a?9e3:22e3,P=new Float32Array(w*3),S=new Float32Array(w*4);for(let pe=0;pe<w;pe++)P.set([T()*2-1,T()*2-1,T()<.5?T()*2-1:1],pe*3),S.set([.03+.045*T()**2,T(),T(),T()],pe*4);let d=new St;d.setAttribute("position",new gt(P,3)),d.setAttribute("aS",new gt(S,4));let b=new En(d,e(Wy,Xy,l));b.frustumCulled=!1,n.add(b);let N={x:ye(0,0,0),v:ye(0,0,0),l:ye(0,0,0),off:ye(0,0,0),ov:ye(0,0,0),to:ye(0,0,0),hold:!1,burst:0,bt:-9},I=ye(0,0,0),O=new vt,U=new We,L=-9,G="";return{body:y,dust:b,set:({p:pe,quat:xe,scale:Ee=1,box:ce,a:be,b:Re,k:Pe=1,t:Me,show:Ie=1,wet:Xe=0})=>{I.copy(pe),O.copy(xe),l.uCap.value.compose(ye().copy(pe).add(ye().copy(N.off).applyQuaternion(xe)),xe,ye(Ee,Ee,Ee)),U.copy(l.uCap.value).invert(),l.uScale.value=Ee,l.uBox.value.set(...ce),l.uShow.value=Ie,l.uDrip.value=Xe;let Ge=Me-N.bt;l.uBurst.value=Ge>=0&&Ge<1.6?we(0,.28,Ge)*(1-we(.45,1.5,Ge)):0,b.visible=l.uBurst.value>0||N.x.lengthSq()+N.l.lengthSq()>.002;let He=be+Re+Pe.toFixed(2);(Math.abs(Me-L)>(a?.06:.033)||He!==G)&&(c.draw(ce[0],ce[1],be,Re,Pe,Me,Ze(Math.abs(Me-L),0,.05)),o.needsUpdate=!0,L=Me,G=He)},step:pe=>{for(let Ee=0;Ee<2;Ee++){let ce=pe/2;N.v.addScaledVector(ye().subVectors(N.to,N.x),(N.hold?420:190)*ce).multiplyScalar(Math.exp(-(N.hold?30:9)*ce)),N.x.addScaledVector(N.v,ce)}N.l.lerp(N.x,1-Math.exp(-pe*7));let xe=N.hold?ye().copy(N.to).multiplyScalar(.1):ye(0,0,0);N.off.lerp(xe,1-Math.exp(-pe*4)),l.uPull.value.copy(N.x),l.uLag.value.copy(N.l)},hit:(pe,xe)=>{let Ee=pe.origin.clone().applyMatrix4(U),ce=pe.direction.clone().transformDirection(U),be=-Ee.z/ce.z;if(!(be>0))return null;let Re=Ee.addScaledVector(ce,be),Pe=l.uBox.value;return xe||Math.abs(Re.x)<Pe.x/2+.3&&Math.abs(Re.y)<Pe.y/2+.3?Re:null},grab:pe=>{l.uGrab.value.set(pe.x,pe.y),l.uSig.value=Math.max(1.5,l.uBox.value.y*.42),N.from=pe.clone(),N.hold=!0,N.to.set(0,0,0)},move:pe=>{N.to.set(pe.x-N.from.x,pe.y-N.from.y,0);let xe=N.to.length();xe>9&&N.to.multiplyScalar(9/xe)},drop:pe=>{N.hold&&N.to.length()<.25&&(N.bt=pe),N.hold=!1,N.to.set(0,0,0)},J:N,C:l,F:c,DIM:Un,pos:I,quat:O,show:pe=>{y.visible=pe,pe||(b.visible=!1)},touch:a}}var jp=`precision highp float; varying vec2 vU; uniform sampler2D uS, uF; uniform vec2 uN; uniform vec4 uPill, uDig2; uniform vec4 uGo; uniform vec4 uBr; uniform float uBrR, uWash;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float pill(vec2 c) { vec2 d = abs(c - uPill.xy) - uPill.zw + uPill.w; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uPill.w; }
/* \u0433\u043E\u0440\u043A\u0430 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0435\u043C \u043A\u0440\u0430\u0435 \u043A\u0430\u043F\u0441\u0443\u043B\u044B */
float heap(vec2 c) { vec2 d = c - uPill.xy; float x = d.x / (uPill.z * .93), k = max(0., 1. - x * x); float top = uPill.w * sqrt(max(0., 1. - pow(max(0., abs(d.x) - uPill.z + uPill.w) / uPill.w, 2.))); float t = pow(k, .8) * uPill.w * (.34 + .30 * vn(vec2(d.x * 1.1 / uPill.w, 3.)) + .07 * vn(vec2(d.x * 9. / uPill.w, 9.))) * (.8 + .2 * sin(x * 2.2 + .8)); return top + t - d.y; }
bool wall(vec2 c) { return uGo.z > .5 && pill(c) < 0.; }
float hold(vec2 c, vec4 s) { vec2 q = c / uN.y; if (uGo.z > .5 && uGo.x < 1.24) { vec2 d = c - uPill.xy; if (d.y > 0. && heap(c) > 0. && pill(c) > -1.) return 9.; }
  float a = vn(vec2(q.x * 9., q.y * 2.2 + 4.)), b = vn(vec2(q.x * 31., q.y * 3. + 9.)), st = uGo.x * 1.55 - a * .75 - (1. - q.y) * .10 - b * .22; float hd = mix(1.5, .07 * b * b, smoothstep(0., .26, st)); if (pill(c) < 1.) hd *= mix(1., .22, smoothstep(.0, .06, uGo.x)); return hd * exp(-s.y * 2.4) * (1. - smoothstep(.92, 1.25, uGo.x)); }
`,Ky=`${jp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN; vec4 s = texture2D(uS, (c + .5) * e); float ex = max(0., s.x - hold(c, s)); if (ex <= 0.) { gl_FragColor = vec4(0); return; } vec2 k_ = c / uN.y; float r = .34 + .46 * vn(vec2(k_.x * 13., k_.y * 1.5 - uGo.w * .25)) + .14 * vn(vec2(k_.x * 47., k_.y * 6.)); float q = ex * r; bool w = wall(c);
  vec2 b = c - vec2(0, 1); float cap = 1.7; bool in_ = !w && (wall(b) || heap(b) > 0. && b.y > uPill.y && uGo.z > .5); float dn = in_ ? 0. : min(q, max(0., cap - (c.y < 1. ? 0. : texture2D(uS, (b + .5) * e).x))); float re = q - dn, sd = c.x < uPill.x ? -1. : 1.; if (!in_) sd = h1(c + floor(uGo.w * 60.)) < .5 ? -1. : 1.; float a = min(re, max(0., cap - texture2D(uS, (b + vec2(sd, 0) + .5) * e).x)) * (in_ ? .95 : .5); if (in_ && wall(b + vec2(sd, 0))) a = 0.; float side = in_ ? re * .8 - a : 0.; side = max(0., side); gl_FragColor = vec4(dn, sd < 0. ? a : 0., sd > 0. ? a : 0., side * sd); }`,jy=`${jp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN, u = (c + .5) * e; vec4 s = texture2D(uS, u), f = texture2D(uF, u); float out_ = f.x + f.y + f.z + abs(f.w);
  float iD = c.y < uN.y - 1. ? texture2D(uF, u + vec2(0, e.y)).x : 0., iR = texture2D(uF, u + vec2(e.x, e.y)).y, iL = texture2D(uF, u + vec2(-e.x, e.y)).z, sl = max(0., texture2D(uF, u - vec2(e.x, 0)).w), sr = max(0., -texture2D(uF, u + vec2(e.x, 0)).w); if (c.x < 1.) iL = sl = 0.; if (c.x > uN.x - 2.) iR = sr = 0.; if (c.y > uN.y - 2.) iD = iR = iL = 0.;
  float left = max(0., s.x - out_), add = iD + iR + iL + sl + sr, h = left + add; float v = mix(s.y, min(1.5, add * 1.6), .22); if (uGo.z > .5 && v > .02) { float av = (texture2D(uS, u + vec2(e.x, 0)).x + texture2D(uS, u - vec2(e.x, 0)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .25; h = mix(h, av, .16 * min(1., v * 3.)); } float mv = max(s.w, step(.03, add)); if (mv > 0. && uGo.z > .5) h = mix(h, (texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .5, .30 * step(1., c.y) * smoothstep(.15, .6, h));
  if (uGo.z > .5) v = mix(v, (texture2D(uS, u + vec2(0, e.y)).y + texture2D(uS, u - vec2(0, e.y)).y) * .5, .6);
  if (uGo.y > 0.) { vec2 q = c / uN.y; float n = vn(q * 5.) * .45 + vn(q * 17. + 3.) * .33 + vn(q * 63. + 9.) * .22, k = smoothstep(0., .32, uGo.y * 1.32 - n); h = max(h, k * (1.02 + .55 * (vn(q * 8. + 20.) - .5) + .30 * (vn(q * 27.) - .5))); }
  if (uBrR > 0.) { vec2 a = uBr.xy, b = uBr.zw - a; float d = length(c - a - b * clamp(dot(c - a, b) / max(dot(b, b), 1e-3), 0., 1.)) + (vn(c * .35) - .5) * uBrR * .22, r = d / uBrR; float w = smoothstep(.86, 1.02, r), rg = exp(-pow((r - 1.22) / .17, 2.)) * min(h, 1.) * .22; h = h * w + rg; v = max(v, (1. - w) * .6); }
  if (uWash != 0.) { vec2 q = c + vec2(-uWash * 5., uWash * 1.2); vec4 a = texture2D(uS, (q + .5) * e); h = mix(h, a.x, .85); h = max(0., h * .955 - .012 * vn(c * .06 + uGo.w * 3.)); }
  if (uGo.x >= 1.24) h *= .965; h = max(0., h); float sm = (texture2D(uS, u + vec2(0, 2. * e.y)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x + texture2D(uS, u - vec2(0, 2. * e.y)).x + h) * .2; if (abs(sm - h) > .55) sm = h; gl_FragColor = vec4(h, v, mix(s.z, sm, .5), uGo.y > 0. ? 0. : mv); }`;function Yp({gl:i,blitTo:e}){let t={type:$t,depthBuffer:!1,minFilter:Ct,magFilter:Ct},n=null,s=null,r=null,a=0,c=0,o=1,l=1,u=36.9,p=0,f=!0,m=document.createElement("canvas"),x=new ni(m);x.colorSpace=Qt,x.minFilter=Ct,x.generateMipmaps=!1;let M=m.getContext("2d",{willReadFrequently:!0}),v={uS:{value:null},uF:{value:null},uN:{value:new tt},uPill:{value:new Be(0,0,1,1)},uDig2:{value:new Be},uGo:{value:new Be},uBr:{value:new Be},uBrR:{value:0},uWash:{value:0}},g=[],y=()=>{for(let S of[n,s])i.setRenderTarget(S),i.setClearColor(0,0),i.clear();f=!0,u=36.9},T=(S,d)=>{[n,s,r].forEach(N=>N?.dispose()),o=S,l=d;let b=Math.min(.5,420/d);a=Math.round(S*b),c=Math.round(d*b),[n,s,r]=[0,1,2].map(()=>new Xt(a,c,t)),v.uN.value.set(a,c),m.width=S,m.height=d,x.dispose(),x.needsUpdate=!0,y()},w=S=>{if(p+=1/60,v.uGo.value.set(Ze((S-40.3)/4.3,0,1.3),S<39.6?Ze((S-37.15)/1.55,0,1):0,S>38?1:0,p),g.length){let d=g.shift(),b=a/o;v.uBr.value.set(d[0]*b,(l-d[1])*b,d[2]*b,(l-d[3])*b),v.uBrR.value=d[4]*b}else v.uBrR.value=0;v.uS.value=n.texture,e(Ky,v,r),v.uF.value=r.texture,e(jy,v,s),[n,s]=[s,n],f=!1};return{size:T,run:(S,d,b=2)=>{let N=a/o;if(d&&v.uPill.value.set(d[0]*N,(l-d[1])*N,d[2]*N,d[3]*N),S<37&&f)return!1;if(S>46.7)return f||y(),u=S,!1;if(S<u-.02){v.uWash.value=S<37?1.6:1;for(let L=0;L<b;L++)w(S);return u=Math.max(S,u-.22),S<36.95&&u<=37&&y(),v.uWash.value=0,!f}if(v.uWash.value=0,f&&S>46.2)return u=S,!1;f&&(u=36.9);let I=0,O=S-u>1.2?900:Math.max(b,Math.min(20,Math.ceil((S-u)/.006))),U=Math.max(.006,(S-u)/O);for(;u<S&&I<O;)u=Math.min(S,u+U),w(u),I++;if(!I&&S>=37)for(;I<b;I++)w(S);return!0},brush:g,heapX:M,heapT:x,heapC:m,get tex(){return n.texture},get on(){return!f},wipe:y,U:v}}var Jp=`
uniform sampler2D uSand, uSCol, uSNrm, uSLit, uHeap; uniform vec4 uPill2; uniform vec3 uGl; uniform vec2 uCss;
float sdP(vec2 c) { vec2 d = abs(c - uPill2.xy) - uPill2.zw + uPill2.w; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uPill2.w; }
float thick(vec2 u) { return max(texture2D(uSand, u).z * uGl.y, texture2D(uHeap, u).r * 1.6); }
uniform float uTm; vec4 two(sampler2D s, vec2 px, float v) { float a = fract(uTm), b = fract(uTm + .5), w = abs(a * 2. - 1.); vec2 p = px / 640.; if (v < .03) return texture2D(s, p); v = min(v, 1.) * .055; return mix(texture2D(s, p + vec2(.37, a * v)), texture2D(s, p + vec2(.71, b * v + .23)), w); }
float grit(vec2 px, float v) { return two(uSLit, px, v).b; }
vec4 single(vec2 px, out float sh) { sh = 0.; vec4 o = vec4(0); vec2 cell = floor(px / 26.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = cell + vec2(x, y); float a = hash(c), b = hash(c + 7.7), d = hash(c + 31.3), t = uGl.x - a * 1.15; if (t < 0. || d > .60) continue; bool st = b < .62; if (!st && t > .30) continue; vec2 p = (c + .25 + .5 * vec2(hash(c + 3.), hash(c + 5.))) * 26.; float r = mix(2.6, 6.2, d * d * 2.8) * (st ? 1. : 1. + 3. * t); if (!st) p += vec2((a - .5) * 260. * t, 90. * t - 900. * t * t); vec2 q = px - p; float an = atan(q.y, q.x), rr = r * (1. + .16 * sin(an * 3. + b * 40.) + .10 * sin(an * 5. + b * 90.)), l = length(q); vec2 qs = q - vec2(3., -4.5) * (st ? 1. : 1. + t * 14.); sh = max(sh, smoothstep(rr * 1.35, rr * .55, length(qs)) * (st ? .55 : .3 * (1. - t * 3.))); if (l < rr) { vec3 n = normalize(vec3(q / rr, sqrt(max(.05, 1. - l * l / rr / rr)))); vec3 k = a < .16 ? vec3(.10, .08, .065) : a < .5 ? vec3(.62, .47, .30) : a < .75 ? vec3(.74, .62, .46) : vec3(.55, .32, .16); o = vec4(k * (.35 + .95 * max(0., dot(n, normalize(vec3(-.5, .75, .45))))) + pow(max(0., n.y * .6 - n.x * .5 + n.z * .3), 14.) * .8, smoothstep(rr, rr - 1., l)); } } return o; }
vec3 sandOn(vec3 c) { vec2 px = vU * uCss, e = 1.5 / uCss; float sh; if (uGl.x > 0. && uGl.x < 2.4) { vec4 s = single(px, sh); c *= 1. - sh; c = mix(c, s.rgb * .30, s.a); }
  float vy = 0.; for (int i = -2; i <= 2; i++) vy += texture2D(uSand, vU + vec2(0, float(i) * 3.) / uCss).y * .2; float h = thick(vU), off = smoothstep(.10, .5, vy) * vy; { vec2 us = vU + vec2(-5., 7.) / uCss; float hs = thick(us), as = smoothstep(-.05, .10, hs * 1.25 - (1. - grit(px + vec2(-5, 7), off)) * .62); c *= 1. - .42 * as; }
  if (h < .012) return c; float gt = grit(px, off), a = smoothstep(-.03, .05, h * 1.30 - (1. - gt) * .62 - .03); if (a <= 0.) return c;
  vec3 col = two(uSCol, px, off).rgb; col *= col; vec4 lt = two(uSLit, px, off); vec3 gn = two(uSNrm, px, off).xyz * 2. - 1.; vec2 e2 = 3.5 / uCss; vec2 g = vec2(thick(vU + vec2(e2.x, 0)) - thick(vU - vec2(e2.x, 0)), thick(vU + vec2(0, e2.y)) - thick(vU - vec2(0, e2.y))); g = clamp(g, -.9, .9);
  float d = sdP(px), im = uGl.z * smoothstep(1.6, .9, uGl.y * 0. + 1.) ; vec2 dg = vec2(sdP(px + vec2(2, 0)) - sdP(px - vec2(2, 0)), sdP(px + vec2(0, 2)) - sdP(px - vec2(0, 2))) * .25; float bw = uPill2.w * .13; g += -dg * exp(-d * d / (bw * bw)) * .85 * im - dg * exp(-pow((d - bw * 2.3) / (bw * 1.1), 2.)) * -.35 * im;
  vec3 n = normalize(vec3(-g * 1.5 + gn.xy * 1.05, 1.)); vec3 L = normalize(vec3(-.55, .62, .56)); float nl = max(0., dot(n, L)), ao = lt.g * lt.g; vec3 k = col * vec3(1.12, 1.02, .90); float sunl = lt.r * .5 + .5; vec3 l = k * (vec3(1.55, 1.30, 1.02) * nl * sunl + vec3(.32, .40, .52) * ao); float thin = exp(-h * 2.3); l += k * vec3(1.9, 1.10, .46) * thin * (.4 + .9 * gt); l *= mix(1., .80, smoothstep(0., -bw * 2., d) * im); l += pow(max(0., dot(n, normalize(L + vec3(0, 0, 1)))), 40.) * .10;
  vec3 base = l * .62; return mix(c, base, a); }
`;var Yy=`
vec3 ball(vec2 c, float s, vec3 col, vec3 p, float sh, out float a) { float r = length(c), an = atan(c.y, c.x), rad = .93 + .12 * sin(an * 3. + s * 40.) + .08 * sin(an * 5. + s * 91.); a = step(r, rad); vec3 v = normalize(cameraPosition - p), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad, q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.2); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v); return col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) * sh + sky(n)) + uSunC * ggx(n, v, uSun, .24) * sh * .8; }
vec3 tone(float s) { float k = fract(s * 57.31), g = fract(s * 913.7); vec3 c = k < .5 ? vec3(.66, .54, .37) : k < .72 ? vec3(.54, .36, .18) : k < .9 ? vec3(.78, .73, .62) : k < .95 ? vec3(.06, .05, .045) : vec3(.60, .30, .20); return c * (.75 + .5 * g); }`,bh=`uniform float uPx; attribute vec4 aS; varying float vI; varying vec3 vP;
void put(vec3 p, float r) { vP = p; vI = aS.x; vec4 e = viewMatrix * vec4(p, 1); gl_Position = projectionMatrix * e; gl_PointSize = r <= 0. ? 0. : clamp(2.5 * r / (uPx * -e.z), 1.2, 40.); if (r <= 0.) gl_Position = vec4(2, 2, 2, 1); }`,Zp=`${bh} uniform vec4 uAt, uFig; uniform vec3 uRad; uniform float uGo;
vec3 psi(vec2 p, vec2 m) { p *= 1.5708; vec2 a = cos(p * m.x), b = cos(p * m.y), c = -m.x * 1.5708 * sin(p * m.x), d = -m.y * 1.5708 * sin(p * m.y); return vec3(a.x * b.y - b.x * a.y, c.x * b.y - d.x * a.y, a.x * d.y - b.x * c.y); }
vec2 settle(vec2 p, vec2 m) { for (int i = 0; i < 7; i++) { vec3 f = psi(p, m); vec2 s = f.x * f.yz / (dot(f.yz, f.yz) + .35); float l = length(s); p -= s * min(1., .11 / max(l, 1e-4)); } return p; }
void main() { vec2 q = aS.yz * 2. - 1.; vec2 a = settle(q, uFig.xy), b = settle(q, uFig.zw); float g = clamp(uGo * 1.7 - aS.w * .7, 0., 1.); g = g * g * (3. - 2. * g); vec2 p = mix(a, b, g); float hop = sin(g * 3.1416) * (.12 + .9 * fract(aS.x * 71.) * fract(aS.x * 71.)); p += (vec2(fract(aS.x * 331.), fract(aS.x * 733.)) - .5) * (.030 + .10 * sin(g * 3.1416)); float beat = pow(.5 + .5 * sin(uTime * 7.2), 6.) * step(.72, fract(aS.x * 17.)) * .16; float l = length(p); float r = .040 + .034 * fract(aS.x * 97.) * fract(aS.x * 97.); if (l > .93) r = 0.; float c = cos(uAt.w), s = sin(uAt.w); p *= uRad.xz; put(uAt.xyz + vec3(p.x * c + p.y * s, r * .6 + hop + beat, p.y * c - p.x * s), r); }`,yh=`varying float vI; varying vec3 vP; ${Yy} void main() { float a; vec3 c = ball((gl_PointCoord * 2. - 1.) * 1.25, vI, tone(vI), vP, shadow(vP + vec3(0, .1, 0), vec3(0, 1, 0), 1.), a); if (a < .5) discard; gl_FragColor = vec4(c, 1); }`,$p=`${bh} uniform vec4 uTop; uniform float uFall, uOpen;
void main() { float u = aS.y; bool b = u > .62; float t, r = .026 + .030 * aS.w * aS.w; vec3 p = uTop.xyz; float a = aS.z * 6.283; if (fract(aS.x * 41.) > uOpen) { put(p, 0.); return; } if (!b) { t = fract(u * 9.7 + uTime * 2.1); float y = uFall * t * (.35 + .65 * t); float w = .16 + .10 * y / uFall + .10 * aS.w * aS.w; p += vec3(cos(a) * w * aS.w, -y, sin(a) * w * aS.w); } else { t = fract(u * 13.7 + uTime * 1.5); float R = .4 + 2.6 * aS.w; p.y -= uFall; p += vec3(cos(a) * R * t, 1.1 * t * (1. - t) * (1. - aS.w * .5) * 2. - R * t * .52, sin(a) * R * t); r *= 1. - .3 * t; } put(p, r); }`,Qp=`uniform mat4 uVP; varying vec3 vP, vN; uniform vec4 uPile; uniform vec2 uCone;
void main() { vec3 q = position; float r = q.x * uPile.w, a = q.y; vec2 d = vec2(cos(a), sin(a)); float w = (vn(d * 2.3 + 4.) - .5) * .5 + (vn(d * r * 1.4 + 9.) - .5) * .35; vP = uPile.xyz + vec3(d.x * r, uCone.x - uCone.y * (r + w * smoothstep(0., .8, q.x)) - .14 * exp(-r * r * 1.6) * min(1., abs(uCone.y) * 4.) - q.z, d.y * r); vN = normalize(vec3(d.x * uCone.y, 1., d.y * uCone.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1); }`,em="varying vec3 vP, vN; uniform sampler2D uCol, uNrm, uLit; uniform float uDeep; void main() { vec2 a = vec2(vP.x, -vP.z) / 13.; vec3 c = texture2D(uCol, a).rgb, g = texture2D(uNrm, a).xyz * 2. - 1.; c *= c; vec4 l = texture2D(uLit, a); vec3 n = normalize(vN + vec3(g.x, 0, -g.y) * .9), v = normalize(cameraPosition - vP); float sh = shadow(vP, vN, SHR); c *= vec3(1.1, 1.03, .95) * (uSunC / PI * l.r * max(0., dot(vN, uSun)) / uSun.y * sh + sky(vN) * l.g * mix(1., .55, uDeep)); gl_FragColor = vec4(c + uSunC * ggx(n, v, uSun, .32) * sh * .4, 1); }",tm=`uniform vec4 uWave; uniform vec3 uDir; uniform float uBig; attribute float aG; varying vec3 vP; varying vec3 vW;
void main() { vec2 q = position.xz, d = uDir.xy, s = vec2(-d.y, d.x), w = uWave.xy + s * q.x + d * q.y; float f = uWave.z + (vn(w * .045 + 3.) - .5) * 15. + (vn(w * .13 + 8.) - .5) * 5., b = f - q.y, g = uDir.z > .5 ? aG : position.y, h = b > 0. ? 2.9 * (1. - exp(-b * .075)) + .75 * exp(-pow((b - 2.2) / 2.0, 2.)) * uWave.w : b * .2; h += uBig * exp(-pow((b - 17.) / 12., 2.)) * smoothstep(-1., 7., b) * (.85 + .3 * vn(w * .03)); h += b > 0. ? (sin(q.y * .32 + uTime * 2.6 + vn(w * .1) * 5.) * .10 + sin(q.x * .21 - uTime * 1.9) * .07) * min(1., b * .08) : 0.; vP = vec3(w.x, g + h, w.y); vW = vec3(b, h, q.x); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1); }`,nm=`varying vec3 vP, vW; uniform sampler2D uFoam; uniform vec4 uWave; uniform float uBig;
void main() { if (vW.x < 0.) discard; vec3 dx = dFdx(vP), dz = dFdy(vP), n = normalize(cross(dx, dz)); if (n.y < 0.) n = -n; vec2 q = vP.xz; float e = .35, t = uTime; vec2 fl = q + uWave.z * .55 * vec2(.55, .83) * -1.; if (uBig > 0.) fl = fl * 1.8 - vP.y * vec2(.7, .5); float a = vn(fl * .55 + vec2(t * .5, 0)) + .5 * vn(fl * 1.4 - t * .7), ax = vn((fl + vec2(e, 0)) * .55 + vec2(t * .5, 0)) + .5 * vn((fl + vec2(e, 0)) * 1.4 - t * .7), az = vn((fl + vec2(0, e)) * .55 + vec2(t * .5, 0)) + .5 * vn((fl + vec2(0, e)) * 1.4 - t * .7); n = normalize(n + vec3(a - ax, 0, a - az) * .55); vec3 v = normalize(cameraPosition - vP); float d = max(0., vW.y), F = fres(dot(n, v)), sh = shadow(vP, vec3(0, 1, 0), 2.);
  vec3 abs_ = exp(-d / max(.25, v.y) * vec3(.34, .085, .062)), deep = vec3(.10, .34, .36) * (uSunC / PI * .55 * sh + sky(vec3(0, 1, 0))) * .8; float ca = pow(1. - abs(vn(fl * .42 + t * .35) * 2. - 1.), 5.) * .8; vec3 c = deep * (1. - abs_.g) + env(reflect(-v, n)) * F + uSunC * ggx(n, v, uSun, .10) * sh + uSunC * .018 * ca * sh * exp(-d * .4); float al = max(1. - (abs_.r + abs_.g + abs_.b) / 3., F);
  vec2 u = fl / 26.; float l1 = vn(fl * .9) * .5 + vn(fl * 2.1 + 5.) * .3 + vn(fl * 5.2 + 9.) * .2, ce = 1. - abs(vn(fl * .62 + 3.) * 2. - 1.), web = smoothstep(.62, .97, ce + (l1 - .5) * .55); float edge = exp(-vW.x * .55), lace = web * exp(-max(0., vW.x - 1.) * .040) * smoothstep(.0, .3, l1); float fo = clamp(edge * (1.2 * l1 + .35) * 1.5 + lace * .85, 0., 1.); fo = smoothstep(.22, .72, fo); vec3 bub = vec3(.90, .93, .92) * (uSunC / PI * (.30 + .75 * sat(dot(n, uSun))) * sh + sky(vec3(0, 1, 0))) * (.72 + .5 * vn(fl * 7.)); c = mix(c, bub, fo); al = mix(al, .96, fo) * smoothstep(0., .35, vW.x); gl_FragColor = vec4(c, al); }`,im="varying vec3 vP, vN; varying vec4 vC; attribute vec4 color; void main() { vec4 p = modelMatrix * vec4(position, 1); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = color; gl_Position = projectionMatrix * viewMatrix * p; }",sm=`varying vec3 vP, vN; varying vec4 vC; uniform float uBack; vec3 shp(vec3 d) { return mood(dec(textureLod(uSharp, dir2uv(d), 0.).rgb), d); }
void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = fres(nv), sh = shadow(vP, n, 1.4); vec3 r = reflect(-v, n), t = refract(-v, n, .62), tint = vC.rgb; vec3 thr = shp(normalize(t + vec3(0, .25, 0))) * tint * tint; vec3 c = shp(r) * F * 1.2 + uSunC * (ggx(n, v, uSun, .06) * 1.6 + .35 * ggx(-n, v, uSun, .14)) * sh; float ed = pow(1. - nv, 1.7), dk = smoothstep(.62, .93, 1. - nv), lp = smoothstep(.93, 1., 1. - nv); c += thr * (.05 + .30 * ed) * (1. - .80 * dk) + thr * lp * 1.1; float a = clamp(.10 + .85 * ed + F, 0., .97); if (uBack > .5) { c *= .55; a *= .5; } gl_FragColor = vec4(c, a); }`,_h=`uniform mat4 uVP; varying vec3 vP, vN; varying vec2 vT;
void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); }
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; vT = uv; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,rm="varying vec3 vP, vN; varying vec2 vT; uniform sampler2D uPic; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), c = texture2D(uPic, vT).rgb; c *= c; bool bk = dot(n, v) < 0.; if (bk) { n = -n; c = vec3(.80, .79, .75); } float sh = shadow(vP, n, SHR), nl = dot(n, uSun); c *= uSunC / PI * (sat(nl) + .30 * sat(-nl)) * sh + sky(n); gl_FragColor = vec4(c + uSunC * ggx(n, v, uSun, .45) * sh * .3, 1); }",am="attribute vec3 aR; uniform vec4 uBox; uniform float uAmt; varying vec2 vQ; varying float vA; void main() { vec2 q = position.xy; float sp = 760. + 240. * aR.z; vec3 b = vec3(aR.x - .5, 0., aR.y - .5) * uBox.w; b.y = uBox.y + 44. - mod(aR.z * 977. + uTime * sp, 90.); b.xz += uBox.xz; float len = 7. + 6. * aR.y; vec3 p = b + vec3(.07, 1., .03) * q.y * len; vec4 e = viewMatrix * vec4(p, 1); e.x += q.x * (.018 + .018 * aR.x) * max(1., -e.z / 40.); vA = fract(aR.x * 77.7) < uAmt ? smoothstep(16., 34., -e.z) * smoothstep(150., 80., -e.z) : 0.; vQ = q; gl_Position = projectionMatrix * e; }",om="varying vec2 vQ; varying float vA; void main() { float a = vA * (1. - vQ.x * vQ.x) * smoothstep(0., .25, vQ.y) * smoothstep(1., .6, vQ.y) * .50; if (a < .01) discard; gl_FragColor = vec4(env(vec3(0, .3, -1)) * 1.9 + .02, a); }",cm=`${bh} uniform vec4 uBox; uniform float uAmt; uniform sampler2D uGnd; void main() { float T0 = .26 + .10 * aS.y, u = uTime / T0 + aS.x * 7., n = floor(u), t = fract(u) * T0; float id = floor(aS.z * 420.); vec2 c = vec2(hash(vec2(id, n)), hash(vec2(id + 9., n + 3.))) - .5; float a = aS.w * 6.283 + id; vec3 p = uBox.xyz + vec3(c.x * uBox.w * .72, 0., c.y * uBox.w * .72); float v0 = 34. + 46. * aS.y, h = v0 * t - 490. * t * t; p += vec3(cos(a) * t * (12. + 22. * aS.y), max(0., h), sin(a) * t * (12. + 22. * aS.y)); put(p, h > 0. && hash(vec2(id, 5.)) < uAmt ? .05 + .055 * aS.y : 0.); }`,lm="varying float vI; varying vec3 vP; void main() { vec2 c = gl_PointCoord * 2. - 1.; float r = dot(c, c); if (r > 1.) discard; vec3 v = normalize(cameraPosition - vP); vec3 n = normalize(vec3(c.x, -c.y, sqrt(1. - r))); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v); gl_FragColor = vec4(env(refract(-v, n, .75)) * .9 + env(reflect(-v, n)) * fres(dot(n, v)) * 1.5, .75); }";var zi=.8,Zy=ye(0,1,0),$y=new We,Qy=(i,e)=>new vt().setFromRotationMatrix($y.lookAt(i,e,Zy)),e_=i=>i*i*i*(i*(i*6-15)+10),t_=i=>(i=Ze(i,0,1),1-Math.exp(-5.5*i)*Math.cos(i*6.2)*(1-i)),$i={pc:[{c:[-.72,4.5],a:.16,d:37,y:9.5,l:8.3,o:[-.5,8.9,0],s:1,sx:.2,sy:-.02},{c:[-52,14],a:.3,d:39,y:21,l:6.2,o:[0,12.8,-2],s:1,sx:.24,sy:0,e:-.28},{c:[-8,70],a:-.42,d:48,y:21,l:9.6,o:[-1.2,17.6,1],s:.86,sx:.18,sy:0,e:-.16},{c:[62,30],a:.62,d:42,y:13,l:6.6,o:[1,13.2,-1],s:1,sx:.22,sy:0,e:-.1},{c:[58,-36],a:.1,d:40,y:15,l:6,o:[1.5,11.6,-3],s:1,sx:.2,sy:0,e:-.18},{c:[-1.2,4.5],a:-.26,d:44,y:12,l:10.6,o:[3.4,18.2,-1],s:1,sx:.2,sy:-.02,e:-.04},{c:[44,-42],a:.86,d:44,y:11.5,l:11.4,o:[4,15.2,-2],s:1,sx:.1,sy:-.06,e:0}],ph:[{c:[-.6,5],a:.16,d:42,y:12.8,l:10.7,o:[0,12.2,0],s:.92,sx:0,sy:.22},{c:[-52,14],a:.3,d:46,y:27,l:6,o:[0,15.4,-3],s:.96,sx:0,sy:.3,e:-.34},{c:[-8,70],a:-.42,d:50,y:23,l:11,o:[0,20.4,3],s:.98,sx:0,sy:.27,e:-.2},{c:[62,30],a:.62,d:48,y:19,l:7,o:[0,16.6,-1],s:.98,sx:0,sy:.28,e:-.16},{c:[58,-36],a:.1,d:46,y:21,l:6.4,o:[0,14,-3],s:.92,sx:0,sy:.28,e:-.25},{c:[-1.2,4.5],a:-.26,d:50,y:15,l:12,o:[0,20.4,0],s:.98,sx:0,sy:.24,e:-.06},{c:[44,-42],a:.86,d:48,y:13,l:13,o:[0,19,-2],s:.98,sx:0,sy:.06,e:0}]},Mh=[54,60,66,72,78,84],Sh=1.7,n_=i=>[[40,"pill"],[47.7,i?"tall":"home"],[54,"pill"],[55.7,"music"],[59.9,"pill"],[61.7,"timer"],[65.9,"pill"],[69.1,"msg"],[71.8,"pill"],[74.5,"file"],[77.9,"pill"],[79.5,"rain"],[83.4,"pill"]];function um({U:i,L:e,mat:t,add:n,near:s,far:r,tale:a,cap:c,props:o,maps:l}){let{scene:u,casters:p,H:f}=s,{sCol:m,sNrm:x,sLit:M}=l,v=c.touch,g=vn(21),y=c.F.S,T=(z,X,ae={},me={SQ:1})=>{let _e=n(z,t(Oi,pr,{uMat:{value:new Be(...X)}},{side:xt,...ae},me),Oi,!0,u,p);return _e.visible=!1,_e},w=(z,X,ae,me,_e={},he=()=>[g(),g(),g(),g()])=>{let Fe=new Float32Array(z*4);for(let Se=0;Se<z;Se++)Fe.set(he(Se),Se*4);let $=new St;$.setAttribute("position",new gt(new Float32Array(z*3),3)),$.setAttribute("aS",new gt(Fe,4));let te=new En($,t(X,ae,me,_e));return te.frustumCulled=!1,te.visible=!1,u.add(te),te};$i.pc.forEach((z,X)=>{X&&X!==5&&s.spread(X,z.c[0],z.c[1],z.a)});let P=$i.pc[1].c,S=T(o.slab,[.9,.3,.8,.25],{},{SQ:1,STONE:1});S.position.set(P[0],f(...P)-.75,P[1]),S.rotation.y=.35;let d={uAt:{value:new Be(P[0],S.position.y+2.6,P[1],.35)},uRad:{value:ye(8.9,1,7.3)},uFig:{value:new Be},uGo:{value:0}},b=w(v?9e3:2e4,Zp,yh,d),N=[[1,3],[2,5],[1,4],[3,5],[2,3],[1,6],[3,4]],I=z=>{let X=z/3.4,ae=Math.floor(X),me=we(0,.42,X-ae),_e=N[ae%7],he=N[(ae+1)%7];d.uFig.value.set(..._e,...he),d.uGo.value=me},O=new St;{let z=[],X=[];for(let ae=0;ae<=27;ae++)for(let me=0;me<=64;me++)if(z.push(Math.min(1,ae/26),me/64*6.283185,ae>26?1:0),ae<27&&me<64){let _e=ae*65+me;X.push(_e,_e+1,_e+65,_e+1,_e+66,_e+65)}O.setAttribute("position",new Mt(z,3)),O.setIndex(X)}let U=T(o.lower,[1.6,.22,.6,.3]),L=T(o.upper,[1.6,.22,.6,.3]),G=[0,1].map(z=>({uPile:{value:new Be},uCone:{value:new tt},uDeep:{value:z?.3:.6},uCol:{value:m},uNrm:{value:x},uLit:{value:M}})),K=G.map(z=>{let X=new Lt(O,t(Qp,em,z,{side:xt}));return X.frustumCulled=!1,X.visible=!1,u.add(X),X}),Y={uTop:{value:new Be},uFall:{value:5},uOpen:{value:1}},j=w(v?1600:3200,$p,yh,Y),se=5.05,Q=5.43,ue=(z,X)=>{let ae=0,me=se;for(let _e=0;_e<22;_e++){let he=(ae+me)/2;z-X*he>-Q*Math.sqrt(Math.max(0,1-(he/se)**2))?ae=he:me=he}return ae},pe=(z,X)=>{let ae=ue(z,X),me=0;for(let _e=0;_e<40;_e++){let he=(_e+.5)/40*ae,Fe=-Q*Math.sqrt(1-(he/se)**2);me+=Math.max(0,z-X*he-Fe)*he*ae/40}return me},xe=-.75,Ee=se*Math.sqrt(1-(xe/Q)**2),ce=pe(xe,0),be=(z,X)=>{let ae=-Q-1,me=3;for(let _e=0;_e<20;_e++){let he=(ae+me)/2;pe(he,X)<z?ae=he:me=he}return ae},Re=z=>{if(z<pe(xe-.5*Ee,-.5))return[be(z,-.5),.5];let X=0,ae=.5;for(let me=0;me<16;me++){let _e=(X+ae)/2;pe(xe-_e*Ee,-_e)>z?X=_e:ae=_e}return[xe-X*Ee,X]},Pe=0,Me=(z,X,ae)=>{let me=$i.pc[2],_e=ae?0:9.6,he=me.c[0]+Math.cos(me.a)*_e,Fe=me.c[1]-Math.sin(me.a)*_e,$=f(he,Fe)+4.5,te=$+8.6,Se=Math.sin(z*.9)*.012,Ne=Math.sin(Se)*20;(X<=0||Pe>z)&&(Pe=z),y.left=Ze(1500*(1-X*1.02)-Math.max(0,z-Pe),0,1500);let ke=y.left/1500;U.position.set(he,$,Fe),U.scale.setScalar(zi),U.rotation.set(.03,.4,-.05),L.position.set(he-Ne,te,Fe),L.scale.setScalar(zi),L.rotation.set(0,.9+Math.sin(z*.35)*.06,Se);let[dt,Ue]=Re(ce*ke),ht=be(ce*(1-ke),.5);G[0].uPile.value.set(he-Ne,te,Fe,ue(dt,-Ue)*zi),G[0].uCone.value.set(dt*zi,-Ue),G[1].uPile.value.set(he,$,Fe,ue(ht,.5)*zi),G[1].uCone.value.set(ht*zi,.5),K[0].visible=ke>.004,K[1].visible=ke<.997,Y.uTop.value.set(he-Ne,te-6.5*zi,Fe,0),Y.uFall.value=Math.max(1,te-6.5*zi-($+ht*zi)),Y.uOpen.value=ke>.002?1:0},Ie=$i.pc[3],Xe=[.72,.694],Ge=$i.pc[6],He=[Math.sin(.98),Math.cos(.98)],Ye=new St;{let z=[],X=[],ae=[];for(let he=0;he<190;he++)for(let Fe=0;Fe<150;Fe++){let $=(Fe/149-.5)*150,te=-105+140*(he/189),Se=Ie.c[1]+Xe[0]*$+Xe[1]*te,Ne=Ie.c[0]-Xe[1]*$+Xe[0]*te;if(z.push($,f(Ne,Se),te),X.push(f(Ge.c[0]-He[1]*$+He[0]*te,Ge.c[1]+He[0]*$+He[1]*te)),Fe<149&&he<189){let ke=he*150+Fe;ae.push(ke,ke+1,ke+150,ke+1,ke+150+1,ke+150)}}Ye.setAttribute("position",new Mt(z,3)),Ye.setAttribute("aG",new Mt(X,1)),Ye.setIndex(ae)}let ze={uWave:{value:new Be(...Ie.c,-60,1)},uDir:{value:ye(Xe[0],Xe[1],0)},uBig:{value:0}},lt=new Lt(Ye,t(tm,nm,ze,{transparent:!0}));lt.frustumCulled=!1,lt.visible=!1,lt.renderOrder=3,u.add(lt);let st=T(o.inside,[2.4,.15,.7,.2]),ut=[1,0].map(z=>{let X=new Lt(o.glass,t(im,sm,{uBack:{value:z}},{transparent:!0,depthWrite:!1,side:z?on:Gn}));return X.frustumCulled=!1,X.visible=!1,X.renderOrder=z?4:5,u.add(X),X}),ct=(z,X)=>{let ae=X<.52?Ce(-88,15,1-(1-X/.52)**2):Ce(15,-96,((X-.52)/.48)**1.7),me=X<.52?ae:15;ze.uWave.value.z=ae,ze.uWave.value.w=X<.52?1:.35,i.uWet.value.set(0,X>0?me+2+Ie.c[0]*Xe[0]+Ie.c[1]*Xe[1]:-99,Xe[0],Xe[1]),ze.uDir.value.set(...Xe,0),ze.uBig.value=0,lt.visible=X>0&&ae>-92;let _e=Math.min(ae-13,0),he=X>0?Math.max(_e,-90):-90,Fe=Ie.c[0]+Xe[0]*he+.5,$=Ie.c[1]+Xe[1]*he+1,te=we(-1,-14,he-0),Se=he*.3-.9,Ne=f(Fe,$)+Ce(2.3,3.6,te)+Math.sin(z*2.1)*.25*te,ke=new We().compose(ye(Fe,Ne,$),new vt().setFromEuler(new kt(0,Ie.a+.32+.25*Math.sin(he*.05),.07+.06*Math.sin(z*1.7)*te,"YXZ")).multiply(new vt().setFromAxisAngle(ye(1,0,0),Se)),ye(.86,.86,.86)).multiply(new We().makeTranslation(-8,0,0));for(let dt of[st,...ut])dt.matrixAutoUpdate=!1,dt.matrix.copy(ke),dt.matrixWorldNeedsUpdate=!0;y.type=we(.34,.56,X)},rt=z=>{let X=we(84.3,86.5,z);ze.uDir.value.set(...He,1),ze.uWave.value.set(...Ge.c,Ce(-70,60,X),1),ze.uBig.value=27*we(.12,.75,X),i.uWet.value.set(1,-99,0,1),lt.visible=!0},pt={uCrab:{value:new tt}},oe=new Mn;{let z=o.crabg;for(let X in z.attributes)oe.setAttribute(X,z.attributes[X]);oe.setIndex(z.index),oe.setAttribute("iA",new Gt(new Float32Array([0,0,0,1]),4)),oe.setAttribute("iB",new Gt(new Float32Array([0,0,1,0]),4)),oe.instanceCount=1}let Oe=n(oe,t(mr,Gc,{...r.I,...pt,uMat:{value:new Be(6,.5,.4,0)}},{side:xt},{CRAB:1}),mr,!0,u,p,{CRAB:1});Oe.visible=!1;let Ke=document.createElement("canvas");Ke.width=384,Ke.height=500;{let z=Ke.getContext("2d");z.fillStyle="#fbfaf7",z.fillRect(0,0,384,500),z.fillStyle="#2f7ddb",z.beginPath(),z.roundRect(34,40,92,92,18),z.fill(),z.fillStyle="#fff",z.font="700 58px Golos, sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillText("W",80,88),z.fillStyle="#26221d",z.textAlign="left",z.font="600 40px Golos, sans-serif",z.fillText("\u043E\u0442\u0447\u0451\u0442.docx",34,180),z.fillStyle="#c9c4ba";for(let X=0;X<7;X++)z.fillRect(34,232+X*32,[310,286,316,240,300,312,150][X],10)}let H=new ni(Ke);H.colorSpace=Qt,H.anisotropy=8,H.generateMipmaps=!0,H.minFilter=sn;let q=n(o.sheet,t(_h,rm,{uPic:{value:H}},{side:xt}),_h,!0,u,p);q.visible=!1;let ee=$i.pc[4],ne=z=>{let X=Ce(-27,3.2,z),ae=5.5+2.6*Math.sin(X*.13+.6),me=Math.cos(ee.a),_e=Math.sin(ee.a);return[ee.c[0]-X*me+ae*_e,ee.c[1]+X*_e+ae*me,X]},re=z=>Ze(z/.62,0,1),ve=-1,Te=z=>{let X=re(z),ae=Math.round(X*160);ae!==ve&&(ve=ae,a.stamp(ee.c[0],ee.c[1],me=>{for(let _e=0;_e<520;_e++){let he=_e/520;if(he>X)break;let[Fe,$]=ne(he),[te,Se]=ne(he+.004),Ne=Math.hypot(te-Fe,Se-$),ke=(te-Fe)/Ne,dt=(Se-$)/Ne;if(he<X-.2&&me(Fe,$,2.3,-.34*(.7+.6*Ut(_e*.3,3)),1),_e%7===0)for(let Ue of[-1,1])for(let ht=0;ht<3;ht++){let mt=3.3+ht*.55,ft=(_e/7+ht)%2*.9;me(Fe+dt*Ue*mt+ke*(ft+ht*.5),$-ke*Ue*mt+dt*(ft+ht*.5),.6,-.62,0)}}}))},Ae=(z,X,ae,me)=>{let _e=re(X),[he,Fe]=ne(_e),[$,te]=ne(_e+.01),Se=Math.atan2($-he,te-Fe),Ne=_e>0&&_e<1?1:.1,ke=we(.8,1,X),dt=he+ke*Math.sin(ee.a+2.2)*16,Ue=Fe+ke*Math.cos(ee.a+2.2)*-10;Te(X);let ht=oe.attributes;ht.iA.setXYZW(0,dt,f(dt,Ue)+.1,Ue,.82),ht.iB.setXYZW(0,Se+1.35,0,1,0),ht.iA.needsUpdate=ht.iB.needsUpdate=!0,pt.uCrab.value.set(_e*120+ke*60,Math.max(Ne,ke>0&&ke<1?1:0));let[mt,ft]=ne(Math.max(0,_e-.235)),Dt=we(.66,.8,X),wn=f(mt,ft),Bt=new vt().setFromEuler(new kt(.06,ee.a+.14+Math.sin(_e*40)*.05,0,"YXZ"));if(q.position.set(mt,wn+.55,ft),q.quaternion.copy(Bt),Dt>0){let Pn=ye(mt,wn+6,ft),ki=ye(mt,wn+.55,ft),In=Dt;q.position.set(0,0,0).addScaledVector(ki,(1-In)**2).addScaledVector(Pn,2*In*(1-In)).addScaledVector(ye(ae.x,ae.y-1.2,ae.z+.9),In*In),q.quaternion.slerp(Bt.copy(me).multiply(new vt().setFromAxisAngle(ye(1,0,0),Math.PI/2)),we(0,.7,In))}q.scale.setScalar(Ce(.98,.1,we(.55,1,Dt))),q.visible=Dt<.995,y.file=we(.76,.84,X)},C={uBox:{value:new Be},uAmt:{value:0}},h=new Mn;{let z=v?700:1800,X=new Float32Array(z*3);for(let ae=0;ae<X.length;ae++)X[ae]=g();h.setAttribute("position",new Mt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),h.setIndex([0,1,2,1,3,2]),h.setAttribute("aR",new Gt(X,3)),h.instanceCount=z}let _=new Lt(h,t(am,om,C,{transparent:!0,depthWrite:!1,side:xt}));_.frustumCulled=!1,_.visible=!1,_.renderOrder=9,u.add(_);let A=w(v?1200:2600,cm,lm,C,{transparent:!0,depthWrite:!1},z=>[g(),g(),z/2600,g()]);A.renderOrder=8;let E=i.uSun.value.clone(),F=i.uSunC.value.clone(),k=ye(E.x,0,E.z).normalize().multiplyScalar(Math.cos(.2)).setY(Math.sin(.2)),B=[[],[S,b],[U,L,...K,j],[st,...ut,lt],[Oe,q],[_,A],[lt]],V=()=>{B.flat().forEach(z=>{z.visible=!1}),i.uGrow.value=1,i.uSpot.value.set(0,0,1,1),i.uWet.value.set(0,-99,0,1),i.uPit.value=0,s.settle(0),ve>=0&&(ve=-1,a.unstamp()),i.uSun.value.copy(E),i.uSunC.value.copy(F),i.uAmb.value.setScalar(1),i.uMood.value.set(0,0,0,0),i.uFire.value.w=0},W=z=>{let X=we(78.2,79.8,z)*(1-we(82.6,83.8,z)),ae=we(82.8,84.2,z);return i.uAmb.value.set(Ce(1,.78,ae),Ce(1,.78,ae),Ce(1,.85,ae)).multiplyScalar(Ce(1,.62,X)),i.uMood.value.z=X,i.uSunC.value.copy(F).multiply(ye(Ce(1,.05,X)*Ce(1,1.05,ae),Ce(1,.06,X)*Ce(1,.62,ae),Ce(1,.07,X)*Ce(1,.3,ae))),i.uMood.value.x=ae,i.uSun.value.copy(E).lerp(k,ae).normalize(),X},ie=(z,X)=>z[X],D=(z,X)=>{let ae=n_(X),me=0;for(;me<ae.length-1&&z>=ae[me+1][0];)me++;return[ae[Math.max(0,me-1)][1],ae[me][1],(z-ae[me][0])/1.35]},J=(z,X,ae,me,_e)=>{let he=ae<me,Fe=he?$i.ph:$i.pc,$=0;for(;$<6&&z>=Mh[$];)$++;let te=$?(z-Mh[$-1])/Sh:1,Se=$?e_(Ze(te,0,1)):1,Ne=ie(Fe,Math.max(0,$-1)),ke=ie(Fe,$),dt=Ze((z-($?Mh[$-1]+Sh*.8:46))/(6-Sh*.8),0,1),Ue=(je,nt=0)=>Ce(Ne[je]??nt,ke[je]??nt,Se),ht=(je,nt)=>.1*(nt-.5)*(je%2?1:-1),mt=Ce(Ne.a+($>1?ht($-1,1):0),ke.a+($?ht($,dt):0),Se)+_e.x*.035,ft=ye(Ce(Ne.c[0],ke.c[0],Se),0,Ce(Ne.c[1],ke.c[1],Se)),Dt=Ue("d"),wn=Ue("y")+3.5*Math.sin(Se*Math.PI)-_e.y*1.1,Bt=ye(ft.x+Math.sin(mt)*Dt,wn,ft.z+Math.cos(mt)*Dt),Pn=ye(ft.x,Ue("l"),ft.z),ki=Qy(Bt,Pn),In={pos:Bt,q:ki,fov:he?47*Ze(.46/(ae/me),1,1.12):33*Ze(1.5/(ae/me),1,1.2),sx:Ue("sx"),sy:Ue("sy"),near:4,far:600,focus:Math.hypot(Dt,wn-Ue("l"))-1.5,lens:.85,near_:!0,isle:0,pano:1,shC:ft.clone().setY(4),shR:27,shD:60,exp:Ce(1,he?1.32:1.22,we(72.2,73.2,z)*(1-we(78,78.8,z)))},La=Ne.o,Qi=ke.o,es=[0,1,2].map(je=>Ce(La[je],Qi[je],Se)),Mr=ye(ft.x+Math.cos(mt)*es[0]+Math.sin(mt)*es[2],es[1]+.22*Math.sin(X*.9),ft.z-Math.sin(mt)*es[0]+Math.cos(mt)*es[2]),Sr=new vt().setFromEuler(new kt(Ue("e")+.02*Math.sin(X*.7),mt*.55+.04*Math.sin(X*.5),.01*Math.sin(X*.6)-.1*Math.sin(Se*Math.PI)*($%2?1:-1),"YXZ")),[wr,Tr,Da]=D(z,he),_s=t_(Da),R=Un[wr],Z=Un[Tr],ge=Ce(R[0],Z[0],_s),fe=Math.max(2.6,Ce(R[1],Z[1],_s)),de=je=>Un[je][1]<4?Un[je][1]/2:1.75;c.show(!0),In.bare=$>1&&$<5||$===1&&te>=1||$===6&&te>=.5;let Le=Se<.5?Math.max(0,$-1):$,Je=$?1-we(0,.3,te)*(1-we(.62,1,te)):1;B.forEach((je,nt)=>{let Tt=nt===$||nt===$-1&&te<1;je.forEach(Qe=>{Qe.visible=Tt})}),i.uSpot.value.set(ft.x,ft.z,1,$?0:1),i.uGrow.value=Je,s.settle(Le>0&&Le!==5?Le:0),i.uWet.value.set(0,-99,0,1),i.uPit.value=0,$!==4&&!($===5&&te<.5)&&ve>=0&&(ve=-1,a.unstamp());let De=je=>je===$?dt:1;$===6&&rt(z),S.visible&&I(X),U.visible&&Me(X,De(2),he),st.visible&&ct(X,De(3)),Oe.visible&&Ae(X,De(4),Mr,Sr);let Ve=W(z);return $===5&&(C.uBox.value.set(ft.x,f(ft.x,ft.z),ft.z,110),C.uAmt.value=Ve,i.uWet.value.x=we(78.6,80.4,z),i.uPit.value=we(78.8,81.5,z),_.visible=A.visible=Ve>.01),c.set({p:Mr,quat:Sr,scale:Ue("s"),box:[ge,fe,Math.min(fe/2,Ce(de(wr),de(Tr),Ze(_s,0,1))),1.05],a:wr,b:Tr,k:we(0,.8,Da),t:X,wet:$===5?.62*we(78.8,80.5,z)*(1-.5*we(83,84.5,z)):$===6?.3:0}),In.exp*=1+.55*Ve,In};return V(),{shot:J,hide:V,H:f,S:y,sun0:E,sc0:F}}var wh=[{n:12e3,hair:1700,sm:2048,shn:4,taps:24,dpr:1.25,ms:2,r:1.3,far:0,wave:256,lodA:1100,lodB:4500,fly:15e3},{n:22e3,hair:3e3,sm:3072,shn:6,taps:36,dpr:1.75,ms:4,r:1.5,far:0,wave:256,lodA:1500,lodB:6500,fly:25e3},{n:4e4,hair:5e3,sm:4096,shn:8,taps:60,dpr:2,ms:4,r:1.7,far:1,wave:512,lodA:2200,lodB:9e3,fly:8e4}],i_="assets"in window?window.assets:"";async function hm(i,e={}){let t=new Pc({canvas:i,antialias:!1,powerPreference:"high-performance",depth:!1});t.toneMapping=Vn,t.outputColorSpace=an,t.autoClear=!1,t.info.autoReset=!1;let n=matchMedia("(pointer: coarse)").matches,s=e.level??(n?1:2),r=wh[s],a={"sky-soft.webp":91,"sky-sharp.webp":84,"sky-clear.webp":45,"leaf-shade.webp":33,"sand-col.webp":131,"sand-nrm.webp":202,"sand-lit.webp":233,"nut-col.webp":184,"nut-nrm.webp":293,"sand03-nrm.webp":71,"sand03-col.webp":96,"grains.glb":20,"nut.glb":68,"life.glb":290,"veg.glb":726,"nut-hair.bin":75},c=Object.values(a).reduce(($,te)=>$+te),o=0,l=()=>e.progress?.(Math.min(1,o/c)),u=async $=>{let te=await fetch(i_+$);if(!te.ok)throw Error($+" "+te.status);let Se=te.body.getReader(),Ne=[],ke=0,dt=0;for(;;){let{done:Ue,value:ht}=await Se.read();if(Ue)break;Ne.push(ht),ke+=ht.length;let mt=Math.min(a[$]||0,ke/1024);o+=mt-dt,dt=mt,l()}return o+=(a[$]||0)-dt,l(),new Blob(Ne)},p=async($,te={})=>{let Se=await createImageBitmap(await u($),{imageOrientation:te.flip?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),Ne=new Wt(Se);return Ne.colorSpace=Qt,Ne.flipY=!1,Ne.anisotropy=te.an||1,te.rep?Ne.wrapS=Ne.wrapT=Tn:te.round&&(Ne.wrapS=Tn),te.flat&&(Ne.generateMipmaps=!1,Ne.minFilter=Ct),Ne.needsUpdate=!0,Ne},f=new Dc().setMeshoptDecoder(Kd),m=async $=>{let te=await f.parseAsync(await(await u($)).arrayBuffer(),""),Se={};return te.scene.updateMatrixWorld(!0),te.scene.traverse(Ne=>{if(Ne.isMesh){let ke=Ne.geometry.clone();for(let dt in ke.attributes){let Ue=ke.attributes[dt];if(dt==="position"||dt==="normal"){let ht=new Float32Array(Ue.count*3),mt=ye();for(let ft=0;ft<Ue.count;ft++)mt.fromBufferAttribute(Ue,ft),dt==="position"?mt.applyMatrix4(Ne.matrixWorld):mt.transformDirection(Ne.matrixWorld),mt.toArray(ht,ft*3);ke.setAttribute(dt,new gt(ht,3))}}Se[Ne.name||Ne.parent.name]=ke}}),Se},[x,M,v,g,y,T,w,P,S,d,b,N,I,O,U,L]=await Promise.all([p("sky-soft.webp",{flip:1,flat:1,round:1}),p("sky-sharp.webp",{flip:1,flat:1,round:1}),p("sky-clear.webp",{flip:1,round:1}),p("leaf-shade.webp",{flip:1,flat:1}),p("sand-col.webp",{rep:1,an:8,flip:1}),p("sand-nrm.webp",{rep:1,an:8,flip:1}),p("sand-lit.webp",{rep:1,an:8,flip:1}),p("nut-col.webp",{an:4,round:1}),p("nut-nrm.webp",{an:4,round:1}),p("sand03-nrm.webp",{rep:1,an:8,flip:1}),p("sand03-col.webp",{rep:1,an:8,flip:1}),m("grains.glb"),m("nut.glb"),m("life.glb"),m("veg.glb"),u("nut-hair.bin").then($=>$.arrayBuffer())]),G=ye(...Bi.sun).normalize(),K=()=>new Be(0,-99,0,.1),Y={uSun:{value:G},uSunC:{value:ye(...Bi.sunC)},uSH:{value:Bi.sh.map($=>ye(...$))},uCam:{value:ye()},uTime:{value:0},uGap:{value:3},uNut:{value:new Be(0,9,0,6.5)},uNutS:{value:new Be},uEnv:{value:x},uSharp:{value:M},uLeaf:{value:g},uLeafO:{value:new Be(0,0,1,0)},uShadow:{value:null},uShM:{value:new We},uShT:{value:new Be},uFar:{value:null},uFarM:{value:new We},uFarT:{value:new Be},uVP:{value:new We},uOcc:{value:[K(),K(),K()]},uPush:{value:0},uGrow:{value:1},uAmb:{value:ye(1,1,1)},uMood:{value:new Be},uFire:{value:new Be},uDigO:{value:new tt},uWet:{value:new Be(0,-99,0,1)},uSpot:{value:new Be(0,0,1,1)},uPit:{value:0},uDig:{value:null},uBang:{value:0},uLeafK:{value:1},uPx:{value:.02},uLens:{value:new Be(38,900,.003,1)}},j=[],se=jd.replace("LOGMAX",Bi.log.toFixed(5)),Q=($,te,Se={},Ne={},ke={})=>{let dt=new yn({uniforms:{...Y,...Se},vertexShader:se+$,fragmentShader:`#define FRAG
`+se+te,defines:{SHN:r.shn,SHR:r.r.toFixed(2),SHADOWS:1,...ke},...Ne});return j.push(dt),dt},ue=($,te,Se,Ne,ke,dt,Ue={})=>{let ht=new Lt($,te);return ht.frustumCulled=!1,ke.add(ht),Ne&&(ht.userData.d=new yn({uniforms:te.uniforms,vertexShader:se+Se,fragmentShader:Yd,defines:{DEPTH:1,...Ue},side:xt}),dt.push(ht)),ht},pe=new St().setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3)),xe=new ei,Ee=new Lt(pe),ce=new pi;Ee.frustumCulled=!1,xe.add(Ee);let be=new Map,Re=($,te,Se,Ne={})=>{let ke=be.get($);ke||be.set($,ke=new yn({vertexShader:ih,fragmentShader:$,uniforms:te,defines:Ne,depthTest:!1,depthWrite:!1})),ke.uniforms=te,Ee.material=ke,t.setRenderTarget(Se),t.render(xe,ce)},Pe=()=>r,Me=await up({U:Y,LIGHT:Bi,LEVELS:wh,L:Pe,opt:e,maps:{sCol:y,sNrm:T,sLit:w,nCol:P,nNrm:S,meso:e.meso===!1?null:[d,b]},models:{grains:N,nutG:I,life:O},hairB:L,mat:Q,add:ue}),Ie=await _p({gl:t,U:Y,L:r,add:ue,mat:Q,veg:U,blitTo:Re,maps:{sky:v,sandN:d,sandC:b}}),Xe=Wp({U:Y,L:Pe,near:Me,far:Ie,mat:Q,add:ue}),Ge=Kp({U:Y,mat:Q,add:ue,scene:Me.scene,casters:Me.casters,opt:e}),He=Yp({gl:t,blitTo:Re}),Ye=new pi(-1,1,1,-1,1,90),ze=new We().makeTranslation(.5,.5,.5).multiply(new We().makeScale(.5,.5,.5)),lt,st,ut=$=>{let te=new kn($,$,Cn);return te.compareFunction=xa,te.minFilter=te.magFilter=Ct,new Xt($,$,{depthTexture:te,minFilter:It,magFilter:It})},ct=$=>{$?.depthTexture?.dispose(),$?.dispose()},rt=($,te,Se,Ne,ke,dt)=>{Ye.left=Ye.bottom=-Ne,Ye.right=Ye.top=Ne,Ye.near=1,Ye.far=ke*2,Ye.position.copy(Se).addScaledVector(G,ke),Ye.up.set(0,1,0),Ye.lookAt(Se),Ye.updateMatrixWorld(),Ye.updateProjectionMatrix(),Y.uVP.value.multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse),te.multiplyMatrices(ze,Y.uVP.value);let Ue=Y.uShadow.value,ht=Y.uFar.value;Y.uShadow.value=Y.uFar.value=null,t.setRenderTarget($),t.clear();for(let{scene:mt,casters:ft}of dt){let Dt=ft.map(Bt=>Bt.material),wn=mt.children.map(Bt=>Bt.visible);mt.children.forEach(Bt=>{Bt.visible=Bt.visible&&!!Bt.userData.d}),ft.forEach(Bt=>{Bt.material=Bt.userData.d}),t.render(mt,Ye),ft.forEach((Bt,Pn)=>{Bt.material=Dt[Pn]}),mt.children.forEach((Bt,Pn)=>{Bt.visible=wn[Pn]})}Y.uShadow.value=Ue,Y.uFar.value=ht},pt=()=>{ct(lt),ct(st),lt=ut(r.sm),st=ut(r.far?4096:2048),Ie.spread(null,!0),Ie.birds.visible=!1,rt(st,Y.uFarM.value,ye(-5e3,0,-6600),17500,3e4,[Ie]),Ie.birds.visible=!0,Ie.reset(),Y.uFar.value=st.depthTexture,Y.uShadow.value=lt.depthTexture;let $=35e3/st.width;Y.uFarT.value.set(1/st.width,4e-4,$*1.2,0)},oe=new Zt(34,1,4,600),Oe=Y.uLens.value,Ke={x:0,y:0,tx:0,ty:0},H=($,te,Se)=>new yn({vertexShader:ih,fragmentShader:$,uniforms:te,defines:Se||{},depthTest:!1,depthWrite:!1}),q={uC:{value:null},uD:{value:null},uB:{value:null},uG:{value:null},uPx:{value:new tt},uDof:{value:Oe},uZ:{value:new tt(4,600)},uHor:{value:.3},uInf:{value:0},uExp:{value:Bi.exp},uSeed:{value:0},uCut:{value:2.2},uBack:{value:new We},uKeep:{value:ye(0,0,0)},uSand:{value:null},uSCol:{value:y},uSNrm:{value:T},uSLit:{value:w},uHeap:{value:null},uPill2:{value:new Be(0,0,1,1)},uGl:{value:ye(0,1,0)},uCss:{value:new tt},uTm:{value:0},uDive:{value:new Be},uTone:{value:ye()}};q.uHeap.value=He.heapT;let ee=H(rp,q),ne=H(ap,q,{TAPS:r.taps}),re=H(op,q),ve=H(cp,q),Te=H(lp,q),Ae=H(Oc,q),C=H(Oc.replace("//GLASS//",Jp),q,{GLASS:1}),h=H(Oc.replace("//GLASS//",Np),q,{DIVE:1}),_=($,te,Se,Ne,ke)=>{q.uC.value=te,q.uPx.value.set(Ne,ke),Ee.material=$,t.setRenderTarget(Se),t.render(xe,ce)},A,E,F,k,B,V=0,W=0,ie=($,te,Se={})=>new Xt($,te,{type:$t,depthBuffer:!1,...Se}),D=($=innerWidth,te=innerHeight,Se=Math.min(devicePixelRatio,r.dpr))=>(t.setPixelRatio(Se),t.setSize($,te,!1),V=Math.round($*Se),W=Math.round(te*Se),[A,E,F,k,B].forEach(ct),A=ie(V,W,{samples:r.ms,depthBuffer:!0,depthTexture:new kn(V,W,Cn)}),E=ie(V,W),F=ie(V>>1,W>>1),k=ie(V>>1,W>>1),B=ie(V>>3,W>>3),Me.layout($<te?"ph":"pc"),He.size($,te),q.uCss.value.set($,te),[$,te]),J=[innerWidth,innerHeight],z={},X=qp({U:Y,near:Me,far:Ie,tale:Xe,cap:Ge,mouse:Ke,film:z,opt:e});Object.assign(z,{level:0,tris:0,gl:t,mouse:Ke,LIGHT:Bi,U:Y,P:q,cam:oe,near:Me,far:Ie,tale:Xe,cap:Ge,pane:He,shot:X,T:Th});let ae=new We,me=new We,_e=($,te,Se)=>(oe.aspect=te/Se,oe.fov=$.fov,oe.near=$.near,oe.far=$.far,oe.position.copy($.pos),oe.quaternion.copy($.q),oe.updateMatrixWorld(),oe.updateProjectionMatrix(),oe.projectionMatrix.elements[8]=-$.sx,oe.projectionMatrix.elements[9]=-$.sy,oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),oe),he=($,te,Se={})=>{$=Ze($,0,Th.END);let[Ne,ke]=J;Y.uTime.value=te;let dt=Se.dp??Th.pace($)/60;dt&&(_e(X($-dt,te-1/60,Ne,ke),Ne,ke),me.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse));let Ue=X($,te,Ne,ke,!0);_e(Ue,Ne,ke),Y.uCam.value.copy(oe.position),Y.uLeafK.value=Ue.pano,Ie.I.uSink.value=Ue.near_?.8:0,Y.uPx.value=2*Math.tan(oe.fov*Math.PI/360)/W,Oe.set(Ue.focus,Ue.lens*W*(Ne<ke?.85:1),Ue.near<5&&Ue.far<1e4?.0045:Ue.soft??.0045,W*(Ue.blur??.03)),q.uZ.value.set(Ue.near,Ue.far),q.uInf.value=Ue.isle>0?1:0,q.uSeed.value=te*60%97,q.uHor.value=.5-.5*oe.projectionMatrix.elements[9],q.uExp.value=Bi.exp*(Ue.exp??1),t.info.reset(),Ue.isle&&Ie.update($,te,oe),Me.scene.visible=Ue.near_,Me.frame(Ue,oe);let ht=z.end?.set;if(ht){let ft=Ue.deep?ht.scene:Me.scene;Ge.body.parent!==ft&&ft.add(Ge.body,Ge.dust),Ue.deep&&z.end.frame(oe)}{let ft=[];Ue.isle&&ft.push(Ie),Ue.near_&&ft.push(Me),Ue.deep&&ft.push({scene:ht.scene,casters:[...ht.casters,Ge.body]}),rt(lt,Y.uShM.value,Ue.shC,Ue.shR,Ue.shD,ft);let Dt=2*Ue.shR/r.sm;Y.uShT.value.set(1/r.sm,6e-4,Dt*3.2,0)}t.setRenderTarget(A),t.clear(),Ue.isle&&t.render(Ie.scene,oe),Ue.near_&&t.render(Me.scene,oe),Ue.deep&&t.render(ht.scene,oe),z.tris=t.info.render.triangles,q.uD.value=A.depthTexture;let mt=A.texture;dt&&Ue.shut&&(ae.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse).invert(),q.uBack.value.multiplyMatrices(me,ae),q.uKeep.value.set(Ue.keep?Ue.keep[0]:-1,Ue.keep?Ue.keep[1]:-1,Ue.shut),_(Te,mt,E,1/V,1/W),mt=E.texture),_(ee,mt,F,1/V,1/W),_(ne,F.texture,k,2/V,2/W),_(re,k.texture,F,2/V,2/W),_(ve,mt,B,.055*W/V,.055),q.uB.value=F.texture,q.uG.value=B.texture;{let ft=He.run($,Ue.pill,Se.sim??2)||He.heaps;q.uSand.value=He.tex,q.uTm.value=He.U.uGo.value.w*1.6,Ue.pill&&q.uPill2.value.set(Ue.pill[0],ke-Ue.pill[1],Ue.pill[2],Ue.pill[3]),q.uGl.value.set($<40?Math.max(0,$-36.95):0,1,$>38.6&&$<48.5?we(38.8,39.5,$)*(1-we(40.6,43.4,$)):0);let Dt=z.end?.dive($);Dt&&(q.uDive.value.set(Dt[0],Dt[1],0,te),$<89?q.uTone.value.set(.105,.27,.235):q.uTone.value.set(...s_([.105,.27,.235],[.01,.04,.05],we(90.4,91,$)))),_(Dt?h:ft?C:Ae,mt,null,1/V,1/W)}},Fe=$=>{s=$,r=wh[$],j.forEach(te=>{te.defines.SHN=r.shn,te.defines.SHR=r.r.toFixed(2),te.needsUpdate=!0}),ne.defines.TAPS=r.taps,ne.needsUpdate=!0,Me.amount(),Xe.amount(),pt(),z.size(...J)};return Object.defineProperty(z,"level",{get:()=>s}),Object.assign(z,{frame:he,size:($,te,Se)=>{J=D($,te,Se)},setLevel:Fe}),Me.amount(),Xe.amount(),pt(),J=D(),z.warm=($,te=[])=>{let Se=[];for(let[Ne,ke]of $){t.setRenderTarget(A),Se.push(t.compileAsync(Ne,oe));let dt=ke.map(Ue=>Ue.material);ke.forEach(Ue=>{Ue.material=Ue.userData.d}),t.setRenderTarget(lt),Se.push(t.compileAsync(Ne,Ye)),ke.forEach((Ue,ht)=>{Ue.material=dt[ht]})}for(let[Ne,ke]of te)Ee.material=Ne,t.setRenderTarget(ke),Se.push(t.compileAsync(xe,ce));return t.setRenderTarget(null),Promise.all(Se)},await z.warm([[Ie.scene,Ie.casters],[Me.scene,Me.casters]],[[ee,A],[ne,A],[re,A],[ve,A],[Te,A],[Ae,null],[C,null]]),z.later=async()=>{let[$,te]=await Promise.all([m("props.glb"),m("reef.glb")]);z.end=Hp({U:Y,L:Pe,mat:Q,add:ue,far:Ie,cap:Ge,reef:te,camp:$.camp,opt:e}),z.acts=um({U:Y,L:Pe,mat:Q,add:ue,near:Me,far:Ie,tale:Xe,cap:Ge,props:{...$,crabg:U.crabg},maps:{sCol:y,sNrm:T,sLit:w}});let Se=z.end.set;await z.warm([[Me.scene,Me.casters],[Se.scene,[...Se.casters]]],[[h,null]])},z}var s_=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),Th={FROM:22,TO:30,END:100,pace:i=>i<8?1.45:i<16?.8:i<22?5.4:i<30?0:i<33?1.8:i<37?1.6:0};var _i=[[10,.55],[16,.55],[22,.75],[30,.7],[33,.5],[37,.45],[40,.9],[46,1.7],[54,1.15],[60,1.15],[66,1.15],[72,1.15],[78,1.2],[84,1.8],[91,2.2],[100,0]],Ah=_i.reduce((i,e)=>i+e[1],0)+1,Xc=24,fm=i=>{for(let e=0;e<_i.length-1;e++){if(i<=_i[e][1])return Ce(_i[e][0],_i[e+1][0],i/_i[e][1]);i-=_i[e][1]}return 100},Eh=i=>{let e=0;for(let t=0;t<_i.length-1;t++){let[n,s]=_i[t],r=_i[t+1][0];if(i<=r)return e+s*Ze((i-n)/(r-n),0,1);e+=s}return e},Rh=[10,24,43.5,50.4,57.8,63.6,70,76,81.5,88.5,94,100],dm=i=>i<8?1.45:i<12?2.6:i<16?1.7:i<22?5.4:0,r_=i=>i<16?9:i<22?6:i<30?14:i<33?2:i<37?3.4:i<40?3:i<46?4.6:i<54?6:9,pm=(i,e,t)=>{let n=e-i;if(Math.abs(n)<1e-4)return e;let s=Math.max(1,Math.abs(n)/14),r=r_(n<0?i-.001:i)*(i>29.9&&i<33?1:s);return i+Ze(n*(1-Math.exp(-t*5)),-r*t,r*t)};function mm(i){let e=i.heapC,t=i.heapX,n=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),s=new Map,r=[],a=!1,c=0,o=!1,l=M=>{let v=M.getBoundingClientRect(),g=Math.ceil(v.width),y=new Int16Array(Math.max(0,g)).fill(-1);if(!g)return null;let T=getComputedStyle(M);if(M.matches(".btn, .chip")){let N=Math.min(v.height/2,parseFloat(T.borderRadius)||0);for(let I=0;I<g;I++){let O=Math.max(0,N-Math.min(I,g-I));y[I]=v.top+N-Math.sqrt(Math.max(0,N*N-O*O)),O>N*.55&&(y[I]=-1)}return{x:Math.round(v.left),out:y,max:7}}n.canvas.width=g,n.canvas.height=Math.ceil(v.height)+8,n.font=`${T.fontWeight} ${T.fontSize} ${T.fontFamily}`,n.letterSpacing=T.letterSpacing;let w=n.measureText("\u041D"),P=document.createRange(),S=document.createTreeWalker(M,4);for(let N;N=S.nextNode();)for(let I of N.data.matchAll(/\S+/g)){P.setStart(N,I.index),P.setEnd(N,I.index+I[0].length);let O=P.getBoundingClientRect();n.fillText(I[0],O.left-v.left,O.top-v.top+(O.height-w.fontBoundingBoxAscent-w.fontBoundingBoxDescent)/2+w.fontBoundingBoxAscent)}let d=n.getImageData(0,0,g,n.canvas.height).data,b=n.canvas.height;for(let N=0;N<g;N++)for(let I=0;I<b;I++)if(d[(I*g+N)*4+3]>120){y[N]=v.top+I;break}return{x:Math.round(v.left),out:y,max:Ze(parseFloat(T.fontSize)*.15,5,13)}},u=M=>{let v=l(M);if(!v)return null;let{out:g,max:y}=v,T=g.length,w=new Float32Array(T),P=v.x*.37+(g[T>>1]||0),S=0,d=new Float32Array(T);for(let b=0;b<T;b++)S=g[b]>0&&(b===0||Math.abs(g[b]-g[b-1])<2)?S+1:0,d[b]=S;S=0;for(let b=T-1;b>=0;b--)S=g[b]>0&&(b===T-1||Math.abs(g[b]-g[b+1])<2)?S+1:0,d[b]=Math.min(d[b],S);for(let b=0;b<T;b++)w[b]=Math.min(d[b]*.62,y*Ze((Ut((b+P)*.031,P)-.3)*1.7,0,1)*(.72+.5*Ut((b+P)*.23,3))+(d[b]>3?.8:0));return{...v,h:w,k:0,to:1}};return{set:M=>{for(let v of s.keys())M.includes(v)||(s.delete(v),a=!0);for(let v of M)if(!s.has(v)){let g=u(v);g&&s.set(v,g),a=!0}},tick:(M,v)=>{c=v;let g=a||r.length>0;for(let y of s.values())v>0&&y.to&&(y.to=Math.max(0,1-v)),Math.abs(y.to-y.k)>.004?(y.k+=(y.to-y.k)*(1-Math.exp(-M*(y.to?5:9))),g=!0):y.k=y.to;if(i.heaps=[...s.values()].some(y=>y.k>.01)||r.length>0,!!g){if(!i.heaps&&!o){a=!1;return}t.clearRect(0,0,e.width,e.height),t.fillStyle="#fff";for(let y of s.values())if(y.k>.01){t.beginPath();for(let T=0;T<y.h.length;T++){let w=y.h[T]*y.k;w>.4&&t.rect(y.x+T,y.out[T]-w,1.4,w+2.5)}t.fill()}for(let y=r.length-1;y>=0;y--){let T=r[y];if(T.vy+=1500*M,T.vx*=.985,T.x+=T.vx*M,T.y+=T.vy*M,T.y>e.height){r.splice(y,1);continue}t.fillRect(T.x-T.r,T.y-T.r,T.r*2,T.r*2.4)}i.heapT.needsUpdate=!0,a=!1,o=i.heaps}},drop:M=>{let v=s.get(M);if(!(!v||!v.to)){v.to=0;for(let g=0;g<v.h.length;g+=1)v.h[g]>1.2&&Math.random()<.5&&r.push({x:v.x+g,y:v.out[g]-Math.random()*v.h[g],vx:(Math.random()-.5)*46,vy:-Math.random()*40,r:.9+Math.random()*1.5})}},clear:()=>{s.clear(),r.length=0,a=!0},all:s}}function gm(){let i,e,t={},n=!1,s=0,r=(m,x)=>{let M=i.createBuffer(1,m*i.sampleRate,i.sampleRate),v=M.getChannelData(0),g=0;for(let y=0;y<v.length;y++){let T=Math.random()*2-1;g=x?g*.985+T*.12:T,v[y]=g}return M},a=(m,x,M,v=.7)=>{let g=i.createBufferSource(),y=i.createBiquadFilter(),T=i.createGain();return g.buffer=m,g.loop=!0,g.start(0,Math.random()*2),y.type=x,y.frequency.value=M,y.Q.value=v,T.gain.value=0,g.connect(y).connect(T).connect(e),{f:y,g:T.gain}},c=()=>{i=new AudioContext;let m=i.createBiquadFilter();e=i.createGain(),e.gain.value=0,m.type="lowpass",m.frequency.value=18e3,e.connect(m).connect(i.destination),t.lp=m.frequency;let x=t.white=r(4),M=t.brown=r(5,1);t.surf=a(M,"lowpass",620),t.foam=a(x,"bandpass",2600,.5),t.leaf=a(x,"highpass",5200),t.sand=a(x,"bandpass",6400,.9),t.rain=a(x,"bandpass",3800,.35),t.deep=a(M,"lowpass",180)},o=(m,x,M,v="bandpass",g=0)=>{let y=i.createBufferSource(),T=i.createBiquadFilter(),w=i.createGain(),P=i.currentTime+g;y.buffer=t.white,T.type=v,T.frequency.value=m,T.Q.value=1.2,w.gain.setValueAtTime(M,P),w.gain.exponentialRampToValueAtTime(5e-4,P+x),y.connect(T).connect(w).connect(e),y.start(P,Math.random()*3,x+.05)},l=()=>{let m=i.createOscillator(),x=i.createGain(),M=i.currentTime;m.frequency.setValueAtTime(92,M),m.frequency.exponentialRampToValueAtTime(34,M+.22),x.gain.setValueAtTime(.9,M),x.gain.exponentialRampToValueAtTime(.001,M+.42),m.connect(x).connect(e),m.start(M),m.stop(M+.45),o(900,.35,.5,"lowpass"),o(4200,.9,.16,"bandpass",.05)};return{toggle:()=>(i||c(),n=!n,i.resume(),e.gain.setTargetAtTime(n?.55:0,i.currentTime,.15),n),tick:(m,x,M)=>{let v=m<s,g=s;if(s=m,!n)return;let y=i.currentTime,T=(b,N)=>b.setTargetAtTime(N,y,.12),w=m<8?.8-m*.05:m<30?.28:m<84?.22:m<91?.1:.5,P=.55+.45*Math.sin(x*.62),S=we(84.6,85.6,m)*(1-we(90.6,91.4,m)),d=m>22.2&&m<30?.35:1;if(T(t.surf.g,w*(.5+.5*P)),T(t.foam.g,w*.1*P*P),T(t.leaf.g,(m>5&&m<22?.05+.07*Math.max(0,Math.sin(x*.9)):m<84?.012:.004)*d),T(t.sand.g,Ze(M,0,1)*.16),T(t.rain.g,we(78.6,79.6,m)*(1-we(82.8,84,m))*.3),T(t.deep.g,S*.9),T(t.lp,S>.3?520:m>22.2&&m<30?2600:18e3),!v){for(let b=12.5;b<16;b+=.32)g<b&&m>=b&&o(1500+Math.random()*2600,.05,.35);g<30.12&&m>=30.12&&m<33&&l(),m>79&&m<83.5&&Math.random()<.25&&o(900+Math.random()*1600,.04,.05),m>91&&Math.random()<.05&&o(1800+Math.random()*2500,.03,.1)}},rest:m=>{i&&n&&e.gain.setTargetAtTime(m?0:.55,i.currentTime,.4)},get on(){return n}}}function vm(i){let s=Math.min(3,devicePixelRatio||1),r=i.getContext("2d"),a=vn(5),c=[],o=[];i.width=300*s,i.height=144*s;let l=66,u=(v,g)=>{let y=Math.max(0,Math.abs(v-150)-150+37);return Math.hypot(y,g-37)<32};for(let v=0;v<9e3;v++){let g=a()*300,y=a()*74;u(g,y)&&c.push([g,y+l,.9+a()*1.3,["#e9cfa2","#d8b684","#f6ead2","#b98d5c","#6d5138","#f0ddb9"][a()*6|0],74-y+9*Math.abs(g/300-.5)*2+5*(Ut(g*.05,3)-.5)])}c.sort((v,g)=>v[4]-g[4]);let p=0,f=0,m=!0,x=performance.now(),M=v=>{if(!m)return;requestAnimationFrame(M);let g=Math.min(.05,(v-x)/1e3);x=v,f+=(p-f)*(1-Math.exp(-g*10)),r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,300,144);let y=Math.round(c.length*f);for(let w=0;w<y;w++){let P=c[w];r.fillStyle=P[3],r.fillRect(P[0]-P[2]/2,P[1]-P[2]/2,P[2],P[2])}if(f<.985)for(let w=0;w<5;w++)o.push([300/2+(a()-.5)*7,-4,.9+a()*1.1,90+a()*60,(a()-.5)*14]);let T=l+74-5-64*f;for(let w=o.length-1;w>=0;w--){let P=o[w];if(P[3]+=620*g,P[1]+=P[3]*g,P[0]+=P[4]*g,P[1]>T){o.splice(w,1);continue}r.fillStyle=w%5?"#d8b684":"#8a6a49",r.fillRect(P[0],P[1],P[2],P[2]*1.7)}r.strokeStyle="#1d140b",r.lineWidth=2.5,r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.save(),r.beginPath(),r.rect(0,0,300,144),r.rect(300/2-13,l-3,26,8),r.clip("evenodd"),r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.stroke(),r.restore()};return requestAnimationFrame(M),{set:v=>{p=v},get full(){return f>.97},stop:()=>{m=!1}}}var Sn=document.documentElement,Xn=i=>document.querySelector(i),Ca=i=>[...document.querySelectorAll(i)],xm=()=>location.hash.match(/^#t-([\d.]+)/),bm=(i,e)=>{try{if(e===void 0)return localStorage.getItem(i);localStorage.setItem(i,e)}catch{}return null},a_=matchMedia("(prefers-reduced-motion: reduce)").matches,Kc=Xn("#film"),Mi=Xn("#hero"),ym=matchMedia("(pointer: coarse)").matches;history.scrollRestoration="manual";var Pa=Ca("[data-p]").map(i=>{let[e,t]=i.dataset.p.split(",").map(Number);return{el:i,a:e,b:t,on:null,heap:Ca("[data-heap]").filter(n=>i.contains(n))}}),Ia=(i,e=0)=>{if(Sn.dataset.why)return;Sn.dataset.why=i,Sn.classList.add("still"),Sn.classList.remove("wet","dark","grab","held"),Mi.style.height="";let t=Pa.map(({el:s},r)=>{let a=r?document.createElement("div"):Xn(".shot"),c=r?"s"+r:"still";return s.inert=!1,r&&(a.className="shot",a.append(s),Mi.append(a)),a.insertAdjacentHTML("afterbegin",`<picture aria-hidden="true"><source media="(max-aspect-ratio: 1/1)" srcset="${c}-ph.webp"><img ${r?'loading="lazy"':""} decoding="async" src="${c}-pc.webp" alt=""></picture>`),a}),n=()=>Sn.classList.toggle("dark",t.some((s,r)=>{let a=s.getBoundingClientRect();return r>6&&a.top<36&&a.bottom>36}));addEventListener("scroll",n,{passive:!0}),n(),e>47&&t[Pa.findLastIndex(s=>s.a<=e)].scrollIntoView()},Ch=gm(),_m=Xn("#snd");_m.onclick=()=>{let i=Ch.toggle();_m.setAttribute("aria-pressed",i)};if(a_)Ia("calm");else if(!document.createElement("canvas").getContext("webgl2"))Ia("webgl2");else{Mi.style.height=Ah*100+"vh";let i=vm(Xn("#load canvas"));hm(Kc,{progress:i.set}).then(e=>o_(e,i)).catch(e=>{console.error(e),Ia("error")})}async function o_(i,e){let t=0,n=0,s=0,r=!0,a=0,c=0,o=!1,l=0,u=!1,p=Xn("#fps"),f={n:0,s:0},m=mm(i.pane),x=Xn("header .btn"),M=Xn("#labels"),v=Xn(".shot"),g=()=>(Mi.offsetHeight-v.offsetHeight)/(Ah-1),y=()=>{let oe=xm();return oe?Ze(+oe[1],0,100):fm(Math.max(0,scrollY-Mi.offsetTop)/g())},T=oe=>scrollTo({top:Mi.offsetTop+Eh(oe)*g(),behavior:"instant"}),w=xm(),P=bm("atoll-seen");w?s=+w[1]:scrollY<innerHeight*.5?(T(Xc),o=!0,s=P?16.6:0,bm("atoll-seen",1)):s=y();let S=()=>{o&&s<19.4&&(s=19.4)};addEventListener("wheel",S,{passive:!0}),addEventListener("touchmove",S,{passive:!0}),addEventListener("keydown",oe=>{["Escape"," ","ArrowDown","PageDown","End","Enter"].includes(oe.key)&&S()}),addEventListener("click",oe=>{oe.target.closest("a, button")||S()});let d=null,b=!1,N=0,I=0,O=0,U=oe=>Mi.offsetTop+Eh(oe)*g(),L=oe=>{if(O=0,w||!r)return;let Oe=U(100),Ke=Rh.findLast(q=>q<s-.6)??10,H=Rh.find(q=>q>s+.6);d=scrollY>Oe+40?{src:oe,a:100}:o?{src:oe,a:10,b:Xc}:{src:oe,a:Ke,b:H},d.lo=U(d.a),d.hi=d.b?U(d.b):1e9},G=()=>{if(!d||!r)return;let oe=Ze(scrollY,d.lo,d.hi);Math.abs(oe-scrollY)<1.5||(scrollTo({top:oe,behavior:"instant"}),d.src==="touch"&&!b&&!Sn.style.overflowY&&(Sn.style.overflowY="hidden",setTimeout(()=>{Sn.style.overflowY=""},90)))},K=oe=>{if(d){if(G(),!b&&oe-N>450){d=null;return}d.src==="wheel"&&(Math.abs(s-d.a)<.2||Math.abs(s-d.b)<.2)&&(O||=oe,oe-O>350&&L("wheel"))}};addEventListener("touchstart",()=>{b=!0,N=performance.now(),L("touch")},{passive:!0});for(let oe of["touchend","touchcancel"])addEventListener(oe,Oe=>{b=Oe.touches.length>0,N=performance.now()},{passive:!0});addEventListener("wheel",oe=>{if(oe.ctrlKey)return;let Oe=performance.now();(!d||Oe-I>250)&&L("wheel"),I=N=Oe},{passive:!0}),addEventListener("keydown",()=>{d=null}),addEventListener("scroll",()=>{N=performance.now(),G()},{passive:!0});let Y={pc:[["pet",-6.2,4.3,-7.4,5.9,-1],["clock",-.2,4.3,.5,5.9,1],["weather",6.2,4.3,7,5.9,1],["music",.8,-4.3,1.8,-5.9,1]],ph:[["pet",-4.4,7.4,-3.9,8.7,1],["clock",2,7.4,2.6,8.7,1],["weather",6.3,2,7,-8.8,-1],["music",-4.2,-7.4,-3.6,-8.8,1]]},j=new le,se=Xn("#labels svg"),Q=Object.fromEntries(Ca("#labels span").map(oe=>[oe.dataset.k,oe])),ue=Object.fromEntries(Ca("#labels path").map(oe=>[oe.dataset.k,oe])),pe=oe=>{let Oe=oe>49.1&&oe<53.8;if(M.classList.toggle("on",Oe),!Oe)return;let Ke=innerWidth,H=v.clientHeight,q=(ee,ne)=>(j.set(ee,ne,0).applyMatrix4(i.cap.C.uCap.value).project(i.cam),[(j.x+1)/2*Ke,(1-j.y)/2*H]);se.setAttribute("viewBox",`0 0 ${Ke} ${H}`);for(let[ee,ne,re,ve,Te,Ae]of Y[Ke<H?"ph":"pc"]){let[C,h]=q(ne,re),[_,A]=q(ve,Te),E=Q[ee].offsetWidth,F=Ae<0?_-E-20:_+20;ue[ee].setAttribute("d",`M${C} ${h}L${_} ${A}h${Ae*14}`),Q[ee].style.transform=`translate(${F}px,${A}px) translateY(-50%)`}},xe=new ra,Ee=oe=>{let Oe=Kc.getBoundingClientRect();j.set((oe.clientX-Oe.left)/Oe.width*2-1,1-(oe.clientY-Oe.top)/Oe.height*2,.5);let Ke=i.cam.position.clone();return j.unproject(i.cam),xe.ray.origin.copy(Ke),xe.ray.direction.copy(j.sub(Ke).normalize()),xe.ray},ce=()=>i.cap.body.visible&&s>46.2,be=null,Re=null,Pe=(oe,Oe)=>{Re&&s>38.4&&s<46.7&&i.pane.on&&(i.pane.brush.push([Re[0],Re[1],oe,Oe,ym?30:34]),i.pane.brush.length>40&&i.pane.brush.shift(),l=1),Re=[oe,Oe]};v.addEventListener("pointerdown",oe=>{if(oe.target.closest("a, button"))return;if(Re=[oe.clientX,oe.clientY],i.end?.tap(Ee(oe),s)){navigator.vibrate?.(12);return}if(!ce())return;let Oe=i.cap.hit(Ee(oe));Oe&&(i.cap.grab(Oe),be=oe.pointerId,Sn.classList.add("held"),oe.pointerType==="mouse"&&oe.preventDefault())}),addEventListener("pointermove",oe=>{let Oe=oe.pointerType==="mouse";if(Oe&&(i.mouse.tx=oe.clientX/innerWidth*2-1,i.mouse.ty=oe.clientY/innerHeight*2-1),be===oe.pointerId){let Ke=i.cap.hit(Ee(oe),!0);Ke&&i.cap.move(Ke)}else Oe&&(Pe(oe.clientX,oe.clientY),ce()?Sn.classList.toggle("grab",!!i.cap.hit(Ee(oe))):Sn.classList.remove("grab"))},{passive:!0});for(let oe of["pointerup","pointercancel"])addEventListener(oe,Oe=>{be===Oe.pointerId&&(be=null,i.cap.drop(t),Sn.classList.remove("held"))});v.addEventListener("touchmove",oe=>{if(be!==null)oe.preventDefault();else{let Oe=oe.touches[0];Pe(Oe.clientX,Oe.clientY)}},{passive:!1}),addEventListener("touchend",()=>{Re=null},{passive:!0}),addEventListener("deviceorientation",oe=>{oe.gamma!=null&&ym&&(i.mouse.tx=Ze(oe.gamma/28,-1,1),i.mouse.ty=Ze((oe.beta-45)/40,-1,1),i.tilt=i.mouse.tx)},{passive:!0});for(let oe of Pa)for(let Oe of oe.heap)for(let Ke of["pointerenter","pointerdown","focus"])Oe.addEventListener(Ke,()=>m.drop(Oe));x.addEventListener("pointerenter",()=>m.drop(x));let Me=Xn("#mark"),[Ie,Xe]=Me.children,Ge=oe=>{let Oe=oe>98&&i.end;if(Me.classList.toggle("on",!!Oe),!Oe)return;let Ke=innerWidth,H=v.clientHeight,q=i.end.ring(oe,Ke,H),ee=we(98.6,99.7,oe),ne=q.w*Ce(1,.8,ee),re=Ce(q.h,ne*67/155,ee),ve=ne*14/155,Te=(Ae,C)=>{for(let h in C)Ae.setAttribute(h,C[h])};Me.setAttribute("viewBox",`0 0 ${Ke} ${H}`),Te(Ie,{x:q.x-ne/2+ve/2,y:q.y-re/2+ve/2,width:ne-ve,height:re-ve,rx:(re-ve)/2,"stroke-width":ve*Ce(.45,1,ee),fill:`rgba(6,17,28,${we(99.2,99.7,oe)})`}),Te(Xe,{cx:Ce(q.fx,q.x-ne*27/155,ee),cy:q.y,r:ne*14/155*Ce(.25,1,ee)}),Me.style.opacity=we(98.1,99,oe),Kc.style.opacity=1-.72*we(98.7,99.8,oe)},He=oe=>{let Oe=[];for(let Ke of Pa){let H=oe>=Ke.a&&oe<Ke.b;H!==Ke.on&&(Ke.on=H,Ke.el.classList.toggle("on",H),Ke.el.inert=!H),H&&oe>45&&oe<84&&Oe.push(...Ke.heap)}oe>43&&oe<84&&Oe.push(x),m.set(Oe),pe(oe),Sn.classList.toggle("dark",oe>85.9),Sn.classList.toggle("wet",oe>79&&oe<84),Ge(oe)},Ye={hit:!1},ze=(oe,Oe)=>{m.tick(oe,we(79,81.5,s)),i.cap.step(oe),i.end?.tick(oe),i.frame(s,t,Oe===void 0?{}:{dp:Oe}),He(s);let Ke=s>39&&s<46.7&&i.pane.on?.5:0;l+=(Math.max(Ke,s>37&&s<38.6?1:0)-l)*Math.min(1,oe*4),Ch.tick(s,t,l);let H=s>30.12&&s<33;H&&!Ye.hit&&Oe>0&&navigator.vibrate?.(28),Ye.hit=H},lt=oe=>{if(!r)return;requestAnimationFrame(lt);let Oe=(oe-n)/1e3,Ke=Math.min(.1,Oe);if(n=oe,document.hidden)return;K(oe);let H=Mi.getBoundingClientRect().bottom<0;if(H!==u&&(u=H,Ch.rest(H)),H){o=!1,s=y();return}t+=Ke;let q=s;o?(s+=dm(s)*Ke,s>=22&&(o=!1,s=22)):s=pm(s,y(),Ke);let ee=i.mouse;if(ee.x+=(ee.tx-ee.x)*(1-Math.exp(-Ke*3)),ee.y+=(ee.ty-ee.y)*(1-Math.exp(-Ke*3)),ze(Ke,s-q),f.n++,f.s+=Oe,f.s>.8){let ne=f.n/f.s;f.n=f.s=0,location.hash.includes("fps")&&(p.hidden=!1,p.textContent=`${ne.toFixed(0)} \u043A/\u0441, ${(i.tris/1e6).toFixed(2)} \u043C\u043B\u043D \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432, \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E ${i.level+1} \u0438\u0437 3, p ${s.toFixed(1)}`),c++,a=ne<47?a+1:0,a>=3&&c>3&&(a=c=0,i.level?i.setLevel(i.level-1):ne<20&&!location.hash.includes("fps")&&(r=!1,Ia("slow",s)))}};document.addEventListener("visibilitychange",()=>{n=performance.now()});let st=innerWidth,ut=innerHeight;addEventListener("resize",()=>{(innerWidth!==st||Math.abs(innerHeight-ut)>130)&&(st=innerWidth,ut=innerHeight,i.size(st,v.clientHeight),m.clear())}),Kc.addEventListener("webglcontextlost",oe=>{oe.preventDefault(),r=!1,Ia("lost",s)}),Ca('a[href^="#"]').forEach(oe=>oe.addEventListener("click",Oe=>{let Ke=Xn(oe.getAttribute("href"));Ke&&(Oe.preventDefault(),d=null,Ke===Mi||Ke.contains(Mi)?T(Xc):Ke.scrollIntoView({behavior:"smooth"}))}));let ct=i.later().catch(oe=>console.error(oe));w&&await ct,window.__film=Object.assign(i,{stop:()=>{r=!1},step:ze,dress:He,hp:m,caps:Pa}),Object.defineProperty(i,"p",{get:()=>s,set:oe=>{s=oe}}),i.frame(s,0),He(s);let rt=()=>{Sn.classList.add("ready"),w||document.getElementById(location.hash.slice(1))?.scrollIntoView(),setTimeout(()=>e.stop(),700),location.hash.includes("stop")||requestAnimationFrame(oe=>{n=oe,lt(oe)})},pt=()=>e.full||w?rt():requestAnimationFrame(pt);e.set(1),pt()}})();
