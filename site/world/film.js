/* three.js, MIT, threejs.org */
(()=>{var Af=0,Ol=1,Ef=2;var fa=1,Rf=2,fr=3,$n=0,bn=1,vt=2,Ms=0,dr=1,Bl=2,zl=3,kl=4,Ss=5;var ws=100,Cf=101,Pf=102,If=103,Lf=104,Df=200,Ho=201,Ff=202,Nf=203,Gl=204,da=205,Uf=206,Of=207,Bf=208,zf=209,kf=210,Gf=211,Vf=212,Hf=213,qf=214,bo=0,yo=1,_o=2,vi=3,Mo=4,So=5,wo=6,To=7,Vl=0,Wf=1,Xf=2,Qn=0,Hl=1,ql=2,Wl=3,Xl=4,Kl=5,jl=6,Yl=7,wl="attached",Kf="detached",Jl=300,Ki=301,rs=302,pa=303,ma=304,On=1e3,vn=1001,Xs=1002,Ot=1003,pr=1004;var ga=1005;var Ft=1006,qo=1007;var mn=1008;var yn=1009,Zl=1010,$l=1011,mr=1012,Wo=1013,Gn=1014,rn=1015,un=1016,Xo=1017,Ko=1018,Ts=1020,Ql=35902,eu=35899,tu=1021,nu=1022,An=1023,xi=1026,Ti=1027,gr=1028,jo=1029,as=1030,Yo=1031;var Jo=1033,va=33776,xa=33777,ba=33778,ya=33779,Zo=35840,$o=35841,Qo=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37488,rc=37489,_a=37490,ac=37491,oc=37808,cc=37809,lc=37810,uc=37811,hc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,vc=37818,xc=37819,bc=37820,yc=37821,_c=36492,Mc=36494,Sc=36495,wc=36283,Tc=36284,Ma=36285,Ac=36286;var vs=2300,xs=2301,vo=2302,Tl=2303,Al=2400,El=2401,Rl=2402,jf=2500;var iu=0,Sa=1,vr=2,Yf=3200;var Ec=0,Jf=1,hn="",cn="srgb",xn="srgb-linear",qr="linear",Ut="srgb";var xo=7680;var Zf=519,$f=512,Qf=513,ed=514,wa=515,td=516,nd=517,su=518,ru=519,au=35044,ou=35048;var cu="300 es",Yn=2e3,Ks=2001;function wm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tm.Float16Array=Float16Array);function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=js("canvas");return i.style.display="block",i}var Fh={},Ys=null;function Wr(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function sd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=sd(i);let e="THREE."+i.shift();if(Ys)Ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=sd(i);let e="THREE."+i.shift();if(Ys)Ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in Fh||(Fh[e]=!0,tt(...i))}function rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ad={[bo]:bo,[_o]:wo,[Mo]:Mo,[vi]:So,[yo]:yo,[wo]:_o,[To]:To,[So]:vi},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,Vr=Math.PI/180,bs=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function lu(i,e){return(i%e+e)%e}function Em(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rm(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function Cm(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function Pm(i,e=1){return e-Math.abs(lu(i,e*2)-e)}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fm(i,e){return i+Math.random()*(e-i)}function Nm(i){return i*(.5-Math.random())}function Um(i){i!==void 0&&(Nh=i);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(i){return i*Vr}function Bm(i){return i*bs}function zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function km(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gm(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(c*u,o*d,o*f,c*l);break;case"YZY":i.set(o*f,c*u,o*d,c*l);break;case"ZXZ":i.set(o*d,o*f,c*u,c*l);break;case"XZX":i.set(c*u,o*x,o*m,c*l);break;case"YXY":i.set(o*m,c*u,o*x,c*l);break;case"ZYZ":i.set(o*x,o*m,c*u,c*l);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Cc={DEG2RAD:Vr,RAD2DEG:bs,generateUUID:Ai,clamp:Tt,euclideanModulo:lu,mapLinear:Em,inverseLerp:Rm,lerp:Hr,damp:Cm,pingpong:Pm,smoothstep:Im,smootherstep:Lm,randInt:Dm,randFloat:Fm,randFloatSpread:Nm,seededRandom:Um,degToRad:Om,radToDeg:Bm,isPowerOfTwo:zm,ceilPowerOfTwo:km,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:Gm,normalize:hu,denormalize:uu},nt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],M=r[a+3];if(d!==M||o!==f||l!==m||u!==x){let v=o*f+l*m+u*x+d*M;v<0&&(f=-f,m=-m,x=-x,M=-M,v=-v);let g=1-c;if(v<.9995){let y=Math.acos(v),S=Math.sin(y);g=Math.sin(g*y)/S,c=Math.sin(c*y)/S,o=o*g+f*c,l=l*g+m*c,u=u*g+x*c,d=d*g+M*c}else{o=o*g+f*c,l=l*g+m*c,u=u*g+x*c,d=d*g+M*c;let y=1/Math.sqrt(o*o+l*l+u*u+d*d);o*=y,l*=y,u*=y,d*=y}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return e[t]=c*x+u*d+o*m-l*f,e[t+1]=o*x+u*f+l*d-c*m,e[t+2]=l*x+u*m+c*f-o*d,e[t+3]=u*x-c*d-o*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),d=c(r/2),f=o(n/2),m=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"YXZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"ZXY":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"ZYX":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"YZX":this._x=f*u*d+l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d-f*m*x;break;case"XZY":this._x=f*u*d-l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d+f*m*x;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],d=t[10],f=n+c+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-o)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>c&&n>d){let m=2*Math.sqrt(1+n-c-d);this._w=(u-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(c>d){let m=2*Math.sqrt(1+c-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+u)/m}else{let m=2*Math.sqrt(1+d-n-c);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(o+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ce=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),d=2*(r*n-a*t);return this.x=t+o*l+a*d-c*u,this.y=n+o*u+c*l-r*d,this.z=s+o*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new ce,Uh=new gt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],d=n[7],f=n[2],m=n[5],x=n[8],M=s[0],v=s[3],g=s[6],y=s[1],S=s[4],w=s[7],R=s[2],T=s[5],p=s[8];return r[0]=a*M+c*y+o*R,r[3]=a*v+c*S+o*T,r[6]=a*g+c*w+o*p,r[1]=l*M+u*y+d*R,r[4]=l*v+u*S+d*T,r[7]=l*g+u*w+d*p,r[2]=f*M+m*y+x*R,r[5]=f*v+m*S+x*T,r[8]=f*g+m*w+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=u*a-c*l,f=c*o-u*r,m=l*r-a*o,x=t*d+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=d*M,e[1]=(s*l-u*n)*M,e[2]=(c*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*o)*M,e[5]=(s*r-c*t)*M,e[6]=m*M,e[7]=(n*o-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new at,Oh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var wt=Vm();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=js("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(el(s[a].image)):r.push(el(s[a]))}else r=el(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var qm=0,tl=new ce,nn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vn,s=vn,r=Ft,a=mn,c=An,o=yn,l=i.DEFAULT_ANISOTROPY,u=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ai(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Jl;nn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],d=o[8],f=o[1],m=o[5],x=o[9],M=o[2],v=o[6],g=o[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(x+v)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,w=(m+1)/2,R=(g+1)/2,T=(u+f)/4,p=(d+M)/4,b=(x+v)/4;return S>w&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=p/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((v-x)*(v-x)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(v-x)/y,this.y=(d-M)/y,this.z=(f-u)/y,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Be(0,0,e,t),this.scissorTest=!1,this.viewport=new Be(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,d,f,m,x,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,d,f,m,x,M,v)}set(e,t,n,s,r,a,c,o,l,u,d,f,m,x,M,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=o,g[2]=l,g[6]=u,g[10]=d,g[14]=f,g[3]=m,g[7]=x,g[11]=M,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*d,x=c*u,M=c*d;t[0]=o*u,t[4]=-o*d,t[8]=l,t[1]=m+x*l,t[5]=f-M*l,t[9]=-c*o,t[2]=M-f*l,t[6]=x+m*l,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,m=o*d,x=l*u,M=l*d;t[0]=f+M*c,t[4]=x*c-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-c,t[2]=m*c-x,t[6]=M+f*c,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,m=o*d,x=l*u,M=l*d;t[0]=f-M*c,t[4]=-a*d,t[8]=x+m*c,t[1]=m+x*c,t[5]=a*u,t[9]=M-f*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,m=a*d,x=c*u,M=c*d;t[0]=o*u,t[4]=x*l-m,t[8]=f*l+M,t[1]=o*d,t[5]=M*l+f,t[9]=m*l-x,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,m=a*l,x=c*o,M=c*l;t[0]=o*u,t[4]=M-f*d,t[8]=x*d+m,t[1]=d,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=m*d+x,t[10]=f-M*d}else if(e.order==="XZY"){let f=a*o,m=a*l,x=c*o,M=c*l;t[0]=o*u,t[4]=-d,t[8]=l*u,t[1]=f*d+M,t[5]=a*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=c*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),$i.crossVectors(n,Vn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),$i.crossVectors(n,Vn)),$i.normalize(),ka.crossVectors(Vn,$i),s[0]=$i.x,s[4]=ka.x,s[8]=Vn.x,s[1]=$i.y,s[5]=ka.y,s[9]=Vn.y,s[2]=$i.z,s[6]=ka.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],d=n[5],f=n[9],m=n[13],x=n[2],M=n[6],v=n[10],g=n[14],y=n[3],S=n[7],w=n[11],R=n[15],T=s[0],p=s[4],b=s[8],O=s[12],F=s[1],B=s[5],H=s[9],N=s[13],k=s[2],j=s[6],J=s[10],Q=s[14],se=s[3],K=s[7],le=s[11],ve=s[15];return r[0]=a*T+c*F+o*k+l*se,r[4]=a*p+c*B+o*j+l*K,r[8]=a*b+c*H+o*J+l*le,r[12]=a*O+c*N+o*Q+l*ve,r[1]=u*T+d*F+f*k+m*se,r[5]=u*p+d*B+f*j+m*K,r[9]=u*b+d*H+f*J+m*le,r[13]=u*O+d*N+f*Q+m*ve,r[2]=x*T+M*F+v*k+g*se,r[6]=x*p+M*B+v*j+g*K,r[10]=x*b+M*H+v*J+g*le,r[14]=x*O+M*N+v*Q+g*ve,r[3]=y*T+S*F+w*k+R*se,r[7]=y*p+S*B+w*j+R*K,r[11]=y*b+S*H+w*J+R*le,r[15]=y*O+S*N+w*Q+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],d=e[6],f=e[10],m=e[14],x=e[3],M=e[7],v=e[11],g=e[15],y=o*m-l*f,S=c*m-l*d,w=c*f-o*d,R=a*m-l*u,T=a*f-o*u,p=a*d-c*u;return t*(M*y-v*S+g*w)-n*(x*y-v*R+g*T)+s*(x*S-M*R+g*p)-r*(x*w-M*T+v*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=e[9],f=e[10],m=e[11],x=e[12],M=e[13],v=e[14],g=e[15],y=t*c-n*a,S=t*o-s*a,w=t*l-r*a,R=n*o-s*c,T=n*l-r*c,p=s*l-r*o,b=u*M-d*x,O=u*v-f*x,F=u*g-m*x,B=d*v-f*M,H=d*g-m*M,N=f*g-m*v,k=y*N-S*H+w*B+R*F-T*O+p*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/k;return e[0]=(c*N-o*H+l*B)*j,e[1]=(s*H-n*N-r*B)*j,e[2]=(M*p-v*T+g*R)*j,e[3]=(f*T-d*p-m*R)*j,e[4]=(o*F-a*N-l*O)*j,e[5]=(t*N-s*F+r*O)*j,e[6]=(v*w-x*p-g*S)*j,e[7]=(u*p-f*w+m*S)*j,e[8]=(a*H-c*F+l*b)*j,e[9]=(n*F-t*H-r*b)*j,e[10]=(x*T-M*w+g*y)*j,e[11]=(d*w-u*T-m*y)*j,e[12]=(c*O-a*B-o*b)*j,e[13]=(t*B-n*O+s*b)*j,e[14]=(M*S-x*R-v*y)*j,e[15]=(u*R-d*S+f*y)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,d=c+c,f=r*l,m=r*u,x=r*d,M=a*u,v=a*d,g=c*d,y=o*l,S=o*u,w=o*d,R=n.x,T=n.y,p=n.z;return s[0]=(1-(M+g))*R,s[1]=(m+w)*R,s[2]=(x-S)*R,s[3]=0,s[4]=(m-w)*T,s[5]=(1-(f+g))*T,s[6]=(v+y)*T,s[7]=0,s[8]=(x+S)*p,s[9]=(v-y)*p,s[10]=(1-(f+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),c=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,u=1/c,d=1/o;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=Yn,o=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),x,M;if(o)x=r/(a-r),M=a*r/(a-r);else if(c===Yn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(c===Ks)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Yn,o=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),x,M;if(o)x=1/(a-r),M=a/(a-r);else if(c===Yn)x=-2/(a-r),M=-(a+r)/(a-r);else if(c===Ks)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new ce,si=new Ve,Wm=new ce(0,0,0),Xm=new ce(1,1,1),$i=new ce,ka=new ce,Vn=new ce,zh=new Ve,kh=new gt,Xt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Km=0,Gh=new ce,Ds=new gt,Fi=new Ve,Ga=new ce,Lr=new ce,jm=new ce,Ym=new gt,Vh=new ce(1,0,0),Hh=new ce(0,1,0),qh=new ce(0,0,1),Wh={type:"added"},Jm={type:"removed"},Fs={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,sl=!0,$t=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ce,t=new Xt,n=new gt,s=new ce(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new at}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Lr,Ga,this.up):Fi.lookAt(Ga,Lr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let d=o[l];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=e}};$t.DEFAULT_UP=new ce(0,1,0);var li=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),g=this._getHandJoint(l,M);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},fs={h:0,s:0,l:0};function rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=lu(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return wt.workingToColorSpace(wn.copy(this),e),Math.round(Tt(wn.r*255,0,255))*65536+Math.round(Tt(wn.g*255,0,255))*256+Math.round(Tt(wn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let d=a-c;switch(l=u<=.5?d/(a+c):d/(2-a-c),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=cn){wt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(fs),ri.s===0&&(ri.h=fs.h),fs.s===0&&(fs.h=ri.h);let n=Hr(ri.h,fs.h,t),s=Hr(ri.s,fs.s,t),r=Hr(ri.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ut;ut.NAMES=od;var ui=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new ce,Ni=new ce,al=new ce,Ui=new ce,Ns=new ce,Us=new ce,Xh=new ce,ol=new ce,cl=new ce,ll=new ce,ul=new Be,hl=new Be,fl=new Be,Kr=class i{constructor(e=new ce,t=new ce,n=new ce){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Ni.subVectors(n,t),al.subVectors(e,t);let a=ai.dot(ai),c=ai.dot(Ni),o=ai.dot(al),l=Ni.dot(Ni),u=Ni.dot(al),d=a*l-c*c;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*o-c*u)*f,x=(a*u-c*o)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,Ui)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ui.x),o.addScaledVector(a,Ui.y),o.addScaledVector(c,Ui.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return ul.setScalar(0),hl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ni.subVectors(e,t),ai.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ai.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;Ns.subVectors(s,n),Us.subVectors(r,n),ol.subVectors(e,n);let o=Ns.dot(ol),l=Us.dot(ol);if(o<=0&&l<=0)return t.copy(n);cl.subVectors(e,s);let u=Ns.dot(cl),d=Us.dot(cl);if(u>=0&&d<=u)return t.copy(s);let f=o*d-u*l;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Ns,a);ll.subVectors(e,r);let m=Ns.dot(ll),x=Us.dot(ll);if(x>=0&&m<=x)return t.copy(r);let M=m*l-o*x;if(M<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(Us,c);let v=u*x-m*d;if(v<=0&&d-u>=0&&m-x>=0)return Xh.subVectors(r,s),c=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(Xh,c);let g=1/(v+M+f);return a=M*g,c=f*g,t.copy(n).addScaledVector(Ns,a).addScaledVector(Us,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new ce(1/0,1/0,1/0),t=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Dr),Ha.subVectors(this.max,Dr),Os.subVectors(e.a,Dr),Bs.subVectors(e.b,Dr),zs.subVectors(e.c,Dr),!dl($m,Os,Bs,zs,Ha)))return!1;Qi.subVectors(Bs,Os),es.subVectors(zs,Bs),ds.subVectors(Os,zs);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-ds.z,ds.y,Qi.z,0,-Qi.x,es.z,0,-es.x,ds.z,0,-ds.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-ds.y,ds.x,0];return dl(t,Os,Bs,zs,Ha)?(qa.crossVectors(Qi,es),t=[qa.x,qa.y,qa.z],dl(t,Os,Bs,zs,Ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],oi=new ce,Va=new qn,Os=new ce,Bs=new ce,zs=new ce,Qi=new ce,es=new ce,ds=new ce,Dr=new ce,Ha=new ce,qa=new ce,ps=new ce,$m=[1,0,0,0,1,0,0,0,1];function dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let c=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),o=e.dot(ps),l=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var an=new ce,Wa=new nt,Qm=0,pt=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.array)}};var Qs=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},e0=new qn,Fr=new ce,pl=new ce,Tn=class{constructor(e=new ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(pl)),this.expandByPoint(Fr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t0=0,jn=new Ve,ml=new $t,ks=new ce,Hn=new qn,Nr=new qn,pi=new ce,Xa=new ce,Ka=new ce,bt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wm(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,Hn.min),Ka.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Nr.setFromBufferAttribute(c),this.morphTargetsRelative?(Xa.addVectors(Hn.min,Nr.min),Ka.addVectors(Hn.max,Nr.max),Hn.expandByPoint(Xa),Hn.expandByPoint(Ka)):(Hn.expandByPoint(Nr.min),Hn.expandByPoint(Nr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)pi.fromBufferAttribute(c,l),o&&(ks.fromBufferAttribute(e,l),pi.add(ks)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)c[O]=new ce,o[O]=new ce;let u=new ce,d=new ce,f=new ce,m=new nt,x=new nt,M=new nt,v=new ce,g=new ce;function y(O,F,B){l[O]=l[F]=l[B]=1,u.fromBufferAttribute(n,O),d.fromBufferAttribute(n,F),f.fromBufferAttribute(n,B),m.fromBufferAttribute(r,O),x.fromBufferAttribute(r,F),M.fromBufferAttribute(r,B),d.sub(u),f.sub(u),x.sub(m),M.sub(m);let H=1/(x.x*M.y-M.x*x.y);isFinite(H)&&(v.copy(d).multiplyScalar(M.y).addScaledVector(f,-x.y).multiplyScalar(H),g.copy(f).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(H),c[O].add(v),c[F].add(v),c[B].add(v),o[O].add(g),o[F].add(g),o[B].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let O=0,F=S.length;O<F;++O){let B=S[O],H=B.start,N=B.count;for(let k=H,j=Math.min(e.count,H+N);k<j;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new ce,R=new ce,T=new ce,p=new ce;function b(O){T.fromBufferAttribute(s,O),p.copy(T);let F=c[O];w.copy(F),w.sub(T.multiplyScalar(T.dot(F))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),R.crossVectors(p,F);let H=R.dot(o[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,H)}for(let O=0,F=n.count;O<F;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new ce,r=new ce,a=new ce,c=new ce,o=new ce,l=new ce,u=new ce,d=new ce;if(e)for(let f=0,m=e.count;f<m;f+=3){let x=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),c.fromBufferAttribute(n,x),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,v),c.add(u),o.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,d=c.normalized,f=new l.constructor(o.length*u),m=0,x=0;for(let M=0,v=o.length;M<v;M++){c.isInterleavedBufferAttribute?m=o[M]*c.data.stride+c.offset:m=o[M]*u;for(let g=0;g<u;g++)f[x++]=l[m++]}return new pt(f,u,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,d=l.length;u<d;u++){let f=l[u],m=e(f,n);o.push(m)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var In=new ce,nr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.data.array)}},gl=new ce,n0=new ce,i0=new at,ci=class{constructor(e=new ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gl.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||i0.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},s0=0,Bn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=dr,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=da,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new ce,vl=new ce,ja=new ce,Ya=new ce,is=class{constructor(e=new ce,t=new ce(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),c=Ya.dot(this.direction),o=-Ya.dot(ja),l=Ya.lengthSq(),u=Math.abs(1-a*a),d,f,m,x;if(u>0)if(d=a*o-c,f=a*c-o,x=r*u,d>=0)if(f>=-x)if(f<=x){let M=1/u;d*=M,f*=M,m=d*(d+a*f+2*c)+f*(a*d+f+2*o)+l}else f=r,d=Math.max(0,-(a*f+c)),m=-d*d+f*(f+2*o)+l;else f=-r,d=Math.max(0,-(a*f+c)),m=-d*d+f*(f+2*o)+l;else f<=-x?(d=Math.max(0,-(-a*r+c)),f=d>0?-r:Math.min(Math.max(-r,-o),r),m=-d*d+f*(f+2*o)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-o),r),m=f*(f+2*o)+l):(d=Math.max(0,-(a*r+c)),f=d>0?r:Math.min(Math.max(-r,-o),r),m=-d*d+f*(f+2*o)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+c)),m=-d*d+f*(f+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(ja,f),m}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d):(c=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,d=e.x-a.x,f=e.y-a.y,m=e.z-a.z,x=t.x-a.x,M=t.y-a.y,v=t.z-a.z,g=n.x-a.x,y=n.y-a.y,S=n.z-a.z,w=Math.abs(o),R=Math.abs(l),T=Math.abs(u),p,b,O,F,B,H,N,k,j,J,Q,se;if(w>=R&&w>=T?(O=o,H=d,j=x,se=g,o>=0?(p=l,b=u,F=f,B=m,N=M,k=v,J=y,Q=S):(p=u,b=l,F=m,B=f,N=v,k=M,J=S,Q=y)):R>=T?(O=l,H=f,j=M,se=y,l>=0?(p=u,b=o,F=m,B=d,N=v,k=x,J=S,Q=g):(p=o,b=u,F=d,B=m,N=x,k=v,J=g,Q=S)):(O=u,H=m,j=v,se=S,u>=0?(p=o,b=l,F=d,B=f,N=x,k=M,J=g,Q=y):(p=l,b=o,F=f,B=d,N=M,k=x,J=y,Q=g)),O===0)return null;let K=p/O,le=b/O,ve=1/O,de=F-K*H,we=B-le*H,oe=N-K*j,xe=k-le*j,Me=J-K*se,Ce=Q-le*se,Se=Me*xe-Ce*oe,De=de*Ce-we*Me,He=oe*we-xe*de;if(s){if(Se<0||De<0||He<0)return null}else if((Se<0||De<0||He<0)&&(Se>0||De>0||He>0))return null;let Le=Se+De+He;if(Le===0)return null;let Pe=ve*(Se*H+De*j+He*se);return(Le>0?Pe<0:Pe>0)?null:this.at(Pe/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jh=new Ve,ms=new is,Ja=new Tn,Yh=new ce,Za=new ce,$a=new ce,Qa=new ce,Jh=new ce,Zh=new ce,$h=new ce,eo=new nt,to=new nt,no=new nt,xl=new Be,io=new Be,Qh=new ce,so=new ce,zt=class extends $t{constructor(e=new bt,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){io.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=o[l];d!==0&&(xl.fromBufferAttribute(a[l],t),c?io.addScaledVector(xl,d):io.addScaledVector(xl.sub(n),d))}n.add(io)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Ja.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ja,Yh)===null||ms.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),ms.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){let v=f[x],g=a[v.materialIndex],y=Math.max(v.start,m.start),S=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let w=y,R=S;w<R;w+=3){let T=c.getX(w),p=c.getX(w+1),b=c.getX(w+2);s=ro(this,g,e,n,l,u,d,T,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let v=x,g=M;v<g;v+=3){let y=c.getX(v),S=c.getX(v+1),w=c.getX(v+2);s=ro(this,a,e,n,l,u,d,y,S,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,M=f.length;x<M;x++){let v=f[x],g=a[v.materialIndex],y=Math.max(v.start,m.start),S=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let w=y,R=S;w<R;w+=3){let T=w,p=w+1,b=w+2;s=ro(this,g,e,n,l,u,d,T,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let v=x,g=M;v<g;v+=3){let y=v,S=v+1,w=v+2;s=ro(this,a,e,n,l,u,d,y,S,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function r0(i,e,t,n,s,r,a,c){let o;if(e.side===bn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===$n,c),o===null)return null;so.copy(c),so.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(so);return l<t.near||l>t.far?null:{distance:l,point:so.clone(),object:i}}function ro(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,Za),i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,Qa);let u=r0(i,e,t,n,Za,$a,Qa,Qh);if(u){let d=new ce;Kr.getBarycoord(Qh,Za,$a,Qa,d),s&&(i.getVertexAttribute("uv",c,eo),i.getVertexAttribute("uv",o,to),i.getVertexAttribute("uv",l,no),u.uv=new nt().addScaledVector(eo,d.x).addScaledVector(to,d.y).addScaledVector(no,d.z)),r&&(i.getVertexAttribute("uv1",c,eo),i.getVertexAttribute("uv1",o,to),i.getVertexAttribute("uv1",l,no),u.uv1=new nt().addScaledVector(eo,d.x).addScaledVector(to,d.y).addScaledVector(no,d.z)),a&&(i.getVertexAttribute("normal",c,Jh),i.getVertexAttribute("normal",o,Zh),i.getVertexAttribute("normal",l,$h),u.normal=new ce().addScaledVector(Jh,d.x).addScaledVector(Zh,d.y).addScaledVector($h,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:c,b:o,c:l,normal:new ce,materialIndex:0};Kr.getNormal(Za,$a,Qa,f.normal),u.face=f,u.barycoord=d}return u}var Ur=new Be,ef=new Be,tf=new Be,nf=new Be,Or=new Be,ao=new ce,bl=new Tn,sf=new Ve,yl=new is,jr=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ao),this.boundingBox.expandByPoint(ao)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ao),this.boundingSphere.expandByPoint(ao)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(s),e.ray.intersectsSphere(bl)!==!1&&(sf.copy(s).invert(),yl.copy(e.ray).applyMatrix4(sf),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Or.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Or),n.x=Or.x,n.y=Or.y,n.z=Or.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Be,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ef.fromBufferAttribute(s.attributes.skinIndex,e),tf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ur.copy(t),t.set(0,0,0,0)):(Ur.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=tf.getComponent(r);if(a!==0){let c=ef.getComponent(r);nf.copy(Ur).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(nf,a)}}return t.isVector4&&(t.w=Ur.w),t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends nn{constructor(e=null,t=1,n=1,s,r,a,c,o,l=Ot,u=Ot,d,f){super(null,a,c,o,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new Ve,a0=new Ve,Yr=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:a0;rf.multiplyMatrices(c,t[r]),rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,An,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(tt("Skeleton: No bone found with UUID:",r),a=new ir),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Kt=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new Ve,af=new Ve,oo=[],of=new qn,o0=new Ve,Br=new zt,zr=new Tn,Jr=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),of.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),zr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),af.multiplyMatrices(n,Gs),Br.matrixWorld=af,Br.raycast(e,oo);for(let a=0,c=oo.length;a<c;a++){let o=oo[a];o.instanceId=r,o.object=this,t.push(o)}oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(s*this.count),s,this.count,gr,rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Tn,c0=new nt(.5,.5),co=new ce,_i=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],d=r[5],f=r[6],m=r[7],x=r[8],M=r[9],v=r[10],g=r[11],y=r[12],S=r[13],w=r[14],R=r[15];if(s[0].setComponents(l-a,m-u,g-x,R-y).normalize(),s[1].setComponents(l+a,m+u,g+x,R+y).normalize(),s[2].setComponents(l+c,m+d,g+M,R+S).normalize(),s[3].setComponents(l-c,m-d,g-M,R-S).normalize(),n)s[4].setComponents(o,f,v,w).normalize(),s[5].setComponents(l-o,m-f,g-v,R-w).normalize();else if(s[4].setComponents(l-o,m-f,g-v,R-w).normalize(),t===Yn)s[5].setComponents(l+o,m+f,g+v,R+w).normalize();else if(t===Ks)s[5].setComponents(o,f,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=c0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new Ve,Co=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sr=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Po=new ce,Io=new ce,lf=new Ve,kr=new is,lo=new Tn,_l=new ce,uf=new ce,ys=class extends $t{constructor(e=new bt,t=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Po.fromBufferAttribute(t,s-1),Io.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Io);e.setAttribute("lineDistance",new mt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;lf.copy(s).invert(),kr.copy(e.ray).applyMatrix4(lf);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let M=m,v=x-1;M<v;M+=l){let g=u.getX(M),y=u.getX(M+1),S=uo(this,e,kr,o,g,y,M);S&&t.push(S)}if(this.isLineLoop){let M=u.getX(x-1),v=u.getX(m),g=uo(this,e,kr,o,M,v,x-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let M=m,v=x-1;M<v;M+=l){let g=uo(this,e,kr,o,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){let M=uo(this,e,kr,o,x-1,m,x-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function uo(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(Po.fromBufferAttribute(c,s),Io.fromBufferAttribute(c,r),t.distanceSqToSegment(Po,Io,_l,uf)>n)return;_l.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_l);if(!(l<e.near||l>e.far))return{distance:l,point:uf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new ce,ff=new ce,Zr=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(ff);e.setAttribute("lineDistance",new mt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$r=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new Ve,Cl=new is,ho=new Tn,fo=new ce,zn=class extends $t{constructor(e=new bt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;df.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(df);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=f,M=m;x<M;x++){let v=l.getX(x);fo.fromBufferAttribute(d,v),pf(fo,v,o,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,M=m;x<M;x++)fo.fromBufferAttribute(d,x),pf(fo,x,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function pf(i,e,t,n,s,r,a){let c=Cl.distanceSqToPoint(i);if(c<t){let o=new ce;Cl.closestPointToPoint(i,o),o.applyMatrix4(n);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends nn{constructor(e=[],t=Ki,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fi=class extends nn{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends nn{constructor(e,t,n=Gn,s,r,a,c=Ot,o=Ot,l,u=xi,d=1){if(u!==xi&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends Zn{constructor(e,t=Gn,n=Ki,s,r,a=Ot,c=Ot,o,l=xi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ar=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],d=[],f=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function x(M,v,g,y,S,w,R,T,p,b,O){let F=w/p,B=R/b,H=w/2,N=R/2,k=T/2,j=p+1,J=b+1,Q=0,se=0,K=new ce;for(let le=0;le<J;le++){let ve=le*B-N;for(let de=0;de<j;de++){let we=de*F-H;K[M]=we*y,K[v]=ve*S,K[g]=k,l.push(K.x,K.y,K.z),K[M]=0,K[v]=0,K[g]=T>0?1:-1,u.push(K.x,K.y,K.z),d.push(de/p),d.push(1-le/b),Q+=1}}for(let le=0;le<b;le++)for(let ve=0;ve<p;ve++){let de=f+ve+j*le,we=f+ve+j*(le+1),oe=f+(ve+1)+j*(le+1),xe=f+(ve+1)+j*le;o.push(de,we,xe),o.push(we,oe,xe),se+=6}c.addGroup(m,se,O),m+=se,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var na=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,d=e/c,f=t/o,m=[],x=[],M=[],v=[];for(let g=0;g<u;g++){let y=g*f-a;for(let S=0;S<l;S++){let w=S*d-r;x.push(w,-y,0),M.push(0,0,1),v.push(S/c),v.push(1-g/o)}}for(let g=0;g<o;g++)for(let y=0;y<c;y++){let S=y+l*g,w=y+l*(g+1),R=y+1+l*(g+1),T=y+1+l*g;m.push(S,w,T),m.push(w,R,T)}this.setIndex(m),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mf(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function l0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var cd={clone:As,merge:En},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=l0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lo=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_s=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends _s{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Do=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function f0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[c+o]}return s}function d0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case El:r=e,c=2*t-n;break;case Rl:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case El:a=e,o=2*n-t;break;case Rl:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),M=x*x,v=M*x,g=-f*v+2*f*M-f*x,y=(1+f)*v+(-1.5-2*f)*M+(-.5+f)*x+1,S=(-1-m)*v+(1.5+m)*M+.5*x,w=m*v-m*M;for(let R=0;R!==c;++R)r[R]=g*a[u+R]+y*a[l+R]+S*a[o+R]+w*a[d+R];return r}},Uo=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==c;++f)r[f]=a[l+f]*d+a[o+f]*u;return r}},Oo=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bo=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),M=1-x;for(let v=0;v!==c;++v)r[v]=a[l+v]*M+a[o+v]*x;return r}let f=c*2,m=e-1;for(let x=0;x!==c;++x){let M=a[l+x],v=a[o+x],g=m*f+x*2,y=d[g],S=d[g+1],w=e*f+x*2,R=u[w],T=u[w+1],p=m0(n,t,y,R,s);r[x]=ld(p,M,S,T,v)}return r}};function ld(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function p0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function m0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=ld(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=p0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Gr(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Gr(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Gr(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){lt("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&Am(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let d=c*n,f=d-n,m=d+n;for(let x=0;x!==n;++x){let M=t[d+x];if(M!==t[f+x]||M!==t[m+x]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let d=c*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=xs;var Vi=class extends kn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=vs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="color";var Hi=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Hi.prototype.ValueTypeName="number";var zo=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)gt.slerpFlat(r,0,a,l-c,a,l,o);return r}},qi=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends kn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=vs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ss.prototype.ValueTypeName="vector";var sa=class{constructor(e="",t=-1,n=[],s=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(v0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=f0(o);o=gf(o,1,u),l=gf(l,1,u),!s&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new Hi(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function g0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return ss;case"color":return ia;case"quaternion":return qi;case"bool":case"boolean":return Vi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=g0(i.type);if(i.times===void 0){let n=[],s=[];d0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Gr(i.settings)&&(t.settings={inTangents:ns(i.settings.inTangents,Float32Array),outTangents:ns(i.settings.outTangents,Float32Array)}),t}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ko=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new ko,Si=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},Pl=class extends Error{constructor(e,t){super(e),this.response=t}},or=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=zi[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0,M=0,v=new ReadableStream({start(g){y();function y(){d.read().then(({done:S,value:w})=>{if(S)g.close();else{M+=w.byteLength;let R=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:m});for(let T=0,p=u.length;T<p;T++){let b=u[T];b.onProgress&&b.onProgress(R)}g.enqueue(w),y()}},S=>{g.error(S)})}}});return new Response(v)}else throw new Pl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(c),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{gi.add(`file:${e}`,l);let u=zi[e];delete zi[e];for(let d=0,f=u.length;d<f;d++){let m=u[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=zi[e];if(u===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let d=0,f=u.length;d<f;d++){let m=u[d];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vs=new WeakMap,Go=class extends Si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Vs.get(a);d===void 0&&(d=[],Vs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let c=js("img");function o(){u(),t&&t(this);let d=Vs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onLoad&&m.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),gi.remove(`image:${e}`);let f=Vs.get(this)||[];for(let m=0;m<f.length;m++){let x=f[m];x.onError&&x.onError(d)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var ra=class extends Si{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},cr=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ml=new Ve,yf=new ce,_f=new ce,lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},po=new ce,mo=new gt,mi=new ce,aa=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(po,mo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new ce,Mf=new nt,Sf=new nt,ln=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Il=class extends lr{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oa=class extends cr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ll=class extends lr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ca=class extends cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dl=class extends lr{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fn=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sl=new WeakMap,ua=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Sl.has(a)===!0?(s&&s(Sl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Sl.set(o,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=-90,qs=1,ur=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Hs,qs,e,t);s.layers=this.layers,this.add(s);let r=new ln(Hs,qs,e,t);r.layers=this.layers,this.add(r);let a=new ln(Hs,qs,e,t);a.layers=this.layers,this.add(a);let c=new ln(Hs,qs,e,t);c.layers=this.layers,this.add(c);let o=new ln(Hs,qs,e,t);o.layers=this.layers,this.add(o);let l=new ln(Hs,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vo=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",x0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",b0="[^"+du.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",pu),_0=/(WCOD+)?/.source.replace("WCOD",b0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),w0=new RegExp("^"+y0+_0+M0+S0+"$"),T0=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],Fl=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(e){let t=w0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(t.objectIndex)||go.includes(s)||go.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Fl;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);var wf=new Ve,ha=class{constructor(e,t,n=0,s=1/0){this.ray=new is(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(Tf),n}};function Tf(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)Nl(r[a],e,t,!0)}}var Ul=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ki=A0();function A0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function E0(i){Math.abs(i)>65504&&tt("DataUtils.toHalfFloat(): Value out of range."),i=Tt(i,-65504,65504),ki.floatView[0]=i;let e=ki.uint32View[0],t=e>>23&511;return ki.baseTable[t]+((e&8388607)>>ki.shiftTable[t])}function R0(i){let e=i>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[e]+(i&1023)]+ki.exponentTable[e],ki.floatView[0]}var hr=class{static toHalfFloat(e){return E0(e)}static fromHalfFloat(e){return R0(e)}};function mu(i,e,t,n){let s=C0(n);switch(t){case tu:return i*e;case gr:return i*e/s.components*s.byteLength;case jo:return i*e/s.components*s.byteLength;case as:return i*e*2/s.components*s.byteLength;case Yo:return i*e*2/s.components*s.byteLength;case nu:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Jo:return i*e*4/s.components*s.byteLength;case va:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Zo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case _a:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(i){switch(i){case yn:case Zl:return{byteLength:1,components:1};case mr:case $l:case un:return{byteLength:2,components:1};case Xo:case Ko:return{byteLength:2,components:4};case Gn:case Wo:case rn:return{byteLength:4,components:1};case Ql:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ld(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I0(i){let e=new WeakMap;function t(o,l){let u=o.array,d=o.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,d),o.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,u){let d=l.array,f=l.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,d);else{f.sort(s);let m=0;for(let x=1;x<f.length;x++){let M=f[m],v=f[x];v.start<=M.start+M.count+1?M.count=Math.max(M.count,v.start+v.count-M.start):(++m,f[m]=v)}f.length=m+1;for(let x=0,M=f.length;x<M;x++){let v=f[x];i.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ev=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gv=`float getShadowMask() {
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
}`,vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Bv=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Kv=`#define LAMBERT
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
}`,jv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:F0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:G0,begin_vertex:V0,beginnormal_vertex:H0,bsdfs:q0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:J0,color_fragment:Z0,color_pars_fragment:$0,color_pars_vertex:Q0,color_vertex:eg,common:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:cg,envmap_fragment:lg,envmap_common_pars_fragment:ug,envmap_pars_fragment:hg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:bg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:_g,lights_pars_begin:Mg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Eg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:qg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Kg,morphtarget_vertex:jg,normal_fragment_begin:Yg,normal_fragment_maps:Jg,normal_pars_fragment:Zg,normal_pars_vertex:$g,normal_vertex:Qg,normalmap_pars_fragment:ev,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:nv,clearcoat_pars_fragment:iv,iridescence_pars_fragment:sv,opaque_fragment:rv,packing:av,premultiplied_alpha_fragment:ov,project_vertex:cv,dithering_fragment:lv,dithering_pars_fragment:uv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:pv,shadowmap_vertex:mv,shadowmask_pars_fragment:gv,skinbase_vertex:vv,skinning_pars_vertex:xv,skinning_vertex:bv,skinnormal_vertex:yv,specularmap_fragment:_v,specularmap_pars_fragment:Mv,tonemapping_fragment:Sv,tonemapping_pars_fragment:wv,transmission_fragment:Tv,transmission_pars_fragment:Av,uv_pars_fragment:Ev,uv_pars_vertex:Rv,uv_vertex:Cv,worldpos_vertex:Pv,background_vert:Iv,background_frag:Lv,backgroundCube_vert:Dv,backgroundCube_frag:Fv,cube_vert:Nv,cube_frag:Uv,depth_vert:Ov,depth_frag:Bv,distance_vert:zv,distance_frag:kv,equirect_vert:Gv,equirect_frag:Vv,linedashed_vert:Hv,linedashed_frag:qv,meshbasic_vert:Wv,meshbasic_frag:Xv,meshlambert_vert:Kv,meshlambert_frag:jv,meshmatcap_vert:Yv,meshmatcap_frag:Jv,meshnormal_vert:Zv,meshnormal_frag:$v,meshphong_vert:Qv,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ax,shadow_vert:ox,shadow_frag:cx,sprite_vert:lx,sprite_frag:ux},Ra=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ms});r.uniforms.tEquirect.value=t;let a=new zt(s,r),c=t.minFilter;return t.minFilter===mn&&(t.minFilter=Ft),new ur(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new zt(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ki||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dc(i,e,t){return new Ra(i,{minFilter:mn,generateMipmaps:e,type:un,colorSpace:xn,depthBuffer:t})}function br(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:bn,blending:Ms,depthTest:!1,depthWrite:!1})}function hd(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fd(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hx=256,dd=256,fx=512,xu=class{constructor(e){this._cubeMapGenerator=new Lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ta(6/r),16),hx),c=Math.min(2*a,dd),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dc(a,!1,!1),n.texture.minFilter=Ft);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dx());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ki||e.mapping===rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ta(s),dd),fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dx(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ri={basic:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:En([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:En([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:En([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:En([Ge.points,Ge.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:En([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:En([Ge.common,Ge.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:En([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:En([Ge.sprite,Ge.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:En([Ge.common,Ge.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:En([Ge.lights,Ge.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ri.physical={uniforms:En([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Pc={r:0,b:0,g:0},px=new Ve,Dd=new at;Dd.set(-1,0,0,0,1,0,0,0,1);function mx(i,e,t,n,s,r){let a=new ut(0),c=s===!0?0:1,o,l,u=null,d=0,f=null,m=new WeakMap,x=null;function M(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let p=T.mapping;(p===Ki||p===rs||p===pa||p===ma)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=v(R):T=e.get(T)}return T}function v(R){let T=R.background,p=m.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(R,p));let b=R.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==b){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new xu(i)),p.renderTarget=x.fromTexture(T,b,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(R){let T=!1,p=M(R);p===null?S(a,c):p&&p.isColor&&(S(p,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,T){let p=M(T);p&&p.isCubeTexture?(l===void 0&&(l=new zt(new ar(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:As(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dd),l.material.toneMapped=wt.getTransfer(p.colorSpace)!==Ut,(u!==p||d!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new zt(new na(2,2),new Ln({name:"BackgroundMaterial",uniforms:As(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=wt.getTransfer(p.colorSpace)!==Ut,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,u=p,d=p.version,f=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function S(R,T){R.getRGB(Pc,fu(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,T,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),c=T,S(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,S(a,c)},render:g,addToRenderList:y,dispose:w}}function gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function c(B,H,N,k,j){let J=!1,Q=d(B,k,N,H);r!==Q&&(r=Q,l(r.object)),J=m(B,k,N,j),J&&x(B,k,N,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,w(B,H,N,k),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function o(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function d(B,H,N,k){let j=k.wireframe===!0,J=n[H.id];J===void 0&&(J={},n[H.id]=J);let Q=B.isInstancedMesh===!0?B.id:0,se=J[Q];se===void 0&&(se={},J[Q]=se);let K=se[N.id];K===void 0&&(K={},se[N.id]=K);let le=K[j];return le===void 0&&(le=f(o()),K[j]=le),le}function f(B){let H=[],N=[],k=[];for(let j=0;j<t;j++)H[j]=0,N[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:k,object:B,attributes:{},index:null}}function m(B,H,N,k){let j=r.attributes,J=H.attributes,Q=0,se=N.getAttributes();for(let K in se)if(se[K].location>=0){let ve=j[K],de=J[K];if(de===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(de=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(de=B.instanceColor)),ve===void 0||ve.attribute!==de||de&&ve.data!==de.data)return!0;Q++}return r.attributesNum!==Q||r.index!==k}function x(B,H,N,k){let j={},J=H.attributes,Q=0,se=N.getAttributes();for(let K in se)if(se[K].location>=0){let ve=J[K];ve===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(ve=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(ve=B.instanceColor));let de={};de.attribute=ve,ve&&ve.data&&(de.data=ve.data),j[K]=de,Q++}r.attributes=j,r.attributesNum=Q,r.index=k}function M(){let B=r.newAttributes;for(let H=0,N=B.length;H<N;H++)B[H]=0}function v(B){g(B,0)}function g(B,H){let N=r.newAttributes,k=r.enabledAttributes,j=r.attributeDivisors;N[B]=1,k[B]===0&&(i.enableVertexAttribArray(B),k[B]=1),j[B]!==H&&(i.vertexAttribDivisor(B,H),j[B]=H)}function y(){let B=r.newAttributes,H=r.enabledAttributes;for(let N=0,k=H.length;N<k;N++)H[N]!==B[N]&&(i.disableVertexAttribArray(N),H[N]=0)}function S(B,H,N,k,j,J,Q){Q===!0?i.vertexAttribIPointer(B,H,N,j,J):i.vertexAttribPointer(B,H,N,k,j,J)}function w(B,H,N,k){M();let j=k.attributes,J=N.getAttributes(),Q=H.defaultAttributeValues;for(let se in J){let K=J[se];if(K.location>=0){let le=j[se];if(le===void 0&&(se==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),se==="instanceColor"&&B.instanceColor&&(le=B.instanceColor)),le!==void 0){let ve=le.normalized,de=le.itemSize,we=e.get(le);if(we===void 0)continue;let oe=we.buffer,xe=we.type,Me=we.bytesPerElement,Ce=xe===i.INT||xe===i.UNSIGNED_INT||le.gpuType===Wo;if(le.isInterleavedBufferAttribute){let Se=le.data,De=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,He=le.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Le=0;Le<K.locationSize;Le++)g(K.location+Le,Se.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Le=0;Le<K.locationSize;Le++)v(K.location+Le);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Le=0;Le<K.locationSize;Le++)S(K.location+Le,de/K.locationSize,xe,ve,De*Me,(He+de/K.locationSize*Le)*Me,Ce)}else{if(le.isInstancedBufferAttribute){for(let Se=0;Se<K.locationSize;Se++)g(K.location+Se,le.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Se=0;Se<K.locationSize;Se++)v(K.location+Se);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Se=0;Se<K.locationSize;Se++)S(K.location+Se,de/K.locationSize,xe,ve,de*Me,de/K.locationSize*Se*Me,Ce)}}else if(Q!==void 0){let ve=Q[se];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(K.location,ve);break;case 3:i.vertexAttrib3fv(K.location,ve);break;case 4:i.vertexAttrib4fv(K.location,ve);break;default:i.vertexAttrib1fv(K.location,ve)}}}}y()}function R(){O();for(let B in n){let H=n[B];for(let N in H){let k=H[N];for(let j in k){let J=k[j];for(let Q in J)u(J[Q].object),delete J[Q];delete k[j]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let H=n[B.id];for(let N in H){let k=H[N];for(let j in k){let J=k[j];for(let Q in J)u(J[Q].object),delete J[Q];delete k[j]}}delete n[B.id]}function p(B){for(let H in n){let N=n[H];for(let k in N){let j=N[k];if(j[B.id]===void 0)continue;let J=j[B.id];for(let Q in J)u(J[Q].object),delete J[Q];delete j[B.id]}}}function b(B){for(let H in n){let N=n[H],k=B.isInstancedMesh===!0?B.id:0,j=N[k];if(j!==void 0){for(let J in j){let Q=j[J];for(let se in Q)u(Q[se].object),delete Q[se];delete j[J]}delete N[k],Object.keys(N).length===0&&delete n[H]}}}function O(){F(),a=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:O,resetDefaultState:F,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:v,disableUnusedAttributes:y}}function vx(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function xx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==An&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let b=p===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==yn&&p!==rn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(tt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:w,maxSamples:R,samples:T}}function bx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ci,c=new at,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let x=d.clippingPlanes,M=d.clipIntersection,v=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!v)r?u(null):l();else{let y=r?0:n,S=y*4,w=g.clippingState||null;o.value=w,w=u(x,f,S,m);for(let R=0;R!==S;++R)w[R]=t[R];g.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,x){let M=d!==null?d.length:0,v=null;if(M!==0){if(v=o.value,x!==!0||v===null){let g=m+M*4,y=f.matrixWorldInverse;c.getNormalMatrix(y),(v===null||v.length<g)&&(v=new Float32Array(g));for(let S=0,w=m;S!==M;++S,w+=4)a.copy(d[S]).applyMatrix4(y,c),a.normal.toArray(v,w),v[w+3]=a.constant}o.value=v,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}var pd=256,yx=3,_x=20,Fd=256,Nd=16,Mx=3,Sx=new ce,wx=new ut,Fc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=Sx}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,f=o.autoClearColor,m=o.autoClearDepth,x=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(wx));let v=new ur(n,s,u);return v.position.copy(c),v.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=m,o.autoClearStencil=x,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pd,Ta(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===rs?this._setSize(e.image.length===0?pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dc(e,!1,!1),n=Math.log2(e)-yx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nd);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-Mx)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(Fd*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fd}u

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
	`)}function Ax(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nd}},`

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
	`)}function Ex(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_x}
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
	`)}function Rx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===pa||m===ma)if(e.has(f)){let x=e.get(f).texture;return c(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let M=new Ra(x.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",l),c(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,x=m===pa||m===ma,M=m===Ki||m===rs;if(x||M){let v=t.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Fc(i)),v=x?n.fromEquirectangular(f,v):n.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{let y=f.image;return x&&y&&y.height>0||M&&y&&o(y)?(n===null&&(n=new Fc(i)),v=x?n.fromEquirectangular(f):n.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function c(f,m){return m===pa?f.mapping=Ki:m===ma&&(f.mapping=rs),f}function o(f){let m=0,x=6;for(let M=0;M<x;M++)f[M]!==void 0&&m++;return m===x}function l(f){let m=f.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Cx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(x){let M=x.attributes;for(let v in M)e.update(M[v],i.ARRAY_BUFFER)}function d(x){let M=x.index,v=x.attributes.position,g=0;if(v===void 0)return;let y=M!==null?M.count:v.count-1,S=v.count>=65535?er:Qs,w=new S(Math.ceil(y/3)*6,1),R=w.array;if(M!==null){let p=M.array;g=M.version;for(let b=0,O=0;b<y;b+=3){let F=p[b+0],B=p[b+1],H=p[b+2];R[O++]=F,R[O++]=B,R[O++]=B,R[O++]=H,R[O++]=H,R[O++]=F}}else{g=v.version;for(let p=0,b=0;p<y;p+=3){let O=p+0,F=p+1,B=p+2;R[b++]=O,R[b++]=F,R[b++]=F,R[b++]=B,R[b++]=B,R[b++]=O}}w.version=g;let T=r.get(x);T&&e.remove(T),r.set(x,w)}function f(x){let M=r.get(x);if(M){let v=x.index;v!==null&&M.version<v.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let M=s[x].deref();M!==void 0&&o(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:m}}function Ix(i,e,t){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let M=0;for(let v=0;v<m;v++)M+=f[v];t.update(M,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,e,t){let n=new WeakMap,s=new Be;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(c);if(f===void 0||f.count!==d){let O=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],S=0;m===!0&&(S=1),x===!0&&(S=2),M===!0&&(S=3);let w=c.attributes.position.count*S,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*R*4*d),p=new Xr(T,w,R,d);p.type=rn,p.needsUpdate=!0;let b=S*4;for(let F=0;F<d;F++){let B=v[F],H=g[F],N=y[F],k=w*R*4*F;for(let j=0;j<B.count;j++){let J=j*b;m===!0&&(s.fromBufferAttribute(B,j),T[k+J+0]=s.x,T[k+J+1]=s.y,T[k+J+2]=s.z,T[k+J+3]=0),x===!0&&(s.fromBufferAttribute(H,j),T[k+J+4]=s.x,T[k+J+5]=s.y,T[k+J+6]=s.z,T[k+J+7]=0),M===!0&&(s.fromBufferAttribute(N,j),T[k+J+8]=s.x,T[k+J+9]=s.y,T[k+J+10]=s.z,T[k+J+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new nt(w,R)},n.set(c,f),c.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let x=c.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fx(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var Nx={[Hl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function Ux(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new bt;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(u,d),m=new wi(-1,1,1,-1,0,1),x=null,M=null,v=!1,g,y=null,S=[],w=!1,R=performance.now();this.setSize=function(T,p){a.setSize(T,p),c!==null&&c.setSize(T,p),o!==null&&o.setSize(T,p);for(let b=0;b<S.length;b++){let O=S[b];O.setSize&&O.setSize(T,p)}},this.setEffects=function(T){S=T,w=S.length>0&&S[0].isRenderPass===!0;let p=a.width,b=a.height;S.length>0&&c===null&&(c=new sn(p,b,{type:un,depthBuffer:!1,stencilBuffer:!1}),o=new sn(p,b,{type:un,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&S.some(F=>F.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&l===null&&(l=new Zn(p,b),r===!0&&(l.format=Ti,l.type=Ts)),a.dispose(),a.depthTexture=O?l:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let F=0;F<S.length;F++){let B=S[F];B.setSize&&B.setSize(p,b),O&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(T,p){if(v||T.toneMapping===Qn&&S.length===0)return!1;if(y=p,p!==null){let b=p.width,O=p.height;(a.width!==b||a.height!==O)&&this.setSize(b,O)}return w===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=g,v=!0;let p=performance.now(),b=(p-R)/1e3;R=p;let O=a,F=c;for(let B=0;B<S.length;B++){let H=S[B];H.enabled!==!1&&(H.render(T,F,O,b),H.needsSwap!==!1&&(O=F,F=F===c?o:c))}if(x!==T.outputColorSpace||M!==T.toneMapping){x=T.outputColorSpace,M=T.toneMapping,d.defines={},wt.getTransfer(x)===Ut&&(d.defines.SRGB_TRANSFER="");let B=Nx[M];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(y),T.render(f,m),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ud=new nn,Od=new Zn(1,1),Bd=new ea(1),zd=new Xr,kd=new Ro,Gd=new Qr,md=[],gd=[],vd=new Float32Array(16),xd=new Float32Array(9),bd=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),dn(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),dn(t,n)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),dn(t,n)}}function qx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Oc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(Od):r=Ud,t.setTexture2D(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kd,s)}function eb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(Bd):r=Gd,t.setTextureCube(e||r,s)}function tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zd,s)}function nb(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return qx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Yx;case 36295:return Jx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}function ib(i,e){i.uniform1fv(this.addr,e)}function sb(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function rb(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function ab(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function ob(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cb(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lb(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ub(i,e){i.uniform1iv(this.addr,e)}function hb(i,e){i.uniform2iv(this.addr,e)}function fb(i,e){i.uniform3iv(this.addr,e)}function db(i,e){i.uniform4iv(this.addr,e)}function pb(i,e){i.uniform1uiv(this.addr,e)}function mb(i,e){i.uniform2uiv(this.addr,e)}function gb(i,e){i.uniform3uiv(this.addr,e)}function vb(i,e){i.uniform4uiv(this.addr,e)}function xb(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oc(Od):a=Ud;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function bb(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kd,r[a])}function yb(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oc(Bd):a=Gd;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function _b(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zd,r[a])}function Mb(i){switch(i){case 5126:return ib;case 35664:return sb;case 35665:return rb;case 35666:return ab;case 35674:return ob;case 35675:return cb;case 35676:return lb;case 5124:case 35670:return ub;case 35667:case 35671:return hb;case 35668:case 35672:return fb;case 35669:case 35673:return db;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return _b}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nb(t.type)}},yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mb(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function yd(i,e){i.seq.push(e),i.map[e.id]=e}function Sb(i,e,t){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),a=gu.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){yd(t,l===void 0?new bu(c,i,e):new yu(c,i,e));break}else{let d=t.map[c];d===void 0&&(d=new _u(c),yd(t,d)),t=d}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);Sb(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wb=37297,Tb=0;function Ab(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Md=new at;function Eb(i){wt._getMatrix(Md,wt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ab(i.getShaderSource(e),c)}else return r}function Rb(i,e){let t=Eb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cb={[Hl]:"Linear",[ql]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[jl]:"AgX",[Yl]:"Neutral",[Kl]:"Custom"};function Pb(i,e){let t=Cb[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new ce;function Ib(){wt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Db(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Ea(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(Nb,Ub)}function Ub(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}var Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(Ob,Bb)}function Bb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zb={[fa]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function kb(i){return zb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gb={[rs]:"ENVMAP_MODE_REFRACTION"};function Vb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hb={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function qb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hb[i.combine]||"ENVMAP_BLENDING_NONE"}function Wb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=kb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vb(t),d=qb(t),f=Lb(t),m=Db(r),x=s.createProgram(),M,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(M=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?yt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Pb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Rb("linearToOutputTexel",t.outputColorSpace),Ib(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Mu(a),a=wd(a,t),a=Td(a,t),c=Mu(c),c=wd(c,t),c=Td(c,t),a=Ad(a),c=Ad(c),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=g+M+a,S=g+v+c,w=_d(s,s.VERTEX_SHADER,y),R=_d(s,s.FRAGMENT_SHADER,S);s.attachShader(x,w),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(F){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(R)||"",k=B.trim(),j=H.trim(),J=N.trim(),Q=!0,se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,R);else{let K=Sd(s,w,"vertex"),le=Sd(s,R,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+k+`
`+K+`
`+le)}else k!==""?tt("WebGLProgram: Program Info Log:",k):(j===""||J==="")&&(se=!1);se&&(F.diagnostics={runnable:Q,programLog:k,vertexShader:{log:j,prefix:M},fragmentShader:{log:J,prefix:v}})}s.deleteShader(w),s.deleteShader(R),p=new xr(s,x),b=Fb(s,x)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,wb)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=R,this}var Xb=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wu(e),t.set(e,n)),n}},wu=class{constructor(e){this.id=Xb++,this.code=e,this.usedTimes=0}};function Kb(i){return i===as||i===_a||i===Ma}function jb(i,e,t,n,s,r){let a=new Zs,c=new Su,o=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return o.add(p),p===0?"uv":`uv${p}`}function x(p,b,O,F,B,H){let N=F.fog,k=B.geometry,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?F.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Q=e.get(p.envMap||j,J),se=f[p.type],K=n.precision;p.precision!==null&&(K=n.getMaxPrecision(p.precision),K!==p.precision&&tt("WebGLProgram.getParameters:",p.precision,"not supported, using",K,"instead."));let le=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ve=le!==void 0?le.length:0,de=0;k.morphAttributes.position!==void 0&&(de=1),k.morphAttributes.normal!==void 0&&(de=2),k.morphAttributes.color!==void 0&&(de=3);let we,oe,xe,Me;if(se){let pe=Ri[se];we=pe.vertexShader,oe=pe.fragmentShader}else{we=p.vertexShader,oe=p.fragmentShader;let pe=c.getVertexShaderStage(p),Ie=c.getFragmentShaderStage(p);c.update(p,pe,Ie),xe=pe.id,Me=Ie.id}let Ce=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,Le=!!p.map,Pe=!!p.matcap,$e=!!Q,Fe=$e&&Q.isPMREMTexture===!0,ot=!!p.aoMap,je=!!p.lightMap,Pt=!!p.bumpMap&&p.wireframe===!1,ct=!!p.normalMap,it=!!p.displacementMap,Et=!!p.emissiveMap,ht=!!p.metalnessMap,_t=!!p.roughnessMap,Ct=p.anisotropy>0,Z=p.clearcoat>0,Ye=p.diffuseRoughness>0,Te=p.dispersion>0,P=p.retroreflectivity>0,G=p.iridescence>0,te=p.sheen>0,ie=p.transmission>0,ue=Ct&&!!p.anisotropyMap,E=Z&&!!p.clearcoatMap,h=Z&&!!p.clearcoatNormalMap,_=Z&&!!p.clearcoatRoughnessMap,I=Ye&&!!p.diffuseRoughnessMap,A=G&&!!p.iridescenceMap,D=G&&!!p.iridescenceThicknessMap,V=te&&!!p.sheenColorMap,z=te&&!!p.sheenRoughnessMap,U=!!p.specularMap,Y=!!p.specularColorMap,ee=!!p.specularIntensityMap,L=ie&&!!p.transmissionMap,W=ie&&!!p.thicknessMap,re=!!p.gradientMap,q=!!p.alphaMap,$=p.alphaTest>0,ae=!!p.alphaHash,be=!!p.extensions,ne=Qn;p.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ee=Fe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Ae={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:we,fragmentShader:oe,defines:p.defines,customVertexShaderID:xe,customFragmentShaderID:Me,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:K,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Le,matcap:Pe,envMap:$e,envMapMode:$e&&Q.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Ee.length-1:null,envMapSize:Fe?Ee[0].width:null,aoMap:ot,lightMap:je,bumpMap:Pt,normalMap:ct,displacementMap:it,emissiveMap:Et,normalMapObjectSpace:ct&&p.normalMapType===Jf,normalMapTangentSpace:ct&&p.normalMapType===Ec,packedNormalMap:ct&&p.normalMapType===Ec&&Kb(p.normalMap.format),metalnessMap:ht,roughnessMap:_t,anisotropy:Ct,anisotropyMap:ue,clearcoat:Z,clearcoatMap:E,clearcoatNormalMap:h,clearcoatRoughnessMap:_,diffuseRoughness:Ye,diffuseRoughnessMap:I,dispersion:Te,retroreflection:P,iridescence:G,iridescenceMap:A,iridescenceThicknessMap:D,sheen:te,sheenColorMap:V,sheenRoughnessMap:z,specularMap:U,specularColorMap:Y,specularIntensityMap:ee,transmission:ie,transmissionMap:L,thicknessMap:W,gradientMap:re,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:q,alphaTest:$,alphaHash:ae,combine:p.combine,mapUv:Le&&m(p.map.channel),aoMapUv:ot&&m(p.aoMap.channel),lightMapUv:je&&m(p.lightMap.channel),bumpMapUv:Pt&&m(p.bumpMap.channel),normalMapUv:ct&&m(p.normalMap.channel),displacementMapUv:it&&m(p.displacementMap.channel),emissiveMapUv:Et&&m(p.emissiveMap.channel),metalnessMapUv:ht&&m(p.metalnessMap.channel),roughnessMapUv:_t&&m(p.roughnessMap.channel),anisotropyMapUv:ue&&m(p.anisotropyMap.channel),clearcoatMapUv:E&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:A&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:D&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:V&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:z&&m(p.sheenRoughnessMap.channel),specularMapUv:U&&m(p.specularMap.channel),specularColorMapUv:Y&&m(p.specularColorMap.channel),specularIntensityMapUv:ee&&m(p.specularIntensityMap.channel),transmissionMapUv:L&&m(p.transmissionMap.channel),thicknessMapUv:W&&m(p.thicknessMap.channel),alphaMapUv:q&&m(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||Ct),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Le||q),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Le&&p.map.isVideoTexture===!0&&wt.getTransfer(p.map.colorSpace)===Ut,decodeVideoTextureEmissive:Et&&p.emissiveMap.isVideoTexture===!0&&wt.getTransfer(p.emissiveMap.colorSpace)===Ut,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===vt,flipSided:p.side===bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:be&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&p.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ae.vertexUv1s=o.has(1),Ae.vertexUv2s=o.has(2),Ae.vertexUv3s=o.has(3),o.clear(),Ae}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)b.push(O),b.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(v(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function v(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let b=f[p.type],O;if(b){let F=Ri[b];O=cd.clone(F.uniforms)}else O=p.uniforms;return O}function S(p,b){let O=u.get(b);return O!==void 0?++O.usedTimes:(O=new Wb(i,b,p,s),l.push(O),u.set(b,O)),O}function w(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function R(p){c.remove(p)}function T(){c.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:l,dispose:T}}function Yb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function c(f,m,x,M,v,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:m,material:x,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=x,y.materialVariant=a(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=v,y.group=g),e++,y}function o(f,m,x,M,v,g,y){y.reversedDepth===!0&&(v=-v);let S=c(f,m,x,M,v,g);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function l(f,m,x,M,v,g){let y=c(f,m,x,M,v,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,m){t.length>1&&t.sort(f||Jb),n.length>1&&n.sort(m||Rd),s.length>1&&s.sort(m||Rd)}function d(){for(let f=e,m=i.length;f<m;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:u}}function Zb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Cd,i.set(n,[a])):s>=r.length?(a=new Cd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $b(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ce,color:new ut};break;case"SpotLight":t={position:new ce,direction:new ce,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ce,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ce,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return i[e.id]=t,t}}}function Qb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ey=0;function ty(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ny(i){let e=new $b,t=Qb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ce,r=new Ve,a=new Ve;function c(l){let u=0,d=0,f=0,m=0,x=0,M=0,v=0,g=0,y=0,S=0,w=0,R=0,T=0,p=0,b=0,O=0;l.sort(ty);for(let B=0,H=l.length;B<H;B++){let N=l[B],k=N.color,j=N.intensity,J=N.distance,Q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===as?Q=N.shadow.map.texture:Q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*j,d+=k.g*j,f+=k.b*j;else if(N.isSunLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,le=t.get(N);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=le,n.sunShadowMap[x]=Q;let ve=K.getViewportCount();for(let de=0;de<ve;de++)n.sunShadowMatrix[M+de]=K.getMatrix(de),n.sunShadowCascade[M+de]=K._cascadeData[de];M+=ve,x++}n.sun[m]=se,m++}else if(N.isDirectionalLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,le=t.get(N);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,n.directionalShadow[v]=le,n.directionalShadowMap[v]=Q,n.directionalShadowMatrix[v]=N.shadow.matrix,R++}n.directional[v]=se,v++}else if(N.isSpotLight){let se=e.get(N);se.position.setFromMatrixPosition(N.matrixWorld),se.color.copy(k).multiplyScalar(j),se.distance=J,se.coneCos=Math.cos(N.angle),se.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),se.decay=N.decay,n.spot[y]=se;let K=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,K.updateMatrices(N),N.castShadow&&O++),n.spotLightMatrix[y]=K.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=Q,p++}y++}else if(N.isRectAreaLight){let se=e.get(N);se.color.copy(k).multiplyScalar(j),se.halfWidth.set(N.width*.5,0,0),se.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=se,S++}else if(N.isPointLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),se.distance=N.distance,se.decay=N.decay,N.castShadow){let K=N.shadow,le=t.get(N);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,le.shadowCameraNear=K.camera.near,le.shadowCameraFar=K.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=N.shadow.matrix,T++}n.point[g]=se,g++}else if(N.isHemisphereLight){let se=e.get(N);se.skyColor.copy(N.color).multiplyScalar(j),se.groundColor.copy(N.groundColor).multiplyScalar(j),n.hemi[w]=se,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let F=n.hash;(F.sunLength!==m||F.directionalLength!==v||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==S||F.hemiLength!==w||F.numSunShadows!==x||F.numDirectionalShadows!==R||F.numPointShadows!==T||F.numSpotShadows!==p||F.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=v,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,F.sunLength=m,F.directionalLength=v,F.pointLength=g,F.spotLength=y,F.rectAreaLength=S,F.hemiLength=w,F.numSunShadows=x,F.numDirectionalShadows=R,F.numPointShadows=T,F.numSpotShadows=p,F.numSpotMaps=b,n.version=ey++)}function o(l,u){let d=0,f=0,m=0,x=0,M=0,v=0,g=u.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let w=l[y];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(w.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let R=n.hemi[v];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),v++}}}return{setup:c,setupView:o,state:n}}function Pd(i){let e=new ny(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){n.push(d)}function o(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function iy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new Pd(i),e.set(s,[c])):r>=a.length?(c=new Pd(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new ce(1,0,0),new ce(-1,0,0),new ce(0,1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1)],oy=[new ce(0,-1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1),new ce(0,-1,0),new ce(0,-1,0)],Id=new Ve,Aa=new ce,vu=new ce;function cy(i,e,t){let n=new _i,s=new nt,r=new nt,a=new Be,c=new Do,o=new Fo,l={},u=t.maxTextureSize,d={[$n]:bn,[bn]:$n,[vt]:vt},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new bt;x.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new zt(x,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(T,p,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===Rf&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let O=i.getRenderTarget(),F=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ms),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=g!==this.type;N&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(j=>j.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,j=T.length;k<j;k++){let J=T[k],Q=J.shadow;if(Q===void 0){tt("WebGLShadowMap:",J,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let se=Q.getFrameExtents();s.multiply(se),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,Q.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=K,Q.map===null||N===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===fr){if(J.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new sn(s.x,s.y,{format:as,type:un,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),Q.map.texture.name=J.name+".shadowMap",Q.map.depthTexture=new Zn(s.x,s.y,rn),Q.map.depthTexture.name=J.name+".shadowMapDepth",Q.map.depthTexture.format=xi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ot,Q.map.depthTexture.magFilter=Ot}else J.isPointLight?(Q.map=new Ra(s.x),Q.map.depthTexture=new ea(s.x,Gn)):(Q.map=new sn(s.x,s.y),Q.map.depthTexture=new Zn(s.x,s.y,Gn)),Q.map.depthTexture.name=J.name+".shadowMap",Q.map.depthTexture.format=xi,this.type===fa?(Q.map.depthTexture.compareFunction=K?su:wa,Q.map.depthTexture.minFilter=Ft,Q.map.depthTexture.magFilter=Ft):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ot,Q.map.depthTexture.magFilter=Ot);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let le=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();J.isPointLight!==!0&&Q.updateMatrices(J,b);let ve=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:b.layers;for(let de=0;de<le;de++){let we=Q.getCamera(de);if(J.isPointLight){let oe=Q.camera,xe=Q.matrix,Me=J.distance||oe.far;Me!==oe.far&&(oe.far=Me,oe.updateProjectionMatrix()),Aa.setFromMatrixPosition(J.matrixWorld),oe.position.copy(Aa),vu.copy(oe.position),vu.add(ay[de]),oe.up.copy(oy[de]),oe.lookAt(vu),oe.updateMatrixWorld(),xe.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Id.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Id,oe.coordinateSystem,oe.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,de),i.clear();else{de===0&&(i.setRenderTarget(Q.map),i.clear());let oe=Q.getViewport(de);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),H.viewport(a)}n=Q.getFrustum(de),w(p,b,we,J,ve,this.type)}Q.isPointLightShadow!==!0&&this.type===fr&&y(Q,b),Q.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(O,F,B)};function y(T,p){let b=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new sn(s.x,s.y,{format:as,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,b,f,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,b,m,M,null)}function S(T,p,b,O){let F=null,B=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)F=B;else if(F=b.isPointLight===!0?o:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=F.uuid,N=p.uuid,k=l[H];k===void 0&&(k={},l[H]=k);let j=k[N];j===void 0&&(j=F.clone(),k[N]=j,p.addEventListener("dispose",R)),F=j}if(F.visible=p.visible,F.wireframe=p.wireframe,O===fr?F.side=p.shadowSide!==null?p.shadowSide:p.side:F.side=p.shadowSide!==null?p.shadowSide:d[p.side],F.alphaMap=p.alphaMap,F.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,F.map=p.map,F.clipShadows=p.clipShadows,F.clippingPlanes=p.clippingPlanes,F.clipIntersection=p.clipIntersection,F.displacementMap=p.displacementMap,F.displacementScale=p.displacementScale,F.displacementBias=p.displacementBias,F.wireframeLinewidth=p.wireframeLinewidth,F.linewidth=p.linewidth,b.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let H=i.properties.get(F);H.light=b}return F}function w(T,p,b,O,F,B){if(T.visible===!1)return;if(T.layers.test(F)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===fr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let k=e.update(T),j=T.material;if(Array.isArray(j)){let J=k.groups;for(let Q=0,se=J.length;Q<se;Q++){let K=J[Q],le=j[K.materialIndex];if(le&&le.visible){let ve=S(T,le,O,B);T.onBeforeShadow(i,T,p,b,k,ve,K),i.renderBufferDirect(b,null,k,ve,T,K),T.onAfterShadow(i,T,p,b,k,ve,K)}}}else if(j.visible){let J=S(T,j,O,B);T.onBeforeShadow(i,T,p,b,k,J,null),i.renderBufferDirect(b,null,k,J,T,null),T.onAfterShadow(i,T,p,b,k,J,null)}}let N=T.children;for(let k=0,j=N.length;k<j;k++)w(N[k],p,b,O,F,B)}function R(T){T.target.removeEventListener("dispose",R);for(let b in l){let O=l[b],F=T.target.uuid;F in O&&(O[F].dispose(),delete O[F])}}}function ly(i,e){function t(){let L=!1,W=new Be,re=null,q=new Be(0,0,0,0);return{setMask:function($){re!==$&&!L&&(i.colorMask($,$,$,$),re=$)},setLocked:function($){L=$},setClear:function($,ae,be,ne,Ee){Ee===!0&&($*=ne,ae*=ne,be*=ne),W.set($,ae,be,ne),q.equals(W)===!1&&(i.clearColor($,ae,be,ne),q.copy(W))},reset:function(){L=!1,re=null,q.set(-1,0,0,0)}}}function n(){let L=!1,W=!1,re=null,q=null,$=null;return{setReversed:function(ae){if(W!==ae){let be=e.get("EXT_clip_control");ae?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),W=ae;let ne=$;$=null,this.setClear(ne)}},getReversed:function(){return W},setTest:function(ae){ae?Se(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ae){re!==ae&&!L&&(i.depthMask(ae),re=ae)},setFunc:function(ae){if(W&&(ae=ad[ae]),q!==ae){switch(ae){case bo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case vi:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=ae}},setLocked:function(ae){L=ae},setClear:function(ae){$!==ae&&($=ae,W&&(ae=1-ae),i.clearDepth(ae))},reset:function(){L=!1,re=null,q=null,$=null,W=!1}}}function s(){let L=!1,W=null,re=null,q=null,$=null,ae=null,be=null,ne=null,Ee=null;return{setTest:function(Ae){L||(Ae?Se(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Ae){W!==Ae&&!L&&(i.stencilMask(Ae),W=Ae)},setFunc:function(Ae,pe,Ie){(re!==Ae||q!==pe||$!==Ie)&&(i.stencilFunc(Ae,pe,Ie),re=Ae,q=pe,$=Ie)},setOp:function(Ae,pe,Ie){(ae!==Ae||be!==pe||ne!==Ie)&&(i.stencilOp(Ae,pe,Ie),ae=Ae,be=pe,ne=Ie)},setLocked:function(Ae){L=Ae},setClear:function(Ae){Ee!==Ae&&(i.clearStencil(Ae),Ee=Ae)},reset:function(){L=!1,W=null,re=null,q=null,$=null,ae=null,be=null,ne=null,Ee=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},d={},f={},m=new WeakMap,x=[],M=null,v=!1,g=null,y=null,S=null,w=null,R=null,T=null,p=null,b=new ut(0,0,0),O=0,F=!1,B=null,H=null,N=null,k=null,j=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,se=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),Q=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Q=se>=2);let le=null,ve={},de=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),oe=new Be().fromArray(de),xe=new Be().fromArray(we);function Me(L,W,re,q){let $=new Uint8Array(4),ae=i.createTexture();i.bindTexture(L,ae),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<re;be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(W+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return ae}let Ce={};Ce[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Se(i.DEPTH_TEST),a.setFunc(vi),ct(!1),it(Ol),Se(i.CULL_FACE),je(Ms);function Se(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function De(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function He(L,W){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===W&&f[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),f[i.DRAW_FRAMEBUFFER]=W,f[i.READ_FRAMEBUFFER]=W,!0):f[L]===W?!1:(i.bindFramebuffer(L,W),f[L]=W,!0)}function Le(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function Pe(L,W){let re=x,q=!1;if(L){re=m.get(W),re===void 0&&(re=[],m.set(W,re));let $=L.textures;if(re.length!==$.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,be=$.length;ae<be;ae++)re[ae]=i.COLOR_ATTACHMENT0+ae;re.length=$.length,q=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,q=!0);q&&i.drawBuffers(re)}function $e(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let Fe={[ws]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Fe[If]=i.MIN,Fe[Lf]=i.MAX;let ot={[Df]:i.ZERO,[Ho]:i.ONE,[Ff]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function je(L,W,re,q,$,ae,be,ne,Ee,Ae){if(L===Ms){v===!0&&(De(i.BLEND),v=!1);return}if(v===!1&&(Se(i.BLEND),v=!0),L!==Ss){if(L!==g||Ae!==F){if((y!==ws||R!==ws)&&(i.blendEquation(i.FUNC_ADD),y=ws,R=ws),Ae)switch(L){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",L);break}else switch(L){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",L);break}S=null,w=null,T=null,p=null,b.set(0,0,0),O=0,g=L,F=Ae}return}$=$||W,ae=ae||re,be=be||q,(W!==y||$!==R)&&(i.blendEquationSeparate(Fe[W],Fe[$]),y=W,R=$),(re!==S||q!==w||ae!==T||be!==p)&&(i.blendFuncSeparate(ot[re],ot[q],ot[ae],ot[be]),S=re,w=q,T=ae,p=be),(ne.equals(b)===!1||Ee!==O)&&(i.blendColor(ne.r,ne.g,ne.b,Ee),b.copy(ne),O=Ee),g=L,F=!1}function Pt(L,W){L.side===vt?De(i.CULL_FACE):Se(i.CULL_FACE);let re=L.side===bn;W&&(re=!re),ct(re),L.blending===dr&&L.transparent===!1?je(Ms):je(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let q=L.stencilWrite;c.setTest(q),q&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ht(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(L){B!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),B=L)}function it(L){L!==Af?(Se(i.CULL_FACE),L!==H&&(L===Ol?i.cullFace(i.BACK):L===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),H=L}function Et(L){L!==N&&(Q&&i.lineWidth(L),N=L)}function ht(L,W,re){L?(Se(i.POLYGON_OFFSET_FILL),(k!==W||j!==re)&&(k=W,j=re,a.getReversed()&&(W=-W,re=-re),i.polygonOffset(W,re))):De(i.POLYGON_OFFSET_FILL)}function _t(L){L?Se(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Ct(L){L===void 0&&(L=i.TEXTURE0+J-1),le!==L&&(i.activeTexture(L),le=L)}function Z(L,W,re){re===void 0&&(le===null?re=i.TEXTURE0+J-1:re=le);let q=ve[re];q===void 0&&(q={type:void 0,texture:void 0},ve[re]=q),(q.type!==L||q.texture!==W)&&(le!==re&&(i.activeTexture(re),le=re),i.bindTexture(L,W||Ce[L]),q.type=L,q.texture=W)}function Ye(){let L=ve[le];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function G(){try{i.texSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function te(){try{i.texSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function h(){try{i.texStorage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function _(){try{i.texImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function I(){try{i.texImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function A(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function D(L,W){d[L]!==W&&(i.pixelStorei(L,W),d[L]=W)}function V(L){oe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),oe.copy(L))}function z(L){xe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function U(L,W){let re=l.get(W);re===void 0&&(re=new WeakMap,l.set(W,re));let q=re.get(L);q===void 0&&(q=i.getUniformBlockIndex(W,L.name),i.uniformBlockBinding(W,q,q),re.set(L,q))}function Y(L,W,re){let $=l.get(W).get(L);o[$]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,$,re),o[$]=re)}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},le=null,ve={},f={},o={},m=new WeakMap,x=[],M=null,v=!1,g=null,y=null,S=null,w=null,R=null,T=null,p=null,b=new ut(0,0,0),O=0,F=!1,B=null,H=null,N=null,k=null,j=null,oe.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:Se,disable:De,bindFramebuffer:He,getBoundFramebuffer:Le,drawBuffers:Pe,useProgram:$e,setBlending:je,setMaterial:Pt,setFlipSided:ct,setCullFace:it,setLineWidth:Et,setPolygonOffset:ht,setScissorTest:_t,activeTexture:Ct,bindTexture:Z,unbindTexture:Ye,compressedTexImage2D:Te,compressedTexImage3D:P,texImage2D:_,texImage3D:I,pixelStorei:D,getParameter:A,updateUBOMapping:U,uniformBlockBinding:Y,texStorage2D:E,texStorage3D:h,texSubImage2D:G,texSubImage3D:te,compressedTexSubImage2D:ie,compressedTexSubImage3D:ue,scissor:V,viewport:z,reset:ee}}function uy(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,u=new WeakMap,d=new Set,f,m=new WeakMap,x=new Set,M=new FinalizationRegistry(E=>x.delete(E)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,h){return v?new OffscreenCanvas(E,h):js("canvas")}function y(E,h,_){let I=1,A=ue(E);if((A.width>_||A.height>_)&&(I=_/Math.max(A.width,A.height)),I<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let D=Math.floor(I*A.width),V=Math.floor(I*A.height);f===void 0&&(f=g(D,V));let z=h?g(D,V):f;return z.width=D,z.height=V,z.getContext("2d").drawImage(E,0,0,D,V),tt("WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+D+"x"+V+")."),z}else return"data"in E&&tt("WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),E;return E}function S(E){return E.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,h,_,I,A,D=!1){if(E!==null){if(i[E]!==void 0)return i[E];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V;I&&(V=e.get("EXT_texture_norm16"),V||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=h;if(h===i.RED&&(_===i.FLOAT&&(z=i.R32F),_===i.HALF_FLOAT&&(z=i.R16F),_===i.UNSIGNED_BYTE&&(z=i.R8),_===i.UNSIGNED_SHORT&&V&&(z=V.R16_EXT),_===i.SHORT&&V&&(z=V.R16_SNORM_EXT)),h===i.RED_INTEGER&&(_===i.UNSIGNED_BYTE&&(z=i.R8UI),_===i.UNSIGNED_SHORT&&(z=i.R16UI),_===i.UNSIGNED_INT&&(z=i.R32UI),_===i.BYTE&&(z=i.R8I),_===i.SHORT&&(z=i.R16I),_===i.INT&&(z=i.R32I)),h===i.RG&&(_===i.FLOAT&&(z=i.RG32F),_===i.HALF_FLOAT&&(z=i.RG16F),_===i.UNSIGNED_BYTE&&(z=i.RG8),_===i.UNSIGNED_SHORT&&V&&(z=V.RG16_EXT),_===i.SHORT&&V&&(z=V.RG16_SNORM_EXT)),h===i.RG_INTEGER&&(_===i.UNSIGNED_BYTE&&(z=i.RG8UI),_===i.UNSIGNED_SHORT&&(z=i.RG16UI),_===i.UNSIGNED_INT&&(z=i.RG32UI),_===i.BYTE&&(z=i.RG8I),_===i.SHORT&&(z=i.RG16I),_===i.INT&&(z=i.RG32I)),h===i.RGB_INTEGER&&(_===i.UNSIGNED_BYTE&&(z=i.RGB8UI),_===i.UNSIGNED_SHORT&&(z=i.RGB16UI),_===i.UNSIGNED_INT&&(z=i.RGB32UI),_===i.BYTE&&(z=i.RGB8I),_===i.SHORT&&(z=i.RGB16I),_===i.INT&&(z=i.RGB32I)),h===i.RGBA_INTEGER&&(_===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),_===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),_===i.UNSIGNED_INT&&(z=i.RGBA32UI),_===i.BYTE&&(z=i.RGBA8I),_===i.SHORT&&(z=i.RGBA16I),_===i.INT&&(z=i.RGBA32I)),h===i.RGB&&(_===i.UNSIGNED_SHORT&&V&&(z=V.RGB16_EXT),_===i.SHORT&&V&&(z=V.RGB16_SNORM_EXT),_===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),_===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),h===i.RGBA){let U=D?qr:wt.getTransfer(A);_===i.FLOAT&&(z=i.RGBA32F),_===i.HALF_FLOAT&&(z=i.RGBA16F),_===i.UNSIGNED_BYTE&&(z=U===Ut?i.SRGB8_ALPHA8:i.RGBA8),_===i.UNSIGNED_SHORT&&V&&(z=V.RGBA16_EXT),_===i.SHORT&&V&&(z=V.RGBA16_SNORM_EXT),_===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),_===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function p(E,h){let _;return E?h===null||h===Gn||h===Ts?_=i.DEPTH24_STENCIL8:h===rn?_=i.DEPTH32F_STENCIL8:h===mr&&(_=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Gn||h===Ts?_=i.DEPTH_COMPONENT24:h===rn?_=i.DEPTH_COMPONENT32F:h===mr&&(_=i.DEPTH_COMPONENT16),_}function b(E,h){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ot&&E.minFilter!==Ft?Math.log2(Math.max(h.width,h.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?h.mipmaps.length:1}function O(E){let h=new WeakRef(E);n.get(E).__ref=h,x.add(h),M.register(E,h,h)}function F(E){let h=n.get(E).__ref;h!==void 0&&(x.delete(h),M.unregister(h))}function B(E){N(E.target)}function H(E){k(E.target)}function N(E){E.removeEventListener("dispose",B),F(E),J(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function k(E){E.removeEventListener("dispose",H),F(E),se(E)}function j(){for(let E of x){let h=E.deref();h!==void 0&&(h.isRenderTarget===!0?k(h):N(h))}x.clear(),d.clear()}function J(E){let h=n.get(E);if(h.__webglInit===void 0)return;let _=E.source,I=m.get(_);if(I){let A=I[h.__cacheKey];A.usedTimes--,A.usedTimes===0&&Q(E),Object.keys(I).length===0&&m.delete(_)}n.remove(E)}function Q(E){let h=n.get(E);i.deleteTexture(h.__webglTexture);let _=E.source,I=m.get(_);delete I[h.__cacheKey],a.memory.textures--}function se(E){let h=n.get(E);h.__depthDisposeCallback&&h.__depthDisposeCallback();let _=E.depthTexture;if(_&&_.renderTarget===E&&N(_),E.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(h.__webglFramebuffer[A]))for(let D=0;D<h.__webglFramebuffer[A].length;D++)i.deleteFramebuffer(h.__webglFramebuffer[A][D]);else i.deleteFramebuffer(h.__webglFramebuffer[A]);h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer[A])}else{if(Array.isArray(h.__webglFramebuffer))for(let A=0;A<h.__webglFramebuffer.length;A++)i.deleteFramebuffer(h.__webglFramebuffer[A]);else i.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&i.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let A=0;A<h.__webglColorRenderbuffer.length;A++)h.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(h.__webglColorRenderbuffer[A]);h.__webglDepthRenderbuffer&&i.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let I=E.textures;for(let A=0,D=I.length;A<D;A++){let V=n.get(I[A]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(I[A])}n.remove(E)}let K=0;function le(){K=0}function ve(){return K}function de(E){K=E}function we(){let E=K;return E>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,E}function oe(E){let h=[];return h.push(E.wrapS),h.push(E.wrapT),h.push(E.wrapR||0),h.push(E.magFilter),h.push(E.minFilter),h.push(E.anisotropy),h.push(E.internalFormat),h.push(E.format),h.push(E.type),h.push(E.generateMipmaps),h.push(E.mipmapsAutoUpdate),h.push(E.premultiplyAlpha),h.push(E.flipY),h.push(E.unpackAlignment),h.push(E.colorSpace),h.join()}function xe(E,h){let _=n.get(E);if(E.isVideoTexture&&te(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&_.__version!==E.version){let I=E.image;if(I===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{je(_,E,h);return}}else E.isExternalTexture&&(_.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,_.__webglTexture,i.TEXTURE0+h)}function Me(E,h){let _=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&_.__version!==E.version){je(_,E,h);return}else E.isExternalTexture&&(_.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,_.__webglTexture,i.TEXTURE0+h)}function Ce(E,h){let _=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&_.__version!==E.version){je(_,E,h);return}t.bindTexture(i.TEXTURE_3D,_.__webglTexture,i.TEXTURE0+h)}function Se(E,h){let _=n.get(E);if(E.version>0&&_.__version!==E.version){Pt(_,E,h);return}t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+h)}let De={[On]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Xs]:i.MIRRORED_REPEAT},He={[Ot]:i.NEAREST,[pr]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},Le={[$f]:i.NEVER,[ru]:i.ALWAYS,[Qf]:i.LESS,[wa]:i.LEQUAL,[ed]:i.EQUAL,[su]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function Pe(E,h){let _=h.magFilter,I=h.minFilter;if(h.type===rn&&h.format!==xi&&h.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((_!==Ot||I!==Ot&&I!==pr)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),_=Ot,I=I!==Ot&&I!==Ft&&h.mipmaps.length>0?pr:Ot),i.texParameteri(E,i.TEXTURE_WRAP_S,De[h.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,De[h.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,De[h.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,He[_]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,He[I]),h.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Le[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Ot||h.minFilter!==ga&&h.minFilter!==mn||h.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||n.get(h).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),n.get(h).__currentAnisotropy=h.anisotropy}}}function $e(E,h){let _=!1;E.__webglInit===void 0&&(E.__webglInit=!0,h.addEventListener("dispose",B),O(h));let I=h.source,A=m.get(I);A===void 0&&(A={},m.set(I,A));let D=oe(h);if(D!==E.__cacheKey){A[D]===void 0&&(A[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,_=!0),A[D].usedTimes++;let V=A[E.__cacheKey];V!==void 0&&(A[E.__cacheKey].usedTimes--,V.usedTimes===0&&Q(h)),E.__cacheKey=D,E.__webglTexture=A[D].texture}return _}function Fe(E,h,_){return Math.floor(Math.floor(E/_)/h)}function ot(E,h,_,I){let D=E.updateRanges;if(D.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,h.width,h.height,_,I,h.data);else{D.sort((ee,L)=>ee.start-L.start);let V=0;for(let ee=1;ee<D.length;ee++){let L=D[V],W=D[ee],re=L.start+L.count,q=Fe(W.start,h.width,4),$=Fe(L.start,h.width,4);W.start<=re+1&&q===$&&Fe(W.start+W.count-1,h.width,4)===q?L.count=Math.max(L.count,W.start+W.count-L.start):(++V,D[V]=W)}D.length=V+1;let z=t.getParameter(i.UNPACK_ROW_LENGTH),U=t.getParameter(i.UNPACK_SKIP_PIXELS),Y=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,h.width);for(let ee=0,L=D.length;ee<L;ee++){let W=D[ee],re=Math.floor(W.start/4),q=Math.ceil(W.count/4),$=re%h.width,ae=Math.floor(re/h.width),be=q,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(i.TEXTURE_2D,0,$,ae,be,ne,_,I,h.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,U),t.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function je(E,h,_){let I=i.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),h.isData3DTexture&&(I=i.TEXTURE_3D);let A=$e(E,h),D=h.source;t.bindTexture(I,E.__webglTexture,i.TEXTURE0+_);let V=n.get(D);if(D.version!==V.__version||A===!0){if(t.activeTexture(i.TEXTURE0+_),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let ne=wt.getPrimaries(wt.workingColorSpace),Ee=h.colorSpace===hn?null:wt.getPrimaries(h.colorSpace),Ae=h.colorSpace===hn||ne===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment);let U=y(h.image,!1,s.maxTextureSize);U=ie(h,U);let Y=r.convert(h.format,h.colorSpace),ee=r.convert(h.type),L=T(h.internalFormat,Y,ee,h.normalized,h.colorSpace,h.isVideoTexture);Pe(I,h);let W,re=h.mipmaps,q=h.isVideoTexture!==!0,$=V.__version===void 0||A===!0,ae=D.dataReady,be=b(h,U);if(h.isDepthTexture)L=p(h.format===Ti,h.type),$&&(q?t.texStorage2D(i.TEXTURE_2D,1,L,U.width,U.height):t.texImage2D(i.TEXTURE_2D,0,L,U.width,U.height,0,Y,ee,null));else if(h.isDataTexture)if(re.length>0){q&&$&&t.texStorage2D(i.TEXTURE_2D,be,L,re[0].width,re[0].height);for(let ne=0,Ee=re.length;ne<Ee;ne++)W=re[ne],q?ae&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,Y,ee,W.data):t.texImage2D(i.TEXTURE_2D,ne,L,W.width,W.height,0,Y,ee,W.data);h.generateMipmaps=!1}else q?($&&t.texStorage2D(i.TEXTURE_2D,be,L,U.width,U.height),ae&&ot(h,U,Y,ee)):t.texImage2D(i.TEXTURE_2D,0,L,U.width,U.height,0,Y,ee,U.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){q&&$&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,L,re[0].width,re[0].height,U.depth);for(let ne=0,Ee=re.length;ne<Ee;ne++)if(W=re[ne],h.format!==An)if(Y!==null)if(q){if(ae)if(h.layerUpdates.size>0){let Ae=mu(W.width,W.height,h.format,h.type);for(let pe of h.layerUpdates){let Ie=W.data.subarray(pe*Ae/W.data.BYTES_PER_ELEMENT,(pe+1)*Ae/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,pe,W.width,W.height,1,Y,Ie)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,U.depth,Y,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,L,W.width,W.height,U.depth,0,W.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,U.depth,Y,ee,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,L,W.width,W.height,U.depth,0,Y,ee,W.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{q&&$&&t.texStorage2D(i.TEXTURE_2D,be,L,re[0].width,re[0].height);for(let ne=0,Ee=re.length;ne<Ee;ne++)W=re[ne],h.format!==An?Y!==null?q?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,Y,W.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,L,W.width,W.height,0,W.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?ae&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,Y,ee,W.data):t.texImage2D(i.TEXTURE_2D,ne,L,W.width,W.height,0,Y,ee,W.data)}else if(h.isDataArrayTexture)if(q){if($&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,L,U.width,U.height,U.depth),ae)if(h.layerUpdates.size>0){let ne=mu(U.width,U.height,h.format,h.type);for(let Ee of h.layerUpdates){let Ae=U.data.subarray(Ee*ne/U.data.BYTES_PER_ELEMENT,(Ee+1)*ne/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,U.width,U.height,1,Y,ee,Ae)}h.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Y,ee,U.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,U.width,U.height,U.depth,0,Y,ee,U.data);else if(h.isData3DTexture)q?($&&t.texStorage3D(i.TEXTURE_3D,be,L,U.width,U.height,U.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Y,ee,U.data)):t.texImage3D(i.TEXTURE_3D,0,L,U.width,U.height,U.depth,0,Y,ee,U.data);else if(h.isFramebufferTexture){if($)if(q)t.texStorage2D(i.TEXTURE_2D,be,L,U.width,U.height);else{let ne=U.width,Ee=U.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,L,ne,Ee,0,Y,ee,null),ne>>=1,Ee>>=1}}else if(h.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),U.hasAttribute("drawable")||U.setAttribute("drawable",""),U.parentNode!==ne){ne.appendChild(U),d.add(h),ne.onpaint=Ie=>{let rt=Ie.changedElements;for(let ft of d)rt.includes(ft.image)&&(ft.needsUpdate=!0)},ne.requestPaint();return}let Ee;try{Ee=ne.getElementImageDefaultSize(U)}catch(Ie){if(Ie.name!=="InvalidStateError")throw Ie;ne.requestPaint();return}let Ae=Math.ceil(Ee.width),pe=Math.ceil(Ee.height);if(Ae===0||pe===0)return;($||E.__width!==Ae||E.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ae,E.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,U,{width:Ae,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(q&&$){let ne=ue(re[0]);t.texStorage2D(i.TEXTURE_2D,be,L,ne.width,ne.height)}for(let ne=0,Ee=re.length;ne<Ee;ne++)W=re[ne],q?ae&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y,ee,W):t.texImage2D(i.TEXTURE_2D,ne,L,Y,ee,W);h.generateMipmaps=!1}else if(q){if($){let ne=ue(U);t.texStorage2D(i.TEXTURE_2D,be,L,ne.width,ne.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,ee,U)}else t.texImage2D(i.TEXTURE_2D,0,L,Y,ee,U);S(h)&&h.mipmapsAutoUpdate===!0&&w(I),V.__version=D.version,h.onUpdate&&h.onUpdate(h)}E.__version=h.version}function Pt(E,h,_){if(h.image.length!==6)return;let I=$e(E,h),A=h.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+_);let D=n.get(A);if(A.version!==D.__version||I===!0){t.activeTexture(i.TEXTURE0+_);let V=wt.getPrimaries(wt.workingColorSpace),z=h.colorSpace===hn?null:wt.getPrimaries(h.colorSpace),U=h.colorSpace===hn||V===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let Y=h.isCompressedTexture||h.image[0].isCompressedTexture,ee=h.image[0]&&h.image[0].isDataTexture,L=[];for(let pe=0;pe<6;pe++)!Y&&!ee?L[pe]=y(h.image[pe],!0,s.maxCubemapSize):L[pe]=ee?h.image[pe].image:h.image[pe],L[pe]=ie(h,L[pe]);let W=L[0],re=r.convert(h.format,h.colorSpace),q=r.convert(h.type),$=T(h.internalFormat,re,q,h.normalized,h.colorSpace),ae=h.isVideoTexture!==!0,be=D.__version===void 0||I===!0,ne=A.dataReady,Ee=b(h,W);Pe(i.TEXTURE_CUBE_MAP,h);let Ae;if(h.isDepthTexture){if($=p(h.format===Ti,h.type),be)if(ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,$,W.width,W.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$,W.width,W.height,0,re,q,null)}else if(Y){ae&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,$,W.width,W.height);for(let pe=0;pe<6;pe++){Ae=L[pe].mipmaps;for(let Ie=0;Ie<Ae.length;Ie++){let rt=Ae[Ie];h.format!==An?re!==null?ae?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,0,0,rt.width,rt.height,re,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,$,rt.width,rt.height,0,rt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,0,0,rt.width,rt.height,re,q,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,$,rt.width,rt.height,0,re,q,rt.data)}}}else{if(Ae=h.mipmaps,ae&&be){Ae.length>0&&Ee++;let pe=ue(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,$,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ee){ae?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,L[pe].width,L[pe].height,re,q,L[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$,L[pe].width,L[pe].height,0,re,q,L[pe].data);for(let Ie=0;Ie<Ae.length;Ie++){let ft=Ae[Ie].image[pe].image;ae?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,0,0,ft.width,ft.height,re,q,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,$,ft.width,ft.height,0,re,q,ft.data)}}else{ae?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,re,q,L[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$,re,q,L[pe]);for(let Ie=0;Ie<Ae.length;Ie++){let rt=Ae[Ie];ae?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,0,0,re,q,rt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,$,re,q,rt.image[pe])}}}S(h)&&h.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),D.__version=A.version,h.onUpdate&&h.onUpdate(h)}E.__version=h.version}function ct(E,h,_,I,A,D){let V=r.convert(_.format,_.colorSpace),z=r.convert(_.type),U=T(_.internalFormat,V,z,_.normalized,_.colorSpace),Y=n.get(h),ee=n.get(_);if(ee.__renderTarget=h,!Y.__hasExternalTextures){let L=Math.max(1,h.width>>D),W=Math.max(1,h.height>>D);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?t.texImage3D(A,D,U,L,W,h.depth,0,V,z,null):t.texImage2D(A,D,U,L,W,0,V,z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),G(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,A,ee.__webglTexture,0,P(h)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,A,ee.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(E,h,_){if(i.bindRenderbuffer(i.RENDERBUFFER,E),h.depthBuffer){let I=h.depthTexture,A=I&&I.isDepthTexture?I.type:null,D=p(h.stencilBuffer,A),V=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;G(h)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(h),D,h.width,h.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(h),D,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,D,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,E)}else{let I=h.textures;for(let A=0;A<I.length;A++){let D=I[A],V=r.convert(D.format,D.colorSpace),z=r.convert(D.type),U=T(D.internalFormat,V,z,D.normalized,D.colorSpace);G(h)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(h),U,h.width,h.height):_?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(h),U,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,U,h.width,h.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(E,h,_){let I=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let A=n.get(h.depthTexture);A.__renderTarget=h;let D=I?h.depthTexture.image[0]:h.depthTexture.image;(!A.__webglTexture||D.width!==h.width||D.height!==h.height)&&(D.width=h.width,D.height=h.height,h.depthTexture.needsUpdate=!0),I?Se(h.depthTexture,0):xe(h.depthTexture,0);let V=A.__webglTexture,z=P(h),U=I?i.TEXTURE_CUBE_MAP_POSITIVE_X+_:i.TEXTURE_2D,Y=h.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(h.depthTexture.format===xi)G(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,U,V,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,Y,U,V,0);else if(h.depthTexture.format===Ti)G(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,U,V,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,Y,U,V,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(E){let h=n.get(E),_=E.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==E.depthTexture){let I=E.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),I){let A=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,I.removeEventListener("dispose",A)};I.addEventListener("dispose",A),h.__depthDisposeCallback=A}h.__boundDepthTexture=I}if(E.depthTexture&&!h.__autoAllocateDepthBuffer)if(_)for(let I=0;I<6;I++)Et(h.__webglFramebuffer[I],E,I);else E.texture.mipmaps.length>0?Et(h.__webglFramebuffer[0],E,0):Et(h.__webglFramebuffer,E,0);else if(_){h.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[I]),h.__webglDepthbuffer[I]===void 0)h.__webglDepthbuffer[I]=i.createRenderbuffer(),it(h.__webglDepthbuffer[I],E,!1);else{let A=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=h.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,D)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=i.createRenderbuffer(),it(h.__webglDepthbuffer,E,!1);else{let A=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=h.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,D)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(E,h,_){let I=n.get(E);h!==void 0&&ct(I.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_!==void 0&&ht(E)}function Ct(E){let h=E.texture,_=n.get(E),I=n.get(h);E.addEventListener("dispose",H),O(E);let A=E.textures,D=E.isWebGLCubeRenderTarget===!0,V=A.length>1;if(V||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=h.version,a.memory.textures++),D){_.__webglFramebuffer=[];for(let z=0;z<6;z++)if(h.mipmaps.length>0){_.__webglFramebuffer[z]=[];for(let U=0;U<h.mipmaps.length;U++)_.__webglFramebuffer[z][U]=i.createFramebuffer()}else _.__webglFramebuffer[z]=i.createFramebuffer()}else{if(h.mipmaps.length>0){_.__webglFramebuffer=[];for(let z=0;z<h.mipmaps.length;z++)_.__webglFramebuffer[z]=i.createFramebuffer()}else _.__webglFramebuffer=i.createFramebuffer();if(V)for(let z=0,U=A.length;z<U;z++){let Y=n.get(A[z]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&G(E)===!1){_.__webglMultisampledFramebuffer=i.createFramebuffer(),_.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,_.__webglMultisampledFramebuffer);for(let z=0;z<A.length;z++){let U=A[z];_.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_.__webglColorRenderbuffer[z]);let Y=r.convert(U.format,U.colorSpace),ee=r.convert(U.type),L=T(U.internalFormat,Y,ee,U.normalized,U.colorSpace,E.isXRRenderTarget===!0),W=P(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,_.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(_.__webglDepthRenderbuffer=i.createRenderbuffer(),it(_.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,h);for(let z=0;z<6;z++)if(h.mipmaps.length>0)for(let U=0;U<h.mipmaps.length;U++)ct(_.__webglFramebuffer[z][U],E,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,U);else ct(_.__webglFramebuffer[z],E,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);S(h)?w(i.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(V){for(let z=0,U=A.length;z<U;z++){let Y=A[z],ee=n.get(Y),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,ee.__webglTexture),Pe(L,Y),ct(_.__webglFramebuffer,E,Y,i.COLOR_ATTACHMENT0+z,L,0),S(Y)&&w(L)}t.unbindTexture()}else{let z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,I.__webglTexture),Pe(z,h),h.mipmaps.length>0)for(let U=0;U<h.mipmaps.length;U++)ct(_.__webglFramebuffer[U],E,h,i.COLOR_ATTACHMENT0,z,U);else ct(_.__webglFramebuffer,E,h,i.COLOR_ATTACHMENT0,z,0);S(h)?w(z):h.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ht(E)}function Z(E){let h=E.textures;for(let _=0,I=h.length;_<I;_++){let A=h[_];if(S(A)&&A.mipmapsAutoUpdate===!0){let D=R(E),V=n.get(A).__webglTexture;t.bindTexture(D,V),w(D),t.unbindTexture()}}}let Ye=[];function Te(E){if(E.samples>0){if(G(E)===!1){let h=E.textures,_=E.width,I=E.height,A=i.COLOR_BUFFER_BIT,D=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(E),z=h.length>1;if(z)for(let Y=0;Y<h.length;Y++)t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let Y=0;Y<h.length;Y++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let ee=n.get(h[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,_,I,0,0,_,I,A,i.NEAREST),o===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+Y),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ye.push(D),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let Y=0;Y<h.length;Y++){t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let ee=n.get(h[Y]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let h=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[h])}}}function P(E){return Math.min(s.maxSamples,E.samples)}function G(E){let h=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function te(E){let h=a.render.frame;u.get(E)!==h&&(u.set(E,h),E.update())}function ie(E,h){let _=E.colorSpace,I=E.format,A=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||_!==xn&&_!==hn&&(wt.getTransfer(_)===Ut?(I!==An||A!==yn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",_)),h}function ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=we,this.resetTextureUnits=le,this.getTextureUnits=ve,this.setTextureUnits=de,this.setTexture2D=xe,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=Se,this.rebindTextures=_t,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=G,this.dispose=j}function hy(i,e){function t(n,s=hn){let r,a=wt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===$l)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===An)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===gr)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===as)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===va||n===xa||n===ba||n===ya)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===$o||n===Qo||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===_a||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===bc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===Mc||n===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Tc||n===Ma||n===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:fy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,d=null,f=null,m=null,x=null,M=typeof XRWebGLBinding<"u",v=new Tu,g={},y=t.getContextAttributes(),S=null,w=null,R=[],T=[],p=new nt,b=null,O=null,F=new ln;F.viewport=new Be;let B=new ln;B.viewport=new Be;let H=[F,B],N=new Vo,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let xe=R[oe];return xe===void 0&&(xe=new $s,R[oe]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(oe){let xe=R[oe];return xe===void 0&&(xe=new $s,R[oe]=xe),xe.getGripSpace()},this.getHand=function(oe){let xe=R[oe];return xe===void 0&&(xe=new $s,R[oe]=xe),xe.getHandSpace()};function J(oe){let xe=T.indexOf(oe.inputSource);if(xe===-1)return;let Me=R[xe];Me!==void 0&&(Me.update(oe.inputSource,oe.frame,l||a),Me.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",se);for(let oe=0;oe<R.length;oe++){let xe=T[oe];xe!==null&&(T[oe]=null,R[oe].disconnect(xe))}k=null,j=null,v.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(S),m=null,f=null,d=null,s=null,w=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),O!==null){let oe=O.camera;oe.fov=O.fov,oe.zoom=O.zoom,oe.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){c=oe,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Ti:xi,Ce=y.stencil?Ts:Gn);let De={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new sn(f.textureWidth,f.textureHeight,{format:An,type:yn,depthTexture:new Zn(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new sn(m.framebufferWidth,m.framebufferHeight,{format:An,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function se(oe){for(let xe=0;xe<oe.removed.length;xe++){let Me=oe.removed[xe],Ce=T.indexOf(Me);Ce>=0&&(T[Ce]=null,R[Ce].disconnect(Me))}for(let xe=0;xe<oe.added.length;xe++){let Me=oe.added[xe],Ce=T.indexOf(Me);if(Ce===-1){for(let De=0;De<R.length;De++)if(De>=T.length){T.push(Me),Ce=De;break}else if(T[De]===null){T[De]=Me,Ce=De;break}if(Ce===-1)break}let Se=R[Ce];Se&&Se.connect(Me)}}function K(oe,xe){xe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(xe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let xe=oe.near,Me=oe.far;v.texture!==null&&(v.depthNear>0&&(xe=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),N.near=B.near=F.near=xe,N.far=B.far=F.far=Me,(k!==N.near||j!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,j=N.far),N.layers.mask=oe.layers.mask|6,F.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;let Ce=oe.parent,Se=N.cameras;K(N,Ce);for(let De=0;De<Se.length;De++)K(Se[De],Ce);N.projectionMatrix.copy(F.projectionMatrix),N.projectionMatrixInverse.copy(F.projectionMatrixInverse),O===null&&oe.isPerspectiveCamera&&(O={camera:oe,fov:oe.fov,zoom:oe.zoom}),le(oe,N,Ce)};function le(oe,xe,Me){Me===null?oe.matrix.copy(xe.matrixWorld):(oe.matrix.copy(Me.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(xe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(xe.projectionMatrix),oe.projectionMatrixInverse.copy(xe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=bs*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&m===null))return o},this.setFoveation=function(oe){o=oe,f!==null&&(f.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(oe){return g[oe]};let ve=null;function de(oe,xe){if(u=xe.getViewerPose(l||a),x=xe,u!==null){let Me=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Ce=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let Le=0;Le<Me.length;Le++){let Pe=Me[Le],$e=null;if(m!==null)$e=m.getViewport(Pe);else{let ot=d.getViewSubImage(f,Pe);$e=ot.viewport,Le===0&&(e.setRenderTargetTextures(w,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(w))}let Fe=H[Le];Fe===void 0&&(Fe=new ln,Fe.layers.enable(Le),Fe.viewport=new Be,H[Le]=Fe),Fe.matrix.fromArray(Pe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Pe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set($e.x,$e.y,$e.width,$e.height),Le===0&&(N.matrix.copy(Fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(Fe)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Le=d.getDepthInformation(Me[0]);Le&&Le.isValid&&Le.texture&&v.init(Le,s.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let Le=0;Le<Me.length;Le++){let Pe=Me[Le].camera;if(Pe){let $e=g[Pe];$e||($e=new ta,g[Pe]=$e);let Fe=d.getCameraImage(Pe);$e.sourceTexture=Fe}}}}for(let Me=0;Me<R.length;Me++){let Ce=T[Me],Se=R[Me];Ce!==null&&Se!==void 0&&Se.update(Ce,xe,l||a)}ve&&ve(oe,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),x=null}let we=new Ld;we.setAnimationLoop(de),this.setAnimationLoop=function(oe){ve=oe},this.dispose=function(){}}},py=new Ve,Vd=new at;Vd.set(-1,0,0,0,1,0,0,0,1);function my(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,fu(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,y,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),d(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,w)):g.isMeshMatcapMaterial?(r(v,g),x(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),M(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&c(v,g)):g.isPointsMaterial?o(v,g,y,S):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===bn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===bn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,w=y.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Vd),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function c(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function o(v,g,y,S){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*y,v.scale.value=S*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,y){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,g){g.matcap&&(v.matcap.value=g.matcap)}function M(v,g){let y=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gy(i,e,t,n){let s={},r={};function a(y,S){let w=S.program;n.uniformBlockBinding(y,w,s[y.id])}function c(y,S){let w=s[y.id];w===void 0&&(x(y),w=o(y),s[y.id]=w,y.addEventListener("dispose",v));let R=S.program;n.updateUBOMapping(y,R);let T=e.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function o(y){let S=i.createBuffer(),w=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],w=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,p=w.length;T<p;T++){let b=w[T];if(Array.isArray(b))for(let O=0,F=b.length;O<F;O++)u(b[O],T,O,R);else u(b,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,w,R){if(f(y,S,w,R)===!0){let T=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let O=0;O<p.length;O++){let F=p[O],B=M(F,!0);d(F,y.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,S,w){typeof y=="number"||typeof y=="boolean"?S[w]=y:y.isMatrix3?(S[w]=y.elements[0],S[w+1]=y.elements[1],S[w+2]=y.elements[2],S[w+3]=0,S[w+4]=y.elements[3],S[w+5]=y.elements[4],S[w+6]=y.elements[5],S[w+7]=0,S[w+8]=y.elements[6],S[w+9]=y.elements[7],S[w+10]=y.elements[8],S[w+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-w),w):y.toArray(S,w)}function f(y,S,w,R){let T=y.value,p=S+"_"+w;if(Array.isArray(T)){R[p]===void 0&&(R[p]=[]);let b=R[p],O=!1;for(let F=0;F<T.length;F++)m(T[F],b,F)===!0&&(O=!0);return O}return m(T,R,p)}function m(y,S,w){if(S[w]===void 0)return typeof y=="number"||typeof y=="boolean"?S[w]=y:ArrayBuffer.isView(y)?S[w]=y.slice():S[w]=y.clone(),!0;{let R=S[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return S[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function x(y){let S=y.uniforms,w=0,R=16;for(let p=0,b=S.length;p<b;p++){let O=Array.isArray(S[p])?S[p]:[S[p]];for(let F=0,B=O.length;F<B;F++){let H=O[F],N=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(S[p])||Array.isArray(H.value),j=w;for(let Q=0,se=N.length;Q<se;Q++){let K=N[Q],le=M(K,k),ve=w%R,de=ve%le.boundary,we=ve+de;w+=de,we!==0&&R-we<le.storage&&(w+=R-we),Q===0&&(j=w),w+=le.storage}let J=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new J((w-j)/Float32Array.BYTES_PER_ELEMENT),H.__offset=j}}let T=w%R;return T>0&&(w+=R-T),y.__size=w,y.__cache={},this}function M(y,S){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(y){let S=y.target;S.removeEventListener("dispose",v),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:c,dispose:g}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function xy(){return Ei===null&&(Ei=new hi(vy,16,16,as,un),Ei.name="DFG_LUT",Ei.minFilter=Ft,Ei.magFilter=Ft,Ei.wrapS=vn,Ei.wrapT=vn,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Nc=class{constructor(e={}){let{canvas:t=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=yn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=m,v=new Set([Jo,Yo,jo]),g=new Set([yn,Gn,mr,Ts,Xo,Ko]),y=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,p=[],b=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,B=!1,H=null,N=null,k=null,j=null;this._outputColorSpace=cn;let J=0,Q=0,se=null,K=-1,le=null,ve=new Be,de=new Be,we=null,oe=new ut(0),xe=0,Me=t.width,Ce=t.height,Se=1,De=null,He=null,Le=new Be(0,0,Me,Ce),Pe=new Be(0,0,Me,Ce),$e=!1,Fe=new _i,ot=new Co,je=!1,Pt=!1,ct=new Ve,it=new ce,Et=new Be,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ct(){return se===null?Se:1}let Z=n;function Ye(C,X){return t.getContext(C,X)}let Te,P,G,te,ie,ue,E,h,_,I,A,D,V,z,U,Y,ee,L,W,re,q,$,ae;try{let C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",pe,!1),Z===null){let X="webgl2";if(Z=Ye(X,C),Z===null)throw Ye(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(C){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),lt("WebGLRenderer: "+C.message),C}function be(){Te=new Cx(Z),Te.init(),q=new hy(Z,Te),P=new xx(Z,Te,e,q),G=new ly(Z,Te),P.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),N=Z.createFramebuffer(),k=Z.createFramebuffer(),j=Z.createFramebuffer(),te=new Lx(Z),ie=new Yb,ue=new uy(Z,Te,G,ie,P,q,te),E=new Rx(F),h=new I0(Z),$=new gx(Z,h),_=new Px(Z,h,te,$),I=new Fx(Z,_,h,$,te),L=new Dx(Z,P,ue),U=new bx(ie),A=new jb(F,E,Te,P,$,U),D=new my(F,ie),V=new Zb,z=new iy(Te),ee=new mx(F,E,G,I,x,o),Y=new cy(F,I,P),ae=new gy(Z,te,P,G),W=new vx(Z,Te,te),re=new Ix(Z,Te,te),te.programs=A.programs,F.capabilities=P,F.extensions=Te,F.properties=ie,F.renderLists=V,F.shadowMap=Y,F.state=G,F.info=te}M!==yn&&(O=new Ux(M,t.width,t.height,c,s,r));let ne=new Au(F,Z);this.xr=ne,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let C=Te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(C){C===void 0||C===Se||(Se=C,this.setSize(Me,Ce,!1))},this.getSize=function(C){return C.set(Me,Ce)},this.setSize=function(C,X,me=!0){if(ne.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=C,Ce=X,t.width=Math.floor(C*Se),t.height=Math.floor(X*Se),me===!0&&(t.style.width=C+"px",t.style.height=X+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(Me*Se,Ce*Se).floor()},this.setDrawingBufferSize=function(C,X,me){Me=C,Ce=X,Se=me,t.width=Math.floor(C*me),t.height=Math.floor(X*me),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(M===yn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ve)},this.getViewport=function(C){return C.copy(Le)},this.setViewport=function(C,X,me,he){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,X,me,he),G.viewport(ve.copy(Le).multiplyScalar(Ct()).round())},this.getScissor=function(C){return C.copy(Pe)},this.setScissor=function(C,X,me,he){C.isVector4?Pe.set(C.x,C.y,C.z,C.w):Pe.set(C,X,me,he),G.scissor(de.copy(Pe).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(C){G.setScissorTest($e=C)},this.setOpaqueSort=function(C){De=C},this.setTransparentSort=function(C){He=C},this.getClearColor=function(C){return C.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,me=!0){let he=0;if(C){let fe=!1;if(se!==null){let Ne=se.texture.format;fe=v.has(Ne)}if(fe){let Ne=se.texture.type,We=g.has(Ne),Ue=ee.getClearColor(),ke=ee.getClearAlpha(),et=Ue.r,Je=Ue.g,dt=Ue.b;We?(y[0]=et,y[1]=Je,y[2]=dt,y[3]=ke,Z.clearBufferuiv(Z.COLOR,0,y)):(S[0]=et,S[1]=Je,S[2]=dt,S[3]=ke,Z.clearBufferiv(Z.COLOR,0,S))}else he|=Z.COLOR_BUFFER_BIT}X&&(he|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(he|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&Z.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),H=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),O!==null&&O.dispose(),ee.dispose(),V.dispose(),z.dispose(),ue.dispose(),ie.dispose(),E.dispose(),I.dispose(),_.dispose(),$.dispose(),ae.dispose(),A.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Jt),ne.removeEventListener("sessionend",Ht),Rt.stop()};function Ee(C){C.preventDefault(),Wr("WebGLRenderer: Context Lost."),B=!0}function Ae(){Wr("WebGLRenderer: Context Restored."),B=!1;let C=te.autoReset,X=Y.enabled,me=Y.autoUpdate,he=Y.needsUpdate,fe=Y.type;be(),te.autoReset=C,Y.enabled=X,Y.autoUpdate=me,Y.needsUpdate=he,Y.type=fe}function pe(C){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ie(C){let X=C.target;X.removeEventListener("dispose",Ie),rt(X)}function rt(C){ft(C),ie.remove(C)}function ft(C){let X=ie.get(C).programs;X!==void 0&&(X.forEach(function(me){A.releaseProgram(me)}),(C.isShaderMaterial||C.isNodeMaterial)&&A.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,me,he,fe,Ne){X===null&&(X=ht);let We=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,Ue=Bt(C,X,me,he,fe);G.setMaterial(he,We);let ke=me.index,et=1;if(he.wireframe===!0){if(ke=_.getWireframeAttribute(me),ke===void 0)return;et=2}let Je=me.drawRange,dt=me.attributes.position,Qe=Je.start*et,xt=(Je.start+Je.count)*et;Ne!==null&&(Qe=Math.max(Qe,Ne.start*et),xt=Math.min(xt,(Ne.start+Ne.count)*et)),ke!==null?(Qe=Math.max(Qe,0),xt=Math.min(xt,ke.count)):dt!=null&&(Qe=Math.max(Qe,0),xt=Math.min(xt,dt.count));let en=xt-Qe;if(en<0||en===1/0)return;$.setup(fe,he,Ue,me,ke);let qt,Gt=W;if(ke!==null&&(qt=h.get(ke),Gt=re,Gt.setIndex(qt)),fe.isMesh)he.wireframe===!0?(G.setLineWidth(he.wireframeLinewidth*Ct()),Gt.setMode(Z.LINES)):Gt.setMode(Z.TRIANGLES);else if(fe.isLine){let _n=he.linewidth;_n===void 0&&(_n=1),G.setLineWidth(_n*Ct()),fe.isLineSegments?Gt.setMode(Z.LINES):fe.isLineLoop?Gt.setMode(Z.LINE_LOOP):Gt.setMode(Z.LINE_STRIP)}else fe.isPoints?Gt.setMode(Z.POINTS):fe.isSprite&&Gt.setMode(Z.TRIANGLES);if(fe.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Gt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let _n=fe._multiDrawStarts,Ze=fe._multiDrawCounts,Pn=fe._multiDrawCount,Dt=ke?h.get(ke).bytesPerElement:1,us=ie.get(he).currentProgram.getUniforms();for(let Mn=0;Mn<Pn;Mn++)us.setValue(Z,"_gl_DrawID",Mn),Gt.render(_n[Mn]/Dt,Ze[Mn])}else if(fe.isInstancedMesh)Gt.renderInstances(Qe,en,fe.count);else if(me.isInstancedBufferGeometry){let _n=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ze=Math.min(me.instanceCount,_n);Gt.renderInstances(Qe,en,Ze)}else Gt.render(Qe,en)};function Mt(C,X,me,he){H!==null&&C.isNodeMaterial&&H.setObject(he,C),je===!0&&U.setState(C,me,!1),C.transparent===!0&&C.side===vt&&C.forceSinglePass===!1?(C.side=bn,C.needsUpdate=!0,ze(C,X,he),C.side=$n,C.needsUpdate=!0,ze(C,X,he),C.side=vt):ze(C,X,he)}this.compile=function(C,X,me=null){me===null&&(me=C),H!==null&&H.renderStart(C,X,me),T=z.get(me),T.init(X),b.push(T),me.traverseVisible(function(fe){fe.isLight&&fe.layers.test(X.layers)&&(T.pushLight(fe),fe.castShadow&&T.pushShadow(fe))}),C!==me&&C.traverseVisible(function(fe){fe.isLight&&fe.layers.test(X.layers)&&(T.pushLight(fe),fe.castShadow&&T.pushShadow(fe))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Pt=this.localClippingEnabled,je=U.init(this.clippingPlanes,Pt),je===!0&&U.setGlobalState(this.clippingPlanes,X),H!==null&&Y.render(T.state.shadowsArray,me,X);let he=new Set;return C.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Ne=fe.material;if(Ne)if(Array.isArray(Ne))for(let We=0;We<Ne.length;We++){let Ue=Ne[We];Mt(Ue,me,X,fe),he.add(Ue)}else Mt(Ne,me,X,fe),he.add(Ne)}),T=b.pop(),H!==null&&H.renderEnd(),he},this.compileAsync=function(C,X,me=null){let he=this.compile(C,X,me);return new Promise(fe=>{function Ne(){if(he.forEach(function(We){let ke=ie.get(We).currentProgram;(ke===void 0||ke.isReady())&&he.delete(We)}),he.size===0){fe(C);return}setTimeout(Ne,10)}Te.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let It=null;function Yt(C){It&&It(C)}function Jt(){Rt.stop()}function Ht(){Rt.start()}let Rt=new Ld;Rt.setAnimationLoop(Yt),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(C){It=C,ne.setAnimationLoop(C),C===null?Rt.stop():Rt.start()},ne.addEventListener("sessionstart",Jt),ne.addEventListener("sessionend",Ht),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(C,X);let me=ne.enabled===!0&&ne.isPresenting===!0,he=O!==null&&(se===null||me)&&O.begin(F,se);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(X),X=ne.getCamera()),C.isScene===!0&&C.onBeforeRender(F,C,X,se),T=z.get(C,b.length),T.init(X),T.state.textureUnits=ue.getTextureUnits(),b.push(T),ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ot.setFromArrayCamera(X):Fe.setFromProjectionMatrix(ct,Yn,X.reversedDepth),Pt=this.localClippingEnabled,je=U.init(this.clippingPlanes,Pt),R=V.get(C,p.length),R.init(),p.push(R),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let We=F.xr.getDepthSensingMesh();We!==null&&tn(We,X,-1/0,F.sortObjects)}tn(C,X,0,F.sortObjects),R.finish(),H!==null&&H.updateLights(T.state.lightsArray),F.sortObjects===!0&&R.sort(De,He),_t=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,_t&&ee.addToRenderList(R,C),this.info.autoReset===!0&&this.info.reset(),je===!0&&U.beginShadows();let fe=T.state.shadowsArray;if(Y.render(fe,C,X),je===!0&&U.endShadows(),(he&&O.hasRenderPass())===!1){let We=R.opaque,Ue=R.transmissive;if(T.setupLights(),X.isArrayCamera){let ke=X.cameras;if(Ue.length>0)for(let et=0,Je=ke.length;et<Je;et++){let dt=ke[et];Cn(We,Ue,C,dt)}_t&&ee.render(C);for(let et=0,Je=ke.length;et<Je;et++){let dt=ke[et];gn(R,C,dt,dt.viewport)}}else Ue.length>0&&Cn(We,Ue,C,X),_t&&ee.render(C),gn(R,C,X)}se!==null&&Q===0&&(ue.updateMultisampleRenderTarget(se),ue.updateRenderTargetMipmap(se)),he&&O.end(F),C.isScene===!0&&C.onAfterRender(F,C,X),$.resetDefaultState(),K=-1,le=null,b.pop(),b.length>0?(T=b[b.length-1],ue.setTextureUnits(T.state.textureUnits),je===!0&&U.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,H!==null&&H.renderEnd()};function tn(C,X,me,he){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let We=X.isArrayCamera?ot:Fe;if(!C.frustumCulled||C.intersectsFrustum(We)){he&&Et.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);let Ue=I.update(C),ke=C.material;ke.visible&&R.push(C,Ue,ke,me,Et.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let We=X.isArrayCamera?ot:Fe;if(!C.frustumCulled||C.intersectsFrustum(We)){let Ue=I.update(C),ke=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Et.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Et.copy(Ue.boundingSphere.center)),Et.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(ke)){let et=Ue.groups;for(let Je=0,dt=et.length;Je<dt;Je++){let Qe=et[Je],xt=ke[Qe.materialIndex];xt&&xt.visible&&R.push(C,Ue,xt,me,Et.z,Qe,X)}}else ke.visible&&R.push(C,Ue,ke,me,Et.z,null,X)}}}let Ne=C.children;for(let We=0,Ue=Ne.length;We<Ue;We++)tn(Ne[We],X,me,he)}function gn(C,X,me,he){let{opaque:fe,transmissive:Ne,transparent:We}=C;T.setupLightsView(me),je===!0&&U.setGlobalState(F.clippingPlanes,me),he&&G.viewport(ve.copy(he)),fe.length>0&&_e(fe,X,me),Ne.length>0&&_e(Ne,X,me),We.length>0&&_e(We,X,me),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Cn(C,X,me,he){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[he.id]===void 0){let Qe=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[he.id]=new sn(1,1,{generateMipmaps:!0,type:Qe?un:yn,minFilter:mn,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ne=T.state.transmissionRenderTarget[he.id],We=he.viewport||ve;Ne.setSize(We.z*F.transmissionResolutionScale,We.w*F.transmissionResolutionScale);let Ue=F.getRenderTarget(),ke=F.getActiveCubeFace(),et=F.getActiveMipmapLevel();F.setRenderTarget(Ne),F.getClearColor(oe),xe=F.getClearAlpha(),xe<1&&F.setClearColor(16777215,.5),F.clear(),_t&&ee.render(me);let Je=F.toneMapping;F.toneMapping=Qn;let dt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),T.setupLightsView(he),je===!0&&U.setGlobalState(F.clippingPlanes,he),_e(C,me,he),ue.updateMultisampleRenderTarget(Ne),ue.updateRenderTargetMipmap(Ne),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let xt=0,en=X.length;xt<en;xt++){let qt=X[xt],{object:Gt,geometry:_n,material:Ze,group:Pn}=qt;if(Ze.side===vt&&Gt.layers.test(he.layers)){let Dt=Ze.side;Ze.side=bn,Ze.needsUpdate=!0,Oe(Gt,me,he,_n,Ze,Pn),Ze.side=Dt,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(ue.updateMultisampleRenderTarget(Ne),ue.updateRenderTargetMipmap(Ne))}F.setRenderTarget(Ue,ke,et),F.setClearColor(oe,xe),dt!==void 0&&(he.viewport=dt),F.toneMapping=Je}function _e(C,X,me){let he=X.isScene===!0?X.overrideMaterial:null;for(let fe=0,Ne=C.length;fe<Ne;fe++){let We=C[fe],{object:Ue,geometry:ke,group:et}=We,Je=We.material;Je.allowOverride===!0&&he!==null&&(Je=he),Ue.layers.test(me.layers)&&Oe(Ue,X,me,ke,Je,et)}}function Oe(C,X,me,he,fe,Ne){H!==null&&fe.isNodeMaterial&&H.setObject(C,fe),C.onBeforeRender(F,X,me,he,fe,Ne),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),fe.onBeforeRender(F,X,me,he,C,Ne),fe.transparent===!0&&fe.side===vt&&fe.forceSinglePass===!1?(fe.side=bn,fe.needsUpdate=!0,F.renderBufferDirect(me,X,he,fe,C,Ne),fe.side=$n,fe.needsUpdate=!0,F.renderBufferDirect(me,X,he,fe,C,Ne),fe.side=vt):F.renderBufferDirect(me,X,he,fe,C,Ne),C.onAfterRender(F,X,me,he,fe,Ne)}function Xe(C){let X=0;for(let me of C)me.texture!==null&&X++;return X}function ze(C,X,me){X.isScene!==!0&&(X=ht);let he=ie.get(C),fe=T.state.lights,Ne=T.state.shadowsArray,We=fe.state.version,Ue=A.getParameters(C,fe.state,Ne,X,me,T.state.lightProbeGridArray),ke=A.getProgramCacheKey(Ue),et=he.programs;he.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,he.fog=X.fog;let Je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;he.envMap=E.get(C.envMap||he.environment,Je),he.envMapRotation=he.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,et===void 0&&(C.addEventListener("dispose",Ie),et=new Map,he.programs=et,he.programVariants=new Map);let dt=et.get(ke);if(dt!==void 0){if(he.currentProgram===dt&&he.lightsStateVersion===We)return qe(C,Ue),dt}else Ue.uniforms=A.getUniforms(C),H!==null&&C.isNodeMaterial&&H.build(C,me,Ue),C.onBeforeCompile(Ue,F),dt=A.acquireProgram(Ue,ke),et.set(ke,dt),he.uniforms=Ue.uniforms;let Qe=he.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qe.clippingPlanes=U.uniform),qe(C,Ue),he.needsLights=Zt(C),he.lightsStateVersion=We,he.needsLights&&(Qe.ambientLightColor.value=fe.state.ambient,Qe.sunLights.value=fe.state.sun,Qe.sunLightShadows.value=fe.state.sunShadow,Qe.directionalLights.value=fe.state.directional,Qe.directionalLightShadows.value=fe.state.directionalShadow,Qe.spotLights.value=fe.state.spot,Qe.spotLightShadows.value=fe.state.spotShadow,Qe.rectAreaLights.value=fe.state.rectArea,Qe.ltc_1.value=fe.state.rectAreaLTC1,Qe.ltc_2.value=fe.state.rectAreaLTC2,Qe.pointLights.value=fe.state.point,Qe.pointLightShadows.value=fe.state.pointShadow,Qe.hemisphereLights.value=fe.state.hemi,Qe.sunShadowMatrix.value=fe.state.sunShadowMatrix,Qe.sunShadowCascade.value=fe.state.sunShadowCascade,Qe.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Qe.spotLightMatrix.value=fe.state.spotLightMatrix,Qe.spotLightMap.value=fe.state.spotLightMap,Qe.pointShadowMatrix.value=fe.state.pointShadowMatrix),he.numLightProbeGrids=Xe(T.state.lightProbeGridArray),he.currentProgram=dt,he.uniformsList=null,dt}function st(C,X,me,he,fe){let Ne=ie.get(C),We=Ne.currentProgram.id+","+he+","+fe,Ue=Ne.programVariants.get(We);return Ue===void 0?(Ue=ze(C,X,me),Ne.programVariants.set(We,Ue)):(Ne.currentProgram=Ue,Ne.uniformsList=null,Ne.outputColorSpace=he,Ne.toneMapping=fe),Ue}function St(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=xr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function qe(C,X){let me=ie.get(C);me.outputColorSpace=X.outputColorSpace,me.batching=X.batching,me.batchingColor=X.batchingColor,me.instancing=X.instancing,me.instancingColor=X.instancingColor,me.instancingMorph=X.instancingMorph,me.skinning=X.skinning,me.morphTargets=X.morphTargets,me.morphNormals=X.morphNormals,me.morphColors=X.morphColors,me.morphTargetsCount=X.morphTargetsCount,me.numClippingPlanes=X.numClippingPlanes,me.numIntersection=X.numClipIntersection,me.vertexAlphas=X.vertexAlphas,me.vertexTangents=X.vertexTangents,me.toneMapping=X.toneMapping}function Bt(C,X,me,he,fe){X.isScene!==!0&&(X=ht),ue.resetTextureUnits();let Ne=X.fog,We=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?X.environment:null,Ue=se===null?F.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:wt.workingColorSpace,ke=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,et=E.get(he.envMap||We,ke),Je=he.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,dt=!!me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Qe=!!me.morphAttributes.position,xt=!!me.morphAttributes.normal,en=!!me.morphAttributes.color,qt=Qn;he.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(qt=F.toneMapping);let Gt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,_n=Gt!==void 0?Gt.length:0,Ze=ie.get(he),Pn=T.state.lights;if(je===!0&&(Pt===!0||C!==le)){let Wt=C===le&&he.id===K;U.setState(he,C,Wt)}let Dt=!1,us=!1;he.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Pn.state.version||fe.isBatchedMesh&&Ze.batching===!1||!fe.isBatchedMesh&&Ze.batching===!0||fe.isBatchedMesh&&Ze.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&Ze.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&Ze.instancing===!1||!fe.isInstancedMesh&&Ze.instancing===!0||fe.isSkinnedMesh&&Ze.skinning===!1||!fe.isSkinnedMesh&&Ze.skinning===!0||fe.isInstancedMesh&&Ze.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&Ze.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&Ze.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&Ze.instancingMorph===!1&&fe.morphTexture!==null||Ze.envMap!==et||he.fog===!0&&Ze.fog!==Ne||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==U.numPlanes||Ze.numIntersection!==U.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==dt||Ze.morphTargets!==Qe||Ze.morphNormals!==xt||Ze.morphColors!==en||Ze.morphTargetsCount!==_n||Ze.numLightProbeGrids!==Xe(T.state.lightProbeGridArray)?Dt=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==qt)&&(us=!0):(Dt=!0,Ze.__version=he.version);let Mn=Ze.currentProgram;(Dt===!0||us===!0)&&(Mn=us===!0?st(he,X,fe,Ue,qt):ze(he,X,fe),H&&he.isNodeMaterial&&H.onUpdateProgram(he,Mn,Ze));let za=!1,Zi=!1,hs=!1,Lt=Mn.getUniforms(),pn=Ze.uniforms;if(G.useProgram(Mn.program)&&(za=!0,Zi=!0,hs=!0),he.id!==K&&(K=he.id,Zi=!0),za||le!==C){G.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue(Z,"projectionMatrix",C.projectionMatrix),Lt.setValue(Z,"viewMatrix",C.matrixWorldInverse);let on=Lt.map.cameraPosition;on!==void 0&&on.setValue(Z,it.setFromMatrixPosition(C.matrixWorld)),P.logarithmicDepthBuffer&&Lt.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Lt.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),le!==C&&(le=C,Zi=!0,hs=!0)}if(Ze.needsLights&&(Pn.state.sunShadowMap.length>0&&Lt.setValue(Z,"sunShadowMap",Pn.state.sunShadowMap,ue),Pn.state.directionalShadowMap.length>0&&Lt.setValue(Z,"directionalShadowMap",Pn.state.directionalShadowMap,ue),Pn.state.spotShadowMap.length>0&&Lt.setValue(Z,"spotShadowMap",Pn.state.spotShadowMap,ue),Pn.state.pointShadowMap.length>0&&Lt.setValue(Z,"pointShadowMap",Pn.state.pointShadowMap,ue)),fe.isSkinnedMesh){Lt.setOptional(Z,fe,"bindMatrix"),Lt.setOptional(Z,fe,"bindMatrixInverse");let Wt=fe.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Lt.setValue(Z,"boneTexture",Wt.boneTexture,ue))}fe.isBatchedMesh&&(Lt.setOptional(Z,fe,"batchingTexture"),Lt.setValue(Z,"batchingTexture",fe._matricesTexture,ue),Lt.setOptional(Z,fe,"batchingIdTexture"),Lt.setValue(Z,"batchingIdTexture",fe._indirectTexture,ue),Lt.setOptional(Z,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Lt.setValue(Z,"batchingColorTexture",fe._colorsTexture,ue));let ii=me.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&L.update(fe,me,Mn),(Zi||Ze.receiveShadow!==fe.receiveShadow)&&(Ze.receiveShadow=fe.receiveShadow,Lt.setValue(Z,"receiveShadow",fe.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&X.environment!==null&&(pn.envMapIntensity.value=X.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=xy()),Zi){if(Lt.setValue(Z,"toneMappingExposure",F.toneMappingExposure),Ze.needsLights&&kt(pn,hs),Ne&&he.fog===!0&&D.refreshFogUniforms(pn,Ne),D.refreshMaterialUniforms(pn,he,Se,Ce,T.state.transmissionRenderTarget[C.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Wt=w,on=0;for(let di of T.state.lightProbeGridArray)di.texture!==null&&(Wt.textures[on]=di.texture,Wt.min[on]=di.boundingBox.min,Wt.max[on]=di.boundingBox.max,Wt.resolution[on]=di.resolution,Wt.intensity[on]=di.intensity,on++);for(let di in Wt)Wt[di].length=on;pn.probesSH.value=Wt.textures,pn.probesMin.value=Wt.min,pn.probesMax.value=Wt.max,pn.probesResolution.value=Wt.resolution,pn.probesIntensity.value=Wt.intensity}xr.upload(Z,St(Ze),pn,ue)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(xr.upload(Z,St(Ze),pn,ue),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Lt.setValue(Z,"center",fe.center),Lt.setValue(Z,"modelViewMatrix",fe.modelViewMatrix),Lt.setValue(Z,"normalMatrix",fe.normalMatrix),Lt.setValue(Z,"modelMatrix",fe.matrixWorld),he.uniformsGroups!==void 0){let Wt=he.uniformsGroups;for(let on=0,di=Wt.length;on<di;on++){let Dh=Wt[on];ae.update(Dh,Mn),ae.bind(Dh,Mn)}}return Mn}function kt(C,X){C.ambientLightColor.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Zt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(C,X,me){let he=ie.get(C);he.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),ie.get(C.texture).__webglTexture=X,ie.get(C.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let me=ie.get(C);me.__webglFramebuffer=X,me.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,me=0){se=C,J=X,Q=me;let he=null,fe=!1,Ne=!1;if(C){let Ue=ie.get(C);if(Ue.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(Z.FRAMEBUFFER,Ue.__webglFramebuffer),ve.copy(C.viewport),de.copy(C.scissor),we=C.scissorTest,G.viewport(ve),G.scissor(de),G.setScissorTest(we),K=-1;return}else if(Ue.__webglFramebuffer===void 0)ue.setupRenderTarget(C);else if(Ue.__hasExternalTextures)ue.rebindTextures(C,ie.get(C.texture).__webglTexture,ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Je=C.depthTexture;if(Ue.__boundDepthTexture!==Je){if(Je!==null&&ie.has(Je)&&(C.width!==Je.image.width||C.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);let et=ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(et[X])?he=et[X][me]:he=et[X],fe=!0):C.samples>0&&ue.useMultisampledRTT(C)===!1?he=ie.get(C).__webglMultisampledFramebuffer:Array.isArray(et)?he=et[me]:he=et,ve.copy(C.viewport),de.copy(C.scissor),we=C.scissorTest}else ve.copy(Le).multiplyScalar(Se).round(),de.copy(Pe).multiplyScalar(Se).round(),we=$e;if(me!==0&&(he=N),G.bindFramebuffer(Z.FRAMEBUFFER,he)&&G.drawBuffers(C,he),G.viewport(ve),G.scissor(de),G.setScissorTest(we),fe){let Ue=ie.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,me)}else if(Ne){let Ue=X;for(let ke=0;ke<C.textures.length;ke++){let et=ie.get(C.textures[ke]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ke,et.__webglTexture,me,Ue)}}else if(C!==null&&me!==0){let Ue=ie.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ue.__webglTexture,me)}K=-1};function Un(C){let X=ie.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=P.textureFormatReadable(C.format),X.__typeReadable=P.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,me,he,fe,Ne,We,Ue=0){if(!(C&&C.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke){let et=G.getBoundFramebuffer(Z.READ_FRAMEBUFFER);G.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);try{let Je=C.textures[Ue],dt=Je.format,Qe=Je.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);let xt=Un(Je);if(xt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-he&&me>=0&&me<=C.height-fe&&Z.readPixels(X,me,he,fe,q.convert(dt),q.convert(Qe),Ne)}finally{G.bindFramebuffer(Z.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(C,X,me,he,fe,Ne,We,Ue=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke)if(X>=0&&X<=C.width-he&&me>=0&&me<=C.height-fe){let et=G.getBoundFramebuffer(Z.READ_FRAMEBUFFER);G.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);let Je=C.textures[Ue],dt=Je.format,Qe=Je.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);let xt=Un(Je);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,en),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ne.byteLength,Z.STREAM_READ),Z.readPixels(X,me,he,fe,q.convert(dt),q.convert(Qe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),G.bindFramebuffer(Z.READ_FRAMEBUFFER,et);let qt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await rd(Z,qt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,en),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ne),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(en),Z.deleteSync(qt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,me=0){let he=Math.pow(2,-me),fe=Math.floor(C.image.width*he),Ne=Math.floor(C.image.height*he),We=X!==null?X.x:0,Ue=X!==null?X.y:0;ue.setTexture2D(C,0),G.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,me,0,0,We,Ue,fe,Ne),G.unbindTexture()},this.copyTextureToTexture=function(C,X,me=null,he=null,fe=0,Ne=0){let We,Ue,ke,et,Je,dt,Qe,xt,en,qt=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(me!==null)We=me.max.x-me.min.x,Ue=me.max.y-me.min.y,ke=me.isBox3?me.max.z-me.min.z:1,et=me.min.x,Je=me.min.y,dt=me.isBox3?me.min.z:0;else{let Lt=Math.pow(2,-fe);We=Math.floor(C.width*Lt),Ue=Math.floor(C.height*Lt),C.isDataArrayTexture?ke=qt.depth:C.isData3DTexture?ke=Math.floor(qt.depth*Lt):ke=1,et=0,Je=0,dt=0}he!==null?(Qe=he.x,xt=he.y,en=he.z):(Qe=0,xt=0,en=0);let Gt=q.convert(X.format),_n=q.convert(X.type),Ze;X.isData3DTexture?(ue.setTexture3D(X,0),Ze=Z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ue.setTexture2DArray(X,0),Ze=Z.TEXTURE_2D_ARRAY):(ue.setTexture2D(X,0),Ze=Z.TEXTURE_2D),G.activeTexture(Z.TEXTURE0),G.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(Z.UNPACK_ALIGNMENT,X.unpackAlignment);let Pn=G.getParameter(Z.UNPACK_ROW_LENGTH),Dt=G.getParameter(Z.UNPACK_IMAGE_HEIGHT),us=G.getParameter(Z.UNPACK_SKIP_PIXELS),Mn=G.getParameter(Z.UNPACK_SKIP_ROWS),za=G.getParameter(Z.UNPACK_SKIP_IMAGES);G.pixelStorei(Z.UNPACK_ROW_LENGTH,qt.width),G.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qt.height),G.pixelStorei(Z.UNPACK_SKIP_PIXELS,et),G.pixelStorei(Z.UNPACK_SKIP_ROWS,Je),G.pixelStorei(Z.UNPACK_SKIP_IMAGES,dt);let Zi=C.isDataArrayTexture||C.isData3DTexture,hs=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let Lt=ie.get(C),pn=ie.get(X),ii=ie.get(Lt.__renderTarget),Wt=ie.get(pn.__renderTarget);G.bindFramebuffer(Z.READ_FRAMEBUFFER,ii.__webglFramebuffer),G.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let on=0;on<ke;on++)Zi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ie.get(C).__webglTexture,fe,dt+on),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ie.get(X).__webglTexture,Ne,en+on)),Z.blitFramebuffer(et,Je,et+We,Je+Ue,Qe,xt,Qe+We,xt+Ue,Z.DEPTH_BUFFER_BIT,Z.NEAREST);G.bindFramebuffer(Z.READ_FRAMEBUFFER,null),G.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(fe!==0||C.isRenderTargetTexture||ie.has(C)){let Lt=ie.get(C),pn=ie.get(X);G.bindFramebuffer(Z.READ_FRAMEBUFFER,k),G.bindFramebuffer(Z.DRAW_FRAMEBUFFER,j);for(let ii=0;ii<ke;ii++)Zi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Lt.__webglTexture,fe,dt+ii):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Lt.__webglTexture,fe),hs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,pn.__webglTexture,Ne,en+ii):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,pn.__webglTexture,Ne),fe!==0?Z.blitFramebuffer(et,Je,et+We,Je+Ue,Qe,xt,Qe+We,xt+Ue,Z.COLOR_BUFFER_BIT,Z.NEAREST):hs?Z.copyTexSubImage3D(Ze,Ne,Qe,xt,en+ii,et,Je,We,Ue):Z.copyTexSubImage2D(Ze,Ne,Qe,xt,et,Je,We,Ue);G.bindFramebuffer(Z.READ_FRAMEBUFFER,null),G.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else hs?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Ze,Ne,Qe,xt,en,We,Ue,ke,Gt,_n,qt.data):X.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ze,Ne,Qe,xt,en,qt.width,qt.height,ke,Gt,qt.data):Z.texSubImage3D(Ze,Ne,Qe,xt,en,We,Ue,ke,Gt,_n,qt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ne,Qe,xt,We,Ue,Gt,_n,qt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ne,Qe,xt,qt.width,qt.height,Gt,qt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ne,Qe,xt,We,Ue,Gt,_n,qt);G.pixelStorei(Z.UNPACK_ROW_LENGTH,Pn),G.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Dt),G.pixelStorei(Z.UNPACK_SKIP_PIXELS,us),G.pixelStorei(Z.UNPACK_SKIP_ROWS,Mn),G.pixelStorei(Z.UNPACK_SKIP_IMAGES,za),Ne===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ze),G.unbindTexture()},this.initRenderTarget=function(C){ie.get(C).__webglFramebuffer===void 0&&ue.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ue.setTextureCube(C,0):C.isData3DTexture?ue.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ue.setTexture2DArray(C,0):ue.setTexture2D(C,0),G.unbindTexture()},this.resetState=function(){J=0,Q=0,se=null,G.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var by=new Float64Array(1),vS=new Int32Array(by.buffer);function Eu(i,e){if(e===iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vr||e===Sa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===vr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Hd(i){let e=new Map,t=new Map,n=i.clone();return qd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qd(i.children[n],e.children[n],t)}var Bc=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new zc(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ju(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);a=Xi.resolveURL(l,this.path)}else a=Xi.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new or(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Yd){try{a[At.KHR_BINARY_GLTF]=new Yu(e)}catch(d){s&&s(d);return}r=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case At.KHR_MATERIALS_UNLIT:a[d]=new Lu;break;case At.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ju(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[d]=new Zu;break;case At.KHR_MESH_QUANTIZATION:a[d]=new $u;break;default:f.indexOf(d)>=0&&c[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function yy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Iu=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ut(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],xn);let d=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new la(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ca(u),l.distance=d;break;case"spot":l=new oa(u),l.distance=d,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),Pi(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},Lu=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return yi}extendParams(e,t,n){let s=[];e.color=new ut(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,cn))}return Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(r,r)}return Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ut(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,cn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ut().setRGB(r[0],r[1],r[2],xn),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ut().setRGB(r[0],r[1],r[2],xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,cn)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Xu=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},Ku=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(m),u,d,f,s.mode,s.filter),m})})}else return null}},ju=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ei.TRIANGLES&&l.mode!==ei.TRIANGLE_STRIP&&l.mode!==ei.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(u=>(o[l]=u,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,m=[];for(let x of d){let M=new Ve,v=new ce,g=new gt,y=new ce(1,1,1),S=new Jr(x.geometry,x.material,f);for(let R=0;R<f;R++)o.TRANSLATION&&v.fromBufferAttribute(o.TRANSLATION,R),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,R),o.SCALE&&y.fromBufferAttribute(o.SCALE,R),S.setMatrixAt(R,M.compose(v,g,y));let w=null;for(let R in o)if(R==="_COLOR_0"){let T=o[R];S.instanceColor=new Kt(T.array,T.itemSize,T.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(w===null){let p=S.geometry;w=new bt,w.name=p.name;for(let b in p.attributes)w.setAttribute(b,p.attributes[b]);for(let b in p.morphAttributes)w.morphAttributes[b]=p.morphAttributes[b];p.index!==null&&w.setIndex(p.index),w.morphTargetsRelative=p.morphTargetsRelative;for(let b of p.groups)w.addGroup(b.start,b.count,b.materialIndex);p.boundingBox!==null&&(w.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(w.boundingSphere=p.boundingSphere.clone()),w.drawRange.start=p.drawRange.start,w.drawRange.count=p.drawRange.count,w.userData=Object.assign({},p.userData),S.geometry=w}let T=o[R];w.setAttribute(R,new Kt(T.array,T.itemSize,T.normalized))}$t.prototype.copy.call(S,x),this.parser.assignFinalMaterial(S),m.push(S)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},Yd="glTF",Ca=12,Wd={JSON:1313821514,BIN:5130562},Yu=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ca,r=new DataView(e,Ca),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Wd.JSON){let l=new Uint8Array(e,Ca+a,c);this.content=n.decode(l)}else if(o===Wd.BIN){let l=Ca+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let u in a){let d=eh[u]||u.toLowerCase();c[d]=a[u]}for(let u in e.attributes){let d=eh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],m=_r[f.componentType];l[d]=m.name,o[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(m){for(let x in m.attributes){let M=m.attributes[x],v=o[x];v!==void 0&&(M.normalized=v)}d(m)},c,l,xn,f)})})}},Zu=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$u=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},kc=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,u=s-t,d=(n-t)/u,f=d*d,m=f*d,x=e*l,M=x-l,v=-2*m+3*f,g=m-f,y=1-v,S=g-f+d;for(let w=0;w!==c;w++){let R=a[M+w+c],T=a[M+w+o]*u,p=a[x+w+c],b=a[x+w]*u;r[w]=y*R+S*T+v*p+g*b}return r}},_y=new gt,Qu=class extends kc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return _y.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xd={9728:Ot,9729:Ft,9984:pr,9985:qo,9986:ga,9987:mn},Kd={33071:vn,33648:Xs,10497:On},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},My={CUBICSPLINE:void 0,LINEAR:xs,STEP:vs},Cu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _s({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function Es(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],c=[],o=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;c.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;o.push(f)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ty(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ay(i){let e,t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=i.indices+":"+Pu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Pu(i.targets[n]);return e}function Pu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function th(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ey(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ry=new Ve,nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new or(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Es(r,c,s),Pi(c,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,u]of a.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Xi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ru[s.type],c=_r[s.componentType],o=s.normalized===!0,l=new c(s.count*a);return Promise.resolve(new pt(l,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=Ru[s.type],l=_r[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*o,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,M,v;if(m&&m!==d){let g=Math.floor(f/m),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(y);S||(M=new l(c,g*m,s.count*m/u),S=new tr(M,m/u),t.cache.add(y,S)),v=new nr(S,o,f%m/u,x)}else c===null?M=new l(s.count*o):M=new l(c,f,s.count*o),v=new pt(M,o,x);if(s.sparse!==void 0){let g=Ru.SCALAR,y=_r[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,R=new y(a[1],S,s.sparse.count*g),T=new l(a[2],w,s.sparse.count*o);c!==null&&(v=new pt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let p=0,b=R.length;p<b;p++){let O=R[p];if(v.setX(O,T[p*o]),o>=2&&v.setY(O,T[p*o+1]),o>=3&&v.setZ(O,T[p*o+2]),o>=4&&v.setW(O,T[p*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=x}return v})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Xd[f.magFilter]||Ft,u.minFilter=Xd[f.minFilter]||mn,u.wrapS=Kd[f.wrapS]||On,u.wrapT=Kd[f.wrapT]||On,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ot&&u.minFilter!==Ft,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(m,x){t.parse(f,m,x)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let m=new Blob([f],{type:a.mimeType});return o=c.createObjectURL(m),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(m,x){let M=m;t.isImageBitmapLoader===!0&&(M=function(v){let g=new nn(v);g.needsUpdate=!0,m(g)}),t.load(Xi.resolveURL(f,r.path),M,void 0,x)})})}let d=u.then(function(f){return l===!0&&c.revokeObjectURL(o),Pi(f,a),f.userData.mimeType=a.mimeType||Ey(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new rr,Bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new sr,Bn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(s||r||a){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return _s}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},l=[];if(o[At.KHR_MATERIALS_UNLIT]){let d=s[At.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(c,r,t))}else{let d=r.pbrMetallicRoughness||{};if(c.color=new ut(1,1,1),c.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],xn),c.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",d.baseColorTexture,cn)),c.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,c.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=vt);let u=r.alphaMode||Cu.OPAQUE;if(u===Cu.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===Cu.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==yi&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;c.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==yi&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==yi){let d=r.emissiveFactor;c.emissive=new ut().setRGB(d[0],d[1],d[2],xn)}return r.emissiveTexture!==void 0&&a!==yi&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,cn)),Promise.all(l).then(function(){let d=new a(c);return r.name&&(d.name=r.name),Pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Es(s,d,r),d})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return jd(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],u=Ay(l),d=s[u];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=jd(new bt,l,t),l.mode===ei.TRIANGLE_STRIP?f=f.then(m=>Eu(m,Sa)):l.mode===ei.TRIANGLE_FAN&&(f=f.then(m=>Eu(m,vr))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let u=a[o].material===void 0?Sy(this.cache):this.getDependency("material",a[o].material);c.push(u)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),u=o[o.length-1],d=[];for(let m=0,x=u.length;m<x;m++){let M=u[m],v=a[m],g,y=l[m];if(v.mode===ei.TRIANGLES||v.mode===ei.TRIANGLE_STRIP||v.mode===ei.TRIANGLE_FAN||v.mode===void 0){let S=r.isSkinnedMesh===!0,w=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");S&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&w?new jr(M,y):new zt(M,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(v.mode===ei.LINES)g=new Zr(M,y);else if(v.mode===ei.LINE_STRIP)g=new ys(M,y);else if(v.mode===ei.LINE_LOOP)g=new $r(M,y);else if(v.mode===ei.POINTS)g=new zn(M,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ty(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Pi(g,r),v.extensions&&Es(s,g,v),t.assignFinalMaterial(g),d.push(g)}for(let m=0,x=d.length;m<x;m++)t.associations.set(d[m],{meshes:e,primitives:m});if(d.length===1)return r.extensions&&Es(s,d[0],r),d[0];let f=new li;r.extensions&&Es(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,x=d.length;m<x;m++)f.add(d[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Cc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,c=[],o=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){c.push(d);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yr(c,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],o=[],l=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let m=s.channels[d],x=s.samplers[m.sampler],M=m.target,v=M.node,g=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;M.node!==void 0&&(a.push(this.getDependency("node",v)),c.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",y)),l.push(x),u.push(M))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],m=d[1],x=d[2],M=d[3],v=d[4],g=[];for(let S=0,w=f.length;S<w;S++){let R=f[S],T=m[S],p=x[S],b=M[S],O=v[S];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let F=n._createAnimationTracks(R,T,p,b,O);if(F)for(let B=0;B<F.length;B++)g.push(F[B])}let y=new sa(r,void 0,g);return Pi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)a.push(n.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(f,Ry)});for(let m=0,x=d.length;m<x;m++)u.add(d[m]);if(u.userData.pivot!==void 0&&d.length>0){let m=u.userData.pivot,x=d[0];u.pivot=new ce().fromArray(m),u.position.x-=m[0],u.position.y-=m[1],u.position.z-=m[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new ir:l.length>1?u=new li:l.length===1?u=l[0]:u=new $t,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Pi(u,r),r.extensions&&Es(n,u,r),r.matrix!==void 0){let d=new Ve;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new li;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&Es(t,r,n);let a=n.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(s.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let u=0,d=o.length;u<d;u++){let f=o[u];f.parent!==null?r.add(Hd(f)):r.add(f)}let l=u=>{let d=new Map;for(let[f,m]of s.associations)(f instanceof Bn||f instanceof nn)&&d.set(f,m);return u.traverse(f=>{let m=s.associations.get(f);m!=null&&d.set(f,m)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(m){m.morphTargetInfluences&&o.push(m.name?m.name:m.uuid)}os[r.path]===os.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let u;switch(os[r.path]){case os.weights:u=Hi;break;case os.rotation:u=qi;break;case os.translation:case os.scale:u=ss;break;default:n.itemSize===1?u=Hi:u=ss;break}let d=s.interpolation!==void 0?My[s.interpolation]:xs,f=this._getArrayFromAccessor(n);for(let m=0,x=o.length;m<x;m++){let M=new u(o[m]+"."+os[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=th(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qi?Qu:kc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cy(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new ce(o[0],o[1],o[2]),new ce(l[0],l[1],l[2])),c.normalized){let u=th(_r[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new ce,o=new ce;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],m=f.min,x=f.max;if(m!==void 0&&x!==void 0){if(o.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),o.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),o.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),f.normalized){let M=th(_r[f.componentType]);o.multiplyScalar(M)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let a=new Tn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jd(i,e,t){let n=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){i.setAttribute(c,o)})}for(let a in n){let c=eh[a]||a.toLowerCase();c in i.attributes||s.push(r(n[a],c))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(a)}return wt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Pi(i,e),Cy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wy(i,e.targets,t):i})}var Jd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function c(g){for(var y=new Uint8Array(g.length),S=0;S<g.length;++S){var w=g.charCodeAt(S);y[S]=w>96?w-97:w>64?w-39:w+4}for(var R=0,S=0;S<g.length;++S)y[R++]=y[S]<60?n[y[S]]:(y[S]-60)*64+y[++S];return y.buffer.slice(0,R)}function o(g,y,S,w,R,T,p){var b=g.exports.sbrk,O=w+3&-4,F=b(O*R),B=b(T.length),H=new Uint8Array(g.exports.memory.buffer);H.set(T,B);var N=y(F,w,R,B,T.length);if(N==0&&p&&p(F,O,R),S.set(H.subarray(F,F+w*R)),b(F-b(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function m(g){var y={object:new Worker(g),pending:0,requests:{}};return y.object.onmessage=function(S){var w=S.data;y.pending-=w.count,y.requests[w.id][w.action](w.value),delete y.requests[w.id]},y}function x(g){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+o.toString()+v.toString(),S=new Blob([y],{type:"text/javascript"}),w=URL.createObjectURL(S),R=d.length;R<g;++R)d[R]=m(w);for(var R=g;R<d.length;++R)d[R].object.postMessage({});d.length=g,URL.revokeObjectURL(w)}function M(g,y,S,w,R){for(var T=d[0],p=1;p<d.length;++p)d[p].pending<T.pending&&(T=d[p]);return new Promise(function(b,O){var F=new Uint8Array(S),B=++f;T.pending+=g,T.requests[B]={resolve:b,reject:O},T.object.postMessage({id:B,count:g,size:y,source:F,mode:w,filter:R},[F.buffer])})}function v(g){var y=g.data;self.ready.then(function(S){if(!y.id)return self.close();try{var w=new Uint8Array(y.count*y.size);o(S,S.exports[y.mode],w,y.count,y.size,y.source,S.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:w},[w.buffer])}catch(R){self.postMessage({id:y.id,count:y.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(g){x(g)},decodeVertexBuffer:function(g,y,S,w,R){o(r,r.exports.meshopt_decodeVertexBuffer,g,y,S,w,r.exports[l[R]])},decodeIndexBuffer:function(g,y,S,w){o(r,r.exports.meshopt_decodeIndexBuffer,g,y,S,w)},decodeIndexSequence:function(g,y,S,w){o(r,r.exports.meshopt_decodeIndexSequence,g,y,S,w)},decodeGltfBuffer:function(g,y,S,w,R,T){o(r,r.exports[u[R]],g,y,S,w,r.exports[l[T]])},decodeGltfBufferAsync:function(g,y,S,w,R){return d.length>0?M(g,y,S,u[w],l[R]):a.then(function(){var T=new Uint8Array(g*y);return o(r,r.exports[u[w]],T,g,y,S,r.exports[l[R]]),T})}}})();var Zd=`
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
`,Pa="uniform mat4 uVP; varying vec3 vP, vN;",Ia=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,$d="void main() { gl_FragColor = vec4(1); }",ih=`${Pa} void place(out vec3 p, out vec3 n) { p = position; n = normal; if (uBang > 0.) { p.y += digH(p.xz); n = normalize(n / n.y + digN(p.xz)); } } void more() {} ${Ia}`,Qd=`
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
}`,sh=`${Pa} attribute vec4 iPos, iQ, iCol; attribute vec3 iVel; varying vec4 vCol; varying vec3 vO; varying float vAo;
uniform float uPush, uGrow;
vec3 rot(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void place(out vec3 p, out vec3 n) { vec4 q = iQ; float fl = length(iVel); if (fl > 0.) { float a = uPush * fl * 1.5 + uTime * .02 * fl; q = normalize(vec4(q.xyz * cos(a) + q.w * vec3(sin(a), 0, 0), q.w * cos(a))); }
  n = rot(q, normal); p = iPos.xyz + rot(q, position) * iPos.w * uGrow; p += vec3(iVel.x, 0, iVel.z) * uPush + vec3(0, iVel.y * sin(min(uPush, 1.) * 1.57), 0); if (uBang > 0.) { if (length(iVel) > 0.) p = mix(p, iPos.xyz, uBang); p.y += digH(iPos.xz) - (p.y > 2.4 || iPos.y > .75 ? uBang * 9. : 0.); } }
void more() { vCol = iCol; vO = position; vAo = smoothstep(-.9, .75, rot(iQ, position).y); if (length(iVel) > 0.) vAo = 1.; } ${Ia}`,ep=`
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
}`,rh=`${Pa} varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vO = position; vU = uv; } ${Ia}`,tp=`
varying vec3 vP, vN, vO; varying vec2 vU; uniform mat4 modelMatrix; uniform sampler2D uCol, uNrm;
void main() {
  vec3 col = texture(uCol, vU).rgb, m = texture(uNrm, vU).rgb; col *= col; col = mix(vec3(dot(col, vec3(.3, .6, .1))), col, .82); float cap = smoothstep(.62, .86, vO.z / length(vO)), d1 = vn3(vO * vec3(34., 34., 12.) + 3.), d2 = vn3(vO * 95.); col *= mix(1., .42 + .75 * d1 + .35 * d2, .25 + .65 * cap); vec2 g = m.xy * 2. - 1.; float ao = m.z; ao *= ao;
  vec3 N = normalize(vN), ax = normalize(mat3(modelMatrix) * vec3(0, 0, 1)), T = normalize(cross(ax, N)), B = cross(N, T), n = normalize(T * (g.x + (d1 - .5) * .5 * cap) + B * (g.y + (d2 - .5) * .7 * cap) + N * sqrt(max(.04, 1. - dot(g, g)))), v = normalize(cameraPosition - vP);
  float sh = shadow(vP, N, SHR * 1.6) * leaf(vP), nl = sat(dot(n, uSun)) * smoothstep(-.12, .18, dot(N, uSun)); vec3 F = normalize(B + T * g.x * .6 - n * dot(B, n));
  float tl = dot(F, uSun), tv = dot(F, v), sp = pow(sat(sqrt(1. - tl * tl) * sqrt(1. - tv * tv) - tl * tv), 26.) * sat(dot(N, uSun) + .15);
  vec3 un = sky(n); un *= mix(1., mix(.45, .8, sat(-uSun.x * N.x + .5)), sat(-N.y * 1.2)); float rim = pow(1. - sat(dot(N, v)), 3.);
  vec3 c = col * (uSunC / PI * nl * sh * mix(.6, 1., ao) * 1.7 + un * ao * 1.15) + uSunC * sp * sh * ao * .016 * vec3(1, .86, .66) + col * uSunC * rim * sat(dot(-v, uSun) * .7 + .5) * .10 * sh;
  gl_FragColor = vec4(c, 1);
}`,Mr=`${Pa} uniform sampler2D uPts; uniform mat4 modelMatrix_; uniform float uPx, uLong; attribute vec2 iWC; attribute vec3 iC; varying vec3 vC, vT; varying float vA, vS;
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
void more() { vC = iC; } ${Ia}`,Gc=`
varying vec3 vP, vN, vC, vT; varying float vA, vS;
void main() {
  vec3 T = normalize(vT), n = normalize(vN), v = normalize(cameraPosition - vP), out_ = normalize(vP - uNut.xyz); float tl = dot(T, uSun), tv = dot(T, v), sl = sqrt(max(0., 1. - tl * tl)), sv = sqrt(max(0., 1. - tv * tv));
  float sh = shadow(vP, out_, SHR) * leaf(vP), bk = pow(sat(dot(-v, uSun) * .5 + .5), 3.); vec3 col = vC * vC * vec3(.92, 1.04, .92);
  vec3 c = col * (uSunC / PI * (sl * mix(.55, 1., sat(dot(n, uSun))) * 1.3 + bk * 1.4) * sh + sky(out_) * .85) + uSunC * pow(sat(sl * sv - tl * tv), 40.) * sh * .035 * vec3(1, .85, .62);
  gl_FragColor = vec4(c, vA * (1. - .25 * vS * vS));
}`,ji=`${Pa} attribute vec4 color; varying vec4 vC; varying vec3 vO; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vC = color; vO = position; } ${Ia}`,Sr=`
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
}`,np="varying vec3 vP, vN; varying vec3 vL; void main() { vec4 w = modelMatrix * vec4(position, 1); vP = w.xyz; vL = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",ip=`
varying vec3 vP, vN, vL; uniform vec4 uDrop; uniform float uDropA;
void main() {
  vec3 n = normalize(vN), v = normalize(vP - cameraPosition), t = refract(v, n, 1. / 1.333); vec3 q = vP - uDrop.xyz; float b = dot(q, t), l = -b + sqrt(max(0., b * b - dot(q, q) + uDrop.w * uDrop.w)); vec3 q2 = q + t * l, n2 = -normalize(q2), d = refract(t, n2, 1.333); if (dot(d, d) < .1) d = reflect(t, n2);
  vec3 p2 = uDrop.xyz + q2; vec3 c = dec(textureLod(uSharp, dir2uv(d) - vec2(uDropA, 0.), 0.).rgb) * 1.15; vec3 o = p2 - uNut.xyz; float B = dot(o, d), D = B * B - dot(o, o) + uNut.w * uNut.w; if (D > 0. && -B + sqrt(D) > 0.) c = mix(c, vec3(.045, .022, .010) * (1. + 2. * uSunC.r / PI * .2), smoothstep(0., 9., D));
  float cs = pow(sat(dot(d, uSun)), 220.); c += uSunC * cs * 6.; float f = fres(-dot(n, v)); c = mix(c * .97, env(reflect(v, n)), f) + uSunC * ggx(n, -v, uSun, .07) * .8; c *= mix(.55, 1., smoothstep(0., .35, -dot(n, v)));
  gl_FragColor = vec4(c, 1);
}`,sp=`uniform float uTau, uPx, uFloor; uniform vec3 uAir, uOff; attribute vec3 aV; attribute vec4 aS; varying vec4 vI; varying vec3 vP;
void main() { float t = uTau - (aS.z > 5. ? aS.z - 10. : aS.z); if (aS.z > 5. && uTau < .22 && uFloor > .5) t = 0.; vI = vec4(aS.y, 0, aS.x, t); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (t <= 0.) return; float k = aS.w, e = (1. - exp(-k * t)) / k; vec3 p = position + uOff; p.xz += aV.xz * e + uAir.xz * (t - e) * (.5 + aS.y); p.y += (aV.y + 981. / k) * e - 981. * t / k + uAir.y * (t - e);
  if (uFloor > .5 && p.y < digH(p.xz) + .02) return; float r = aS.x;
  #ifdef DUST
  r *= r > 1. ? 1. + t * 2.6 : 1.; p.y = max(p.y, r > 1. ? .4 * r : 0.); vI.y = r > 1. ? .0075 * exp(-t * 1.8) * smoothstep(0., .05, t) : exp(-t * .5);
  #else
  vI.y = 1.;
  #endif
  vP = p; vec4 v = viewMatrix * vec4(p, 1); float px = 2. * r / (uPx * max(.5, -v.z)); if (-v.z < 1.5) return; float mn = 1.35; if (px < mn) { vI.y *= px * px / (mn * mn); px = mn; } gl_Position = projectionMatrix * v; gl_PointSize = min(px * 1.25, 640.); }`,rp=`varying vec4 vI; varying vec3 vP;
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
}`,ap="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",op="varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; uniform float uAlpha; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec2 z = vec2(512, 256), u = dir2uv(normalize(uIV * (p.xyz / p.w))) * z - .5, i = floor(u), f = u - i; f = f * f * f * (f * (f * 6. - 15.) + 10.) * .35 + f * .65; vec3 d = normalize(uIV * (p.xyz / p.w)), c = mood(dec(textureLod(uEnv, (i + f + .5) / z, 0.).rgb), d); if (uMood.x > 0.) c += uSunC * uMood.x * (smoothstep(.99935, .99975, dot(d, uSun)) * 3.2 + pow(sat(dot(d, uSun)), 700.) * .55 + pow(sat(dot(d, uSun)), 60.) * .10); gl_FragColor = vec4(c, uAlpha); }",ah=`precision highp float; varying vec2 vU; uniform vec4 uDof; uniform vec2 uZ, uPx; uniform float uHor, uInf; uniform sampler2D uC, uD;
float lin(float z) { return z >= 1. ? 1e7 : 2. * uZ.x * uZ.y / (uZ.y + uZ.x - (z * 2. - 1.) * (uZ.y - uZ.x)); }
float coc(float z, float y) { if (z >= 1. && uInf < .5) return uDof.w * .8 * smoothstep(.045, .012, y - uHor); float d = lin(z), c = 1. / uDof.x - 1. / d; c *= abs(c) / (abs(c) + uDof.z) * (c < 0. ? .62 : 1.); return clamp(c * uDof.y, -uDof.w, uDof.w * .8); }`,oh="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0, 1); }",cp=`${ah} void main() { vec3 s = vec3(0); float w = 0., c = 1e3, far = 0.; for (int i = 0; i < 4; i++) { vec2 u = vU + (vec2(i & 1, i >> 1) - .5) * uPx; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); float k = 1. / (1. + max(a.r, max(a.g, a.b)) * .25), q = coc(texture2D(uD, u).r, u.y); s += a * k; w += k; c = min(c, q); far = max(far, q); } gl_FragColor = vec4(s / w, c < 0. ? c : far); }`,lp=`precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform vec4 uDof;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() { vec4 c0 = texture2D(uC, vU); float R = uDof.w * .5, a0 = hash(gl_FragCoord.xy) * 6.283, me = max(0., c0.a) * .5; vec3 f = c0.rgb, n = vec3(0); float fw = 1., nw = 0., nc = 0.;
  for (int i = 0; i < TAPS; i++) { float k = (float(i) + .5) / float(TAPS), r = sqrt(k) * R, a = float(i) * 2.39996 + a0; vec4 s = texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx); float sc = s.a * .5;
    float w = smoothstep(r - 1., r + 1., sc) * smoothstep(r - 1., r + 1., me + 1.); f += s.rgb * w; fw += w; float q = smoothstep(r - 1., r + 1., -sc) * R * R / max(1., sc * sc) / float(TAPS); n += s.rgb * q; nw += q; nc -= q * sc; }
  f /= fw; float A = clamp(nw, 0., 1.) * smoothstep(.4, 2.2, nc / max(nw, 1e-3)); if (nw > 0.) n /= nw; gl_FragColor = vec4(mix(f, n, A), max(A, smoothstep(.3, 1.9, me))); }`,up="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; void main() { vec4 s = vec4(0); float w = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec4 a = texture2D(uC, vU + vec2(x, y) * uPx); float k = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.) / (1. + dot(a.rgb, vec3(.08))); s += a * k; w += k; } gl_FragColor = s / w; }",hp="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform float uCut; void main() { vec3 s = vec3(0); float w = 0.; for (int i = 0; i < 24; i++) { float k = (float(i) + .5) / 24., r = sqrt(k), a = float(i) * 2.39996; float g = exp(-2.5 * k); s += max(vec3(0), min(texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx).rgb, vec3(24)) - uCut) * g; w += g; } gl_FragColor = vec4(s / w, 1); }",fp=`${ah} uniform mat4 uBack; uniform vec3 uKeep; float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
bool kept(vec2 u) { float d = lin(texture2D(uD, u).r); return d > uKeep.x && d < uKeep.y; }
void main() { vec4 c = texture2D(uC, vU); if (kept(vU)) { gl_FragColor = c; return; } float z = texture2D(uD, vU).r; vec4 q = uBack * vec4(vec3(vU, z) * 2. - 1., 1.); vec2 v = (q.xy / q.w * .5 + .5 - vU) * uKeep.z; float l = length(v / uPx); if (l < .7) { gl_FragColor = c; return; } v *= min(1., 160. * uPx.y / length(v)); vec4 s = vec4(0); float w = 0., j = hash(gl_FragCoord.xy); for (int i = 0; i < 14; i++) { vec2 u = vU + v * ((float(i) + j) / 14. - .5); if (kept(u)) continue; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); s += vec4(a, 1); } gl_FragColor = s.w > 0. ? vec4(s.rgb / s.w, 1) : c; }`,Vc=`${ah} uniform sampler2D uB, uG; uniform float uExp, uSeed;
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
c = agx(c * uExp * vec3(1.035, 1., .955)); float g = hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.xy + 77. + uSeed) - 1.; c += g * .010; gl_FragColor = vec4(c, 1); }`;var Yi={sh:[[.30973,.29901,.28582],[-.16937,-.0888,.00779],[-.05955,-.05777,-.05851],[-.04199,-.04627,-.05113],[-.00647,-.01391,-.02443],[.02167,.00684,-.01249],[.00252,.00662,.01188],[.02503,.0344,.04157],[.01971,.02432,.02846]],exp:2.6,tile:10.6,sun:[-.69529,.54464,-.46898],sunC:[5.6,4.9559999999999995,4.06],log:6.022367813028454,step:.06784264656514177};var Re=(i,e,t)=>i+(e-i)*t,Ke=(i,e,t)=>Math.min(t,Math.max(e,i)),ye=(i,e,t)=>(t=Ke((t-i)/(e-i),0,1),t*t*(3-2*t)),ge=(i,e,t)=>new ce(i,e,t),Rn=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Hc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Nt=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s*=s*(3-2*s),r*=r*(3-2*r),Re(Re(Hc(t,n),Hc(t+1,n),s),Re(Hc(t,n+1),Hc(t+1,n+1),s),r)};var Rs=13.5,ti=.05,ch=22,Iy=30,Ly=i=>{let{position:e,normal:t}=i.attributes,n=(1+Math.sqrt(5))/2,s=[],r=[],a=[],c=[],o=ge(),l=ge();for(let d of[1,-1])for(let f of[n,-n])s.push(ge(0,d,f),ge(d,f,0),ge(f,0,d));s.forEach(d=>d.normalize());for(let d of s){let f=0,m=0,x=ge();for(let M=0;M<e.count;M++){o.fromBufferAttribute(e,M);let v=o.length(),g=Math.exp(14*(o.dot(d)/v-1));f+=g,m+=g*v,x.addScaledVector(l.fromBufferAttribute(t,M),g)}a.push(...o.copy(d).multiplyScalar(m/f*1.07)),c.push(...x.normalize())}for(let d=0;d<12;d++)for(let f=d+1;f<12;f++)for(let m=f+1;m<12;m++)Math.max(s[d].distanceTo(s[f]),s[f].distanceTo(s[m]),s[m].distanceTo(s[d]))<1.1&&(l.subVectors(s[f],s[d]).cross(o.subVectors(s[m],s[d])).dot(s[d])>0?r.push(d,f,m):r.push(d,m,f));let u=new bt;return u.setAttribute("position",new mt(a,3)),u.setAttribute("normal",new mt(c,3)),u.setIndex(r),u};async function dp({U:i,LIGHT:e,LEVELS:t,L:n,opt:s,maps:r,models:a,hairB:c,mat:o,add:l}){let{sCol:u,sNrm:d,sLit:f,nCol:m,nNrm:x,meso:M}=r,{grains:v,nutG:g,life:y}=a,S=new ui,w=[],R=(Te,P,G,te=!0)=>l(Te,P,G,te,S,w),T,p=(Te,P)=>{let G=Math.hypot(Te,P),te=P*.95+Te*.3+(Nt(Te*.03+5,P*.05)-.5)*11,ie=te*.72,ue=Math.atan2(P,Te),E=(Math.sin(ie)+.28*Math.sin(2*ie+.9))*.4*ye(7,26,G)*Re(.45,1.1,Nt(Te*.04,P*.04));E+=(Nt(Te*.42,P*.42)-.5)*.34+(Nt(Te*1.3+9,P*1.3)-.5)*.13;let h=1+.16*Math.sin(ue*3+1)+.5*(Nt(ue*5+20,1)-.5);return E*ye(170,60,G)-4.6*ye(48,185,G)-.55*Math.exp(-((G/4.1)**2))+.32*h*Math.exp(-(((G-6.4*h)/1.6)**2))};{let G=_=>_<96?.2*60**(_/95):_<216?12+(_-95)*.74:100.8*1.8849206349206349**((_-215)/34),te=new Float32Array(36e4),ie=new Float32Array(250*480*3),ue=new Uint32Array(249*480*6),E=0;for(let _=0;_<250;_++){let I=G(_);for(let A=0;A<480;A++){let D=A/480*6.283185,V=Math.cos(D)*I,z=Math.sin(D)*I,U=.12,Y=(_*480+A)*3,ee=ge(p(V-U,z)-p(V+U,z),2*U,p(V,z-U)-p(V,z+U)).normalize();if(te.set([V,p(V,z)-.045,z],Y),ee.toArray(ie,Y),_<249){let L=_*480+(A+1)%480;ue.set([_*480+A,L,_*480+A+480,L,L+480,_*480+A+480],E),E+=6}}}let h=new bt;h.setAttribute("position",new pt(te,3)),h.setAttribute("normal",new pt(ie,3)),h.setIndex(new pt(ue,1)),T=R(h,o(ih,Qd,{uCol:{value:u},uNrm:{value:d},uLit:{value:f},uTile:{value:e.tile},uFade:{value:new ce(62,140,1)},...M&&{uMesoN:{value:M[0]},uMesoC:{value:M[1]},uMeso:{value:.8}}},{side:vt,blending:Ss},M?{MESO:1}:{}),ih,!1),T.renderOrder=-1}let b=Rn(8),O=()=>Math.sqrt(-2*Math.log(b()+1e-9))*Math.cos(6.283185*b()),F=t.at(-1).n,B=Array.from({length:24},()=>({p:[],q:[],c:[],v:[]})),H=[];{let Te=[[.8,.71,.57,.9],[.74,.56,.35,.62],[.9,.86,.78,.12],[.085,.072,.062,.05],[.47,.25,.11,.15],[.82,.57,.46,.1],[.5,.46,.4,.25]],P=[.44,.66,.79,.845,.9,.94,1],G=[.14,.28,.42,.55,.67,.77,.86,.94,.955,.97,.996,1],te=(A,D)=>A.findIndex(V=>D<V),ie=[],ue=.158;for(let A=-29;A<29;A+=ue)for(let D=-29;D<29;D+=ue){let[V,z]=[A*Math.cos(ti)-D*Math.sin(ti),D*Math.cos(ti)+A*Math.sin(ti)],U=ye(1,.74,Math.hypot((V+1)/28,(z-4)/18));b()<U*.92&&ie.push([A+(b()-.5)*ue*1.5,D+(b()-.5)*ue*1.5])}for(let A=ie.length-1;A>0;A--){let D=b()*(A+1)|0;[ie[A],ie[D]]=[ie[D],ie[A]]}ie.length=Math.min(ie.length,F);{let A=new Map(ie.map(D=>[D,b()*(Math.abs(D[0]*Math.cos(ti)-D[1]*Math.sin(ti))<11?.5:1)]));ie.sort((D,V)=>A.get(D)-A.get(V))}for(let A=0;A<620;A++){let D=b()*6.283,V=1.5+b()*9,z=Math.sin(D)*V,U=Math.cos(D)*V;ie.unshift([U,z,.1+2.2*b()**2.2*ye(12,4,V)])}let E=new gt,h=new Xt;for(let[A,[D,V,z=0]]of ie.entries()){if(A>=F)break;let U=!z&&A%260===7,Y=Math.hypot(D,V),ee=z?.026+b()*.05:U?.16+b()*.15:Ke(.08*Math.exp(O()*.3),.03,.17),L=U?8+(b()*3|0):te(G,b()),W=z||ee<.082&&Y>1.2&&Y<8.6&&b()<.55*ye(8.6,4,Y),re=z?[1,.93,.82,.06]:Te[U?[2,5,2,6][b()*4|0]:te(P,b())],q=Math.exp(O()*.13),$=L>7&&L<10?.55:1,ae=B[L+(ee>.13?0:12)],be=W?ye(8.6,2,Y)*(.35+b()):0;ae.p.push(D,p(D,V)+z+ee*(W?.5:-.25+b()*.85)*$,V,ee),h.set(O()*.9*$,b()*6.283,O()*.9*$),E.setFromEuler(h),ae.q.push(E.x,E.y,E.z,E.w),ae.c.push(...[0,1,2].map(ne=>Math.sqrt(Ke(re[ne]*q*Math.exp(O()*.035),0,1))*255),re[3]*255),ae.v.push(D/(Y||1)*be*2.3,be*(.1+b()*b()*1.5),V/(Y||1)*be*2.3)}let _=o(sh,ep),I=Object.keys(v).sort().map(A=>v[A]);[...I,...I.map(Ly)].forEach((A,D)=>{let V=B[D],z=new Fn;z.index=A.index,z.setAttribute("position",A.attributes.position),z.setAttribute("normal",A.attributes.normal);let U=(ee,L,W,re=Float32Array,q=!1)=>z.setAttribute(ee,new Kt(new re(L),W,q));U("iPos",V.p,4),U("iQ",V.q,4),U("iCol",V.c,4,Uint8Array,!0),U("iVel",V.v,3),z.userData.n=V.p.length/4;let Y=R(z,_,sh);H.push(Y)})}let N=()=>H.forEach(Te=>{Te.geometry.instanceCount=Math.ceil(Te.geometry.userData.n*n().n/F)}),k=new Map,j=(Te,P,G,te)=>{let ie=Math.cos(te),ue=Math.sin(te);k.set(Te,B.map(E=>{let h=new Float32Array(E.p.length);for(let _=0;_<h.length;_+=4){let I=E.p[_],A=E.p[_+2],D=E.p[_+1]-p(I,A),V=P+I*ie+A*ue,z=G+A*ie-I*ue;h.set([V,p(V,z)+D,z,D>.3?0:E.p[_+3]],_)}return new Kt(h,4)}))},J=Te=>{let P=k.get(Te);H.forEach((G,te)=>{let ie=P?P[te]:Q[te];G.geometry.attributes.iPos!==ie&&G.geometry.setAttribute("iPos",ie)})},Q=H.map(Te=>Te.geometry.attributes.iPos),se=new Ve().makeRotationX(-Math.PI/2),K=new Ve,le=R(g.nut,o(rh,tp,{uCol:{value:m},uNrm:{value:x}}),rh);le.matrixAutoUpdate=!1;let ve={l:ge(),r:.52},de={uPts:{value:null},modelMatrix_:{value:K}};{let Te=new DataView(c),P=Te.getUint32(0,!0),G=12,te=P+G+1,ie=1152,ue=Math.ceil(te*9/ie),E=new Float32Array(ie*ue*4),h=new Float32Array(te*2),_=new Uint8Array(te*3),I=4;for(let U=0;U<P;U++){let Y=[0,1,2].map(ee=>Te.getInt16(I+ee*2,!0)/32767);I+=6;for(let ee=0;ee<9;ee++){if(ee)for(let L=0;L<3;L++)Y[L]+=Te.getInt8(I++)/127*e.step;E.set(Y,(U*9+ee)*4)}h[U*2]=Te.getUint8(I++)/255*.004*Rs,h[U*2+1]=1;for(let ee=0;ee<3;ee++)_[U*3+ee]=Te.getUint8(I++)}ve.fill=(U,Y)=>{for(let ee=0;ee<=G;ee++){let L=Rn(ee*91+5),W=ee===G,re=L()*6.283,q=W?0:1.6+L()*3.4,$=W?null:ge(Math.cos(re)*(1+L()*5),9.5+L()*7,Math.sin(re)*(1+L()*4.5)),ae=ge(L()-.5,.9,L()-.5).normalize(),be=ge(L()-.5,L()-.5,L()-.5).multiplyScalar(1.6);for(let ne=0;ne<9;ne++){let Ee=ne/8,Ae=W?Y(Ee):$.clone().addScaledVector(ae,q*Ee).addScaledVector(be,Math.sin(Ee*3.1+ee)*.8);Ae.applyMatrix4(U),E.set(Ae.toArray(),((P+ee)*9+ne)*4)}h[(P+ee)*2]=W?.02:.012+L()*.012,h[(P+ee)*2+1]=0,_.set(W?[150,112,74]:[[150,110,72],[112,78,46],[182,142,98]][ee%3],(P+ee)*3)}de.uPts.value.needsUpdate=!0,D.attributes.iWC.needsUpdate=D.attributes.iC.needsUpdate=!0};let A=(U,Y)=>{for(let ee=0;ee<36;ee++)[E[U*36+ee],E[Y*36+ee]]=[E[Y*36+ee],E[U*36+ee]]};de.uPts.value=new hi(E,ie,ue,An,rn),de.uPts.value.needsUpdate=!0;let D=new Fn,V=[],z=[];for(let U=0;U<17;U++)V.push(-1,U,0,1,U,0),U<16&&z.push(U*2,U*2+1,U*2+2,U*2+1,U*2+3,U*2+2);D.setAttribute("position",new mt(V,3)),D.setIndex(z),D.setAttribute("iWC",new Kt(h,2)),D.setAttribute("iC",new Kt(_,3,!0)),D.instanceCount=te,ve.hair=R(D,o(Mr,Gc,de,{transparent:!0,side:vt}),Mr),ve.hair.renderOrder=5}let we={};for(let[Te,P]of[["shell",[4.2,.8,.38,.55]],["crab",[9,1.1,.36,.5]],["cockle",[11,.35,.5,.35]],["cockle2",[11,.35,.5,.35]],["cerith",[8,.5,.45,.5]],["coral",[9,1.6,.7,.5]]]){let G=R(y[Te],o(ji,Sr,{uMat:{value:new Be(...P)}},{side:vt}),ji);G.matrixAutoUpdate=!1,we[Te]=G}let oe=(Te,P)=>[Te*Math.cos(ti)+P*Math.sin(ti),P*Math.cos(ti)-Te*Math.sin(ti)],xe=(Te,P,G,te,ie=1,ue=0,E=0,h=0)=>{[P,G]=oe(P,G),te+=ti,we[Te].matrix.compose(ge(P,p(P,G)+h,G),new gt().setFromEuler(new Xt(ue,te,E,"YXZ")),ge(ie,ie,ie)).multiply(se),we[Te].matrixWorldNeedsUpdate=!0},Me=new zt(g.drop,o(np,ip,{uDrop:{value:new Be},uDropA:{value:0}}));Me.frustumCulled=!1,Me.matrixAutoUpdate=!1,S.add(Me);let Ce=[],Se=new zt(new bt,o(ap,op,{uIP:{value:new Ve},uIV:{value:new at},uAlpha:{value:1}},{depthTest:!1,depthWrite:!1,blending:Ss}));Se.geometry.setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),Se.frustumCulled=!1,Se.renderOrder=-9,S.add(Se);let De=new Xt(.62,.25,.52),He=new gt,Le=new gt,Pe=ge(),$e=0,Fe=0,ot="",je=(Te,P)=>{le.position.copy(Te),le.quaternion.copy(P),K.makeRotationFromQuaternion(P).multiply(se).scale(ge(Rs,Rs,Rs)).setPosition(Te),le.matrix.copy(K),le.matrixWorldNeedsUpdate=!0,i.uNut.value.set(Te.x,Te.y,Te.z,6.35)},Pt=Te=>{let P=Te>20&&Te<86.5;[T,...H,...Object.values(we)].forEach(G=>{G.visible=P}),Me.visible=Te<30.1},ct={},it=(Te,P)=>{for(let G in ct){let[te,ie,ue]=ct[G],E=Math.hypot(ie,ue),h=Math.max(0,Te-.02-E/210),_=74-E*2.4,I=_/490,A=h<I?h:I,D=Ke(h-I,0,I*.35),V=_*A-490*A*A+(_*.35*D-490*D*D),z=A/I*.55*(E%1>.5?1:-1),U=we[G];U.matrix.copy(te),U.matrix.elements[13]=0,U.matrix.elements[12]=U.matrix.elements[14]=0,U.matrix.premultiply(new Ve().makeRotationAxis(ge(ue/E,0,-ie/E),z*(1-.6*A/I))),U.matrix.setPosition(ie*(1+.06*A/I),te.elements[13]+P(ie,ue)+V,ue*(1+.06*A/I)),U.matrixWorldNeedsUpdate=!0}},Et=()=>{for(let Te in we){let P=we[Te].matrix.clone();ct[Te]=[P,P.elements[12],P.elements[14]]}},ht=(Te,P)=>{let G=(Te-ch)/(Iy-ch);He.setFromEuler(De).premultiply(Le.setFromAxisAngle(ge(0,1,0),ti+.22)),Le.setFromAxisAngle(ge(.35,.9,.25).normalize(),-.1+G*.2+P*.0016),He.premultiply(Le),K.makeRotationFromQuaternion(He).multiply(se).scale(ge(Rs,Rs,Rs));let te=g.nut.attributes.position;$e=1e3;for(let ue=0;ue<te.count;ue+=3)$e=Math.min($e,Pe.fromBufferAttribute(te,ue).applyMatrix4(K).y);let ie=3-.35*G-.25*(1-Math.exp(-P/60));i.uGap.value=ie,je(ge(0,ie-$e,0),He),i.uPush.value=.25+G*.5+.25*(1-Math.exp(-P/25))},_t=Te=>{if(ot===Te)return;ot=Te;let P=Te==="ph",G=P?[-2.9,11,-.2,.95]:[-10.4,6.2,-.1,1.12];for(let D of["shell","crab"])xe(D,G[0],G[1],G[2],G[3],0,0,.06);{let[D,V]=oe(G[0]-.55*G[3],G[1]);i.uOcc.value[0].set(D,p(D,V)+1.1*G[3],V,1*G[3])}xe("cockle",P?5.4:8.8,P?10.6:8.6,.7,1.25,.28,.1,-.1),xe("cockle2",P?1.4:-4.6,P?14.2:11.4,2.4,1,-.3,.2,-.05),xe("cerith",P?6.6:11.6,P?3.8:3.2,1,1.15,Math.PI/2-.12,0,.2),xe("coral",P?-2.2:2.6,P?15.4:12.6,.5,1,0,.15,.06),ht(ch,0);let te=K.clone().invert(),ie=i.uNut.value,ue=(D,V,z)=>([D,z]=oe(D,z),ge(D,V,z)),E=P?ue(-5.7,-3,2.6):ue(-6.6,-2.2,2.2),h=ge(ie.x,ie.y,ie.z),_=h.clone().add(ue(-5.5,1.1,1.6)),I=ve.r*1.3,A=h.clone().add(E);ve.fill(te,D=>_.clone().lerp(A.clone().setY(A.y+I),D).add(ge(-Math.sin(D*3.14)*.75,Math.sin(D*3.14)*.5,.2*Math.sin(D*6)))),ve.l.copy(A).applyMatrix4(te);{let[D,V,z]=P?Ct.ph:Ct.pc;i.uLeafO.value.set(D,V,Math.cos(z),Math.sin(z))}Et()},Ct={pc:s.leaf||[46,-10,1.2],ph:s.leaf||[34,-10,.7]},Z=null;return{scene:S,casters:w,frame:(Te,P)=>{le.visible=ve.hair.visible=!Te.bare,Te.bare?(Z??=i.uOcc.value[0].clone(),Object.values(we).forEach(ie=>{ie.visible=!1}),i.uNut.value.set(0,-99,0,.1),i.uOcc.value[0].set(0,-99,0,.1)):Z&&(i.uOcc.value[0].copy(Z),Z=null),Se.visible=Te.pano>0,Se.material.uniforms.uAlpha.value=Te.pano,T.material.uniforms.uFade.value.z=Te.pano,Se.material.uniforms.uIP.value.copy(P.projectionMatrixInverse),Se.material.uniforms.uIV.value.setFromMatrix4(P.matrixWorld);let G=ge().copy(ve.l).applyMatrix4(K);Me.matrix.makeScale(ve.r,ve.r,ve.r).setPosition(G),Me.matrix.multiply(se),Me.matrixWorldNeedsUpdate=!0,Me.material.uniforms.uDrop.value.set(G.x,G.y,G.z,ve.r);let te=ge().subVectors(G,P.position);Me.material.uniforms.uDropA.value=(Math.atan2(te.x,-te.z)+1.66)/6.283185},H:p,nut:le,nutM:K,drop:ve,dropM:Me,skyO:Se,land:T,things:we,setNut:je,look:Pt,jump:it,spread:j,settle:J,turn:oe,uNutS:i.uNutS.value,pose:ht,layout:_t,amount:N,get low(){return $e}}}var Wn=`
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
`,qc="uniform mat4 uVP; varying vec3 vP, vN;",Wc=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,lh=`${Wn}${qc} uniform float uSink; void place(out vec3 p, out vec3 n) { p = vec3(position.x + uCam.x, 0, position.z + uCam.z); p.y = land(p.xz).r - uSink * smoothstep(190., 90., length(p.xz)); n = vec3(0, 1, 0); } void more() {} ${Wc}`,pp=`${Wn}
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
}`,mp=`precision highp float; varying vec2 vU; uniform float uT; uniform vec4 uW[NW];
void main() { vec3 s = vec3(0); float foam = 0.; for (int i = 0; i < NW; i++) { vec4 w = uW[i]; float k = length(w.xy) * 6.2831853, a = 6.2831853 * dot(w.xy, vU) - uT * w.z + float(i) * 1.7, c = cos(a), q = sin(a); s += vec3(-w.xy / length(w.xy) * k * w.w * q, w.w * c); foam += k * k * w.w * c; } gl_FragColor = vec4(s, foam); }`,uh=`${Wn} uniform vec4 uTl; varying vec3 vP; varying float vE; void main() { vec3 p = vec3(position.x + uCam.x, 0, position.z + uCam.z); float r = length(position.xz); vec4 l = land(p.xz); vE = l.g; vec4 a = textureLod(uWav, p.xz / uTl.x, clamp(log2(r / 700.), 0., 8.)); p.y = mix(swash(p.xz), uSea, smoothstep(0., 60., uSea - l.r)) + a.z * uTl.x * vE; p.xz -= a.xy * uTl.x * .011 * vE; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }`,gp=`${Wn}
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
}`,vp=`precision highp float; varying vec2 vU; vec2 h2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float wo(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + h2(mod(i + g, n)) - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
float vs(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h2(mod(i, n)).x, h2(mod(i + vec2(1, 0), n)).x, f.x), mix(h2(mod(i + vec2(0, 1), n)).x, h2(mod(i + 1., n)).x, f.x), f.y); }
void main() { vec2 w = vU + (vec2(vs(vU, 7.), vs(vU + .5, 7.)) - .5) * .10; float l = 1. - smoothstep(0., .20, wo(w, 6.)), m = 1. - smoothstep(0., .26, wo(w + .2, 14.)), k = 1. - smoothstep(0., .35, wo(vU, 31.)); gl_FragColor = vec4(clamp((l * .75 + m * .45) * (.55 + .5 * k) * (.55 + .8 * vs(vU + .3, 5.)), 0., 1.), 0, 0, 1); }`,xp=`precision highp float; varying vec2 vU; float h(vec2 p) { p = mod(p, 8.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vs(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float H(vec2 u) { float a = u.y * 17. + 1.9 * vs(u * 8.) + .55 * vs(u * 8. * 2. + 3.), f = fract(a); return (f < .68 ? f / .68 : (1. - f) / .32) * (.55 + .6 * vs(u * 8. + 5.)); }
void main() { float e = 1. / 512.; vec2 u = vU; gl_FragColor = vec4(vec2(H(u - vec2(e, 0)) - H(u + vec2(e, 0)), H(u - vec2(0, e)) - H(u + vec2(0, e))) * 1.35 + .5, 0, 1); }`,hh=`
vec3 sway(vec3 b, float h, float t) { float g = gust(b.xz, t), k = h * h * .0000145; return vec3(.83, 0, -.55) * k * (g * 2.4 + sin(t * .9 + b.x * .01) * .6 * (.3 + g) + sin(t * 2.1 + b.z * .02) * .15); }`,fh=`${Wn}${qc}${hh} attribute vec4 iA, iB; attribute vec3 iC; attribute vec4 color; varying vec4 vC; varying vec3 vW;
void place(out vec3 p, out vec3 n) { float a = iB.x, tl = iB.y, c = cos(a), s = sin(a), r = length(position), g = gust(iC.xz, uTime), ph = iB.z * 6.283;
  vec3 q = position, m = normal; float ct = cos(tl), st = sin(tl); q = vec3(q.x * ct - q.y * st, q.x * st + q.y * ct, q.z); m = vec3(m.x * ct - m.y * st, m.x * st + m.y * ct, m.z);
  float al = uv.y, fl = color.a * 6.283, big = r * r * .000036; q.y += big * (sin(uTime * 1.35 + ph) * (4. + 13. * g) - g * 11.); q.z += big * (sin(uTime * 1.05 + ph * 1.7) * (3. + 9. * g) + g * 7. * sin(a));
  q += normal * al * al * (sin(uTime * (4.2 + 2.2 * color.a) + fl + r * .02) * (.5 + 2.6 * g)) + vec3(0, 1, 0) * al * al * sin(uTime * 2.7 + fl * 2.) * (.4 + 1.6 * g);
  p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) * iA.w + iA.xyz + sway(iC, iA.y - iC.y, uTime); n = vec3(m.x * c + m.z * s, m.y, m.z * c - m.x * s); }
void more() { vC = color; vC.rgb = color.rgb * color.rgb * vec3(.60, .70, .66) * (.80 + .40 * iB.w); vW = vec3(uv, length(position)); } ${Wc}`,bp=`${Wn}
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
}`,dh=`${Wn}${qc}${hh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x); vec3 q = position * iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; p += sway(iA.xyz, q.y, uTime); n = vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s); } void more() { vC = color; vO = position; vU = uv; } ${Wc}`,yp=`${Wn}
varying vec3 vP, vN, vO; varying vec4 vC; varying vec2 vU;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), a = vU.x * 6.283; vec2 cs = vec2(cos(a), sin(a)); float r = vU.y + .10 * (vn3(vec3(cs * 1.6, vU.y * .4)) - .5), f = fract(r), id = floor(r);
  float st = vn3(vec3(cs * 17., vO.y * .05)) * .6 + vn3(vec3(cs * 46., vO.y * .12)) * .4, lum = vn3(vec3(cs * 3., vO.y * .035 + id * 3.)); float scar = smoothstep(.16, .02, f) + smoothstep(.93, 1., f) * .8, crack = smoothstep(.66, .78, st) * smoothstep(.12, .3, f);
  vec3 col = mix(vec3(.205, .172, .138), vec3(.315, .275, .225), lum) * (.62 + .62 * st) * (.75 + .5 * vC.r); col *= 1. - .50 * scar; col *= 1. - .45 * crack; col = mix(col, vec3(.34, .35, .27), smoothstep(.62, .74, vn3(vO * .06 + 4.)) * .35); float br = vC.a; col *= mix(1., .7, br);
  vec3 g = vec3(0, 1, 0) * (smoothstep(.22, 0., f) - smoothstep(.86, 1., f)) * .55 + normalize(cross(vec3(0, 1, 0), N)) * (vn3(vec3(cs * 17. + .25 * vec2(-cs.y, cs.x), vO.y * .05)) - vn3(vec3(cs * 17. - .25 * vec2(-cs.y, cs.x), vO.y * .05))) * 1.1; vec3 n = normalize(N + g * smoothstep(3500., 400., dist));
  float sh = shadow(vP, N, SHR * 1.2), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .72, scar) + fire(vP, n) + uSunC * .10 * PALE * sat(.6 - n.y) * exp(-max(0., vP.y) / 260.)); c += uSunC * ggx(n, v, uSun, .62) * sh * .4;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,wr=`${Wn}${qc}${hh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO;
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
void more() { vC = color; vC.rgb *= color.rgb; vO = position; } ${Wc}`.replace("void place","uniform vec2 uCrab; void place"),Xc=`${Wn}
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
}`,_p=`${Wn}
varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = clear(normalize(vec3(d.x, max(d.y, .0015), d.z)), 0.); float s = dot(d, uSun); c += uSunC * (smoothstep(.99990, .99996, s) * 160. + pow(sat(s), 1600.) * 2.0 + pow(sat(s), 130.) * .13) * (1. - uMood.y); if (uMood.y > 0.) { vec3 st = vec3(0); for (int k = 0; k < 2; k++) { vec3 q = d * (k == 0 ? 150. : 320.), i = floor(q), f = fract(q) - .5; float h = hash(i.xy + i.z * 31.7 + float(k)); if (h > .978) { float b = fract(h * 7919.); st += mix(vec3(1., .82, .62), vec3(.72, .85, 1.), fract(h * 331.)) * smoothstep(k == 0 ? .19 : .28, .02, length(f)) * (b * b * b * 1.5 + .06) * (.8 + .2 * sin(uTime * 2. + h * 900.)); } } float mw = exp(-pow(dot(d, normalize(vec3(.62, .30, -.72))) * 3.4, 2.)); c += st * smoothstep(.0, .25, d.y) * uMood.y * (1. + mw) + vec3(.0035, .0048, .0085) * mw * (.4 + vn3(d * 7.)) * smoothstep(0., .4, d.y) * uMood.y; c += vec3(.75, .85, 1.) * smoothstep(.99985, .99991, s) * 2.6 * uMood.y; } gl_FragColor = vec4(c, 1); }`,Kc=`precision highp float; varying vec2 vU; uniform vec4 uReg; uniform float uSea; uniform vec4 uRing; uniform vec3 uPass;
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
}`;var jc=-50,ni=[-24500,-15500,48e3],Yc=[-50,-66.5,90,70],Dy=[60,-60],Sp=[4200,900,230],Fy=2.39996,Ny=64,Tr={at:[305,0,-275],top:[-262.2,835,243.4]},Uy=[[197.1,925,-14],[240.6,715,-14.1],[142.8,1075,5.8],[330.9,605,11.1]];async function wp({gl:i,U:e,L:t,add:n,mat:s,veg:r,blitTo:a,maps:c}){let o=Rn(5),l=new ui,u=[],d=ge(),f=new $t,m={uSky:{value:c.sky},uHgt:{value:null},uWav:{value:null},uSandN:{value:c.sandN},uSandC:{value:c.sandC},uRip:{value:null},uDirt:{value:null},uReg:{value:new Be(...ni,0)},uGust:{value:new Be(.12,.45,0,0)},uSea:{value:jc},uHole:{value:new Be(0,0,3,0)},uTl:{value:new Be(...Sp,0)},uSink:{value:0},uCrab:{value:new nt}},x=(h,_,I={},A={},D={})=>s(h,_,{...m,...I},A,{FAR:1,...D}),M=(h,_,I,A={},D=!0)=>n(h,_,I,D,l,u,A),v=(h,_={})=>new sn(h,h,{type:un,depthBuffer:!1,wrapS:On,wrapT:On,minFilter:mn,generateMipmaps:!0,..._}),g=v(1024,{wrapS:vn,wrapT:vn,minFilter:Ft,generateMipmaps:!1}),y={uReg:m.uReg,uSea:m.uSea,uRing:{value:new Be(...Yc)},uPass:{value:ge(...Dy,0)}};a(Kc,y,g),m.uHgt.value=g.texture;let S=[-45e3,-46650,8e4],w=null,R=h=>{h&&!w&&(w=v(t.far?2048:1024,{wrapS:vn,wrapT:vn,minFilter:Ft,generateMipmaps:!1}),m.uReg.value.set(...S,0),a(Kc,y,w)),m.uHgt.value=(h?w:g).texture,m.uReg.value.set(...h?S:ni,h?1:0)},T=new sn(512,512,{type:rn,depthBuffer:!1});a(Kc,y,T);let p=new Float32Array(512*512*4);i.readRenderTargetPixels(T,0,0,512,512,p),T.dispose();let b=(h,_)=>{let I=Ke((h-ni[0])/ni[2]*512-.5,0,510.9),A=Ke((_-ni[1])/ni[2]*512-.5,0,510.9),D=I|0,V=A|0,z=I-D,U=A-V,Y=(ee,L)=>p[(L*512+ee)*4];return Re(Re(Y(D,V),Y(D+1,V),z),Re(Y(D,V+1),Y(D+1,V+1),z),U)},O=v(1024,{type:yn,anisotropy:4});a(vp,{},O),m.uDirt.value=O.texture;let F=v(512,{type:yn,anisotropy:4});a(xp,{},F),m.uRip.value=F.texture;let B=36,H=[];for(let h=0;h<B;h++){let _=1.2*1.105**h*(.9+o()*.2),I=2.86+(o()+o()-1)*Re(.5,1.5,h/B),A=Math.round(_*Math.cos(I))||1,D=Math.round(_*Math.sin(I)),V=Math.hypot(A,D)*6.2832;H.push(new Be(A,D,Math.sqrt(981*V/Sp[0])*.8,(h<5?.034:.03)*(.7+o()*.6)/V))}let N={uT:{value:0},uW:{value:H}},k=v(t.wave||512,{anisotropy:4});m.uWav.value=k.texture;let j=h=>{N.uT.value=h,a(mp,N,k,{NW:B})},J=(h,_,I,A,D=1)=>{let V=new Float32Array((I*A+1)*3),z=new Uint32Array((I-1)*A*6+A*3),U=0;for(let ee=0;ee<I;ee++){let L=h*(_/h)**(ee/(I-1))**D;for(let W=0;W<A;W++){let re=(W+(ee&1)*.5)/A*6.283185;if(V.set([Math.cos(re)*L,0,Math.sin(re)*L],(ee*A+W+1)*3),ee<I-1){let q=(W+1)%A,$=ee*A+1,ae=$+A;z.set(ee&1?[$+W,$+q,ae+q,$+W,ae+q,ae+W]:[$+W,$+q,ae+W,$+q,ae+q,ae+W],U),U+=6}}}for(let ee=0;ee<A;ee++)z.set([0,1+(ee+1)%A,1+ee],U),U+=3;let Y=new bt;return Y.setAttribute("position",new pt(V,3)),Y.setIndex(new pt(z,1)),Y},Q=M(J(20,42e3,t.far?230:170,t.far?384:256),x(lh,pp,{},{side:vt}),lh,{},!1),se=M(J(30,3e6,t.far?280:190,t.far?448:288),x(uh,gp,{},{side:vt}),uh,{},!1);se.renderOrder=2,Q.renderOrder=1;let K=M(new bt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),x("varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",_p,{uIP:{value:new Ve},uIV:{value:new at}},{depthWrite:!1,depthFunc:vi}),"",{},!1);K.renderOrder=9;let le=[{hero:1,x:Tr.at[0],z:Tr.at[2],y:0,s:1,yaw:0,top:Tr.top,k:-1,tint:.5}],ve=(h,_,I)=>le.every(A=>Math.hypot(A.x-h,A.z-_)>I),de=(h,_)=>Math.atan2(b(h,_+500)-b(h,_-500),b(h+500,_)-b(h-500,_)),we=(h,_,I,A=1,D)=>{let V=b(h,_);if(V<jc+32)return;let z=D??Math.PI+de(h,_)+(o()-.5)*1.7;le.push({x:h,z:_,y:V-6,k:I,s:A,yaw:-z,top:Uy[I],tint:o()})};we(-760,130,3,1,2.6);for(let[h,_,I]of[[14,6,0],[17,2,1],[15,-4,2],[-3,-9,1],[-9,-10,0],[4,-10,2],[10,-8,0],[-15,-8,2],[21,5,3],[-16,4,0],[-23,1,1],[25,-2,0],[30,5,1]])we(h*100,-_*100,I,.9+o()*.25);for(let h=0;h<9e3&&le.length<(t.far?210:150);h++){let _=ni[0]+o()*ni[2],I=ni[1]+o()*36e3;b(_,I)>jc+46+o()*40&&Math.hypot(_,I)>1200&&ve(_,I,250+o()*330)&&we(_,I,o()*4|0,.75+o()*.42)}{let h=[(Yc[0]-Yc[2]+4)*100,Yc[1]*100];we(h[0]+120,h[1]-90,1,1,.6),we(h[0]-210,h[1]+160,0,.86,2.4)}let oe=le.map(h=>{let _=h.hero?28:21+(o()*6|0),I=Math.cos(h.yaw),A=Math.sin(h.yaw),D=h.x+(h.top[0]*I+h.top[2]*A)*h.s,V=h.z+(h.top[2]*I-h.top[0]*A)*h.s,z=h.y+h.top[1]*h.s;return h.cx=D,h.cy=z,h.cz=V,Array.from({length:_},(U,Y)=>{let ee=Y/(_-1),L=Ke(Math.round(ee*7.6-.3+(o()-.5)*.7),0,7),W=h.s*(.9+o()*.16);return{t:L,d:[D,z+6-ee*34*h.s,V,W,Y*Fy+h.tint*9+(o()-.5)*.35,(o()-.5)*.22,o(),o(),h.x,h.y,h.z]}})});oe[0]=oe[0].filter(h=>{let _=h.d[4],I=Math.cos(_)*-.45-Math.sin(_)*.89;return h.t<2||I<(h.t<4?.9:.3)});let xe=Array(8).fill(0);oe.flat().forEach(h=>xe[h.t]++);let Me=(h,_,I)=>{let A=new Fn;A.index=h.index;for(let D in h.attributes)A.setAttribute(D,h.attributes[D]);for(let[D,V]of _)A.setAttribute(D,new Kt(new Float32Array(I*V),V).setUsage(ou));return A.instanceCount=0,A},Ce=["a","b","c"],Se=Ce.map(h=>x(fh,bp,{},{side:vt},h==="a"?{VEIN:1}:{})),De=Ce.map((h,_)=>Array.from({length:8},(I,A)=>M(Me(r[`l${A}${h}`],[["iA",4],["iB",4],["iC",3]],_?xe[A]:Math.min(xe[A],Ny)),Se[_],fh))),He=x(dh,yp,{},{side:vt}),Le=[-1,0,1,2,3].map(h=>{let _=le.filter(D=>D.k===h),I=M(Me(r[h<0?"trunk":`t${h}`],[["iA",4],["iB",4]],_.length),He,dh),A=I.geometry.attributes;return _.forEach((D,V)=>{A.iA.setXYZW(V,D.x,D.y,D.z,D.s),A.iB.setXYZW(V,D.yaw,0,0,D.tint)}),I.geometry.instanceCount=_.length,I}),Pe="",$e=(h,_)=>{let I=[],A=new _i;_||A.setFromProjectionMatrix(new Ve().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let D=le.map(U=>{if(_)return 1;let Y=Math.hypot(U.cx-h.position.x,U.cz-h.position.z,(U.cy-h.position.y)*.5)+Math.max(0,h.position.y-4e3);return Y<1500||A.intersectsSphere(new Tn(ge(U.cx,U.cy,U.cz),620))?Y<t.lodA?0:Y<t.lodB?1:2:-1});I.push(...D);let V=I.join();if(V===Pe)return;Pe=V;let z=De.map(()=>Array(8).fill(0));le.forEach((U,Y)=>{if(!(D[Y]<0))for(let ee of oe[Y]){let L=D[Y];!L&&z[0][ee.t]>=De[0][ee.t].geometry.attributes.iA.count&&(L=1);let W=De[L][ee.t].geometry.attributes,re=z[L][ee.t]++,q=ee.d;W.iA.setXYZW(re,q[0],q[1],q[2],q[3]),W.iB.setXYZW(re,q[4],q[5],q[6],q[7]),W.iC.setXYZ(re,q[8],q[9],q[10])}}),De.forEach((U,Y)=>U.forEach((ee,L)=>{let W=ee.geometry;W.instanceCount=z[Y][L],ee.visible=z[Y][L]>0,ee.userData.on=ee.visible;for(let re of["iA","iB","iC"])W.attributes[re].needsUpdate=!0}))},Fe=(h,_,I,A,D=!0)=>{let V=M(Me(r[h],A.BIRD?[["iA",4],["iB",4],["iD",4]]:[["iA",4],["iB",4]],_.length),x(wr,Xc,{uMat:{value:new Be(...I)}},{side:vt},A),wr,A,D),z=V.geometry.attributes;return _.forEach((U,Y)=>{z.iA.setXYZW(Y,...U[0]),z.iB.setXYZW(Y,...U[1])}),V.geometry.instanceCount=_.length,V},ot=Fe("crown",[[[...Tr.at,1],[0,...Tr.at]]],[.55,.9,.6,0],{CROWN:1}),je=[[],[],[]],Pt=[];for(let h=0;h<14e3&&je[0].length+je[1].length+Pt.length<(t.far?420:260);h++){let _=h<700,I=_?(o()-.5)*7e3:ni[0]+o()*ni[2],A=_?(o()-.1)*1800:ni[1]+o()*36e3,D=b(I,A);if(D<jc+62+o()*30||Math.hypot(I,A)<1050||I>0&&I<900&&A<200)continue;let V=.7+o()*1.25,z=[[I,D-8,A,V*(_?1:1.35)],[o()*6.28,0,.62+o()*.4,0]];_?je[o()*2|0].push(z):Pt.push(z)}let ct=[.05,.25,.5,1];Fe("bush0",je[0],ct,{BUSH:1}),Fe("bush1",je[1],ct,{BUSH:1}),Fe("bushc",Pt,ct,{BUSH:1});let it=(h,_,I,A=1,D=0)=>[[h,b(h,_)+D,_,I],[o()*6.28,0,A,0]],Et=[.09,.9,.6,0];Fe("rock0",[it(1480,-330,.9),it(2650,420,1.1),it(-1750,-260,.8)],Et,{}),Fe("rock1",[it(1560,-250,1),it(1390,-385,.7),it(-1660,-190,1.1),it(740,420,.7)],Et,{}),Fe("rock2",[it(1610,-390,.6),it(3300,-350,1),it(-2900,100,1)],Et,{}),Fe("drift0",[it(1050,-520,1,1,2),it(-1200,-560,.8,1,2)],[.16,.8,.7,0],{}),Fe("drift1",[it(620,210,.8,1,2),it(2100,-480,1,1,2)],[.16,.8,.7,0],{});let ht=Fe("crabg",[it(0,0,1)],[6,.5,.4,0],{CRAB:1}),_t=Fe("bird",Array.from({length:18},()=>[[0,0,0,1],[0,0,1,0]]),[.3,.05,.5,0],{BIRD:1}),Ct=Array.from({length:18},(h,_)=>{let I=1300+o()*1700,A=-770-o()*130+Math.max(0,I-2600)*.1,D=(3e3-I)/1700;return{x:I,z:A,h:b(I,A),yaw:o()*6.28,go:4.3+D*.55+o()*.35,a:2.5+(o()-.5)*.9,f:1+o()*.3,ph:o()*9,up:.8+o()*.5,i:_}}),Z=[560,-318],Ye=(h,_,I)=>{let A=(_-h.go)/1.45,D=_t.geometry.attributes,V=h.i;if(A<0){D.iA.setXYZW(V,h.x,h.h+4,h.z,1),D.iB.setXYZW(V,h.yaw,0,1,0),D.iD.setXYZW(V,1.15,-2.9,0,.25);return}let z=420*A+330*A*A,U=h.h+4+520*h.up*A+90*A*A,Y=h.a+Math.sin(A*1.3+h.ph)*.35,ee=h.x+Math.cos(Y)*z,L=h.z-Math.sin(Y)*z*.8,W=Math.sin(I*21*h.f+h.ph);D.iA.setXYZW(V,ee,U,L,1),D.iB.setXYZW(V,Y-Math.PI/2,0,1,0),D.iD.setXYZW(V,.15+W*.85,-.5*Math.cos(I*21*h.f+h.ph)-.2,Math.sin(A*2+h.ph)*.35,-.42*Math.exp(-A))},Te=(h,_)=>{Ct.forEach(Y=>Ye(Y,h,_));for(let Y of["iA","iB","iD"])_t.geometry.attributes[Y].needsUpdate=!0;_t.visible=h<8.5;let I=Ke((h-5.45)/.75,0,1),A=I*I*(3-2*I),D=Z[0]+46*(1-A),V=Z[1]+30*(1-A),z=ht.geometry.attributes,U=ye(.86,1,I);z.iA.setXYZW(0,D,b(D,V)-U*9,V,1.25),z.iB.setXYZW(0,.55,0,1,0),z.iA.needsUpdate=z.iB.needsUpdate=!0,ht.visible=h<8.5&&U<.99,m.uCrab.value.set(I*26,I>0&&I<1?1:.12),m.uHole.value.set(...Z,4.2,1)},P=[[0,205,2.5,-49,100,3.2,-58],[1.2,166,1.8,-56,74,3.6,-52],[2.3,124,1.25,-59.6,42,3.4,-36],[3.4,84,1.05,-47,12,3.4,-11],[4.5,48,.95,-29.5,4.5,3.6,-4.4],[5.5,21,.75,-13.2,2.4,3.2,-2],[6.3,8.4,.75,-5.2,1.7,3.6,-1.4],[7.05,3.5,3,-1,.7,7.6,-.5],[8,1.35,7.35,1.05,.1,8.75,-.35]],G=(h,_)=>{let I=0;for(;I<P.length-2&&h>P[I+1][0];)I++;let A=P[I],D=P[I+1],V=D[0]-A[0],z=Ke((h-A[0])/V,0,1),U=(Y,ee)=>Y<=0?(P[1][ee]-P[0][ee])/(P[1][0]-P[0][0]):Y>=P.length-1?(P[Y][ee]-P[Y-1][ee])/(P[Y][0]-P[Y-1][0])*.35:(P[Y+1][ee]-P[Y-1][ee])/(P[Y+1][0]-P[Y-1][0]);return[0,1,2].map(Y=>{let ee=_+Y,L=z*z,W=L*z;return((2*W-3*L+1)*A[ee]+(W-2*L+z)*V*U(I,ee)+(3*L-2*W)*D[ee]+(W-L)*V*U(I+1,ee))*100})},te=(h,_,I)=>{d.copy(I.position),j(_),Te(h,_),$e(I),K.material.uniforms.uIP.value.copy(I.projectionMatrixInverse),K.material.uniforms.uIV.value.setFromMatrix4(I.matrixWorld)},ie=(h,_)=>{let I=[h,_,h].map(V=>(V*=.1031,V-Math.floor(V))),A=I[0]*(I[1]+33.33)+I[1]*(I[2]+33.33)+I[2]*(I[0]+33.33);I=I.map(V=>V+A);let D=(I[0]+I[1])*I[2];return D-Math.floor(D)},ue=(h,_)=>{let I=Math.floor(h),A=Math.floor(_),D=(h-I)**2*(3-2*(h-I)),V=(_-A)**2*(3-2*(_-A));return Re(Re(ie(I,A),ie(I+1,A),D),Re(ie(I,A+1),ie(I+1,A+1),D),V)};return{scene:l,casters:u,high:R,gustAt:(h,_,I)=>m.uGust.value.x+m.uGust.value.y*ye(.35,.8,ue((h*.83-_*.55)*.0011-I*.33,3)),birds:_t,update:te,spline:G,spread:$e,H:b,I:m,HERO:Tr,palms:le,reset:()=>{Pe=""}}}var Oy='"Segoe UI Variable Text","Segoe UI",Inter,sans-serif',By={weather:'<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.6 1.4A3.4 3.4 0 0 1 17 18z"/><path d="M16 4.5v-1M20 8h1M19 5l.8-.8"/>',timer:'<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M10 3h4"/>',share:'<path d="M12 15V4M8 7.5L12 4l4 3.5M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',zip:'<path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11.5zM10 4v2M12 6v2M10 8v2M12 10v2"/><rect x="9.5" y="13" width="3" height="4" rx="1"/>',swap:'<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>',prev:'<path class="fill" d="M18 6v12l-8-6z"/><path d="M7 6v12"/>',next:'<path class="fill" d="M6 6v12l8-6z"/><path d="M17 6v12"/>',pause:'<path d="M9 6v12M15 6v12" stroke-width="3.6"/>',drop:'<path d="M12 3.5c3.4 4.3 5.6 7 5.6 10a5.6 5.6 0 0 1-11.2 0c0-3 2.200-5.700 5.600-10z"/>',wind:'<path d="M4 9h10a2.6 2.6 0 1 0-2.500-3.300M4 13h14a2.800 2.800 0 1 1-2.700 3.600M4 17h7"/>'},Jc=[{t:"\u041F\u0440\u0438\u0431\u043E\u0439",a:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",bg:"c1.webp",c:"#7fc4de",len:204},{t:"\u041E\u0433\u043D\u0438 \u0432 \u0437\u0430\u043B\u0438\u0432\u0435",a:"\u0422\u0438\u0445\u0438\u0439 \u044D\u0444\u0438\u0440",bg:"c2.webp",c:"#7fe0ee",len:178},{t:"\u041F\u0435\u0441\u043E\u043A",a:"\u0414\u043E\u043B\u0433\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430",bg:"c3.webp",c:"#ff9a5c",len:231}],Xn={pill:[13.2,2.9],home:[17,8.2],tall:[12.4,14.8],music:[15,2.9],timer:[15,2.9],msg:[15,3.35],file:[15,5.9],rain:[15,5.9]};function Tp({touch:i,base:e=""}){let t=document.createElement("canvas"),n=17.4,s=72,r=15;t.width=Math.round(n*s),t.height=Math.round(r*s);let a=t.getContext("2d"),c={};for(let N of Jc){let k=new Image;k.src=e+N.bg,c[N.bg]=k}let o=600,l=116,u=(N,k,j,J,Q,se)=>{a.beginPath(),a.roundRect(N,k,j,J,Q),a.fillStyle=se,a.fill()},d=(N,k,j,J)=>{a.beginPath(),a.arc(N,k,j,0,7),a.fillStyle=J,a.fill()},f=(N,k,j,J,Q=600,se="#fff",K="left")=>{a.font=`${Q} ${J}px ${Oy}`,a.fillStyle=se,a.textAlign=K,a.textBaseline="middle",a.fillText(N,k,j)},m=(N,k,j,J,Q)=>{a.save(),a.beginPath(),a.roundRect(k,j,J,J,Q),a.clip(),c[N]?.complete&&a.drawImage(c[N],k,j,J,J),a.restore()},x={},M=N=>x[N]||=(()=>{let k=document.createElement("div");return k.innerHTML=`<svg viewBox="0 0 24 24">${By[N]}</svg>`,[...k.firstChild.children].map(j=>{let J=se=>+j.getAttribute(se)||0,Q=new Path2D(j.getAttribute("d")||void 0);return j.tagName==="circle"&&Q.arc(J("cx"),J("cy"),J("r"),0,7),j.tagName==="rect"&&Q.roundRect(J("x"),J("y"),J("width"),J("height"),J("rx")),[j.classList.contains("fill"),Q,J("stroke-width")]})})(),v=(N,k,j,J,Q="#fff",se=1.6)=>{a.save(),a.translate(k-J/2,j-J/2),a.scale(J/24,J/24),a.strokeStyle=a.fillStyle=Q,a.lineCap=a.lineJoin="round";for(let[K,le,ve]of M(N))a.lineWidth=ve||se,K?a.fill(le):a.stroke(le);a.restore()},g=(N,k,j,J,Q,se)=>{for(let K=0;K<J;K++){let le=j*Ke(.25+.75*Math.abs(Math.sin(se*(3.1+K*.37)+K*1.9)),.2,1);u(N+K*j*.24,k-le/2,j*.13,le,j*.065,Q)}},y=(N,k,j,J,Q,se)=>{a.lineWidth=J,a.lineCap="round",a.strokeStyle="rgba(255,255,255,.16)",a.beginPath(),a.arc(N,k,j,0,7),a.stroke(),a.strokeStyle=Q,a.beginPath(),a.arc(N,k,j,-1.571,-1.571+6.283*se),a.stroke()},S={},w=(N,k,j,J,Q="Idle")=>{let se=S[N]||=new Pets.Pet(N);se.Mood=Q,a.save(),a.translate(k,j),a.scale(J/30,J/30),se.draw(a),a.restore()},R=(N,k,j,J,Q)=>{let se=a.createLinearGradient(0,k,0,k+J);se.addColorStop(0,"#242424"),se.addColorStop(1,"#181818"),u(N,k,j,J,Q,se)},T=()=>new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"}),p=()=>new Date().toLocaleDateString("ru",{weekday:"long",day:"numeric",month:"long"}),b={pet:"fox",tr:2,left:1500,temp:29,msg:"\u0421\u043A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u0442 \u043E\u0441\u0442\u0440\u043E\u0432",who:"\u0410\u043D\u044F"},O=N=>`${N/60|0}:${String(N%60|0).padStart(2,"0")}`,F={pill(){w(b.pet,26,14,88),f(T(),o/2,l/2+2,42,600,"#fff","center"),v("weather",o-122,l/2,34),f(`${b.temp}\xB0`,o-32,l/2+2,30,600,"#fff","right")},home(N){let k=Jc[b.tr];if(o<600){R(14,14,206,206,46),w(b.pet,32,52,170),f(T(),240,66,78,650),f(p().split(", ")[0]+",",243,124,23,400,"#b0b0b0"),f(p().split(", ")[1]||"",243,154,23,400,"#b0b0b0"),R(14,234,o-28,118,46),v("weather",66,293,58),f(`${b.temp}\xB0`,116,294,52,600),f("\u041C\u0430\u043B\u0435",o-40,294,26,400,"#b0b0b0","right"),R(14,366,o-28,l-380,46),m(k.bg,32,384,104,26),f(k.t,156,416,32),f(k.a,156,454,24,400,"#a5a5a5"),g(o-96,434,50,5,k.c,N);let J=N%k.len/k.len;u(34,518,o-68,8,4,"#3a3a3a"),u(34,518,(o-68)*J,8,4,"#fff")}else{R(14,14,176,l-28,44),w(b.pet,30,92,146),f(T(),214,66,78,650),f(p(),217,122,21,400,"#b0b0b0"),R(o-194,14,180,134,44),v("weather",o-148,58,44),f(`${b.temp}\xB0`,o-34,58,46,600,"#fff","right"),f("\u041C\u0430\u043B\u0435",o-34,112,20,400,"#b0b0b0","right"),R(204,160,o-218,l-174,44),m(k.bg,222,178,82,20),f(k.t,322,203,27),f(k.a,322,236,20,400,"#a5a5a5"),g(o-90,218,48,5,k.c,N);let J=N%k.len/k.len;u(222,284,o-254,6,3,"#3a3a3a"),u(222,284,(o-254)*J,6,3,"#fff")}},music(N){let k=Jc[b.tr];w(b.pet,26,14,88,"Music"),m(k.bg,128,24,68,18),f(k.t,214,44,28),f(k.a,214,76,20,400,"#a5a5a5"),g(o-92,58,54,5,k.c,N)},timer(N){let k=b.left;y(62,l/2,27,6,"#ff9f0a",k/1500),f(O(k),o/2,l/2+2,46,600,"#ff9f0a","center"),w(b.pet,o-118,14,88,"Think")},msg(){d(72,l/2,42,"#2a9fd8"),f("\u0410",72,l/2+2,38,600,"#fff","center"),f(b.who,136,44,27),a.save(),a.beginPath(),a.rect(136,62,o-176,50),a.clip(),f(b.msg.slice(0,Math.round(b.msg.length*(b.type??1))),136,84,25,400,"#c4c4c4"),a.restore()},file(){[["share","\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F"],["zip","\u0421\u0436\u0430\u0442\u044C \u0432 ZIP"],["swap","\u0421\u0434\u0435\u043B\u0430\u0442\u044C PDF"]].forEach(([N,k],j)=>{let J=18+j*190;R(J,18,184,142,34),v(N,J+92,72,46,"#fff",1.4),f(k,J+92,128,20,500,"#fff","center")}),a.globalAlpha*=b.file??1,u(34,180,26,34,4,"#fff"),u(34,196,26,11,0,"#2f7ddb"),f("\u043E\u0442\u0447\u0451\u0442.docx",74,198,22,500),f("240 \u041A\u0411",o-34,198,19,400,"#a5a5a5","right")},rain(){f(`${b.temp}\xB0`,32,66,84,600),f("\u041B\u0438\u0432\u0435\u043D\u044C",36,130,26,500),f("\u041C\u0430\u043B\u0435",36,164,21,400,"#a5a5a5"),v("weather",226,62,62),[["drop","94%"],["wind","11 \u043C/\u0441"]].forEach(([N,k],j)=>{v(N,208,126+j*42,28,"#a5a5a5"),f(k,234,127+j*42,21,500,"#d8d8d8")});for(let N=0;N<8;N++){let k=352+N*29,j=[96,124,108,70,44,26,16,12][N];u(k,34,15,146,8,"#262626"),u(k,180-j,15,j,8,"#4aa3e8"),N%2===0&&f(String((new Date().getHours()+N)%24),k+8,204,17,400,"#a5a5a5","center")}}};return F.tall=F.home,{cv:t,draw:(N,k,j,J,Q,se,K)=>{for(let le in S)S[le].tick(Math.min(.05,K));a.setTransform(1,0,0,1,0,0),a.fillStyle="#000",a.fillRect(0,0,t.width,t.height);for(let[le,ve]of[[j,1-Ke(Q*3.5,0,1)],[J,Ke((Q-.28)*2,0,1)]]){if(ve<=0||!le)continue;let[de,we]=Xn[le],oe=s/40;o=de*40,l=we*40,a.setTransform(oe,0,0,oe,t.width/2-o/2*oe,t.height/2-l/2*oe),a.globalAlpha=ve,a.save(),a.beginPath(),a.roundRect(0,0,o,l,Math.min(l/2,68)),a.clip(),F[le](se),a.restore();let xe=a.createLinearGradient(0,0,o,0);xe.addColorStop(.06,"rgba(255,140,80,0)"),xe.addColorStop(.5,"rgba(255,140,80,.55)"),xe.addColorStop(.94,"rgba(255,140,80,0)"),a.globalAlpha=1}},fit:(N,k)=>N===s&&k===r?!1:(s=N,r=k,t.width=Math.round(n*s),t.height=Math.round(r*s),!0),S:b,CW:n,get CH(){return r},TR:Jc,mix:Re,pets:S}}var Da=`
float caus(vec2 p, float t) { p = mod(p * .052, 6.2831853) - 250.; vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float s = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + s) / .005), p.y / (cos(i.y + s) / .005))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }
vec3 murk(vec3 c, vec3 P) { vec3 d = P - cameraPosition; float l = length(d); return c * exp(-l * vec3(.0031, .0017, .0015)) + deepC(d / l) * (1. - exp(-max(0., l - 60.) * vec3(.0030, .0025, .0024))); }
vec3 under(vec3 col, vec3 n, vec3 N, vec3 P, float ao, float thin) { vec2 s = P.xz - uSun.xz / uSun.y * P.y; float ca = .28 + 2.2 * caus(s, uTime * .55) + .35 * vn(s * .03 + uTime * .1), sh = shadow(P, N, SHR), nl = dot(n, uSun); vec3 key = uSunC * vec3(1.02, 1.02, .80); vec3 am = mix(vec3(.035, .075, .080), vec3(.20, .40, .40), n.y * .5 + .5); return col * (key / PI * (sat(nl) * ca + thin * sat(-nl * .7 + .3) * .5) * sh + am * ao); }`,ph="uniform mat4 uVP; varying vec3 vP, vN;",mh=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,gh=`${ph} void place(out vec3 p, out vec3 n) { p = position; n = normal; } void more() {} ${mh}`,Ap=`${Wn}${Da} varying vec3 vP, vN;
void main() { vec2 q = vP.xz * 1.6; vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float l = length(cameraPosition - vP); vec3 g = sandNrm(q, 0., 1.5 * smoothstep(900., 200., l)); vec3 n = normalize(N + g * .85); vec3 col = sandAlb(q, 0., .3) * vec3(1.02, 1., .94); float gr = hash(floor(vP.xz * 7.)); col *= mix(1., .7 + .6 * gr, smoothstep(330., 120., l) * .7); float al = smoothstep(.56, .76, tex(q, .02) * .7 + tex(q + 40., .07) * .3); col = mix(col, vec3(.11, .115, .055), al * .45);
  vec3 c = under(col, n, N, vP, .85, 0.); c += uSunC * ggx(n, v, uSun, .5) * .05; gl_FragColor = vec4(murk(c, vP), 1); }`,vh=`${ph} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO, vT; uniform float uSway;
void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x), h = position.y; vec3 q = position; q.x += uSway * h * h * .0016 * (sin(uTime * .9 + iA.x * .03) + .4 * sin(uTime * 2.1 + h * .1 + iA.z)); q.z += uSway * h * h * .0010 * sin(uTime * 1.2 + iA.z * .04); q *= iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; n = normalize(vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s)); }
void more() { vC = color; vO = position; vT = iB.yzw; } ${mh}`,Ep=`${Da} varying vec3 vP, vN, vO, vT; varying vec4 vC; uniform vec4 uMat;
void main() { vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 q = vO * uMat.x; float e = .08, h = vn3(q) + .5 * vn3(q * 2.6), l = length(cameraPosition - vP), f = smoothstep(420., 90., l); vec3 g = vec3(vn3(q + vec3(e, 0, 0)) + .5 * vn3((q + vec3(e, 0, 0)) * 2.6), vn3(q + vec3(0, e, 0)) + .5 * vn3((q + vec3(0, e, 0)) * 2.6), vn3(q + vec3(0, 0, e)) + .5 * vn3((q + vec3(0, 0, e)) * 2.6)) - h; vec3 n = normalize(N - g * uMat.y * 6. * f);
  vec3 col = vC.rgb * vC.rgb * vT; col *= mix(1., .45 + .75 * h, f * uMat.w); col = mix(col, vec3(.10, .11, .05), smoothstep(.62, .82, vn3(vO * .22 + vT * 9.)) * uMat.z); vec3 c = under(col, n, N, vP, sat(vC.a * 1.5), .5); c += col * pow(1. - sat(dot(n, v)), 3.) * vec3(.5, .75, .65) * vC.a; gl_FragColor = vec4(murk(c, vP), 1); }`,xh=`${ph} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying float vS;
void place(out vec3 p, out vec3 n) { float a = iA.x + uTime * iB.x, w = uTime * (7. + 3. * iA.z) + iA.x * 40.; vec3 q = position; q.z += color.a * color.a * sin(w - q.x * .45) * 1.5 + sin(w - 1.2 - q.x * .3) * .12; q *= iB.y; vec2 R = vec2(215. + iA.y, 78. + iA.y * .45); vec3 b = vec3(cos(a) * R.x + 30., iB.z + sin(a * 2. + iA.z * 6.) * 9., sin(a) * R.y - 150. + iB.w); vec2 d = normalize(vec2(-sin(a) * R.x, cos(a) * R.y)) * sign(iB.x); p = b + vec3(q.x * d.x - q.z * d.y, q.y, q.x * d.y + q.z * d.x); n = vec3(normal.x * d.x - normal.z * d.y, normal.y, normal.x * d.y + normal.z * d.x); }
void more() { vC = color; vS = position.y; } ${mh}`,Rp=`${Da} varying vec3 vP, vN; varying vec4 vC; varying float vS; void main() { vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 col = vC.rgb * vC.rgb; vec3 c = under(col, N, N, vP, 1., .2); c += (deepC(reflect(-v, N)) * .35 + uSunC * ggx(N, v, uSun, .25) * .5) * .6; gl_FragColor = vec4(murk(c, vP), 1); }`,Cp="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",Pp=`${Da} varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = deepC(d); if (d.y > .01) { float l = (300. - cameraPosition.y) / d.y; vec2 q = cameraPosition.xz + d.xz * l; float w = vn(q * .02 + uTime * .25) + .5 * vn(q * .055 - uTime * .4), g = pow(sat(w / 1.5), 5.) * 3.2 + caus(q * .5, uTime * .5) * .5; c += vec3(.85, .80, .52) * g * exp(-l * .0024) * (.4 + 2.4 * pow(sat(dot(normalize(d + vec3(0, .35, 0)), uSun)), 3.)); } gl_FragColor = vec4(c, 1); }`,Ip="attribute vec4 iA; varying vec3 vQ; varying float vL; uniform vec3 uRight; void main() { vec3 b = vec3(iA.x, 300., iA.y) - uSun * position.y * 330.; b += uRight * position.x * iA.z * (.55 + .7 * position.y); vQ = vec3(position.xy, iA.w); vec4 e = viewMatrix * vec4(b, 1); vL = -e.z; gl_Position = projectionMatrix * e; }",Lp="varying vec3 vQ; varying float vL; void main() { float x = vQ.x, a = pow(1. - x * x, 2.) * smoothstep(1., .35, vQ.y); a *= .35 + .9 * vn(vec2(x * 2.4 + vQ.z * 30., uTime * .22 + vQ.z * 9.)) * vn(vec2(x * 7. + vQ.z * 13., uTime * .35)) * 1.6; a *= smoothstep(30., 160., vL) * exp(-vL * .0016); gl_FragColor = vec4(vec3(.95, .86, .55) * a * .16, 0.); }",Dp="attribute vec4 iP, iS; varying vec2 vQ; varying vec4 vS; varying vec3 vP; void main() { vec2 q = position.xy; float w = 1. + .035 * sin(uTime * 2.3 + iP.x) * (q.y * q.y - q.x * q.x); vec3 c = iP.xyz + vec3(sin(uTime * .37 + iP.y) * 1.8, sin(uTime * .8 + iP.x) * 1.6, 0.); vec4 e = viewMatrix * vec4(c, 1); e.xy += q * iP.w * iS.y * w; vP = c; vQ = q; vS = iS; gl_Position = projectionMatrix * e; }",Fp=`${Da} varying vec2 vQ; varying vec4 vS; varying vec3 vP; uniform sampler2D uAtlas;
void main() { float r2 = dot(vQ, vQ); if (r2 > 1.) discard; float z = sqrt(1. - r2), aa = smoothstep(1., .965, r2); mat3 M = transpose(mat3(viewMatrix)); vec3 n = M * vec3(vQ, z), v = normalize(cameraPosition - vP); float F = pow(1. - z, 2.6); float a0 = sin(uTime * .5 + vS.z * 6.) * .10; vec2 p = mat2(cos(a0), sin(a0), -sin(a0), cos(a0)) * vQ * mix(1.36, 1.06, z); p = p / 1.62 + .5; vec4 t = vec4(0); if (p.x > 0. && p.y > 0. && p.x < 1. && p.y < 1.) { vec2 u = (vec2(mod(floor(vS.x + .5), 8.), floor((vS.x + .5) / 8.)) + vec2(p.x, 1. - p.y)) / vec2(8., 5.); t = texture(uAtlas, vec2(u.x, 1. - u.y)); } vec3 pt = t.rgb * t.rgb * 1.02;
  vec3 R = reflect(-v, n); vec3 c = pt * t.a; float a = t.a; vec3 ir = .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + F * 1.6 + vn(vQ * 2. + vS.z * 9. + uTime * .1))); vec3 rm = (deepC(R) * 1.5 + vec3(.10, .20, .18) + ir * .16) * F * 1.5; float up = smoothstep(.945, .985, dot(n, normalize(M * vec3(-.50, .62, .60)))) * .75 + smoothstep(.965, .995, dot(n, normalize(M * vec3(.46, -.60, .66)))) * .28; c = c * (1. - F * .6) + rm + vec3(1., .93, .78) * up * .95; a = max(a * (1. - F * .3), F * .62 + up * .7 + .05); float l = length(cameraPosition - vP); vec3 k = exp(-l * vec3(.0030, .0013, .0012)); c = c * k + deepC(-v) * (1. - k) * a * .9; gl_FragColor = vec4(c, a) * aa; }`,Np="attribute vec4 aS; uniform float uPx; uniform vec4 uPop; varying float vA; void main() { vec3 p; float r; if (aS.w > .8) { float t = uPop.w; vec3 d = normalize(vec3(sin(aS.x * 91.), cos(aS.y * 77.) + .3, sin(aS.z * 57.))); p = uPop.xyz + d * 15. * (1. - exp(-t * 5.)) * (.5 + aS.y) + vec3(0., t * t * 30., 0.); r = .5 * (.4 + aS.x) * step(t, 1.6) * smoothstep(1.6, 1., t); } else { float c = floor(aS.x * 7.), h = fract(aS.y + uTime * (.045 + .05 * aS.z)); p = vec3(sin(c * 2.4) * 170. + 40., h * 300., -40. - 190. * fract(c * .37)) + vec3(sin(uTime * 1.7 + aS.y * 40.), 0., cos(uTime * 1.3 + aS.z * 40.)) * (1.5 + 9. * h * aS.z); r = .25 + .8 * aS.w * aS.w; } vec4 e = viewMatrix * vec4(p, 1); vA = min(1., r / (uPx * -e.z) * .8) * exp(e.z * .002); gl_Position = r > 0. ? projectionMatrix * e : vec4(2., 2., 2., 1.); gl_PointSize = clamp(2. * r / (uPx * -e.z), 1.5, 40.); }",Up="varying float vA; void main() { vec2 c = gl_PointCoord * 2. - 1.; float r = dot(c, c); if (r > 1.) discard; float a = (.16 + pow(r, 3.) * .8 + smoothstep(.12, .0, length(c + vec2(.35, .38))) * .9) * vA; gl_FragColor = vec4(vec3(.62, .82, .72) * a, a * .5); }",Op=`uniform vec4 uDive; uniform vec3 uTone; uniform vec2 uCss;
float dn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 dive(vec3 c) { float t = uDive.w; vec2 q = vec2(vU.x * uCss.x / uCss.y, vU.y); float L = uDive.x + .040 * sin(q.x * 2.6 + t * 1.7) + .016 * sin(q.x * 7.4 + t * 2.9 + 1.) + .05 * (dn(vec2(q.x * 3.1 + t * .6, t * 1.3)) - .5) + .012 * (dn(vec2(q.x * 21., t * 3.)) - .5), d = L - vU.y; if (d > 0.) { vec2 rf = vec2(dn(q * 4. + t) - .5, dn(q * 4. + 9. - t) - .5) * .06 * uDive.y; vec3 b = texture2D(uC, clamp(vU + rf, .002, .998)).rgb; vec3 m = uTone * mix(.35, 1.25, vU.y) * (.75 + .5 * dn(q * 2.2 + vec2(0., -t * .7))); float w = 0., fo; for (int k = 0; k < 4; k++) { float s = 7. + 9. * float(k * k); vec2 g = q * s + vec2(sin(t * 1.4 + q.y * 5. + float(k)) * .35, -t * (1.6 + .9 * float(k)) * s * .11), i = floor(g), f = g - i - .5 - (vec2(hash(i), hash(i + 7.)) - .5) * .5; float R = .14 + .26 * hash(i + 3.), r = length(f) / R; if (hash(i + 11.) < .42 && r < 1.) w += (.10 + .75 * pow(r, 5.) + smoothstep(.30, .1, length(f / R + vec2(.34, -.36)))) * (1. - .16 * float(k)); }
  fo = dn(q * 5. + vec2(t * .4, -t * 1.5)) * .55 + dn(q * 13. + vec2(-t * .5, -t * 2.6)) * .30 + dn(q * 34. - vec2(0., t * 4.)) * .15; float fm = smoothstep(.62, .30, d + (1. - fo) * .34) * smoothstep(.30, .72, fo + .28 * smoothstep(.16, .0, d)); vec3 u = m + uTone * w * 1.1; u = mix(u, uTone * 2.6 + .12, fm * .85); c = mix(mix(b, m, .35 * uDive.y), u, uDive.y); }
  c *= 1. - .55 * smoothstep(.016, .004, abs(d + .004)) * step(uDive.x, 1.1); c += (uTone * 1.5 + .1) * smoothstep(.007, .001, abs(d - .006)) * step(uDive.x, 1.1); return c; }`,zy="float fb(vec2 p) { return vn(p) * .55 + vn(p * 2.1 + 3.) * .28 + vn(p * 4.3 + 7.) * .17; }",Bp="uniform vec4 uAt; varying vec2 vQ; varying float vD; void main() { vQ = position.xy; vec4 b = viewMatrix * vec4(uAt.xyz, 1); vec3 up = normalize((viewMatrix * vec4(0, 1, 0, 0)).xyz); float top = abs(up.z); vec2 u = normalize(up.xy + vec2(0., 1e-3)); vec2 r = vec2(u.y, -u.x); b.xy += r * vQ.x * uAt.w * .62 + u * (vQ.y - .10) * uAt.w * mix(1.35, .5, top); vD = -b.z; gl_Position = projectionMatrix * b; }",zp=`${zy} varying vec2 vQ; varying float vD; void main() { float t = uTime, y = vQ.y, f = 0.; for (int k = 0; k < 3; k++) { float K = float(k), ox = (K - 1.) * .24 + .06 * sin(t * 1.7 + K * 2.), hh = K == 1. ? 1. : .58 + .16 * sin(t * 2.3 + K * 3.), yy = y / hh; float w = (fb(vec2(vQ.x * 1.9 + K * 5., y * 1.7 - t * 2.1)) - .5) * .95 * smoothstep(.0, .8, y) + sin(t * 3.7 + y * 6. + K) * .05 * y; float x = vQ.x - ox * (1. - .6 * y) + w, r = .40 * pow(sat(yy * 2.6 + .25), .6) * pow(sat(1. - yy), .75) + .015; float n = fb(vec2(x * 3.4 + K * 9., y * 2.6 - t * 3.1)); f = max(f, smoothstep(1., .15, abs(x) / r) * smoothstep(1., .45, yy + (n - .4) * .7) * (.55 + .7 * n)); } f *= smoothstep(-.02, .10, y); vec3 c = mix(vec3(1., .13, .012), vec3(1., .40, .055), smoothstep(.10, .55, f)); c = mix(c, vec3(1., .74, .30), smoothstep(.60, 1.05, f)); gl_FragColor = vec4(c * f * 2.6, f * .7); }`,kp="uniform vec4 uAt; uniform float uMinR; varying vec2 vQ; void main() { vQ = position.xy * 2. - vec2(0., 1.); vec4 b = viewMatrix * vec4(uAt.xyz + vec3(0., 22., 0.), 1); float r = max(uAt.w * 1.5, uMinR * -b.z); b.xy += vQ * r; b.z += 40.; gl_Position = projectionMatrix * b; }",Gp="varying vec2 vQ; uniform float uCore; void main() { float r = length(vQ), a = pow(sat(1. - r), 2.6); gl_FragColor = vec4(vec3(1., .40, .10) * (a * .30 + uCore * smoothstep(.40, .16, r) * 2.4), 0.); }",Vp="attribute vec4 aS; uniform vec4 uAt; uniform float uPx; varying float vA; void main() { float t = fract(aS.x + uTime * (.22 + .25 * aS.y)); vec3 p = uAt.xyz + vec3(sin(aS.z * 40.) * 9. + sin(uTime * 1.3 + aS.x * 30.) * 16. * t, 20. + t * (120. + 130. * aS.w), cos(aS.z * 40.) * 9. + cos(uTime * 1.1 + aS.y * 30.) * 16. * t); vec4 e = viewMatrix * vec4(p, 1); vA = (1. - t) * step(aS.w, .8) * smoothstep(6000., 2500., -e.z); gl_Position = projectionMatrix * e; gl_PointSize = vA > 0. ? clamp(1.8 / (uPx * -e.z), 1.5, 7.) : 0.; }",Hp="varying float vA; void main() { float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vec3(1., .45, .10) * vA * smoothstep(1., .1, r) * 3.5, 0.); }",qp="attribute vec4 iP, iS; varying vec2 vQ; varying vec4 vS; varying vec3 vP; void main() { vec2 q = position.xy; vec3 f = cameraPosition - iP.xyz; f.y = 0.; f = normalize(f); vec3 r = vec3(f.z, 0., -f.x); float br = 1. + .025 * sin(uTime * 1.9 + iP.x); vec3 p = iP.xyz + r * q.x * iP.w + vec3(0., (q.y * .5 + .5) * iP.w * 2. * .80 * br, 0.); vP = p; vQ = q; vS = iS; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }",Wp="varying vec2 vQ; varying vec4 vS; varying vec3 vP; uniform sampler2D uAtlas; void main() { vec2 p = vQ * .5 + .5; p.y = .10 + p.y * .80; vec2 u = (vec2(mod(floor(vS.x + .5), 8.), floor((vS.x + .5) / 8.)) + vec2(p.x, 1. - p.y)) / vec2(8., 5.); vec4 t = texture(uAtlas, vec2(u.x, 1. - u.y)); if (t.a < .5) discard; vec3 col = t.rgb * t.rgb, f = uFire.xyz - vP, v = normalize(cameraPosition - vP), r = vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x); float l2 = dot(f, f), sd = sat(dot(normalize(f), normalize(r * vQ.x * .9 + v * .6 + vec3(0., vQ.y * .3, 0.))) * .75 + .25); gl_FragColor = vec4(col * (vec3(1., .46, .16) * uFire.w * .85 * sd / (1. + l2 / 9000.) + vec3(.022, .032, .055)), 1); }";var Gy=ge(0,1,0),Vy=new Ve,Hy=(i,e)=>new gt().setFromRotationMatrix(Vy.lookAt(i,e,Gy)),Ar={transparent:!0,depthWrite:!1,blending:Ss,blendSrc:Ho,blendDst:da},Cs=86.45,Er=91;function Xp({U:i,L:e,mat:t,add:n,far:s,cap:r,reef:a,camp:c,opt:o}){let l=r.touch,u=Rn(77),d=new ui,f=[],m=r.F.S,x=(h,_,I,A=0)=>{let D=new zt(h,_);return D.frustumCulled=!1,D.renderOrder=A,I.add(D),D},M=(h,_,I)=>{let A=new Fn;A.index=h.index;for(let D in h.attributes)A.setAttribute(D,h.attributes[D]);for(let[D,V,z=4]of _)A.setAttribute(D,new Kt(V,z));return A.instanceCount=I,A},v=(h,_,I,A)=>{let D=new bt;return D.setAttribute("position",new mt([h,I,0,_,I,0,h,A,0,_,A,0],3)),D.setIndex([0,1,2,1,3,2]),D},g=typeof Pets>"u"?null:Pets,y=g?g.ALL.map(h=>h[0]):[],S=l?112:160,w=document.createElement("canvas");w.width=S*8,w.height=S*5;let R=w.getContext("2d"),T=new fi(w);T.colorSpace=hn,T.minFilter=mn,T.generateMipmaps=!0,T.premultiplyAlpha=!1;let p=y.map(h=>new g.Pet(h)),b=-1,O=0,F=(h,_)=>{let I=b<0;if(!I&&Math.abs(h-b)<1/14)return;let A=Ke(h-b,.01,.1);b=h,p.forEach((D,V)=>{if(D.Mood=_(V),D.tick(A),!I&&V%2!==O)return;let z=S*.8/30,U=V%8*S,Y=(V/8|0)*S;R.save(),R.beginPath(),R.rect(U,Y,S,S),R.clip(),R.clearRect(U,Y,S,S),R.translate(U+S*.1,Y+(S-22*z)/2),R.scale(z,z),D.draw(R),R.restore()}),O^=1,T.needsUpdate=!0},B=(h,_)=>10*(Nt(h*.008+3,_*.008)-.5)+5*(Nt(h*.021,_*.021+9)-.5)+26*ye(-60,-420,_)*(.4+Nt(h*.006+7,_*.004))+22*ye(120,330,Math.abs(h-20))*Nt(h*.01+1,_*.012)+.8*Math.sin(_*.55+2.2*Nt(h*.03,_*.02)*3)*ye(-260,60,_);{let _=l?150:230,I=[],A=[],D=[];for(let z=0;z<_;z++){let U=240-(1.0125**z-1)/(1.0125**(_-1)-1)*1500;for(let Y=0;Y<200;Y++){let ee=(Y/199-.5)*(330+(240-U)*2.6),L=1.2,W=ge(B(ee-L,U)-B(ee+L,U),2*L,B(ee,U-L)-B(ee,U+L)).normalize();if(I.push(ee,B(ee,U),U),A.push(W.x,W.y,W.z),Y<199&&z<_-1){let re=z*200+Y;D.push(re,re+1,re+200,re+1,re+200+1,re+200)}}}let V=new bt;V.setAttribute("position",new mt(I,3)),V.setAttribute("normal",new mt(A,3)),V.setIndex(D),n(V,t(gh,Ap,{...s.I},{side:vt}),gh,!1,d,f)}let H={rockr:[[118,-48,1,.4,[.75,.8,.7]],[-128,-96,.95,2.2,[.7,.75,.68]],[205,-170,1.6,1.1,[.7,.8,.7]],[-20,-285,1.7,3,[.7,.8,.72]],[-250,-240,1.9,.3,[.7,.8,.7]]],table:[[132,-52,1.15,.3,[1,.92,.8],21],[-22,-275,1.7,1.8,[.9,1,.8],34],[226,-150,1.5,2.2,[1,.85,.8],36],[-150,-110,.8,.9,[1.1,.9,.7],20]],stag:[[84,-22,1.05,.6,[1.15,.95,.75]],[-98,-52,.95,2.4,[.8,.9,1.25]],[172,-78,1.3,1.4,[1.1,.9,.8]],[-190,-190,1.6,3.4,[1,.95,.8]],[60,-210,1.5,.2,[.85,.9,1.2]],[128,24,.62,4,[.8,.9,1.25]]],stag2:[[104,8,.72,1.9,[1.3,.85,.95]],[-72,-78,.85,.4,[1.2,.85,.8]],[15,-165,1.2,2.7,[1.25,.85,.95]],[150,-20,.8,3.6,[1.05,1.05,.7]],[-265,-160,1.6,1.2,[1.2,.9,.8]]],brain:[[52,6,.62,.5,[1,1,.8]],[-64,-18,.8,2,[.95,1.05,.8]],[96,-96,1.2,1,[1,.95,.75]],[-116,12,.55,3,[1.1,.95,.7]],[40,-240,1.7,0,[1,1,.8]]],sponge:[[142,6,.95,.2,[1.1,.8,.9]],[-110,-88,1.1,1.6,[1.1,.85,.6]],[186,-110,1.5,2.6,[1,.8,.95]],[-38,-200,1.4,.8,[1.1,.85,.7]]],fan:[[160,-62,1.35,-.35,[1.2,.8,.95],18],[-138,-66,1.1,.35,[1.1,.85,.6],6],[92,-190,1.7,.1,[1.2,.8,1]],[-8,-250,1.5,-.2,[1.2,.85,.7],24]]},N={rockr:[.5,.9,.5,.6],table:[1.1,.5,.15,.5],stag:[2.6,.45,.1,.4],stag2:[2.8,.45,.08,.4],brain:[1.5,.8,.15,.8],sponge:[1.6,.7,.1,.6],fan:[2.4,.4,.05,.5]};for(let h in H){let _=H[h],I=new Float32Array(_.length*4),A=new Float32Array(_.length*4);_.forEach(([D,V,z,U,Y,ee=0],L)=>{D*=.84,V=V*.9+72,z*=1.22,I.set([D,B(D,V)+ee*1.1-1.5*z,V,z],L*4),A.set([U,...Y],L*4)}),n(M(a[h],[["iA",I],["iB",A]],_.length),t(vh,Ep,{uMat:{value:new Be(...N[h])},uSway:{value:h==="fan"?1:0}},{side:vt}),vh,!0,d,f)}for(let[h,_,I]of[["fish0",l?16:34,1],["fish1",l?14:28,-1]]){let A=new Float32Array(_*4),D=new Float32Array(_*4);for(let V=0;V<_;V++)A.set([(I>0?3.6:.6)+(u()-.5)*1.5,(u()-.5)*80,u(),u()],V*4),D.set([I*(.055+u()*.006),.75+u()*.5,(I>0?96:70)+(u()-.5)*46,(u()-.5)*50],V*4);n(M(a[h],[["iA",A],["iB",D]],_),t(xh,Rp,{},{side:vt}),xh,!1,d,f)}let k=new bt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),j=x(k,t(Cp,Pp,{uIP:{value:new Ve},uIV:{value:new at}},{depthWrite:!1,depthFunc:vi}),d,5),J=15,Q=new Float32Array(J*4);for(let h=0;h<J;h++)Q.set([-330+h*52+u()*30,-40-u()*330,16+u()*34,u()],h*4);let se={uRight:{value:ge(1,0,0)}};{let h=new bt,_=[],I=[];for(let A=0;A<=8;A++)for(let D=0;D<=8;D++)if(_.push(D/4-1,A/8,0),D<8&&A<8){let V=A*9+D;I.push(V,V+1,V+9,V+1,V+10,V+9)}h.setAttribute("position",new mt(_,3)),h.setIndex(I),x(M(h,[["iA",Q]],J),t(Ip,Lp,se,{...Ar,side:vt}),d,6)}let K=l?15:28,le=new Float32Array(K*4),ve=new Float32Array(K*4),de={uAtlas:{value:T}},we=M(v(-1,1,-1,1),[["iP",le],["iS",ve]],K),oe=x(we,t(Dp,Fp,de,Ar),d,8),xe="",Me=[],Ce={pc:{pos:[0,62,235],to:[0,64,0],fov:38},ph:{pos:[0,66,250],to:[0,62,0],fov:50}},Se=(h,_)=>{let I=`${h}x${_}`;if(I===xe)return;xe=I;let A=h<_,D=Ce[A?"ph":"pc"],V=Rn(A?12:31),z=h/_,U=Math.tan(D.fov*Math.PI/360),Y=[],ee=[];Y.push(A?[0,.62,.82,.16]:[.4,.62,.36,.2]);for(let W=0;W<K;W++)for(let re=0;re<900;re++){let q=A?150+190*(W/K)**1.3:150+230*(W/K)**1.2,$=(A?8.2:9.6)+V()*3,ae=$/(q*U),be=A?V()*1.7-.85:-.12+V()*1.05,ne=A?-.36+V()*1.05:-.52+V()*1.36;if(!(Math.abs(be)+ae/z>.97||Math.abs(ne)+ae>.95)&&!Y.some(([Ee,Ae,pe,Ie])=>Math.abs(be-Ee)*z<(pe+.012)*z+ae&&Math.abs(ne-Ae)<Ie+ae+.02&&(Ie!==pe||Math.hypot((be-Ee)*z,ne-Ae)<Ie+ae+.03))){Y.push([be,ne,ae,ae]),ee.push([be*q*U*z,D.pos[1]+ne*q*U,D.pos[2]-q,$]);break}}ee.sort((W,re)=>W[2]-re[2]),we.instanceCount=ee.length;let L=y.map((W,re)=>re).filter(W=>!["santa","reindeer","elf","eyes","pulse"].includes(y[W])).sort((W,re)=>(W*17+5)%40-(re*17+5)%40);ee.forEach((W,re)=>{le.set(W,re*4),Me[re]=L[re%L.length],ve.set([Me[re],1,V(),0],re*4)}),we.attributes.iP.needsUpdate=we.attributes.iS.needsUpdate=!0},De={uPop:{value:new Be(0,0,0,9)}};{let h=l?260:620,_=new Float32Array(h*4);for(let D=0;D<_.length;D++)_[D]=u();let I=new bt;I.setAttribute("position",new pt(new Float32Array(h*3),3)),I.setAttribute("aS",new pt(_,4));let A=new zn(I,t(Np,Up,De,Ar));A.frustumCulled=!1,A.renderOrder=9,d.add(A)}let He={i:-1,t:9},Le=(h,_)=>{if(_<Cs+.4||_>Er-.6||He.t<.9)return!1;let I=-1,A=1e9,D=ge();for(let U=0;U<we.instanceCount;U++){D.fromArray(le,U*4);let Y=h.distanceToPoint(D),ee=D.distanceTo(h.origin);Y<le[U*4+3]*1.1&&ee<A&&(A=ee,I=U)}if(I<0)return!1;He.i=I,He.t=0,De.uPop.value.set(le[I*4],le[I*4+1],le[I*4+2],0);let V=y.indexOf(m.pet),z=Me[I];return m.pet=y[z],Me[I]=V<0?z:V,!0},Pe=-13600,$e=-6650,Fe=s.H(Pe,$e),ot={uAt:{value:new Be(Pe,Fe+4,$e,74)}},je={...ot,uMinR:{value:0},uCore:{value:0}},Pt=[],ct=n(c,t(ji,Sr,{uMat:{value:new Be(.4,.7,.7,.3)}},{side:vt},{SQ:1}),ji,!0,s.scene,s.casters);ct.position.set(Pe,Fe-1,$e),ct.scale.setScalar(1.45),Pt.push(ct);let it=l?9:11,Et=["cat","bunny","panda","bear","mouse","fox","robot","dog","frog","penguin","koala"],ht=new Float32Array(it*4),_t=new Float32Array(it*4);for(let h=0;h<it;h++){let _=-.7+h/(it-1)*2.75+(u()-.5)*.08,I=128+h%2*44+u()*10,A=Pe-Math.cos(_)*I*1.05+14,D=$e-Math.sin(_)*I;ht.set([A,s.H(A,D)-2,D,29+u()*7],h*4),_t.set([Math.max(0,y.indexOf(Et[h])),1,0,0],h*4)}Pt.push(x(M(v(-1,1,-1,1),[["iP",ht],["iS",_t]],it),t(qp,Wp,de,{side:vt}),s.scene,3),x(v(-1,1,0,1),t(Bp,zp,ot,Ar),s.scene,12),x(v(-1,1,0,1),t(kp,Gp,je,{...Ar,depthTest:!0}),s.scene,13));{let _=new Float32Array(184);for(let D=0;D<_.length;D++)_[D]=u();let I=new bt;I.setAttribute("position",new pt(new Float32Array(138),3)),I.setAttribute("aS",new pt(_,4));let A=new zn(I,t(Vp,Hp,ot,Ar));A.frustumCulled=!1,A.renderOrder=14,s.scene.add(A),Pt.push(A)}Pt.forEach(h=>{h.visible=!1});let Ct=ge(-.34,.86,-.38).normalize(),Z=h=>h<85.5||h>92.1?null:h<Cs?[ye(85.5,86.2,h)*1.42-.14,.96]:h<90.3?[1.4,1-ye(Cs+.05,87.35,h)]:h<Er?[1.4,ye(90.3,90.9,h)]:[1.28-ye(91.05,92,h)*1.5,.96*(1-ye(91.7,92.1,h))],Ye=h=>(h=Ke(h,0,1),1-Math.exp(-5.5*h)*Math.cos(h*6.2)*(1-h)),Te=(h,_,I,A,D)=>{let V=I<A,z=Ce[V?"ph":"pc"],U=(h-Cs)/(Er-Cs),Y=ge(...z.pos),ee=ge(...z.to);Se(I,A),Y.x+=D.x*7+5*Math.sin(U*3-1),Y.y+=-D.y*5+Re(16,0,ye(0,.28,U))+26*ye(.8,1,U)+Math.sin(_*.5)*.8,Y.z+=Re(26,0,ye(0,.4,U)),ee.y+=80*ye(.8,1,U);let L=Hy(Y,ee);i.uSun.value.copy(Ct),i.uSunC.value.set(6.4,4.7,2.9),i.uMood.value.set(0,0,0,1),i.uAmb.value.setScalar(1),i.uFire.value.w=0,F(_,$=>$%5===1?"Sleep":$%5===3?"Music":$%7===4?"Think":"Idle");let W=Ye((h-87)/1.2),re=Xn.pill,q=ge(V?0:33,z.pos[1]+(V?45:27.5),96);return r.show(h>86.9&&h<90.9),r.set({p:ge(q.x,q.y+Math.sin(_*.8)*.9,q.z),quat:new gt().setFromEuler(new Xt(.1*Math.sin(_*.6),(V?0:-.16)+.06*Math.sin(_*.43),.035*Math.sin(_*.7),"YXZ")),scale:(V?2.9:2.7)*W,box:[re[0],re[1],re[1]/2,1.05],a:"pill",b:"pill",k:1,t:_,wet:0}),se.uRight.value.set(1,0,0).applyQuaternion(L),{pos:Y,q:L,fov:z.fov*(V?Ke(.46/(I/A),1,1.12):Ke(1.5/(I/A),1,1.2)),sx:0,sy:0,near:6,far:4e3,focus:165,lens:1.4,blur:.018,near_:!1,isle:0,deep:1,pano:0,shC:ge(30,30,-60),shR:230,shD:500,exp:V?1:Re(1,.86,ye(86.4,87.6,h))}},P=(h,_,I)=>{let A=_<I,D=ye(94.3,98.7,h),V=D*D,z=A?50:36,U=Math.tan(z*Math.PI/360),Y=_/I,ee=34400/(A?.8:.44),L=ee/Y/U/2;return{ph:A,k:D,fov:z,tn:U,A:Y,top:L,cx:-5e3,cz:-6650}},G=(h,_,I,A,D)=>{s.high(h>97);let V=P(h,I,A),{ph:z,fov:U,tn:Y,A:ee,top:L}=V,W=Ke((h-94.2)/4.6,0,1),re=W*W*W*(W*(W*6-15)+10),q=ye(91,94,h),$=Pe+(z?430:400),ae=$e+(z?500:330),be=Re(1.75,1,q),ne=Re(-22,Fe+(z?105:78),ye(91,93.2,h)),Ee=Math.log(Fe+90+50),Ae=W>0?Math.exp(Re(Ee,Math.log(L+50),re))-50+(ne-Fe-90)*(1-re):ne,pe=ge(Pe+($-Pe)*be,Ae,$e+(ae-$e)*be),Ie=ge(Pe,Fe+(z?60:44),$e),rt=Math.atan2(pe.x-Ie.x,pe.z-Ie.z),ft=Math.atan2(Ie.y-pe.y,Math.hypot(pe.x-Ie.x,pe.z-Ie.z)),Mt=ye(.05,.62,W),It=new gt().setFromEuler(new Xt(Re(ft,-Math.PI/2,ye(.12,.72,W)),rt*(1-Mt),0,"YXZ")),Yt=ye(.1,1,W),Jt=Ie.clone().sub(pe).applyQuaternion(It.clone().invert()),Ht=Re(z?0:.06,(Pe-V.cx)/((L+50)*Y*ee),Yt)+Jt.x/(Jt.z*Y*ee),Rt=Re(z?.1:-.1,z?.3:.26,Yt)+Jt.y/(Jt.z*Y);i.uMood.value.set(0,1,0,0),i.uAmb.value.setScalar(1),i.uSunC.value.set(.04,.064,.115);let tn=.82+.18*Nt(_*5.1,3)+.1*Math.sin(_*11);i.uFire.value.set(Pe,Fe+52,$e,3.1*tn),je.uMinR.value=.03*Y*ye(.3,.9,W)*(z?.9:1.2),je.uCore.value=ye(.45,.85,W),F(_,Cn=>Cn%4===1?"Music":Cn%4===3?"Sleep":"Idle"),r.show(!1);let gn=pe.distanceTo(Ie);return{pos:pe,q:It,fov:U,sx:Ht,sy:Rt,near:W>.3?60:14,far:4e6,focus:W>.1?Math.max(600,Ae):gn,lens:Re(.9,.1,ye(0,.2,W)),soft:.0045,isle:1,near_:!1,pano:0,shC:ge(Pe,Fe+50,$e),shR:420,shD:900,exp:Re(2,3.6,ye(.45,.85,W)),shut:.15}};return{set:{scene:d,casters:f},cv:w,frame:h=>{j.material.uniforms.uIP.value.copy(h.projectionMatrixInverse),j.material.uniforms.uIV.value.setFromMatrix4(h.matrixWorld)},tick:h=>{if(He.i<0)return;He.t+=h,De.uPop.value.w=He.t;let _=He.i,I=we.attributes.iS;I.setY(_,He.t<.12?1+He.t*1.6:He.t<.5?0:Ye((He.t-.5)/.9)),He.t>.3&&I.setX(_,Me[_]),I.needsUpdate=!0,He.t>1.7&&(He.i=-1,I.setY(_,1))},tap:Le,dive:Z,ring:(h,_,I,A)=>{let D=P(h,_,I),V=(D.top+50)*D.tn,z=I/2/V;return{x:_/2,y:I*(.5-(D.ph?.3:.26)/2),w:34400*z,h:16400*z,fx:_/2+(Pe-D.cx)*z,k:ye(98,99.2,h)}},light:h=>{h||s.high(!1),Pt.forEach(_=>{_.visible=h})},shot:(h,_,I,A,D)=>h<Er?Te(h,_,I,A,D):G(h,_,I,A,D)}}var Rr=22,bh=30,qy=ge(0,1,0),Wy=new Ve,Fa=(i,e,t=0)=>{let n=new gt().setFromRotationMatrix(Wy.lookAt(i,e,qy));return t?n.multiply(new gt().setFromAxisAngle(ge(0,0,1),t)):n};function Kp({U:i,near:e,far:t,tale:n,cap:s,mouse:r,film:a,opt:c}){let o={pc:{fov:33,d:[45,39],a:[-.21,.21],h:[5,3.9],look:7.2,sx:.285,sy:-.02,f:[38,33]},ph:{fov:47,d:[45,40],a:[-.13,.13],h:[9.2,7.6],look:7.4,sx:.02,sy:.4,f:[38.5,34]}},l=(p,b,O)=>{let F=b<O,B=F?o.ph:o.pc,H=ye(Rr,bh,p)*.6+(p-Rr)/(bh-Rr)*.4,N=Re(...B.a,H)+r.x*.035,k=Re(...B.d,H),j=Math.max(2.1,Re(...B.h,H)-r.y*.7),J=B.fov*(F?Ke(.46/(b/O),1,1.12):Ke(1.5/(b/O),1,1.18)),Q=ge(Math.sin(N)*k,j,Math.cos(N)*k),se=Math.tan(J*Math.PI/360)*k;return{pos:Q,q:Fa(Q,ge(0,j,0)),fov:J,sx:F?B.sx:B.sx*Ke(2.5-.94*b/O,.86,1.42),sy:(j-B.look)/se+B.sy,near:4,far:600,focus:Re(...B.f,H),lens:1.05,near_:!0,isle:0,pano:1,shC:ge(1.5,3,3.5),shR:21,shD:45}},u=(p,b,O,F)=>{let B=O<F,H=ge(...t.spline(p,1)),N=ge(...t.spline(p,4)),k=p/8,j=t.H(H.x,H.z);return H.y=Math.max(H.y,j+40)+Math.sin(b*1.3)*1.5,{pos:H,q:Fa(H,N,Math.sin(p*.8)*.05*(1-k)),fov:B?68:50,sx:0,sy:0,near:14,far:4e6,focus:Re(3e3,260,ye(6.2,8,p)),lens:.9,soft:.0045,isle:1,pano:0,near_:!1,shC:H.clone().lerp(N,.55).setY(150),shR:Re(2600,700,ye(3.5,7,p)),shD:4e3,shut:.28}},d=[[8,135,-83,105,10,57,-35],[9.4,52,-46,74,-40,40,-40],[11,22,-20,48,-6,9,-4],[13.2,13,-8,42,0,3.2,0],[16,9.5,-5,41.4,0,2.2,0]],f=(p,b,O)=>{let F=0;for(;F<p.length-2&&b>p[F+1][0];)F++;let B=p[F],H=p[F+1],N=H[0]-B[0],k=Ke((b-B[0])/N,0,1),j=(se,K)=>se<=0||se>=p.length-1?0:(p[se+1][K]-p[se-1][K])/(p[se+1][0]-p[se-1][0]),J=k*k,Q=J*k;return[0,1,2].map(se=>{let K=O+se;return(2*Q-3*J+1)*B[K]+(Q-2*J+k)*N*j(F,K)+(3*J-2*Q)*H[K]+(Q-J)*N*j(F+1,K)})},m=(p,b,O=0)=>new gt().setFromEuler(new Xt(b,p,O,"YXZ")),x=ge(0,818,0),M=(p,b,O,F)=>{let B=O<F,H=ye(8,12,p),N=ge().lerpVectors(x,n.nut,H*.8),k=ge(...f(d,p,1)).add(N),j=ge(...f(d,p,4)).add(N),J=l(Rr,O,F);return k.x+=r.x*1.4,k.y-=r.y*1.1,{pos:k,q:Fa(k,j),fov:Re(B?68:50,J.fov,ye(8,12.5,p)),sx:J.sx*.55*ye(9.5,13,p),sy:J.sy*.5*ye(9.5,13,p),near:3,far:4e6,focus:Re(260,k.distanceTo(n.nut)-4,ye(8.6,11.8,p)),lens:Re(.9,1.3,H),blur:.024,isle:1,pano:0,near_:!0,shC:N,shR:Re(700,330,H),shD:1600,shut:.4}},v=(p,b,O,F)=>{let B=l(Rr,O,F),H=ye(16,21.8,p),N=Math.atan2(9.5,41.4),k=42.5,j=Math.atan2(B.pos.x,B.pos.z),J=Re(N,j,H),Q=n.nut,se=Re(k,Math.hypot(B.pos.x,B.pos.z),H),K=B.pos.y-n.stillY,le=ge(Q.x+Math.sin(J)*se,Q.y+Re(-5,K,ye(16,19,p)),Q.z+Math.cos(J)*se),ve=Math.max(0,2.6-le.y);le.y+=ve;let de=ye(20.6,21.9,p),we=n.nut.clone().lerp(B.shC,ye(20.4,21.4,p));return{pos:le,q:m(J,Re(Math.atan2(7.2,42.5),0,ye(16,20.5,p)),-.07*Math.sin(H*Math.PI)),fov:B.fov,sx:Re(B.sx*.55,B.sx,H),sy:Re(B.sy*.5,B.sy,ye(16,21.5,p)),near:4,far:de>=1?600:4e6,focus:Re(se-4,B.focus,H),lens:Re(1.3,1.05,H),blur:Re(.024,.03,H),isle:de<1?1:0,pano:de,near_:!0,shC:we,shR:Re(330,21,ye(19.6,21.2,p)),shD:Re(1600,60,ye(19.6,21.2,p)),shut:.5,keep:[se-11,se+9]}},g=(p,b,O,F)=>{let B=O<F,H=l(bh,O,F),N=n.tau,k=ye(32.1,33.7,p),j=N>0?Math.exp(-N*9):0,J=B?1.05:.92,Q=ye(33.5,38,p);H.pos.add(ge(Math.sin(N*170)*.1,Math.sin(N*210+1)*.16+.5*ye(0,.12,N),.5*ye(0,.2,N)).multiplyScalar(j+.3*(1-k)));let se=Math.atan2(H.pos.x,H.pos.z);H.q=m(Re(se,se+.3,k),J*k+.05*Q+.1*Math.sin(k*Math.PI),.16*Math.sin(k*Math.PI)-.05*Q),H.pos.lerp(ge(Math.sin(se)*33,3.4,Math.cos(se)*33),k),H.fov=Re(H.fov,B?72:60,k),H.sx*=1-k,H.sy*=1-k;let K=ye(32,32.7,p);return{...H,isle:K>0?1:0,pano:1-K,far:K>0?4e6:600,near:K>0?3:4,focus:Re(H.focus,90,ye(.5,1,k)),lens:Re(1.05,.3,k),blur:.024,shR:Re(21,24,k),shut:.5}},y=p=>p?ge(-.6,12.2,5):ge(-1.2,8.9,4.5),S=p=>(p=Ke(p,0,1),1-Math.exp(-5.5*p)*Math.cos(p*6.2)*(1-p)),w=(p,b,O,F)=>{let B=O<F,H=y(B),N=[[46,-.05,0,0],[47.6,-.12,-.6,0],[49.8,-.74,.8,0],[52,.66,2.6,0],[54,.16,.6,0]],[k,j]=f(N,Ke(p,46,54),1),J=B?42:37,Q=ge(H.x+Math.sin(k)*J+r.x*1.6,H.y+j-r.y*1.2,H.z+Math.cos(k)*J),se=ge(H.x*(B?1:.6),H.y-(B?1.5:.6),H.z);return{pos:Q,q:Fa(Q,se),fov:B?47:33,sx:B?0:.2*ye(46,47.8,p),sy:B?.22:-.02,near:4,far:600,focus:J-1,lens:.85,near_:!0,isle:0,pano:1,shC:ge(2,4,5),shR:23,shD:50}},R=(p,b,O,F,B,H)=>{let N=Math.tan(p.fov*Math.PI/360);return ge((B-p.sx)*F*N*b/O,(H-p.sy)*F*N,-F).applyQuaternion(p.q).add(p.pos)},T=(p,b,O,F,B)=>{let H=p>39.15&&p<54.01;if(s.show(H),!H){B.pill=null;return}let N=O<F,k=N?.74:.95,j=ye(46.4,47.9,p),J=R(B,O,F,30,0,N?.2:.06),Q=y(N),se=J.lerp(ge(Q.x,Q.y+.25*Math.sin(b*.9),Q.z),j),K=Fa(B.pos,ge(B.pos.x,B.pos.y,B.pos.z-1)),le=B.q.clone().slerp(new gt().setFromEuler(new Xt(.02*Math.sin(b*.7),.05*Math.sin(b*.5),.012*Math.sin(b*.6))),j),ve=N?"tall":"home",de=S((p-47.7)/1.5),we=Xn.pill,oe=Xn[ve],xe=Math.max(we[0],Re(we[0],oe[0],de)),Me=Re(we[1],oe[1],de),Ce=Re(k,N?.92:1,j);if(s.set({p:se,quat:le,scale:Ce,box:[xe,Me,Math.min(Me/2,Re(we[1]/2,1.75,Ke(de,0,1))),Re(1.15,1,de)],a:"pill",b:ve,k:ye(47.7,48.7,p),t:b}),p<46.8){let Se=Math.tan(B.fov*Math.PI/360)*30,De=F/2/Se*k;B.pill=[O/2,F/2*(1-(N?.2:.06)),we[0]/2*De,we[1]/2*De]}};return n.at(Rr,0),n.stillY=n.nut.y,(p,b,O,F)=>{if(a.free)return a.free(p,b,O,F);if(p<54&&a.acts?.hide(),(p>=8||!n.done)&&n.at(Math.max(8,p),b),n.done=p<8,p<8)return u(p,b,O,F);if(p<16)return M(p,b,O,F);if(p<22)return v(p,b,O,F);if(p<=30)return s.show(!1),l(p,O,F);if(p<39.15)return s.show(!1),g(p,b,O,F);let B=a.acts,H=a.end;if(H&&H.light(p>=Er),p>=Cs&&H)return B.hide(),H.shot(p,b,O,F,r);if(p>=54&&B)return B.shot(p,b,O,F,r);let N=w(Math.min(p,54),b,O,F);return T(Math.min(p,54),b,O,F,N),N}}var yh=[0,825,0],Xy=7.1,jt=160,_h=56,cs=[10.5,-5.5],Cr=30.12;function jp({U:i,L:e,near:t,far:n,mat:s,add:r}){let a=Rn(77),c=()=>Math.sqrt(-2*Math.log(a()+1e-9))*Math.cos(6.283185*a()),{scene:o,casters:l,nut:u,nutM:d,H:f}=t,m=new gt,x=new gt().setFromEuler(new Xt(.16,.5,-.1)),M=new gt,v=ge(0,1,0),g=new Uint16Array(jt*jt),y=new hi(g,jt,jt,gr,un);y.minFilter=y.magFilter=Ft,y.needsUpdate=!0,i.uDig.value=y;let S=0,w=-1,R=(P,G,te=S)=>{if(te<=0)return 0;let ie=Math.hypot(P,G)+1e-4,ue=P/ie,E=G/ie,h=1+.2*(Nt(ue*1.7+5,E*1.7+5)-.5)+.14*(Nt(ue*5+9,E*5+9)-.5),_=8.4*h*(1-Math.exp(-te/.045))+.01,I=3.3*(1-Math.exp(-te/.024))*(1-.3*ye(.1,.55,te)),A=ie/_,D=Nt(P*.8+3,G*.8+9)-.5,V=A<1?-I*(1-A*A)*(1+.1*D):0;V+=1.35*(1-Math.exp(-te/.055))*Math.exp(-(((A-1.1)/(A<1.1?.17:.3))**2))*(.7+1*Nt(ue*6+20,E*6+20)+.5*D),V+=.22*(1-Math.exp(-te/.12))*Math.exp(-Math.max(0,A-1.1)*1.4)*(A>1?1+2*D:0);let z=_+128*(1-Math.exp(-te*1.6)),U=(ie-z)/1.7;V+=Math.exp(-te*5.5)*.75*(Math.exp(-U*U)-.55*Math.exp(-((U+1.7)**2)))*ye(0,.03,te);let Y=Math.hypot(P-cs[0],G-cs[1])/4.4,ee=ye(.28,.75,te);return V+=ee*(-1.15*Math.exp(-(Y**4))+.42*Math.exp(-(((Y-1.22)/.22)**2))*(1+D)),V},T=new Float32Array(jt*jt*5);for(let P=0,G=0;P<jt;P++)for(let te=0;te<jt;te++,G+=5){let ie=((te+.5)/jt-.5)*_h,ue=((P+.5)/jt-.5)*_h,E=Math.hypot(ie,ue)+1e-4,h=ie/E,_=ue/E,I=Nt(ie*.8+3,ue*.8+9)-.5,A=Math.hypot(ie-cs[0],ue-cs[1])/4.4;T.set([E,8.4*(1+.2*(Nt(h*1.7+5,_*1.7+5)-.5)+.14*(Nt(h*5+9,_*5+9)-.5)),I,.7+Nt(h*6+20,_*6+20)+.5*I,-1.15*Math.exp(-(A**4))+.42*Math.exp(-(((A-1.22)/.22)**2))*(1+I)],G)}let p=P=>{if(Math.abs(P-w)<1e-5)return;if(w=S=P,y.needsUpdate=!0,P<=0){g.fill(0);return}let G=1-Math.exp(-P/.045),te=3.3*(1-Math.exp(-P/.024))*(1-.3*ye(.1,.55,P)),ie=1.35*(1-Math.exp(-P/.055)),ue=.22*(1-Math.exp(-P/.12)),E=Math.exp(-P*5.5)*.75*ye(0,.03,P),h=128*(1-Math.exp(-P*1.6)),_=ye(.28,.75,P);for(let I=0,A=0;I<g.length;I++,A+=5){let D=T[A],V=T[A+2],z=T[A+1]*G+.01,U=D/z,Y=(U-1.1)/(U<1.1?.17:.3),ee=(D-z-h)/1.7,L=_*T[A+4];U<1?L-=te*(1-U*U)*(1+.1*V):L+=ue*Math.exp(-Math.max(0,U-1.1)*1.4)*(1+2*V),Y>-4&&Y<4&&(L+=ie*Math.exp(-Y*Y)*T[A+3]),E>5e-4&&ee>-6&&ee<4&&(L+=E*(Math.exp(-ee*ee)-.55*Math.exp(-((ee+1.7)**2)))),g[I]=hr.toHalfFloat(L)}},b=new Float32Array(jt*jt),O=new Float32Array(jt*jt),F=(P,G,te,ie)=>{let ue=jt,E=0;ie&&(b.fill(0),O.fill(0),ue=0,E=jt);let h=jt/_h;if(te((_,I,A,D,V)=>{let z=(_-P)*h+jt/2-.5,U=(I-G)*h+jt/2-.5,Y=A*h*1.9;ue=Math.max(0,Math.min(ue,Math.floor(U-Y))),E=Math.min(jt,Math.max(E,Math.ceil(U+Y)+1));for(let ee=Math.max(1,Math.ceil(U-Y));ee<=Math.min(jt-2,U+Y);ee++)for(let L=Math.max(1,Math.ceil(z-Y));L<=Math.min(jt-2,z+Y);L++){let W=((L-z)**2+(ee-U)**2)/(A*h)**2,re=ee*jt+L,q=D*Math.exp(-W*1.6)-D*.38*Math.exp(-((Math.sqrt(W)-1.25)**2)*9);V?b[re]=Math.min(b[re],q):O[re]+=q}}),!(ue>=E)){for(let _=ue*jt;_<E*jt;_++)g[_]=hr.toHalfFloat(b[_]<0?b[_]+Math.min(0,O[_]):O[_]);i.uDigO.value.set(P,G),y.needsUpdate=!0}},B=()=>{w=-1,i.uDigO.value.set(0,0)},H=34,N=new Float32Array(1152*4),k=new hi(N,1152,1,An,rn),j=Array.from({length:H},(P,G)=>{let te=a()*6.283,ie=Math.sqrt(a()),ue=a()*6.283;return{a:ge(Math.cos(te)*ie*.5,-.1+a()*.5,Math.sin(te)*ie*.5),b:ge(Math.cos(te)*(.3+ie*1.5),6.15-ie*.5,Math.sin(te)*(.3+ie*1.5)),out:.15+a()*.5,cut:G<5?15.2+G*.18:12.5+3*Math.pow(a(),.8),f:.25+a()*.5,ph:a()*9,c:ge(Math.cos(ue),a()-.3,Math.sin(ue))}}),J=new Fn;{let P=[],G=[];for(let ue=0;ue<17;ue++)P.push(-1,ue,0,1,ue,0),ue<16&&G.push(ue*2,ue*2+1,ue*2+2,ue*2+1,ue*2+3,ue*2+2);J.setAttribute("position",new mt(P,3)),J.setIndex(G);let te=[],ie=[];for(let ue=0;ue<H*2;ue++){let E=j[ue>>1];te.push(.018+E.out*.042,0),ie.push(...[[176,132,84],[150,104,62],[198,158,108],[126,86,52]][(ue>>1)%4])}J.setAttribute("iWC",new Kt(new Float32Array(te),2)),J.setAttribute("iC",new Kt(new Uint8Array(ie),3,!0)),J.instanceCount=H*2}let Q=r(J,s(Mr,Gc,{uPts:{value:k},modelMatrix_:{value:new Ve},uLong:{value:1}},{side:vt,transparent:!0}),Mr,!0,o,l);Q.renderOrder=6;let se=ge(),K=ge(),le=ge(),ve=ge(),de=ge(),we=(P,G,te,ie)=>{let ue=u.position,E=m;for(let h=0;h<H;h++){let _=j[h],I=Ke((P-_.cut)*2.2,0,1),A=P<_.cut;se.copy(_.a).add(te),K.copy(_.b).applyQuaternion(E).add(ue),le.addVectors(se,K).multiplyScalar(.5);let D=1-ye(12.2,15.9,P)*.8;le.addScaledVector(_.c,_.out*D);let V=1.4+_.out*2.2;for(let z=0;z<9;z++){let U=z/8,Y=(h*2*9+z)*4,ee=Y+36;if(A){let L=U*_.f;ve.copy(se).multiplyScalar((1-L)**2).addScaledVector(le,2*L*(1-L)).addScaledVector(K,L*L),ve.toArray(N,Y);let W=1-U*(1-_.f);ve.copy(se).multiplyScalar((1-W)**2).addScaledVector(le,2*W*(1-W)).addScaledVector(K,W*W),ve.toArray(N,ee)}else{let L=1-Math.exp(-I*5),W=Math.sin(G*7+_.ph)*.1*Math.exp(-I*2)+Math.sin(G*1.4+_.ph)*.05;ve.copy(se).addScaledVector(_.c,U*U*V*.55*L+W*U).add(de.set(0,-U*V*(.35+.5*_.f)+U*U*L*_.c.y*.7,0)),ve.toArray(N,Y),de.copy(_.b).normalize().applyQuaternion(E);let re=ie;ve.copy(K).addScaledVector(de,U*V*.55*(1-re*.6)).addScaledVector(_.c,U*(.35+.65*U)*V*(.62-.1*re)+(W+re*.2*Math.sin(G*38+_.ph-U*5))*U).add(de.set(0,U*V*re*(.5+_.f*1.6)-U*U*.25*V*(1-re),0)),ve.toArray(N,ee)}}}k.needsUpdate=!0},oe={uTau:{value:0},uAir:{value:ge(26,3,9)},uOff:{value:ge(0,0,0)},uFloor:{value:1}},xe={uTau:{value:0},uAir:{value:ge(16,0,-10)},uOff:{value:ge(0,0,0)},uFloor:{value:0}},Me=(P,G,te,ie,ue)=>{let E=new Float32Array(P*3),h=new Float32Array(P*3),_=new Float32Array(P*4);for(let D=0;D<P;D++){let[V,z,U]=G(D/P);E.set(V,D*3),h.set(z,D*3),_.set(U,D*4)}let I=new bt;I.setAttribute("position",new pt(E,3)),I.setAttribute("aV",new pt(h,3)),I.setAttribute("aS",new pt(_,4)),I.userData.n=P;let A=new zn(I,s(sp,rp,{...te},ue,ie));return A.frustumCulled=!1,o.add(A),A},Ce=(P=.03,G=.42)=>Ke(P*Math.exp(c()*G),.01,.11),Se=P=>.16/(P*20)**1.25,De=()=>{let P=a()*6.283,G=Nt(Math.cos(P)*6+20,Math.sin(P)*6+20)**2*1.6+Nt(Math.cos(P)*17+40,Math.sin(P)*17+40)**3*1.5,te=2.6+5.2*Math.sqrt(a()),ie=330*(te/2.4)**-1.35*(.62+G*.85)*(1+c()*.07),ue=.88+c()*.05+.12*(G-.5),E=te/8;return[[Math.cos(P)*te,-2.2*(1-E*E)+.2,Math.sin(P)*te],[Math.cos(P)*Math.cos(ue)*ie+c()*5,Math.sin(ue)*ie*1.15,Math.sin(P)*Math.cos(ue)*ie+c()*5],[Ce(.034),a(),a()*.01+te*.0012]]},He=()=>{let P=a(),G=a()*6.283,te=Math.sqrt(a())*Re(.75,.28,P),ie=Re(90,330,P**.8)*(.94+a()*.12);return[[Math.cos(G)*te,-2,Math.sin(G)*te],[Math.cos(G)*te*13+6,ie,Math.sin(G)*te*13+c()*3],[Ce(.024,.3),a(),.085+a()*.035]]},Le=()=>{let P=Re(.62,1.46,a()**.7),G=a()*30,te=6.6-.45*G+c()*(7+G*.32),ie=32-.89*G+c()*(7+G*.32),ue=a()<.22;return[[te*.06,-.5,ie*.06],[te/P,490*P+c()*8,ie/P],[ue?.045+a()*a()*.08:Ce(.032,.45),a(),10+a()*.03]]},Pe=8e4,$e=Array.from({length:Pe},(P,G)=>G%20<9?De:G%20<11?He:Le),Fe=P=>{let[G,te,ie]=P,ue=Se(ie[0]);return[G,te,[...ie,ue]]},ot=Me(Pe,P=>Fe($e[Math.min(Pe-1,Math.round(P*Pe))]()),oe,{},{}),je=Me(9e3,()=>{let P=a()*6.283,G=a()<.35,te=G?a():3+a()*5,ie=G?60+a()*260:40+a()*170,ue=G?1.4:.5+a()*.6;return[[Math.cos(P)*te,0,Math.sin(P)*te],[Math.cos(P)*Math.cos(ue)*ie,Math.sin(ue)*ie,Math.sin(P)*Math.cos(ue)*ie],[a()<.05?1.6+a()*3.4:.01+a()*a()*.06,a(),a()*.06,3.4+a()*6]]},oe,{DUST:1},{transparent:!0,depthWrite:!1});je.renderOrder=8;let Pt=Me(420,()=>{let P=j[a()*H|0],G=a()<.4,te=G?.01+a()*.012:Ce(.02,.5);return[[c()*.55,a()*1.4-.6,c()*.55],[c()*9,c()*7,c()*9],[te,a(),P.cut-12+a()*a()*1.2,G?9:Se(te)*3]]},xe,{CRUMB:1},{}),ct=()=>{ot.geometry.setDrawRange(0,Math.min(Pe,e().fly))},it=ge(),Et=ge(),ht=ge(),_t=ge(),Ct=new gt,Z=(P,G)=>{m.copy(G),t.setNut(P,G)},Ye=P=>{let G=n.gustAt(305,-275,P),te=825*825*145e-7,ie=te*(G*2.4+Math.sin(P*.9+3.05)*.6*(.3+G)+Math.sin(P*2.1-5.5)*.15);return[.83*ie,-.55*ie]};return{at:(P,G)=>{let te=n.I.uGust.value,ie=ye(12.2,13.6,P)*(1-ye(16,17.5,P));te.x=.1+1*ie,te.y=.45-.25*ie;let[ue,E]=Ye(G);it.set(yh[0]+ue,yh[1],yh[2]+E);let h=0;if(t.uNutS.w=0,t.look(P),P<=22){t.pose(22,G),_t.copy(u.position),Ct.copy(u.quaternion);let A=Ke((P-16)/6,0,1),D=A<.86?A/.93:1-3.84*(1-A)**2,V=ye(12.3,15.9,P)*2.3*(1-ye(16,17.5,P)),z=P<16?1:1-ye(16,18,P),U=.05*Math.sin(P*4.1)*ie*z+.012*Math.sin(G*1.3)*z;Et.set(it.x+U*30,it.y-Xy-V,it.z),ht.copy(Et).lerp(_t,ye(0,1,D)),ht.y=Et.y+(_t.y-Et.y)*D*D,M.copy(x).multiply(m.setFromAxisAngle(ge(.2,.1,1).normalize(),U*1.5)),m.copy(M).slerp(Ct,ye(0,1,D*.82+A*.18)),Z(ht,m.clone()),h=Ke(D*1.6,0,1)*(1-ye(.84,1,A)),we(P,G,it,h),p(0),t.uNutS.w=P>16?1-ye(21.2,21.8,P):0}else if(P<=30)t.pose(P,G),m.copy(u.quaternion),we(P,G,it.set(0,900,0),0),p(0);else{t.pose(30,G),_t.copy(u.position),Ct.copy(u.quaternion);let A=Ke((P-30)/(Cr-30),0,1),D=P<Cr?0:P<33?(P-Cr)*.15:P<37?.432+(P-33)*.24:1.392+(P-37)*.3;p(Math.min(D,1.4));let V=i.uGap.value;if(D<=0)ht.copy(_t).setY(_t.y-V*A*A);else{let z=Math.max(0,D-.05),U=1-Math.exp(-z/.2),Y=(W,re)=>Math.max(0,re*(D-W)-490*(D-W)**2)*(D>W?1:0),ee=cs[0]*U,L=cs[1]*U;ht.set(ee,f(ee,L)+R(ee,L)+6.25-1.5*(1-Math.exp(-D/.012))*Math.exp(-z/.04)-.55*ye(.25,.7,D)+Y(.045,66)+Y(.19,27)+Y(.252,11),L)}M.setFromAxisAngle(ge(cs[1],0,-cs[0]).normalize(),Math.hypot(ht.x,ht.z)/6.4),Z(ht,M.multiply(Ct)),we(P,G,it.set(0,900,0),0),t.jump(D,R),oe.uTau.value=D}let _=P>8&&P<22,I=P>Cr&&P<40;Q.visible=P>8&&P<55.7,J.instanceCount=H*2,Pt.visible=_,xe.uTau.value=Math.max(0,P-12),xe.uOff.value.copy(it),ot.visible=je.visible=I,i.uBang.value=P>Cr?ye(0,.05,S):0},amount:ct,dig:R,stamp:F,unstamp:B,hang:it,strands:Q,grains:ot,dust:je,HIT:Cr,get tau(){return S},get nut(){return u.position}}}var Mh=`uniform vec4 uBox; uniform mat4 uCap; uniform vec3 uPull, uLag; uniform vec2 uGrab; uniform float uSig, uBurst, uScale;
float near_(vec2 l) { vec2 d = l - uGrab; return exp(-dot(d, d) / (uSig * uSig)); }
float sdB(vec2 c) { vec2 d = abs(c) - uBox.xy * .5 + uBox.z; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uBox.z; }
float grainy(vec2 l) { return clamp(near_(l) * length(uPull) * .20 - .05, 0., 1.); }`,Yp=`uniform mat4 uVP; varying vec3 vP, vN, vL; varying float vE; attribute vec2 aC, aD; attribute vec4 aQ; ${Mh}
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
#endif`,Ky=`varying vec3 vP, vN, vL; varying float vE; uniform sampler2D uFace; uniform vec2 uFs; uniform float uShow, uDrip; ${Mh}
vec3 sharp(vec3 d) { return mood(dec(textureLod(uSharp, dir2uv(d), 0.).rgb), d); }
void main() { vec2 cell = floor(vL.xy * 13.); float gone = max(grainy(vL.xy), uBurst); if (hash(cell + floor(vL.z * 9.)) < gone * 1.25) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = .045 + .955 * pow(1. - nv, 5.); vec3 r = reflect(-v, n), R = sharp(r); float sh = shadow(vP, n, SHR); float ed = -sdB(vL.xy), front = step(.0, vL.z), g = 1. - smoothstep(.20, .235, ed); float side = 1. - smoothstep(uBox.w * .5 - .30, uBox.w * .5 - .24, abs(vL.z)); 
  vec3 sp = uSunC * (ggx(n, v, uSun, .09) * 1.2 + ggx(n, v, uSun, .30) * .25) * sh; vec3 col;
  vec3 t = refract(-v, n, .67); vec3 body = vec3(.0035) + R * F * .62; if (front > .5 && g < 1.) { vec2 u = vL.xy / uFs + .5; vec3 f = texture2D(uFace, u, FACE).rgb; f *= f; body += f * .62 * uShow; }
  vec3 rim = sharp(t) * vec3(.80, .90, .93) * .80 + R * (F * 1.1 + .05) + vec3(.02, .03, .032); float core = side * smoothstep(.55, .95, nv) ; rim = mix(rim, vec3(.006) + R * F * 1.1, core * .92); rim *= mix(1., .35, smoothstep(.10, .215, ed) * front);
  col = mix(body, rim, max(g, 1. - front)) + sp; if (uDrip > 0.) for (int k = 0; k < 3; k++) { float cs = k == 0 ? 1.35 : k == 1 ? .62 : .26; vec2 c = vL.xy / cs + float(k) * 3.7; if (k == 0) c.y += uTime * .05 * hash(vec2(floor(c.x), 4.)) * 6.; vec2 i = floor(c), q = fract(c) - .5 - (vec2(hash(i), hash(i + 5.)) - .5) * .5; q.y *= k == 0 ? (q.y > 0. ? .62 : 1.) : .88; float R = (.12 + .20 * hash(i + 9.)), an = atan(q.y, q.x), d = length(q) / (R * (1. + .10 * sin(an * 2. + hash(i) * 6.) + .06 * sin(an * 3. + 2.))); if (d > 1. || hash(i + 3.) > uDrip * (k == 0 ? .20 : k == 1 ? .46 : .55)) continue; vec3 m = normalize(n * sqrt(1.02 - d * d) + mat3(uCap) * vec3(q / R, 0.) * .85); vec2 u = (vL.xy - q * cs * 1.7) / uFs + .5; vec3 f = texture2D(uFace, u).rgb; f *= f; vec3 rf = sharp(refract(-v, m, .8) * vec3(1., -1., 1.)); col = (g < .5 ? f * .6 * uShow : col * .6) + rf * .16 * smoothstep(.2, 1., d) * smoothstep(1., .82, d) + sharp(reflect(-v, m)) * (.04 + .5 * pow(d, 6.)) * .9 + uSunC * ggx(m, v, uSun, .12) * .8; col *= mix(.45, 1., smoothstep(1., .86, d)); col += vec3(.55) * smoothstep(.30, .12, length(q / R - vec2(-.32, .38))) * uAmb; break; }
  gl_FragColor = vec4(col, 1); }`,jy=`uniform float uPx; attribute vec4 aS; varying vec4 vI; varying vec3 vP; varying vec2 vF; ${Mh}
void main() { vec2 l = position.xy * uBox.xy * .5; float d = sdB(l); if (d > -.05) { vec2 q = l; l *= .5; for (int i = 0; i < 6; i++) { vec2 m = (l + q) * .5; if (sdB(m) < -.05) l = m; else q = m; } } float w = near_(l), s = grainy(l), b = uBurst; float on = max(smoothstep(aS.y * .8, aS.y * .8 + .12, s), smoothstep(aS.y * .35, aS.y * .35 + .25, b)); vF = l; vI = vec4(aS.y, on, 0, 0); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (on <= 0.) return;
  vec3 pull = mix(uPull, uLag, aS.z); vec3 p = vec3(l, position.z * uBox.w * .5) + pull * w * (1. + .12 * (aS.w - .5)); vec3 j = vec3(sin(aS.y * 91.), sin(aS.z * 77. + 1.), sin(aS.w * 83. + 2.)); float sp = length(pull) * w; p += j * (sp * .085 + .02) * (1. - .5 * w); p.y -= sp * .10 * aS.w * aS.w; vec3 dir = normalize(vec3(l * .5, position.z * .8) + j * 1.6); p += dir * b * (1.2 + 5.5 * aS.z * aS.z) + vec3(0, -3.2 * b * b * aS.w, 0); p = (uCap * vec4(p, 1)).xyz; vP = p; vec4 e = viewMatrix * vec4(p, 1); float r = aS.x * uScale * mix(.6, 1.1, on); gl_Position = projectionMatrix * e; gl_PointSize = clamp(2.5 * r / (uPx * -e.z), 1., 60.); }`,Yy=`varying vec4 vI; varying vec3 vP; varying vec2 vF; uniform sampler2D uFace; uniform vec2 uFs;
void main() { vec2 c = (gl_PointCoord * 2. - 1.) * 1.2; float s = vI.x, r = length(c), an = atan(c.y, c.x), rad = .95 + .11 * sin(an * 3. + s * 40.) + .07 * sin(an * 5. + s * 91.); if (r > rad) discard; vec3 v = normalize(cameraPosition - vP), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad; vec3 q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.3); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v);
  vec3 f = texture2D(uFace, vF / uFs + .5).rgb; f *= f; float k = fract(s * 57.3); vec3 col = k < .55 ? vec3(.016, .015, .016) : k < .8 ? vec3(.62, .48, .32) : vec3(.30, .24, .18); col = mix(col, f, step(.03, max(f.r, max(f.g, f.b))) * .85); vec3 l = col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) + sky(n)) + f * .25 + uSunC * ggx(n, v, uSun, .2) + env(reflect(-v, n)) * fres(dot(n, v)) * .6; gl_FragColor = vec4(l, 1); }`;function Jp({U:i,mat:e,add:t,scene:n,casters:s,opt:r}){let a=matchMedia("(pointer: coarse)").matches,c=Tp({touch:a,base:r.base||""}),o=new fi(c.cv);o.colorSpace=hn,o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=mn;let l={uBox:{value:new Be(13.2,2.9,1.45,1.2)},uCap:{value:new Ve},uPull:{value:ge(0,0,0)},uLag:{value:ge(0,0,0)},uGrab:{value:new nt},uSig:{value:3},uBurst:{value:0},uScale:{value:1},uFace:{value:o},uFs:{value:new nt(c.CW,c.CH)},uShow:{value:1},uDrip:{value:0}},u=[];for(let de=0;de<4;de++){let we=[[1,1],[-1,1],[-1,-1],[1,-1]],[oe,xe]=[we[de],we[(de+1)%4]];for(let Se=0;Se<=16;Se++){let De=(de+Se/16)*Math.PI/2;u.push([oe[0],oe[1],Math.cos(De),Math.sin(De)])}let Me=(de+1)*Math.PI/2,Ce=de%2?8:16;for(let Se=1;Se<Ce;Se++)u.push([Re(oe[0],xe[0],Se/Ce),Re(oe[1],xe[1],Se/Ce),Math.cos(Me),Math.sin(Me)])}u.push(u[0]);let d=[];for(let de=0;de<12;de++)d.push([0,1,1,de/12]);for(let de=0;de<=8;de++){let we=(1-de/8)*Math.PI/2;d.push([Math.cos(we),Math.sin(we),1,1])}for(let de=0;de<=8;de++){let we=de/8*Math.PI/2;d.push([Math.cos(we),Math.sin(we),-1,1])}for(let de=11;de>=0;de--)d.push([0,1,-1,de/12]);let f=u.length,m=[],x=[],M=[],v=[];d.forEach((de,we)=>u.forEach((oe,xe)=>{if(m.push(oe[0],oe[1]),x.push(oe[2],oe[3]),M.push(...de),we<d.length-1&&xe<f-1){let Me=we*f+xe,Ce=Me+f;v.push(Me,Ce,Me+1,Me+1,Ce,Ce+1)}}));let g=new bt;g.setAttribute("position",new pt(new Float32Array(m.length/2*3),3)),g.setAttribute("aC",new mt(m,2)),g.setAttribute("aD",new mt(x,2)),g.setAttribute("aQ",new mt(M,4)),g.setIndex(v);let y=t(g,e(Yp,Ky,l,{side:vt},{FACE:a?"0.":"-.4"}),Yp,!0,n,s),S=Rn(31),w=a?9e3:22e3,R=new Float32Array(w*3),T=new Float32Array(w*4);for(let de=0;de<w;de++)R.set([S()*2-1,S()*2-1,S()<.5?S()*2-1:1],de*3),T.set([.03+.045*S()**2,S(),S(),S()],de*4);let p=new bt;p.setAttribute("position",new pt(R,3)),p.setAttribute("aS",new pt(T,4));let b=new zn(p,e(jy,Yy,l));b.frustumCulled=!1,n.add(b);let O={x:ge(0,0,0),v:ge(0,0,0),l:ge(0,0,0),off:ge(0,0,0),ov:ge(0,0,0),to:ge(0,0,0),hold:!1,burst:0,bt:-9},F=ge(0,0,0),B=new gt,H=new Ve,N=-9,k="";return{body:y,dust:b,set:({p:de,quat:we,scale:oe=1,box:xe,a:Me,b:Ce,k:Se=1,t:De,show:He=1,wet:Le=0})=>{F.copy(de),B.copy(we),l.uCap.value.compose(ge().copy(de).add(ge().copy(O.off).applyQuaternion(we)),we,ge(oe,oe,oe)),H.copy(l.uCap.value).invert(),l.uScale.value=oe,l.uBox.value.set(...xe),l.uShow.value=He,l.uDrip.value=Le;let Pe=De-O.bt;l.uBurst.value=Pe>=0&&Pe<1.6?ye(0,.28,Pe)*(1-ye(.45,1.5,Pe)):0,b.visible=l.uBurst.value>0||O.x.lengthSq()+O.l.lengthSq()>.002;let $e=Me+Ce+Se.toFixed(2),Fe=Math.abs(De-N);(Fe>(a?.06:.041)||$e!==k&&(a||!Fe||Fe>.03))&&(c.draw(xe[0],xe[1],Me,Ce,Se,De,Ke(Math.abs(De-N),0,.05)),o.needsUpdate=!0,N=De,k=$e)},step:de=>{for(let oe=0;oe<2;oe++){let xe=de/2;O.v.addScaledVector(ge().subVectors(O.to,O.x),(O.hold?420:190)*xe).multiplyScalar(Math.exp(-(O.hold?30:9)*xe)),O.x.addScaledVector(O.v,xe)}O.l.lerp(O.x,1-Math.exp(-de*7));let we=O.hold?ge().copy(O.to).multiplyScalar(.1):ge(0,0,0);O.off.lerp(we,1-Math.exp(-de*4)),l.uPull.value.copy(O.x),l.uLag.value.copy(O.l)},fit:(de,we)=>{a||!c.fit(Ke(Math.round(de*.064),56,96),we?8.8:15)||(o.dispose(),o.needsUpdate=!0,l.uFs.value.set(c.CW,c.CH),k="")},hit:(de,we)=>{let oe=de.origin.clone().applyMatrix4(H),xe=de.direction.clone().transformDirection(H),Me=-oe.z/xe.z;if(!(Me>0))return null;let Ce=oe.addScaledVector(xe,Me),Se=l.uBox.value;return we||Math.abs(Ce.x)<Se.x/2+.3&&Math.abs(Ce.y)<Se.y/2+.3?Ce:null},grab:de=>{l.uGrab.value.set(de.x,de.y),l.uSig.value=Math.max(1.5,l.uBox.value.y*.42),O.from=de.clone(),O.hold=!0,O.to.set(0,0,0)},move:de=>{O.to.set(de.x-O.from.x,de.y-O.from.y,0);let we=O.to.length();we>9&&O.to.multiplyScalar(9/we)},drop:de=>{O.hold&&O.to.length()<.25&&(O.bt=de),O.hold=!1,O.to.set(0,0,0)},J:O,C:l,F:c,DIM:Xn,pos:F,quat:B,show:de=>{y.visible=de,de||(b.visible=!1)},touch:a}}var Zp=`precision highp float; varying vec2 vU; uniform sampler2D uS, uF; uniform vec2 uN; uniform vec4 uPill, uDig2; uniform vec4 uGo; uniform vec4 uBr; uniform float uBrR, uWash;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float pill(vec2 c) { vec2 d = abs(c - uPill.xy) - uPill.zw + uPill.w; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uPill.w; }
/* \u0433\u043E\u0440\u043A\u0430 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0435\u043C \u043A\u0440\u0430\u0435 \u043A\u0430\u043F\u0441\u0443\u043B\u044B */
float heap(vec2 c) { vec2 d = c - uPill.xy; float x = d.x / (uPill.z * .93), k = max(0., 1. - x * x); float top = uPill.w * sqrt(max(0., 1. - pow(max(0., abs(d.x) - uPill.z + uPill.w) / uPill.w, 2.))); float t = pow(k, .8) * uPill.w * (.34 + .30 * vn(vec2(d.x * 1.1 / uPill.w, 3.)) + .07 * vn(vec2(d.x * 9. / uPill.w, 9.))) * (.8 + .2 * sin(x * 2.2 + .8)); return top + t - d.y; }
bool wall(vec2 c) { return uGo.z > .5 && pill(c) < 0.; }
float hold(vec2 c, vec4 s) { vec2 q = c / uN.y; if (uGo.z > .5 && uGo.x < 1.24) { vec2 d = c - uPill.xy; if (d.y > 0. && heap(c) > 0. && pill(c) > -1.) return 9.; }
  float a = vn(vec2(q.x * 9., q.y * 2.2 + 4.)), b = vn(vec2(q.x * 31., q.y * 3. + 9.)), st = uGo.x * 1.55 - a * .75 - (1. - q.y) * .10 - b * .22; float hd = mix(1.5, .07 * b * b, smoothstep(0., .26, st)); if (pill(c) < 1.) hd *= mix(1., .22, smoothstep(.0, .06, uGo.x)); return hd * exp(-s.y * 2.4) * (1. - smoothstep(.92, 1.25, uGo.x)); }
`,Jy=`${Zp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN; vec4 s = texture2D(uS, (c + .5) * e); float ex = max(0., s.x - hold(c, s)); if (ex <= 0.) { gl_FragColor = vec4(0); return; } vec2 k_ = c / uN.y; float r = .34 + .46 * vn(vec2(k_.x * 13., k_.y * 1.5 - uGo.w * .25)) + .14 * vn(vec2(k_.x * 47., k_.y * 6.)); float q = ex * r; bool w = wall(c);
  vec2 b = c - vec2(0, 1); float cap = 1.7; bool in_ = !w && (wall(b) || heap(b) > 0. && b.y > uPill.y && uGo.z > .5); float dn = in_ ? 0. : min(q, max(0., cap - (c.y < 1. ? 0. : texture2D(uS, (b + .5) * e).x))); float re = q - dn, sd = c.x < uPill.x ? -1. : 1.; if (!in_) sd = h1(c + floor(uGo.w * 60.)) < .5 ? -1. : 1.; float a = min(re, max(0., cap - texture2D(uS, (b + vec2(sd, 0) + .5) * e).x)) * (in_ ? .95 : .5); if (in_ && wall(b + vec2(sd, 0))) a = 0.; float side = in_ ? re * .8 - a : 0.; side = max(0., side); gl_FragColor = vec4(dn, sd < 0. ? a : 0., sd > 0. ? a : 0., side * sd); }`,Zy=`${Zp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN, u = (c + .5) * e; vec4 s = texture2D(uS, u), f = texture2D(uF, u); float out_ = f.x + f.y + f.z + abs(f.w);
  float iD = c.y < uN.y - 1. ? texture2D(uF, u + vec2(0, e.y)).x : 0., iR = texture2D(uF, u + vec2(e.x, e.y)).y, iL = texture2D(uF, u + vec2(-e.x, e.y)).z, sl = max(0., texture2D(uF, u - vec2(e.x, 0)).w), sr = max(0., -texture2D(uF, u + vec2(e.x, 0)).w); if (c.x < 1.) iL = sl = 0.; if (c.x > uN.x - 2.) iR = sr = 0.; if (c.y > uN.y - 2.) iD = iR = iL = 0.;
  float left = max(0., s.x - out_), add = iD + iR + iL + sl + sr, h = left + add; float v = mix(s.y, min(1.5, add * 1.6), .22); if (uGo.z > .5 && v > .02) { float av = (texture2D(uS, u + vec2(e.x, 0)).x + texture2D(uS, u - vec2(e.x, 0)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .25; h = mix(h, av, .16 * min(1., v * 3.)); } float mv = max(s.w, step(.03, add)); if (mv > 0. && uGo.z > .5) h = mix(h, (texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .5, .30 * step(1., c.y) * smoothstep(.15, .6, h));
  if (uGo.z > .5) v = mix(v, (texture2D(uS, u + vec2(0, e.y)).y + texture2D(uS, u - vec2(0, e.y)).y) * .5, .6);
  if (uGo.y > 0.) { vec2 q = c / uN.y; float n = vn(q * 5.) * .45 + vn(q * 17. + 3.) * .33 + vn(q * 63. + 9.) * .22, k = smoothstep(0., .32, uGo.y * 1.32 - n); h = max(h, k * (1.02 + .55 * (vn(q * 8. + 20.) - .5) + .30 * (vn(q * 27.) - .5))); }
  if (uBrR > 0.) { vec2 a = uBr.xy, b = uBr.zw - a; float d = length(c - a - b * clamp(dot(c - a, b) / max(dot(b, b), 1e-3), 0., 1.)) + (vn(c * .35) - .5) * uBrR * .22, r = d / uBrR; float w = smoothstep(.86, 1.02, r), rg = exp(-pow((r - 1.22) / .17, 2.)) * min(h, 1.) * .22; h = h * w + rg; v = max(v, (1. - w) * .6); }
  if (uWash != 0.) { vec2 q = c + vec2(-uWash * 5., uWash * 1.2); vec4 a = texture2D(uS, (q + .5) * e); h = mix(h, a.x, .85); h = max(0., h * .955 - .012 * vn(c * .06 + uGo.w * 3.)); }
  if (uGo.x >= 1.24) h *= .965; h = max(0., h); float sm = (texture2D(uS, u + vec2(0, 2. * e.y)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x + texture2D(uS, u - vec2(0, 2. * e.y)).x + h) * .2; if (abs(sm - h) > .55) sm = h; gl_FragColor = vec4(h, v, mix(s.z, sm, .5), uGo.y > 0. ? 0. : mv); }`;function $p({gl:i,blitTo:e}){let t={type:un,depthBuffer:!1,minFilter:Ft,magFilter:Ft},n=null,s=null,r=null,a=0,c=0,o=1,l=1,u=36.9,d=0,f=!0,m=document.createElement("canvas"),x=new fi(m);x.colorSpace=hn,x.minFilter=Ft,x.generateMipmaps=!1;let M=m.getContext("2d",{willReadFrequently:!0}),v={uS:{value:null},uF:{value:null},uN:{value:new nt},uPill:{value:new Be(0,0,1,1)},uDig2:{value:new Be},uGo:{value:new Be},uBr:{value:new Be},uBrR:{value:0},uWash:{value:0}},g=[],y=()=>{for(let T of[n,s])i.setRenderTarget(T),i.setClearColor(0,0),i.clear();f=!0,u=36.9},S=(T,p)=>{[n,s,r].forEach(F=>F?.dispose()),o=T,l=p;let b=Math.min(.5,420/p);a=Math.round(T*b),c=Math.round(p*b),[n,s,r]=[0,1,2].map(()=>new sn(a,c,t)),v.uN.value.set(a,c);let O=T>900?.5:1;m.width=T*O,m.height=p*O,M.setTransform(O,0,0,O,0,0),x.dispose(),x.needsUpdate=!0,y()},w=T=>{if(d+=1/60,v.uGo.value.set(Ke((T-40.3)/4.3,0,1.3),T<39.6?Ke((T-37.15)/1.55,0,1):0,T>38?1:0,d),g.length){let p=g.shift(),b=a/o;v.uBr.value.set(p[0]*b,(l-p[1])*b,p[2]*b,(l-p[3])*b),v.uBrR.value=p[4]*b}else v.uBrR.value=0;v.uS.value=n.texture,e(Jy,v,r),v.uF.value=r.texture,e(Zy,v,s),[n,s]=[s,n],f=!1};return{size:S,run:(T,p,b=2)=>{let O=a/o;if(p&&v.uPill.value.set(p[0]*O,(l-p[1])*O,p[2]*O,p[3]*O),T<37&&f)return!1;if(T>46.7)return f||y(),u=T,!1;if(T<u-.02){v.uWash.value=T<37?1.6:1;for(let N=0;N<b;N++)w(T);return u=Math.max(T,u-.22),T<36.95&&u<=37&&y(),v.uWash.value=0,!f}if(v.uWash.value=0,f&&T>46.2)return u=T,!1;f&&(u=36.9);let F=0,B=T-u>1.2?900:Math.max(b,Math.min(20,Math.ceil((T-u)/.006))),H=Math.max(.006,(T-u)/B);for(;u<T&&F<B;)u=Math.min(T,u+H),w(u),F++;if(!F&&T>=37)for(;F<b;F++)w(T);return!0},brush:g,heapX:M,heapT:x,heapC:m,get tex(){return n.texture},get on(){return!f},wipe:y,U:v}}var Qp=`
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
`;var $y=`
vec3 ball(vec2 c, float s, vec3 col, vec3 p, float sh, out float a) { float r = length(c), an = atan(c.y, c.x), rad = .93 + .12 * sin(an * 3. + s * 40.) + .08 * sin(an * 5. + s * 91.); a = step(r, rad); vec3 v = normalize(cameraPosition - p), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad, q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.2); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v); return col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) * sh + sky(n)) + uSunC * ggx(n, v, uSun, .24) * sh * .8; }
vec3 tone(float s) { float k = fract(s * 57.31), g = fract(s * 913.7); vec3 c = k < .5 ? vec3(.66, .54, .37) : k < .72 ? vec3(.54, .36, .18) : k < .9 ? vec3(.78, .73, .62) : k < .95 ? vec3(.06, .05, .045) : vec3(.60, .30, .20); return c * (.75 + .5 * g); }`,Sh=`uniform float uPx; attribute vec4 aS; varying float vI; varying vec3 vP;
void put(vec3 p, float r) { vP = p; vI = aS.x; vec4 e = viewMatrix * vec4(p, 1); gl_Position = projectionMatrix * e; gl_PointSize = r <= 0. ? 0. : clamp(2.5 * r / (uPx * -e.z), 1.2, 40.); if (r <= 0.) gl_Position = vec4(2, 2, 2, 1); }`,em=`${Sh} uniform vec4 uAt, uFig; uniform vec3 uRad; uniform float uGo;
vec3 psi(vec2 p, vec2 m) { p *= 1.5708; vec2 a = cos(p * m.x), b = cos(p * m.y), c = -m.x * 1.5708 * sin(p * m.x), d = -m.y * 1.5708 * sin(p * m.y); return vec3(a.x * b.y - b.x * a.y, c.x * b.y - d.x * a.y, a.x * d.y - b.x * c.y); }
vec2 settle(vec2 p, vec2 m) { for (int i = 0; i < 7; i++) { vec3 f = psi(p, m); vec2 s = f.x * f.yz / (dot(f.yz, f.yz) + .35); float l = length(s); p -= s * min(1., .11 / max(l, 1e-4)); } return p; }
void main() { vec2 q = aS.yz * 2. - 1.; vec2 a = settle(q, uFig.xy), b = settle(q, uFig.zw); float g = clamp(uGo * 1.7 - aS.w * .7, 0., 1.); g = g * g * (3. - 2. * g); vec2 p = mix(a, b, g); float hop = sin(g * 3.1416) * (.12 + .9 * fract(aS.x * 71.) * fract(aS.x * 71.)); p += (vec2(fract(aS.x * 331.), fract(aS.x * 733.)) - .5) * (.030 + .10 * sin(g * 3.1416)); float beat = pow(.5 + .5 * sin(uTime * 7.2), 6.) * step(.72, fract(aS.x * 17.)) * .16; float l = length(p); float r = .040 + .034 * fract(aS.x * 97.) * fract(aS.x * 97.); if (l > .93) r = 0.; float c = cos(uAt.w), s = sin(uAt.w); p *= uRad.xz; put(uAt.xyz + vec3(p.x * c + p.y * s, r * .6 + hop + beat, p.y * c - p.x * s), r); }`,wh=`varying float vI; varying vec3 vP; ${$y} void main() { float a; vec3 c = ball((gl_PointCoord * 2. - 1.) * 1.25, vI, tone(vI), vP, shadow(vP + vec3(0, .1, 0), vec3(0, 1, 0), 1.), a); if (a < .5) discard; gl_FragColor = vec4(c, 1); }`,tm=`${Sh} uniform vec4 uTop; uniform float uFall, uOpen;
void main() { float u = aS.y; bool b = u > .62; float t, r = .026 + .030 * aS.w * aS.w; vec3 p = uTop.xyz; float a = aS.z * 6.283; if (fract(aS.x * 41.) > uOpen) { put(p, 0.); return; } if (!b) { t = fract(u * 9.7 + uTime * 2.1); float y = uFall * t * (.35 + .65 * t); float w = .16 + .10 * y / uFall + .10 * aS.w * aS.w; p += vec3(cos(a) * w * aS.w, -y, sin(a) * w * aS.w); } else { t = fract(u * 13.7 + uTime * 1.5); float R = .4 + 2.6 * aS.w; p.y -= uFall; p += vec3(cos(a) * R * t, 1.1 * t * (1. - t) * (1. - aS.w * .5) * 2. - R * t * .52, sin(a) * R * t); r *= 1. - .3 * t; } put(p, r); }`,nm=`uniform mat4 uVP; varying vec3 vP, vN; uniform vec4 uPile; uniform vec2 uCone;
void main() { vec3 q = position; float r = q.x * uPile.w, a = q.y; vec2 d = vec2(cos(a), sin(a)); float w = (vn(d * 2.3 + 4.) - .5) * .5 + (vn(d * r * 1.4 + 9.) - .5) * .35; vP = uPile.xyz + vec3(d.x * r, uCone.x - uCone.y * (r + w * smoothstep(0., .8, q.x)) - .14 * exp(-r * r * 1.6) * min(1., abs(uCone.y) * 4.) - q.z, d.y * r); vN = normalize(vec3(d.x * uCone.y, 1., d.y * uCone.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1); }`,im="varying vec3 vP, vN; uniform sampler2D uCol, uNrm, uLit; uniform float uDeep; void main() { vec2 a = vec2(vP.x, -vP.z) / 13.; vec3 c = texture2D(uCol, a).rgb, g = texture2D(uNrm, a).xyz * 2. - 1.; c *= c; vec4 l = texture2D(uLit, a); vec3 n = normalize(vN + vec3(g.x, 0, -g.y) * .9), v = normalize(cameraPosition - vP); float sh = shadow(vP, vN, SHR); c *= vec3(1.1, 1.03, .95) * (uSunC / PI * l.r * max(0., dot(vN, uSun)) / uSun.y * sh + sky(vN) * l.g * mix(1., .55, uDeep)); gl_FragColor = vec4(c + uSunC * ggx(n, v, uSun, .32) * sh * .4, 1); }",sm=`uniform vec4 uWave; uniform vec3 uDir; uniform float uBig; attribute float aG; varying vec3 vP; varying vec3 vW;
void main() { vec2 q = position.xz, d = uDir.xy, s = vec2(-d.y, d.x), w = uWave.xy + s * q.x + d * q.y; float f = uWave.z + (vn(w * .045 + 3.) - .5) * 15. + (vn(w * .13 + 8.) - .5) * 5., b = f - q.y, g = uDir.z > .5 ? aG : position.y, h = b > 0. ? 2.9 * (1. - exp(-b * .075)) + .75 * exp(-pow((b - 2.2) / 2.0, 2.)) * uWave.w : b * .2; h += uBig * exp(-pow((b - 17.) / 12., 2.)) * smoothstep(-1., 7., b) * (.85 + .3 * vn(w * .03)); h += b > 0. ? (sin(q.y * .32 + uTime * 2.6 + vn(w * .1) * 5.) * .10 + sin(q.x * .21 - uTime * 1.9) * .07) * min(1., b * .08) : 0.; vP = vec3(w.x, g + h, w.y); vW = vec3(b, h, q.x); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1); }`,rm=`varying vec3 vP, vW; uniform sampler2D uFoam; uniform vec4 uWave; uniform float uBig;
void main() { if (vW.x < 0.) discard; vec3 dx = dFdx(vP), dz = dFdy(vP), n = normalize(cross(dx, dz)); if (n.y < 0.) n = -n; vec2 q = vP.xz; float e = .35, t = uTime; vec2 fl = q + uWave.z * .55 * vec2(.55, .83) * -1.; if (uBig > 0.) fl = fl * 1.8 - vP.y * vec2(.7, .5); float a = vn(fl * .55 + vec2(t * .5, 0)) + .5 * vn(fl * 1.4 - t * .7), ax = vn((fl + vec2(e, 0)) * .55 + vec2(t * .5, 0)) + .5 * vn((fl + vec2(e, 0)) * 1.4 - t * .7), az = vn((fl + vec2(0, e)) * .55 + vec2(t * .5, 0)) + .5 * vn((fl + vec2(0, e)) * 1.4 - t * .7); n = normalize(n + vec3(a - ax, 0, a - az) * .55); vec3 v = normalize(cameraPosition - vP); float d = max(0., vW.y), F = fres(dot(n, v)), sh = shadow(vP, vec3(0, 1, 0), 2.);
  vec3 abs_ = exp(-d / max(.25, v.y) * vec3(.34, .085, .062)), deep = vec3(.10, .34, .36) * (uSunC / PI * .55 * sh + sky(vec3(0, 1, 0))) * .8; float ca = pow(1. - abs(vn(fl * .42 + t * .35) * 2. - 1.), 5.) * .8; vec3 c = deep * (1. - abs_.g) + env(reflect(-v, n)) * F + uSunC * ggx(n, v, uSun, .10) * sh + uSunC * .018 * ca * sh * exp(-d * .4); float al = max(1. - (abs_.r + abs_.g + abs_.b) / 3., F);
  vec2 u = fl / 26.; float l1 = vn(fl * .9) * .5 + vn(fl * 2.1 + 5.) * .3 + vn(fl * 5.2 + 9.) * .2, ce = 1. - abs(vn(fl * .62 + 3.) * 2. - 1.), web = smoothstep(.62, .97, ce + (l1 - .5) * .55); float edge = exp(-vW.x * .55), lace = web * exp(-max(0., vW.x - 1.) * .040) * smoothstep(.0, .3, l1); float fo = clamp(edge * (1.2 * l1 + .35) * 1.5 + lace * .85, 0., 1.); fo = smoothstep(.22, .72, fo); vec3 bub = vec3(.90, .93, .92) * (uSunC / PI * (.30 + .75 * sat(dot(n, uSun))) * sh + sky(vec3(0, 1, 0))) * (.72 + .5 * vn(fl * 7.)); c = mix(c, bub, fo); al = mix(al, .96, fo) * smoothstep(0., .35, vW.x); gl_FragColor = vec4(c, al); }`,am="varying vec3 vP, vN; varying vec4 vC; attribute vec4 color; void main() { vec4 p = modelMatrix * vec4(position, 1); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = color; gl_Position = projectionMatrix * viewMatrix * p; }",om=`varying vec3 vP, vN; varying vec4 vC; uniform float uBack; vec3 shp(vec3 d) { return mood(dec(textureLod(uSharp, dir2uv(d), 0.).rgb), d); }
void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = fres(nv), sh = shadow(vP, n, 1.4); vec3 r = reflect(-v, n), t = refract(-v, n, .62), tint = vC.rgb; vec3 thr = shp(normalize(t + vec3(0, .25, 0))) * tint * tint; vec3 c = shp(r) * F * 1.2 + uSunC * (ggx(n, v, uSun, .06) * 1.6 + .35 * ggx(-n, v, uSun, .14)) * sh; float ed = pow(1. - nv, 1.7), dk = smoothstep(.62, .93, 1. - nv), lp = smoothstep(.93, 1., 1. - nv); c += thr * (.05 + .30 * ed) * (1. - .80 * dk) + thr * lp * 1.1; float a = clamp(.10 + .85 * ed + F, 0., .97); if (uBack > .5) { c *= .55; a *= .5; } gl_FragColor = vec4(c, a); }`,Th=`uniform mat4 uVP; varying vec3 vP, vN; varying vec2 vT;
void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); }
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; vT = uv; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,cm="varying vec3 vP, vN; varying vec2 vT; uniform sampler2D uPic; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), c = texture2D(uPic, vT).rgb; c *= c; bool bk = dot(n, v) < 0.; if (bk) { n = -n; c = vec3(.80, .79, .75); } float sh = shadow(vP, n, SHR), nl = dot(n, uSun); c *= uSunC / PI * (sat(nl) + .30 * sat(-nl)) * sh + sky(n); gl_FragColor = vec4(c + uSunC * ggx(n, v, uSun, .45) * sh * .3, 1); }",lm="attribute vec3 aR; uniform vec4 uBox; uniform float uAmt; varying vec2 vQ; varying float vA; void main() { vec2 q = position.xy; float sp = 760. + 240. * aR.z; vec3 b = vec3(aR.x - .5, 0., aR.y - .5) * uBox.w; b.y = uBox.y + 44. - mod(aR.z * 977. + uTime * sp, 90.); b.xz += uBox.xz; float len = 7. + 6. * aR.y; vec3 p = b + vec3(.07, 1., .03) * q.y * len; vec4 e = viewMatrix * vec4(p, 1); e.x += q.x * (.018 + .018 * aR.x) * max(1., -e.z / 40.); vA = fract(aR.x * 77.7) < uAmt ? smoothstep(16., 34., -e.z) * smoothstep(150., 80., -e.z) : 0.; vQ = q; gl_Position = projectionMatrix * e; }",um="varying vec2 vQ; varying float vA; void main() { float a = vA * (1. - vQ.x * vQ.x) * smoothstep(0., .25, vQ.y) * smoothstep(1., .6, vQ.y) * .50; if (a < .01) discard; gl_FragColor = vec4(env(vec3(0, .3, -1)) * 1.9 + .02, a); }",hm=`${Sh} uniform vec4 uBox; uniform float uAmt; uniform sampler2D uGnd; void main() { float T0 = .26 + .10 * aS.y, u = uTime / T0 + aS.x * 7., n = floor(u), t = fract(u) * T0; float id = floor(aS.z * 420.); vec2 c = vec2(hash(vec2(id, n)), hash(vec2(id + 9., n + 3.))) - .5; float a = aS.w * 6.283 + id; vec3 p = uBox.xyz + vec3(c.x * uBox.w * .72, 0., c.y * uBox.w * .72); float v0 = 34. + 46. * aS.y, h = v0 * t - 490. * t * t; p += vec3(cos(a) * t * (12. + 22. * aS.y), max(0., h), sin(a) * t * (12. + 22. * aS.y)); put(p, h > 0. && hash(vec2(id, 5.)) < uAmt ? .05 + .055 * aS.y : 0.); }`,fm="varying float vI; varying vec3 vP; void main() { vec2 c = gl_PointCoord * 2. - 1.; float r = dot(c, c); if (r > 1.) discard; vec3 v = normalize(cameraPosition - vP); vec3 n = normalize(vec3(c.x, -c.y, sqrt(1. - r))); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v); gl_FragColor = vec4(env(refract(-v, n, .75)) * .9 + env(reflect(-v, n)) * fres(dot(n, v)) * 1.5, .75); }";var Ji=.8,e_=ge(0,1,0),t_=new Ve,n_=(i,e)=>new gt().setFromRotationMatrix(t_.lookAt(i,e,e_)),i_=i=>i*i*i*(i*(i*6-15)+10),s_=i=>(i=Ke(i,0,1),1-Math.exp(-5.5*i)*Math.cos(i*6.2)*(1-i)),ls={pc:[{c:[-.72,4.5],a:.16,d:37,y:9.5,l:8.3,o:[-.5,8.9,0],s:1,sx:.2,sy:-.02},{c:[-52,14],a:.3,d:39,y:21,l:6.2,o:[0,12.8,-2],s:1,sx:.24,sy:0,e:-.28},{c:[-8,70],a:-.42,d:48,y:21,l:9.6,o:[-1.2,17.6,1],s:.86,sx:.18,sy:0,e:-.16},{c:[62,30],a:.62,d:42,y:13,l:6.6,o:[1,13.2,-1],s:1,sx:.22,sy:0,e:-.1},{c:[58,-36],a:.1,d:40,y:15,l:6,o:[1.5,11.6,-3],s:1,sx:.2,sy:0,e:-.18},{c:[-1.2,4.5],a:-.26,d:44,y:12,l:10.6,o:[3.4,18.2,-1],s:1,sx:.2,sy:-.02,e:-.04},{c:[44,-42],a:.86,d:44,y:11.5,l:11.4,o:[4,15.2,-2],s:1,sx:.1,sy:-.06,e:0}],ph:[{c:[-.6,5],a:.16,d:42,y:12.8,l:10.7,o:[0,12.2,0],s:.92,sx:0,sy:.22},{c:[-52,14],a:.3,d:46,y:27,l:6,o:[0,15.4,-3],s:.96,sx:0,sy:.3,e:-.34},{c:[-8,70],a:-.42,d:50,y:23,l:11,o:[0,20.4,3],s:.98,sx:0,sy:.27,e:-.2},{c:[62,30],a:.62,d:48,y:19,l:7,o:[0,16.6,-1],s:.98,sx:0,sy:.28,e:-.16},{c:[58,-36],a:.1,d:46,y:21,l:6.4,o:[0,14,-3],s:.92,sx:0,sy:.28,e:-.25},{c:[-1.2,4.5],a:-.26,d:50,y:15,l:12,o:[0,20.4,0],s:.98,sx:0,sy:.24,e:-.06},{c:[44,-42],a:.86,d:48,y:13,l:13,o:[0,19,-2],s:.98,sx:0,sy:.06,e:0}]},Ah=[54,60,66,72,78,84],Eh=1.7,r_=i=>[[40,"pill"],[47.7,i?"tall":"home"],[54,"pill"],[55.7,"music"],[59.9,"pill"],[61.7,"timer"],[65.9,"pill"],[69.1,"msg"],[71.8,"pill"],[74.5,"file"],[77.9,"pill"],[79.5,"rain"],[83.4,"pill"]];function dm({U:i,L:e,mat:t,add:n,near:s,far:r,tale:a,cap:c,props:o,maps:l}){let{scene:u,casters:d,H:f}=s,{sCol:m,sNrm:x,sLit:M}=l,v=c.touch,g=Rn(21),y=c.F.S,S=(q,$,ae={},be={SQ:1})=>{let ne=n(q,t(ji,Sr,{uMat:{value:new Be(...$)}},{side:vt,...ae},be),ji,!0,u,d);return ne.visible=!1,ne},w=(q,$,ae,be,ne={},Ee=()=>[g(),g(),g(),g()])=>{let Ae=new Float32Array(q*4);for(let rt=0;rt<q;rt++)Ae.set(Ee(rt),rt*4);let pe=new bt;pe.setAttribute("position",new pt(new Float32Array(q*3),3)),pe.setAttribute("aS",new pt(Ae,4));let Ie=new zn(pe,t($,ae,be,ne));return Ie.frustumCulled=!1,Ie.visible=!1,u.add(Ie),Ie};ls.pc.forEach((q,$)=>{$&&$!==5&&s.spread($,q.c[0],q.c[1],q.a)});let R=ls.pc[1].c,T=S(o.slab,[.9,.3,.8,.25],{},{SQ:1,STONE:1});T.position.set(R[0],f(...R)-.75,R[1]),T.rotation.y=.35;let p={uAt:{value:new Be(R[0],T.position.y+2.6,R[1],.35)},uRad:{value:ge(8.9,1,7.3)},uFig:{value:new Be},uGo:{value:0}},b=w(v?9e3:2e4,em,wh,p),O=[[1,3],[2,5],[1,4],[3,5],[2,3],[1,6],[3,4]],F=q=>{let $=q/3.4,ae=Math.floor($),be=ye(0,.42,$-ae),ne=O[ae%7],Ee=O[(ae+1)%7];p.uFig.value.set(...ne,...Ee),p.uGo.value=be},B=new bt;{let q=[],$=[];for(let ae=0;ae<=27;ae++)for(let be=0;be<=64;be++)if(q.push(Math.min(1,ae/26),be/64*6.283185,ae>26?1:0),ae<27&&be<64){let ne=ae*65+be;$.push(ne,ne+1,ne+65,ne+1,ne+66,ne+65)}B.setAttribute("position",new mt(q,3)),B.setIndex($)}let H=S(o.lower,[1.6,.22,.6,.3]),N=S(o.upper,[1.6,.22,.6,.3]),k=[0,1].map(q=>({uPile:{value:new Be},uCone:{value:new nt},uDeep:{value:q?.3:.6},uCol:{value:m},uNrm:{value:x},uLit:{value:M}})),j=k.map(q=>{let $=new zt(B,t(nm,im,q,{side:vt}));return $.frustumCulled=!1,$.visible=!1,u.add($),$}),J={uTop:{value:new Be},uFall:{value:5},uOpen:{value:1}},Q=w(v?1600:3200,tm,wh,J),se=5.05,K=5.43,le=(q,$)=>{let ae=0,be=se;for(let ne=0;ne<22;ne++){let Ee=(ae+be)/2;q-$*Ee>-K*Math.sqrt(Math.max(0,1-(Ee/se)**2))?ae=Ee:be=Ee}return ae},ve=(q,$)=>{let ae=le(q,$),be=0;for(let ne=0;ne<40;ne++){let Ee=(ne+.5)/40*ae,Ae=-K*Math.sqrt(1-(Ee/se)**2);be+=Math.max(0,q-$*Ee-Ae)*Ee*ae/40}return be},de=-.75,we=se*Math.sqrt(1-(de/K)**2),oe=ve(de,0),xe=(q,$)=>{let ae=-K-1,be=3;for(let ne=0;ne<20;ne++){let Ee=(ae+be)/2;ve(Ee,$)<q?ae=Ee:be=Ee}return ae},Me=q=>{if(q<ve(de-.5*we,-.5))return[xe(q,-.5),.5];let $=0,ae=.5;for(let be=0;be<16;be++){let ne=($+ae)/2;ve(de-ne*we,-ne)>q?$=ne:ae=ne}return[de-$*we,$]},Ce=0,Se=(q,$,ae)=>{let be=ls.pc[2],ne=ae?0:9.6,Ee=be.c[0]+Math.cos(be.a)*ne,Ae=be.c[1]-Math.sin(be.a)*ne,pe=f(Ee,Ae)+4.5,Ie=pe+8.6,rt=Math.sin(q*.9)*.012,ft=Math.sin(rt)*20;($<=0||Ce>q)&&(Ce=q),y.left=Ke(1500*(1-$*1.02)-Math.max(0,q-Ce),0,1500);let Mt=y.left/1500;H.position.set(Ee,pe,Ae),H.scale.setScalar(Ji),H.rotation.set(.03,.4,-.05),N.position.set(Ee-ft,Ie,Ae),N.scale.setScalar(Ji),N.rotation.set(0,.9+Math.sin(q*.35)*.06,rt);let[It,Yt]=Me(oe*Mt),Jt=xe(oe*(1-Mt),.5);k[0].uPile.value.set(Ee-ft,Ie,Ae,le(It,-Yt)*Ji),k[0].uCone.value.set(It*Ji,-Yt),k[1].uPile.value.set(Ee,pe,Ae,le(Jt,.5)*Ji),k[1].uCone.value.set(Jt*Ji,.5),j[0].visible=Mt>.004,j[1].visible=Mt<.997,J.uTop.value.set(Ee-ft,Ie-6.5*Ji,Ae,0),J.uFall.value=Math.max(1,Ie-6.5*Ji-(pe+Jt*Ji)),J.uOpen.value=Mt>.002?1:0},De=ls.pc[3],He=[.72,.694],Le=ls.pc[6],Pe=[Math.sin(.98),Math.cos(.98)],$e=new bt;{let q=[],$=[],ae=[];for(let Ee=0;Ee<190;Ee++)for(let Ae=0;Ae<150;Ae++){let pe=(Ae/149-.5)*150,Ie=-105+140*(Ee/189),rt=De.c[1]+He[0]*pe+He[1]*Ie,ft=De.c[0]-He[1]*pe+He[0]*Ie;if(q.push(pe,f(ft,rt),Ie),$.push(f(Le.c[0]-Pe[1]*pe+Pe[0]*Ie,Le.c[1]+Pe[0]*pe+Pe[1]*Ie)),Ae<149&&Ee<189){let Mt=Ee*150+Ae;ae.push(Mt,Mt+1,Mt+150,Mt+1,Mt+150+1,Mt+150)}}$e.setAttribute("position",new mt(q,3)),$e.setAttribute("aG",new mt($,1)),$e.setIndex(ae)}let Fe={uWave:{value:new Be(...De.c,-60,1)},uDir:{value:ge(He[0],He[1],0)},uBig:{value:0}},ot=new zt($e,t(sm,rm,Fe,{transparent:!0}));ot.frustumCulled=!1,ot.visible=!1,ot.renderOrder=3,u.add(ot);let je=S(o.inside,[2.4,.15,.7,.2]),Pt=[1,0].map(q=>{let $=new zt(o.glass,t(am,om,{uBack:{value:q}},{transparent:!0,depthWrite:!1,side:q?bn:$n}));return $.frustumCulled=!1,$.visible=!1,$.renderOrder=q?4:5,u.add($),$}),ct=(q,$)=>{let ae=$<.52?Re(-88,15,1-(1-$/.52)**2):Re(15,-96,(($-.52)/.48)**1.7),be=$<.52?ae:15;Fe.uWave.value.z=ae,Fe.uWave.value.w=$<.52?1:.35,i.uWet.value.set(0,$>0?be+2+De.c[0]*He[0]+De.c[1]*He[1]:-99,He[0],He[1]),Fe.uDir.value.set(...He,0),Fe.uBig.value=0,ot.visible=$>0&&ae>-92;let ne=Math.min(ae-13,0),Ee=$>0?Math.max(ne,-90):-90,Ae=De.c[0]+He[0]*Ee+.5,pe=De.c[1]+He[1]*Ee+1,Ie=ye(-1,-14,Ee-0),rt=Ee*.3-.9,ft=f(Ae,pe)+Re(2.3,3.6,Ie)+Math.sin(q*2.1)*.25*Ie,Mt=new Ve().compose(ge(Ae,ft,pe),new gt().setFromEuler(new Xt(0,De.a+.32+.25*Math.sin(Ee*.05),.07+.06*Math.sin(q*1.7)*Ie,"YXZ")).multiply(new gt().setFromAxisAngle(ge(1,0,0),rt)),ge(.86,.86,.86)).multiply(new Ve().makeTranslation(-8,0,0));for(let It of[je,...Pt])It.matrixAutoUpdate=!1,It.matrix.copy(Mt),It.matrixWorldNeedsUpdate=!0;y.type=ye(.34,.56,$)},it=q=>{let $=ye(84.3,86.5,q);Fe.uDir.value.set(...Pe,1),Fe.uWave.value.set(...Le.c,Re(-70,60,$),1),Fe.uBig.value=27*ye(.12,.75,$),i.uWet.value.set(1,-99,0,1),ot.visible=!0},Et={uCrab:{value:new nt}},ht=new Fn;{let q=o.crabg;for(let $ in q.attributes)ht.setAttribute($,q.attributes[$]);ht.setIndex(q.index),ht.setAttribute("iA",new Kt(new Float32Array([0,0,0,1]),4)),ht.setAttribute("iB",new Kt(new Float32Array([0,0,1,0]),4)),ht.instanceCount=1}let _t=n(ht,t(wr,Xc,{...r.I,...Et,uMat:{value:new Be(6,.5,.4,0)}},{side:vt},{CRAB:1}),wr,!0,u,d,{CRAB:1});_t.visible=!1;let Ct=document.createElement("canvas");Ct.width=384,Ct.height=500;{let q=Ct.getContext("2d");q.fillStyle="#fbfaf7",q.fillRect(0,0,384,500),q.fillStyle="#2f7ddb",q.beginPath(),q.roundRect(34,40,92,92,18),q.fill(),q.fillStyle="#fff",q.font="700 58px Golos, sans-serif",q.textAlign="center",q.textBaseline="middle",q.fillText("W",80,88),q.fillStyle="#26221d",q.textAlign="left",q.font="600 40px Golos, sans-serif",q.fillText("\u043E\u0442\u0447\u0451\u0442.docx",34,180),q.fillStyle="#c9c4ba";for(let $=0;$<7;$++)q.fillRect(34,232+$*32,[310,286,316,240,300,312,150][$],10)}let Z=new fi(Ct);Z.colorSpace=hn,Z.anisotropy=8,Z.generateMipmaps=!0,Z.minFilter=mn;let Ye=n(o.sheet,t(Th,cm,{uPic:{value:Z}},{side:vt}),Th,!0,u,d);Ye.visible=!1;let Te=ls.pc[4],P=q=>{let $=Re(-27,3.2,q),ae=5.5+2.6*Math.sin($*.13+.6),be=Math.cos(Te.a),ne=Math.sin(Te.a);return[Te.c[0]-$*be+ae*ne,Te.c[1]+$*ne+ae*be,$]},G=q=>Ke(q/.62,0,1),te=-1,ie=0,ue=q=>{let $=G(q),ae=Math.round($*160);if(ae===te)return;let be=te<0||$<ie,ne=be?-1:ie;te=ae,ie=$,a.stamp(Te.c[0],Te.c[1],Ee=>{for(let Ae=0;Ae<520;Ae++){let pe=Ae/520;if(pe>$)break;if(pe<ne-.21)continue;let[Ie,rt]=P(pe),[ft,Mt]=P(pe+.004),It=Math.hypot(ft-Ie,Mt-rt),Yt=(ft-Ie)/It,Jt=(Mt-rt)/It;if(pe<$-.2&&pe>=ne-.2&&Ee(Ie,rt,2.3,-.34*(.7+.6*Nt(Ae*.3,3)),1),Ae%7===0&&pe>ne)for(let Ht of[-1,1])for(let Rt=0;Rt<3;Rt++){let tn=3.3+Rt*.55,gn=(Ae/7+Rt)%2*.9;Ee(Ie+Jt*Ht*tn+Yt*(gn+Rt*.5),rt-Yt*Ht*tn+Jt*(gn+Rt*.5),.6,-.62,0)}}},be)},E=(q,$,ae,be)=>{let ne=G($),[Ee,Ae]=P(ne),[pe,Ie]=P(ne+.01),rt=Math.atan2(pe-Ee,Ie-Ae),ft=ne>0&&ne<1?1:.1,Mt=ye(.8,1,$),It=Ee+Mt*Math.sin(Te.a+2.2)*16,Yt=Ae+Mt*Math.cos(Te.a+2.2)*-10;ue($);let Jt=ht.attributes;Jt.iA.setXYZW(0,It,f(It,Yt)+.1,Yt,.82),Jt.iB.setXYZW(0,rt+1.35,0,1,0),Jt.iA.needsUpdate=Jt.iB.needsUpdate=!0,Et.uCrab.value.set(ne*120+Mt*60,Math.max(ft,Mt>0&&Mt<1?1:0));let[Ht,Rt]=P(Math.max(0,ne-.235)),tn=ye(.66,.8,$),gn=f(Ht,Rt),Cn=new gt().setFromEuler(new Xt(.06,Te.a+.14+Math.sin(ne*40)*.05,0,"YXZ"));if(Ye.position.set(Ht,gn+.55,Rt),Ye.quaternion.copy(Cn),tn>0){let _e=ge(Ht,gn+6,Rt),Oe=ge(Ht,gn+.55,Rt),Xe=tn;Ye.position.set(0,0,0).addScaledVector(Oe,(1-Xe)**2).addScaledVector(_e,2*Xe*(1-Xe)).addScaledVector(ge(ae.x,ae.y-1.2,ae.z+.9),Xe*Xe),Ye.quaternion.slerp(Cn.copy(be).multiply(new gt().setFromAxisAngle(ge(1,0,0),Math.PI/2)),ye(0,.7,Xe))}Ye.scale.setScalar(Re(.98,.1,ye(.55,1,tn))),Ye.visible=tn<.995,y.file=ye(.76,.84,$)},h={uBox:{value:new Be},uAmt:{value:0}},_=new Fn;{let q=v?700:1800,$=new Float32Array(q*3);for(let ae=0;ae<$.length;ae++)$[ae]=g();_.setAttribute("position",new mt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),_.setIndex([0,1,2,1,3,2]),_.setAttribute("aR",new Kt($,3)),_.instanceCount=q}let I=new zt(_,t(lm,um,h,{transparent:!0,depthWrite:!1,side:vt}));I.frustumCulled=!1,I.visible=!1,I.renderOrder=9,u.add(I);let A=w(v?1200:2600,hm,fm,h,{transparent:!0,depthWrite:!1},q=>[g(),g(),q/2600,g()]);A.renderOrder=8;let D=i.uSun.value.clone(),V=i.uSunC.value.clone(),z=ge(D.x,0,D.z).normalize().multiplyScalar(Math.cos(.2)).setY(Math.sin(.2)),U=[[],[T,b],[H,N,...j,Q],[je,...Pt,ot],[_t,Ye],[I,A],[ot]],Y=()=>{U.flat().forEach(q=>{q.visible=!1}),i.uGrow.value=1,i.uSpot.value.set(0,0,1,1),i.uWet.value.set(0,-99,0,1),i.uPit.value=0,s.settle(0),te>=0&&(te=-1,a.unstamp()),i.uSun.value.copy(D),i.uSunC.value.copy(V),i.uAmb.value.setScalar(1),i.uMood.value.set(0,0,0,0),i.uFire.value.w=0},ee=q=>{let $=ye(78.2,79.8,q)*(1-ye(82.6,83.8,q)),ae=ye(82.8,84.2,q);return i.uAmb.value.set(Re(1,.78,ae),Re(1,.78,ae),Re(1,.85,ae)).multiplyScalar(Re(1,.62,$)),i.uMood.value.z=$,i.uSunC.value.copy(V).multiply(ge(Re(1,.05,$)*Re(1,1.05,ae),Re(1,.06,$)*Re(1,.62,ae),Re(1,.07,$)*Re(1,.3,ae))),i.uMood.value.x=ae,i.uSun.value.copy(D).lerp(z,ae).normalize(),$},L=(q,$)=>q[$],W=(q,$)=>{let ae=r_($),be=0;for(;be<ae.length-1&&q>=ae[be+1][0];)be++;return[ae[Math.max(0,be-1)][1],ae[be][1],(q-ae[be][0])/1.35]},re=(q,$,ae,be,ne)=>{let Ee=ae<be,Ae=Ee?ls.ph:ls.pc,pe=0;for(;pe<6&&q>=Ah[pe];)pe++;let Ie=pe?(q-Ah[pe-1])/Eh:1,rt=pe?i_(Ke(Ie,0,1)):1,ft=L(Ae,Math.max(0,pe-1)),Mt=L(Ae,pe),It=Ke((q-(pe?Ah[pe-1]+Eh*.8:46))/(6-Eh*.8),0,1),Yt=(Je,dt=0)=>Re(ft[Je]??dt,Mt[Je]??dt,rt),Jt=(Je,dt)=>.1*(dt-.5)*(Je%2?1:-1),Ht=Re(ft.a+(pe>1?Jt(pe-1,1):0),Mt.a+(pe?Jt(pe,It):0),rt)+ne.x*.035,Rt=ge(Re(ft.c[0],Mt.c[0],rt),0,Re(ft.c[1],Mt.c[1],rt)),tn=Yt("d"),gn=Yt("y")+3.5*Math.sin(rt*Math.PI)-ne.y*1.1,Cn=ge(Rt.x+Math.sin(Ht)*tn,gn,Rt.z+Math.cos(Ht)*tn),_e=ge(Rt.x,Yt("l"),Rt.z),Oe=n_(Cn,_e),Xe={pos:Cn,q:Oe,fov:Ee?47*Ke(.46/(ae/be),1,1.12):33*Ke(1.5/(ae/be),1,1.2),sx:Yt("sx"),sy:Yt("sy"),near:4,far:600,focus:Math.hypot(tn,gn-Yt("l"))-1.5,lens:.85,near_:!0,isle:0,pano:1,shC:Rt.clone().setY(4),shR:27,shD:60,exp:Re(1,Ee?1.32:1.22,ye(72.2,73.2,q)*(1-ye(78,78.8,q)))},ze=ft.o,st=Mt.o,St=[0,1,2].map(Je=>Re(ze[Je],st[Je],rt)),qe=ge(Rt.x+Math.cos(Ht)*St[0]+Math.sin(Ht)*St[2],St[1]+.22*Math.sin($*.9),Rt.z-Math.sin(Ht)*St[0]+Math.cos(Ht)*St[2]),Bt=new gt().setFromEuler(new Xt(Yt("e")+.02*Math.sin($*.7),Ht*.55+.04*Math.sin($*.5),.01*Math.sin($*.6)-.1*Math.sin(rt*Math.PI)*(pe%2?1:-1),"YXZ")),[kt,Zt,Un]=W(q,Ee),C=s_(Un),X=Xn[kt],me=Xn[Zt],he=Re(X[0],me[0],C),fe=Math.max(2.6,Re(X[1],me[1],C)),Ne=Je=>Xn[Je][1]<4?Xn[Je][1]/2:1.75;c.show(!0),Xe.bare=pe>1&&pe<5||pe===1&&Ie>=1||pe===6&&Ie>=.5;let We=rt<.5?Math.max(0,pe-1):pe,Ue=pe?1-ye(0,.3,Ie)*(1-ye(.62,1,Ie)):1;U.forEach((Je,dt)=>{let Qe=dt===pe||dt===pe-1&&Ie<1;Je.forEach(xt=>{xt.visible=Qe})}),i.uSpot.value.set(Rt.x,Rt.z,1,pe?0:1),i.uGrow.value=Ue,s.settle(We>0&&We!==5?We:0),i.uWet.value.set(0,-99,0,1),i.uPit.value=0,pe!==4&&!(pe===5&&Ie<1)&&te>=0&&(te=-1,a.unstamp());let ke=Je=>Je===pe?It:1;pe===6&&it(q),T.visible&&F($),H.visible&&Se($,ke(2),Ee),je.visible&&ct($,ke(3)),_t.visible&&E($,ke(4),qe,Bt);let et=ee(q);return pe===5&&(h.uBox.value.set(Rt.x,f(Rt.x,Rt.z),Rt.z,110),h.uAmt.value=et,i.uWet.value.x=ye(78.6,80.4,q),i.uPit.value=ye(78.8,81.5,q),I.visible=A.visible=et>.01),c.set({p:qe,quat:Bt,scale:Yt("s"),box:[he,fe,Math.min(fe/2,Re(Ne(kt),Ne(Zt),Ke(C,0,1))),1.05],a:kt,b:Zt,k:ye(0,.8,Un),t:$,wet:pe===5?.62*ye(78.8,80.5,q)*(1-.5*ye(83,84.5,q)):pe===6?.3:0}),Xe.exp*=1+.55*et,Xe};return Y(),{shot:re,hide:Y,H:f,S:y,sun0:D,sc0:V}}var Pr=[{n:12e3,sm:2048,taps:0,dpr:1.25,px:.95,ms:2,fly:15e3},{n:22e3,sm:3072,taps:1,dpr:1.75,px:1.6,ms:4,fly:25e3},{n:32e3,sm:3072,taps:2,dpr:2,px:2.4,ms:4,fly:5e4},{n:4e4,sm:4096,taps:2,dpr:2,px:4.2,ms:4,fly:8e4}],a_="assets"in window?window.assets:"";async function pm(i,e={}){let t=new Nc({canvas:i,antialias:!1,powerPreference:"high-performance",depth:!1});t.toneMapping=Qn,t.outputColorSpace=xn,t.autoClear=!1,t.info.autoReset=!1;let n=matchMedia("(pointer: coarse)").matches,s=e.level??(n?1:3),r=Pr[s],a=n?{shn:6,r:"1.50",far:0,wave:256,lodA:1500,lodB:6500}:{shn:8,r:"1.70",far:1,wave:512,lodA:2200,lodB:9e3},c={"sky-soft.webp":91,"sky-sharp.webp":84,"sky-clear.webp":45,"leaf-shade.webp":33,"sand-col.webp":131,"sand-nrm.webp":202,"sand-lit.webp":233,"nut-col.webp":184,"nut-nrm.webp":293,"sand03-nrm.webp":71,"sand03-col.webp":96,"grains.glb":20,"nut.glb":68,"life.glb":290,"veg.glb":726,"nut-hair.bin":75},o=Object.values(c).reduce((_e,Oe)=>_e+Oe),l=0,u=()=>e.progress?.(Math.min(1,l/o)),d=async _e=>{let Oe=await fetch(a_+_e);if(!Oe.ok)throw Error(_e+" "+Oe.status);let Xe=Oe.body.getReader(),ze=[],st=0,St=0;for(;;){let{done:qe,value:Bt}=await Xe.read();if(qe)break;ze.push(Bt),st+=Bt.length;let kt=Math.min(c[_e]||0,st/1024);l+=kt-St,St=kt,u()}return l+=(c[_e]||0)-St,u(),new Blob(ze)},f=async(_e,Oe={})=>{let Xe=await createImageBitmap(await d(_e),{imageOrientation:Oe.flip?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),ze=new nn(Xe);return ze.colorSpace=hn,ze.flipY=!1,ze.anisotropy=Oe.an||1,Oe.rep?ze.wrapS=ze.wrapT=On:Oe.round&&(ze.wrapS=On),Oe.flat&&(ze.generateMipmaps=!1,ze.minFilter=Ft),ze.needsUpdate=!0,ze},m=new Bc().setMeshoptDecoder(Jd),x=async _e=>{let Oe=await m.parseAsync(await(await d(_e)).arrayBuffer(),""),Xe={};return Oe.scene.updateMatrixWorld(!0),Oe.scene.traverse(ze=>{if(ze.isMesh){let st=ze.geometry.clone();for(let St in st.attributes){let qe=st.attributes[St];if(St==="position"||St==="normal"){let Bt=new Float32Array(qe.count*3),kt=ge();for(let Zt=0;Zt<qe.count;Zt++)kt.fromBufferAttribute(qe,Zt),St==="position"?kt.applyMatrix4(ze.matrixWorld):kt.transformDirection(ze.matrixWorld),kt.toArray(Bt,Zt*3);st.setAttribute(St,new pt(Bt,3))}}Xe[ze.name||ze.parent.name]=st}}),Xe},[M,v,g,y,S,w,R,T,p,b,O,F,B,H,N,k]=await Promise.all([f("sky-soft.webp",{flip:1,flat:1,round:1}),f("sky-sharp.webp",{flip:1,flat:1,round:1}),f("sky-clear.webp",{flip:1,round:1}),f("leaf-shade.webp",{flip:1,flat:1}),f("sand-col.webp",{rep:1,an:8,flip:1}),f("sand-nrm.webp",{rep:1,an:8,flip:1}),f("sand-lit.webp",{rep:1,an:8,flip:1}),f("nut-col.webp",{an:4,round:1}),f("nut-nrm.webp",{an:4,round:1}),f("sand03-nrm.webp",{rep:1,an:8,flip:1}),f("sand03-col.webp",{rep:1,an:8,flip:1}),x("grains.glb"),x("nut.glb"),x("life.glb"),x("veg.glb"),d("nut-hair.bin").then(_e=>_e.arrayBuffer())]),j=()=>Promise.all([x("props.glb"),x("reef.glb")]),J=n?null:j();J?.catch(()=>{});let Q=ge(...Yi.sun).normalize(),se=()=>new Be(0,-99,0,.1),K={uSun:{value:Q},uSunC:{value:ge(...Yi.sunC)},uSH:{value:Yi.sh.map(_e=>ge(..._e))},uCam:{value:ge()},uTime:{value:0},uGap:{value:3},uNut:{value:new Be(0,9,0,6.5)},uNutS:{value:new Be},uEnv:{value:M},uSharp:{value:v},uLeaf:{value:y},uLeafO:{value:new Be(0,0,1,0)},uShadow:{value:null},uShM:{value:new Ve},uShT:{value:new Be},uFar:{value:null},uFarM:{value:new Ve},uFarT:{value:new Be},uVP:{value:new Ve},uOcc:{value:[se(),se(),se()]},uPush:{value:0},uGrow:{value:1},uAmb:{value:ge(1,1,1)},uMood:{value:new Be},uFire:{value:new Be},uDigO:{value:new nt},uWet:{value:new Be(0,-99,0,1)},uSpot:{value:new Be(0,0,1,1)},uPit:{value:0},uDig:{value:null},uBang:{value:0},uLeafK:{value:1},uPx:{value:.02},uLens:{value:new Be(38,900,.003,1)}},le=[],ve=Zd.replace("LOGMAX",Yi.log.toFixed(5)),de=(_e,Oe,Xe={},ze={},st={})=>{let St=new Ln({uniforms:{...K,...Xe},vertexShader:ve+_e,fragmentShader:`#define FRAG
`+ve+Oe,defines:{SHN:a.shn,SHR:a.r,SHADOWS:1,...st},...ze});return le.push(St),St},we=(_e,Oe,Xe,ze,st,St,qe={})=>{let Bt=new zt(_e,Oe);return Bt.frustumCulled=!1,st.add(Bt),ze&&(Bt.userData.d=new Ln({uniforms:Oe.uniforms,vertexShader:ve+Xe,fragmentShader:$d,defines:{DEPTH:1,...qe},side:vt}),St.push(Bt)),Bt},oe=new bt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),xe=new ui,Me=new zt(oe),Ce=new wi;Me.frustumCulled=!1,xe.add(Me);let Se=new Map,De=(_e,Oe,Xe,ze={})=>{let st=Se.get(_e);st||Se.set(_e,st=new Ln({vertexShader:oh,fragmentShader:_e,uniforms:Oe,defines:ze,depthTest:!1,depthWrite:!1})),st.uniforms=Oe,Me.material=st,t.setRenderTarget(Xe),t.render(xe,Ce)},He=()=>r,Le=await dp({U:K,LIGHT:Yi,LEVELS:Pr,L:He,opt:e,maps:{sCol:S,sNrm:w,sLit:R,nCol:T,nNrm:p,meso:e.meso===!1?null:[b,O]},models:{grains:F,nutG:B,life:H},hairB:k,mat:de,add:we}),Pe=await wp({gl:t,U:K,L:a,add:we,mat:de,veg:N,blitTo:De,maps:{sky:g,sandN:b,sandC:O}}),$e=jp({U:K,L:He,near:Le,far:Pe,mat:de,add:we}),Fe=Jp({U:K,mat:de,add:we,scene:Le.scene,casters:Le.casters,opt:e}),ot=$p({gl:t,blitTo:De}),je=new wi(-1,1,1,-1,1,90),Pt=new Ve().makeTranslation(.5,.5,.5).multiply(new Ve().makeScale(.5,.5,.5)),ct,it,Et=_e=>{let Oe=new Zn(_e,_e,Gn);return Oe.compareFunction=wa,Oe.minFilter=Oe.magFilter=Ft,new sn(_e,_e,{depthTexture:Oe,minFilter:Ot,magFilter:Ot})},ht=_e=>{_e?.depthTexture?.dispose(),_e?.dispose()},_t=(_e,Oe,Xe,ze,st,St)=>{je.left=je.bottom=-ze,je.right=je.top=ze,je.near=1,je.far=st*2,je.position.copy(Xe).addScaledVector(Q,st),je.up.set(0,1,0),je.lookAt(Xe),je.updateMatrixWorld(),je.updateProjectionMatrix(),K.uVP.value.multiplyMatrices(je.projectionMatrix,je.matrixWorldInverse),Oe.multiplyMatrices(Pt,K.uVP.value);let qe=K.uShadow.value,Bt=K.uFar.value;K.uShadow.value=K.uFar.value=null,t.setRenderTarget(_e),t.clear();for(let{scene:kt,casters:Zt}of St){let Un=Zt.map(X=>X.material),C=kt.children.map(X=>X.visible);kt.children.forEach(X=>{X.visible=X.visible&&!!X.userData.d}),Zt.forEach(X=>{X.material=X.userData.d}),t.render(kt,je),Zt.forEach((X,me)=>{X.material=Un[me]}),kt.children.forEach((X,me)=>{X.visible=C[me]})}K.uShadow.value=qe,K.uFar.value=Bt},Ct=()=>{ct?.width!==r.sm&&(ht(ct),ct=Et(r.sm),K.uShadow.value=ct.depthTexture)},Z=()=>{it=Et(a.far?4096:2048),Pe.spread(null,!0),Pe.birds.visible=!1,_t(it,K.uFarM.value,ge(-5e3,0,-6600),17500,3e4,[Pe]),Pe.birds.visible=!0,Pe.reset(),K.uFar.value=it.depthTexture;let _e=35e3/it.width;K.uFarT.value.set(1/it.width,4e-4,_e*1.2,0)},Ye=new ln(34,1,4,600),Te=K.uLens.value,P={x:0,y:0,tx:0,ty:0},G=(_e,Oe,Xe)=>new Ln({vertexShader:oh,fragmentShader:_e,uniforms:Oe,defines:Xe||{},depthTest:!1,depthWrite:!1}),te={uC:{value:null},uD:{value:null},uB:{value:null},uG:{value:null},uPx:{value:new nt},uDof:{value:Te},uZ:{value:new nt(4,600)},uHor:{value:.3},uInf:{value:0},uExp:{value:Yi.exp},uSeed:{value:0},uCut:{value:2.2},uBack:{value:new Ve},uKeep:{value:ge(0,0,0)},uSand:{value:null},uSCol:{value:S},uSNrm:{value:w},uSLit:{value:R},uHeap:{value:null},uPill2:{value:new Be(0,0,1,1)},uGl:{value:ge(0,1,0)},uCss:{value:new nt},uTm:{value:0},uDive:{value:new Be},uTone:{value:ge()}};te.uHeap.value=ot.heapT;let ie=G(cp,te),ue=[24,36,60].slice(0,n?2:3).map(_e=>G(lp,te,{TAPS:_e})),E=G(up,te),h=G(hp,te),_=G(fp,te),I=G(Vc,te),A=G(Vc.replace("//GLASS//",Qp),te,{GLASS:1}),D=G(Vc.replace("//GLASS//",Op),te,{DIVE:1}),V=(_e,Oe,Xe,ze,st)=>{te.uC.value=Oe,te.uPx.value.set(ze,st),Me.material=_e,t.setRenderTarget(Xe),t.render(xe,Ce)},z=(_e,Oe,Xe)=>Math.min(devicePixelRatio,_e.dpr,n?9:Math.sqrt(_e.px*1e6/Oe/Xe)),U,Y,ee,L,W,re=0,q=0,$=(_e,Oe,Xe={})=>new sn(_e,Oe,{type:un,depthBuffer:!1,...Xe}),ae=(_e=i.clientWidth||innerWidth,Oe=i.clientHeight||innerHeight,Xe=z(r,_e,Oe))=>(t.setPixelRatio(Xe),t.setSize(_e,Oe,!1),re=Math.round(_e*Xe),q=Math.round(Oe*Xe),[U,Y,ee,L,W].forEach(ht),U=$(re,q,{samples:r.ms,depthBuffer:!0,depthTexture:new Zn(re,q,Gn)}),Y=$(re,q),ee=$(re>>1,q>>1),L=$(re>>1,q>>1),W=$(re>>3,q>>3),Le.layout(_e<Oe?"ph":"pc"),Fe.fit(q,_e>=Oe),(te.uCss.value.x!==_e||te.uCss.value.y!==Oe)&&ot.size(_e,Oe),te.uCss.value.set(_e,Oe),[_e,Oe]),be=[i.clientWidth||innerWidth,i.clientHeight||innerHeight],ne={},Ee=Kp({U:K,near:Le,far:Pe,tale:$e,cap:Fe,mouse:P,film:ne,opt:e});Object.assign(ne,{level:0,tris:0,gl:t,mouse:P,LIGHT:Yi,U:K,P:te,cam:Ye,near:Le,far:Pe,tale:$e,cap:Fe,pane:ot,shot:Ee,T:Rh});let Ae=new Ve,pe=new Ve,Ie=(_e,Oe,Xe)=>(Ye.aspect=Oe/Xe,Ye.fov=_e.fov,Ye.near=_e.near,Ye.far=_e.far,Ye.position.copy(_e.pos),Ye.quaternion.copy(_e.q),Ye.updateMatrixWorld(),Ye.updateProjectionMatrix(),Ye.projectionMatrix.elements[8]=-_e.sx,Ye.projectionMatrix.elements[9]=-_e.sy,Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.matrixWorldInverse.copy(Ye.matrixWorld).invert(),Ye),rt=(_e,Oe,Xe={})=>{_e=Ke(_e,0,Rh.END);let[ze,st]=be;K.uTime.value=Oe;let St=Xe.dp??Rh.pace(_e)/60;St&&(Ie(Ee(_e-St,Math.max(0,Oe-1/60),ze,st),ze,st),pe.multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse));let qe=Ee(_e,Oe,ze,st,!0);Ie(qe,ze,st),K.uCam.value.copy(Ye.position),K.uLeafK.value=qe.pano,Pe.I.uSink.value=qe.near_?.8:0,K.uPx.value=2*Math.tan(Ye.fov*Math.PI/360)/q,Te.set(qe.focus,qe.lens*q*(ze<st?.85:1),qe.near<5&&qe.far<1e4?.0045:qe.soft??.0045,q*(qe.blur??.03)),te.uZ.value.set(qe.near,qe.far),te.uInf.value=qe.isle>0?1:0,te.uSeed.value=Oe*60%97,te.uHor.value=.5-.5*Ye.projectionMatrix.elements[9],te.uExp.value=Yi.exp*(qe.exp??1),t.info.reset(),qe.isle&&Pe.update(_e,Oe,Ye),Le.scene.visible=qe.near_,Le.frame(qe,Ye);let Bt=ne.end?.set;if(Bt){let Zt=qe.deep?Bt.scene:Le.scene;Fe.body.parent!==Zt&&Zt.add(Fe.body,Fe.dust),qe.deep&&ne.end.frame(Ye)}{let Zt=[];qe.isle&&Zt.push(Pe),qe.near_&&Zt.push(Le),qe.deep&&Zt.push({scene:Bt.scene,casters:[...Bt.casters,Fe.body]}),_t(ct,K.uShM.value,qe.shC,qe.shR,qe.shD,Zt);let Un=2*qe.shR/r.sm;K.uShT.value.set(1/r.sm,6e-4,Un*3.2,0)}t.setRenderTarget(U),t.clear(),qe.isle&&t.render(Pe.scene,Ye),qe.near_&&t.render(Le.scene,Ye),qe.deep&&t.render(Bt.scene,Ye),ne.tris=t.info.render.triangles,te.uD.value=U.depthTexture;let kt=U.texture;St&&qe.shut&&(Ae.multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse).invert(),te.uBack.value.multiplyMatrices(pe,Ae),te.uKeep.value.set(qe.keep?qe.keep[0]:-1,qe.keep?qe.keep[1]:-1,qe.shut),V(_,kt,Y,1/re,1/q),kt=Y.texture),V(ie,kt,ee,1/re,1/q),V(ue[r.taps],ee.texture,L,2/re,2/q),V(E,L.texture,ee,2/re,2/q),V(h,kt,W,.055*q/re,.055),te.uB.value=ee.texture,te.uG.value=W.texture;{let Zt=ot.run(_e,qe.pill,Xe.sim??2)||ot.heaps;te.uSand.value=ot.tex,te.uTm.value=ot.U.uGo.value.w*1.6,qe.pill&&te.uPill2.value.set(qe.pill[0],st-qe.pill[1],qe.pill[2],qe.pill[3]),te.uGl.value.set(_e<40?Math.max(0,_e-36.95):0,1,_e>38.6&&_e<48.5?ye(38.8,39.5,_e)*(1-ye(40.6,43.4,_e)):0);let Un=ne.end?.dive(_e);Un&&(te.uDive.value.set(Un[0],Un[1],0,Oe),_e<89?te.uTone.value.set(.105,.27,.235):te.uTone.value.set(...o_([.105,.27,.235],[.01,.04,.05],ye(90.4,91,_e)))),V(Un?D:Zt?A:I,kt,null,1/re,1/q)}},ft=t.getContext(),Mt=n?null:ft.getExtension("EXT_disjoint_timer_query_webgl2"),It=null,Yt=0,Jt=(_e,Oe,Xe)=>{if(It&&ft.getQueryParameter(It,ft.QUERY_RESULT_AVAILABLE)){let st=ft.getQueryParameter(It,ft.QUERY_RESULT)/1e6;It.level===s&&!ft.getParameter(Mt.GPU_DISJOINT_EXT)&&(ne.gpu=ne.gpu?Re(ne.gpu,st,.2):st),ft.deleteQuery(It),It=null}let ze=Mt&&!It&&++Yt%6===0;ze&&(It=ft.createQuery(),It.level=s,ft.beginQuery(Mt.TIME_ELAPSED_EXT,It)),rt(_e,Oe,Xe),ze&&ft.endQuery(Mt.TIME_ELAPSED_EXT),Ht.length&&Rt()},Ht=[],Rt=()=>{let[_e,Oe]=Ht.shift(),Xe=new Map([[_e,_e.visible]]);_e.children.forEach(ze=>{Xe.set(ze,ze.visible),ze.visible=!1}),Oe.traverse(ze=>{ze!==Oe&&Xe.set(ze,ze.visible),ze.visible=!0}),_e.visible=!0,t.setRenderTarget(U),t.render(_e,Ye),Xe.forEach((ze,st)=>{st.visible=ze})},tn=_e=>{s=_e,r=Pr[_e],ne.gpu=0,Le.amount(),$e.amount(),Ct(),ne.size(...be)},gn=_e=>{let Oe=z(Pr[_e],...be);return .3+.7*Oe*Oe/z(Pr.at(-1),...be)**2},Cn=!1;return ne.tune=async()=>{let _e=new Uint8Array(4),Oe=performance.now(),Xe=async ze=>{let st=performance.now();rt(ze,1),ft.readPixels(0,0,1,1,ft.RGBA,ft.UNSIGNED_BYTE,_e);let St=performance.now()-st;return await new Promise(qe=>setTimeout(qe)),St};for(let ze of[24,38,47,20.5,31,4,12,34,42]){if(await Xe(ze)>500&&await Xe(ze)>500){Cn=!0;break}if(performance.now()-Oe>4e3)break}if(Cn&&e.level===void 0)tn(0);else if(e.level===void 0){let ze=0;for(let St of[5,24,42]){let qe=1e9,Bt=performance.now();for(let kt=0;kt<8&&performance.now()-Bt<150;kt++)qe=Math.min(qe,await Xe(St));ze=Math.max(ze,qe)}let st=s;for(;st&&ze*gn(st)>12;)st--;st!==s&&tn(st)}ot.wipe()},Object.defineProperty(ne,"level",{get:()=>s}),ne.cost=gn,ne.levels=Pr.length,Object.assign(ne,{frame:Jt,size:(_e,Oe,Xe)=>{be=ae(_e,Oe,Xe)},setLevel:tn}),Le.amount(),$e.amount(),Ct(),Z(),be=ae(),ne.warm=(_e,Oe=[])=>{let Xe=[];for(let[ze,st]of _e){t.setRenderTarget(U),Xe.push(t.compileAsync(ze,Ye));let St=st.map(qe=>qe.material);st.forEach(qe=>{qe.material=qe.userData.d}),t.setRenderTarget(ct),Xe.push(t.compileAsync(ze,je)),st.forEach((qe,Bt)=>{qe.material=St[Bt]})}for(let[ze,st]of Oe)Me.material=ze,t.setRenderTarget(st),Xe.push(t.compileAsync(xe,Ce));return t.setRenderTarget(null),Promise.all(Xe)},await ne.warm([[Pe.scene,Pe.casters],[Le.scene,Le.casters]],[[ie,U],...ue.map(_e=>[_e,U]),[E,U],[h,U],[_,U],[I,null],[A,null]]),n||await ne.tune(),ne.later=async()=>{let[_e,Oe]=await(J||j()),Xe=new Set([...Le.scene.children,...Pe.scene.children]);ne.end=Xp({U:K,L:He,mat:de,add:we,far:Pe,cap:Fe,reef:Oe,camp:_e.camp,opt:e}),ne.acts=dm({U:K,L:He,mat:de,add:we,near:Le,far:Pe,tale:$e,cap:Fe,props:{..._e,crabg:N.crabg},maps:{sCol:S,sNrm:w,sLit:R}});let ze=ne.end.set;if(await ne.warm([[Le.scene,Le.casters],[Pe.scene,Pe.casters],[ze.scene,[...ze.casters]]],[[D,null]]),!n&&!Cn)for(let st of[Le.scene,Pe.scene,ze.scene])Ht.push(...st.children.filter(St=>!Xe.has(St)).map(St=>[st,St]))},ne.flush=async()=>{for(;Ht.length;){for(let _e=0;_e<8&&Ht.length;_e++)Rt();await new Promise(_e=>setTimeout(_e))}},ne}var o_=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),Rh={FROM:22,TO:30,END:100,pace:i=>i<8?1.45:i<16?.8:i<22?5.4:i<30?0:i<33?1.8:i<37?1.6:0};var Ii=[[10,.55],[16,.55],[22,.75],[30,.7],[33,.5],[37,.45],[40,.9],[46,1.7],[54,1.15],[60,1.15],[66,1.15],[72,1.15],[78,1.2],[84,1.8],[91,2.2],[100,0]],Ch=Ii.reduce((i,e)=>i+e[1],0)+1,Na=24,mm=i=>{for(let e=0;e<Ii.length-1;e++){if(i<=Ii[e][1])return Re(Ii[e][0],Ii[e+1][0],i/Ii[e][1]);i-=Ii[e][1]}return 100},Ph=i=>{let e=0;for(let t=0;t<Ii.length-1;t++){let[n,s]=Ii[t],r=Ii[t+1][0];if(i<=r)return e+s*Ke((i-n)/(r-n),0,1);e+=s}return e},Ih=[10,24,43.5,50.4,57.8,63.6,70,76,81.5,88.5,94,100],gm=i=>i<8?1.45:i<12?2.6:i<16?1.7:i<22?5.4:0,c_=i=>i<16?9:i<22?6:i<30?14:i<33?2:i<37?3.4:i<40?3:i<46?4.6:i<54?6:9,vm=(i,e,t)=>{let n=e-i;if(Math.abs(n)<1e-4)return e;let s=Math.max(1,Math.abs(n)/14),r=c_(n<0?i-.001:i)*(i>29.9&&i<33?1:s);return i+Ke(n*(1-Math.exp(-t*5)),-r*t,r*t)};function xm(i){let e=i.heapC,t=i.heapX,n=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),s=new Map,r=[],a=!1,c=0,o=!1,l=0,u=!1,d=g=>{let y=g.getBoundingClientRect(),S=Math.ceil(y.width),w=new Int16Array(Math.max(0,S)).fill(-1);if(!S)return null;let R=getComputedStyle(g);if(g.matches(".btn, .chip")){let B=Math.min(y.height/2,parseFloat(R.borderRadius)||0);for(let H=0;H<S;H++){let N=Math.max(0,B-Math.min(H,S-H));w[H]=y.top+B-Math.sqrt(Math.max(0,B*B-N*N)),N>B*.55&&(w[H]=-1)}return{x:Math.round(y.left),out:w,max:7}}n.canvas.width=S,n.canvas.height=Math.ceil(y.height)+8,n.font=`${R.fontWeight} ${R.fontSize} ${R.fontFamily}`,n.letterSpacing=R.letterSpacing;let T=n.measureText("\u041D"),p=document.createRange(),b=document.createTreeWalker(g,4);for(let B;B=b.nextNode();)for(let H of B.data.matchAll(/\S+/g)){p.setStart(B,H.index),p.setEnd(B,H.index+H[0].length);let N=p.getBoundingClientRect();n.fillText(H[0],N.left-y.left,N.top-y.top+(N.height-T.fontBoundingBoxAscent-T.fontBoundingBoxDescent)/2+T.fontBoundingBoxAscent)}let O=n.getImageData(0,0,S,n.canvas.height).data,F=n.canvas.height;for(let B=0;B<S;B++)for(let H=0;H<F;H++)if(O[(H*S+B)*4+3]>120){w[B]=y.top+H;break}return{x:Math.round(y.left),out:w,max:Ke(parseFloat(R.fontSize)*.15,5,13)}},f=g=>{let y=d(g);if(!y)return null;let{out:S,max:w}=y,R=S.length,T=new Float32Array(R),p=y.x*.37+(S[R>>1]||0),b=0,O=new Float32Array(R);for(let F=0;F<R;F++)b=S[F]>0&&(F===0||Math.abs(S[F]-S[F-1])<2)?b+1:0,O[F]=b;b=0;for(let F=R-1;F>=0;F--)b=S[F]>0&&(F===R-1||Math.abs(S[F]-S[F+1])<2)?b+1:0,O[F]=Math.min(O[F],b);for(let F=0;F<R;F++)T[F]=Math.min(O[F]*.62,w*Ke((Nt((F+p)*.031,p)-.3)*1.7,0,1)*(.72+.5*Nt((F+p)*.23,3))+(O[F]>3?.8:0));return{...y,h:T,k:0,to:1}};return{set:g=>{for(let y of s.keys())g.includes(y)||(s.delete(y),a=!0);for(let y of g)if(!s.has(y)){let S=f(y);S&&s.set(y,S),a=!0}},tick:(g,y)=>{c=y,l+=g,(a||r.length)&&(u=!0);for(let S of s.values())y>0&&S.to&&(S.to=Math.max(0,1-y)),Math.abs(S.to-S.k)>.004?(S.k+=(S.to-S.k)*(1-Math.exp(-g*(S.to?5:9))),u=!0):S.k=S.to;if(i.heaps=[...s.values()].some(S=>S.k>.01)||r.length>0,!u){l=0;return}if(!i.heaps&&!o){a=u=!1;return}if(!(l<.028&&!a)){g=Math.min(l,.06),l=0,u=!1,t.clearRect(0,0,innerWidth,innerHeight*1.2),t.fillStyle="#fff";for(let S of s.values())if(S.k>.01){t.beginPath();for(let w=0;w<S.h.length;w++){let R=S.h[w]*S.k;R>.4&&t.rect(S.x+w,S.out[w]-R,1.4,R+2.5)}t.fill()}for(let S=r.length-1;S>=0;S--){let w=r[S];if(w.vy+=1500*g,w.vx*=.985,w.x+=w.vx*g,w.y+=w.vy*g,w.y>innerHeight*1.2){r.splice(S,1);continue}t.fillRect(w.x-w.r,w.y-w.r,w.r*2,w.r*2.4)}i.heapT.needsUpdate=!0,a=!1,o=i.heaps}},drop:g=>{let y=s.get(g);if(!(!y||!y.to)){y.to=0;for(let S=0;S<y.h.length;S+=1)y.h[S]>1.2&&Math.random()<.5&&r.push({x:y.x+S,y:y.out[S]-Math.random()*y.h[S],vx:(Math.random()-.5)*46,vy:-Math.random()*40,r:.9+Math.random()*1.5})}},clear:()=>{s.clear(),r.length=0,a=!0},all:s}}function bm(){let i,e,t={},n=!1,s=0,r=(m,x)=>{let M=i.createBuffer(1,m*i.sampleRate,i.sampleRate),v=M.getChannelData(0),g=0;for(let y=0;y<v.length;y++){let S=Math.random()*2-1;g=x?g*.985+S*.12:S,v[y]=g}return M},a=(m,x,M,v=.7)=>{let g=i.createBufferSource(),y=i.createBiquadFilter(),S=i.createGain();return g.buffer=m,g.loop=!0,g.start(0,Math.random()*2),y.type=x,y.frequency.value=M,y.Q.value=v,S.gain.value=0,g.connect(y).connect(S).connect(e),{f:y,g:S.gain}},c=()=>{i=new AudioContext;let m=i.createBiquadFilter();e=i.createGain(),e.gain.value=0,m.type="lowpass",m.frequency.value=18e3,e.connect(m).connect(i.destination),t.lp=m.frequency;let x=t.white=r(4),M=t.brown=r(5,1);t.surf=a(M,"lowpass",620),t.foam=a(x,"bandpass",2600,.5),t.leaf=a(x,"highpass",5200),t.sand=a(x,"bandpass",6400,.9),t.rain=a(x,"bandpass",3800,.35),t.deep=a(M,"lowpass",180)},o=(m,x,M,v="bandpass",g=0)=>{let y=i.createBufferSource(),S=i.createBiquadFilter(),w=i.createGain(),R=i.currentTime+g;y.buffer=t.white,S.type=v,S.frequency.value=m,S.Q.value=1.2,w.gain.setValueAtTime(M,R),w.gain.exponentialRampToValueAtTime(5e-4,R+x),y.connect(S).connect(w).connect(e),y.start(R,Math.random()*3,x+.05)},l=()=>{let m=i.createOscillator(),x=i.createGain(),M=i.currentTime;m.frequency.setValueAtTime(92,M),m.frequency.exponentialRampToValueAtTime(34,M+.22),x.gain.setValueAtTime(.9,M),x.gain.exponentialRampToValueAtTime(.001,M+.42),m.connect(x).connect(e),m.start(M),m.stop(M+.45),o(900,.35,.5,"lowpass"),o(4200,.9,.16,"bandpass",.05)};return{toggle:()=>(i||c(),n=!n,i.resume(),e.gain.setTargetAtTime(n?.55:0,i.currentTime,.15),n),tick:(m,x,M)=>{let v=m<s,g=s;if(s=m,!n)return;let y=i.currentTime,S=(b,O)=>b.setTargetAtTime(O,y,.12),w=m<8?.8-m*.05:m<30?.28:m<84?.22:m<91?.1:.5,R=.55+.45*Math.sin(x*.62),T=ye(84.6,85.6,m)*(1-ye(90.6,91.4,m)),p=m>22.2&&m<30?.35:1;if(S(t.surf.g,w*(.5+.5*R)),S(t.foam.g,w*.1*R*R),S(t.leaf.g,(m>5&&m<22?.05+.07*Math.max(0,Math.sin(x*.9)):m<84?.012:.004)*p),S(t.sand.g,Ke(M,0,1)*.16),S(t.rain.g,ye(78.6,79.6,m)*(1-ye(82.8,84,m))*.3),S(t.deep.g,T*.9),S(t.lp,T>.3?520:m>22.2&&m<30?2600:18e3),!v){for(let b=12.5;b<16;b+=.32)g<b&&m>=b&&o(1500+Math.random()*2600,.05,.35);g<30.12&&m>=30.12&&m<33&&l(),m>79&&m<83.5&&Math.random()<.25&&o(900+Math.random()*1600,.04,.05),m>91&&Math.random()<.05&&o(1800+Math.random()*2500,.03,.1)}},rest:m=>{i&&n&&e.gain.setTargetAtTime(m?0:.55,i.currentTime,.4)},get on(){return n}}}function ym(i){let s=Math.min(3,devicePixelRatio||1),r=i.getContext("2d"),a=Rn(5),c=[],o=[];i.width=300*s,i.height=144*s;let l=66,u=(v,g)=>{let y=Math.max(0,Math.abs(v-150)-150+37);return Math.hypot(y,g-37)<32};for(let v=0;v<9e3;v++){let g=a()*300,y=a()*74;u(g,y)&&c.push([g,y+l,.9+a()*1.3,["#e9cfa2","#d8b684","#f6ead2","#b98d5c","#6d5138","#f0ddb9"][a()*6|0],74-y+9*Math.abs(g/300-.5)*2+5*(Nt(g*.05,3)-.5)])}c.sort((v,g)=>v[4]-g[4]);let d=0,f=0,m=!0,x=performance.now(),M=v=>{if(!m)return;requestAnimationFrame(M);let g=Math.min(.05,(v-x)/1e3);x=v,f+=(d-f)*(1-Math.exp(-g*10)),r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,300,144);let y=Math.round(c.length*f);for(let w=0;w<y;w++){let R=c[w];r.fillStyle=R[3],r.fillRect(R[0]-R[2]/2,R[1]-R[2]/2,R[2],R[2])}if(f<.985)for(let w=0;w<5;w++)o.push([300/2+(a()-.5)*7,-4,.9+a()*1.1,90+a()*60,(a()-.5)*14]);let S=l+74-5-64*f;for(let w=o.length-1;w>=0;w--){let R=o[w];if(R[3]+=620*g,R[1]+=R[3]*g,R[0]+=R[4]*g,R[1]>S){o.splice(w,1);continue}r.fillStyle=w%5?"#d8b684":"#8a6a49",r.fillRect(R[0],R[1],R[2],R[2]*1.7)}r.strokeStyle="#1d140b",r.lineWidth=2.5,r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.save(),r.beginPath(),r.rect(0,0,300,144),r.rect(300/2-13,l-3,26,8),r.clip("evenodd"),r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.stroke(),r.restore()};return requestAnimationFrame(M),{set:v=>{d=v},get full(){return f>.97},stop:()=>{m=!1}}}var Kn=document.documentElement,Nn=i=>document.querySelector(i),Ua=i=>[...document.querySelectorAll(i)],_m=()=>location.hash.match(/^#t-([\d.]+)/),Ps=(i,e)=>{try{return e===void 0?sessionStorage.getItem(i):(sessionStorage.setItem(i,e),e)}catch{return null}},Sm=Ps("atoll-live"),l_=!Sm&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ir=Nn("#film"),Di=Nn("#hero"),Zc=matchMedia("(pointer: coarse)").matches;history.scrollRestoration="manual";var Li=Kn.classList.contains("inner")?document.body:document.scrollingElement,Oa=Ua("[data-p]").map(i=>{let[e,t]=i.dataset.p.split(",").map(Number);return{el:i,a:e,b:t,on:null,heap:Ua("[data-heap]").filter(n=>i.contains(n))}}),Ba=(i,e=0)=>{if(Kn.dataset.why)return;Kn.dataset.why=i,Kn.classList.add("still"),location.hash.includes("fps")&&(Nn("#fps").hidden=!1,Nn("#fps").textContent="\u0431\u0435\u0437 3D: "+i),Kn.classList.remove("wet","dark","grab","held"),Di.style.height="";let t=Oa.map(({el:s},r)=>{let a=r?document.createElement("div"):Nn(".shot"),c=r?"s"+r:"still";return s.inert=!1,r&&(a.className="shot",a.append(s),Di.append(a)),a.insertAdjacentHTML("afterbegin",`<picture aria-hidden="true"><source media="(max-aspect-ratio: 1/1)" srcset="${c}-ph.webp"><img ${r?'loading="lazy"':""} decoding="async" src="${c}-pc.webp" alt=""></picture>`),a}),n=()=>Kn.classList.toggle("dark",t.some((s,r)=>{let a=s.getBoundingClientRect();return r>6&&a.top<36&&a.bottom>36}));if(addEventListener("scroll",n,{passive:!0,capture:!0}),n(),i!=="webgl2"&&Ps("atoll-live","1")){let s=document.createElement("button");s.type="button",s.className="alive",s.textContent="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0435\u0439",s.onclick=()=>{Ps("atoll-live","1"),location.reload()},Nn(".say").append(s),Ps("atoll-live","")}e>47&&t[Oa.findLastIndex(s=>s.a<=e)].scrollIntoView()},Lh=bm(),Mm=Nn("#snd");Mm.onclick=()=>{let i=Lh.toggle();Mm.setAttribute("aria-pressed",i)};if(l_)Ba("calm");else if(!document.createElement("canvas").getContext("webgl2"))Ba("webgl2");else{let i=location.hash.match(/&q([1-4])/)||void 0;Di.style.height=Ch*100+"vh";let e=ym(Nn("#load canvas"));pm(Ir,{progress:e.set,level:i&&i[1]-1}).then(t=>u_(t,e)).catch(t=>{console.error(t),Ba("error")})}async function u_(i,e){let t=0,n=0,s=0,r=!0,a=0,c=0,o=0,l=i.levels-1,u=-1,d=!1,f=0,m=!1,x=Nn("#fps"),M={gap:[],s:0,code:0},v=xm(i.pane),g=Nn("header .btn"),y=Nn("#labels"),S=Nn(".shot"),w=()=>(Di.offsetHeight-S.offsetHeight)/(Ch-1),R=()=>{let P=_m();return P?Ke(+P[1],0,100):mm(Math.max(0,Li.scrollTop-Di.offsetTop)/w())},T=P=>Li.scrollTo({top:Di.offsetTop+Ph(P)*w(),behavior:"instant"}),p=_m(),[b=0,O=0]=(Ps("atoll-back")||"").split(" ").map(Number);p?s=+p[1]:O>Na?(T(O),s=O,Ps("atoll-back",`${b} 0`)):Li.scrollTop<innerHeight*.5?(T(Na),d=!0):s=R();let F=()=>{d&&s<19.4&&(s=19.4)};addEventListener("wheel",F,{passive:!0}),addEventListener("touchmove",F,{passive:!0}),addEventListener("keydown",P=>{["Escape"," ","ArrowDown","PageDown","End","Enter"].includes(P.key)&&F()}),addEventListener("click",P=>{P.target.closest("a, button")||F()});let B=null,H=!1,N=0,k=0,j=0,J=P=>Di.offsetTop+Ph(P)*w(),Q=P=>{if(j=0,p||!r)return;let G=J(100),te=Ih.findLast(ue=>ue<s-.6)??10,ie=Ih.find(ue=>ue>s+.6);B=Li.scrollTop>G+40?{src:P,a:100}:d?{src:P,a:10,b:Na}:{src:P,a:te,b:ie},B.lo=J(B.a),B.hi=B.b?J(B.b):1e9},se=()=>{if(!B||!r)return;let P=Ke(Li.scrollTop,B.lo,B.hi);Math.abs(P-Li.scrollTop)<1.5||(Li.scrollTo({top:P,behavior:"instant"}),B.src==="touch"&&!H&&!Li.style.overflowY&&(Li.style.overflowY="hidden",setTimeout(()=>{Li.style.overflowY=""},90)))},K=P=>{if(B){if(se(),!H&&P-N>450){B=null;return}B.src==="wheel"&&(Math.abs(s-B.a)<.2||Math.abs(s-B.b)<.2)&&(j||=P,P-j>350&&Q("wheel"))}};addEventListener("touchstart",()=>{H=!0,N=performance.now(),Q("touch")},{passive:!0});for(let P of["touchend","touchcancel"])addEventListener(P,G=>{H=G.touches.length>0,N=performance.now()},{passive:!0});addEventListener("wheel",P=>{if(P.ctrlKey)return;let G=performance.now();(!B||G-k>250)&&Q("wheel"),k=N=G},{passive:!0}),addEventListener("keydown",()=>{B=null}),addEventListener("scroll",()=>{N=performance.now(),se()},{passive:!0,capture:!0});let le={pc:[["pet",-6.2,4.3,-7.4,5.9,-1],["clock",-.2,4.3,.5,5.9,1],["weather",6.2,4.3,7,5.9,1],["music",.8,-4.3,1.8,-5.9,1]],ph:[["pet",-4.4,7.4,-3.9,8.7,1],["clock",2,7.4,2.6,8.7,1],["weather",6.3,2,7,-8.8,-1],["music",-4.2,-7.4,-3.6,-8.8,1]]},ve=new ce,de=Nn("#labels svg"),we=Object.fromEntries(Ua("#labels span").map(P=>[P.dataset.k,P])),oe=Object.fromEntries(Ua("#labels path").map(P=>[P.dataset.k,P])),xe=P=>{let G=P>49.1&&P<53.8;if(y.classList.toggle("on",G),!G)return;let te=innerWidth,ie=S.clientHeight,ue=(E,h)=>(ve.set(E,h,0).applyMatrix4(i.cap.C.uCap.value).project(i.cam),[(ve.x+1)/2*te,(1-ve.y)/2*ie]);de.setAttribute("viewBox",`0 0 ${te} ${ie}`);for(let[E,h,_,I,A,D]of le[te<ie?"ph":"pc"]){let[V,z]=ue(h,_),[U,Y]=ue(I,A),ee=we[E].offsetWidth,L=D<0?U-ee-20:U+20;oe[E].setAttribute("d",`M${V} ${z}L${U} ${Y}h${D*14}`),we[E].style.transform=`translate(${L}px,${Y}px) translateY(-50%)`}},Me=new ha,Ce=P=>{let G=Ir.getBoundingClientRect();ve.set((P.clientX-G.left)/G.width*2-1,1-(P.clientY-G.top)/G.height*2,.5);let te=i.cam.position.clone();return ve.unproject(i.cam),Me.ray.origin.copy(te),Me.ray.direction.copy(ve.sub(te).normalize()),Me.ray},Se=()=>i.cap.body.visible&&s>46.2,De=null,He=null,Le=(P,G)=>{He&&s>38.4&&s<46.7&&i.pane.on&&(i.pane.brush.push([He[0],He[1],P,G,Zc?30:34]),i.pane.brush.length>40&&i.pane.brush.shift(),f=1),He=[P,G]};S.addEventListener("pointerdown",P=>{if(P.target.closest("a, button"))return;if(He=[P.clientX,P.clientY],i.end?.tap(Ce(P),s)){navigator.vibrate?.(12);return}if(!Se())return;let G=i.cap.hit(Ce(P));G&&(i.cap.grab(G),De=P.pointerId,Kn.classList.add("held"),P.pointerType==="mouse"&&P.preventDefault())}),addEventListener("pointermove",P=>{let G=P.pointerType==="mouse";if(G&&(i.mouse.tx=P.clientX/innerWidth*2-1,i.mouse.ty=P.clientY/innerHeight*2-1),De===P.pointerId){let te=i.cap.hit(Ce(P),!0);te&&i.cap.move(te)}else G&&(Le(P.clientX,P.clientY),Se()?Kn.classList.toggle("grab",!!i.cap.hit(Ce(P))):Kn.classList.remove("grab"))},{passive:!0});for(let P of["pointerup","pointercancel"])addEventListener(P,G=>{De===G.pointerId&&(De=null,i.cap.drop(t),Kn.classList.remove("held"))});S.addEventListener("touchmove",P=>{if(De!==null)P.preventDefault();else{let G=P.touches[0];Le(G.clientX,G.clientY)}},{passive:!1}),addEventListener("touchend",()=>{He=null},{passive:!0}),addEventListener("deviceorientation",P=>{P.gamma!=null&&Zc&&(i.mouse.tx=Ke(P.gamma/28,-1,1),i.mouse.ty=Ke((P.beta-45)/40,-1,1),i.tilt=i.mouse.tx)},{passive:!0});for(let P of Oa)for(let G of P.heap)for(let te of["pointerenter","pointerdown","focus"])G.addEventListener(te,()=>v.drop(G));g.addEventListener("pointerenter",()=>v.drop(g));let Pe=Nn("#mark"),[$e,Fe]=Pe.children,ot=P=>{let G=P>98&&i.end;if(Pe.classList.toggle("on",!!G),!G)return;let te=innerWidth,ie=S.clientHeight,ue=i.end.ring(P,te,ie),E=ye(98.6,99.7,P),h=ue.w*Re(1,.8,E),_=Re(ue.h,h*67/155,E),I=h*14/155,A=(D,V)=>{for(let z in V)D.setAttribute(z,V[z])};Pe.setAttribute("viewBox",`0 0 ${te} ${ie}`),A($e,{x:ue.x-h/2+I/2,y:ue.y-_/2+I/2,width:h-I,height:_-I,rx:(_-I)/2,"stroke-width":I*Re(.45,1,E),fill:`rgba(6,17,28,${ye(99.2,99.7,P)})`}),A(Fe,{cx:Re(ue.fx,ue.x-h*27/155,E),cy:ue.y,r:h*14/155*Re(.25,1,E)}),Pe.style.opacity=ye(98.1,99,P),Ir.style.opacity=1-.72*ye(98.7,99.8,P)},je=P=>{let G=[];for(let te of Oa){let ie=P>=te.a&&P<te.b;ie!==te.on&&(te.on=ie,te.el.classList.toggle("on",ie),te.el.inert=!ie),ie&&P>45&&P<84&&G.push(...te.heap)}P>43&&P<84&&G.push(g),v.set(G),xe(P),Kn.classList.toggle("dark",P>85.9),Kn.classList.toggle("wet",P>79&&P<84),ot(P)},Pt={hit:!1},ct=(P,G)=>{v.tick(P,ye(79,81.5,s)),i.cap.step(P),i.end?.tick(P),i.frame(s,t,G===void 0?{}:{dp:G}),je(s);let te=s>39&&s<46.7&&i.pane.on?.5:0;f+=(Math.max(te,s>37&&s<38.6?1:0)-f)*Math.min(1,P*4),Lh.tick(s,t,f);let ie=s>30.12&&s<33;ie&&!Pt.hit&&G>0&&navigator.vibrate?.(28),Pt.hit=ie},it=P=>{if(!r)return;requestAnimationFrame(it);let G=(P-n)/1e3,te=Math.min(.1,G);if(n=P,document.hidden)return;K(P);let ie=Di.getBoundingClientRect().bottom<0;if(ie!==m&&(m=ie,Lh.rest(ie)),ie){d=!1,s=R();return}t+=te;let ue=s,E=performance.now();u>=0&&(i.setLevel(u),u=-1),d?(s+=gm(s)*te,s>=22&&(d=!1,s=22)):s=vm(s,R(),te);let h=i.mouse;h.x+=(h.tx-h.x)*(1-Math.exp(-te*3)),h.y+=(h.ty-h.y)*(1-Math.exp(-te*3)),ct(te,s-ue),M.gap.push(G),M.s+=G,M.code+=performance.now()-E,M.s>.8&&Et()},Et=()=>{let P=M.gap.sort((E,h)=>E-h),G=P.length,te=1/P[G>>1],ie=i.gpu||0,ue=i.level;location.hash.includes("fps")&&(x.hidden=!1,x.textContent=`${(G/M.s).toFixed(0)} \u043A/\u0441, \u0445\u0443\u0434\u0448\u0438\u0439 \u043A\u0430\u0434\u0440 ${(P[G-1]*1e3).toFixed(0)} \u043C\u0441, \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 ${ie?ie.toFixed(1)+" \u043C\u0441":"\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"}, \u043A\u043E\u0434 ${(M.code/G).toFixed(1)} \u043C\u0441, ${(i.tris/1e6).toFixed(1)} \u043C\u043B\u043D \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432, ${Ir.width}\xD7${Ir.height}, \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E ${ue+1} \u0438\u0437 ${i.levels}, p ${s.toFixed(1)}`),M.gap=[],M.s=M.code=0,c++,a=te<47&&!(ie&&ie<8&&te>25)?a+1:0,o=!Zc&&ie&&ue<l&&ie*i.cost(ue+1)/i.cost(ue)<7.5?o+1:0,!(c<4)&&(a>=3?(a=c=0,ue?(u=ue-1,l=u):te<20&&!Sm&&!location.hash.includes("fps")&&(r=!1,Ba("slow",s))):o>=4&&(o=c=0,u=ue+1))};document.addEventListener("visibilitychange",()=>{n=performance.now()});let ht=innerWidth,_t=innerHeight;addEventListener("resize",()=>{(innerWidth!==ht||Math.abs(innerHeight-_t)>130)&&(ht=innerWidth,_t=innerHeight,i.size(ht,S.clientHeight),v.clear())});let Ct=()=>{Date.now()-b<6e4||!Ps("atoll-back",`${Date.now()} ${s.toFixed(1)}`)?Ba("lost",s):location.reload()};Ir.addEventListener("webglcontextlost",P=>{P.preventDefault(),r&&(r=!1,document.hidden?document.addEventListener("visibilitychange",Ct,{once:!0}):Ct())}),Ua('a[href^="#"]').forEach(P=>P.addEventListener("click",G=>{let te=Nn(P.getAttribute("href"));te&&(G.preventDefault(),B=null,te===Di||te.contains(Di)?T(Na):te.scrollIntoView({behavior:"smooth"}))}));let Z=i.later().catch(P=>console.error(P));p?await Z:Zc||(await Promise.race([Z,new Promise(P=>setTimeout(P,4e3))]),await i.flush()),window.__film=Object.assign(i,{stop:()=>{r=!1},step:ct,dress:je,hp:v,caps:Oa}),Object.defineProperty(i,"p",{get:()=>s,set:P=>{s=P}}),i.frame(s,0),je(s);let Ye=()=>{Kn.classList.add("ready"),p||document.getElementById(location.hash.slice(1))?.scrollIntoView(),setTimeout(()=>e.stop(),700),location.hash.includes("stop")||requestAnimationFrame(P=>{n=P,it(P)})},Te=()=>e.full||p?Ye():requestAnimationFrame(Te);e.set(1),Te()}})();
