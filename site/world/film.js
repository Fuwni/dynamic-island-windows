/* three.js, MIT, threejs.org */
(()=>{var Af=0,Ol=1,Ef=2;var fa=1,Rf=2,fr=3,Kn=0,pn=1,xt=2,Ss=0,dr=1,Bl=2,zl=3,kl=4,ws=5;var Ts=100,Cf=101,Pf=102,If=103,Lf=104,Df=200,qo=201,Ff=202,Nf=203,Gl=204,da=205,Uf=206,Of=207,Bf=208,zf=209,kf=210,Gf=211,Vf=212,Hf=213,qf=214,yo=0,_o=1,Mo=2,mi=3,So=4,wo=5,To=6,Ao=7,Vl=0,Wf=1,Xf=2,jn=0,Hl=1,ql=2,Wl=3,Xl=4,Kl=5,jl=6,Yl=7,wl="attached",Kf="detached",Jl=300,Yi=301,os=302,pa=303,ma=304,hn=1e3,fn=1001,Ks=1002,Ft=1003,pr=1004;var ga=1005;var Ct=1006,Wo=1007;var nn=1008;var mn=1009,Zl=1010,$l=1011,mr=1012,Xo=1013,Nn=1014,$t=1015,Qt=1016,Ko=1017,jo=1018,As=1020,Ql=35902,eu=35899,tu=1021,nu=1022,_n=1023,gi=1026,Si=1027,gr=1028,Yo=1029,wi=1030,Jo=1031;var Zo=1033,va=33776,xa=33777,ba=33778,ya=33779,$o=35840,Qo=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,_a=37490,oc=37491,cc=37808,lc=37809,uc=37810,hc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,vc=37817,xc=37818,bc=37819,yc=37820,_c=37821,Mc=36492,Sc=36494,wc=36495,Tc=36283,Ac=36284,Ma=36285,Ec=36286;var xs=2300,bs=2301,xo=2302,Tl=2303,Al=2400,El=2401,Rl=2402,jf=2500;var iu=0,Sa=1,vr=2,Yf=3200;var Rc=0,Jf=1,on="",rn="srgb",dn="srgb-linear",qr="linear",Lt="srgb";var bo=7680;var Zf=519,$f=512,Qf=513,ed=514,wa=515,td=516,nd=517,su=518,ru=519,au=35044,ou=35048;var cu="300 es",qn=2e3,js=2001;function Am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Em.Float16Array=Float16Array);function Rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=Ys("canvas");return i.style.display="block",i}var Fh={},Js=null;function Wr(...i){let e="THREE."+i.shift();Js?Js("log",e,...i):console.log(e,...i)}function sd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=sd(i);let e="THREE."+i.shift();if(Js)Js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=sd(i);let e="THREE."+i.shift();if(Js)Js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wn(...i){let e=i.join(" ");e in Fh||(Fh[e]=!0,et(...i))}function rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ad={[yo]:yo,[Mo]:To,[So]:So,[mi]:wo,[_o]:_o,[To]:Mo,[Ao]:Ao,[wo]:mi},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,Vr=Math.PI/180,ys=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function lu(i,e){return(i%e+e)%e}function Cm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pm(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function Im(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function Lm(i,e=1){return e-Math.abs(lu(i,e*2)-e)}function Dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Um(i,e){return i+Math.random()*(e-i)}function Om(i){return i*(.5-Math.random())}function Bm(i){i!==void 0&&(Nh=i);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(i){return i*Vr}function km(i){return i*ys}function Gm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hm(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(c*u,o*d,o*f,c*l);break;case"YZY":i.set(o*f,c*u,o*d,c*l);break;case"ZXZ":i.set(o*d,o*f,c*u,c*l);break;case"XZX":i.set(c*u,o*x,o*m,c*l);break;case"YXY":i.set(o*m,c*u,o*x,c*l);break;case"ZYZ":i.set(o*x,o*m,c*u,c*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pc={DEG2RAD:Vr,RAD2DEG:ys,generateUUID:Ti,clamp:Mt,euclideanModulo:lu,mapLinear:Cm,inverseLerp:Pm,lerp:Hr,damp:Im,pingpong:Lm,smoothstep:Dm,smootherstep:Fm,randInt:Nm,randFloat:Um,randFloatSpread:Om,seededRandom:Bm,degToRad:zm,radToDeg:km,isPowerOfTwo:Gm,ceilPowerOfTwo:Vm,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:Hm,normalize:hu,denormalize:uu},tt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],w=r[a+3];if(d!==w||o!==f||l!==m||u!==x){let v=o*f+l*m+u*x+d*w;v<0&&(f=-f,m=-m,x=-x,w=-w,v=-v);let g=1-c;if(v<.9995){let b=Math.acos(v),E=Math.sin(b);g=Math.sin(g*b)/E,c=Math.sin(c*b)/E,o=o*g+f*c,l=l*g+m*c,u=u*g+x*c,d=d*g+w*c}else{o=o*g+f*c,l=l*g+m*c,u=u*g+x*c,d=d*g+w*c;let b=1/Math.sqrt(o*o+l*l+u*u+d*d);o*=b,l*=b,u*=b,d*=b}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return e[t]=c*x+u*d+o*m-l*f,e[t+1]=o*x+u*f+l*d-c*m,e[t+2]=l*x+u*m+c*f-o*d,e[t+3]=u*x-c*d-o*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),d=c(r/2),f=o(n/2),m=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"YXZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"ZXY":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"ZYX":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"YZX":this._x=f*u*d+l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d-f*m*x;break;case"XZY":this._x=f*u*d-l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d+f*m*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],d=t[10],f=n+c+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-o)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>c&&n>d){let m=2*Math.sqrt(1+n-c-d);this._w=(u-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(c>d){let m=2*Math.sqrt(1+c-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+u)/m}else{let m=2*Math.sqrt(1+d-n-c);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(o+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ue=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),d=2*(r*n-a*t);return this.x=t+o*l+a*d-c*u,this.y=n+o*u+c*l-r*d,this.z=s+o*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new ue,Uh=new vt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],d=n[7],f=n[2],m=n[5],x=n[8],w=s[0],v=s[3],g=s[6],b=s[1],E=s[4],A=s[7],P=s[2],R=s[5],p=s[8];return r[0]=a*w+c*b+o*P,r[3]=a*v+c*E+o*R,r[6]=a*g+c*A+o*p,r[1]=l*w+u*b+d*P,r[4]=l*v+u*E+d*R,r[7]=l*g+u*A+d*p,r[2]=f*w+m*b+x*P,r[5]=f*v+m*E+x*R,r[8]=f*g+m*A+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=u*a-c*l,f=c*o-u*r,m=l*r-a*o,x=t*d+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=d*w,e[1]=(s*l-u*n)*w,e[2]=(c*n-s*a)*w,e[3]=f*w,e[4]=(u*t-s*o)*w,e[5]=(s*r-c*t)*w,e[6]=m*w,e[7]=(n*o-l*t)*w,e[8]=(a*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new at,Oh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===on?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var _t=qm();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Ys("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wm=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(el(s[a].image)):r.push(el(s[a]))}else r=el(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Xm=0,tl=new ue,Zt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fn,s=fn,r=Ct,a=nn,c=_n,o=mn,l=i.DEFAULT_ANISOTROPY,u=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ti(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Jl;Zt.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],d=o[8],f=o[1],m=o[5],x=o[9],w=o[2],v=o[6],g=o[10];if(Math.abs(u-f)<.01&&Math.abs(d-w)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+w)<.1&&Math.abs(x+v)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,A=(m+1)/2,P=(g+1)/2,R=(u+f)/4,p=(d+w)/4,_=(x+v)/4;return E>A&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=p/n):A>P?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=R/s,r=_/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=_/r),this.set(n,s,r,t),this}let b=Math.sqrt((v-x)*(v-x)+(d-w)*(d-w)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(v-x)/b,this.y=(d-w)/b,this.z=(f-u)/b,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ke(0,0,e,t),this.scissorTest=!1,this.viewport=new ke(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,d,f,m,x,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,d,f,m,x,w,v)}set(e,t,n,s,r,a,c,o,l,u,d,f,m,x,w,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=o,g[2]=l,g[6]=u,g[10]=d,g[14]=f,g[3]=m,g[7]=x,g[11]=w,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*d,x=c*u,w=c*d;t[0]=o*u,t[4]=-o*d,t[8]=l,t[1]=m+x*l,t[5]=f-w*l,t[9]=-c*o,t[2]=w-f*l,t[6]=x+m*l,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,m=o*d,x=l*u,w=l*d;t[0]=f+w*c,t[4]=x*c-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-c,t[2]=m*c-x,t[6]=w+f*c,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,m=o*d,x=l*u,w=l*d;t[0]=f-w*c,t[4]=-a*d,t[8]=x+m*c,t[1]=m+x*c,t[5]=a*u,t[9]=w-f*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,m=a*d,x=c*u,w=c*d;t[0]=o*u,t[4]=x*l-m,t[8]=f*l+w,t[1]=o*d,t[5]=w*l+f,t[9]=m*l-x,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,m=a*l,x=c*o,w=c*l;t[0]=o*u,t[4]=w-f*d,t[8]=x*d+m,t[1]=d,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=m*d+x,t[10]=f-w*d}else if(e.order==="XZY"){let f=a*o,m=a*l,x=c*o,w=c*l;t[0]=o*u,t[4]=-d,t[8]=l*u,t[1]=f*d+w,t[5]=a*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=c*u,t[10]=w*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,jm)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),es.crossVectors(n,Un),es.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),es.crossVectors(n,Un)),es.normalize(),Ga.crossVectors(Un,es),s[0]=es.x,s[4]=Ga.x,s[8]=Un.x,s[1]=es.y,s[5]=Ga.y,s[9]=Un.y,s[2]=es.z,s[6]=Ga.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],d=n[5],f=n[9],m=n[13],x=n[2],w=n[6],v=n[10],g=n[14],b=n[3],E=n[7],A=n[11],P=n[15],R=s[0],p=s[4],_=s[8],U=s[12],I=s[1],z=s[5],H=s[9],F=s[13],B=s[2],Y=s[6],Z=s[10],$=s[14],se=s[3],te=s[7],le=s[11],Se=s[15];return r[0]=a*R+c*I+o*B+l*se,r[4]=a*p+c*z+o*Y+l*te,r[8]=a*_+c*H+o*Z+l*le,r[12]=a*U+c*F+o*$+l*Se,r[1]=u*R+d*I+f*B+m*se,r[5]=u*p+d*z+f*Y+m*te,r[9]=u*_+d*H+f*Z+m*le,r[13]=u*U+d*F+f*$+m*Se,r[2]=x*R+w*I+v*B+g*se,r[6]=x*p+w*z+v*Y+g*te,r[10]=x*_+w*H+v*Z+g*le,r[14]=x*U+w*F+v*$+g*Se,r[3]=b*R+E*I+A*B+P*se,r[7]=b*p+E*z+A*Y+P*te,r[11]=b*_+E*H+A*Z+P*le,r[15]=b*U+E*F+A*$+P*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],d=e[6],f=e[10],m=e[14],x=e[3],w=e[7],v=e[11],g=e[15],b=o*m-l*f,E=c*m-l*d,A=c*f-o*d,P=a*m-l*u,R=a*f-o*u,p=a*d-c*u;return t*(w*b-v*E+g*A)-n*(x*b-v*P+g*R)+s*(x*E-w*P+g*p)-r*(x*A-w*R+v*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=e[9],f=e[10],m=e[11],x=e[12],w=e[13],v=e[14],g=e[15],b=t*c-n*a,E=t*o-s*a,A=t*l-r*a,P=n*o-s*c,R=n*l-r*c,p=s*l-r*o,_=u*w-d*x,U=u*v-f*x,I=u*g-m*x,z=d*v-f*w,H=d*g-m*w,F=f*g-m*v,B=b*F-E*H+A*z+P*I-R*U+p*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/B;return e[0]=(c*F-o*H+l*z)*Y,e[1]=(s*H-n*F-r*z)*Y,e[2]=(w*p-v*R+g*P)*Y,e[3]=(f*R-d*p-m*P)*Y,e[4]=(o*I-a*F-l*U)*Y,e[5]=(t*F-s*I+r*U)*Y,e[6]=(v*A-x*p-g*E)*Y,e[7]=(u*p-f*A+m*E)*Y,e[8]=(a*H-c*I+l*_)*Y,e[9]=(n*I-t*H-r*_)*Y,e[10]=(x*R-w*A+g*b)*Y,e[11]=(d*A-u*R-m*b)*Y,e[12]=(c*U-a*z-o*_)*Y,e[13]=(t*z-n*U+s*_)*Y,e[14]=(w*E-x*P-v*b)*Y,e[15]=(u*P-d*E+f*b)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,d=c+c,f=r*l,m=r*u,x=r*d,w=a*u,v=a*d,g=c*d,b=o*l,E=o*u,A=o*d,P=n.x,R=n.y,p=n.z;return s[0]=(1-(w+g))*P,s[1]=(m+A)*P,s[2]=(x-E)*P,s[3]=0,s[4]=(m-A)*R,s[5]=(1-(f+g))*R,s[6]=(v+b)*R,s[7]=0,s[8]=(x+E)*p,s[9]=(v-b)*p,s[10]=(1-(f+w))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),c=Ds.set(s[4],s[5],s[6]).length(),o=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let l=1/a,u=1/c,d=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=qn,o=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),x,w;if(o)x=r/(a-r),w=a*r/(a-r);else if(c===qn)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(c===js)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=qn,o=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),x,w;if(o)x=1/(a-r),w=a/(a-r);else if(c===qn)x=-2/(a-r),w=-(a+r)/(a-r);else if(c===js)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new ue,ei=new Ve,Km=new ue(0,0,0),jm=new ue(1,1,1),es=new ue,Ga=new ue,Un=new ue,zh=new Ve,kh=new vt,Vt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,Gh=new ue,Fs=new vt,Ni=new Ve,Va=new ue,Lr=new ue,Jm=new ue,Zm=new vt,Vh=new ue(1,0,0),Hh=new ue(0,1,0),qh=new ue(0,0,1),Wh={type:"added"},$m={type:"removed"},Ns={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,sl=!0,Kt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ue,t=new Vt,n=new vt,s=new ue(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new at}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Va.copy(e):Va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Lr,Va,this.up):Ni.lookAt(Va,Lr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let d=o[l];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=e}};Kt.DEFAULT_UP=new ue(0,1,0);var ri=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let w of e.hand.values()){let v=t.getJointPose(w,n),g=this._getHandJoint(l,w);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ds={h:0,s:0,l:0};function rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=lu(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return _t.workingToColorSpace(bn.copy(this),e),Math.round(Mt(bn.r*255,0,255))*65536+Math.round(Mt(bn.g*255,0,255))*256+Math.round(Mt(bn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let d=a-c;switch(l=u<=.5?d/(a+c):d/(2-a-c),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=rn){_t.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(ds),ti.s===0&&(ti.h=ds.h),ds.s===0&&(ds.h=ti.h);let n=Hr(ti.h,ds.h,t),s=Hr(ti.s,ds.s,t),r=Hr(ti.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ut;ut.NAMES=od;var ai=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new ue,Ui=new ue,al=new ue,Oi=new ue,Us=new ue,Os=new ue,Xh=new ue,ol=new ue,cl=new ue,ll=new ue,ul=new ke,hl=new ke,fl=new ke,Kr=class i{constructor(e=new ue,t=new ue,n=new ue){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ui.subVectors(n,t),al.subVectors(e,t);let a=ni.dot(ni),c=ni.dot(Ui),o=ni.dot(al),l=Ui.dot(Ui),u=Ui.dot(al),d=a*l-c*c;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*o-c*u)*f,x=(a*u-c*o)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,Oi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Oi.x),o.addScaledVector(a,Oi.y),o.addScaledVector(c,Oi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return ul.setScalar(0),hl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ui.subVectors(e,t),ni.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ni.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;Us.subVectors(s,n),Os.subVectors(r,n),ol.subVectors(e,n);let o=Us.dot(ol),l=Os.dot(ol);if(o<=0&&l<=0)return t.copy(n);cl.subVectors(e,s);let u=Us.dot(cl),d=Os.dot(cl);if(u>=0&&d<=u)return t.copy(s);let f=o*d-u*l;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Us,a);ll.subVectors(e,r);let m=Us.dot(ll),x=Os.dot(ll);if(x>=0&&m<=x)return t.copy(r);let w=m*l-o*x;if(w<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(Os,c);let v=u*x-m*d;if(v<=0&&d-u>=0&&m-x>=0)return Xh.subVectors(r,s),c=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(Xh,c);let g=1/(v+w+f);return a=w*g,c=f*g,t.copy(n).addScaledVector(Us,a).addScaledVector(Os,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Dr),qa.subVectors(this.max,Dr),Bs.subVectors(e.a,Dr),zs.subVectors(e.b,Dr),ks.subVectors(e.c,Dr),!dl(e0,Bs,zs,ks,qa)))return!1;ts.subVectors(zs,Bs),ns.subVectors(ks,zs),ps.subVectors(Bs,ks);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ps.z,ps.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ps.z,0,-ps.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ps.y,ps.x,0];return dl(t,Bs,zs,ks,qa)?(Wa.crossVectors(ts,ns),t=[Wa.x,Wa.y,Wa.z],dl(t,Bs,zs,ks,qa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],ii=new ue,Ha=new Bn,Bs=new ue,zs=new ue,ks=new ue,ts=new ue,ns=new ue,ps=new ue,Dr=new ue,qa=new ue,Wa=new ue,ms=new ue,e0=[1,0,0,0,1,0,0,0,1];function dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let c=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),o=e.dot(ms),l=t.dot(ms),u=n.dot(ms);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var tn=new ue,Xa=new tt,t0=0,mt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=$t,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.array)}};var er=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},n0=new Bn,Fr=new ue,pl=new ue,yn=class{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):n0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(pl)),this.expandByPoint(Fr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i0=0,Hn=new Ve,ml=new Kt,Gs=new ue,On=new Bn,Nr=new Bn,fi=new ue,Ka=new ue,ja=new ue,bt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Am(e)?tr:er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,On.min),ja.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Nr.setFromBufferAttribute(c),this.morphTargetsRelative?(Ka.addVectors(On.min,Nr.min),ja.addVectors(On.max,Nr.max),On.expandByPoint(Ka),On.expandByPoint(ja)):(On.expandByPoint(Nr.min),On.expandByPoint(Nr.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)fi.fromBufferAttribute(c,l),o&&(Gs.fromBufferAttribute(e,l),fi.add(Gs)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)c[U]=new ue,o[U]=new ue;let u=new ue,d=new ue,f=new ue,m=new tt,x=new tt,w=new tt,v=new ue,g=new ue;function b(U,I,z){l[U]=l[I]=l[z]=1,u.fromBufferAttribute(n,U),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,z),m.fromBufferAttribute(r,U),x.fromBufferAttribute(r,I),w.fromBufferAttribute(r,z),d.sub(u),f.sub(u),x.sub(m),w.sub(m);let H=1/(x.x*w.y-w.x*x.y);isFinite(H)&&(v.copy(d).multiplyScalar(w.y).addScaledVector(f,-x.y).multiplyScalar(H),g.copy(f).multiplyScalar(x.x).addScaledVector(d,-w.x).multiplyScalar(H),c[U].add(v),c[I].add(v),c[z].add(v),o[U].add(g),o[I].add(g),o[z].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,I=E.length;U<I;++U){let z=E[U],H=z.start,F=z.count;for(let B=H,Y=Math.min(e.count,H+F);B<Y;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let A=new ue,P=new ue,R=new ue,p=new ue;function _(U){R.fromBufferAttribute(s,U),p.copy(R);let I=c[U];A.copy(I),A.sub(R.multiplyScalar(R.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),P.crossVectors(p,I);let H=P.dot(o[U])<0?-1:1;a.setXYZW(U,A.x,A.y,A.z,H)}for(let U=0,I=n.count;U<I;++U)l[U]&&_(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new ue,r=new ue,a=new ue,c=new ue,o=new ue,l=new ue,u=new ue,d=new ue;if(e)for(let f=0,m=e.count;f<m;f+=3){let x=e.getX(f+0),w=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,v),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),c.fromBufferAttribute(n,x),o.fromBufferAttribute(n,w),l.fromBufferAttribute(n,v),c.add(u),o.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(w,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,d=c.normalized,f=new l.constructor(o.length*u),m=0,x=0;for(let w=0,v=o.length;w<v;w++){c.isInterleavedBufferAttribute?m=o[w]*c.data.stride+c.offset:m=o[w]*u;for(let g=0;g<u;g++)f[x++]=l[m++]}return new mt(f,u,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,d=l.length;u<d;u++){let f=l[u],m=e(f,n);o.push(m)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new ue,ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hu(e,this.data.array)}},gl=new ue,s0=new ue,r0=new at,si=class{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gl.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),s=this.coplanarPoint(gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},a0=0,Ln=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=dr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=da,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new ue,vl=new ue,Ya=new ue,Ja=new ue,rs=class{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ya),c=Ja.dot(this.direction),o=-Ja.dot(Ya),l=Ja.lengthSq(),u=Math.abs(1-a*a),d,f,m,x;if(u>0)if(d=a*o-c,f=a*c-o,x=r*u,d>=0)if(f>=-x)if(f<=x){let w=1/u;d*=w,f*=w,m=d*(d+a*f+2*c)+f*(a*d+f+2*o)+l}else f=r,d=Math.max(0,-(a*f+c)),m=-d*d+f*(f+2*o)+l;else f=-r,d=Math.max(0,-(a*f+c)),m=-d*d+f*(f+2*o)+l;else f<=-x?(d=Math.max(0,-(-a*r+c)),f=d>0?-r:Math.min(Math.max(-r,-o),r),m=-d*d+f*(f+2*o)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-o),r),m=f*(f+2*o)+l):(d=Math.max(0,-(a*r+c)),f=d>0?r:Math.min(Math.max(-r,-o),r),m=-d*d+f*(f+2*o)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+c)),m=-d*d+f*(f+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(Ya,f),m}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d):(c=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,d=e.x-a.x,f=e.y-a.y,m=e.z-a.z,x=t.x-a.x,w=t.y-a.y,v=t.z-a.z,g=n.x-a.x,b=n.y-a.y,E=n.z-a.z,A=Math.abs(o),P=Math.abs(l),R=Math.abs(u),p,_,U,I,z,H,F,B,Y,Z,$,se;if(A>=P&&A>=R?(U=o,H=d,Y=x,se=g,o>=0?(p=l,_=u,I=f,z=m,F=w,B=v,Z=b,$=E):(p=u,_=l,I=m,z=f,F=v,B=w,Z=E,$=b)):P>=R?(U=l,H=f,Y=w,se=b,l>=0?(p=u,_=o,I=m,z=d,F=v,B=x,Z=E,$=g):(p=o,_=u,I=d,z=m,F=x,B=v,Z=g,$=E)):(U=u,H=m,Y=v,se=E,u>=0?(p=o,_=l,I=d,z=f,F=x,B=w,Z=g,$=b):(p=l,_=o,I=f,z=d,F=w,B=x,Z=b,$=g)),U===0)return null;let te=p/U,le=_/U,Se=1/U,re=I-te*H,Ee=z-le*H,oe=F-te*Y,ve=B-le*Y,we=Z-te*se,De=$-le*se,Me=we*ve-De*oe,Fe=re*De-Ee*we,$e=oe*Ee-ve*re;if(s){if(Me<0||Fe<0||$e<0)return null}else if((Me<0||Fe<0||$e<0)&&(Me>0||Fe>0||$e>0))return null;let We=Me+Fe+$e;if(We===0)return null;let ze=Se*(Me*H+Fe*Y+$e*se);return(We>0?ze<0:ze>0)?null:this.at(ze/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jh=new Ve,gs=new rs,Za=new yn,Yh=new ue,$a=new ue,Qa=new ue,eo=new ue,Jh=new ue,Zh=new ue,$h=new ue,to=new tt,no=new tt,io=new tt,xl=new ke,so=new ke,Qh=new ue,ro=new ue,Ut=class extends Kt{constructor(e=new bt,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){so.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=o[l];d!==0&&(xl.fromBufferAttribute(a[l],t),c?so.addScaledVector(xl,d):so.addScaledVector(xl.sub(n),d))}n.add(so)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Za.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Za,Yh)===null||gs.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),gs.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let v=f[x],g=a[v.materialIndex],b=Math.max(v.start,m.start),E=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let A=b,P=E;A<P;A+=3){let R=c.getX(A),p=c.getX(A+1),_=c.getX(A+2);s=ao(this,g,e,n,l,u,d,R,p,_),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),w=Math.min(c.count,m.start+m.count);for(let v=x,g=w;v<g;v+=3){let b=c.getX(v),E=c.getX(v+1),A=c.getX(v+2);s=ao(this,a,e,n,l,u,d,b,E,A),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let v=f[x],g=a[v.materialIndex],b=Math.max(v.start,m.start),E=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let A=b,P=E;A<P;A+=3){let R=A,p=A+1,_=A+2;s=ao(this,g,e,n,l,u,d,R,p,_),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),w=Math.min(o.count,m.start+m.count);for(let v=x,g=w;v<g;v+=3){let b=v,E=v+1,A=v+2;s=ao(this,a,e,n,l,u,d,b,E,A),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function o0(i,e,t,n,s,r,a,c){let o;if(e.side===pn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Kn,c),o===null)return null;ro.copy(c),ro.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ro);return l<t.near||l>t.far?null:{distance:l,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,$a),i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",l,eo);let u=o0(i,e,t,n,$a,Qa,eo,Qh);if(u){let d=new ue;Kr.getBarycoord(Qh,$a,Qa,eo,d),s&&(i.getVertexAttribute("uv",c,to),i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),u.uv=new tt().addScaledVector(to,d.x).addScaledVector(no,d.y).addScaledVector(io,d.z)),r&&(i.getVertexAttribute("uv1",c,to),i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),u.uv1=new tt().addScaledVector(to,d.x).addScaledVector(no,d.y).addScaledVector(io,d.z)),a&&(i.getVertexAttribute("normal",c,Jh),i.getVertexAttribute("normal",o,Zh),i.getVertexAttribute("normal",l,$h),u.normal=new ue().addScaledVector(Jh,d.x).addScaledVector(Zh,d.y).addScaledVector($h,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:c,b:o,c:l,normal:new ue,materialIndex:0};Kr.getNormal($a,Qa,eo,f.normal),u.face=f,u.barycoord=d}return u}var Ur=new ke,ef=new ke,tf=new ke,nf=new ke,Or=new ke,oo=new ue,bl=new yn,sf=new Ve,yl=new rs,jr=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(s),e.ray.intersectsSphere(bl)!==!1&&(sf.copy(s).invert(),yl.copy(e.ray).applyMatrix4(sf),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Or.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Or),n.x=Or.x,n.y=Or.y,n.z=Or.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ke,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ef.fromBufferAttribute(s.attributes.skinIndex,e),tf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ur.copy(t),t.set(0,0,0,0)):(Ur.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=tf.getComponent(r);if(a!==0){let c=ef.getComponent(r);nf.copy(Ur).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(nf,a)}}return t.isVector4&&(t.w=Ur.w),t.applyMatrix4(this.bindMatrixInverse)}},sr=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,c,o,l=Ft,u=Ft,d,f){super(null,a,c,o,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new Ve,c0=new Ve,Yr=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:c0;rf.multiplyMatrices(c,t[r]),rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zn(t,e,e,_n,$t);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(et("Skeleton: No bone found with UUID:",r),a=new sr),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Ht=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Ve,af=new Ve,co=[],of=new Bn,l0=new Ve,Br=new Ut,zr=new yn,Jr=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ht(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),of.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),zr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),af.multiplyMatrices(n,Vs),Br.matrixWorld=af,Br.raycast(e,co);for(let a=0,c=co.length;a<c;a++){let o=co[a];o.instanceId=r,o.object=this,t.push(o)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ht(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(s*this.count),s,this.count,gr,$t));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new yn,u0=new tt(.5,.5),lo=new ue,bi=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],d=r[5],f=r[6],m=r[7],x=r[8],w=r[9],v=r[10],g=r[11],b=r[12],E=r[13],A=r[14],P=r[15];if(s[0].setComponents(l-a,m-u,g-x,P-b).normalize(),s[1].setComponents(l+a,m+u,g+x,P+b).normalize(),s[2].setComponents(l+c,m+d,g+w,P+E).normalize(),s[3].setComponents(l-c,m-d,g-w,P-E).normalize(),n)s[4].setComponents(o,f,v,A).normalize(),s[5].setComponents(l-o,m-f,g-v,P-A).normalize();else if(s[4].setComponents(l-o,m-f,g-v,P-A).normalize(),t===qn)s[5].setComponents(l+o,m+f,g+v,P+A).normalize();else if(t===js)s[5].setComponents(o,f,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=u0.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new Ve,Po=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rr=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Io=new ue,Lo=new ue,lf=new Ve,kr=new rs,uo=new yn,_l=new ue,uf=new ue,_s=class extends Kt{constructor(e=new bt,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Io.fromBufferAttribute(t,s-1),Lo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Io.distanceTo(Lo);e.setAttribute("lineDistance",new gt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;lf.copy(s).invert(),kr.copy(e.ray).applyMatrix4(lf);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let w=m,v=x-1;w<v;w+=l){let g=u.getX(w),b=u.getX(w+1),E=ho(this,e,kr,o,g,b,w);E&&t.push(E)}if(this.isLineLoop){let w=u.getX(x-1),v=u.getX(m),g=ho(this,e,kr,o,w,v,x-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let w=m,v=x-1;w<v;w+=l){let g=ho(this,e,kr,o,w,w+1,w);g&&t.push(g)}if(this.isLineLoop){let w=ho(this,e,kr,o,x-1,m,x-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function ho(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(Io.fromBufferAttribute(c,s),Lo.fromBufferAttribute(c,r),t.distanceSqToSegment(Io,Lo,_l,uf)>n)return;_l.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_l);if(!(l<e.near||l>e.far))return{distance:l,point:uf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new ue,ff=new ue,Zr=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hf.fromBufferAttribute(t,s),ff.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(ff);e.setAttribute("lineDistance",new gt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$r=class extends _s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ar=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new Ve,Cl=new rs,fo=new yn,po=new ue,Dn=class extends Kt{constructor(e=new bt,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;df.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(df);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=f,w=m;x<w;x++){let v=l.getX(x);po.fromBufferAttribute(d,v),pf(po,v,o,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,w=m;x<w;x++)po.fromBufferAttribute(d,x),pf(po,x,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function pf(i,e,t,n,s,r,a){let c=Cl.distanceSqToPoint(i);if(c<t){let o=new ue;Cl.closestPointToPoint(i,o),o.applyMatrix4(n);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends Zt{constructor(e=[],t=Yi,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oi=class extends Zt{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends Zt{constructor(e,t,n=Nn,s,r,a,c=Ft,o=Ft,l,u=gi,d=1){if(u!==gi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends Xn{constructor(e,t=Nn,n=Yi,s,r,a=Ft,c=Ft,o,l=gi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},or=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],d=[],f=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function x(w,v,g,b,E,A,P,R,p,_,U){let I=A/p,z=P/_,H=A/2,F=P/2,B=R/2,Y=p+1,Z=_+1,$=0,se=0,te=new ue;for(let le=0;le<Z;le++){let Se=le*z-F;for(let re=0;re<Y;re++){let Ee=re*I-H;te[w]=Ee*b,te[v]=Se*E,te[g]=B,l.push(te.x,te.y,te.z),te[w]=0,te[v]=0,te[g]=R>0?1:-1,u.push(te.x,te.y,te.z),d.push(re/p),d.push(1-le/_),$+=1}}for(let le=0;le<_;le++)for(let Se=0;Se<p;Se++){let re=f+Se+Y*le,Ee=f+Se+Y*(le+1),oe=f+(Se+1)+Y*(le+1),ve=f+(Se+1)+Y*le;o.push(re,Ee,ve),o.push(Ee,oe,ve),se+=6}c.addGroup(m,se,U),m+=se,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var na=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,d=e/c,f=t/o,m=[],x=[],w=[],v=[];for(let g=0;g<u;g++){let b=g*f-a;for(let E=0;E<l;E++){let A=E*d-r;x.push(A,-b,0),w.push(0,0,1),v.push(E/c),v.push(1-g/o)}}for(let g=0;g<o;g++)for(let b=0;b<c;b++){let E=b+l*g,A=b+l*(g+1),P=b+1+l*(g+1),R=b+1+l*g;m.push(E,A,R),m.push(A,P,R)}this.setIndex(m),this.setAttribute("position",new gt(x,3)),this.setAttribute("normal",new gt(w,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mf(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function h0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var cd={clone:Es,merge:Mn},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Do=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ms=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends Ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fo=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function p0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[c+o]}return s}function m0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case El:r=e,c=2*t-n;break;case Rl:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case El:a=e,o=2*n-t;break;case Rl:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),w=x*x,v=w*x,g=-f*v+2*f*w-f*x,b=(1+f)*v+(-1.5-2*f)*w+(-.5+f)*x+1,E=(-1-m)*v+(1.5+m)*w+.5*x,A=m*v-m*w;for(let P=0;P!==c;++P)r[P]=g*a[u+P]+b*a[l+P]+E*a[o+P]+A*a[d+P];return r}},Oo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==c;++f)r[f]=a[l+f]*d+a[o+f]*u;return r}},Bo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),w=1-x;for(let v=0;v!==c;++v)r[v]=a[l+v]*w+a[o+v]*x;return r}let f=c*2,m=e-1;for(let x=0;x!==c;++x){let w=a[l+x],v=a[o+x],g=m*f+x*2,b=d[g],E=d[g+1],A=e*f+x*2,P=u[A],R=u[A+1],p=v0(n,t,b,P,s);r[x]=ld(p,w,E,R,v)}return r}};function ld(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function g0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function v0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=ld(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=g0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Gr(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Gr(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Gr(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){ot("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){ot("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&Rm(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let d=c*n,f=d-n,m=d+n;for(let x=0;x!==n;++x){let w=t[d+x];if(w!==t[f+x]||w!==t[m+x]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let d=c*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=bs;var Hi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=xs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="color";var qi=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};qi.prototype.ValueTypeName="number";var ko=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)vt.slerpFlat(r,0,a,l-c,a,l,o);return r}},Wi=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=xs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};as.prototype.ValueTypeName="vector";var sa=class{constructor(e="",t=-1,n=[],s=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(b0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=p0(o);o=gf(o,1,u),l=gf(l,1,u),!s&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new qi(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function x0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return as;case"color":return ia;case"quaternion":return Wi;case"bool":case"boolean":return Hi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function b0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x0(i.type);if(i.times===void 0){let n=[],s=[];m0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Gr(i.settings)&&(t.settings={inTangents:ss(i.settings.inTangents,Float32Array),outTangents:ss(i.settings.outTangents,Float32Array)}),t}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Go=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new Go,_i=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Pl=class extends Error{constructor(e,t){super(e),this.response=t}},cr=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ki[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0,w=0,v=new ReadableStream({start(g){b();function b(){d.read().then(({done:E,value:A})=>{if(E)g.close();else{w+=A.byteLength;let P=new ProgressEvent("progress",{lengthComputable:x,loaded:w,total:m});for(let R=0,p=u.length;R<p;R++){let _=u[R];_.onProgress&&_.onProgress(P)}g.enqueue(A),b()}},E=>{g.error(E)})}}});return new Response(v)}else throw new Pl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(c),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{pi.add(`file:${e}`,l);let u=ki[e];delete ki[e];for(let d=0,f=u.length;d<f;d++){let m=u[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=ki[e];if(u===void 0)throw this.manager.itemError(e),l;delete ki[e];for(let d=0,f=u.length;d<f;d++){let m=u[d];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=new WeakMap,Vo=class extends _i{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Hs.get(a);d===void 0&&(d=[],Hs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let c=Ys("img");function o(){u(),t&&t(this);let d=Hs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onLoad&&m.onLoad(this)}Hs.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),pi.remove(`image:${e}`);let f=Hs.get(this)||[];for(let m=0;m<f.length;m++){let x=f[m];x.onError&&x.onError(d)}Hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var ra=class extends _i{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new Vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},lr=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ml=new Ve,yf=new ue,_f=new ue,ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new ue,go=new vt,di=new ue,aa=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mo,go,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new ue,Mf=new tt,Sf=new tt,an=class extends aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Il=class extends ur{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oa=class extends lr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Il}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ll=class extends ur{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},ca=class extends lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mi=class extends aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dl=class extends ur{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pn=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sl=new WeakMap,ua=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Sl.has(a)===!0?(s&&s(Sl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Sl.set(o,l),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=-90,Ws=1,hr=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(qs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new an(qs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new an(qs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new an(qs,Ws,e,t);c.layers=this.layers,this.add(c);let o=new an(qs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new an(qs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ho=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",y0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",_0="[^"+du.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",pu),S0=/(WCOD+)?/.source.replace("WCOD",_0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),A0=new RegExp("^"+M0+S0+w0+T0+"$"),E0=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Fl=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(e){let t=A0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(t.objectIndex)||vo.includes(s)||vo.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Fl;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var wf=new Ve,ha=class{constructor(e,t,n=0,s=1/0){this.ray=new rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(Tf),n}};function Tf(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)Nl(r[a],e,t,!0)}}var Ul=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Gi=R0();function R0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function C0(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=Mt(i,-65504,65504),Gi.floatView[0]=i;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function P0(i){let e=i>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(i&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var ji=class{static toHalfFloat(e){return C0(e)}static fromHalfFloat(e){return P0(e)}};function mu(i,e,t,n){let s=I0(n);switch(t){case tu:return i*e;case gr:return i*e/s.components*s.byteLength;case Yo:return i*e/s.components*s.byteLength;case wi:return i*e*2/s.components*s.byteLength;case Jo:return i*e*2/s.components*s.byteLength;case nu:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case Zo:return i*e*4/s.components*s.byteLength;case va:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tc:return Math.max(i,16)*Math.max(e,8)/4;case $o:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case _a:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case mn:case Zl:return{byteLength:1,components:1};case mr:case $l:case Qt:return{byteLength:2,components:1};case Ko:case jo:return{byteLength:2,components:4};case Nn:case Xo:case $t:return{byteLength:4,components:1};case Ql:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ld(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function D0(i){let e=new WeakMap;function t(o,l){let u=o.array,d=o.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,d),o.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,u){let d=l.array,f=l.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,d);else{f.sort(s);let m=0;for(let x=1;x<f.length;x++){let w=f[m],v=f[x];v.start<=w.start+w.count+1?w.count=Math.max(w.count,v.start+v.count-w.start):(++m,f[m]=v)}f.length=m+1;for(let x=0,w=f.length;x<w;x++){let v=f[x];i.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ANISOTROPY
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xv=`float getShadowMask() {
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform float backgroundBlurriness;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Gv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Yv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Qv=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ax=`#define TOON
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
}`,ox=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:F0,alphahash_pars_fragment:N0,alphamap_fragment:U0,alphamap_pars_fragment:O0,alphatest_fragment:B0,alphatest_pars_fragment:z0,aomap_fragment:k0,aomap_pars_fragment:G0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:q0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:K0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:$0,color_fragment:Q0,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:cg,colorspace_fragment:lg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:vg,fog_fragment:xg,fog_pars_fragment:bg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:_g,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Eg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Fg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:kg,map_pars_fragment:Gg,map_particle_fragment:Vg,map_particle_pars_fragment:Hg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:Kg,morphnormal_vertex:jg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Jg,normal_fragment_begin:Zg,normal_fragment_maps:$g,normal_pars_fragment:Qg,normal_pars_vertex:ev,normal_vertex:tv,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:av,opaque_fragment:ov,packing:cv,premultiplied_alpha_fragment:lv,project_vertex:uv,dithering_fragment:hv,dithering_pars_fragment:fv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:vv,shadowmask_pars_fragment:xv,skinbase_vertex:bv,skinning_pars_vertex:yv,skinning_vertex:_v,skinnormal_vertex:Mv,specularmap_fragment:Sv,specularmap_pars_fragment:wv,tonemapping_fragment:Tv,tonemapping_pars_fragment:Av,transmission_fragment:Ev,transmission_pars_fragment:Rv,uv_pars_fragment:Cv,uv_pars_vertex:Pv,uv_vertex:Iv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Fv,backgroundCube_vert:Nv,backgroundCube_frag:Uv,cube_vert:Ov,cube_frag:Bv,depth_vert:zv,depth_frag:kv,distance_vert:Gv,distance_frag:Vv,equirect_vert:Hv,equirect_frag:qv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:Kv,meshbasic_frag:jv,meshlambert_vert:Yv,meshlambert_frag:Jv,meshmatcap_vert:Zv,meshmatcap_frag:$v,meshnormal_vert:Qv,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ax,points_vert:ox,points_frag:cx,shadow_vert:lx,shadow_frag:ux,sprite_vert:hx,sprite_frag:fx},Ra=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ss});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),c=t.minFilter;return t.minFilter===nn&&(t.minFilter=Ct),new hr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ut(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yi||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(i,e,t){return new Ra(i,{minFilter:nn,generateMipmaps:e,type:Qt,colorSpace:dn,depthBuffer:t})}function br(i,e,t){return new Rn({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:pn,blending:Ss,depthTest:!1,depthWrite:!1})}function hd(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var dx=256,dd=256,px=512,xu=class{constructor(e){this._cubeMapGenerator=new Dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ta(6/r),16),dx),c=Math.min(2*a,dd),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fc(a,!1,!1),n.texture.minFilter=Ct);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mx());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yi||e.mapping===os?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ta(s),dd),px);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mx(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ei={basic:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Mn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Mn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Mn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ut(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Mn([Ge.points,Ge.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Mn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Mn([Ge.common,Ge.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Mn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Mn([Ge.sprite,Ge.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Mn([Ge.common,Ge.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Mn([Ge.lights,Ge.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ei.physical={uniforms:Mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Ic={r:0,b:0,g:0},gx=new Ve,Dd=new at;Dd.set(-1,0,0,0,1,0,0,0,1);function vx(i,e,t,n,s,r){let a=new ut(0),c=s===!0?0:1,o,l,u=null,d=0,f=null,m=new WeakMap,x=null;function w(P){let R=P.isScene===!0?P.background:null;if(R&&R.isTexture){let p=R.mapping;(p===Yi||p===os||p===pa||p===ma)&&P.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=v(P):R=e.get(R)}return R}function v(P){let R=P.background,p=m.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(P,p));let _=P.backgroundBlurriness;if(p.texture!==R||p.version!==R.pmremVersion||p.blurriness!==_){let U=R.image;if(!(U&&(R.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new xu(i)),p.renderTarget=x.fromTexture(R,_,p.renderTarget),p.texture!==R&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),R.addEventListener("dispose",p.onTextureDispose),p.texture=R),p.version=R.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(P){let R=!1,p=w(P);p===null?E(a,c):p&&p.isColor&&(E(p,1),R=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(P,R){let p=w(R);p&&p.isCubeTexture?(l===void 0&&(l=new Ut(new or(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Es(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(R.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dd),l.material.toneMapped=_t.getTransfer(p.colorSpace)!==Lt,(u!==p||d!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new Ut(new na(2,2),new Rn({name:"BackgroundMaterial",uniforms:Es(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,o.material.toneMapped=_t.getTransfer(p.colorSpace)!==Lt,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,u=p,d=p.version,f=i.toneMapping),o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null))}function E(P,R){P.getRGB(Ic,fu(i)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,R,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(P,R=1){a.set(P),c=R,E(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,E(a,c)},render:g,addToRenderList:b,dispose:A}}function xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function c(z,H,F,B,Y){let Z=!1,$=d(z,B,F,H);r!==$&&(r=$,l(r.object)),Z=m(z,B,F,Y),Z&&x(z,B,F,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(z,H,F,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function o(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function d(z,H,F,B){let Y=B.wireframe===!0,Z=n[H.id];Z===void 0&&(Z={},n[H.id]=Z);let $=z.isInstancedMesh===!0?z.id:0,se=Z[$];se===void 0&&(se={},Z[$]=se);let te=se[F.id];te===void 0&&(te={},se[F.id]=te);let le=te[Y];return le===void 0&&(le=f(o()),te[Y]=le),le}function f(z){let H=[],F=[],B=[];for(let Y=0;Y<t;Y++)H[Y]=0,F[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:B,object:z,attributes:{},index:null}}function m(z,H,F,B){let Y=r.attributes,Z=H.attributes,$=0,se=F.getAttributes();for(let te in se)if(se[te].location>=0){let Se=Y[te],re=Z[te];if(re===void 0&&(te==="instanceMatrix"&&z.instanceMatrix&&(re=z.instanceMatrix),te==="instanceColor"&&z.instanceColor&&(re=z.instanceColor)),Se===void 0||Se.attribute!==re||re&&Se.data!==re.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function x(z,H,F,B){let Y={},Z=H.attributes,$=0,se=F.getAttributes();for(let te in se)if(se[te].location>=0){let Se=Z[te];Se===void 0&&(te==="instanceMatrix"&&z.instanceMatrix&&(Se=z.instanceMatrix),te==="instanceColor"&&z.instanceColor&&(Se=z.instanceColor));let re={};re.attribute=Se,Se&&Se.data&&(re.data=Se.data),Y[te]=re,$++}r.attributes=Y,r.attributesNum=$,r.index=B}function w(){let z=r.newAttributes;for(let H=0,F=z.length;H<F;H++)z[H]=0}function v(z){g(z,0)}function g(z,H){let F=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;F[z]=1,B[z]===0&&(i.enableVertexAttribArray(z),B[z]=1),Y[z]!==H&&(i.vertexAttribDivisor(z,H),Y[z]=H)}function b(){let z=r.newAttributes,H=r.enabledAttributes;for(let F=0,B=H.length;F<B;F++)H[F]!==z[F]&&(i.disableVertexAttribArray(F),H[F]=0)}function E(z,H,F,B,Y,Z,$){$===!0?i.vertexAttribIPointer(z,H,F,Y,Z):i.vertexAttribPointer(z,H,F,B,Y,Z)}function A(z,H,F,B){w();let Y=B.attributes,Z=F.getAttributes(),$=H.defaultAttributeValues;for(let se in Z){let te=Z[se];if(te.location>=0){let le=Y[se];if(le===void 0&&(se==="instanceMatrix"&&z.instanceMatrix&&(le=z.instanceMatrix),se==="instanceColor"&&z.instanceColor&&(le=z.instanceColor)),le!==void 0){let Se=le.normalized,re=le.itemSize,Ee=e.get(le);if(Ee===void 0)continue;let oe=Ee.buffer,ve=Ee.type,we=Ee.bytesPerElement,De=ve===i.INT||ve===i.UNSIGNED_INT||le.gpuType===Xo;if(le.isInterleavedBufferAttribute){let Me=le.data,Fe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,$e=le.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let We=0;We<te.locationSize;We++)g(te.location+We,Me.meshPerAttribute);z.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let We=0;We<te.locationSize;We++)v(te.location+We);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let We=0;We<te.locationSize;We++)E(te.location+We,re/te.locationSize,ve,Se,Fe*we,($e+re/te.locationSize*We)*we,De)}else{if(le.isInstancedBufferAttribute){for(let Me=0;Me<te.locationSize;Me++)g(te.location+Me,le.meshPerAttribute);z.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Me=0;Me<te.locationSize;Me++)v(te.location+Me);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Me=0;Me<te.locationSize;Me++)E(te.location+Me,re/te.locationSize,ve,Se,re*we,re/te.locationSize*Me*we,De)}}else if($!==void 0){let Se=$[se];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(te.location,Se);break;case 3:i.vertexAttrib3fv(te.location,Se);break;case 4:i.vertexAttrib4fv(te.location,Se);break;default:i.vertexAttrib1fv(te.location,Se)}}}}b()}function P(){U();for(let z in n){let H=n[z];for(let F in H){let B=H[F];for(let Y in B){let Z=B[Y];for(let $ in Z)u(Z[$].object),delete Z[$];delete B[Y]}}delete n[z]}}function R(z){if(n[z.id]===void 0)return;let H=n[z.id];for(let F in H){let B=H[F];for(let Y in B){let Z=B[Y];for(let $ in Z)u(Z[$].object),delete Z[$];delete B[Y]}}delete n[z.id]}function p(z){for(let H in n){let F=n[H];for(let B in F){let Y=F[B];if(Y[z.id]===void 0)continue;let Z=Y[z.id];for(let $ in Z)u(Z[$].object),delete Z[$];delete Y[z.id]}}}function _(z){for(let H in n){let F=n[H],B=z.isInstancedMesh===!0?z.id:0,Y=F[B];if(Y!==void 0){for(let Z in Y){let $=Y[Z];for(let se in $)u($[se].object),delete $[se];delete Y[Z]}delete F[B],Object.keys(F).length===0&&delete n[H]}}}function U(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:U,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:w,enableAttribute:v,disableUnusedAttributes:b}}function bx(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==_n&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let _=p===Qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==mn&&p!==$t&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:A,maxSamples:P,samples:R}}function _x(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,c=new at,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let x=d.clippingPlanes,w=d.clipIntersection,v=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!v)r?u(null):l();else{let b=r?0:n,E=b*4,A=g.clippingState||null;o.value=A,A=u(x,f,E,m);for(let P=0;P!==E;++P)A[P]=t[P];g.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,x){let w=d!==null?d.length:0,v=null;if(w!==0){if(v=o.value,x!==!0||v===null){let g=m+w*4,b=f.matrixWorldInverse;c.getNormalMatrix(b),(v===null||v.length<g)&&(v=new Float32Array(g));for(let E=0,A=m;E!==w;++E,A+=4)a.copy(d[E]).applyMatrix4(b,c),a.normal.toArray(v,A),v[A+3]=a.constant}o.value=v,o.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}var pd=256,Mx=3,Sx=20,Fd=256,Nd=16,wx=3,Tx=new ue,Ax=new ut,Nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=Tx}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,f=o.autoClearColor,m=o.autoClearDepth,x=o.autoClearStencil,w=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,w===null&&(e.background=o.getClearColor(Ax));let v=new hr(n,s,u);return v.position.copy(c),v.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=m,o.autoClearStencil=x,e.background=w,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pd,Ta(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===os?this._setSize(e.image.length===0?pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-Mx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=Rx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nd);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-wx)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(Fd*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ex(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Rx(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nd}},`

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
	`)}function Cx(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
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
	`)}function Px(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===pa||m===ma)if(e.has(f)){let x=e.get(f).texture;return c(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let w=new Ra(x.height);return w.fromEquirectangularTexture(i,f),e.set(f,w),f.addEventListener("dispose",l),c(w.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,x=m===pa||m===ma,w=m===Yi||m===os;if(x||w){let v=t.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Nc(i)),v=x?n.fromEquirectangular(f,v):n.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{let b=f.image;return x&&b&&b.height>0||w&&b&&o(b)?(n===null&&(n=new Nc(i)),v=x?n.fromEquirectangular(f):n.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function c(f,m){return m===pa?f.mapping=Yi:m===ma&&(f.mapping=os),f}function o(f){let m=0,x=6;for(let w=0;w<x;w++)f[w]!==void 0&&m++;return m===x}function l(f){let m=f.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Lx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(e.remove(w),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",c),s[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function u(x){let w=x.attributes;for(let v in w)e.update(w[v],i.ARRAY_BUFFER)}function d(x){let w=x.index,v=x.attributes.position,g=0;if(v===void 0)return;let b=w!==null?w.count:v.count-1,E=v.count>=65535?tr:er,A=new E(Math.ceil(b/3)*6,1),P=A.array;if(w!==null){let p=w.array;g=w.version;for(let _=0,U=0;_<b;_+=3){let I=p[_+0],z=p[_+1],H=p[_+2];P[U++]=I,P[U++]=z,P[U++]=z,P[U++]=H,P[U++]=H,P[U++]=I}}else{g=v.version;for(let p=0,_=0;p<b;p+=3){let U=p+0,I=p+1,z=p+2;P[_++]=U,P[_++]=I,P[_++]=I,P[_++]=z,P[_++]=z,P[_++]=U}}A.version=g;let R=r.get(x);R&&e.remove(R),r.set(x,A)}function f(x){let w=r.get(x);if(w){let v=x.index;v!==null&&w.version<v.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let w=s[x].deref();w!==void 0&&o(w)}}return{get:l,update:u,getWireframeAttribute:f,dispose:m}}function Dx(i,e,t){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let w=0;for(let v=0;v<m;v++)w+=f[v];t.update(w,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Fx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nx(i,e,t){let n=new WeakMap,s=new ke;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(c);if(f===void 0||f.count!==d){let U=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],E=0;m===!0&&(E=1),x===!0&&(E=2),w===!0&&(E=3);let A=c.attributes.position.count*E,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let R=new Float32Array(A*P*4*d),p=new Xr(R,A,P,d);p.type=$t,p.needsUpdate=!0;let _=E*4;for(let I=0;I<d;I++){let z=v[I],H=g[I],F=b[I],B=A*P*4*I;for(let Y=0;Y<z.count;Y++){let Z=Y*_;m===!0&&(s.fromBufferAttribute(z,Y),R[B+Z+0]=s.x,R[B+Z+1]=s.y,R[B+Z+2]=s.z,R[B+Z+3]=0),x===!0&&(s.fromBufferAttribute(H,Y),R[B+Z+4]=s.x,R[B+Z+5]=s.y,R[B+Z+6]=s.z,R[B+Z+7]=0),w===!0&&(s.fromBufferAttribute(F,Y),R[B+Z+8]=s.x,R[B+Z+9]=s.y,R[B+Z+10]=s.z,R[B+Z+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new tt(A,P)},n.set(c,f),c.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let w=0;w<l.length;w++)m+=l[w];let x=c.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ux(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var Ox={[Hl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function Bx(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new bt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(u,d),m=new Mi(-1,1,1,-1,0,1),x=null,w=null,v=!1,g,b=null,E=[],A=!1,P=performance.now();this.setSize=function(R,p){a.setSize(R,p),c!==null&&c.setSize(R,p),o!==null&&o.setSize(R,p);for(let _=0;_<E.length;_++){let U=E[_];U.setSize&&U.setSize(R,p)}},this.setEffects=function(R){E=R,A=E.length>0&&E[0].isRenderPass===!0;let p=a.width,_=a.height;E.length>0&&c===null&&(c=new Xt(p,_,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),o=new Xt(p,_,{type:Qt,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&E.some(I=>I.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&l===null&&(l=new Xn(p,_),r===!0&&(l.format=Si,l.type=As)),a.dispose(),a.depthTexture=U?l:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let I=0;I<E.length;I++){let z=E[I];z.setSize&&z.setSize(p,_),U&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(R,p){if(v||R.toneMapping===jn&&E.length===0)return!1;if(b=p,p!==null){let _=p.width,U=p.height;(a.width!==_||a.height!==U)&&this.setSize(_,U)}return A===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=jn,!0},this.hasRenderPass=function(){return A},this.end=function(R){R.toneMapping=g,v=!0;let p=performance.now(),_=(p-P)/1e3;P=p;let U=a,I=c;for(let z=0;z<E.length;z++){let H=E[z];H.enabled!==!1&&(H.render(R,I,U,_),H.needsSwap!==!1&&(U=I,I=I===c?o:c))}if(x!==R.outputColorSpace||w!==R.toneMapping){x=R.outputColorSpace,w=R.toneMapping,d.defines={},_t.getTransfer(x)===Lt&&(d.defines.SRGB_TRANSFER="");let z=Ox[w];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,R.setRenderTarget(b),R.render(f,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ud=new Zt,Od=new Xn(1,1),Bd=new ea(1),zd=new Xr,kd=new Co,Gd=new Qr,md=[],gd=[],vd=new Float32Array(16),xd=new Float32Array(9),bd=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oc(i,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),ln(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),ln(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),ln(t,n)}}function Xx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Bc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function eb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(Od):r=Ud,t.setTexture2D(e||r,s)}function tb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kd,s)}function nb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(Bd):r=Gd,t.setTextureCube(e||r,s)}function ib(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zd,s)}function sb(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return qx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return Yx;case 5125:return Jx;case 36294:return Zx;case 36295:return $x;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function rb(i,e){i.uniform1fv(this.addr,e)}function ab(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function ob(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function cb(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function lb(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ub(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hb(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fb(i,e){i.uniform1iv(this.addr,e)}function db(i,e){i.uniform2iv(this.addr,e)}function pb(i,e){i.uniform3iv(this.addr,e)}function mb(i,e){i.uniform4iv(this.addr,e)}function gb(i,e){i.uniform1uiv(this.addr,e)}function vb(i,e){i.uniform2uiv(this.addr,e)}function xb(i,e){i.uniform3uiv(this.addr,e)}function bb(i,e){i.uniform4uiv(this.addr,e)}function yb(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bc(Od):a=Ud;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function _b(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kd,r[a])}function Mb(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bc(Bd):a=Gd;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function Sb(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zd,r[a])}function wb(i){switch(i){case 5126:return rb;case 35664:return ab;case 35665:return ob;case 35666:return cb;case 35674:return lb;case 35675:return ub;case 35676:return hb;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return vb;case 36295:return xb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sb(t.type)}},yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wb(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function yd(i,e){i.seq.push(e),i.map[e.id]=e}function Tb(i,e,t){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),a=gu.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){yd(t,l===void 0?new bu(c,i,e):new yu(c,i,e));break}else{let d=t.map[c];d===void 0&&(d=new _u(c),yd(t,d)),t=d}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);Tb(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ab=37297,Eb=0;function Rb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Md=new at;function Cb(i){_t._getMatrix(Md,_t.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rb(i.getShaderSource(e),c)}else return r}function Pb(i,e){let t=Cb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ib={[Hl]:"Linear",[ql]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[jl]:"AgX",[Yl]:"Neutral",[Kl]:"Custom"};function Lb(i,e){let t=Ib[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new ue;function Db(){_t.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Nb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ub(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Ea(i){return i!==""}function wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(Ob,Bb)}function Bb(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}var zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(zb,kb)}function kb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gb={[fa]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Vb(i){return Gb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hb={[os]:"ENVMAP_MODE_REFRACTION"};function qb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wb={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Xf]:"ENVMAP_BLENDING_ADD"};function Xb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wb[i.combine]||"ENVMAP_BLENDING_NONE"}function Kb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=Vb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=qb(t),d=Xb(t),f=Fb(t),m=Nb(r),x=s.createProgram(),w,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(w=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?yt.tonemapping_pars_fragment:"",t.toneMapping!==jn?Lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),Db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Mu(a),a=wd(a,t),a=Td(a,t),c=Mu(c),c=wd(c,t),c=Td(c,t),a=Ad(a),c=Ad(c),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=g+w+a,E=g+v+c,A=_d(s,s.VERTEX_SHADER,b),P=_d(s,s.FRAGMENT_SHADER,E);s.attachShader(x,A),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(P)||"",B=z.trim(),Y=H.trim(),Z=F.trim(),$=!0,se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,P);else{let te=Sd(s,A,"vertex"),le=Sd(s,P,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+te+`
`+le)}else B!==""?et("WebGLProgram: Program Info Log:",B):(Y===""||Z==="")&&(se=!1);se&&(I.diagnostics={runnable:$,programLog:B,vertexShader:{log:Y,prefix:w},fragmentShader:{log:Z,prefix:v}})}s.deleteShader(A),s.deleteShader(P),p=new xr(s,x),_=Ub(s,x)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,Ab)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=P,this}var jb=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wu(e),t.set(e,n)),n}},wu=class{constructor(e){this.id=jb++,this.code=e,this.usedTimes=0}};function Yb(i){return i===wi||i===_a||i===Ma}function Jb(i,e,t,n,s,r){let a=new $s,c=new Su,o=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return o.add(p),p===0?"uv":`uv${p}`}function x(p,_,U,I,z,H){let F=I.fog,B=z.geometry,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,$=e.get(p.envMap||Y,Z),se=f[p.type],te=n.precision;p.precision!==null&&(te=n.getMaxPrecision(p.precision),te!==p.precision&&et("WebGLProgram.getParameters:",p.precision,"not supported, using",te,"instead."));let le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Se=le!==void 0?le.length:0,re=0;B.morphAttributes.position!==void 0&&(re=1),B.morphAttributes.normal!==void 0&&(re=2),B.morphAttributes.color!==void 0&&(re=3);let Ee,oe,ve,we;if(se){let be=Ei[se];Ee=be.vertexShader,oe=be.fragmentShader}else{Ee=p.vertexShader,oe=p.fragmentShader;let be=c.getVertexShaderStage(p),Ue=c.getFragmentShaderStage(p);c.update(p,be,Ue),ve=be.id,we=Ue.id}let De=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Fe=z.isInstancedMesh===!0,$e=z.isBatchedMesh===!0,We=!!p.map,ze=!!p.matcap,Ke=!!$,Oe=Ke&&$.isPMREMTexture===!0,pt=!!p.aoMap,ht=!!p.lightMap,st=!!p.bumpMap&&p.wireframe===!1,Je=!!p.normalMap,Qe=!!p.displacementMap,rt=!!p.emissiveMap,dt=!!p.metalnessMap,it=!!p.roughnessMap,At=p.anisotropy>0,J=p.clearcoat>0,Ae=p.diffuseRoughness>0,Te=p.dispersion>0,j=p.retroreflectivity>0,ee=p.iridescence>0,me=p.sheen>0,de=p.transmission>0,O=At&&!!p.anisotropyMap,T=J&&!!p.clearcoatMap,h=J&&!!p.clearcoatNormalMap,y=J&&!!p.clearcoatRoughnessMap,S=Ae&&!!p.diffuseRoughnessMap,C=ee&&!!p.iridescenceMap,L=ee&&!!p.iridescenceThicknessMap,G=me&&!!p.sheenColorMap,N=me&&!!p.sheenRoughnessMap,V=!!p.specularMap,X=!!p.specularColorMap,ie=!!p.specularIntensityMap,D=de&&!!p.transmissionMap,K=de&&!!p.thicknessMap,k=!!p.gradientMap,q=!!p.alphaMap,ae=p.alphaTest>0,fe=!!p.alphaHash,ye=!!p.extensions,he=jn;p.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ie=Oe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,pe={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:Ee,fragmentShader:oe,defines:p.defines,customVertexShaderID:ve,customFragmentShaderID:we,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:te,batching:$e,batchingColor:$e&&z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&z.instanceColor!==null,instancingMorph:Fe&&z.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:We,matcap:ze,envMap:Ke,envMapMode:Ke&&$.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Ie.length-1:null,envMapSize:Oe?Ie[0].width:null,aoMap:pt,lightMap:ht,bumpMap:st,normalMap:Je,displacementMap:Qe,emissiveMap:rt,normalMapObjectSpace:Je&&p.normalMapType===Jf,normalMapTangentSpace:Je&&p.normalMapType===Rc,packedNormalMap:Je&&p.normalMapType===Rc&&Yb(p.normalMap.format),metalnessMap:dt,roughnessMap:it,anisotropy:At,anisotropyMap:O,clearcoat:J,clearcoatMap:T,clearcoatNormalMap:h,clearcoatRoughnessMap:y,diffuseRoughness:Ae,diffuseRoughnessMap:S,dispersion:Te,retroreflection:j,iridescence:ee,iridescenceMap:C,iridescenceThicknessMap:L,sheen:me,sheenColorMap:G,sheenRoughnessMap:N,specularMap:V,specularColorMap:X,specularIntensityMap:ie,transmission:de,transmissionMap:D,thicknessMap:K,gradientMap:k,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:q,alphaTest:ae,alphaHash:fe,combine:p.combine,mapUv:We&&m(p.map.channel),aoMapUv:pt&&m(p.aoMap.channel),lightMapUv:ht&&m(p.lightMap.channel),bumpMapUv:st&&m(p.bumpMap.channel),normalMapUv:Je&&m(p.normalMap.channel),displacementMapUv:Qe&&m(p.displacementMap.channel),emissiveMapUv:rt&&m(p.emissiveMap.channel),metalnessMapUv:dt&&m(p.metalnessMap.channel),roughnessMapUv:it&&m(p.roughnessMap.channel),anisotropyMapUv:O&&m(p.anisotropyMap.channel),clearcoatMapUv:T&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:S&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:C&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:L&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:G&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:N&&m(p.sheenRoughnessMap.channel),specularMapUv:V&&m(p.specularMap.channel),specularColorMapUv:X&&m(p.specularColorMap.channel),specularIntensityMapUv:ie&&m(p.specularIntensityMap.channel),transmissionMapUv:D&&m(p.transmissionMap.channel),thicknessMapUv:K&&m(p.thicknessMap.channel),alphaMapUv:q&&m(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Je||At),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!B.attributes.uv&&(We||q),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&Je===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:re,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:We&&p.map.isVideoTexture===!0&&_t.getTransfer(p.map.colorSpace)===Lt,decodeVideoTextureEmissive:rt&&p.emissiveMap.isVideoTexture===!0&&_t.getTransfer(p.emissiveMap.colorSpace)===Lt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===xt,flipSided:p.side===pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ye&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&p.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return pe.vertexUv1s=o.has(1),pe.vertexUv2s=o.has(2),pe.vertexUv3s=o.has(3),o.clear(),pe}function w(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)_.push(U),_.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(v(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function v(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let _=f[p.type],U;if(_){let I=Ei[_];U=cd.clone(I.uniforms)}else U=p.uniforms;return U}function E(p,_){let U=u.get(_);return U!==void 0?++U.usedTimes:(U=new Kb(i,_,p,s),l.push(U),u.set(_,U)),U}function A(p){if(--p.usedTimes===0){let _=l.indexOf(p);l[_]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function P(p){c.remove(p)}function R(){c.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:b,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:l,dispose:R}}function Zb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $b(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function c(f,m,x,w,v,g){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:m,material:x,materialVariant:a(f),groupOrder:w,renderOrder:f.renderOrder,z:v,group:g},i[e]=b):(b.id=f.id,b.object=f,b.geometry=m,b.material=x,b.materialVariant=a(f),b.groupOrder=w,b.renderOrder=f.renderOrder,b.z=v,b.group=g),e++,b}function o(f,m,x,w,v,g,b){b.reversedDepth===!0&&(v=-v);let E=c(f,m,x,w,v,g);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function l(f,m,x,w,v,g){let b=c(f,m,x,w,v,g);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(f,m){t.length>1&&t.sort(f||$b),n.length>1&&n.sort(m||Rd),s.length>1&&s.sort(m||Rd)}function d(){for(let f=e,m=i.length;f<m;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:u}}function Qb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Cd,i.set(n,[a])):s>=r.length?(a=new Cd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ue,color:new ut};break;case"SpotLight":t={position:new ue,direction:new ue,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return i[e.id]=t,t}}}function ty(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ny=0;function iy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sy(i){let e=new ey,t=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ue,r=new Ve,a=new Ve;function c(l){let u=0,d=0,f=0,m=0,x=0,w=0,v=0,g=0,b=0,E=0,A=0,P=0,R=0,p=0,_=0,U=0;l.sort(iy);for(let z=0,H=l.length;z<H;z++){let F=l[z],B=F.color,Y=F.intensity,Z=F.distance,$=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===wi?$=F.shadow.map.texture:$=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=B.r*Y,d+=B.g*Y,f+=B.b*Y;else if(F.isSunLight){let se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let te=F.shadow,le=t.get(F);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[x]=le,n.sunShadowMap[x]=$;let Se=te.getViewportCount();for(let re=0;re<Se;re++)n.sunShadowMatrix[w+re]=te.getMatrix(re),n.sunShadowCascade[w+re]=te._cascadeData[re];w+=Se,x++}n.sun[m]=se,m++}else if(F.isDirectionalLight){let se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let te=F.shadow,le=t.get(F);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,n.directionalShadow[v]=le,n.directionalShadowMap[v]=$,n.directionalShadowMatrix[v]=F.shadow.matrix,P++}n.directional[v]=se,v++}else if(F.isSpotLight){let se=e.get(F);se.position.setFromMatrixPosition(F.matrixWorld),se.color.copy(B).multiplyScalar(Y),se.distance=Z,se.coneCos=Math.cos(F.angle),se.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),se.decay=F.decay,n.spot[b]=se;let te=F.shadow;if(F.map&&(n.spotLightMap[_]=F.map,_++,te.updateMatrices(F),F.castShadow&&U++),n.spotLightMatrix[b]=te.matrix,F.castShadow){let le=t.get(F);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,n.spotShadow[b]=le,n.spotShadowMap[b]=$,p++}b++}else if(F.isRectAreaLight){let se=e.get(F);se.color.copy(B).multiplyScalar(Y),se.halfWidth.set(F.width*.5,0,0),se.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=se,E++}else if(F.isPointLight){let se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),se.distance=F.distance,se.decay=F.decay,F.castShadow){let te=F.shadow,le=t.get(F);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,le.shadowCameraNear=te.camera.near,le.shadowCameraFar=te.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=F.shadow.matrix,R++}n.point[g]=se,g++}else if(F.isHemisphereLight){let se=e.get(F);se.skyColor.copy(F.color).multiplyScalar(Y),se.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[A]=se,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.sunLength!==m||I.directionalLength!==v||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==E||I.hemiLength!==A||I.numSunShadows!==x||I.numDirectionalShadows!==P||I.numPointShadows!==R||I.numSpotShadows!==p||I.numSpotMaps!==_)&&(n.sun.length=m,n.directional.length=v,n.spot.length=b,n.rectArea.length=E,n.point.length=g,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-U,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=U,I.sunLength=m,I.directionalLength=v,I.pointLength=g,I.spotLength=b,I.rectAreaLength=E,I.hemiLength=A,I.numSunShadows=x,I.numDirectionalShadows=P,I.numPointShadows=R,I.numSpotShadows=p,I.numSpotMaps=_,n.version=ny++)}function o(l,u){let d=0,f=0,m=0,x=0,w=0,v=0,g=u.matrixWorldInverse;for(let b=0,E=l.length;b<E;b++){let A=l[b];if(A.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(g),d++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),f++}else if(A.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(A.isRectAreaLight){let P=n.rectArea[w];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),w++}else if(A.isPointLight){let P=n.point[m];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(g),m++}else if(A.isHemisphereLight){let P=n.hemi[v];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(g),v++}}}return{setup:c,setupView:o,state:n}}function Pd(i){let e=new sy(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){n.push(d)}function o(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function ry(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new Pd(i),e.set(s,[c])):r>=a.length?(c=new Pd(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,cy=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],ly=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],Id=new Ve,Aa=new ue,vu=new ue;function uy(i,e,t){let n=new bi,s=new tt,r=new tt,a=new ke,c=new Fo,o=new No,l={},u=t.maxTextureSize,d={[Kn]:pn,[pn]:Kn,[xt]:xt},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new bt;x.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ut(x,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(R,p,_){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;this.type===Rf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let U=i.getRenderTarget(),I=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ss),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=g!==this.type;F&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Y=>Y.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Y=R.length;B<Y;B++){let Z=R[B],$=Z.shadow;if($===void 0){et("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let se=$.getFrameExtents();s.multiply(se),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,$.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=te,$.map===null||F===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===fr){if(Z.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Xt(s.x,s.y,{format:wi,type:Qt,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new Xn(s.x,s.y,$t),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=gi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ft,$.map.depthTexture.magFilter=Ft}else Z.isPointLight?($.map=new Ra(s.x),$.map.depthTexture=new ea(s.x,Nn)):($.map=new Xt(s.x,s.y),$.map.depthTexture=new Xn(s.x,s.y,Nn)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=gi,this.type===fa?($.map.depthTexture.compareFunction=te?su:wa,$.map.depthTexture.minFilter=Ct,$.map.depthTexture.magFilter=Ct):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ft,$.map.depthTexture.magFilter=Ft);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let le=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,_);let Se=($.camera.layers.mask&4294967294)!==0?$.camera.layers:_.layers;for(let re=0;re<le;re++){let Ee=$.getCamera(re);if(Z.isPointLight){let oe=$.camera,ve=$.matrix,we=Z.distance||oe.far;we!==oe.far&&(oe.far=we,oe.updateProjectionMatrix()),Aa.setFromMatrixPosition(Z.matrixWorld),oe.position.copy(Aa),vu.copy(oe.position),vu.add(cy[re]),oe.up.copy(ly[re]),oe.lookAt(vu),oe.updateMatrixWorld(),ve.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Id.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Id,oe.coordinateSystem,oe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,re),i.clear();else{re===0&&(i.setRenderTarget($.map),i.clear());let oe=$.getViewport(re);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),H.viewport(a)}n=$.getFrustum(re),A(p,_,Ee,Z,Se,this.type)}$.isPointLightShadow!==!0&&this.type===fr&&b($,_),$.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(U,I,z)};function b(R,p){let _=e.update(w);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new Xt(s.x,s.y,{format:wi,type:Qt}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,_,f,w,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,_,m,w,null)}function E(R,p,_,U){let I=null,z=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)I=z;else if(I=_.isPointLight===!0?o:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=I.uuid,F=p.uuid,B=l[H];B===void 0&&(B={},l[H]=B);let Y=B[F];Y===void 0&&(Y=I.clone(),B[F]=Y,p.addEventListener("dispose",P)),I=Y}if(I.visible=p.visible,I.wireframe=p.wireframe,U===fr?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:d[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=_}return I}function A(R,p,_,U,I,z){if(R.visible===!1)return;if(R.layers.test(I)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&z===fr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let B=e.update(R),Y=R.material;if(Array.isArray(Y)){let Z=B.groups;for(let $=0,se=Z.length;$<se;$++){let te=Z[$],le=Y[te.materialIndex];if(le&&le.visible){let Se=E(R,le,U,z);R.onBeforeShadow(i,R,p,_,B,Se,te),i.renderBufferDirect(_,null,B,Se,R,te),R.onAfterShadow(i,R,p,_,B,Se,te)}}}else if(Y.visible){let Z=E(R,Y,U,z);R.onBeforeShadow(i,R,p,_,B,Z,null),i.renderBufferDirect(_,null,B,Z,R,null),R.onAfterShadow(i,R,p,_,B,Z,null)}}let F=R.children;for(let B=0,Y=F.length;B<Y;B++)A(F[B],p,_,U,I,z)}function P(R){R.target.removeEventListener("dispose",P);for(let _ in l){let U=l[_],I=R.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function hy(i,e){function t(){let D=!1,K=new ke,k=null,q=new ke(0,0,0,0);return{setMask:function(ae){k!==ae&&!D&&(i.colorMask(ae,ae,ae,ae),k=ae)},setLocked:function(ae){D=ae},setClear:function(ae,fe,ye,he,Ie){Ie===!0&&(ae*=he,fe*=he,ye*=he),K.set(ae,fe,ye,he),q.equals(K)===!1&&(i.clearColor(ae,fe,ye,he),q.copy(K))},reset:function(){D=!1,k=null,q.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,k=null,q=null,ae=null;return{setReversed:function(fe){if(K!==fe){let ye=e.get("EXT_clip_control");fe?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),K=fe;let he=ae;ae=null,this.setClear(he)}},getReversed:function(){return K},setTest:function(fe){fe?Me(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(fe){k!==fe&&!D&&(i.depthMask(fe),k=fe)},setFunc:function(fe){if(K&&(fe=ad[fe]),q!==fe){switch(fe){case yo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=fe}},setLocked:function(fe){D=fe},setClear:function(fe){ae!==fe&&(ae=fe,K&&(fe=1-fe),i.clearDepth(fe))},reset:function(){D=!1,k=null,q=null,ae=null,K=!1}}}function s(){let D=!1,K=null,k=null,q=null,ae=null,fe=null,ye=null,he=null,Ie=null;return{setTest:function(pe){D||(pe?Me(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(pe){K!==pe&&!D&&(i.stencilMask(pe),K=pe)},setFunc:function(pe,be,Ue){(k!==pe||q!==be||ae!==Ue)&&(i.stencilFunc(pe,be,Ue),k=pe,q=be,ae=Ue)},setOp:function(pe,be,Ue){(fe!==pe||ye!==be||he!==Ue)&&(i.stencilOp(pe,be,Ue),fe=pe,ye=be,he=Ue)},setLocked:function(pe){D=pe},setClear:function(pe){Ie!==pe&&(i.clearStencil(pe),Ie=pe)},reset:function(){D=!1,K=null,k=null,q=null,ae=null,fe=null,ye=null,he=null,Ie=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},d={},f={},m=new WeakMap,x=[],w=null,v=!1,g=null,b=null,E=null,A=null,P=null,R=null,p=null,_=new ut(0,0,0),U=0,I=!1,z=null,H=null,F=null,B=null,Y=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,se=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(te)[1]),$=se>=1):te.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),$=se>=2);let le=null,Se={},re=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),oe=new ke().fromArray(re),ve=new ke().fromArray(Ee);function we(D,K,k,q){let ae=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<k;ye++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(K+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return fe}let De={};De[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Me(i.DEPTH_TEST),a.setFunc(mi),Je(!1),Qe(Ol),Me(i.CULL_FACE),ht(Ss);function Me(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Fe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function $e(D,K){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[D]===K?!1:(i.bindFramebuffer(D,K),f[D]=K,!0)}function We(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function ze(D,K){let k=x,q=!1;if(D){k=m.get(K),k===void 0&&(k=[],m.set(K,k));let ae=D.textures;if(k.length!==ae.length||k[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,ye=ae.length;fe<ye;fe++)k[fe]=i.COLOR_ATTACHMENT0+fe;k.length=ae.length,q=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,q=!0);q&&i.drawBuffers(k)}function Ke(D){return w!==D?(i.useProgram(D),w=D,!0):!1}let Oe={[Ts]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Oe[If]=i.MIN,Oe[Lf]=i.MAX;let pt={[Df]:i.ZERO,[qo]:i.ONE,[Ff]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(D,K,k,q,ae,fe,ye,he,Ie,pe){if(D===Ss){v===!0&&(Fe(i.BLEND),v=!1);return}if(v===!1&&(Me(i.BLEND),v=!0),D!==ws){if(D!==g||pe!==I){if((b!==Ts||P!==Ts)&&(i.blendEquation(i.FUNC_ADD),b=Ts,P=Ts),pe)switch(D){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}E=null,A=null,R=null,p=null,_.set(0,0,0),U=0,g=D,I=pe}return}ae=ae||K,fe=fe||k,ye=ye||q,(K!==b||ae!==P)&&(i.blendEquationSeparate(Oe[K],Oe[ae]),b=K,P=ae),(k!==E||q!==A||fe!==R||ye!==p)&&(i.blendFuncSeparate(pt[k],pt[q],pt[fe],pt[ye]),E=k,A=q,R=fe,p=ye),(he.equals(_)===!1||Ie!==U)&&(i.blendColor(he.r,he.g,he.b,Ie),_.copy(he),U=Ie),g=D,I=!1}function st(D,K){D.side===xt?Fe(i.CULL_FACE):Me(i.CULL_FACE);let k=D.side===pn;K&&(k=!k),Je(k),D.blending===dr&&D.transparent===!1?ht(Ss):ht(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let q=D.stencilWrite;c.setTest(q),q&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function Qe(D){D!==Af?(Me(i.CULL_FACE),D!==H&&(D===Ol?i.cullFace(i.BACK):D===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),H=D}function rt(D){D!==F&&($&&i.lineWidth(D),F=D)}function dt(D,K,k){D?(Me(i.POLYGON_OFFSET_FILL),(B!==K||Y!==k)&&(B=K,Y=k,a.getReversed()&&(K=-K,k=-k),i.polygonOffset(K,k))):Fe(i.POLYGON_OFFSET_FILL)}function it(D){D?Me(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function At(D){D===void 0&&(D=i.TEXTURE0+Z-1),le!==D&&(i.activeTexture(D),le=D)}function J(D,K,k){k===void 0&&(le===null?k=i.TEXTURE0+Z-1:k=le);let q=Se[k];q===void 0&&(q={type:void 0,texture:void 0},Se[k]=q),(q.type!==D||q.texture!==K)&&(le!==k&&(i.activeTexture(k),le=k),i.bindTexture(D,K||De[D]),q.type=D,q.texture=K)}function Ae(){let D=Se[le];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function ee(){try{i.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function me(){try{i.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function T(){try{i.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function h(){try{i.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function y(){try{i.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function S(){try{i.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function C(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function L(D,K){d[D]!==K&&(i.pixelStorei(D,K),d[D]=K)}function G(D){oe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function N(D){ve.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function V(D,K){let k=l.get(K);k===void 0&&(k=new WeakMap,l.set(K,k));let q=k.get(D);q===void 0&&(q=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,q,q),k.set(D,q))}function X(D,K,k){let ae=l.get(K).get(D);o[ae]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,k),o[ae]=k)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},le=null,Se={},f={},o={},m=new WeakMap,x=[],w=null,v=!1,g=null,b=null,E=null,A=null,P=null,R=null,p=null,_=new ut(0,0,0),U=0,I=!1,z=null,H=null,F=null,B=null,Y=null,oe.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:Me,disable:Fe,bindFramebuffer:$e,getBoundFramebuffer:We,drawBuffers:ze,useProgram:Ke,setBlending:ht,setMaterial:st,setFlipSided:Je,setCullFace:Qe,setLineWidth:rt,setPolygonOffset:dt,setScissorTest:it,activeTexture:At,bindTexture:J,unbindTexture:Ae,compressedTexImage2D:Te,compressedTexImage3D:j,texImage2D:y,texImage3D:S,pixelStorei:L,getParameter:C,updateUBOMapping:V,uniformBlockBinding:X,texStorage2D:T,texStorage3D:h,texSubImage2D:ee,texSubImage3D:me,compressedTexSubImage2D:de,compressedTexSubImage3D:O,scissor:G,viewport:N,reset:ie}}function fy(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,d=new Set,f,m=new WeakMap,x=new Set,w=new FinalizationRegistry(T=>x.delete(T)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,h){return v?new OffscreenCanvas(T,h):Ys("canvas")}function b(T,h,y){let S=1,C=O(T);if((C.width>y||C.height>y)&&(S=y/Math.max(C.width,C.height)),S<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let L=Math.floor(S*C.width),G=Math.floor(S*C.height);f===void 0&&(f=g(L,G));let N=h?g(L,G):f;return N.width=L,N.height=G,N.getContext("2d").drawImage(T,0,0,L,G),et("WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+L+"x"+G+")."),N}else return"data"in T&&et("WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),T;return T}function E(T){return T.type===$t&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function A(T){i.generateMipmap(T)}function P(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,h,y,S,C,L=!1){if(T!==null){if(i[T]!==void 0)return i[T];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let G;S&&(G=e.get("EXT_texture_norm16"),G||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=h;if(h===i.RED&&(y===i.FLOAT&&(N=i.R32F),y===i.HALF_FLOAT&&(N=i.R16F),y===i.UNSIGNED_BYTE&&(N=i.R8),y===i.UNSIGNED_SHORT&&G&&(N=G.R16_EXT),y===i.SHORT&&G&&(N=G.R16_SNORM_EXT)),h===i.RED_INTEGER&&(y===i.UNSIGNED_BYTE&&(N=i.R8UI),y===i.UNSIGNED_SHORT&&(N=i.R16UI),y===i.UNSIGNED_INT&&(N=i.R32UI),y===i.BYTE&&(N=i.R8I),y===i.SHORT&&(N=i.R16I),y===i.INT&&(N=i.R32I)),h===i.RG&&(y===i.FLOAT&&(N=i.RG32F),y===i.HALF_FLOAT&&(N=i.RG16F),y===i.UNSIGNED_BYTE&&(N=i.RG8),y===i.UNSIGNED_SHORT&&G&&(N=G.RG16_EXT),y===i.SHORT&&G&&(N=G.RG16_SNORM_EXT)),h===i.RG_INTEGER&&(y===i.UNSIGNED_BYTE&&(N=i.RG8UI),y===i.UNSIGNED_SHORT&&(N=i.RG16UI),y===i.UNSIGNED_INT&&(N=i.RG32UI),y===i.BYTE&&(N=i.RG8I),y===i.SHORT&&(N=i.RG16I),y===i.INT&&(N=i.RG32I)),h===i.RGB_INTEGER&&(y===i.UNSIGNED_BYTE&&(N=i.RGB8UI),y===i.UNSIGNED_SHORT&&(N=i.RGB16UI),y===i.UNSIGNED_INT&&(N=i.RGB32UI),y===i.BYTE&&(N=i.RGB8I),y===i.SHORT&&(N=i.RGB16I),y===i.INT&&(N=i.RGB32I)),h===i.RGBA_INTEGER&&(y===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),y===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),y===i.UNSIGNED_INT&&(N=i.RGBA32UI),y===i.BYTE&&(N=i.RGBA8I),y===i.SHORT&&(N=i.RGBA16I),y===i.INT&&(N=i.RGBA32I)),h===i.RGB&&(y===i.UNSIGNED_SHORT&&G&&(N=G.RGB16_EXT),y===i.SHORT&&G&&(N=G.RGB16_SNORM_EXT),y===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),y===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),h===i.RGBA){let V=L?qr:_t.getTransfer(C);y===i.FLOAT&&(N=i.RGBA32F),y===i.HALF_FLOAT&&(N=i.RGBA16F),y===i.UNSIGNED_BYTE&&(N=V===Lt?i.SRGB8_ALPHA8:i.RGBA8),y===i.UNSIGNED_SHORT&&G&&(N=G.RGBA16_EXT),y===i.SHORT&&G&&(N=G.RGBA16_SNORM_EXT),y===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),y===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function p(T,h){let y;return T?h===null||h===Nn||h===As?y=i.DEPTH24_STENCIL8:h===$t?y=i.DEPTH32F_STENCIL8:h===mr&&(y=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Nn||h===As?y=i.DEPTH_COMPONENT24:h===$t?y=i.DEPTH_COMPONENT32F:h===mr&&(y=i.DEPTH_COMPONENT16),y}function _(T,h){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ft&&T.minFilter!==Ct?Math.log2(Math.max(h.width,h.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?h.mipmaps.length:1}function U(T){let h=new WeakRef(T);n.get(T).__ref=h,x.add(h),w.register(T,h,h)}function I(T){let h=n.get(T).__ref;h!==void 0&&(x.delete(h),w.unregister(h))}function z(T){F(T.target)}function H(T){B(T.target)}function F(T){T.removeEventListener("dispose",z),I(T),Z(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function B(T){T.removeEventListener("dispose",H),I(T),se(T)}function Y(){for(let T of x){let h=T.deref();h!==void 0&&(h.isRenderTarget===!0?B(h):F(h))}x.clear(),d.clear()}function Z(T){let h=n.get(T);if(h.__webglInit===void 0)return;let y=T.source,S=m.get(y);if(S){let C=S[h.__cacheKey];C.usedTimes--,C.usedTimes===0&&$(T),Object.keys(S).length===0&&m.delete(y)}n.remove(T)}function $(T){let h=n.get(T);i.deleteTexture(h.__webglTexture);let y=T.source,S=m.get(y);delete S[h.__cacheKey],a.memory.textures--}function se(T){let h=n.get(T);h.__depthDisposeCallback&&h.__depthDisposeCallback();let y=T.depthTexture;if(y&&y.renderTarget===T&&F(y),T.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(h.__webglFramebuffer[C]))for(let L=0;L<h.__webglFramebuffer[C].length;L++)i.deleteFramebuffer(h.__webglFramebuffer[C][L]);else i.deleteFramebuffer(h.__webglFramebuffer[C]);h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer[C])}else{if(Array.isArray(h.__webglFramebuffer))for(let C=0;C<h.__webglFramebuffer.length;C++)i.deleteFramebuffer(h.__webglFramebuffer[C]);else i.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&i.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let C=0;C<h.__webglColorRenderbuffer.length;C++)h.__webglColorRenderbuffer[C]&&i.deleteRenderbuffer(h.__webglColorRenderbuffer[C]);h.__webglDepthRenderbuffer&&i.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let S=T.textures;for(let C=0,L=S.length;C<L;C++){let G=n.get(S[C]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(S[C])}n.remove(T)}let te=0;function le(){te=0}function Se(){return te}function re(T){te=T}function Ee(){let T=te;return T>=s.maxTextures&&et("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,T}function oe(T){let h=[];return h.push(T.wrapS),h.push(T.wrapT),h.push(T.wrapR||0),h.push(T.magFilter),h.push(T.minFilter),h.push(T.anisotropy),h.push(T.internalFormat),h.push(T.format),h.push(T.type),h.push(T.generateMipmaps),h.push(T.mipmapsAutoUpdate),h.push(T.premultiplyAlpha),h.push(T.flipY),h.push(T.unpackAlignment),h.push(T.colorSpace),h.join()}function ve(T,h){let y=n.get(T);if(T.isVideoTexture&&me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&y.__version!==T.version){let S=T.image;if(S===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(S.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(y,T,h);return}}else T.isExternalTexture&&(y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,y.__webglTexture,i.TEXTURE0+h)}function we(T,h){let y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&y.__version!==T.version){ht(y,T,h);return}else T.isExternalTexture&&(y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,y.__webglTexture,i.TEXTURE0+h)}function De(T,h){let y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&y.__version!==T.version){ht(y,T,h);return}t.bindTexture(i.TEXTURE_3D,y.__webglTexture,i.TEXTURE0+h)}function Me(T,h){let y=n.get(T);if(T.version>0&&y.__version!==T.version){st(y,T,h);return}t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+h)}let Fe={[hn]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},$e={[Ft]:i.NEAREST,[pr]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[nn]:i.LINEAR_MIPMAP_LINEAR},We={[$f]:i.NEVER,[ru]:i.ALWAYS,[Qf]:i.LESS,[wa]:i.LEQUAL,[ed]:i.EQUAL,[su]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function ze(T,h){let y=h.magFilter,S=h.minFilter;if(h.type===$t&&h.format!==gi&&h.format!==Si&&e.has("OES_texture_float_linear")===!1&&((y!==Ft||S!==Ft&&S!==pr)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),y=Ft,S=S!==Ft&&S!==Ct&&h.mipmaps.length>0?pr:Ft),i.texParameteri(T,i.TEXTURE_WRAP_S,Fe[h.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Fe[h.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Fe[h.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,$e[y]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,$e[S]),h.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,We[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Ft||h.minFilter!==ga&&h.minFilter!==nn||h.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||n.get(h).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),n.get(h).__currentAnisotropy=h.anisotropy}}}function Ke(T,h){let y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,h.addEventListener("dispose",z),U(h));let S=h.source,C=m.get(S);C===void 0&&(C={},m.set(S,C));let L=oe(h);if(L!==T.__cacheKey){C[L]===void 0&&(C[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,y=!0),C[L].usedTimes++;let G=C[T.__cacheKey];G!==void 0&&(C[T.__cacheKey].usedTimes--,G.usedTimes===0&&$(h)),T.__cacheKey=L,T.__webglTexture=C[L].texture}return y}function Oe(T,h,y){return Math.floor(Math.floor(T/y)/h)}function pt(T,h,y,S){let L=T.updateRanges;if(L.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,h.width,h.height,y,S,h.data);else{L.sort((ie,D)=>ie.start-D.start);let G=0;for(let ie=1;ie<L.length;ie++){let D=L[G],K=L[ie],k=D.start+D.count,q=Oe(K.start,h.width,4),ae=Oe(D.start,h.width,4);K.start<=k+1&&q===ae&&Oe(K.start+K.count-1,h.width,4)===q?D.count=Math.max(D.count,K.start+K.count-D.start):(++G,L[G]=K)}L.length=G+1;let N=t.getParameter(i.UNPACK_ROW_LENGTH),V=t.getParameter(i.UNPACK_SKIP_PIXELS),X=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,h.width);for(let ie=0,D=L.length;ie<D;ie++){let K=L[ie],k=Math.floor(K.start/4),q=Math.ceil(K.count/4),ae=k%h.width,fe=Math.floor(k/h.width),ye=q,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,ae,fe,ye,he,y,S,h.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,N),t.pixelStorei(i.UNPACK_SKIP_PIXELS,V),t.pixelStorei(i.UNPACK_SKIP_ROWS,X)}}function ht(T,h,y){let S=i.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(S=i.TEXTURE_2D_ARRAY),h.isData3DTexture&&(S=i.TEXTURE_3D);let C=Ke(T,h),L=h.source;t.bindTexture(S,T.__webglTexture,i.TEXTURE0+y);let G=n.get(L);if(L.version!==G.__version||C===!0){if(t.activeTexture(i.TEXTURE0+y),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let he=_t.getPrimaries(_t.workingColorSpace),Ie=h.colorSpace===on?null:_t.getPrimaries(h.colorSpace),pe=h.colorSpace===on||he===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment);let V=b(h.image,!1,s.maxTextureSize);V=de(h,V);let X=r.convert(h.format,h.colorSpace),ie=r.convert(h.type),D=R(h.internalFormat,X,ie,h.normalized,h.colorSpace,h.isVideoTexture);ze(S,h);let K,k=h.mipmaps,q=h.isVideoTexture!==!0,ae=G.__version===void 0||C===!0,fe=L.dataReady,ye=_(h,V);if(h.isDepthTexture)D=p(h.format===Si,h.type),ae&&(q?t.texStorage2D(i.TEXTURE_2D,1,D,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,D,V.width,V.height,0,X,ie,null));else if(h.isDataTexture)if(k.length>0){q&&ae&&t.texStorage2D(i.TEXTURE_2D,ye,D,k[0].width,k[0].height);for(let he=0,Ie=k.length;he<Ie;he++)K=k[he],q?fe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,K.width,K.height,X,ie,K.data):t.texImage2D(i.TEXTURE_2D,he,D,K.width,K.height,0,X,ie,K.data);h.generateMipmaps=!1}else q?(ae&&t.texStorage2D(i.TEXTURE_2D,ye,D,V.width,V.height),fe&&pt(h,V,X,ie)):t.texImage2D(i.TEXTURE_2D,0,D,V.width,V.height,0,X,ie,V.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){q&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,D,k[0].width,k[0].height,V.depth);for(let he=0,Ie=k.length;he<Ie;he++)if(K=k[he],h.format!==_n)if(X!==null)if(q){if(fe)if(h.layerUpdates.size>0){let pe=mu(K.width,K.height,h.format,h.type);for(let be of h.layerUpdates){let Ue=K.data.subarray(be*pe/K.data.BYTES_PER_ELEMENT,(be+1)*pe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,be,K.width,K.height,1,X,Ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,K.width,K.height,V.depth,X,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,D,K.width,K.height,V.depth,0,K.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,K.width,K.height,V.depth,X,ie,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,D,K.width,K.height,V.depth,0,X,ie,K.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{q&&ae&&t.texStorage2D(i.TEXTURE_2D,ye,D,k[0].width,k[0].height);for(let he=0,Ie=k.length;he<Ie;he++)K=k[he],h.format!==_n?X!==null?q?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,K.width,K.height,X,K.data):t.compressedTexImage2D(i.TEXTURE_2D,he,D,K.width,K.height,0,K.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?fe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,K.width,K.height,X,ie,K.data):t.texImage2D(i.TEXTURE_2D,he,D,K.width,K.height,0,X,ie,K.data)}else if(h.isDataArrayTexture)if(q){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,D,V.width,V.height,V.depth),fe)if(h.layerUpdates.size>0){let he=mu(V.width,V.height,h.format,h.type);for(let Ie of h.layerUpdates){let pe=V.data.subarray(Ie*he/V.data.BYTES_PER_ELEMENT,(Ie+1)*he/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,V.width,V.height,1,X,ie,pe)}h.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,X,ie,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,V.width,V.height,V.depth,0,X,ie,V.data);else if(h.isData3DTexture)q?(ae&&t.texStorage3D(i.TEXTURE_3D,ye,D,V.width,V.height,V.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,X,ie,V.data)):t.texImage3D(i.TEXTURE_3D,0,D,V.width,V.height,V.depth,0,X,ie,V.data);else if(h.isFramebufferTexture){if(ae)if(q)t.texStorage2D(i.TEXTURE_2D,ye,D,V.width,V.height);else{let he=V.width,Ie=V.height;for(let pe=0;pe<ye;pe++)t.texImage2D(i.TEXTURE_2D,pe,D,he,Ie,0,X,ie,null),he>>=1,Ie>>=1}}else if(h.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==he){he.appendChild(V),d.add(h),he.onpaint=Ue=>{let ft=Ue.changedElements;for(let ct of d)ft.includes(ct.image)&&(ct.needsUpdate=!0)},he.requestPaint();return}let Ie;try{Ie=he.getElementImageDefaultSize(V)}catch(Ue){if(Ue.name!=="InvalidStateError")throw Ue;he.requestPaint();return}let pe=Math.ceil(Ie.width),be=Math.ceil(Ie.height);if(pe===0||be===0)return;(ae||T.__width!==pe||T.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,pe,be,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=pe,T.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,V,{width:pe,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(k.length>0){if(q&&ae){let he=O(k[0]);t.texStorage2D(i.TEXTURE_2D,ye,D,he.width,he.height)}for(let he=0,Ie=k.length;he<Ie;he++)K=k[he],q?fe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,X,ie,K):t.texImage2D(i.TEXTURE_2D,he,D,X,ie,K);h.generateMipmaps=!1}else if(q){if(ae){let he=O(V);t.texStorage2D(i.TEXTURE_2D,ye,D,he.width,he.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X,ie,V)}else t.texImage2D(i.TEXTURE_2D,0,D,X,ie,V);E(h)&&h.mipmapsAutoUpdate===!0&&A(S),G.__version=L.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function st(T,h,y){if(h.image.length!==6)return;let S=Ke(T,h),C=h.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+y);let L=n.get(C);if(C.version!==L.__version||S===!0){t.activeTexture(i.TEXTURE0+y);let G=_t.getPrimaries(_t.workingColorSpace),N=h.colorSpace===on?null:_t.getPrimaries(h.colorSpace),V=h.colorSpace===on||G===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let X=h.isCompressedTexture||h.image[0].isCompressedTexture,ie=h.image[0]&&h.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!X&&!ie?D[be]=b(h.image[be],!0,s.maxCubemapSize):D[be]=ie?h.image[be].image:h.image[be],D[be]=de(h,D[be]);let K=D[0],k=r.convert(h.format,h.colorSpace),q=r.convert(h.type),ae=R(h.internalFormat,k,q,h.normalized,h.colorSpace),fe=h.isVideoTexture!==!0,ye=L.__version===void 0||S===!0,he=C.dataReady,Ie=_(h,K);ze(i.TEXTURE_CUBE_MAP,h);let pe;if(h.isDepthTexture){if(ae=p(h.format===Si,h.type),ye)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ae,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ae,K.width,K.height,0,k,q,null)}else if(X){fe&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ae,K.width,K.height);for(let be=0;be<6;be++){pe=D[be].mipmaps;for(let Ue=0;Ue<pe.length;Ue++){let ft=pe[Ue];h.format!==_n?k!==null?fe?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,0,0,ft.width,ft.height,k,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,ae,ft.width,ft.height,0,ft.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,0,0,ft.width,ft.height,k,q,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,ae,ft.width,ft.height,0,k,q,ft.data)}}}else{if(pe=h.mipmaps,fe&&ye){pe.length>0&&Ie++;let be=O(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ae,be.width,be.height)}for(let be=0;be<6;be++)if(ie){fe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,k,q,D[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ae,D[be].width,D[be].height,0,k,q,D[be].data);for(let Ue=0;Ue<pe.length;Ue++){let ct=pe[Ue].image[be].image;fe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,0,0,ct.width,ct.height,k,q,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,ae,ct.width,ct.height,0,k,q,ct.data)}}else{fe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,k,q,D[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ae,k,q,D[be]);for(let Ue=0;Ue<pe.length;Ue++){let ft=pe[Ue];fe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,0,0,k,q,ft.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,ae,k,q,ft.image[be])}}}E(h)&&h.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),L.__version=C.version,h.onUpdate&&h.onUpdate(h)}T.__version=h.version}function Je(T,h,y,S,C,L){let G=r.convert(y.format,y.colorSpace),N=r.convert(y.type),V=R(y.internalFormat,G,N,y.normalized,y.colorSpace),X=n.get(h),ie=n.get(y);if(ie.__renderTarget=h,!X.__hasExternalTextures){let D=Math.max(1,h.width>>L),K=Math.max(1,h.height>>L);C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?t.texImage3D(C,L,V,D,K,h.depth,0,G,N,null):t.texImage2D(C,L,V,D,K,0,G,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ee(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,S,C,ie.__webglTexture,0,j(h)):(C===i.TEXTURE_2D||C>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,S,C,ie.__webglTexture,L),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(T,h,y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),h.depthBuffer){let S=h.depthTexture,C=S&&S.isDepthTexture?S.type:null,L=p(h.stencilBuffer,C),G=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(h)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(h),L,h.width,h.height):y?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(h),L,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,L,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,T)}else{let S=h.textures;for(let C=0;C<S.length;C++){let L=S[C],G=r.convert(L.format,L.colorSpace),N=r.convert(L.type),V=R(L.internalFormat,G,N,L.normalized,L.colorSpace);ee(h)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(h),V,h.width,h.height):y?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(h),V,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,V,h.width,h.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(T,h,y){let S=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let C=n.get(h.depthTexture);C.__renderTarget=h;let L=S?h.depthTexture.image[0]:h.depthTexture.image;(!C.__webglTexture||L.width!==h.width||L.height!==h.height)&&(L.width=h.width,L.height=h.height,h.depthTexture.needsUpdate=!0),S?Me(h.depthTexture,0):ve(h.depthTexture,0);let G=C.__webglTexture,N=j(h),V=S?i.TEXTURE_CUBE_MAP_POSITIVE_X+y:i.TEXTURE_2D,X=h.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(h.depthTexture.format===gi)ee(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,V,G,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,X,V,G,0);else if(h.depthTexture.format===Si)ee(h)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,V,G,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,X,V,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(T){let h=n.get(T),y=T.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==T.depthTexture){let S=T.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),S){let C=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,S.removeEventListener("dispose",C)};S.addEventListener("dispose",C),h.__depthDisposeCallback=C}h.__boundDepthTexture=S}if(T.depthTexture&&!h.__autoAllocateDepthBuffer)if(y)for(let S=0;S<6;S++)rt(h.__webglFramebuffer[S],T,S);else T.texture.mipmaps.length>0?rt(h.__webglFramebuffer[0],T,0):rt(h.__webglFramebuffer,T,0);else if(y){h.__webglDepthbuffer=[];for(let S=0;S<6;S++)if(t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[S]),h.__webglDepthbuffer[S]===void 0)h.__webglDepthbuffer[S]=i.createRenderbuffer(),Qe(h.__webglDepthbuffer[S],T,!1);else{let C=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=h.__webglDepthbuffer[S];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,L)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=i.createRenderbuffer(),Qe(h.__webglDepthbuffer,T,!1);else{let C=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=h.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,L)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(T,h,y){let S=n.get(T);h!==void 0&&Je(S.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),y!==void 0&&dt(T)}function At(T){let h=T.texture,y=n.get(T),S=n.get(h);T.addEventListener("dispose",H),U(T);let C=T.textures,L=T.isWebGLCubeRenderTarget===!0,G=C.length>1;if(G||(S.__webglTexture===void 0&&(S.__webglTexture=i.createTexture()),S.__version=h.version,a.memory.textures++),L){y.__webglFramebuffer=[];for(let N=0;N<6;N++)if(h.mipmaps.length>0){y.__webglFramebuffer[N]=[];for(let V=0;V<h.mipmaps.length;V++)y.__webglFramebuffer[N][V]=i.createFramebuffer()}else y.__webglFramebuffer[N]=i.createFramebuffer()}else{if(h.mipmaps.length>0){y.__webglFramebuffer=[];for(let N=0;N<h.mipmaps.length;N++)y.__webglFramebuffer[N]=i.createFramebuffer()}else y.__webglFramebuffer=i.createFramebuffer();if(G)for(let N=0,V=C.length;N<V;N++){let X=n.get(C[N]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ee(T)===!1){y.__webglMultisampledFramebuffer=i.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let N=0;N<C.length;N++){let V=C[N];y.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,y.__webglColorRenderbuffer[N]);let X=r.convert(V.format,V.colorSpace),ie=r.convert(V.type),D=R(V.internalFormat,X,ie,V.normalized,V.colorSpace,T.isXRRenderTarget===!0),K=j(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,y.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(y.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture),ze(i.TEXTURE_CUBE_MAP,h);for(let N=0;N<6;N++)if(h.mipmaps.length>0)for(let V=0;V<h.mipmaps.length;V++)Je(y.__webglFramebuffer[N][V],T,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,V);else Je(y.__webglFramebuffer[N],T,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);E(h)?A(i.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(G){for(let N=0,V=C.length;N<V;N++){let X=C[N],ie=n.get(X),D=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,ie.__webglTexture),ze(D,X),Je(y.__webglFramebuffer,T,X,i.COLOR_ATTACHMENT0+N,D,0),E(X)&&A(D)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(N=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,S.__webglTexture),ze(N,h),h.mipmaps.length>0)for(let V=0;V<h.mipmaps.length;V++)Je(y.__webglFramebuffer[V],T,h,i.COLOR_ATTACHMENT0,N,V);else Je(y.__webglFramebuffer,T,h,i.COLOR_ATTACHMENT0,N,0);E(h)?A(N):h.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&dt(T)}function J(T){let h=T.textures;for(let y=0,S=h.length;y<S;y++){let C=h[y];if(E(C)&&C.mipmapsAutoUpdate===!0){let L=P(T),G=n.get(C).__webglTexture;t.bindTexture(L,G),A(L),t.unbindTexture()}}}let Ae=[];function Te(T){if(T.samples>0){if(ee(T)===!1){let h=T.textures,y=T.width,S=T.height,C=i.COLOR_BUFFER_BIT,L=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(T),N=h.length>1;if(N)for(let X=0;X<h.length;X++)t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let X=0;X<h.length;X++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(C|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(C|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[X]);let ie=n.get(h[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,y,S,0,0,y,S,C,i.NEAREST),o===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+X),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ae.push(L),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let X=0;X<h.length;X++){t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,G.__webglColorRenderbuffer[X]);let ie=n.get(h[X]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let h=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[h])}}}function j(T){return Math.min(s.maxSamples,T.samples)}function ee(T){let h=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function me(T){let h=a.render.frame;u.get(T)!==h&&(u.set(T,h),T.update())}function de(T,h){let y=T.colorSpace,S=T.format,C=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||y!==dn&&y!==on&&(_t.getTransfer(y)===Lt?(S!==_n||C!==mn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",y)),h}function O(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=le,this.getTextureUnits=Se,this.setTextureUnits=re,this.setTexture2D=ve,this.setTexture2DArray=we,this.setTexture3D=De,this.setTextureCube=Me,this.rebindTextures=it,this.setupRenderTarget=At,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ee,this.dispose=Y}function dy(i,e){function t(n,s=on){let r,a=_t.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===$l)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===$t)return i.FLOAT;if(n===Qt)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===_n)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===gr)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===va||n===xa||n===ba||n===ya)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Qo||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===_a||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===bc||n===yc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Ma||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,d=null,f=null,m=null,x=null,w=typeof XRWebGLBinding<"u",v=new Tu,g={},b=t.getContextAttributes(),E=null,A=null,P=[],R=[],p=new tt,_=null,U=null,I=new an;I.viewport=new ke;let z=new an;z.viewport=new ke;let H=[I,z],F=new Ho,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ve=P[oe];return ve===void 0&&(ve=new Qs,P[oe]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(oe){let ve=P[oe];return ve===void 0&&(ve=new Qs,P[oe]=ve),ve.getGripSpace()},this.getHand=function(oe){let ve=P[oe];return ve===void 0&&(ve=new Qs,P[oe]=ve),ve.getHandSpace()};function Z(oe){let ve=R.indexOf(oe.inputSource);if(ve===-1)return;let we=P[ve];we!==void 0&&(we.update(oe.inputSource,oe.frame,l||a),we.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",se);for(let oe=0;oe<P.length;oe++){let ve=R[oe];ve!==null&&(R[oe]=null,P[oe].disconnect(ve))}B=null,Y=null,v.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(E),m=null,f=null,d=null,s=null,A=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),U!==null){let oe=U.camera;oe.fov=U.fov,oe.zoom=U.zoom,oe.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){c=oe,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",se),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,De=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?Si:gi,De=b.stencil?As:Nn);let Fe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Xt(f.textureWidth,f.textureHeight,{format:_n,type:mn,depthTexture:new Xn(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new Xt(m.framebufferWidth,m.framebufferHeight,{format:_n,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function se(oe){for(let ve=0;ve<oe.removed.length;ve++){let we=oe.removed[ve],De=R.indexOf(we);De>=0&&(R[De]=null,P[De].disconnect(we))}for(let ve=0;ve<oe.added.length;ve++){let we=oe.added[ve],De=R.indexOf(we);if(De===-1){for(let Fe=0;Fe<P.length;Fe++)if(Fe>=R.length){R.push(we),De=Fe;break}else if(R[Fe]===null){R[Fe]=we,De=Fe;break}if(De===-1)break}let Me=P[De];Me&&Me.connect(we)}}function te(oe,ve){ve===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ve.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ve=oe.near,we=oe.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(we=v.depthFar)),F.near=z.near=I.near=ve,F.far=z.far=I.far=we,(B!==F.near||Y!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,Y=F.far),F.layers.mask=oe.layers.mask|6,I.layers.mask=F.layers.mask&-5,z.layers.mask=F.layers.mask&-3;let De=oe.parent,Me=F.cameras;te(F,De);for(let Fe=0;Fe<Me.length;Fe++)te(Me[Fe],De);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&oe.isPerspectiveCamera&&(U={camera:oe,fov:oe.fov,zoom:oe.zoom}),le(oe,F,De)};function le(oe,ve,we){we===null?oe.matrix.copy(ve.matrixWorld):(oe.matrix.copy(we.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ve.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ve.projectionMatrix),oe.projectionMatrixInverse.copy(ve.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ys*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&m===null))return o},this.setFoveation=function(oe){o=oe,f!==null&&(f.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(oe){return g[oe]};let Se=null;function re(oe,ve){if(u=ve.getViewerPose(l||a),x=ve,u!==null){let we=u.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let De=!1;we.length!==F.cameras.length&&(F.cameras.length=0,De=!0);for(let We=0;We<we.length;We++){let ze=we[We],Ke=null;if(m!==null)Ke=m.getViewport(ze);else{let pt=d.getViewSubImage(f,ze);Ke=pt.viewport,We===0&&(e.setRenderTargetTextures(A,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(A))}let Oe=H[We];Oe===void 0&&(Oe=new an,Oe.layers.enable(We),Oe.viewport=new ke,H[We]=Oe),Oe.matrix.fromArray(ze.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ze.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),We===0&&(F.matrix.copy(Oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),De===!0&&F.cameras.push(Oe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=n.getBinding();let We=d.getDepthInformation(we[0]);We&&We.isValid&&We.texture&&v.init(We,s.renderState)}if(Me&&Me.includes("camera-access")&&w){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<we.length;We++){let ze=we[We].camera;if(ze){let Ke=g[ze];Ke||(Ke=new ta,g[ze]=Ke);let Oe=d.getCameraImage(ze);Ke.sourceTexture=Oe}}}}for(let we=0;we<P.length;we++){let De=R[we],Me=P[we];De!==null&&Me!==void 0&&Me.update(De,ve,l||a)}Se&&Se(oe,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),x=null}let Ee=new Ld;Ee.setAnimationLoop(re),this.setAnimationLoop=function(oe){Se=oe},this.dispose=function(){}}},gy=new Ve,Vd=new at;Vd.set(-1,0,0,0,1,0,0,0,1);function vy(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,fu(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,b,E,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),d(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,A)):g.isMeshMatcapMaterial?(r(v,g),x(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),w(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&c(v,g)):g.isPointsMaterial?o(v,g,b,E):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===pn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===pn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let b=e.get(g),E=b.envMap,A=b.envMapRotation;E&&(v.envMap.value=E,v.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Vd),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function c(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function o(v,g,b,E){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*b,v.scale.value=E*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,b){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,g){g.matcap&&(v.matcap.value=g.matcap)}function w(v,g){let b=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,e,t,n){let s={},r={};function a(b,E){let A=E.program;n.uniformBlockBinding(b,A,s[b.id])}function c(b,E){let A=s[b.id];A===void 0&&(x(b),A=o(b),s[b.id]=A,b.addEventListener("dispose",v));let P=E.program;n.updateUBOMapping(b,P);let R=e.render.frame;r[b.id]!==R&&(l(b),r[b.id]=R)}function o(b){let E=i.createBuffer(),A=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(b){let E=s[b.id],A=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,p=A.length;R<p;R++){let _=A[R];if(Array.isArray(_))for(let U=0,I=_.length;U<I;U++)u(_[U],R,U,P);else u(_,R,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,E,A,P){if(f(b,E,A,P)===!0){let R=b.__offset,p=b.value;if(Array.isArray(p)){let _=0;for(let U=0;U<p.length;U++){let I=p[U],z=w(I,!0);d(I,b.__data,_),_+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,b.__data)}}function d(b,E,A){typeof b=="number"||typeof b=="boolean"?E[A]=b:b.isMatrix3?(E[A]=b.elements[0],E[A+1]=b.elements[1],E[A+2]=b.elements[2],E[A+3]=0,E[A+4]=b.elements[3],E[A+5]=b.elements[4],E[A+6]=b.elements[5],E[A+7]=0,E[A+8]=b.elements[6],E[A+9]=b.elements[7],E[A+10]=b.elements[8],E[A+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-A),A):b.toArray(E,A)}function f(b,E,A,P){let R=b.value,p=E+"_"+A;if(Array.isArray(R)){P[p]===void 0&&(P[p]=[]);let _=P[p],U=!1;for(let I=0;I<R.length;I++)m(R[I],_,I)===!0&&(U=!0);return U}return m(R,P,p)}function m(b,E,A){if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:ArrayBuffer.isView(b)?E[A]=b.slice():E[A]=b.clone(),!0;{let P=E[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return E[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function x(b){let E=b.uniforms,A=0,P=16;for(let p=0,_=E.length;p<_;p++){let U=Array.isArray(E[p])?E[p]:[E[p]];for(let I=0,z=U.length;I<z;I++){let H=U[I],F=Array.isArray(H.value)?H.value:[H.value],B=Array.isArray(E[p])||Array.isArray(H.value),Y=A;for(let $=0,se=F.length;$<se;$++){let te=F[$],le=w(te,B),Se=A%P,re=Se%le.boundary,Ee=Se+re;A+=re,Ee!==0&&P-Ee<le.storage&&(A+=P-Ee),$===0&&(Y=A),A+=le.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((A-Y)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Y}}let R=A%P;return R>0&&(A+=P-R),b.__size=A,b.__cache={},this}function w(b,E){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function v(b){let E=b.target;E.removeEventListener("dispose",v),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:c,dispose:g}}var by=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function yy(){return Ai===null&&(Ai=new zn(by,16,16,wi,Qt),Ai.name="DFG_LUT",Ai.minFilter=Ct,Ai.magFilter=Ct,Ai.wrapS=fn,Ai.wrapT=fn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Uc=class{constructor(e={}){let{canvas:t=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=mn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let w=m,v=new Set([Zo,Jo,Yo]),g=new Set([mn,Nn,mr,As,Ko,jo]),b=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,R=null,p=[],_=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,H=null,F=null,B=null,Y=null;this._outputColorSpace=rn;let Z=0,$=0,se=null,te=-1,le=null,Se=new ke,re=new ke,Ee=null,oe=new ut(0),ve=0,we=t.width,De=t.height,Me=1,Fe=null,$e=null,We=new ke(0,0,we,De),ze=new ke(0,0,we,De),Ke=!1,Oe=new bi,pt=new Po,ht=!1,st=!1,Je=new Ve,Qe=new ue,rt=new ke,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function At(){return se===null?Me:1}let J=n;function Ae(M,W){return t.getContext(M,W)}let Te,j,ee,me,de,O,T,h,y,S,C,L,G,N,V,X,ie,D,K,k,q,ae,fe;try{let M={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",be,!1),J===null){let W="webgl2";if(J=Ae(W,M),J===null)throw Ae(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(M){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ot("WebGLRenderer: "+M.message),M}function ye(){Te=new Ix(J),Te.init(),q=new dy(J,Te),j=new yx(J,Te,e,q),ee=new hy(J,Te),j.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),F=J.createFramebuffer(),B=J.createFramebuffer(),Y=J.createFramebuffer(),me=new Fx(J),de=new Zb,O=new fy(J,Te,ee,de,j,q,me),T=new Px(I),h=new D0(J),ae=new xx(J,h),y=new Lx(J,h,me,ae),S=new Ux(J,y,h,ae,me),D=new Nx(J,j,O),V=new _x(de),C=new Jb(I,T,Te,j,ae,V),L=new vy(I,de),G=new Qb,N=new ry(Te),ie=new vx(I,T,ee,S,x,o),X=new uy(I,S,j),fe=new xy(J,me,j,ee),K=new bx(J,Te,me),k=new Dx(J,Te,me),me.programs=C.programs,I.capabilities=j,I.extensions=Te,I.properties=de,I.renderLists=G,I.shadowMap=X,I.state=ee,I.info=me}w!==mn&&(U=new Bx(w,t.width,t.height,c,s,r));let he=new Au(I,J);this.xr=he,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let M=Te.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Te.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(M){M===void 0||M===Me||(Me=M,this.setSize(we,De,!1))},this.getSize=function(M){return M.set(we,De)},this.setSize=function(M,W,Q=!0){if(he.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}we=M,De=W,t.width=Math.floor(M*Me),t.height=Math.floor(W*Me),Q===!0&&(t.style.width=M+"px",t.style.height=W+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,W)},this.getDrawingBufferSize=function(M){return M.set(we*Me,De*Me).floor()},this.setDrawingBufferSize=function(M,W,Q){we=M,De=W,Me=Q,t.width=Math.floor(M*Q),t.height=Math.floor(W*Q),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,W)},this.setEffects=function(M){if(w===mn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let W=0;W<M.length;W++)if(M[W].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Se)},this.getViewport=function(M){return M.copy(We)},this.setViewport=function(M,W,Q,ne){M.isVector4?We.set(M.x,M.y,M.z,M.w):We.set(M,W,Q,ne),ee.viewport(Se.copy(We).multiplyScalar(At()).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,W,Q,ne){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,W,Q,ne),ee.scissor(re.copy(ze).multiplyScalar(At()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(M){ee.setScissorTest(Ke=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){$e=M},this.getClearColor=function(M){return M.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(M=!0,W=!0,Q=!0){let ne=0;if(M){let ce=!1;if(se!==null){let Pe=se.texture.format;ce=v.has(Pe)}if(ce){let Pe=se.texture.type,He=g.has(Pe),Le=ie.getClearColor(),Ce=ie.getClearAlpha(),qe=Le.r,nt=Le.g,wt=Le.b;He?(b[0]=qe,b[1]=nt,b[2]=wt,b[3]=Ce,J.clearBufferuiv(J.COLOR,0,b)):(E[0]=qe,E[1]=nt,E[2]=wt,E[3]=Ce,J.clearBufferiv(J.COLOR,0,E))}else ne|=J.COLOR_BUFFER_BIT}W&&(ne|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(ne|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&J.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),U!==null&&U.dispose(),ie.dispose(),G.dispose(),N.dispose(),O.dispose(),de.dispose(),T.dispose(),S.dispose(),y.dispose(),ae.dispose(),fe.dispose(),C.dispose(),he.dispose(),he.removeEventListener("sessionstart",zt),he.removeEventListener("sessionend",Et),Wt.stop()};function Ie(M){M.preventDefault(),Wr("WebGLRenderer: Context Lost."),z=!0}function pe(){Wr("WebGLRenderer: Context Restored."),z=!1;let M=me.autoReset,W=X.enabled,Q=X.autoUpdate,ne=X.needsUpdate,ce=X.type;ye(),me.autoReset=M,X.enabled=W,X.autoUpdate=Q,X.needsUpdate=ne,X.type=ce}function be(M){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ue(M){let W=M.target;W.removeEventListener("dispose",Ue),ft(W)}function ft(M){ct(M),de.remove(M)}function ct(M){let W=de.get(M).programs;W!==void 0&&(W.forEach(function(Q){C.releaseProgram(Q)}),(M.isShaderMaterial||M.isNodeMaterial)&&C.releaseShaderCache(M))}this.renderBufferDirect=function(M,W,Q,ne,ce,Pe){W===null&&(W=dt);let He=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Le=ge(M,W,Q,ne,ce);ee.setMaterial(ne,He);let Ce=Q.index,qe=1;if(ne.wireframe===!0){if(Ce=y.getWireframeAttribute(Q),Ce===void 0)return;qe=2}let nt=Q.drawRange,wt=Q.attributes.position,Ye=nt.start*qe,Tt=(nt.start+nt.count)*qe;Pe!==null&&(Ye=Math.max(Ye,Pe.start*qe),Tt=Math.min(Tt,(Pe.start+Pe.count)*qe)),Ce!==null?(Ye=Math.max(Ye,0),Tt=Math.min(Tt,Ce.count)):wt!=null&&(Ye=Math.max(Ye,0),Tt=Math.min(Tt,wt.count));let Jt=Tt-Ye;if(Jt<0||Jt===1/0)return;ae.setup(ce,ne,Le,Q,Ce);let kt,Ot=K;if(Ce!==null&&(kt=h.get(Ce),Ot=k,Ot.setIndex(kt)),ce.isMesh)ne.wireframe===!0?(ee.setLineWidth(ne.wireframeLinewidth*At()),Ot.setMode(J.LINES)):Ot.setMode(J.TRIANGLES);else if(ce.isLine){let gn=ne.linewidth;gn===void 0&&(gn=1),ee.setLineWidth(gn*At()),ce.isLineSegments?Ot.setMode(J.LINES):ce.isLineLoop?Ot.setMode(J.LINE_LOOP):Ot.setMode(J.LINE_STRIP)}else ce.isPoints?Ot.setMode(J.POINTS):ce.isSprite&&Ot.setMode(J.TRIANGLES);if(ce.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let gn=ce._multiDrawStarts,je=ce._multiDrawCounts,An=ce._multiDrawCount,Pt=Ce?h.get(Ce).bytesPerElement:1,hs=de.get(ne).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)hs.setValue(J,"_gl_DrawID",vn),Ot.render(gn[vn]/Pt,je[vn])}else if(ce.isInstancedMesh)Ot.renderInstances(Ye,Jt,ce.count);else if(Q.isInstancedBufferGeometry){let gn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,je=Math.min(Q.instanceCount,gn);Ot.renderInstances(Ye,Jt,je)}else Ot.render(Ye,Jt)};function lt(M,W,Q,ne){H!==null&&M.isNodeMaterial&&H.setObject(ne,M),ht===!0&&V.setState(M,Q,!1),M.transparent===!0&&M.side===xt&&M.forceSinglePass===!1?(M.side=pn,M.needsUpdate=!0,ui(M,W,ne),M.side=Kn,M.needsUpdate=!0,ui(M,W,ne),M.side=xt):ui(M,W,ne)}this.compile=function(M,W,Q=null){Q===null&&(Q=M),H!==null&&H.renderStart(M,W,Q),R=N.get(Q),R.init(W),_.push(R),Q.traverseVisible(function(ce){ce.isLight&&ce.layers.test(W.layers)&&(R.pushLight(ce),ce.castShadow&&R.pushShadow(ce))}),M!==Q&&M.traverseVisible(function(ce){ce.isLight&&ce.layers.test(W.layers)&&(R.pushLight(ce),ce.castShadow&&R.pushShadow(ce))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),st=this.localClippingEnabled,ht=V.init(this.clippingPlanes,st),ht===!0&&V.setGlobalState(this.clippingPlanes,W),H!==null&&X.render(R.state.shadowsArray,Q,W);let ne=new Set;return M.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Pe=ce.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Le=Pe[He];lt(Le,Q,W,ce),ne.add(Le)}else lt(Pe,Q,W,ce),ne.add(Pe)}),R=_.pop(),H!==null&&H.renderEnd(),ne},this.compileAsync=function(M,W,Q=null){let ne=this.compile(M,W,Q);return new Promise(ce=>{function Pe(){if(ne.forEach(function(He){let Ce=de.get(He).currentProgram;(Ce===void 0||Ce.isReady())&&ne.delete(He)}),ne.size===0){ce(M);return}setTimeout(Pe,10)}Te.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Nt=null;function Yt(M){Nt&&Nt(M)}function zt(){Wt.stop()}function Et(){Wt.start()}let Wt=new Ld;Wt.setAnimationLoop(Yt),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(M){Nt=M,he.setAnimationLoop(M),M===null?Wt.stop():Wt.start()},he.addEventListener("sessionstart",zt),he.addEventListener("sessionend",Et),this.render=function(M,W){if(W!==void 0&&W.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;H!==null&&H.renderStart(M,W);let Q=he.enabled===!0&&he.isPresenting===!0,ne=U!==null&&(se===null||Q)&&U.begin(I,se);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,W,se),R=N.get(M,_.length),R.init(W),R.state.textureUnits=O.getTextureUnits(),_.push(R),Je.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?pt.setFromArrayCamera(W):Oe.setFromProjectionMatrix(Je,qn,W.reversedDepth),st=this.localClippingEnabled,ht=V.init(this.clippingPlanes,st),P=G.get(M,p.length),P.init(),p.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let He=I.xr.getDepthSensingMesh();He!==null&&Dt(He,W,-1/0,I.sortObjects)}Dt(M,W,0,I.sortObjects),P.finish(),H!==null&&H.updateLights(R.state.lightsArray),I.sortObjects===!0&&P.sort(Fe,$e),it=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,it&&ie.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),ht===!0&&V.beginShadows();let ce=R.state.shadowsArray;if(X.render(ce,M,W),ht===!0&&V.endShadows(),(ne&&U.hasRenderPass())===!1){let He=P.opaque,Le=P.transmissive;if(R.setupLights(),W.isArrayCamera){let Ce=W.cameras;if(Le.length>0)for(let qe=0,nt=Ce.length;qe<nt;qe++){let wt=Ce[qe];en(He,Le,M,wt)}it&&ie.render(M);for(let qe=0,nt=Ce.length;qe<nt;qe++){let wt=Ce[qe];wn(P,M,wt,wt.viewport)}}else Le.length>0&&en(He,Le,M,W),it&&ie.render(M),wn(P,M,W)}se!==null&&$===0&&(O.updateMultisampleRenderTarget(se),O.updateRenderTargetMipmap(se)),ne&&U.end(I),M.isScene===!0&&M.onAfterRender(I,M,W),ae.resetDefaultState(),te=-1,le=null,_.pop(),_.length>0?(R=_[_.length-1],O.setTextureUnits(R.state.textureUnits),ht===!0&&V.setGlobalState(I.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,H!==null&&H.renderEnd()};function Dt(M,W,Q,ne){if(M.visible===!1)return;if(M.layers.test(W.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(W);else if(M.isLight)R.pushLight(M),M.castShadow&&R.pushShadow(M);else if(M.isSprite){let He=W.isArrayCamera?pt:Oe;if(!M.frustumCulled||M.intersectsFrustum(He)){ne&&rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Je);let Le=S.update(M),Ce=M.material;Ce.visible&&P.push(M,Le,Ce,Q,rt.z,null,W)}}else if(M.isMesh||M.isLine||M.isPoints){let He=W.isArrayCamera?pt:Oe;if(!M.frustumCulled||M.intersectsFrustum(He)){let Le=S.update(M),Ce=M.material;if(ne&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),rt.copy(M.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),rt.copy(Le.boundingSphere.center)),rt.applyMatrix4(M.matrixWorld).applyMatrix4(Je)),Array.isArray(Ce)){let qe=Le.groups;for(let nt=0,wt=qe.length;nt<wt;nt++){let Ye=qe[nt],Tt=Ce[Ye.materialIndex];Tt&&Tt.visible&&P.push(M,Le,Tt,Q,rt.z,Ye,W)}}else Ce.visible&&P.push(M,Le,Ce,Q,rt.z,null,W)}}}let Pe=M.children;for(let He=0,Le=Pe.length;He<Le;He++)Dt(Pe[He],W,Q,ne)}function wn(M,W,Q,ne){let{opaque:ce,transmissive:Pe,transparent:He}=M;R.setupLightsView(Q),ht===!0&&V.setGlobalState(I.clippingPlanes,Q),ne&&ee.viewport(Se.copy(ne)),ce.length>0&&ci(ce,W,Q),Pe.length>0&&ci(Pe,W,Q),He.length>0&&ci(He,W,Q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function en(M,W,Q,ne){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ne.id]===void 0){let Ye=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ne.id]=new Xt(1,1,{generateMipmaps:!0,type:Ye?Qt:mn,minFilter:nn,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Pe=R.state.transmissionRenderTarget[ne.id],He=ne.viewport||Se;Pe.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);let Le=I.getRenderTarget(),Ce=I.getActiveCubeFace(),qe=I.getActiveMipmapLevel();I.setRenderTarget(Pe),I.getClearColor(oe),ve=I.getClearAlpha(),ve<1&&I.setClearColor(16777215,.5),I.clear(),it&&ie.render(Q);let nt=I.toneMapping;I.toneMapping=jn;let wt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),R.setupLightsView(ne),ht===!0&&V.setGlobalState(I.clippingPlanes,ne),ci(M,Q,ne),O.updateMultisampleRenderTarget(Pe),O.updateRenderTargetMipmap(Pe),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Tt=0,Jt=W.length;Tt<Jt;Tt++){let kt=W[Tt],{object:Ot,geometry:gn,material:je,group:An}=kt;if(je.side===xt&&Ot.layers.test(ne.layers)){let Pt=je.side;je.side=pn,je.needsUpdate=!0,Tn(Ot,Q,ne,gn,je,An),je.side=Pt,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(O.updateMultisampleRenderTarget(Pe),O.updateRenderTargetMipmap(Pe))}I.setRenderTarget(Le,Ce,qe),I.setClearColor(oe,ve),wt!==void 0&&(ne.viewport=wt),I.toneMapping=nt}function ci(M,W,Q){let ne=W.isScene===!0?W.overrideMaterial:null;for(let ce=0,Pe=M.length;ce<Pe;ce++){let He=M[ce],{object:Le,geometry:Ce,group:qe}=He,nt=He.material;nt.allowOverride===!0&&ne!==null&&(nt=ne),Le.layers.test(Q.layers)&&Tn(Le,W,Q,Ce,nt,qe)}}function Tn(M,W,Q,ne,ce,Pe){H!==null&&ce.isNodeMaterial&&H.setObject(M,ce),M.onBeforeRender(I,W,Q,ne,ce,Pe),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),ce.onBeforeRender(I,W,Q,ne,M,Pe),ce.transparent===!0&&ce.side===xt&&ce.forceSinglePass===!1?(ce.side=pn,ce.needsUpdate=!0,I.renderBufferDirect(Q,W,ne,ce,M,Pe),ce.side=Kn,ce.needsUpdate=!0,I.renderBufferDirect(Q,W,ne,ce,M,Pe),ce.side=xt):I.renderBufferDirect(Q,W,ne,ce,M,Pe),M.onAfterRender(I,W,Q,ne,ce,Pe)}function li(M){let W=0;for(let Q of M)Q.texture!==null&&W++;return W}function ui(M,W,Q){W.isScene!==!0&&(W=dt);let ne=de.get(M),ce=R.state.lights,Pe=R.state.shadowsArray,He=ce.state.version,Le=C.getParameters(M,ce.state,Pe,W,Q,R.state.lightProbeGridArray),Ce=C.getProgramCacheKey(Le),qe=ne.programs;ne.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?W.environment:null,ne.fog=W.fog;let nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;ne.envMap=T.get(M.envMap||ne.environment,nt),ne.envMapRotation=ne.environment!==null&&M.envMap===null?W.environmentRotation:M.envMapRotation,qe===void 0&&(M.addEventListener("dispose",Ue),qe=new Map,ne.programs=qe,ne.programVariants=new Map);let wt=qe.get(Ce);if(wt!==void 0){if(ne.currentProgram===wt&&ne.lightsStateVersion===He)return Fi(M,Le),wt}else Le.uniforms=C.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,Q,Le),M.onBeforeCompile(Le,I),wt=C.acquireProgram(Le,Ce),qe.set(Ce,wt),ne.uniforms=Le.uniforms;let Ye=ne.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ye.clippingPlanes=V.uniform),Fi(M,Le),ne.needsLights=Ze(M),ne.lightsStateVersion=He,ne.needsLights&&(Ye.ambientLightColor.value=ce.state.ambient,Ye.sunLights.value=ce.state.sun,Ye.sunLightShadows.value=ce.state.sunShadow,Ye.directionalLights.value=ce.state.directional,Ye.directionalLightShadows.value=ce.state.directionalShadow,Ye.spotLights.value=ce.state.spot,Ye.spotLightShadows.value=ce.state.spotShadow,Ye.rectAreaLights.value=ce.state.rectArea,Ye.ltc_1.value=ce.state.rectAreaLTC1,Ye.ltc_2.value=ce.state.rectAreaLTC2,Ye.pointLights.value=ce.state.point,Ye.pointLightShadows.value=ce.state.pointShadow,Ye.hemisphereLights.value=ce.state.hemi,Ye.sunShadowMatrix.value=ce.state.sunShadowMatrix,Ye.sunShadowCascade.value=ce.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ce.state.spotLightMatrix,Ye.spotLightMap.value=ce.state.spotLightMap,Ye.pointShadowMatrix.value=ce.state.pointShadowMatrix),ne.numLightProbeGrids=li(R.state.lightProbeGridArray),ne.currentProgram=wt,ne.uniformsList=null,wt}function $n(M,W,Q,ne,ce){let Pe=de.get(M),He=Pe.currentProgram.id+","+ne+","+ce,Le=Pe.programVariants.get(He);return Le===void 0?(Le=ui(M,W,Q),Pe.programVariants.set(He,Le)):(Pe.currentProgram=Le,Pe.uniformsList=null,Pe.outputColorSpace=ne,Pe.toneMapping=ce),Le}function Di(M){if(M.uniformsList===null){let W=M.currentProgram.getUniforms();M.uniformsList=xr.seqWithValue(W.seq,M.uniforms)}return M.uniformsList}function Fi(M,W){let Q=de.get(M);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function ge(M,W,Q,ne,ce){W.isScene!==!0&&(W=dt),O.resetTextureUnits();let Pe=W.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?W.environment:null,Le=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:_t.workingColorSpace,Ce=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,qe=T.get(ne.envMap||He,Ce),nt=ne.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,wt=!!Q.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!Q.morphAttributes.position,Tt=!!Q.morphAttributes.normal,Jt=!!Q.morphAttributes.color,kt=jn;ne.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(kt=I.toneMapping);let Ot=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gn=Ot!==void 0?Ot.length:0,je=de.get(ne),An=R.state.lights;if(ht===!0&&(st===!0||M!==le)){let Gt=M===le&&ne.id===te;V.setState(ne,M,Gt)}let Pt=!1,hs=!1;ne.version===je.__version?je.needsLights&&je.lightsStateVersion!==An.state.version||ce.isBatchedMesh&&je.batching===!1||!ce.isBatchedMesh&&je.batching===!0||ce.isBatchedMesh&&je.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&je.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&je.instancing===!1||!ce.isInstancedMesh&&je.instancing===!0||ce.isSkinnedMesh&&je.skinning===!1||!ce.isSkinnedMesh&&je.skinning===!0||ce.isInstancedMesh&&je.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&je.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&je.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&je.instancingMorph===!1&&ce.morphTexture!==null||je.envMap!==qe||ne.fog===!0&&je.fog!==Pe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==V.numPlanes||je.numIntersection!==V.numIntersection)||je.vertexAlphas!==nt||je.vertexTangents!==wt||je.morphTargets!==Ye||je.morphNormals!==Tt||je.morphColors!==Jt||je.morphTargetsCount!==gn||je.numLightProbeGrids!==li(R.state.lightProbeGridArray)?Pt=!0:(je.outputColorSpace!==Le||je.toneMapping!==kt)&&(hs=!0):(Pt=!0,je.__version=ne.version);let vn=je.currentProgram;(Pt===!0||hs===!0)&&(vn=hs===!0?$n(ne,W,ce,Le,kt):ui(ne,W,ce),H&&ne.isNodeMaterial&&H.onUpdateProgram(ne,vn,je));let ka=!1,Qi=!1,fs=!1,Rt=vn.getUniforms(),un=je.uniforms;if(ee.useProgram(vn.program)&&(ka=!0,Qi=!0,fs=!0),ne.id!==te&&(te=ne.id,Qi=!0),ka||le!==M){ee.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Rt.setValue(J,"projectionMatrix",M.projectionMatrix),Rt.setValue(J,"viewMatrix",M.matrixWorldInverse);let sn=Rt.map.cameraPosition;sn!==void 0&&sn.setValue(J,Qe.setFromMatrixPosition(M.matrixWorld)),j.logarithmicDepthBuffer&&Rt.setValue(J,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Rt.setValue(J,"isOrthographic",M.isOrthographicCamera===!0),le!==M&&(le=M,Qi=!0,fs=!0)}if(je.needsLights&&(An.state.sunShadowMap.length>0&&Rt.setValue(J,"sunShadowMap",An.state.sunShadowMap,O),An.state.directionalShadowMap.length>0&&Rt.setValue(J,"directionalShadowMap",An.state.directionalShadowMap,O),An.state.spotShadowMap.length>0&&Rt.setValue(J,"spotShadowMap",An.state.spotShadowMap,O),An.state.pointShadowMap.length>0&&Rt.setValue(J,"pointShadowMap",An.state.pointShadowMap,O)),ce.isSkinnedMesh){Rt.setOptional(J,ce,"bindMatrix"),Rt.setOptional(J,ce,"bindMatrixInverse");let Gt=ce.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Rt.setValue(J,"boneTexture",Gt.boneTexture,O))}ce.isBatchedMesh&&(Rt.setOptional(J,ce,"batchingTexture"),Rt.setValue(J,"batchingTexture",ce._matricesTexture,O),Rt.setOptional(J,ce,"batchingIdTexture"),Rt.setValue(J,"batchingIdTexture",ce._indirectTexture,O),Rt.setOptional(J,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Rt.setValue(J,"batchingColorTexture",ce._colorsTexture,O));let Qn=Q.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&D.update(ce,Q,vn),(Qi||je.receiveShadow!==ce.receiveShadow)&&(je.receiveShadow=ce.receiveShadow,Rt.setValue(J,"receiveShadow",ce.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&W.environment!==null&&(un.envMapIntensity.value=W.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=yy()),Qi){if(Rt.setValue(J,"toneMappingExposure",I.toneMappingExposure),je.needsLights&&Ne(un,fs),Pe&&ne.fog===!0&&L.refreshFogUniforms(un,Pe),L.refreshMaterialUniforms(un,ne,Me,De,R.state.transmissionRenderTarget[M.id]),je.needsLights&&je.numLightProbeGrids>0){let Gt=A,sn=0;for(let hi of R.state.lightProbeGridArray)hi.texture!==null&&(Gt.textures[sn]=hi.texture,Gt.min[sn]=hi.boundingBox.min,Gt.max[sn]=hi.boundingBox.max,Gt.resolution[sn]=hi.resolution,Gt.intensity[sn]=hi.intensity,sn++);for(let hi in Gt)Gt[hi].length=sn;un.probesSH.value=Gt.textures,un.probesMin.value=Gt.min,un.probesMax.value=Gt.max,un.probesResolution.value=Gt.resolution,un.probesIntensity.value=Gt.intensity}xr.upload(J,Di(je),un,O)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(xr.upload(J,Di(je),un,O),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Rt.setValue(J,"center",ce.center),Rt.setValue(J,"modelViewMatrix",ce.modelViewMatrix),Rt.setValue(J,"normalMatrix",ce.normalMatrix),Rt.setValue(J,"modelMatrix",ce.matrixWorld),ne.uniformsGroups!==void 0){let Gt=ne.uniformsGroups;for(let sn=0,hi=Gt.length;sn<hi;sn++){let Dh=Gt[sn];fe.update(Dh,vn),fe.bind(Dh,vn)}}return vn}function Ne(M,W){M.ambientLightColor.needsUpdate=W,M.sunLights.needsUpdate=W,M.sunLightShadows.needsUpdate=W,M.directionalLights.needsUpdate=W,M.directionalLightShadows.needsUpdate=W,M.pointLights.needsUpdate=W,M.pointLightShadows.needsUpdate=W,M.spotLights.needsUpdate=W,M.spotLightShadows.needsUpdate=W,M.rectAreaLights.needsUpdate=W,M.hemisphereLights.needsUpdate=W}function Ze(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(M,W,Q){let ne=de.get(M);ne.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),de.get(M.texture).__webglTexture=W,de.get(M.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Q,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,W){let Q=de.get(M);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(M,W=0,Q=0){se=M,Z=W,$=Q;let ne=null,ce=!1,Pe=!1;if(M){let Le=de.get(M);if(Le.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(J.FRAMEBUFFER,Le.__webglFramebuffer),Se.copy(M.viewport),re.copy(M.scissor),Ee=M.scissorTest,ee.viewport(Se),ee.scissor(re),ee.setScissorTest(Ee),te=-1;return}else if(Le.__webglFramebuffer===void 0)O.setupRenderTarget(M);else if(Le.__hasExternalTextures)O.rebindTextures(M,de.get(M.texture).__webglTexture,de.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let nt=M.depthTexture;if(Le.__boundDepthTexture!==nt){if(nt!==null&&de.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(M)}}let Ce=M.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Pe=!0);let qe=de.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?ne=qe[W][Q]:ne=qe[W],ce=!0):M.samples>0&&O.useMultisampledRTT(M)===!1?ne=de.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?ne=qe[Q]:ne=qe,Se.copy(M.viewport),re.copy(M.scissor),Ee=M.scissorTest}else Se.copy(We).multiplyScalar(Me).round(),re.copy(ze).multiplyScalar(Me).round(),Ee=Ke;if(Q!==0&&(ne=F),ee.bindFramebuffer(J.FRAMEBUFFER,ne)&&ee.drawBuffers(M,ne),ee.viewport(Se),ee.scissor(re),ee.setScissorTest(Ee),ce){let Le=de.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le.__webglTexture,Q)}else if(Pe){let Le=W;for(let Ce=0;Ce<M.textures.length;Ce++){let qe=de.get(M.textures[Ce]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ce,qe.__webglTexture,Q,Le)}}else if(M!==null&&Q!==0){let Le=de.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Le.__webglTexture,Q)}te=-1};function Be(M){let W=de.get(M);return(W.__readFormat!==M.format||W.__readType!==M.type)&&(W.__readFormat=M.format,W.__readType=M.type,W.__formatReadable=j.textureFormatReadable(M.format),W.__typeReadable=j.textureTypeReadable(M.type)),W}this.readRenderTargetPixels=function(M,W,Q,ne,ce,Pe,He,Le=0){if(!(M&&M.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=de.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&He!==void 0&&(Ce=Ce[He]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let qe=ee.getBoundFramebuffer(J.READ_FRAMEBUFFER);ee.bindFramebuffer(J.READ_FRAMEBUFFER,Ce);try{let nt=M.textures[Le],wt=nt.format,Ye=nt.type;M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Le);let Tt=Be(nt);if(Tt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=M.width-ne&&Q>=0&&Q<=M.height-ce&&J.readPixels(W,Q,ne,ce,q.convert(wt),q.convert(Ye),Pe)}finally{ee.bindFramebuffer(J.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(M,W,Q,ne,ce,Pe,He,Le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=de.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&He!==void 0&&(Ce=Ce[He]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(W>=0&&W<=M.width-ne&&Q>=0&&Q<=M.height-ce){let qe=ee.getBoundFramebuffer(J.READ_FRAMEBUFFER);ee.bindFramebuffer(J.READ_FRAMEBUFFER,Ce);let nt=M.textures[Le],wt=nt.format,Ye=nt.type;M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Le);let Tt=Be(nt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Jt),J.bufferData(J.PIXEL_PACK_BUFFER,Pe.byteLength,J.STREAM_READ),J.readPixels(W,Q,ne,ce,q.convert(wt),q.convert(Ye),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(J.READ_FRAMEBUFFER,qe);let kt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await rd(J,kt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Jt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Pe),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Jt),J.deleteSync(kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,W=null,Q=0){let ne=Math.pow(2,-Q),ce=Math.floor(M.image.width*ne),Pe=Math.floor(M.image.height*ne),He=W!==null?W.x:0,Le=W!==null?W.y:0;O.setTexture2D(M,0),ee.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,Q,0,0,He,Le,ce,Pe),ee.unbindTexture()},this.copyTextureToTexture=function(M,W,Q=null,ne=null,ce=0,Pe=0){let He,Le,Ce,qe,nt,wt,Ye,Tt,Jt,kt=M.isCompressedTexture?M.mipmaps[Pe]:M.image;if(Q!==null)He=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,qe=Q.min.x,nt=Q.min.y,wt=Q.isBox3?Q.min.z:0;else{let Rt=Math.pow(2,-ce);He=Math.floor(M.width*Rt),Le=Math.floor(M.height*Rt),M.isDataArrayTexture?Ce=kt.depth:M.isData3DTexture?Ce=Math.floor(kt.depth*Rt):Ce=1,qe=0,nt=0,wt=0}ne!==null?(Ye=ne.x,Tt=ne.y,Jt=ne.z):(Ye=0,Tt=0,Jt=0);let Ot=q.convert(W.format),gn=q.convert(W.type),je;W.isData3DTexture?(O.setTexture3D(W,0),je=J.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(O.setTexture2DArray(W,0),je=J.TEXTURE_2D_ARRAY):(O.setTexture2D(W,0),je=J.TEXTURE_2D),ee.activeTexture(J.TEXTURE0),ee.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,W.flipY),ee.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ee.pixelStorei(J.UNPACK_ALIGNMENT,W.unpackAlignment);let An=ee.getParameter(J.UNPACK_ROW_LENGTH),Pt=ee.getParameter(J.UNPACK_IMAGE_HEIGHT),hs=ee.getParameter(J.UNPACK_SKIP_PIXELS),vn=ee.getParameter(J.UNPACK_SKIP_ROWS),ka=ee.getParameter(J.UNPACK_SKIP_IMAGES);ee.pixelStorei(J.UNPACK_ROW_LENGTH,kt.width),ee.pixelStorei(J.UNPACK_IMAGE_HEIGHT,kt.height),ee.pixelStorei(J.UNPACK_SKIP_PIXELS,qe),ee.pixelStorei(J.UNPACK_SKIP_ROWS,nt),ee.pixelStorei(J.UNPACK_SKIP_IMAGES,wt);let Qi=M.isDataArrayTexture||M.isData3DTexture,fs=W.isDataArrayTexture||W.isData3DTexture;if(M.isDepthTexture){let Rt=de.get(M),un=de.get(W),Qn=de.get(Rt.__renderTarget),Gt=de.get(un.__renderTarget);ee.bindFramebuffer(J.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ee.bindFramebuffer(J.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let sn=0;sn<Ce;sn++)Qi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,de.get(M).__webglTexture,ce,wt+sn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,de.get(W).__webglTexture,Pe,Jt+sn)),J.blitFramebuffer(qe,nt,qe+He,nt+Le,Ye,Tt,Ye+He,Tt+Le,J.DEPTH_BUFFER_BIT,J.NEAREST);ee.bindFramebuffer(J.READ_FRAMEBUFFER,null),ee.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(ce!==0||M.isRenderTargetTexture||de.has(M)){let Rt=de.get(M),un=de.get(W);ee.bindFramebuffer(J.READ_FRAMEBUFFER,B),ee.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y);for(let Qn=0;Qn<Ce;Qn++)Qi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Rt.__webglTexture,ce,wt+Qn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Rt.__webglTexture,ce),fs?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,un.__webglTexture,Pe,Jt+Qn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,un.__webglTexture,Pe),ce!==0?J.blitFramebuffer(qe,nt,qe+He,nt+Le,Ye,Tt,Ye+He,Tt+Le,J.COLOR_BUFFER_BIT,J.NEAREST):fs?J.copyTexSubImage3D(je,Pe,Ye,Tt,Jt+Qn,qe,nt,He,Le):J.copyTexSubImage2D(je,Pe,Ye,Tt,qe,nt,He,Le);ee.bindFramebuffer(J.READ_FRAMEBUFFER,null),ee.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else fs?M.isDataTexture||M.isData3DTexture?J.texSubImage3D(je,Pe,Ye,Tt,Jt,He,Le,Ce,Ot,gn,kt.data):W.isCompressedArrayTexture?J.compressedTexSubImage3D(je,Pe,Ye,Tt,Jt,kt.width,kt.height,Ce,Ot,kt.data):J.texSubImage3D(je,Pe,Ye,Tt,Jt,He,Le,Ce,Ot,gn,kt):M.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Pe,Ye,Tt,He,Le,Ot,gn,kt.data):M.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Pe,Ye,Tt,kt.width,kt.height,Ot,kt.data):J.texSubImage2D(J.TEXTURE_2D,Pe,Ye,Tt,He,Le,Ot,gn,kt);ee.pixelStorei(J.UNPACK_ROW_LENGTH,An),ee.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Pt),ee.pixelStorei(J.UNPACK_SKIP_PIXELS,hs),ee.pixelStorei(J.UNPACK_SKIP_ROWS,vn),ee.pixelStorei(J.UNPACK_SKIP_IMAGES,ka),Pe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&J.generateMipmap(je),ee.unbindTexture()},this.initRenderTarget=function(M){de.get(M).__webglFramebuffer===void 0&&O.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?O.setTextureCube(M,0):M.isData3DTexture?O.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?O.setTexture2DArray(M,0):O.setTexture2D(M,0),ee.unbindTexture()},this.resetState=function(){Z=0,$=0,se=null,ee.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var _y=new Float64Array(1),yS=new Int32Array(_y.buffer);function Eu(i,e){if(e===iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vr||e===Sa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===vr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Hd(i){let e=new Map,t=new Map,n=i.clone();return qd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qd(i.children[n],e.children[n],t)}var zc=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new kc(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new kc(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ju(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ki.extractUrlBase(e);a=Ki.resolveURL(l,this.path)}else a=Ki.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new cr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Yd){try{a[St.KHR_BINARY_GLTF]=new Yu(e)}catch(d){s&&s(d);return}r=JSON.parse(a[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case St.KHR_MATERIALS_UNLIT:a[d]=new Lu;break;case St.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ju(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:a[d]=new Zu;break;case St.KHR_MESH_QUANTIZATION:a[d]=new $u;break;default:f.indexOf(d)>=0&&c[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function My(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Iu=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ut(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],dn);let d=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new la(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ca(u),l.distance=d;break;case"spot":l=new oa(u),l.distance=d,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),Ci(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},Lu=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return xi}extendParams(e,t,n){let s=[];e.color=new ut(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,rn))}return Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ut(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,rn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ut().setRGB(r[0],r[1],r[2],dn),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ut().setRGB(r[0],r[1],r[2],dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,rn)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Wu=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Xu=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},Ku=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},kc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(m),u,d,f,s.mode,s.filter),m})})}else return null}},ju=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Yn.TRIANGLES&&l.mode!==Yn.TRIANGLE_STRIP&&l.mode!==Yn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(u=>(o[l]=u,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,m=[];for(let x of d){let w=new Ve,v=new ue,g=new vt,b=new ue(1,1,1),E=new Jr(x.geometry,x.material,f);for(let P=0;P<f;P++)o.TRANSLATION&&v.fromBufferAttribute(o.TRANSLATION,P),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,P),o.SCALE&&b.fromBufferAttribute(o.SCALE,P),E.setMatrixAt(P,w.compose(v,g,b));let A=null;for(let P in o)if(P==="_COLOR_0"){let R=o[P];E.instanceColor=new Ht(R.array,R.itemSize,R.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(A===null){let p=E.geometry;A=new bt,A.name=p.name;for(let _ in p.attributes)A.setAttribute(_,p.attributes[_]);for(let _ in p.morphAttributes)A.morphAttributes[_]=p.morphAttributes[_];p.index!==null&&A.setIndex(p.index),A.morphTargetsRelative=p.morphTargetsRelative;for(let _ of p.groups)A.addGroup(_.start,_.count,_.materialIndex);p.boundingBox!==null&&(A.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(A.boundingSphere=p.boundingSphere.clone()),A.drawRange.start=p.drawRange.start,A.drawRange.count=p.drawRange.count,A.userData=Object.assign({},p.userData),E.geometry=A}let R=o[P];A.setAttribute(P,new Ht(R.array,R.itemSize,R.normalized))}Kt.prototype.copy.call(E,x),this.parser.assignFinalMaterial(E),m.push(E)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},Yd="glTF",Ca=12,Wd={JSON:1313821514,BIN:5130562},Yu=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ca,r=new DataView(e,Ca),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Wd.JSON){let l=new Uint8Array(e,Ca+a,c);this.content=n.decode(l)}else if(o===Wd.BIN){let l=Ca+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let u in a){let d=eh[u]||u.toLowerCase();c[d]=a[u]}for(let u in e.attributes){let d=eh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],m=_r[f.componentType];l[d]=m.name,o[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(m){for(let x in m.attributes){let w=m.attributes[x],v=o[x];v!==void 0&&(w.normalized=v)}d(m)},c,l,dn,f)})})}},Zu=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$u=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},Gc=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,u=s-t,d=(n-t)/u,f=d*d,m=f*d,x=e*l,w=x-l,v=-2*m+3*f,g=m-f,b=1-v,E=g-f+d;for(let A=0;A!==c;A++){let P=a[w+A+c],R=a[w+A+o]*u,p=a[x+A+c],_=a[x+A]*u;r[A]=b*P+E*R+v*p+g*_}return r}},Sy=new vt,Qu=class extends Gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Sy.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xd={9728:Ft,9729:Ct,9984:pr,9985:Wo,9986:ga,9987:nn},Kd={33071:fn,33648:Ks,10497:hn},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wy={CUBICSPLINE:void 0,LINEAR:bs,STEP:xs},Cu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ty(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ms({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ay(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],c=[],o=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;c.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;o.push(f)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ey(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ry(i){let e,t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=i.indices+":"+Pu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Pu(i.targets[n]);return e}function Pu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function th(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Py=new Ve,nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new My,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rs(r,c,s),Ci(c,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,u]of a.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ru[s.type],c=_r[s.componentType],o=s.normalized===!0,l=new c(s.count*a);return Promise.resolve(new mt(l,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=Ru[s.type],l=_r[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*o,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,w,v;if(m&&m!==d){let g=Math.floor(f/m),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,E=t.cache.get(b);E||(w=new l(c,g*m,s.count*m/u),E=new nr(w,m/u),t.cache.add(b,E)),v=new ir(E,o,f%m/u,x)}else c===null?w=new l(s.count*o):w=new l(c,f,s.count*o),v=new mt(w,o,x);if(s.sparse!==void 0){let g=Ru.SCALAR,b=_r[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,A=s.sparse.values.byteOffset||0,P=new b(a[1],E,s.sparse.count*g),R=new l(a[2],A,s.sparse.count*o);c!==null&&(v=new mt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let p=0,_=P.length;p<_;p++){let U=P[p];if(v.setX(U,R[p*o]),o>=2&&v.setY(U,R[p*o+1]),o>=3&&v.setZ(U,R[p*o+2]),o>=4&&v.setW(U,R[p*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=x}return v})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Xd[f.magFilter]||Ct,u.minFilter=Xd[f.minFilter]||nn,u.wrapS=Kd[f.wrapS]||hn,u.wrapT=Kd[f.wrapT]||hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ft&&u.minFilter!==Ct,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(m,x){t.parse(f,m,x)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let m=new Blob([f],{type:a.mimeType});return o=c.createObjectURL(m),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(f){return new Promise(function(m,x){let w=m;t.isImageBitmapLoader===!0&&(w=function(v){let g=new Zt(v);g.needsUpdate=!0,m(g)}),t.load(Ki.resolveURL(f,r.path),w,void 0,x)})})}let d=u.then(function(f){return l===!0&&c.revokeObjectURL(o),Ci(f,a),f.userData.mimeType=a.mimeType||Cy(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new ar,Ln.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new rr,Ln.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(s||r||a){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Ms}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},l=[];if(o[St.KHR_MATERIALS_UNLIT]){let d=s[St.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(c,r,t))}else{let d=r.pbrMetallicRoughness||{};if(c.color=new ut(1,1,1),c.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;c.color.setRGB(f[0],f[1],f[2],dn),c.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",d.baseColorTexture,rn)),c.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,c.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=xt);let u=r.alphaMode||Cu.OPAQUE;if(u===Cu.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===Cu.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==xi&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;c.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==xi&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==xi){let d=r.emissiveFactor;c.emissive=new ut().setRGB(d[0],d[1],d[2],dn)}return r.emissiveTexture!==void 0&&a!==xi&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,rn)),Promise.all(l).then(function(){let d=new a(c);return r.name&&(d.name=r.name),Ci(d,r),t.associations.set(d,{materials:e}),r.extensions&&Rs(s,d,r),d})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return jd(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],u=Ry(l),d=s[u];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[St.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=jd(new bt,l,t),l.mode===Yn.TRIANGLE_STRIP?f=f.then(m=>Eu(m,Sa)):l.mode===Yn.TRIANGLE_FAN&&(f=f.then(m=>Eu(m,vr))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let u=a[o].material===void 0?Ty(this.cache):this.getDependency("material",a[o].material);c.push(u)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),u=o[o.length-1],d=[];for(let m=0,x=u.length;m<x;m++){let w=u[m],v=a[m],g,b=l[m];if(v.mode===Yn.TRIANGLES||v.mode===Yn.TRIANGLE_STRIP||v.mode===Yn.TRIANGLE_FAN||v.mode===void 0){let E=r.isSkinnedMesh===!0,A=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");E&&A===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&A?new jr(w,b):new Ut(w,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(v.mode===Yn.LINES)g=new Zr(w,b);else if(v.mode===Yn.LINE_STRIP)g=new _s(w,b);else if(v.mode===Yn.LINE_LOOP)g=new $r(w,b);else if(v.mode===Yn.POINTS)g=new Dn(w,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ey(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ci(g,r),v.extensions&&Rs(s,g,v),t.assignFinalMaterial(g),d.push(g)}for(let m=0,x=d.length;m<x;m++)t.associations.set(d[m],{meshes:e,primitives:m});if(d.length===1)return r.extensions&&Rs(s,d[0],r),d[0];let f=new ri;r.extensions&&Rs(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,x=d.length;m<x;m++)f.add(d[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(Pc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,c=[],o=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){c.push(d);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yr(c,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],o=[],l=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let m=s.channels[d],x=s.samplers[m.sampler],w=m.target,v=w.node,g=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;w.node!==void 0&&(a.push(this.getDependency("node",v)),c.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",b)),l.push(x),u.push(w))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],m=d[1],x=d[2],w=d[3],v=d[4],g=[];for(let E=0,A=f.length;E<A;E++){let P=f[E],R=m[E],p=x[E],_=w[E],U=v[E];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let I=n._createAnimationTracks(P,R,p,_,U);if(I)for(let z=0;z<I.length;z++)g.push(I[z])}let b=new sa(r,void 0,g);return Ci(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)a.push(n.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(f,Py)});for(let m=0,x=d.length;m<x;m++)u.add(d[m]);if(u.userData.pivot!==void 0&&d.length>0){let m=u.userData.pivot,x=d[0];u.pivot=new ue().fromArray(m),u.position.x-=m[0],u.position.y-=m[1],u.position.z-=m[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new sr:l.length>1?u=new ri:l.length===1?u=l[0]:u=new Kt,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ci(u,r),r.extensions&&Rs(n,u,r),r.matrix!==void 0){let d=new Ve;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ri;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&Rs(t,r,n);let a=n.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(s.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let u=0,d=o.length;u<d;u++){let f=o[u];f.parent!==null?r.add(Hd(f)):r.add(f)}let l=u=>{let d=new Map;for(let[f,m]of s.associations)(f instanceof Ln||f instanceof Zt)&&d.set(f,m);return u.traverse(f=>{let m=s.associations.get(f);m!=null&&d.set(f,m)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(m){m.morphTargetInfluences&&o.push(m.name?m.name:m.uuid)}cs[r.path]===cs.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let u;switch(cs[r.path]){case cs.weights:u=qi;break;case cs.rotation:u=Wi;break;case cs.translation:case cs.scale:u=as;break;default:n.itemSize===1?u=qi:u=as;break}let d=s.interpolation!==void 0?wy[s.interpolation]:bs,f=this._getArrayFromAccessor(n);for(let m=0,x=o.length;m<x;m++){let w=new u(o[m]+"."+cs[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),a.push(w)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=th(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?Qu:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Iy(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new ue(o[0],o[1],o[2]),new ue(l[0],l[1],l[2])),c.normalized){let u=th(_r[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new ue,o=new ue;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],m=f.min,x=f.max;if(m!==void 0&&x!==void 0){if(o.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),o.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),o.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),f.normalized){let w=th(_r[f.componentType]);o.multiplyScalar(w)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let a=new yn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jd(i,e,t){let n=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){i.setAttribute(c,o)})}for(let a in n){let c=eh[a]||a.toLowerCase();c in i.attributes||s.push(r(n[a],c))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(a)}return _t.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Ci(i,e),Iy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ay(i,e.targets,t):i})}var Jd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function c(g){for(var b=new Uint8Array(g.length),E=0;E<g.length;++E){var A=g.charCodeAt(E);b[E]=A>96?A-97:A>64?A-39:A+4}for(var P=0,E=0;E<g.length;++E)b[P++]=b[E]<60?n[b[E]]:(b[E]-60)*64+b[++E];return b.buffer.slice(0,P)}function o(g,b,E,A,P,R,p){var _=g.exports.sbrk,U=A+3&-4,I=_(U*P),z=_(R.length),H=new Uint8Array(g.exports.memory.buffer);H.set(R,z);var F=b(I,A,P,z,R.length);if(F==0&&p&&p(I,U,P),E.set(H.subarray(I,I+A*P)),_(I-_(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function m(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(E){var A=E.data;b.pending-=A.count,b.requests[A.id][A.action](A.value),delete b.requests[A.id]},b}function x(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+o.toString()+v.toString(),E=new Blob([b],{type:"text/javascript"}),A=URL.createObjectURL(E),P=d.length;P<g;++P)d[P]=m(A);for(var P=g;P<d.length;++P)d[P].object.postMessage({});d.length=g,URL.revokeObjectURL(A)}function w(g,b,E,A,P){for(var R=d[0],p=1;p<d.length;++p)d[p].pending<R.pending&&(R=d[p]);return new Promise(function(_,U){var I=new Uint8Array(E),z=++f;R.pending+=g,R.requests[z]={resolve:_,reject:U},R.object.postMessage({id:z,count:g,size:b,source:I,mode:A,filter:P},[I.buffer])})}function v(g){var b=g.data;self.ready.then(function(E){if(!b.id)return self.close();try{var A=new Uint8Array(b.count*b.size);o(E,E.exports[b.mode],A,b.count,b.size,b.source,E.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:A},[A.buffer])}catch(P){self.postMessage({id:b.id,count:b.count,action:"reject",value:P})}})}return{ready:a,supported:!0,useWorkers:function(g){x(g)},decodeVertexBuffer:function(g,b,E,A,P){o(r,r.exports.meshopt_decodeVertexBuffer,g,b,E,A,r.exports[l[P]])},decodeIndexBuffer:function(g,b,E,A){o(r,r.exports.meshopt_decodeIndexBuffer,g,b,E,A)},decodeIndexSequence:function(g,b,E,A){o(r,r.exports.meshopt_decodeIndexSequence,g,b,E,A)},decodeGltfBuffer:function(g,b,E,A,P,R){o(r,r.exports[u[P]],g,b,E,A,r.exports[l[R]])},decodeGltfBufferAsync:function(g,b,E,A,P){return d.length>0?w(g,b,E,u[A],l[P]):a.then(function(){var R=new Uint8Array(g*b);return o(r,r.exports[u[A]],R,g,b,E,r.exports[l[P]]),R})}}})();var Zd=`
precision highp float; precision highp int; precision highp sampler2DShadow;
#define PI 3.14159265
#define sat(x) clamp(x, 0., 1.)
uniform vec3 uSun, uSunC, uSH[9], uCam; uniform vec4 uNut; uniform float uTime, uGap;
uniform sampler2D uEnv, uSharp, uLeaf, uCloud; uniform vec4 uLeafO, uLens;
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
vec3 mood(vec3 c, vec3 d) { if (uMood.x > 0.) { float l = dot(c, vec3(.3, .5, .2)), y = max(d.y, 0.), s = max(0., dot(normalize(d.xz + 1e-4), normalize(uSun.xz))); vec3 g = mix(vec3(1.30, .56, .27), vec3(.36, .33, .60), smoothstep(-.05, .50, y)); g = mix(g, vec3(2.6, .95, .26), pow(s, 5.) * exp(-y * 4.5)); c = mix(c, l * g, uMood.x); } if (uMood.z > 0.) { float l = dot(c, vec3(.25, .5, .25)); float w = textureLod(uCloud, dir2uv(d), 0.).r, y = max(d.y, 0.); vec3 g = mix(vec3(.50, .55, .54), vec3(.17, .20, .23), smoothstep(.0, .55, y)) * mix(.55, 1.35, smoothstep(.25, .75, w)); g = mix(g, vec3(.62, .66, .62), exp(-y * 14.) * .5); vec3 o = mix(vec3(l), c, .55) * vec3(.62, .70, .70); c = mix(c, mix(g, o, mix(.62, .30, smoothstep(-.10, .16, d.y))), uMood.z * .96); } if (uMood.y > 0.) c = mix(c, night(d), uMood.y); if (uMood.w > 0.) c = mix(c, deepC(d), uMood.w); return c * uAmb; }
vec3 env(vec3 d) { return mood(dec(textureLod(uEnv, dir2uv(d), 0.).rgb), d); }
vec3 sky(vec3 n) { return uAmb * mix(vec3(1), vec3(.80, .58, .62), uMood.x) * mix(vec3(1), vec3(1.25, 1.06, .88), uMood.z) * mix(vec3(1), vec3(.009, .016, .034), uMood.y) * max(vec3(0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3. * n.z * n.z - 1.) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
uniform sampler2D uNz; float vn(vec2 p) { vec2 i = floor(p), f = p - i; return textureLod(uNz, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
/* \u0440\u0435\u043B\u044C\u0435\u0444 \u0443\u0434\u0430\u0440\u0430 */
uniform sampler2D uDig; uniform float uBang; uniform vec2 uDigO; float digH(vec2 q) { q = (q - uDigO) / 56. + .5; return all(lessThan(abs(q - .5), vec2(.497))) ? textureLod(uDig, q, 0.).r : 0.; }
vec3 digN(vec2 q) { float e = .36; return vec3(digH(q - vec2(e, 0)) - digH(q + vec2(e, 0)), 0., digH(q - vec2(0, e)) - digH(q + vec2(0, e))) / (2. * e); }
float vn3(vec3 p) { vec3 i = floor(p), f = p - i; f *= f * (3. - 2. * f); vec2 g = textureLod(uNz, (i.xy + vec2(37, 17) * i.z + f.xy + .5) / 256., 0.).rg; return mix(g.x, g.y, f.z); }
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
#endif`,$d="void main() { gl_FragColor = vec4(1); }",Qd=`precision highp float; varying vec2 vU; float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(0, 1); return mix(mix(mix(hash3(i), hash3(i + e.yxx), f.x), mix(hash3(i + e.xyx), hash3(i + e.yyx), f.x), f.y), mix(mix(hash3(i + e.xxy), hash3(i + e.yxy), f.x), mix(hash3(i + e.xyy), hash3(i + 1.), f.x), f.y), f.z); }
void main() { float a = (vU.x - .5) * 6.2831853, b = (vU.y - .5) * 3.14159265; vec3 d = vec3(sin(a) * cos(b), sin(b), -cos(a) * cos(b)); gl_FragColor = vec4(vn3(d * vec3(2.6, 6., 2.6) + 5.) * .6 + vn3(d * vec3(6., 15., 6.) + 2.) * .4, 0, 0, 1); }`,ep="varying vec2 vU; uniform sampler2D uA, uB; uniform float uK; void main() { vec4 a = texture2D(uA, vU), b = texture2D(uB, vU); gl_FragColor = uK > .5 ? vec4(a.xy, b.gb) : vec4(a.rgb, b.r); }",ih=`${Pa} void place(out vec3 p, out vec3 n) { p = position; n = normal; if (uBang > 0.) { p.y += digH(p.xz); n = normalize(n / n.y + digN(p.xz)); } } void more() {} ${Ia}`,tp=`
varying vec3 vP, vN; uniform sampler2D uCol, uNrm; uniform float uTile; uniform vec3 uFade; 
#ifdef MESO
uniform sampler2D uMesoN, uMesoC; uniform float uMeso;
#endif
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); vec2 q = vP.xz; float dist = length(cameraPosition - vP);
  vec2 a = vec2(q.x, -q.y) / uTile, b = mat2(.8, .6, -.6, .8) * vec2(q.x, -q.y) / (uTile * .83) + .37; float m = smoothstep(.42, .58, vn(q * .21 + 7.) * .7 + vn(q * .9) * .3);
  float bi = log2(1. + soft(dist) * .9); float K = exp2(bi) / uTile; vec2 dx = dFdx(vec2(q.x, -q.y)) * K, dy = dFdy(vec2(q.x, -q.y)) * K; vec4 c4 = vec4(0), n4 = c4; mat2 tw = mat2(.8, .6, -.6, .8) / .83; if (m < .99) { c4 = textureGrad(uCol, a, dx, dy) * (1. - m); n4 = textureGrad(uNrm, a, dx, dy) * (1. - m); } if (m > .01) { vec2 ex = tw * dx, ey = tw * dy; c4 += textureGrad(uCol, b, ex, ey) * m; n4 += textureGrad(uNrm, b, ex, ey) * m; } vec3 col = c4.rgb * c4.rgb;
  vec2 g = n4.xy * 2. - 1.; g = mix(g, mat2(.8, -.6, .6, .8) * g, m); vec3 n = normalize(N + vec3(g.x, 0, -g.y) * .9);
  #ifdef MESO
  vec2 mq = vec2(q.x, -q.y); vec3 mn = texture(uMesoN, mq / 200. + .31).xyz * 2. - 1.; N = normalize(N + vec3(mn.x, 0, -mn.y) * uMeso * smoothstep(5., 14., length(q))); n = normalize(n + vec3(mn.x, 0, -mn.y) * .5); vec3 mc = texture(uMesoC, mq / 37.5, bi).rgb * 2.; col *= mc * mc * vec3(1.02, 1., .97);
  #endif
  float macro = vn(q * .045) * .6 + vn(q * .13 + 3.) * .4; col *= mix(vec3(.93, .92, .90), vec3(1.08, 1.07, 1.04), macro); col *= vec3(1.10, 1.03, .95);
  float wt = wetAt(q); if (uPit > 0.) for (int k = 0; k < 2; k++) { float cs = k > 0 ? 1.35 : 2.6; vec2 g2 = q / cs + float(k) * 7.3, i0 = floor(g2); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 i = i0 + vec2(x, y); if (hash(i + 3.3) > uPit * .55) continue; vec2 d = g2 - i - .5 - (vec2(hash(i), hash(i + 7.)) - .5) * .7; float R = .16 + .16 * hash(i + 11.), r = length(d) / R; if (r > 1.9) continue; float h = r < 1. ? -.75 * r : .9 * exp(-pow((r - 1.18) / .26, 2.)) * (r < 1.18 ? -1. : 1.); vec2 u = d / max(length(d), 1e-3); n = normalize(n - vec3(u.x, 0, u.y) * h * 1.15); N = normalize(N - vec3(u.x, 0, u.y) * h * .8); col *= r < 1. ? mix(.62, 1., r * r) : 1.; } }
  col *= mix(1., .40, wt); float nl = max(0., dot(N, uSun)), flat_ = uSun.y, lit = c4.a * nl / flat_, ao = n4.z, sh = shadow(vP, N, SHR) * leaf(vP), o = occ(vP, N);
  vec3 L = uSunC / PI * lit * sh, A = sky(normalize(N + n * .4)) * ao * o; A += vec3(.035, .018, .008) * (1. - o) * uSunC.r / PI;
  vec3 c = col * (L + A * (1. + .25 * col)); float r = .32; c += uSunC * ggx(n, v, uSun, r) * step(.35, c4.a) * sh * .8;
  if (wt > 0.) { vec3 wn = normalize(mix(n, vec3(0, 1, 0), .72)); c += env(reflect(-v, wn)) * fres(dot(wn, v)) * wt * .9 + uSunC * ggx(wn, v, uSun, .16) * sh * wt * .5; } vec2 fq = vP.xz - uSpot.xy; c *= mix(1., mix(.5, 1., smoothstep(9., 23., length(fq - vec2(-1.4, 4.) * uSpot.w))), uSpot.z); vec3 pd = normalize(vP - vec3(uSpot.x, 9, uSpot.y)); c = mix(c, env(pd), uFade.z * smoothstep(uFade.x, uFade.y, length(fq)));
  gl_FragColor = vec4(c, 1. - (1. - uFade.z) * smoothstep(85., 180., length(vP.xz)));
}`,sh=`${Pa} attribute vec4 iPos, iQ, iCol; attribute vec3 iVel; varying vec4 vCol; varying vec3 vO; varying float vAo;
uniform float uPush, uGrow;
vec3 rot(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void place(out vec3 p, out vec3 n) { vec4 q = iQ; float fl = length(iVel); if (fl > 0.) { float a = uPush * fl * 1.5 + uTime * .02 * fl; q = normalize(vec4(q.xyz * cos(a) + q.w * vec3(sin(a), 0, 0), q.w * cos(a))); }
  n = rot(q, normal); p = iPos.xyz + rot(q, position) * iPos.w * uGrow; p += vec3(iVel.x, 0, iVel.z) * uPush + vec3(0, iVel.y * sin(min(uPush, 1.) * 1.57), 0); if (uBang > 0.) { if (length(iVel) > 0.) p = mix(p, iPos.xyz, uBang); p.y += digH(iPos.xz) - (p.y > 2.4 || iPos.y > .75 ? uBang * 9. : 0.); } }
void more() { vCol = iCol; vO = position; vAo = smoothstep(-.9, .75, rot(iQ, position).y); if (length(iVel) > 0.) vAo = 1.; } ${Ia}`,np=`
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
}`,rh=`${Pa} varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vO = position; vU = uv; } ${Ia}`,ip=`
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
void more() { vC = iC; } ${Ia}`,Vc=`
varying vec3 vP, vN, vC, vT; varying float vA, vS;
void main() {
  vec3 T = normalize(vT), n = normalize(vN), v = normalize(cameraPosition - vP), out_ = normalize(vP - uNut.xyz); float tl = dot(T, uSun), tv = dot(T, v), sl = sqrt(max(0., 1. - tl * tl)), sv = sqrt(max(0., 1. - tv * tv));
  float sh = shadow(vP, out_, SHR) * leaf(vP), bk = pow(sat(dot(-v, uSun) * .5 + .5), 3.); vec3 col = vC * vC * vec3(.92, 1.04, .92);
  vec3 c = col * (uSunC / PI * (sl * mix(.55, 1., sat(dot(n, uSun))) * 1.3 + bk * 1.4) * sh + sky(out_) * .85) + uSunC * pow(sat(sl * sv - tl * tv), 40.) * sh * .035 * vec3(1, .85, .62);
  gl_FragColor = vec4(c, vA * (1. - .25 * vS * vS));
}`,Ji=`${Pa} attribute vec4 color; varying vec4 vC; varying vec3 vO; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vC = color; vO = position; } ${Ia}`,Sr=`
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
}`,sp="varying vec3 vP, vN; varying vec3 vL; void main() { vec4 w = modelMatrix * vec4(position, 1); vP = w.xyz; vL = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",rp=`
varying vec3 vP, vN, vL; uniform vec4 uDrop; uniform float uDropA;
void main() {
  vec3 n = normalize(vN), v = normalize(vP - cameraPosition), t = refract(v, n, 1. / 1.333); vec3 q = vP - uDrop.xyz; float b = dot(q, t), l = -b + sqrt(max(0., b * b - dot(q, q) + uDrop.w * uDrop.w)); vec3 q2 = q + t * l, n2 = -normalize(q2), d = refract(t, n2, 1.333); if (dot(d, d) < .1) d = reflect(t, n2);
  vec3 p2 = uDrop.xyz + q2; vec3 c = dec(textureLod(uSharp, dir2uv(d) - vec2(uDropA, 0.), 0.).rgb) * 1.15; vec3 o = p2 - uNut.xyz; float B = dot(o, d), D = B * B - dot(o, o) + uNut.w * uNut.w; if (D > 0. && -B + sqrt(D) > 0.) c = mix(c, vec3(.045, .022, .010) * (1. + 2. * uSunC.r / PI * .2), smoothstep(0., 9., D));
  float cs = pow(sat(dot(d, uSun)), 220.); c += uSunC * cs * 6.; float f = fres(-dot(n, v)); c = mix(c * .97, env(reflect(v, n)), f) + uSunC * ggx(n, -v, uSun, .07) * .8; c *= mix(.55, 1., smoothstep(0., .35, -dot(n, v)));
  gl_FragColor = vec4(c, 1);
}`,ap=`uniform float uTau, uPx, uFloor; uniform vec3 uAir, uOff; attribute vec3 aV; attribute vec4 aS; varying vec4 vI; varying vec3 vP;
void main() { float t = uTau - (aS.z > 5. ? aS.z - 10. : aS.z); if (aS.z > 5. && uTau < .22 && uFloor > .5) t = 0.; vI = vec4(aS.y, 0, aS.x, t); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (t <= 0.) return; float k = aS.w, e = (1. - exp(-k * t)) / k; vec3 p = position + uOff; p.xz += aV.xz * e + uAir.xz * (t - e) * (.5 + aS.y); p.y += (aV.y + 981. / k) * e - 981. * t / k + uAir.y * (t - e);
  if (uFloor > .5 && p.y < digH(p.xz) + .02) return; float r = aS.x;
  #ifdef DUST
  r *= r > 1. ? 1. + t * 2.6 : 1.; p.y = max(p.y, r > 1. ? .4 * r : 0.); vI.y = r > 1. ? .0075 * exp(-t * 1.8) * smoothstep(0., .05, t) : exp(-t * .5);
  #else
  vI.y = 1.;
  #endif
  vP = p; vec4 v = viewMatrix * vec4(p, 1); float px = 2. * r / (uPx * max(.5, -v.z)); if (-v.z < 1.5) return; float mn = 1.35; if (px < mn) { vI.y *= px * px / (mn * mn); px = mn; } gl_Position = projectionMatrix * v; gl_PointSize = min(px * 1.25, 640.); }`,op=`varying vec4 vI; varying vec3 vP;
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
}`,cp="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",lp="varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; uniform float uAlpha; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec2 z = vec2(512, 256), u = dir2uv(normalize(uIV * (p.xyz / p.w))) * z - .5, i = floor(u), f = u - i; f = f * f * f * (f * (f * 6. - 15.) + 10.) * .35 + f * .65; vec3 d = normalize(uIV * (p.xyz / p.w)), c = mood(dec(textureLod(uEnv, (i + f + .5) / z, 0.).rgb), d); if (uMood.x > 0.) c += uSunC * uMood.x * (smoothstep(.99935, .99975, dot(d, uSun)) * 3.2 + pow(sat(dot(d, uSun)), 700.) * .55 + pow(sat(dot(d, uSun)), 60.) * .10); gl_FragColor = vec4(c, uAlpha); }",ah=`precision highp float; varying vec2 vU; uniform vec4 uDof; uniform vec2 uZ, uPx; uniform float uHor, uInf; uniform sampler2D uC, uD;
float lin(float z) { return z >= 1. ? 1e7 : 2. * uZ.x * uZ.y / (uZ.y + uZ.x - (z * 2. - 1.) * (uZ.y - uZ.x)); }
float coc(float z, float y) { if (z >= 1. && uInf < .5) return uDof.w * .8 * smoothstep(.045, .012, y - uHor); float d = lin(z), c = 1. / uDof.x - 1. / d; c *= abs(c) / (abs(c) + uDof.z) * (c < 0. ? .62 : 1.); return clamp(c * uDof.y, -uDof.w, uDof.w * .8); }`,oh="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0, 1); }",up=`${ah} void main() { vec3 s = vec3(0); float w = 0., c = 1e3, far = 0.; for (int i = 0; i < 4; i++) { vec2 u = vU + (vec2(i & 1, i >> 1) - .5) * uPx; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); float k = 1. / (1. + max(a.r, max(a.g, a.b)) * .25), q = coc(texture2D(uD, u).r, u.y); s += a * k; w += k; c = min(c, q); far = max(far, q); } gl_FragColor = vec4(s / w, c < 0. ? c : far); }`,hp=`precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform vec4 uDof;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() { vec4 c0 = texture2D(uC, vU); float R = uDof.w * .5, a0 = hash(gl_FragCoord.xy) * 6.283, me = max(0., c0.a) * .5; vec3 f = c0.rgb, n = vec3(0); float fw = 1., nw = 0., nc = 0.;
  for (int i = 0; i < TAPS; i++) { float k = (float(i) + .5) / float(TAPS), r = sqrt(k) * R, a = float(i) * 2.39996 + a0; vec4 s = texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx); float sc = s.a * .5;
    float w = smoothstep(r - 1., r + 1., sc) * smoothstep(r - 1., r + 1., me + 1.); f += s.rgb * w; fw += w; float q = smoothstep(r - 1., r + 1., -sc) * R * R / max(1., sc * sc) / float(TAPS); n += s.rgb * q; nw += q; nc -= q * sc; }
  f /= fw; float A = clamp(nw, 0., 1.) * smoothstep(.4, 2.2, nc / max(nw, 1e-3)); if (nw > 0.) n /= nw; gl_FragColor = vec4(mix(f, n, A), max(A, smoothstep(.3, 1.9, me))); }`,fp="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; void main() { vec4 s = vec4(0); float w = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec4 a = texture2D(uC, vU + vec2(x, y) * uPx); float k = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.) / (1. + dot(a.rgb, vec3(.08))); s += a * k; w += k; } gl_FragColor = s / w; }",dp="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform float uCut; void main() { vec3 s = vec3(0); float w = 0.; for (int i = 0; i < 24; i++) { float k = (float(i) + .5) / 24., r = sqrt(k), a = float(i) * 2.39996; float g = exp(-2.5 * k); s += max(vec3(0), min(texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx).rgb, vec3(24)) - uCut) * g; w += g; } gl_FragColor = vec4(s / w, 1); }",pp=`${ah} uniform mat4 uBack; uniform vec3 uKeep; float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
bool kept(vec2 u) { float d = lin(texture2D(uD, u).r); return d > uKeep.x && d < uKeep.y; }
void main() { vec4 c = texture2D(uC, vU); if (kept(vU)) { gl_FragColor = c; return; } float z = texture2D(uD, vU).r; vec4 q = uBack * vec4(vec3(vU, z) * 2. - 1., 1.); vec2 v = (q.xy / q.w * .5 + .5 - vU) * uKeep.z; float l = length(v / uPx); if (l < .7) { gl_FragColor = c; return; } v *= min(1., 160. * uPx.y / length(v)); vec4 s = vec4(0); float w = 0., j = hash(gl_FragCoord.xy); for (int i = 0; i < 14; i++) { vec2 u = vU + v * ((float(i) + j) / 14. - .5); if (kept(u)) continue; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); s += vec4(a, 1); } gl_FragColor = s.w > 0. ? vec4(s.rgb / s.w, 1) : c; }`,Hc=`${ah} uniform sampler2D uB, uG; uniform float uExp, uSeed;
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
c = agx(c * uExp * vec3(1.035, 1., .955)); float g = hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.xy + 77. + uSeed) - 1.; c += g * .010; gl_FragColor = vec4(c, 1); }`;var Zi={sh:[[.30973,.29901,.28582],[-.16937,-.0888,.00779],[-.05955,-.05777,-.05851],[-.04199,-.04627,-.05113],[-.00647,-.01391,-.02443],[.02167,.00684,-.01249],[.00252,.00662,.01188],[.02503,.0344,.04157],[.01971,.02432,.02846]],exp:2.6,tile:10.6,sun:[-.69529,.54464,-.46898],sunC:[5.6,4.9559999999999995,4.06],log:6.022367813028454,step:.06784264656514177};var Re=(i,e,t)=>i+(e-i)*t,Xe=(i,e,t)=>Math.min(t,Math.max(e,i)),_e=(i,e,t)=>(t=Xe((t-i)/(e-i),0,1),t*t*(3-2*t)),xe=(i,e,t)=>new ue(i,e,t),Sn=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},qc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},It=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s*=s*(3-2*s),r*=r*(3-2*r),Re(Re(qc(t,n),qc(t+1,n),s),Re(qc(t,n+1),qc(t+1,n+1),s),r)};var Cs=13.5,Jn=.05,ch=22,Dy=30,Fy=i=>{let{position:e,normal:t}=i.attributes,n=(1+Math.sqrt(5))/2,s=[],r=[],a=[],c=[],o=xe(),l=xe();for(let d of[1,-1])for(let f of[n,-n])s.push(xe(0,d,f),xe(d,f,0),xe(f,0,d));s.forEach(d=>d.normalize());for(let d of s){let f=0,m=0,x=xe();for(let w=0;w<e.count;w++){o.fromBufferAttribute(e,w);let v=o.length(),g=Math.exp(14*(o.dot(d)/v-1));f+=g,m+=g*v,x.addScaledVector(l.fromBufferAttribute(t,w),g)}a.push(...o.copy(d).multiplyScalar(m/f*1.07)),c.push(...x.normalize())}for(let d=0;d<12;d++)for(let f=d+1;f<12;f++)for(let m=f+1;m<12;m++)Math.max(s[d].distanceTo(s[f]),s[f].distanceTo(s[m]),s[m].distanceTo(s[d]))<1.1&&(l.subVectors(s[f],s[d]).cross(o.subVectors(s[m],s[d])).dot(s[d])>0?r.push(d,f,m):r.push(d,m,f));let u=new bt;return u.setAttribute("position",new gt(a,3)),u.setAttribute("normal",new gt(c,3)),u.setIndex(r),u};async function mp({U:i,LIGHT:e,LEVELS:t,L:n,opt:s,maps:r,models:a,hairB:c,mat:o,add:l}){let{sCol:u,sNrm:d,nCol:f,nNrm:m,meso:x}=r,{grains:w,nutG:v,life:g}=a,b=new ai,E=[],A=(Ae,Te,j,ee=!0)=>l(Ae,Te,j,ee,b,E),P,R=(Ae,Te)=>{let j=Math.hypot(Ae,Te),ee=Te*.95+Ae*.3+(It(Ae*.03+5,Te*.05)-.5)*11,me=ee*.72,de=Math.atan2(Te,Ae),O=(Math.sin(me)+.28*Math.sin(2*me+.9))*.4*_e(7,26,j)*Re(.45,1.1,It(Ae*.04,Te*.04));O+=(It(Ae*.42,Te*.42)-.5)*.34+(It(Ae*1.3+9,Te*1.3)-.5)*.13;let T=1+.16*Math.sin(de*3+1)+.5*(It(de*5+20,1)-.5);return O*_e(170,60,j)-4.6*_e(48,185,j)-.55*Math.exp(-((j/4.1)**2))+.32*T*Math.exp(-(((j-6.4*T)/1.6)**2))};{let j=h=>h<96?.2*60**(h/95):h<216?12+(h-95)*.74:100.8*1.8849206349206349**((h-215)/34),ee=new Float32Array(36e4),me=new Float32Array(250*480*3),de=new Uint32Array(249*480*6),O=0;for(let h=0;h<250;h++){let y=j(h);for(let S=0;S<480;S++){let C=S/480*6.283185,L=Math.cos(C)*y,G=Math.sin(C)*y,N=.12,V=(h*480+S)*3,X=xe(R(L-N,G)-R(L+N,G),2*N,R(L,G-N)-R(L,G+N)).normalize();if(ee.set([L,R(L,G)-.045,G],V),X.toArray(me,V),h<249){let ie=h*480+(S+1)%480;de.set([h*480+S,ie,h*480+S+480,ie,ie+480,h*480+S+480],O),O+=6}}}let T=new bt;T.setAttribute("position",new mt(ee,3)),T.setAttribute("normal",new mt(me,3)),T.setIndex(new mt(de,1)),P=A(T,o(ih,tp,{uCol:{value:u},uNrm:{value:d},uTile:{value:e.tile},uFade:{value:new ue(62,140,1)},...x&&{uMesoN:{value:x[0]},uMesoC:{value:x[1]},uMeso:{value:.8}}},{side:xt,blending:ws},x?{MESO:1}:{}),ih,!1),P.renderOrder=.5}let p=Sn(8),_=()=>Math.sqrt(-2*Math.log(p()+1e-9))*Math.cos(6.283185*p()),U=t.at(-1).n,I=Array.from({length:24},()=>({p:[],q:[],c:[],v:[]})),z=[];{let Ae=[[.8,.71,.57,.9],[.74,.56,.35,.62],[.9,.86,.78,.12],[.085,.072,.062,.05],[.47,.25,.11,.15],[.82,.57,.46,.1],[.5,.46,.4,.25]],Te=[.44,.66,.79,.845,.9,.94,1],j=[.14,.28,.42,.55,.67,.77,.86,.94,.955,.97,.996,1],ee=(S,C)=>S.findIndex(L=>C<L),me=[],de=.158;for(let S=-29;S<29;S+=de)for(let C=-29;C<29;C+=de){let[L,G]=[S*Math.cos(Jn)-C*Math.sin(Jn),C*Math.cos(Jn)+S*Math.sin(Jn)],N=_e(1,.74,Math.hypot((L+1)/28,(G-4)/18));p()<N*.92&&me.push([S+(p()-.5)*de*1.5,C+(p()-.5)*de*1.5])}for(let S=me.length-1;S>0;S--){let C=p()*(S+1)|0;[me[S],me[C]]=[me[C],me[S]]}me.length=Math.min(me.length,U);{let S=new Map(me.map(C=>[C,p()*(Math.abs(C[0]*Math.cos(Jn)-C[1]*Math.sin(Jn))<11?.5:1)]));me.sort((C,L)=>S.get(C)-S.get(L))}for(let S=0;S<620;S++){let C=p()*6.283,L=1.5+p()*9,G=Math.sin(C)*L,N=Math.cos(C)*L;me.unshift([N,G,.1+2.2*p()**2.2*_e(12,4,L)])}let O=new vt,T=new Vt;for(let[S,[C,L,G=0]]of me.entries()){if(S>=U)break;let N=!G&&S%260===7,V=Math.hypot(C,L),X=G?.026+p()*.05:N?.16+p()*.15:Xe(.08*Math.exp(_()*.3),.03,.17),ie=N?8+(p()*3|0):ee(j,p()),D=G||X<.082&&V>1.2&&V<8.6&&p()<.55*_e(8.6,4,V),K=G?[1,.93,.82,.06]:Ae[N?[2,5,2,6][p()*4|0]:ee(Te,p())],k=Math.exp(_()*.13),q=ie>7&&ie<10?.55:1,ae=I[ie+(X>.13?0:12)],fe=D?_e(8.6,2,V)*(.35+p()):0;ae.p.push(C,R(C,L)+G+X*(D?.5:-.25+p()*.85)*q,L,X),T.set(_()*.9*q,p()*6.283,_()*.9*q),O.setFromEuler(T),ae.q.push(O.x,O.y,O.z,O.w),ae.c.push(...[0,1,2].map(ye=>Math.sqrt(Xe(K[ye]*k*Math.exp(_()*.035),0,1))*255),K[3]*255),ae.v.push(C/(V||1)*fe*2.3,fe*(.1+p()*p()*1.5),L/(V||1)*fe*2.3)}let h=o(sh,np),y=Object.keys(w).sort().map(S=>w[S]);[...y,...y.map(Fy)].forEach((S,C)=>{let L=I[C],G=new Pn;G.index=S.index,G.setAttribute("position",S.attributes.position),G.setAttribute("normal",S.attributes.normal);let N=(X,ie,D,K=Float32Array,k=!1)=>G.setAttribute(X,new Ht(new K(ie),D,k));N("iPos",L.p,4),N("iQ",L.q,4),N("iCol",L.c,4,Uint8Array,!0),N("iVel",L.v,3),G.userData.n=L.p.length/4;let V=A(G,h,sh);z.push(V)})}let H=()=>z.forEach(Ae=>{Ae.geometry.instanceCount=Math.ceil(Ae.geometry.userData.n*n().n/U)}),F=new Map,B=(Ae,Te,j,ee)=>{let me=Math.cos(ee),de=Math.sin(ee);F.set(Ae,I.map(O=>{let T=new Float32Array(O.p.length);for(let h=0;h<T.length;h+=4){let y=O.p[h],S=O.p[h+2],C=O.p[h+1]-R(y,S),L=Te+y*me+S*de,G=j+S*me-y*de;T.set([L,R(L,G)+C,G,C>.3?0:O.p[h+3]],h)}return new Ht(T,4)}))},Y=Ae=>{let Te=F.get(Ae);z.forEach((j,ee)=>{let me=Te?Te[ee]:Z[ee];j.geometry.attributes.iPos!==me&&j.geometry.setAttribute("iPos",me)})},Z=z.map(Ae=>Ae.geometry.attributes.iPos),$=new Ve().makeRotationX(-Math.PI/2),se=new Ve,te=A(v.nut,o(rh,ip,{uCol:{value:f},uNrm:{value:m}}),rh);te.matrixAutoUpdate=!1;let le={l:xe(),r:.52},Se={uPts:{value:null},modelMatrix_:{value:se}};{let Ae=new DataView(c),Te=Ae.getUint32(0,!0),j=12,ee=Te+j+1,me=1152,de=Math.ceil(ee*9/me),O=new Float32Array(me*de*4),T=new Float32Array(ee*2),h=new Uint8Array(ee*3),y=4;for(let N=0;N<Te;N++){let V=[0,1,2].map(X=>Ae.getInt16(y+X*2,!0)/32767);y+=6;for(let X=0;X<9;X++){if(X)for(let ie=0;ie<3;ie++)V[ie]+=Ae.getInt8(y++)/127*e.step;O.set(V,(N*9+X)*4)}T[N*2]=Ae.getUint8(y++)/255*.004*Cs,T[N*2+1]=1;for(let X=0;X<3;X++)h[N*3+X]=Ae.getUint8(y++)}le.fill=(N,V)=>{for(let X=0;X<=j;X++){let ie=Sn(X*91+5),D=X===j,K=ie()*6.283,k=D?0:1.6+ie()*3.4,q=D?null:xe(Math.cos(K)*(1+ie()*5),9.5+ie()*7,Math.sin(K)*(1+ie()*4.5)),ae=xe(ie()-.5,.9,ie()-.5).normalize(),fe=xe(ie()-.5,ie()-.5,ie()-.5).multiplyScalar(1.6);for(let ye=0;ye<9;ye++){let he=ye/8,Ie=D?V(he):q.clone().addScaledVector(ae,k*he).addScaledVector(fe,Math.sin(he*3.1+X)*.8);Ie.applyMatrix4(N),O.set(Ie.toArray(),((Te+X)*9+ye)*4)}T[(Te+X)*2]=D?.02:.012+ie()*.012,T[(Te+X)*2+1]=0,h.set(D?[150,112,74]:[[150,110,72],[112,78,46],[182,142,98]][X%3],(Te+X)*3)}Se.uPts.value.needsUpdate=!0,C.attributes.iWC.needsUpdate=C.attributes.iC.needsUpdate=!0};let S=(N,V)=>{for(let X=0;X<36;X++)[O[N*36+X],O[V*36+X]]=[O[V*36+X],O[N*36+X]]};Se.uPts.value=new zn(O,me,de,_n,$t),Se.uPts.value.needsUpdate=!0;let C=new Pn,L=[],G=[];for(let N=0;N<17;N++)L.push(-1,N,0,1,N,0),N<16&&G.push(N*2,N*2+1,N*2+2,N*2+1,N*2+3,N*2+2);C.setAttribute("position",new gt(L,3)),C.setIndex(G),C.setAttribute("iWC",new Ht(T,2)),C.setAttribute("iC",new Ht(h,3,!0)),C.instanceCount=ee,le.hair=A(C,o(Mr,Vc,Se,{transparent:!0,side:xt}),Mr),le.hair.renderOrder=5}let re={};for(let[Ae,Te]of[["shell",[4.2,.8,.38,.55]],["crab",[9,1.1,.36,.5]],["cockle",[11,.35,.5,.35]],["cockle2",[11,.35,.5,.35]],["cerith",[8,.5,.45,.5]],["coral",[9,1.6,.7,.5]]]){let j=A(g[Ae],o(Ji,Sr,{uMat:{value:new ke(...Te)}},{side:xt}),Ji);j.matrixAutoUpdate=!1,re[Ae]=j}let Ee=(Ae,Te)=>[Ae*Math.cos(Jn)+Te*Math.sin(Jn),Te*Math.cos(Jn)-Ae*Math.sin(Jn)],oe=(Ae,Te,j,ee,me=1,de=0,O=0,T=0)=>{[Te,j]=Ee(Te,j),ee+=Jn,re[Ae].matrix.compose(xe(Te,R(Te,j)+T,j),new vt().setFromEuler(new Vt(de,ee,O,"YXZ")),xe(me,me,me)).multiply($),re[Ae].matrixWorldNeedsUpdate=!0},ve=new Ut(v.drop,o(sp,rp,{uDrop:{value:new ke},uDropA:{value:0}}));ve.frustumCulled=!1,ve.matrixAutoUpdate=!1,b.add(ve);let we=[],De=new Ut(new bt,o(cp,lp,{uIP:{value:new Ve},uIV:{value:new at},uAlpha:{value:1}},{depthTest:!1,depthWrite:!1,blending:ws}));De.geometry.setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3)),De.frustumCulled=!1,De.renderOrder=-9,b.add(De);let Me=new Vt(.62,.25,.52),Fe=new vt,$e=new vt,We=xe(),ze=0,Ke=0,Oe="",pt=(Ae,Te)=>{te.position.copy(Ae),te.quaternion.copy(Te),se.makeRotationFromQuaternion(Te).multiply($).scale(xe(Cs,Cs,Cs)).setPosition(Ae),te.matrix.copy(se),te.matrixWorldNeedsUpdate=!0,i.uNut.value.set(Ae.x,Ae.y,Ae.z,6.35)},ht=Ae=>{let Te=Ae>20&&Ae<86.5;[P,...z,...Object.values(re)].forEach(j=>{j.visible=Te}),ve.visible=Ae<30.1},st={},Je=(Ae,Te)=>{for(let j in st){let[ee,me,de]=st[j],O=Math.hypot(me,de),T=Math.max(0,Ae-.02-O/210),h=74-O*2.4,y=h/490,S=T<y?T:y,C=Xe(T-y,0,y*.35),L=h*S-490*S*S+(h*.35*C-490*C*C),G=S/y*.55*(O%1>.5?1:-1),N=re[j];N.matrix.copy(ee),N.matrix.elements[13]=0,N.matrix.elements[12]=N.matrix.elements[14]=0,N.matrix.premultiply(new Ve().makeRotationAxis(xe(de/O,0,-me/O),G*(1-.6*S/y))),N.matrix.setPosition(me*(1+.06*S/y),ee.elements[13]+Te(me,de)+L,de*(1+.06*S/y)),N.matrixWorldNeedsUpdate=!0}},Qe=()=>{for(let Ae in re){let Te=re[Ae].matrix.clone();st[Ae]=[Te,Te.elements[12],Te.elements[14]]}},rt=(Ae,Te)=>{let j=(Ae-ch)/(Dy-ch);Fe.setFromEuler(Me).premultiply($e.setFromAxisAngle(xe(0,1,0),Jn+.22)),$e.setFromAxisAngle(xe(.35,.9,.25).normalize(),-.1+j*.2+Te*.0016),Fe.premultiply($e),se.makeRotationFromQuaternion(Fe).multiply($).scale(xe(Cs,Cs,Cs));let ee=v.nut.attributes.position;ze=1e3;for(let de=0;de<ee.count;de+=3)ze=Math.min(ze,We.fromBufferAttribute(ee,de).applyMatrix4(se).y);let me=3-.35*j-.25*(1-Math.exp(-Te/60));i.uGap.value=me,pt(xe(0,me-ze,0),Fe),i.uPush.value=.25+j*.5+.25*(1-Math.exp(-Te/25))},dt=Ae=>{if(Oe===Ae)return;Oe=Ae;let Te=Ae==="ph",j=Te?[-2.9,11,-.2,.95]:[-10.4,6.2,-.1,1.12];for(let C of["shell","crab"])oe(C,j[0],j[1],j[2],j[3],0,0,.06);{let[C,L]=Ee(j[0]-.55*j[3],j[1]);i.uOcc.value[0].set(C,R(C,L)+1.1*j[3],L,1*j[3])}oe("cockle",Te?5.4:8.8,Te?10.6:8.6,.7,1.25,.28,.1,-.1),oe("cockle2",Te?1.4:-4.6,Te?14.2:11.4,2.4,1,-.3,.2,-.05),oe("cerith",Te?6.6:11.6,Te?3.8:3.2,1,1.15,Math.PI/2-.12,0,.2),oe("coral",Te?-2.2:2.6,Te?15.4:12.6,.5,1,0,.15,.06),rt(ch,0);let ee=se.clone().invert(),me=i.uNut.value,de=(C,L,G)=>([C,G]=Ee(C,G),xe(C,L,G)),O=Te?de(-5.7,-3,2.6):de(-6.6,-2.2,2.2),T=xe(me.x,me.y,me.z),h=T.clone().add(de(-5.5,1.1,1.6)),y=le.r*1.3,S=T.clone().add(O);le.fill(ee,C=>h.clone().lerp(S.clone().setY(S.y+y),C).add(xe(-Math.sin(C*3.14)*.75,Math.sin(C*3.14)*.5,.2*Math.sin(C*6)))),le.l.copy(S).applyMatrix4(ee);{let[C,L,G]=Te?it.ph:it.pc;i.uLeafO.value.set(C,L,Math.cos(G),Math.sin(G))}Qe()},it={pc:s.leaf||[46,-10,1.2],ph:s.leaf||[34,-10,.7]},At=null;return{scene:b,casters:E,frame:(Ae,Te)=>{te.visible=le.hair.visible=!Ae.bare,Ae.bare?(At??=i.uOcc.value[0].clone(),Object.values(re).forEach(me=>{me.visible=!1}),i.uNut.value.set(0,-99,0,.1),i.uOcc.value[0].set(0,-99,0,.1)):At&&(i.uOcc.value[0].copy(At),At=null),De.visible=Ae.pano>0,De.material.uniforms.uAlpha.value=Ae.pano,P.material.uniforms.uFade.value.z=Ae.pano,De.material.uniforms.uIP.value.copy(Te.projectionMatrixInverse),De.material.uniforms.uIV.value.setFromMatrix4(Te.matrixWorld);let j=xe().copy(le.l).applyMatrix4(se);ve.matrix.makeScale(le.r,le.r,le.r).setPosition(j),ve.matrix.multiply($),ve.matrixWorldNeedsUpdate=!0,ve.material.uniforms.uDrop.value.set(j.x,j.y,j.z,le.r);let ee=xe().subVectors(j,Te.position);ve.material.uniforms.uDropA.value=(Math.atan2(ee.x,-ee.z)+1.66)/6.283185},H:R,nut:te,nutM:se,drop:le,dropM:ve,skyO:De,land:P,things:re,setNut:pt,look:ht,jump:Je,spread:B,settle:Y,turn:Ee,uNutS:i.uNutS.value,pose:rt,layout:dt,amount:H,get low(){return ze}}}var kn=`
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
`,Wc="uniform mat4 uVP; varying vec3 vP, vN;",Xc=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,lh=`${kn}${Wc} uniform float uSink; void place(out vec3 p, out vec3 n) { p = vec3(position.x + uCam.x, 0, position.z + uCam.z); p.y = land(p.xz).r - uSink * smoothstep(190., 90., length(p.xz)); n = vec3(0, 1, 0); } void more() {} ${Xc}`,gp=`${kn}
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
}`,vp=`precision highp float; varying vec2 vU; uniform float uT; uniform vec4 uW[NW];
void main() { vec3 s = vec3(0); float foam = 0.; for (int i = 0; i < NW; i++) { vec4 w = uW[i]; float k = length(w.xy) * 6.2831853, a = 6.2831853 * dot(w.xy, vU) - uT * w.z + float(i) * 1.7, c = cos(a), q = sin(a); s += vec3(-w.xy / length(w.xy) * k * w.w * q, w.w * c); foam += k * k * w.w * c; } gl_FragColor = vec4(s, foam); }`,uh=`${kn} uniform vec4 uTl; varying vec3 vP; varying float vE; void main() { vec3 p = vec3(position.x + uCam.x, 0, position.z + uCam.z); float r = length(position.xz); vec4 l = land(p.xz); vE = l.g; vec4 a = textureLod(uWav, p.xz / uTl.x, clamp(log2(r / 700.), 0., 8.)); p.y = mix(swash(p.xz), uSea, smoothstep(0., 60., uSea - l.r)) + a.z * uTl.x * vE; p.xz -= a.xy * uTl.x * .011 * vE; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }`,xp=`${kn}
uniform vec4 uTl; varying vec3 vP; varying float vE;
float caus(vec2 p, float t) { p = mod(p * .021, 6.2831853) - 250.; vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float s = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + s) / .005), p.y / (cos(i.y + s) / .005))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }
void main() {
  vec2 q = vP.xz; vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP); vec4 l = land(q); float E = mix(.22, 1., l.g);
  vec2 s = texture(uWav, q / uTl.x).xy * vE + texture(uWav, mat2(.8, .6, -.6, .8) * q / uTl.y + uTime * .004).xy * .62 * E + texture(uWav, mat2(.6, -.8, .8, .6) * q / uTl.z - uTime * .011).xy * .40 * mix(.5, 1., E);
  vec3 n = normalize(vec3(-s.x, 1, -s.y)); float far = smoothstep(1500., 60000., dist); n = normalize(mix(n, vec3(0, 1, 0), far * .55)); if (dot(n, v) < .02) n = normalize(n + v * (.03 - dot(n, v)));
  vec3 t = refract(-v, n, .75); float lev = mix(swash(q), uSea, smoothstep(0., 60., uSea - l.r)), D = max(0., lev - l.r); vec2 b = q; for (int i = 0; i < 3; i++) { b = q + t.xz / -t.y * D; D = max(0., lev - land(b).r); D = min(D, 2600.); }
  vec4 lb = land(b); float path = D / -t.y / 100., dn = D / uSun.y / 100. * .8, sh = shadow(vec3(vP.x, lev, vP.z), vec3(0, 1, 0), SHR);
  vec3 alb = sandAlb(b, 0., 1.) * 1.05; float dm = D / 100., cor = smoothstep(.50, .66, tex(b, .0026) * .62 + tex(b + 77., .012) * .38 + lb.b * .32) * smoothstep(.35, 1.1, dm) * (.35 + .65 * lb.b); alb = mix(alb, mix(vec3(.115, .10, .052), vec3(.20, .13, .085), vn(b * .06)) * (.5 + vn(b * .11)), cor * .92);
  vec2 b2 = (texture(uSandN, b / 200. + .31).xy * 2. - 1.) * 1.1 + (texture(uRip, vec2(b.x * .72 + b.y * .22, b.y) / 190. + (vn(b * .006) - .5) * .5).xy * 2. - 1.) * vec2(.8, -.8); vec3 bn = normalize(vec3(0, 1, 0) + vec3(b2.x, 0, -b2.y) * .55 * (1. - cor)); float ck = smoothstep(.06, .6, dm) * exp(-dm * .24) * smoothstep(9000., 1500., dist), ca = 1.; if (ck > .02) ca = mix(1., caus(b + n.xz * 14., uTime * .75) * 1.55 + .42, ck);
  vec3 A = vec3(.40, .058, .032), sc = vec3(.010, .105, .145); vec3 bot = alb * (uSunC / PI * uSun.y * ca * (.45 + .55 * sat(dot(bn, uSun) / uSun.y)) * .92 * sh * exp(-A * dn) + sky(vec3(0, 1, 0)) * .8 * exp(-A * dm)); vec3 tr = exp(-(A + vec3(.030, .040, .034)) * path); vec3 inw = sc * (uSunC / PI * uSun.y * mix(.4, 1., sh) + sky(vec3(0, 1, 0)) * .6) * (1. - exp(-path * vec3(.55, .42, .40))); vec3 w = bot * tr + inw * exp(-A * min(path, 7.) * .30);
  float F = .02 + .98 * pow(1. - sat(dot(n, v)), 5.); F = mix(F, F * .72, far); vec3 R = reflect(-v, n); R.y = abs(R.y) + .012; vec3 c = mix(w, clear(normalize(R), 1.2 + 2. * far), F);
  float rg = mix(.075, .22, smoothstep(300., 20000., dist)); c += uSunC * min(ggx(n, v, uSun, rg), 26.) * sh * .9;
  float lace = texture(uDirt, b / 118. + s * .1).r * .6 + texture(uDirt, q.yx / 263. + s * .05).r * .5, fo = smoothstep(8., 0., lev - l.r + 2.) * .75;
  float br = l.a, ph = fract(uTime * .11 + vn(q * .0012) * 1.6 + l.r * .006), roll = smoothstep(0., .12, ph) * exp(-ph * 3.2); fo = max(fo, br * (.38 + 1.1 * roll)); fo = max(fo, smoothstep(.55, 1.2, texture(uWav, q / uTl.x).a * uTl.x * .0021 * vE) * .5 * smoothstep(12000., 2000., dist) * smoothstep(.3, .9, l.g));
  float fm = smoothstep(.72 - fo * .72, 1.02 - fo * .55, lace + fo * .12); fm *= smoothstep(0., .06, fo); c = mix(c, vec3(.88, .92, .94) * (uSunC / PI * (.55 + .45 * sat(dot(n, uSun))) * sh + sky(n) * .95), fm * .93); if (uMood.y > 0.) { float up = smoothstep(26., 2., lev - l.r); c += vec3(.03, .46, .60) * uMood.y * (up * (.16 + .9 * lace * lace) + fm * .55 + br * .35 * roll * lace + smoothstep(3000., 20000., dist) * smoothstep(44., 4., lev - l.r) * 1.1); vec3 fd = uFire.xyz - vP; float fl = length(fd); c += vec3(1., .40, .10) * uFire.w * pow(sat(dot(reflect(-v, normalize(n * vec3(.6, 1., .6))), fd / fl)), 90.) * .9 * smoothstep(3000., 300., fl); }
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,bp=`precision highp float; varying vec2 vU; vec2 h2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float wo(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + h2(mod(i + g, n)) - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
float vs(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h2(mod(i, n)).x, h2(mod(i + vec2(1, 0), n)).x, f.x), mix(h2(mod(i + vec2(0, 1), n)).x, h2(mod(i + 1., n)).x, f.x), f.y); }
void main() { vec2 w = vU + (vec2(vs(vU, 7.), vs(vU + .5, 7.)) - .5) * .10; float l = 1. - smoothstep(0., .20, wo(w, 6.)), m = 1. - smoothstep(0., .26, wo(w + .2, 14.)), k = 1. - smoothstep(0., .35, wo(vU, 31.)); gl_FragColor = vec4(clamp((l * .75 + m * .45) * (.55 + .5 * k) * (.55 + .8 * vs(vU + .3, 5.)), 0., 1.), 0, 0, 1); }`,yp=`precision highp float; varying vec2 vU; float h(vec2 p) { p = mod(p, 8.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vs(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float H(vec2 u) { float a = u.y * 17. + 1.9 * vs(u * 8.) + .55 * vs(u * 8. * 2. + 3.), f = fract(a); return (f < .68 ? f / .68 : (1. - f) / .32) * (.55 + .6 * vs(u * 8. + 5.)); }
void main() { float e = 1. / 512.; vec2 u = vU; gl_FragColor = vec4(vec2(H(u - vec2(e, 0)) - H(u + vec2(e, 0)), H(u - vec2(0, e)) - H(u + vec2(0, e))) * 1.35 + .5, 0, 1); }`,hh=`
vec3 sway(vec3 b, float h, float t) { float g = gust(b.xz, t), k = h * h * .0000145; return vec3(.83, 0, -.55) * k * (g * 2.4 + sin(t * .9 + b.x * .01) * .6 * (.3 + g) + sin(t * 2.1 + b.z * .02) * .15); }`,fh=`${kn}${Wc}${hh} attribute vec4 iA, iB; attribute vec3 iC; attribute vec4 color; varying vec4 vC; varying vec3 vW;
void place(out vec3 p, out vec3 n) { float a = iB.x, tl = iB.y, c = cos(a), s = sin(a), r = length(position), g = gust(iC.xz, uTime), ph = iB.z * 6.283;
  vec3 q = position, m = normal; float ct = cos(tl), st = sin(tl); q = vec3(q.x * ct - q.y * st, q.x * st + q.y * ct, q.z); m = vec3(m.x * ct - m.y * st, m.x * st + m.y * ct, m.z);
  float al = uv.y, fl = color.a * 6.283, big = r * r * .000036; q.y += big * (sin(uTime * 1.35 + ph) * (4. + 13. * g) - g * 11.); q.z += big * (sin(uTime * 1.05 + ph * 1.7) * (3. + 9. * g) + g * 7. * sin(a));
  q += normal * al * al * (sin(uTime * (4.2 + 2.2 * color.a) + fl + r * .02) * (.5 + 2.6 * g)) + vec3(0, 1, 0) * al * al * sin(uTime * 2.7 + fl * 2.) * (.4 + 1.6 * g);
  p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) * iA.w + iA.xyz + sway(iC, iA.y - iC.y, uTime); n = vec3(m.x * c + m.z * s, m.y, m.z * c - m.x * s); }
void more() { vC = color; vC.rgb = color.rgb * color.rgb * vec3(.60, .70, .66) * (.80 + .40 * iB.w); vW = vec3(uv, length(position)); } ${Xc}`,_p=`${kn}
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
}`,dh=`${kn}${Wc}${hh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x); vec3 q = position * iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; p += sway(iA.xyz, q.y, uTime); n = vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s); } void more() { vC = color; vO = position; vU = uv; } ${Xc}`,Mp=`${kn}
varying vec3 vP, vN, vO; varying vec4 vC; varying vec2 vU;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), a = vU.x * 6.283; vec2 cs = vec2(cos(a), sin(a)); float r = vU.y + .10 * (vn3(vec3(cs * 1.6, vU.y * .4)) - .5), f = fract(r), id = floor(r);
  float st = vn3(vec3(cs * 17., vO.y * .05)) * .6 + vn3(vec3(cs * 46., vO.y * .12)) * .4, lum = vn3(vec3(cs * 3., vO.y * .035 + id * 3.)); float scar = smoothstep(.16, .02, f) + smoothstep(.93, 1., f) * .8, crack = smoothstep(.66, .78, st) * smoothstep(.12, .3, f);
  vec3 col = mix(vec3(.205, .172, .138), vec3(.315, .275, .225), lum) * (.62 + .62 * st) * (.75 + .5 * vC.r); col *= 1. - .50 * scar; col *= 1. - .45 * crack; col = mix(col, vec3(.34, .35, .27), smoothstep(.62, .74, vn3(vO * .06 + 4.)) * .35); float br = vC.a; col *= mix(1., .7, br);
  vec3 g = vec3(0, 1, 0) * (smoothstep(.22, 0., f) - smoothstep(.86, 1., f)) * .55 + normalize(cross(vec3(0, 1, 0), N)) * (vn3(vec3(cs * 17. + .25 * vec2(-cs.y, cs.x), vO.y * .05)) - vn3(vec3(cs * 17. - .25 * vec2(-cs.y, cs.x), vO.y * .05))) * 1.1; vec3 n = normalize(N + g * smoothstep(3500., 400., dist));
  float sh = shadow(vP, N, SHR * 1.2), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .72, scar) + fire(vP, n) + uSunC * .10 * PALE * sat(.6 - n.y) * exp(-max(0., vP.y) / 260.)); c += uSunC * ggx(n, v, uSun, .62) * sh * .4;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,wr=`${kn}${Wc}${hh} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO;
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
void more() { vC = color; vC.rgb *= color.rgb; vO = position; } ${Xc}`.replace("void place","uniform vec2 uCrab; void place"),Kc=`${kn}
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
}`,Sp=`${kn}
varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = clear(normalize(vec3(d.x, max(d.y, .0015), d.z)), 0.); float s = dot(d, uSun); c += uSunC * (smoothstep(.99990, .99996, s) * 160. + pow(sat(s), 1600.) * 2.0 + pow(sat(s), 130.) * .13) * (1. - uMood.y); if (uMood.y > 0.) { vec3 st = vec3(0); for (int k = 0; k < 2; k++) { vec3 q = d * (k == 0 ? 150. : 320.), i = floor(q), f = fract(q) - .5; float h = hash(i.xy + i.z * 31.7 + float(k)); if (h > .978) { float b = fract(h * 7919.); st += mix(vec3(1., .82, .62), vec3(.72, .85, 1.), fract(h * 331.)) * smoothstep(k == 0 ? .19 : .28, .02, length(f)) * (b * b * b * 1.5 + .06) * (.8 + .2 * sin(uTime * 2. + h * 900.)); } } float mw = exp(-pow(dot(d, normalize(vec3(.62, .30, -.72))) * 3.4, 2.)); c += st * smoothstep(.0, .25, d.y) * uMood.y * (1. + mw) + vec3(.0035, .0048, .0085) * mw * (.4 + vn3(d * 7.)) * smoothstep(0., .4, d.y) * uMood.y; c += vec3(.75, .85, 1.) * smoothstep(.99985, .99991, s) * 2.6 * uMood.y; } gl_FragColor = vec4(c, 1); }`,jc=`precision highp float; varying vec2 vU; uniform vec4 uReg; uniform float uSea; uniform vec4 uRing; uniform vec3 uPass;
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
}`;var Yc=-50,Zn=[-24500,-15500,48e3],Jc=[-50,-66.5,90,70],Ny=[60,-60],Tp=[4200,900,230],Uy=2.39996,Oy=64,Tr={at:[305,0,-275],top:[-262.2,835,243.4]},By=[[197.1,925,-14],[240.6,715,-14.1],[142.8,1075,5.8],[330.9,605,11.1]];async function Ap({gl:i,U:e,L:t,add:n,mat:s,veg:r,blitTo:a,maps:c}){let o=Sn(5),l=new ai,u=[],d=xe(),f=new Kt,m={uSky:{value:c.sky},uHgt:{value:null},uWav:{value:null},uSandN:{value:c.sandN},uSandC:{value:c.sandC},uRip:{value:null},uDirt:{value:null},uReg:{value:new ke(...Zn,0)},uGust:{value:new ke(.12,.45,0,0)},uSea:{value:Yc},uHole:{value:new ke(0,0,3,0)},uTl:{value:new ke(...Tp,0)},uSink:{value:0},uCrab:{value:new tt}},x=(h,y,S={},C={},L={})=>s(h,y,{...m,...S},C,{FAR:1,...L}),w=(h,y,S,C={},L=!0)=>n(h,y,S,L,l,u,C),v=(h,y={})=>new Xt(h,h,{type:Qt,depthBuffer:!1,wrapS:hn,wrapT:hn,minFilter:nn,generateMipmaps:!0,...y}),g=v(1024,{wrapS:fn,wrapT:fn,minFilter:Ct,generateMipmaps:!1}),b={uReg:m.uReg,uSea:m.uSea,uRing:{value:new ke(...Jc)},uPass:{value:xe(...Ny,0)}};a(jc,b,g),m.uHgt.value=g.texture;let E=[-45e3,-46650,8e4],A=null,P=h=>{h&&!A&&(A=v(t.far?2048:1024,{wrapS:fn,wrapT:fn,minFilter:Ct,generateMipmaps:!1}),m.uReg.value.set(...E,0),a(jc,b,A)),m.uHgt.value=(h?A:g).texture,m.uReg.value.set(...h?E:Zn,h?1:0)},R=new Xt(512,512,{type:$t,depthBuffer:!1});a(jc,b,R);let p=new Float32Array(512*512*4);i.readRenderTargetPixels(R,0,0,512,512,p),R.dispose();let _=(h,y)=>{let S=Xe((h-Zn[0])/Zn[2]*512-.5,0,510.9),C=Xe((y-Zn[1])/Zn[2]*512-.5,0,510.9),L=S|0,G=C|0,N=S-L,V=C-G,X=(ie,D)=>p[(D*512+ie)*4];return Re(Re(X(L,G),X(L+1,G),N),Re(X(L,G+1),X(L+1,G+1),N),V)},U=v(1024,{type:mn,anisotropy:t.an});a(bp,{},U),m.uDirt.value=U.texture;let I=v(512,{type:mn,anisotropy:t.an});a(yp,{},I),m.uRip.value=I.texture;let z=36,H=[];for(let h=0;h<z;h++){let y=1.2*1.105**h*(.9+o()*.2),S=2.86+(o()+o()-1)*Re(.5,1.5,h/z),C=Math.round(y*Math.cos(S))||1,L=Math.round(y*Math.sin(S)),G=Math.hypot(C,L)*6.2832;H.push(new ke(C,L,Math.sqrt(981*G/Tp[0])*.8,(h<5?.034:.03)*(.7+o()*.6)/G))}let F={uT:{value:0},uW:{value:H}},B=v(t.wave,{anisotropy:t.an});m.uWav.value=B.texture;let Y=h=>{F.uT.value=h,a(vp,F,B,{NW:z})},Z=(h,y,S,C,L=1)=>{let G=new Float32Array((S*C+1)*3),N=new Uint32Array((S-1)*C*6+C*3),V=0;for(let ie=0;ie<S;ie++){let D=h*(y/h)**(ie/(S-1))**L;for(let K=0;K<C;K++){let k=(K+(ie&1)*.5)/C*6.283185;if(G.set([Math.cos(k)*D,0,Math.sin(k)*D],(ie*C+K+1)*3),ie<S-1){let q=(K+1)%C,ae=ie*C+1,fe=ae+C;N.set(ie&1?[ae+K,ae+q,fe+q,ae+K,fe+q,fe+K]:[ae+K,ae+q,fe+K,ae+q,fe+q,fe+K],V),V+=6}}}for(let ie=0;ie<C;ie++)N.set([0,1+(ie+1)%C,1+ie],V),V+=3;let X=new bt;return X.setAttribute("position",new mt(G,3)),X.setIndex(new mt(N,1)),X},$=w(Z(20,42e3,t.far?230:170,t.far?384:256),x(lh,gp,{},{side:xt}),lh,{},!1),se=w(Z(30,3e6,t.far?280:190,t.far?448:288),x(uh,xp,{},{side:xt}),uh,{},!1);se.renderOrder=1,$.renderOrder=2;let te=w(new bt().setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3)),x("varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",Sp,{uIP:{value:new Ve},uIV:{value:new at}},{depthWrite:!1,depthFunc:mi}),"",{},!1);te.renderOrder=9;let le=[{hero:1,x:Tr.at[0],z:Tr.at[2],y:0,s:1,yaw:0,top:Tr.top,k:-1,tint:.5}],Se=(h,y,S)=>le.every(C=>Math.hypot(C.x-h,C.z-y)>S),re=(h,y)=>Math.atan2(_(h,y+500)-_(h,y-500),_(h+500,y)-_(h-500,y)),Ee=(h,y,S,C=1,L)=>{let G=_(h,y);if(G<Yc+32)return;let N=L??Math.PI+re(h,y)+(o()-.5)*1.7;le.push({x:h,z:y,y:G-6,k:S,s:C,yaw:-N,top:By[S],tint:o()})};Ee(-760,130,3,1,2.6);for(let[h,y,S]of[[14,6,0],[17,2,1],[15,-4,2],[-3,-9,1],[-9,-10,0],[4,-10,2],[10,-8,0],[-15,-8,2],[21,5,3],[-16,4,0],[-23,1,1],[25,-2,0],[30,5,1]])Ee(h*100,-y*100,S,.9+o()*.25);for(let h=0;h<9e3&&le.length<(t.far?210:150);h++){let y=Zn[0]+o()*Zn[2],S=Zn[1]+o()*36e3;_(y,S)>Yc+46+o()*40&&Math.hypot(y,S)>1200&&Se(y,S,250+o()*330)&&Ee(y,S,o()*4|0,.75+o()*.42)}{let h=[(Jc[0]-Jc[2]+4)*100,Jc[1]*100];Ee(h[0]+120,h[1]-90,1,1,.6),Ee(h[0]-210,h[1]+160,0,.86,2.4)}let oe=le.map(h=>{let y=h.hero?28:21+(o()*6|0),S=Math.cos(h.yaw),C=Math.sin(h.yaw),L=h.x+(h.top[0]*S+h.top[2]*C)*h.s,G=h.z+(h.top[2]*S-h.top[0]*C)*h.s,N=h.y+h.top[1]*h.s;return h.cx=L,h.cy=N,h.cz=G,Array.from({length:y},(V,X)=>{let ie=X/(y-1),D=Xe(Math.round(ie*7.6-.3+(o()-.5)*.7),0,7),K=h.s*(.9+o()*.16);return{t:D,d:[L,N+6-ie*34*h.s,G,K,X*Uy+h.tint*9+(o()-.5)*.35,(o()-.5)*.22,o(),o(),h.x,h.y,h.z]}})});oe[0]=oe[0].filter(h=>{let y=h.d[4],S=Math.cos(y)*-.45-Math.sin(y)*.89;return h.t<2||S<(h.t<4?.9:.3)});let ve=Array(8).fill(0);oe.flat().forEach(h=>ve[h.t]++);let we=(h,y,S)=>{let C=new Pn;C.index=h.index;for(let L in h.attributes)C.setAttribute(L,h.attributes[L]);for(let[L,G]of y)C.setAttribute(L,new Ht(new Float32Array(S*G),G).setUsage(ou));return C.instanceCount=0,C},De=["a","b","c"],Me=De.map(h=>x(fh,_p,{},{side:xt},h==="a"?{VEIN:1}:{})),Fe=De.map((h,y)=>Array.from({length:8},(S,C)=>w(we(r[`l${C}${h}`],[["iA",4],["iB",4],["iC",3]],y?ve[C]:Math.min(ve[C],Oy)),Me[y],fh))),$e=x(dh,Mp,{},{side:xt}),We=[-1,0,1,2,3].map(h=>{let y=le.filter(L=>L.k===h),S=w(we(r[h<0?"trunk":`t${h}`],[["iA",4],["iB",4]],y.length),$e,dh),C=S.geometry.attributes;return y.forEach((L,G)=>{C.iA.setXYZW(G,L.x,L.y,L.z,L.s),C.iB.setXYZW(G,L.yaw,0,0,L.tint)}),S.geometry.instanceCount=y.length,S}),ze="",Ke=(h,y)=>{let S=[],C=new bi;y||C.setFromProjectionMatrix(new Ve().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));let L=le.map(V=>{if(y)return 1;let X=Math.hypot(V.cx-h.position.x,V.cz-h.position.z,(V.cy-h.position.y)*.5)+Math.max(0,h.position.y-4e3);return X<1500||C.intersectsSphere(new yn(xe(V.cx,V.cy,V.cz),620))?X<t.lodA?0:X<t.lodB?1:2:-1});S.push(...L);let G=S.join();if(G===ze)return;ze=G;let N=Fe.map(()=>Array(8).fill(0));le.forEach((V,X)=>{if(!(L[X]<0))for(let ie of oe[X]){let D=L[X];!D&&N[0][ie.t]>=Fe[0][ie.t].geometry.attributes.iA.count&&(D=1);let K=Fe[D][ie.t].geometry.attributes,k=N[D][ie.t]++,q=ie.d;K.iA.setXYZW(k,q[0],q[1],q[2],q[3]),K.iB.setXYZW(k,q[4],q[5],q[6],q[7]),K.iC.setXYZ(k,q[8],q[9],q[10])}}),Fe.forEach((V,X)=>V.forEach((ie,D)=>{let K=ie.geometry;K.instanceCount=N[X][D],ie.visible=N[X][D]>0,ie.userData.on=ie.visible;for(let k of["iA","iB","iC"])K.attributes[k].needsUpdate=!0}))},Oe=(h,y,S,C,L=!0)=>{let G=w(we(r[h],C.BIRD?[["iA",4],["iB",4],["iD",4]]:[["iA",4],["iB",4]],y.length),x(wr,Kc,{uMat:{value:new ke(...S)}},{side:xt},C),wr,C,L),N=G.geometry.attributes;return y.forEach((V,X)=>{N.iA.setXYZW(X,...V[0]),N.iB.setXYZW(X,...V[1])}),G.geometry.instanceCount=y.length,G},pt=Oe("crown",[[[...Tr.at,1],[0,...Tr.at]]],[.55,.9,.6,0],{CROWN:1}),ht=[[],[],[]],st=[];for(let h=0;h<14e3&&ht[0].length+ht[1].length+st.length<(t.far?420:260);h++){let y=h<700,S=y?(o()-.5)*7e3:Zn[0]+o()*Zn[2],C=y?(o()-.1)*1800:Zn[1]+o()*36e3,L=_(S,C);if(L<Yc+62+o()*30||Math.hypot(S,C)<1050||S>0&&S<900&&C<200)continue;let G=.7+o()*1.25,N=[[S,L-8,C,G*(y?1:1.35)],[o()*6.28,0,.62+o()*.4,0]];y?ht[o()*2|0].push(N):st.push(N)}let Je=[.05,.25,.5,1];Oe("bush0",ht[0],Je,{BUSH:1}),Oe("bush1",ht[1],Je,{BUSH:1}),Oe("bushc",st,Je,{BUSH:1});let Qe=(h,y,S,C=1,L=0)=>[[h,_(h,y)+L,y,S],[o()*6.28,0,C,0]],rt=[.09,.9,.6,0];Oe("rock0",[Qe(1480,-330,.9),Qe(2650,420,1.1),Qe(-1750,-260,.8)],rt,{}),Oe("rock1",[Qe(1560,-250,1),Qe(1390,-385,.7),Qe(-1660,-190,1.1),Qe(740,420,.7)],rt,{}),Oe("rock2",[Qe(1610,-390,.6),Qe(3300,-350,1),Qe(-2900,100,1)],rt,{}),Oe("drift0",[Qe(1050,-520,1,1,2),Qe(-1200,-560,.8,1,2)],[.16,.8,.7,0],{}),Oe("drift1",[Qe(620,210,.8,1,2),Qe(2100,-480,1,1,2)],[.16,.8,.7,0],{});let dt=Oe("crabg",[Qe(0,0,1)],[6,.5,.4,0],{CRAB:1}),it=Oe("bird",Array.from({length:18},()=>[[0,0,0,1],[0,0,1,0]]),[.3,.05,.5,0],{BIRD:1}),At=Array.from({length:18},(h,y)=>{let S=1300+o()*1700,C=-770-o()*130+Math.max(0,S-2600)*.1,L=(3e3-S)/1700;return{x:S,z:C,h:_(S,C),yaw:o()*6.28,go:4.3+L*.55+o()*.35,a:2.5+(o()-.5)*.9,f:1+o()*.3,ph:o()*9,up:.8+o()*.5,i:y}}),J=[560,-318],Ae=(h,y,S)=>{let C=(y-h.go)/1.45,L=it.geometry.attributes,G=h.i;if(C<0){L.iA.setXYZW(G,h.x,h.h+4,h.z,1),L.iB.setXYZW(G,h.yaw,0,1,0),L.iD.setXYZW(G,1.15,-2.9,0,.25);return}let N=420*C+330*C*C,V=h.h+4+520*h.up*C+90*C*C,X=h.a+Math.sin(C*1.3+h.ph)*.35,ie=h.x+Math.cos(X)*N,D=h.z-Math.sin(X)*N*.8,K=Math.sin(S*21*h.f+h.ph);L.iA.setXYZW(G,ie,V,D,1),L.iB.setXYZW(G,X-Math.PI/2,0,1,0),L.iD.setXYZW(G,.15+K*.85,-.5*Math.cos(S*21*h.f+h.ph)-.2,Math.sin(C*2+h.ph)*.35,-.42*Math.exp(-C))},Te=(h,y)=>{At.forEach(X=>Ae(X,h,y));for(let X of["iA","iB","iD"])it.geometry.attributes[X].needsUpdate=!0;it.visible=h<8.5;let S=Xe((h-5.45)/.75,0,1),C=S*S*(3-2*S),L=J[0]+46*(1-C),G=J[1]+30*(1-C),N=dt.geometry.attributes,V=_e(.86,1,S);N.iA.setXYZW(0,L,_(L,G)-V*9,G,1.25),N.iB.setXYZW(0,.55,0,1,0),N.iA.needsUpdate=N.iB.needsUpdate=!0,dt.visible=h<8.5&&V<.99,m.uCrab.value.set(S*26,S>0&&S<1?1:.12),m.uHole.value.set(...J,4.2,1)},j=[[0,205,2.5,-49,100,3.2,-58],[1.2,166,1.8,-56,74,3.6,-52],[2.3,124,1.25,-59.6,42,3.4,-36],[3.4,84,1.05,-47,12,3.4,-11],[4.5,48,.95,-29.5,4.5,3.6,-4.4],[5.5,21,.75,-13.2,2.4,3.2,-2],[6.3,8.4,.75,-5.2,1.7,3.6,-1.4],[7.05,3.5,3,-1,.7,7.6,-.5],[8,1.35,7.35,1.05,.1,8.75,-.35]],ee=(h,y)=>{let S=0;for(;S<j.length-2&&h>j[S+1][0];)S++;let C=j[S],L=j[S+1],G=L[0]-C[0],N=Xe((h-C[0])/G,0,1),V=(X,ie)=>X<=0?(j[1][ie]-j[0][ie])/(j[1][0]-j[0][0]):X>=j.length-1?(j[X][ie]-j[X-1][ie])/(j[X][0]-j[X-1][0])*.35:(j[X+1][ie]-j[X-1][ie])/(j[X+1][0]-j[X-1][0]);return[0,1,2].map(X=>{let ie=y+X,D=N*N,K=D*N;return((2*K-3*D+1)*C[ie]+(K-2*D+N)*G*V(S,ie)+(3*D-2*K)*L[ie]+(K-D)*G*V(S+1,ie))*100})},me=(h,y,S)=>{d.copy(S.position),Y(y),Te(h,y),Ke(S),te.material.uniforms.uIP.value.copy(S.projectionMatrixInverse),te.material.uniforms.uIV.value.setFromMatrix4(S.matrixWorld)},de=(h,y)=>{let S=[h,y,h].map(G=>(G*=.1031,G-Math.floor(G))),C=S[0]*(S[1]+33.33)+S[1]*(S[2]+33.33)+S[2]*(S[0]+33.33);S=S.map(G=>G+C);let L=(S[0]+S[1])*S[2];return L-Math.floor(L)},O=(h,y)=>{let S=Math.floor(h),C=Math.floor(y),L=(h-S)**2*(3-2*(h-S)),G=(y-C)**2*(3-2*(y-C));return Re(Re(de(S,C),de(S+1,C),L),Re(de(S,C+1),de(S+1,C+1),L),G)};return{scene:l,casters:u,high:P,gustAt:(h,y,S)=>m.uGust.value.x+m.uGust.value.y*_e(.35,.8,O((h*.83-y*.55)*.0011-S*.33,3)),birds:it,update:me,spline:ee,spread:Ke,H:_,I:m,HERO:Tr,palms:le,reset:()=>{ze=""}}}var zy='"Segoe UI Variable Text","Segoe UI",Inter,sans-serif',ky={weather:'<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.6 1.4A3.4 3.4 0 0 1 17 18z"/><path d="M16 4.5v-1M20 8h1M19 5l.8-.8"/>',timer:'<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M10 3h4"/>',share:'<path d="M12 15V4M8 7.5L12 4l4 3.5M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',zip:'<path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11.5zM10 4v2M12 6v2M10 8v2M12 10v2"/><rect x="9.5" y="13" width="3" height="4" rx="1"/>',swap:'<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>',prev:'<path class="fill" d="M18 6v12l-8-6z"/><path d="M7 6v12"/>',next:'<path class="fill" d="M6 6v12l8-6z"/><path d="M17 6v12"/>',pause:'<path d="M9 6v12M15 6v12" stroke-width="3.6"/>',drop:'<path d="M12 3.5c3.4 4.3 5.6 7 5.6 10a5.6 5.6 0 0 1-11.2 0c0-3 2.200-5.700 5.600-10z"/>',wind:'<path d="M4 9h10a2.6 2.6 0 1 0-2.500-3.300M4 13h14a2.800 2.800 0 1 1-2.700 3.600M4 17h7"/>'},Zc=[{t:"\u041F\u0440\u0438\u0431\u043E\u0439",a:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",bg:"c1.webp",c:"#7fc4de",len:204},{t:"\u041E\u0433\u043D\u0438 \u0432 \u0437\u0430\u043B\u0438\u0432\u0435",a:"\u0422\u0438\u0445\u0438\u0439 \u044D\u0444\u0438\u0440",bg:"c2.webp",c:"#7fe0ee",len:178},{t:"\u041F\u0435\u0441\u043E\u043A",a:"\u0414\u043E\u043B\u0433\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430",bg:"c3.webp",c:"#ff9a5c",len:231}],Gn={pill:[13.2,2.9],home:[17,8.2],tall:[12.4,14.8],music:[15,2.9],timer:[15,2.9],msg:[15,3.35],file:[15,5.9],rain:[15,5.9]};function Ep({touch:i,base:e=""}){let t=document.createElement("canvas"),n=17.4,s=72,r=15;t.width=Math.round(n*s),t.height=Math.round(r*s);let a=t.getContext("2d"),c={};for(let F of Zc){let B=new Image;B.src=e+F.bg,c[F.bg]=B}let o=600,l=116,u=(F,B,Y,Z,$,se)=>{a.beginPath(),a.roundRect(F,B,Y,Z,$),a.fillStyle=se,a.fill()},d=(F,B,Y,Z)=>{a.beginPath(),a.arc(F,B,Y,0,7),a.fillStyle=Z,a.fill()},f=(F,B,Y,Z,$=600,se="#fff",te="left")=>{a.font=`${$} ${Z}px ${zy}`,a.fillStyle=se,a.textAlign=te,a.textBaseline="middle",a.fillText(F,B,Y)},m=(F,B,Y,Z,$)=>{a.save(),a.beginPath(),a.roundRect(B,Y,Z,Z,$),a.clip(),c[F]?.complete&&a.drawImage(c[F],B,Y,Z,Z),a.restore()},x={},w=F=>x[F]||=(()=>{let B=document.createElement("div");return B.innerHTML=`<svg viewBox="0 0 24 24">${ky[F]}</svg>`,[...B.firstChild.children].map(Y=>{let Z=se=>+Y.getAttribute(se)||0,$=new Path2D(Y.getAttribute("d")||void 0);return Y.tagName==="circle"&&$.arc(Z("cx"),Z("cy"),Z("r"),0,7),Y.tagName==="rect"&&$.roundRect(Z("x"),Z("y"),Z("width"),Z("height"),Z("rx")),[Y.classList.contains("fill"),$,Z("stroke-width")]})})(),v=(F,B,Y,Z,$="#fff",se=1.6)=>{a.save(),a.translate(B-Z/2,Y-Z/2),a.scale(Z/24,Z/24),a.strokeStyle=a.fillStyle=$,a.lineCap=a.lineJoin="round";for(let[te,le,Se]of w(F))a.lineWidth=Se||se,te?a.fill(le):a.stroke(le);a.restore()},g=(F,B,Y,Z,$,se)=>{for(let te=0;te<Z;te++){let le=Y*Xe(.25+.75*Math.abs(Math.sin(se*(3.1+te*.37)+te*1.9)),.2,1);u(F+te*Y*.24,B-le/2,Y*.13,le,Y*.065,$)}},b=(F,B,Y,Z,$,se)=>{a.lineWidth=Z,a.lineCap="round",a.strokeStyle="rgba(255,255,255,.16)",a.beginPath(),a.arc(F,B,Y,0,7),a.stroke(),a.strokeStyle=$,a.beginPath(),a.arc(F,B,Y,-1.571,-1.571+6.283*se),a.stroke()},E={},A=(F,B,Y,Z,$="Idle")=>{let se=E[F]||=new Pets.Pet(F);se.Mood=$,a.save(),a.translate(B,Y),a.scale(Z/30,Z/30),se.draw(a),a.restore()},P=(F,B,Y,Z,$)=>{let se=a.createLinearGradient(0,B,0,B+Z);se.addColorStop(0,"#242424"),se.addColorStop(1,"#181818"),u(F,B,Y,Z,$,se)},R=()=>new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"}),p=()=>new Date().toLocaleDateString("ru",{weekday:"long",day:"numeric",month:"long"}),_={pet:"fox",tr:2,left:1500,temp:29,msg:"\u0421\u043A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u0442 \u043E\u0441\u0442\u0440\u043E\u0432",who:"\u0410\u043D\u044F"},U=F=>`${F/60|0}:${String(F%60|0).padStart(2,"0")}`,I={pill(){A(_.pet,26,14,88),f(R(),o/2,l/2+2,42,600,"#fff","center"),v("weather",o-122,l/2,34),f(`${_.temp}\xB0`,o-32,l/2+2,30,600,"#fff","right")},home(F){let B=Zc[_.tr];if(o<600){P(14,14,206,206,46),A(_.pet,32,52,170),f(R(),240,66,78,650),f(p().split(", ")[0]+",",243,124,23,400,"#b0b0b0"),f(p().split(", ")[1]||"",243,154,23,400,"#b0b0b0"),P(14,234,o-28,118,46),v("weather",66,293,58),f(`${_.temp}\xB0`,116,294,52,600),f("\u041C\u0430\u043B\u0435",o-40,294,26,400,"#b0b0b0","right"),P(14,366,o-28,l-380,46),m(B.bg,32,384,104,26),f(B.t,156,416,32),f(B.a,156,454,24,400,"#a5a5a5"),g(o-96,434,50,5,B.c,F);let Z=F%B.len/B.len;u(34,518,o-68,8,4,"#3a3a3a"),u(34,518,(o-68)*Z,8,4,"#fff")}else{P(14,14,176,l-28,44),A(_.pet,30,92,146),f(R(),214,66,78,650),f(p(),217,122,21,400,"#b0b0b0"),P(o-194,14,180,134,44),v("weather",o-148,58,44),f(`${_.temp}\xB0`,o-34,58,46,600,"#fff","right"),f("\u041C\u0430\u043B\u0435",o-34,112,20,400,"#b0b0b0","right"),P(204,160,o-218,l-174,44),m(B.bg,222,178,82,20),f(B.t,322,203,27),f(B.a,322,236,20,400,"#a5a5a5"),g(o-90,218,48,5,B.c,F);let Z=F%B.len/B.len;u(222,284,o-254,6,3,"#3a3a3a"),u(222,284,(o-254)*Z,6,3,"#fff")}},music(F){let B=Zc[_.tr];A(_.pet,26,14,88,"Music"),m(B.bg,128,24,68,18),f(B.t,214,44,28),f(B.a,214,76,20,400,"#a5a5a5"),g(o-92,58,54,5,B.c,F)},timer(F){let B=_.left;b(62,l/2,27,6,"#ff9f0a",B/1500),f(U(B),o/2,l/2+2,46,600,"#ff9f0a","center"),A(_.pet,o-118,14,88,"Think")},msg(){d(72,l/2,42,"#2a9fd8"),f("\u0410",72,l/2+2,38,600,"#fff","center"),f(_.who,136,44,27),a.save(),a.beginPath(),a.rect(136,62,o-176,50),a.clip(),f(_.msg.slice(0,Math.round(_.msg.length*(_.type??1))),136,84,25,400,"#c4c4c4"),a.restore()},file(){[["share","\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F"],["zip","\u0421\u0436\u0430\u0442\u044C \u0432 ZIP"],["swap","\u0421\u0434\u0435\u043B\u0430\u0442\u044C PDF"]].forEach(([F,B],Y)=>{let Z=18+Y*190;P(Z,18,184,142,34),v(F,Z+92,72,46,"#fff",1.4),f(B,Z+92,128,20,500,"#fff","center")}),a.globalAlpha*=_.file??1,u(34,180,26,34,4,"#fff"),u(34,196,26,11,0,"#2f7ddb"),f("\u043E\u0442\u0447\u0451\u0442.docx",74,198,22,500),f("240 \u041A\u0411",o-34,198,19,400,"#a5a5a5","right")},rain(){f(`${_.temp}\xB0`,32,66,84,600),f("\u041B\u0438\u0432\u0435\u043D\u044C",36,130,26,500),f("\u041C\u0430\u043B\u0435",36,164,21,400,"#a5a5a5"),v("weather",226,62,62),[["drop","94%"],["wind","11 \u043C/\u0441"]].forEach(([F,B],Y)=>{v(F,208,126+Y*42,28,"#a5a5a5"),f(B,234,127+Y*42,21,500,"#d8d8d8")});for(let F=0;F<8;F++){let B=352+F*29,Y=[96,124,108,70,44,26,16,12][F];u(B,34,15,146,8,"#262626"),u(B,180-Y,15,Y,8,"#4aa3e8"),F%2===0&&f(String((new Date().getHours()+F)%24),B+8,204,17,400,"#a5a5a5","center")}}};return I.tall=I.home,{cv:t,draw:(F,B,Y,Z,$,se,te)=>{for(let le in E)E[le].tick(Math.min(.05,te));a.setTransform(1,0,0,1,0,0),a.fillStyle="#000",a.fillRect(0,0,t.width,t.height);for(let[le,Se]of[[Y,1-Xe($*3.5,0,1)],[Z,Xe(($-.28)*2,0,1)]]){if(Se<=0||!le)continue;let[re,Ee]=Gn[le],oe=s/40;o=re*40,l=Ee*40,a.setTransform(oe,0,0,oe,t.width/2-o/2*oe,t.height/2-l/2*oe),a.globalAlpha=Se,a.save(),a.beginPath(),a.roundRect(0,0,o,l,Math.min(l/2,68)),a.clip(),I[le](se),a.restore();let ve=a.createLinearGradient(0,0,o,0);ve.addColorStop(.06,"rgba(255,140,80,0)"),ve.addColorStop(.5,"rgba(255,140,80,.55)"),ve.addColorStop(.94,"rgba(255,140,80,0)"),a.globalAlpha=1}},fit:(F,B)=>F===s&&B===r?!1:(s=F,r=B,t.width=Math.round(n*s),t.height=Math.round(r*s),!0),S:_,CW:n,get CH(){return r},TR:Zc,mix:Re,pets:E}}var Da=`
float caus(vec2 p, float t) { p = mod(p * .052, 6.2831853) - 250.; vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float s = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + s) / .005), p.y / (cos(i.y + s) / .005))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }
vec3 murk(vec3 c, vec3 P) { vec3 d = P - cameraPosition; float l = length(d); return c * exp(-l * vec3(.0031, .0017, .0015)) + deepC(d / l) * (1. - exp(-max(0., l - 60.) * vec3(.0030, .0025, .0024))); }
vec3 under(vec3 col, vec3 n, vec3 N, vec3 P, float ao, float thin) { vec2 s = P.xz - uSun.xz / uSun.y * P.y; float ca = .28 + 2.2 * caus(s, uTime * .55) + .35 * vn(s * .03 + uTime * .1), sh = shadow(P, N, SHR), nl = dot(n, uSun); vec3 key = uSunC * vec3(1.02, 1.02, .80); vec3 am = mix(vec3(.035, .075, .080), vec3(.20, .40, .40), n.y * .5 + .5); return col * (key / PI * (sat(nl) * ca + thin * sat(-nl * .7 + .3) * .5) * sh + am * ao); }`,ph="uniform mat4 uVP; varying vec3 vP, vN;",mh=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,gh=`${ph} void place(out vec3 p, out vec3 n) { p = position; n = normal; } void more() {} ${mh}`,Rp=`${kn}${Da} varying vec3 vP, vN;
void main() { vec2 q = vP.xz * 1.6; vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float l = length(cameraPosition - vP); vec3 g = sandNrm(q, 0., 1.5 * smoothstep(900., 200., l)); vec3 n = normalize(N + g * .85); vec3 col = sandAlb(q, 0., .3) * vec3(1.02, 1., .94); float gr = hash(floor(vP.xz * 7.)); col *= mix(1., .7 + .6 * gr, smoothstep(330., 120., l) * .7); float al = smoothstep(.56, .76, tex(q, .02) * .7 + tex(q + 40., .07) * .3); col = mix(col, vec3(.11, .115, .055), al * .45);
  vec3 c = under(col, n, N, vP, .85, 0.); c += uSunC * ggx(n, v, uSun, .5) * .05; gl_FragColor = vec4(murk(c, vP), 1); }`,vh=`${ph} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO, vT; uniform float uSway;
void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x), h = position.y; vec3 q = position; q.x += uSway * h * h * .0016 * (sin(uTime * .9 + iA.x * .03) + .4 * sin(uTime * 2.1 + h * .1 + iA.z)); q.z += uSway * h * h * .0010 * sin(uTime * 1.2 + iA.z * .04); q *= iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; n = normalize(vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s)); }
void more() { vC = color; vO = position; vT = iB.yzw; } ${mh}`,Cp=`${Da} varying vec3 vP, vN, vO, vT; varying vec4 vC; uniform vec4 uMat;
void main() { vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 q = vO * uMat.x; float e = .08, h = vn3(q) + .5 * vn3(q * 2.6), l = length(cameraPosition - vP), f = smoothstep(420., 90., l); vec3 g = vec3(vn3(q + vec3(e, 0, 0)) + .5 * vn3((q + vec3(e, 0, 0)) * 2.6), vn3(q + vec3(0, e, 0)) + .5 * vn3((q + vec3(0, e, 0)) * 2.6), vn3(q + vec3(0, 0, e)) + .5 * vn3((q + vec3(0, 0, e)) * 2.6)) - h; vec3 n = normalize(N - g * uMat.y * 6. * f);
  vec3 col = vC.rgb * vC.rgb * vT; col *= mix(1., .45 + .75 * h, f * uMat.w); col = mix(col, vec3(.10, .11, .05), smoothstep(.62, .82, vn3(vO * .22 + vT * 9.)) * uMat.z); vec3 c = under(col, n, N, vP, sat(vC.a * 1.5), .5); c += col * pow(1. - sat(dot(n, v)), 3.) * vec3(.5, .75, .65) * vC.a; gl_FragColor = vec4(murk(c, vP), 1); }`,xh=`${ph} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying float vS;
void place(out vec3 p, out vec3 n) { float a = iA.x + uTime * iB.x, w = uTime * (7. + 3. * iA.z) + iA.x * 40.; vec3 q = position; q.z += color.a * color.a * sin(w - q.x * .45) * 1.5 + sin(w - 1.2 - q.x * .3) * .12; q *= iB.y; vec2 R = vec2(215. + iA.y, 78. + iA.y * .45); vec3 b = vec3(cos(a) * R.x + 30., iB.z + sin(a * 2. + iA.z * 6.) * 9., sin(a) * R.y - 150. + iB.w); vec2 d = normalize(vec2(-sin(a) * R.x, cos(a) * R.y)) * sign(iB.x); p = b + vec3(q.x * d.x - q.z * d.y, q.y, q.x * d.y + q.z * d.x); n = vec3(normal.x * d.x - normal.z * d.y, normal.y, normal.x * d.y + normal.z * d.x); }
void more() { vC = color; vS = position.y; } ${mh}`,Pp=`${Da} varying vec3 vP, vN; varying vec4 vC; varying float vS; void main() { vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 col = vC.rgb * vC.rgb; vec3 c = under(col, N, N, vP, 1., .2); c += (deepC(reflect(-v, N)) * .35 + uSunC * ggx(N, v, uSun, .25) * .5) * .6; gl_FragColor = vec4(murk(c, vP), 1); }`,Ip="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",Lp=`${Da} varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = deepC(d); if (d.y > .01) { float l = (300. - cameraPosition.y) / d.y; vec2 q = cameraPosition.xz + d.xz * l; float w = vn(q * .02 + uTime * .25) + .5 * vn(q * .055 - uTime * .4), g = pow(sat(w / 1.5), 5.) * 3.2 + caus(q * .5, uTime * .5) * .5; c += vec3(.85, .80, .52) * g * exp(-l * .0024) * (.4 + 2.4 * pow(sat(dot(normalize(d + vec3(0, .35, 0)), uSun)), 3.)); } gl_FragColor = vec4(c, 1); }`,Dp="attribute vec4 iA; varying vec3 vQ; varying float vL; uniform vec3 uRight; void main() { vec3 b = vec3(iA.x, 300., iA.y) - uSun * position.y * 330.; b += uRight * position.x * iA.z * (.55 + .7 * position.y); vQ = vec3(position.xy, iA.w); vec4 e = viewMatrix * vec4(b, 1); vL = -e.z; gl_Position = projectionMatrix * e; }",Fp="varying vec3 vQ; varying float vL; void main() { float x = vQ.x, a = pow(1. - x * x, 2.) * smoothstep(1., .35, vQ.y); a *= .35 + .9 * vn(vec2(x * 2.4 + vQ.z * 30., uTime * .22 + vQ.z * 9.)) * vn(vec2(x * 7. + vQ.z * 13., uTime * .35)) * 1.6; a *= smoothstep(30., 160., vL) * exp(-vL * .0016); gl_FragColor = vec4(vec3(.95, .86, .55) * a * .16, 0.); }",Np="attribute vec4 iP, iS; varying vec2 vQ; varying vec4 vS; varying vec3 vP; void main() { vec2 q = position.xy; float w = 1. + .035 * sin(uTime * 2.3 + iP.x) * (q.y * q.y - q.x * q.x); vec3 c = iP.xyz + vec3(sin(uTime * .37 + iP.y) * 1.8, sin(uTime * .8 + iP.x) * 1.6, 0.); vec4 e = viewMatrix * vec4(c, 1); e.xy += q * iP.w * iS.y * w; vP = c; vQ = q; vS = iS; gl_Position = projectionMatrix * e; }",Up=`${Da} varying vec2 vQ; varying vec4 vS; varying vec3 vP; uniform sampler2D uAtlas;
void main() { float r2 = dot(vQ, vQ); if (r2 > 1.) discard; float z = sqrt(1. - r2), aa = smoothstep(1., .965, r2); mat3 M = transpose(mat3(viewMatrix)); vec3 n = M * vec3(vQ, z), v = normalize(cameraPosition - vP); float F = pow(1. - z, 2.6); float a0 = sin(uTime * .5 + vS.z * 6.) * .10; vec2 p = mat2(cos(a0), sin(a0), -sin(a0), cos(a0)) * vQ * mix(1.36, 1.06, z); p = p / 1.62 + .5; vec4 t = vec4(0); if (p.x > 0. && p.y > 0. && p.x < 1. && p.y < 1.) { vec2 u = (vec2(mod(floor(vS.x + .5), 8.), floor((vS.x + .5) / 8.)) + vec2(p.x, 1. - p.y)) / vec2(8., 5.); t = texture(uAtlas, vec2(u.x, 1. - u.y)); } vec3 pt = t.rgb * t.rgb * 1.02;
  vec3 R = reflect(-v, n); vec3 c = pt * t.a; float a = t.a; vec3 ir = .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + F * 1.6 + vn(vQ * 2. + vS.z * 9. + uTime * .1))); vec3 rm = (deepC(R) * 1.5 + vec3(.10, .20, .18) + ir * .16) * F * 1.5; float up = smoothstep(.945, .985, dot(n, normalize(M * vec3(-.50, .62, .60)))) * .75 + smoothstep(.965, .995, dot(n, normalize(M * vec3(.46, -.60, .66)))) * .28; c = c * (1. - F * .6) + rm + vec3(1., .93, .78) * up * .95; a = max(a * (1. - F * .3), F * .62 + up * .7 + .05); float l = length(cameraPosition - vP); vec3 k = exp(-l * vec3(.0030, .0013, .0012)); c = c * k + deepC(-v) * (1. - k) * a * .9; gl_FragColor = vec4(c, a) * aa; }`,Op="attribute vec4 aS; uniform float uPx; uniform vec4 uPop; varying float vA; void main() { vec3 p; float r; if (aS.w > .8) { float t = uPop.w; vec3 d = normalize(vec3(sin(aS.x * 91.), cos(aS.y * 77.) + .3, sin(aS.z * 57.))); p = uPop.xyz + d * 15. * (1. - exp(-t * 5.)) * (.5 + aS.y) + vec3(0., t * t * 30., 0.); r = .5 * (.4 + aS.x) * step(t, 1.6) * smoothstep(1.6, 1., t); } else { float c = floor(aS.x * 7.), h = fract(aS.y + uTime * (.045 + .05 * aS.z)); p = vec3(sin(c * 2.4) * 170. + 40., h * 300., -40. - 190. * fract(c * .37)) + vec3(sin(uTime * 1.7 + aS.y * 40.), 0., cos(uTime * 1.3 + aS.z * 40.)) * (1.5 + 9. * h * aS.z); r = .25 + .8 * aS.w * aS.w; } vec4 e = viewMatrix * vec4(p, 1); vA = min(1., r / (uPx * -e.z) * .8) * exp(e.z * .002); gl_Position = r > 0. ? projectionMatrix * e : vec4(2., 2., 2., 1.); gl_PointSize = clamp(2. * r / (uPx * -e.z), 1.5, 40.); }",Bp="varying float vA; void main() { vec2 c = gl_PointCoord * 2. - 1.; float r = dot(c, c); if (r > 1.) discard; float a = (.16 + pow(r, 3.) * .8 + smoothstep(.12, .0, length(c + vec2(.35, .38))) * .9) * vA; gl_FragColor = vec4(vec3(.62, .82, .72) * a, a * .5); }",zp=`uniform vec4 uDive; uniform vec3 uTone; uniform vec2 uCss;
float dn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
vec3 dive(vec3 c) { float t = uDive.w; vec2 q = vec2(vU.x * uCss.x / uCss.y, vU.y); float L = uDive.x + .040 * sin(q.x * 2.6 + t * 1.7) + .016 * sin(q.x * 7.4 + t * 2.9 + 1.) + .05 * (dn(vec2(q.x * 3.1 + t * .6, t * 1.3)) - .5) + .012 * (dn(vec2(q.x * 21., t * 3.)) - .5), d = L - vU.y; if (d > 0.) { vec2 rf = vec2(dn(q * 4. + t) - .5, dn(q * 4. + 9. - t) - .5) * .06 * uDive.y; vec3 b = texture2D(uC, clamp(vU + rf, .002, .998)).rgb; vec3 m = uTone * mix(.35, 1.25, vU.y) * (.75 + .5 * dn(q * 2.2 + vec2(0., -t * .7))); float w = 0., fo; for (int k = 0; k < 4; k++) { float s = 7. + 9. * float(k * k); vec2 g = q * s + vec2(sin(t * 1.4 + q.y * 5. + float(k)) * .35, -t * (1.6 + .9 * float(k)) * s * .11), i = floor(g), f = g - i - .5 - (vec2(hash(i), hash(i + 7.)) - .5) * .5; float R = .14 + .26 * hash(i + 3.), r = length(f) / R; if (hash(i + 11.) < .42 && r < 1.) w += (.10 + .75 * pow(r, 5.) + smoothstep(.30, .1, length(f / R + vec2(.34, -.36)))) * (1. - .16 * float(k)); }
  fo = dn(q * 5. + vec2(t * .4, -t * 1.5)) * .55 + dn(q * 13. + vec2(-t * .5, -t * 2.6)) * .30 + dn(q * 34. - vec2(0., t * 4.)) * .15; float fm = smoothstep(.62, .30, d + (1. - fo) * .34) * smoothstep(.30, .72, fo + .28 * smoothstep(.16, .0, d)); vec3 u = m + uTone * w * 1.1; u = mix(u, uTone * 2.6 + .12, fm * .85); c = mix(mix(b, m, .35 * uDive.y), u, uDive.y); }
  c *= 1. - .55 * smoothstep(.016, .004, abs(d + .004)) * step(uDive.x, 1.1); c += (uTone * 1.5 + .1) * smoothstep(.007, .001, abs(d - .006)) * step(uDive.x, 1.1); return c; }`,Gy="float fb(vec2 p) { return vn(p) * .55 + vn(p * 2.1 + 3.) * .28 + vn(p * 4.3 + 7.) * .17; }",kp="uniform vec4 uAt; varying vec2 vQ; varying float vD; void main() { vQ = position.xy; vec4 b = viewMatrix * vec4(uAt.xyz, 1); vec3 up = normalize((viewMatrix * vec4(0, 1, 0, 0)).xyz); float top = abs(up.z); vec2 u = normalize(up.xy + vec2(0., 1e-3)); vec2 r = vec2(u.y, -u.x); b.xy += r * vQ.x * uAt.w * .62 + u * (vQ.y - .10) * uAt.w * mix(1.35, .5, top); vD = -b.z; gl_Position = projectionMatrix * b; }",Gp=`${Gy} varying vec2 vQ; varying float vD; void main() { float t = uTime, y = vQ.y, f = 0.; for (int k = 0; k < 3; k++) { float K = float(k), ox = (K - 1.) * .24 + .06 * sin(t * 1.7 + K * 2.), hh = K == 1. ? 1. : .58 + .16 * sin(t * 2.3 + K * 3.), yy = y / hh; float w = (fb(vec2(vQ.x * 1.9 + K * 5., y * 1.7 - t * 2.1)) - .5) * .95 * smoothstep(.0, .8, y) + sin(t * 3.7 + y * 6. + K) * .05 * y; float x = vQ.x - ox * (1. - .6 * y) + w, r = .40 * pow(sat(yy * 2.6 + .25), .6) * pow(sat(1. - yy), .75) + .015; float n = fb(vec2(x * 3.4 + K * 9., y * 2.6 - t * 3.1)); f = max(f, smoothstep(1., .15, abs(x) / r) * smoothstep(1., .45, yy + (n - .4) * .7) * (.55 + .7 * n)); } f *= smoothstep(-.02, .10, y); vec3 c = mix(vec3(1., .13, .012), vec3(1., .40, .055), smoothstep(.10, .55, f)); c = mix(c, vec3(1., .74, .30), smoothstep(.60, 1.05, f)); gl_FragColor = vec4(c * f * 2.6, f * .7); }`,Vp="uniform vec4 uAt; uniform float uMinR; varying vec2 vQ; void main() { vQ = position.xy * 2. - vec2(0., 1.); vec4 b = viewMatrix * vec4(uAt.xyz + vec3(0., 22., 0.), 1); float r = max(uAt.w * 1.5, uMinR * -b.z); b.xy += vQ * r; b.z += 40.; gl_Position = projectionMatrix * b; }",Hp="varying vec2 vQ; uniform float uCore; void main() { float r = length(vQ), a = pow(sat(1. - r), 2.6); gl_FragColor = vec4(vec3(1., .40, .10) * (a * .30 + uCore * smoothstep(.40, .16, r) * 2.4), 0.); }",qp="attribute vec4 aS; uniform vec4 uAt; uniform float uPx; varying float vA; void main() { float t = fract(aS.x + uTime * (.22 + .25 * aS.y)); vec3 p = uAt.xyz + vec3(sin(aS.z * 40.) * 9. + sin(uTime * 1.3 + aS.x * 30.) * 16. * t, 20. + t * (120. + 130. * aS.w), cos(aS.z * 40.) * 9. + cos(uTime * 1.1 + aS.y * 30.) * 16. * t); vec4 e = viewMatrix * vec4(p, 1); vA = (1. - t) * step(aS.w, .8) * smoothstep(6000., 2500., -e.z); gl_Position = projectionMatrix * e; gl_PointSize = vA > 0. ? clamp(1.8 / (uPx * -e.z), 1.5, 7.) : 0.; }",Wp="varying float vA; void main() { float r = length(gl_PointCoord * 2. - 1.); gl_FragColor = vec4(vec3(1., .45, .10) * vA * smoothstep(1., .1, r) * 3.5, 0.); }",Xp="attribute vec4 iP, iS; varying vec2 vQ; varying vec4 vS; varying vec3 vP; void main() { vec2 q = position.xy; vec3 f = cameraPosition - iP.xyz; f.y = 0.; f = normalize(f); vec3 r = vec3(f.z, 0., -f.x); float br = 1. + .025 * sin(uTime * 1.9 + iP.x); vec3 p = iP.xyz + r * q.x * iP.w + vec3(0., (q.y * .5 + .5) * iP.w * 2. * .80 * br, 0.); vP = p; vQ = q; vS = iS; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }",Kp="varying vec2 vQ; varying vec4 vS; varying vec3 vP; uniform sampler2D uAtlas; void main() { vec2 p = vQ * .5 + .5; p.y = .10 + p.y * .80; vec2 u = (vec2(mod(floor(vS.x + .5), 8.), floor((vS.x + .5) / 8.)) + vec2(p.x, 1. - p.y)) / vec2(8., 5.); vec4 t = texture(uAtlas, vec2(u.x, 1. - u.y)); if (t.a < .5) discard; vec3 col = t.rgb * t.rgb, f = uFire.xyz - vP, v = normalize(cameraPosition - vP), r = vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x); float l2 = dot(f, f), sd = sat(dot(normalize(f), normalize(r * vQ.x * .9 + v * .6 + vec3(0., vQ.y * .3, 0.))) * .75 + .25); gl_FragColor = vec4(col * (vec3(1., .46, .16) * uFire.w * .85 * sd / (1. + l2 / 9000.) + vec3(.022, .032, .055)), 1); }";var Hy=xe(0,1,0),qy=new Ve,Wy=(i,e)=>new vt().setFromRotationMatrix(qy.lookAt(i,e,Hy)),Ar={transparent:!0,depthWrite:!1,blending:ws,blendSrc:qo,blendDst:da},Ps=86.45,Er=91;function jp({U:i,L:e,mat:t,add:n,far:s,cap:r,reef:a,camp:c,opt:o}){let l=r.touch,u=Sn(77),d=new ai,f=[],m=r.F.S,x=(h,y,S,C=0)=>{let L=new Ut(h,y);return L.frustumCulled=!1,L.renderOrder=C,S.add(L),L},w=(h,y,S)=>{let C=new Pn;C.index=h.index;for(let L in h.attributes)C.setAttribute(L,h.attributes[L]);for(let[L,G,N=4]of y)C.setAttribute(L,new Ht(G,N));return C.instanceCount=S,C},v=(h,y,S,C)=>{let L=new bt;return L.setAttribute("position",new gt([h,S,0,y,S,0,h,C,0,y,C,0],3)),L.setIndex([0,1,2,1,3,2]),L},g=typeof Pets>"u"?null:Pets,b=g?g.ALL.map(h=>h[0]):[],E=l?112:160,A=document.createElement("canvas");A.width=E*8,A.height=E*5;let P=A.getContext("2d"),R=new oi(A);R.colorSpace=on,R.minFilter=nn,R.generateMipmaps=!0,R.premultiplyAlpha=!1;let p=b.map(h=>new g.Pet(h)),_=-1,U=0,I=(h,y)=>{let S=_<0;if(!S&&Math.abs(h-_)<1/14)return;let C=Xe(h-_,.01,.1);_=h,p.forEach((L,G)=>{if(L.Mood=y(G),L.tick(C),!S&&G%2!==U)return;let N=E*.8/30,V=G%8*E,X=(G/8|0)*E;P.save(),P.beginPath(),P.rect(V,X,E,E),P.clip(),P.clearRect(V,X,E,E),P.translate(V+E*.1,X+(E-22*N)/2),P.scale(N,N),L.draw(P),P.restore()}),U^=1,R.needsUpdate=!0},z=(h,y)=>10*(It(h*.008+3,y*.008)-.5)+5*(It(h*.021,y*.021+9)-.5)+26*_e(-60,-420,y)*(.4+It(h*.006+7,y*.004))+22*_e(120,330,Math.abs(h-20))*It(h*.01+1,y*.012)+.8*Math.sin(y*.55+2.2*It(h*.03,y*.02)*3)*_e(-260,60,y);{let y=l?150:230,S=[],C=[],L=[];for(let N=0;N<y;N++){let V=240-(1.0125**N-1)/(1.0125**(y-1)-1)*1500;for(let X=0;X<200;X++){let ie=(X/199-.5)*(330+(240-V)*2.6),D=1.2,K=xe(z(ie-D,V)-z(ie+D,V),2*D,z(ie,V-D)-z(ie,V+D)).normalize();if(S.push(ie,z(ie,V),V),C.push(K.x,K.y,K.z),X<199&&N<y-1){let k=N*200+X;L.push(k,k+1,k+200,k+1,k+200+1,k+200)}}}let G=new bt;G.setAttribute("position",new gt(S,3)),G.setAttribute("normal",new gt(C,3)),G.setIndex(L),n(G,t(gh,Rp,{...s.I},{side:xt}),gh,!1,d,f)}let H={rockr:[[118,-48,1,.4,[.75,.8,.7]],[-128,-96,.95,2.2,[.7,.75,.68]],[205,-170,1.6,1.1,[.7,.8,.7]],[-20,-285,1.7,3,[.7,.8,.72]],[-250,-240,1.9,.3,[.7,.8,.7]]],table:[[132,-52,1.15,.3,[1,.92,.8],21],[-22,-275,1.7,1.8,[.9,1,.8],34],[226,-150,1.5,2.2,[1,.85,.8],36],[-150,-110,.8,.9,[1.1,.9,.7],20]],stag:[[84,-22,1.05,.6,[1.15,.95,.75]],[-98,-52,.95,2.4,[.8,.9,1.25]],[172,-78,1.3,1.4,[1.1,.9,.8]],[-190,-190,1.6,3.4,[1,.95,.8]],[60,-210,1.5,.2,[.85,.9,1.2]],[128,24,.62,4,[.8,.9,1.25]]],stag2:[[104,8,.72,1.9,[1.3,.85,.95]],[-72,-78,.85,.4,[1.2,.85,.8]],[15,-165,1.2,2.7,[1.25,.85,.95]],[150,-20,.8,3.6,[1.05,1.05,.7]],[-265,-160,1.6,1.2,[1.2,.9,.8]]],brain:[[52,6,.62,.5,[1,1,.8]],[-64,-18,.8,2,[.95,1.05,.8]],[96,-96,1.2,1,[1,.95,.75]],[-116,12,.55,3,[1.1,.95,.7]],[40,-240,1.7,0,[1,1,.8]]],sponge:[[142,6,.95,.2,[1.1,.8,.9]],[-110,-88,1.1,1.6,[1.1,.85,.6]],[186,-110,1.5,2.6,[1,.8,.95]],[-38,-200,1.4,.8,[1.1,.85,.7]]],fan:[[160,-62,1.35,-.35,[1.2,.8,.95],18],[-138,-66,1.1,.35,[1.1,.85,.6],6],[92,-190,1.7,.1,[1.2,.8,1]],[-8,-250,1.5,-.2,[1.2,.85,.7],24]]},F={rockr:[.5,.9,.5,.6],table:[1.1,.5,.15,.5],stag:[2.6,.45,.1,.4],stag2:[2.8,.45,.08,.4],brain:[1.5,.8,.15,.8],sponge:[1.6,.7,.1,.6],fan:[2.4,.4,.05,.5]};for(let h in H){let y=H[h],S=new Float32Array(y.length*4),C=new Float32Array(y.length*4);y.forEach(([L,G,N,V,X,ie=0],D)=>{L*=.84,G=G*.9+72,N*=1.22,S.set([L,z(L,G)+ie*1.1-1.5*N,G,N],D*4),C.set([V,...X],D*4)}),n(w(a[h],[["iA",S],["iB",C]],y.length),t(vh,Cp,{uMat:{value:new ke(...F[h])},uSway:{value:h==="fan"?1:0}},{side:xt}),vh,!0,d,f)}for(let[h,y,S]of[["fish0",l?16:34,1],["fish1",l?14:28,-1]]){let C=new Float32Array(y*4),L=new Float32Array(y*4);for(let G=0;G<y;G++)C.set([(S>0?3.6:.6)+(u()-.5)*1.5,(u()-.5)*80,u(),u()],G*4),L.set([S*(.055+u()*.006),.75+u()*.5,(S>0?96:70)+(u()-.5)*46,(u()-.5)*50],G*4);n(w(a[h],[["iA",C],["iB",L]],y),t(xh,Pp,{},{side:xt}),xh,!1,d,f)}let B=new bt().setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3)),Y=x(B,t(Ip,Lp,{uIP:{value:new Ve},uIV:{value:new at}},{depthWrite:!1,depthFunc:mi}),d,5),Z=15,$=new Float32Array(Z*4);for(let h=0;h<Z;h++)$.set([-330+h*52+u()*30,-40-u()*330,16+u()*34,u()],h*4);let se={uRight:{value:xe(1,0,0)}};{let h=new bt,y=[],S=[];for(let C=0;C<=8;C++)for(let L=0;L<=8;L++)if(y.push(L/4-1,C/8,0),L<8&&C<8){let G=C*9+L;S.push(G,G+1,G+9,G+1,G+10,G+9)}h.setAttribute("position",new gt(y,3)),h.setIndex(S),x(w(h,[["iA",$]],Z),t(Dp,Fp,se,{...Ar,side:xt}),d,6)}let te=l?15:28,le=new Float32Array(te*4),Se=new Float32Array(te*4),re={uAtlas:{value:R}},Ee=w(v(-1,1,-1,1),[["iP",le],["iS",Se]],te),oe=x(Ee,t(Np,Up,re,Ar),d,8),ve="",we=[],De={pc:{pos:[0,62,235],to:[0,64,0],fov:38},ph:{pos:[0,66,250],to:[0,62,0],fov:50}},Me=(h,y)=>{let S=`${h}x${y}`;if(S===ve)return;ve=S;let C=h<y,L=De[C?"ph":"pc"],G=Sn(C?12:31),N=h/y,V=Math.tan(L.fov*Math.PI/360),X=[],ie=[];X.push(C?[0,.62,.82,.16]:[.4,.62,.36,.2]);for(let K=0;K<te;K++)for(let k=0;k<900;k++){let q=C?150+190*(K/te)**1.3:150+230*(K/te)**1.2,ae=(C?8.2:9.6)+G()*3,fe=ae/(q*V),ye=C?G()*1.7-.85:-.12+G()*1.05,he=C?-.36+G()*1.05:-.52+G()*1.36;if(!(Math.abs(ye)+fe/N>.97||Math.abs(he)+fe>.95)&&!X.some(([Ie,pe,be,Ue])=>Math.abs(ye-Ie)*N<(be+.012)*N+fe&&Math.abs(he-pe)<Ue+fe+.02&&(Ue!==be||Math.hypot((ye-Ie)*N,he-pe)<Ue+fe+.03))){X.push([ye,he,fe,fe]),ie.push([ye*q*V*N,L.pos[1]+he*q*V,L.pos[2]-q,ae]);break}}ie.sort((K,k)=>K[2]-k[2]),Ee.instanceCount=ie.length;let D=b.map((K,k)=>k).filter(K=>!["santa","reindeer","elf","eyes","pulse"].includes(b[K])).sort((K,k)=>(K*17+5)%40-(k*17+5)%40);ie.forEach((K,k)=>{le.set(K,k*4),we[k]=D[k%D.length],Se.set([we[k],1,G(),0],k*4)}),Ee.attributes.iP.needsUpdate=Ee.attributes.iS.needsUpdate=!0},Fe={uPop:{value:new ke(0,0,0,9)}};{let h=l?260:620,y=new Float32Array(h*4);for(let L=0;L<y.length;L++)y[L]=u();let S=new bt;S.setAttribute("position",new mt(new Float32Array(h*3),3)),S.setAttribute("aS",new mt(y,4));let C=new Dn(S,t(Op,Bp,Fe,Ar));C.frustumCulled=!1,C.renderOrder=9,d.add(C)}let $e={i:-1,t:9},We=(h,y)=>{if(y<Ps+.4||y>Er-.6||$e.t<.9)return!1;let S=-1,C=1e9,L=xe();for(let V=0;V<Ee.instanceCount;V++){L.fromArray(le,V*4);let X=h.distanceToPoint(L),ie=L.distanceTo(h.origin);X<le[V*4+3]*1.1&&ie<C&&(C=ie,S=V)}if(S<0)return!1;$e.i=S,$e.t=0,Fe.uPop.value.set(le[S*4],le[S*4+1],le[S*4+2],0);let G=b.indexOf(m.pet),N=we[S];return m.pet=b[N],we[S]=G<0?N:G,!0},ze=-13600,Ke=-6650,Oe=s.H(ze,Ke),pt={uAt:{value:new ke(ze,Oe+4,Ke,74)}},ht={...pt,uMinR:{value:0},uCore:{value:0}},st=[],Je=n(c,t(Ji,Sr,{uMat:{value:new ke(.4,.7,.7,.3)}},{side:xt},{SQ:1}),Ji,!0,s.scene,s.casters);Je.position.set(ze,Oe-1,Ke),Je.scale.setScalar(1.45),st.push(Je);let Qe=l?9:11,rt=["cat","bunny","panda","bear","mouse","fox","robot","dog","frog","penguin","koala"],dt=new Float32Array(Qe*4),it=new Float32Array(Qe*4);for(let h=0;h<Qe;h++){let y=-.7+h/(Qe-1)*2.75+(u()-.5)*.08,S=128+h%2*44+u()*10,C=ze-Math.cos(y)*S*1.05+14,L=Ke-Math.sin(y)*S;dt.set([C,s.H(C,L)-2,L,29+u()*7],h*4),it.set([Math.max(0,b.indexOf(rt[h])),1,0,0],h*4)}st.push(x(w(v(-1,1,-1,1),[["iP",dt],["iS",it]],Qe),t(Xp,Kp,re,{side:xt}),s.scene,3),x(v(-1,1,0,1),t(kp,Gp,pt,Ar),s.scene,12),x(v(-1,1,0,1),t(Vp,Hp,ht,{...Ar,depthTest:!0}),s.scene,13));{let y=new Float32Array(184);for(let L=0;L<y.length;L++)y[L]=u();let S=new bt;S.setAttribute("position",new mt(new Float32Array(138),3)),S.setAttribute("aS",new mt(y,4));let C=new Dn(S,t(qp,Wp,pt,Ar));C.frustumCulled=!1,C.renderOrder=14,s.scene.add(C),st.push(C)}st.forEach(h=>{h.visible=!1});let At=xe(-.34,.86,-.38).normalize(),J=h=>h<85.5||h>92.1?null:h<Ps?[_e(85.5,86.2,h)*1.42-.14,.96]:h<90.3?[1.4,1-_e(Ps+.05,87.35,h)]:h<Er?[1.4,_e(90.3,90.9,h)]:[1.28-_e(91.05,92,h)*1.5,.96*(1-_e(91.7,92.1,h))],Ae=h=>(h=Xe(h,0,1),1-Math.exp(-5.5*h)*Math.cos(h*6.2)*(1-h)),Te=(h,y,S,C,L)=>{let G=S<C,N=De[G?"ph":"pc"],V=(h-Ps)/(Er-Ps),X=xe(...N.pos),ie=xe(...N.to);Me(S,C),X.x+=L.x*7+5*Math.sin(V*3-1),X.y+=-L.y*5+Re(16,0,_e(0,.28,V))+26*_e(.8,1,V)+Math.sin(y*.5)*.8,X.z+=Re(26,0,_e(0,.4,V)),ie.y+=80*_e(.8,1,V);let D=Wy(X,ie);i.uSun.value.copy(At),i.uSunC.value.set(6.4,4.7,2.9),i.uMood.value.set(0,0,0,1),i.uAmb.value.setScalar(1),i.uFire.value.w=0,I(y,ae=>ae%5===1?"Sleep":ae%5===3?"Music":ae%7===4?"Think":"Idle");let K=Ae((h-87)/1.2),k=Gn.pill,q=xe(G?0:33,N.pos[1]+(G?45:27.5),96);return r.show(h>86.9&&h<90.9),r.set({p:xe(q.x,q.y+Math.sin(y*.8)*.9,q.z),quat:new vt().setFromEuler(new Vt(.1*Math.sin(y*.6),(G?0:-.16)+.06*Math.sin(y*.43),.035*Math.sin(y*.7),"YXZ")),scale:(G?2.9:2.7)*K,box:[k[0],k[1],k[1]/2,1.05],a:"pill",b:"pill",k:1,t:y,wet:0}),se.uRight.value.set(1,0,0).applyQuaternion(D),{pos:X,q:D,fov:N.fov*(G?Xe(.46/(S/C),1,1.12):Xe(1.5/(S/C),1,1.2)),sx:0,sy:0,near:6,far:4e3,focus:165,lens:1.4,blur:.018,near_:!1,isle:0,deep:1,pano:0,shC:xe(30,30,-60),shR:230,shD:500,exp:G?1:Re(1,.86,_e(86.4,87.6,h))}},j=(h,y,S)=>{let C=y<S,L=_e(94.3,98.7,h),G=L*L,N=C?50:36,V=Math.tan(N*Math.PI/360),X=y/S,ie=34400/(C?.8:.44),D=ie/X/V/2;return{ph:C,k:L,fov:N,tn:V,A:X,top:D,cx:-5e3,cz:-6650}},ee=(h,y,S,C,L)=>{s.high(h>97);let G=j(h,S,C),{ph:N,fov:V,tn:X,A:ie,top:D}=G,K=Xe((h-94.2)/4.6,0,1),k=K*K*K*(K*(K*6-15)+10),q=_e(91,94,h),ae=ze+(N?430:400),fe=Ke+(N?500:330),ye=Re(1.75,1,q),he=Re(-22,Oe+(N?105:78),_e(91,93.2,h)),Ie=Math.log(Oe+90+50),pe=K>0?Math.exp(Re(Ie,Math.log(D+50),k))-50+(he-Oe-90)*(1-k):he,be=xe(ze+(ae-ze)*ye,pe,Ke+(fe-Ke)*ye),Ue=xe(ze,Oe+(N?60:44),Ke),ft=Math.atan2(be.x-Ue.x,be.z-Ue.z),ct=Math.atan2(Ue.y-be.y,Math.hypot(be.x-Ue.x,be.z-Ue.z)),lt=_e(.05,.62,K),Nt=new vt().setFromEuler(new Vt(Re(ct,-Math.PI/2,_e(.12,.72,K)),ft*(1-lt),0,"YXZ")),Yt=_e(.1,1,K),zt=Ue.clone().sub(be).applyQuaternion(Nt.clone().invert()),Et=Re(N?0:.06,(ze-G.cx)/((D+50)*X*ie),Yt)+zt.x/(zt.z*X*ie),Wt=Re(N?.1:-.1,N?.3:.26,Yt)+zt.y/(zt.z*X);i.uMood.value.set(0,1,0,0),i.uAmb.value.setScalar(1),i.uSunC.value.set(.04,.064,.115);let Dt=.82+.18*It(y*5.1,3)+.1*Math.sin(y*11);i.uFire.value.set(ze,Oe+52,Ke,3.1*Dt),ht.uMinR.value=.03*X*_e(.3,.9,K)*(N?.9:1.2),ht.uCore.value=_e(.45,.85,K),I(y,en=>en%4===1?"Music":en%4===3?"Sleep":"Idle"),r.show(!1);let wn=be.distanceTo(Ue);return{pos:be,q:Nt,fov:V,sx:Et,sy:Wt,near:K>.3?60:14,far:4e6,focus:K>.1?Math.max(600,pe):wn,lens:Re(.9,.1,_e(0,.2,K)),soft:.0045,isle:1,near_:!1,pano:0,shC:xe(ze,Oe+50,Ke),shR:420,shD:900,exp:Re(2,3.6,_e(.45,.85,K)),shut:.15}};return{set:{scene:d,casters:f},cv:A,frame:h=>{Y.material.uniforms.uIP.value.copy(h.projectionMatrixInverse),Y.material.uniforms.uIV.value.setFromMatrix4(h.matrixWorld)},tick:h=>{if($e.i<0)return;$e.t+=h,Fe.uPop.value.w=$e.t;let y=$e.i,S=Ee.attributes.iS;S.setY(y,$e.t<.12?1+$e.t*1.6:$e.t<.5?0:Ae(($e.t-.5)/.9)),$e.t>.3&&S.setX(y,we[y]),S.needsUpdate=!0,$e.t>1.7&&($e.i=-1,S.setY(y,1))},tap:We,dive:J,ring:(h,y,S,C)=>{let L=j(h,y,S),G=(L.top+50)*L.tn,N=S/2/G;return{x:y/2,y:S*(.5-(L.ph?.3:.26)/2),w:34400*N,h:16400*N,fx:y/2+(ze-L.cx)*N,k:_e(98,99.2,h)}},light:h=>{h||s.high(!1),st.forEach(y=>{y.visible=h})},shot:(h,y,S,C,L)=>h<Er?Te(h,y,S,C,L):ee(h,y,S,C,L)}}var Rr=22,bh=30,Xy=xe(0,1,0),Ky=new Ve,Fa=(i,e,t=0)=>{let n=new vt().setFromRotationMatrix(Ky.lookAt(i,e,Xy));return t?n.multiply(new vt().setFromAxisAngle(xe(0,0,1),t)):n};function Yp({U:i,near:e,far:t,tale:n,cap:s,mouse:r,film:a,opt:c}){let o={pc:{fov:33,d:[45,39],a:[-.21,.21],h:[5,3.9],look:7.2,sx:.285,sy:-.02,f:[38,33]},ph:{fov:47,d:[45,40],a:[-.13,.13],h:[9.2,7.6],look:7.4,sx:.02,sy:.4,f:[38.5,34]}},l=(p,_,U)=>{let I=_<U,z=I?o.ph:o.pc,H=_e(Rr,bh,p)*.6+(p-Rr)/(bh-Rr)*.4,F=Re(...z.a,H)+r.x*.035,B=Re(...z.d,H),Y=Math.max(2.1,Re(...z.h,H)-r.y*.7),Z=z.fov*(I?Xe(.46/(_/U),1,1.12):Xe(1.5/(_/U),1,1.18)),$=xe(Math.sin(F)*B,Y,Math.cos(F)*B),se=Math.tan(Z*Math.PI/360)*B;return{pos:$,q:Fa($,xe(0,Y,0)),fov:Z,sx:I?z.sx:z.sx*Xe(2.5-.94*_/U,.86,1.42),sy:(Y-z.look)/se+z.sy,near:4,far:600,focus:Re(...z.f,H),lens:1.05,near_:!0,isle:0,pano:1,shC:xe(1.5,3,3.5),shR:21,shD:45}},u=(p,_,U,I)=>{let z=U<I,H=xe(...t.spline(p,1)),F=xe(...t.spline(p,4)),B=p/8,Y=t.H(H.x,H.z);return H.y=Math.max(H.y,Y+40)+Math.sin(_*1.3)*1.5,{pos:H,q:Fa(H,F,Math.sin(p*.8)*.05*(1-B)),fov:z?68:50,sx:0,sy:0,near:14,far:4e6,focus:Re(3e3,260,_e(6.2,8,p)),lens:.9,soft:.0045,isle:1,pano:0,near_:!1,shC:H.clone().lerp(F,.55).setY(150),shR:Re(2600,700,_e(3.5,7,p)),shD:4e3,shut:.28}},d=[[8,135,-83,105,10,57,-35],[9.4,52,-46,74,-40,40,-40],[11,22,-20,48,-6,9,-4],[13.2,13,-8,42,0,3.2,0],[16,9.5,-5,41.4,0,2.2,0]],f=(p,_,U)=>{let I=0;for(;I<p.length-2&&_>p[I+1][0];)I++;let z=p[I],H=p[I+1],F=H[0]-z[0],B=Xe((_-z[0])/F,0,1),Y=(se,te)=>se<=0||se>=p.length-1?0:(p[se+1][te]-p[se-1][te])/(p[se+1][0]-p[se-1][0]),Z=B*B,$=Z*B;return[0,1,2].map(se=>{let te=U+se;return(2*$-3*Z+1)*z[te]+($-2*Z+B)*F*Y(I,te)+(3*Z-2*$)*H[te]+($-Z)*F*Y(I+1,te)})},m=(p,_,U=0)=>new vt().setFromEuler(new Vt(_,p,U,"YXZ")),x=xe(0,818,0),w=(p,_,U,I)=>{let z=U<I,H=_e(8,12,p),F=xe().lerpVectors(x,n.nut,H*.8),B=xe(...f(d,p,1)).add(F),Y=xe(...f(d,p,4)).add(F),Z=l(Rr,U,I);return B.x+=r.x*1.4,B.y-=r.y*1.1,{pos:B,q:Fa(B,Y),fov:Re(z?68:50,Z.fov,_e(8,12.5,p)),sx:Z.sx*.55*_e(9.5,13,p),sy:Z.sy*.5*_e(9.5,13,p),near:3,far:4e6,focus:Re(260,B.distanceTo(n.nut)-4,_e(8.6,11.8,p)),lens:Re(.9,1.3,H),blur:.024,isle:1,pano:0,near_:!0,shC:F,shR:Re(700,330,H),shD:1600,shut:.4}},v=(p,_,U,I)=>{let z=l(Rr,U,I),H=_e(16,21.8,p),F=Math.atan2(9.5,41.4),B=42.5,Y=Math.atan2(z.pos.x,z.pos.z),Z=Re(F,Y,H),$=n.nut,se=Re(B,Math.hypot(z.pos.x,z.pos.z),H),te=z.pos.y-n.stillY,le=xe($.x+Math.sin(Z)*se,$.y+Re(-5,te,_e(16,19,p)),$.z+Math.cos(Z)*se),Se=Math.max(0,2.6-le.y);le.y+=Se;let re=_e(20.6,21.9,p),Ee=n.nut.clone().lerp(z.shC,_e(20.4,21.4,p));return{pos:le,q:m(Z,Re(Math.atan2(7.2,42.5),0,_e(16,20.5,p)),-.07*Math.sin(H*Math.PI)),fov:z.fov,sx:Re(z.sx*.55,z.sx,H),sy:Re(z.sy*.5,z.sy,_e(16,21.5,p)),near:4,far:re>=1?600:4e6,focus:Re(se-4,z.focus,H),lens:Re(1.3,1.05,H),blur:Re(.024,.03,H),isle:re<1?1:0,pano:re,near_:!0,shC:Ee,shR:Re(330,21,_e(19.6,21.2,p)),shD:Re(1600,60,_e(19.6,21.2,p)),shut:.5,keep:[se-11,se+9]}},g=(p,_,U,I)=>{let z=U<I,H=l(bh,U,I),F=n.tau,B=_e(32.1,33.7,p),Y=F>0?Math.exp(-F*9):0,Z=z?1.05:.92,$=_e(33.5,38,p);H.pos.add(xe(Math.sin(F*170)*.1,Math.sin(F*210+1)*.16+.5*_e(0,.12,F),.5*_e(0,.2,F)).multiplyScalar(Y+.3*(1-B)));let se=Math.atan2(H.pos.x,H.pos.z);H.q=m(Re(se,se+.3,B),Z*B+.05*$+.1*Math.sin(B*Math.PI),.16*Math.sin(B*Math.PI)-.05*$),H.pos.lerp(xe(Math.sin(se)*33,3.4,Math.cos(se)*33),B),H.fov=Re(H.fov,z?72:60,B),H.sx*=1-B,H.sy*=1-B;let te=_e(32,32.7,p);return{...H,isle:te>0?1:0,pano:1-te,far:te>0?4e6:600,near:te>0?3:4,focus:Re(H.focus,90,_e(.5,1,B)),lens:Re(1.05,.3,B),blur:.024,shR:Re(21,24,B),shut:.5}},b=p=>p?xe(-.6,12.2,5):xe(-1.2,8.9,4.5),E=p=>(p=Xe(p,0,1),1-Math.exp(-5.5*p)*Math.cos(p*6.2)*(1-p)),A=(p,_,U,I)=>{let z=U<I,H=b(z),F=[[46,-.05,0,0],[47.6,-.12,-.6,0],[49.8,-.74,.8,0],[52,.66,2.6,0],[54,.16,.6,0]],[B,Y]=f(F,Xe(p,46,54),1),Z=z?42:37,$=xe(H.x+Math.sin(B)*Z+r.x*1.6,H.y+Y-r.y*1.2,H.z+Math.cos(B)*Z),se=xe(H.x*(z?1:.6),H.y-(z?1.5:.6),H.z);return{pos:$,q:Fa($,se),fov:z?47:33,sx:z?0:.2*_e(46,47.8,p),sy:z?.22:-.02,near:4,far:600,focus:Z-1,lens:.85,near_:!0,isle:0,pano:1,shC:xe(2,4,5),shR:23,shD:50}},P=(p,_,U,I,z,H)=>{let F=Math.tan(p.fov*Math.PI/360);return xe((z-p.sx)*I*F*_/U,(H-p.sy)*I*F,-I).applyQuaternion(p.q).add(p.pos)},R=(p,_,U,I,z)=>{let H=p>39.15&&p<54.01;if(s.show(H),!H){z.pill=null;return}let F=U<I,B=F?.74:.95,Y=_e(46.4,47.9,p),Z=P(z,U,I,30,0,F?.2:.06),$=b(F),se=Z.lerp(xe($.x,$.y+.25*Math.sin(_*.9),$.z),Y),te=Fa(z.pos,xe(z.pos.x,z.pos.y,z.pos.z-1)),le=z.q.clone().slerp(new vt().setFromEuler(new Vt(.02*Math.sin(_*.7),.05*Math.sin(_*.5),.012*Math.sin(_*.6))),Y),Se=F?"tall":"home",re=E((p-47.7)/1.5),Ee=Gn.pill,oe=Gn[Se],ve=Math.max(Ee[0],Re(Ee[0],oe[0],re)),we=Re(Ee[1],oe[1],re),De=Re(B,F?.92:1,Y);if(s.set({p:se,quat:le,scale:De,box:[ve,we,Math.min(we/2,Re(Ee[1]/2,1.75,Xe(re,0,1))),Re(1.15,1,re)],a:"pill",b:Se,k:_e(47.7,48.7,p),t:_}),p<46.8){let Me=Math.tan(z.fov*Math.PI/360)*30,Fe=I/2/Me*B;z.pill=[U/2,I/2*(1-(F?.2:.06)),Ee[0]/2*Fe,Ee[1]/2*Fe]}};return n.at(Rr,0),n.stillY=n.nut.y,(p,_,U,I)=>{if(a.free)return a.free(p,_,U,I);if(p<54&&a.acts?.hide(),(p>=8||!n.done)&&n.at(Math.max(8,p),_),n.done=p<8,p<8)return u(p,_,U,I);if(p<16)return w(p,_,U,I);if(p<22)return v(p,_,U,I);if(p<=30)return s.show(!1),l(p,U,I);if(p<39.15)return s.show(!1),g(p,_,U,I);let z=a.acts,H=a.end;if(H&&H.light(p>=Er),p>=Ps&&H)return z.hide(),H.shot(p,_,U,I,r);if(p>=54&&z)return z.shot(p,_,U,I,r);let F=A(Math.min(p,54),_,U,I);return R(Math.min(p,54),_,U,I,F),F}}var yh=[0,825,0],jy=7.1,qt=160,_h=56,ls=[10.5,-5.5],Cr=30.12;function Jp({U:i,L:e,near:t,far:n,mat:s,add:r}){let a=Sn(77),c=()=>Math.sqrt(-2*Math.log(a()+1e-9))*Math.cos(6.283185*a()),{scene:o,casters:l,nut:u,nutM:d,H:f}=t,m=new vt,x=new vt().setFromEuler(new Vt(.16,.5,-.1)),w=new vt,v=xe(0,1,0),g=new Uint16Array(qt*qt),b=new zn(g,qt,qt,gr,Qt);b.minFilter=b.magFilter=Ct,b.needsUpdate=!0,i.uDig.value=b;let E=0,A=-1,P=(j,ee,me=E)=>{if(me<=0)return 0;let de=Math.hypot(j,ee)+1e-4,O=j/de,T=ee/de,h=1+.2*(It(O*1.7+5,T*1.7+5)-.5)+.14*(It(O*5+9,T*5+9)-.5),y=8.4*h*(1-Math.exp(-me/.045))+.01,S=3.3*(1-Math.exp(-me/.024))*(1-.3*_e(.1,.55,me)),C=de/y,L=It(j*.8+3,ee*.8+9)-.5,G=C<1?-S*(1-C*C)*(1+.1*L):0;G+=1.35*(1-Math.exp(-me/.055))*Math.exp(-(((C-1.1)/(C<1.1?.17:.3))**2))*(.7+1*It(O*6+20,T*6+20)+.5*L),G+=.22*(1-Math.exp(-me/.12))*Math.exp(-Math.max(0,C-1.1)*1.4)*(C>1?1+2*L:0);let N=y+128*(1-Math.exp(-me*1.6)),V=(de-N)/1.7;G+=Math.exp(-me*5.5)*.75*(Math.exp(-V*V)-.55*Math.exp(-((V+1.7)**2)))*_e(0,.03,me);let X=Math.hypot(j-ls[0],ee-ls[1])/4.4,ie=_e(.28,.75,me);return G+=ie*(-1.15*Math.exp(-(X**4))+.42*Math.exp(-(((X-1.22)/.22)**2))*(1+L)),G},R=new Float32Array(qt*qt*5);for(let j=0,ee=0;j<qt;j++)for(let me=0;me<qt;me++,ee+=5){let de=((me+.5)/qt-.5)*_h,O=((j+.5)/qt-.5)*_h,T=Math.hypot(de,O)+1e-4,h=de/T,y=O/T,S=It(de*.8+3,O*.8+9)-.5,C=Math.hypot(de-ls[0],O-ls[1])/4.4;R.set([T,8.4*(1+.2*(It(h*1.7+5,y*1.7+5)-.5)+.14*(It(h*5+9,y*5+9)-.5)),S,.7+It(h*6+20,y*6+20)+.5*S,-1.15*Math.exp(-(C**4))+.42*Math.exp(-(((C-1.22)/.22)**2))*(1+S)],ee)}let p=j=>{if(Math.abs(j-A)<1e-5)return;if(A=E=j,b.needsUpdate=!0,j<=0){g.fill(0);return}let ee=1-Math.exp(-j/.045),me=3.3*(1-Math.exp(-j/.024))*(1-.3*_e(.1,.55,j)),de=1.35*(1-Math.exp(-j/.055)),O=.22*(1-Math.exp(-j/.12)),T=Math.exp(-j*5.5)*.75*_e(0,.03,j),h=128*(1-Math.exp(-j*1.6)),y=_e(.28,.75,j);for(let S=0,C=0;S<g.length;S++,C+=5){let L=R[C],G=R[C+2],N=R[C+1]*ee+.01,V=L/N,X=(V-1.1)/(V<1.1?.17:.3),ie=(L-N-h)/1.7,D=y*R[C+4];V<1?D-=me*(1-V*V)*(1+.1*G):D+=O*Math.exp(-Math.max(0,V-1.1)*1.4)*(1+2*G),X>-4&&X<4&&(D+=de*Math.exp(-X*X)*R[C+3]),T>5e-4&&ie>-6&&ie<4&&(D+=T*(Math.exp(-ie*ie)-.55*Math.exp(-((ie+1.7)**2)))),g[S]=ji.toHalfFloat(D)}},_=new Float32Array(qt*qt),U=new Float32Array(qt*qt),I=(j,ee,me,de)=>{let O=qt,T=0;de&&(_.fill(0),U.fill(0),O=0,T=qt);let h=qt/_h;if(me((y,S,C,L,G)=>{let N=(y-j)*h+qt/2-.5,V=(S-ee)*h+qt/2-.5,X=C*h*1.9;O=Math.max(0,Math.min(O,Math.floor(V-X))),T=Math.min(qt,Math.max(T,Math.ceil(V+X)+1));for(let ie=Math.max(1,Math.ceil(V-X));ie<=Math.min(qt-2,V+X);ie++)for(let D=Math.max(1,Math.ceil(N-X));D<=Math.min(qt-2,N+X);D++){let K=((D-N)**2+(ie-V)**2)/(C*h)**2,k=ie*qt+D,q=L*Math.exp(-K*1.6)-L*.38*Math.exp(-((Math.sqrt(K)-1.25)**2)*9);G?_[k]=Math.min(_[k],q):U[k]+=q}}),!(O>=T)){for(let y=O*qt;y<T*qt;y++)g[y]=ji.toHalfFloat(_[y]<0?_[y]+Math.min(0,U[y]):U[y]);i.uDigO.value.set(j,ee),b.needsUpdate=!0}},z=()=>{A=-1,i.uDigO.value.set(0,0)},H=34,F=new Float32Array(1152*4),B=new zn(F,1152,1,_n,$t),Y=Array.from({length:H},(j,ee)=>{let me=a()*6.283,de=Math.sqrt(a()),O=a()*6.283;return{a:xe(Math.cos(me)*de*.5,-.1+a()*.5,Math.sin(me)*de*.5),b:xe(Math.cos(me)*(.3+de*1.5),6.15-de*.5,Math.sin(me)*(.3+de*1.5)),out:.15+a()*.5,cut:ee<5?15.2+ee*.18:12.5+3*Math.pow(a(),.8),f:.25+a()*.5,ph:a()*9,c:xe(Math.cos(O),a()-.3,Math.sin(O))}}),Z=new Pn;{let j=[],ee=[];for(let O=0;O<17;O++)j.push(-1,O,0,1,O,0),O<16&&ee.push(O*2,O*2+1,O*2+2,O*2+1,O*2+3,O*2+2);Z.setAttribute("position",new gt(j,3)),Z.setIndex(ee);let me=[],de=[];for(let O=0;O<H*2;O++){let T=Y[O>>1];me.push(.018+T.out*.042,0),de.push(...[[176,132,84],[150,104,62],[198,158,108],[126,86,52]][(O>>1)%4])}Z.setAttribute("iWC",new Ht(new Float32Array(me),2)),Z.setAttribute("iC",new Ht(new Uint8Array(de),3,!0)),Z.instanceCount=H*2}let $=r(Z,s(Mr,Vc,{uPts:{value:B},modelMatrix_:{value:new Ve},uLong:{value:1}},{side:xt,transparent:!0}),Mr,!0,o,l);$.renderOrder=6;let se=xe(),te=xe(),le=xe(),Se=xe(),re=xe(),Ee=(j,ee,me,de)=>{let O=u.position,T=m;for(let h=0;h<H;h++){let y=Y[h],S=Xe((j-y.cut)*2.2,0,1),C=j<y.cut;se.copy(y.a).add(me),te.copy(y.b).applyQuaternion(T).add(O),le.addVectors(se,te).multiplyScalar(.5);let L=1-_e(12.2,15.9,j)*.8;le.addScaledVector(y.c,y.out*L);let G=1.4+y.out*2.2;for(let N=0;N<9;N++){let V=N/8,X=(h*2*9+N)*4,ie=X+36;if(C){let D=V*y.f;Se.copy(se).multiplyScalar((1-D)**2).addScaledVector(le,2*D*(1-D)).addScaledVector(te,D*D),Se.toArray(F,X);let K=1-V*(1-y.f);Se.copy(se).multiplyScalar((1-K)**2).addScaledVector(le,2*K*(1-K)).addScaledVector(te,K*K),Se.toArray(F,ie)}else{let D=1-Math.exp(-S*5),K=Math.sin(ee*7+y.ph)*.1*Math.exp(-S*2)+Math.sin(ee*1.4+y.ph)*.05;Se.copy(se).addScaledVector(y.c,V*V*G*.55*D+K*V).add(re.set(0,-V*G*(.35+.5*y.f)+V*V*D*y.c.y*.7,0)),Se.toArray(F,X),re.copy(y.b).normalize().applyQuaternion(T);let k=de;Se.copy(te).addScaledVector(re,V*G*.55*(1-k*.6)).addScaledVector(y.c,V*(.35+.65*V)*G*(.62-.1*k)+(K+k*.2*Math.sin(ee*38+y.ph-V*5))*V).add(re.set(0,V*G*k*(.5+y.f*1.6)-V*V*.25*G*(1-k),0)),Se.toArray(F,ie)}}}B.needsUpdate=!0},oe={uTau:{value:0},uAir:{value:xe(26,3,9)},uOff:{value:xe(0,0,0)},uFloor:{value:1}},ve={uTau:{value:0},uAir:{value:xe(16,0,-10)},uOff:{value:xe(0,0,0)},uFloor:{value:0}},we=(j,ee,me,de,O)=>{let T=new Float32Array(j*3),h=new Float32Array(j*3),y=new Float32Array(j*4);for(let L=0;L<j;L++){let[G,N,V]=ee(L/j);T.set(G,L*3),h.set(N,L*3),y.set(V,L*4)}let S=new bt;S.setAttribute("position",new mt(T,3)),S.setAttribute("aV",new mt(h,3)),S.setAttribute("aS",new mt(y,4)),S.userData.n=j;let C=new Dn(S,s(ap,op,{...me},O,de));return C.frustumCulled=!1,o.add(C),C},De=(j=.03,ee=.42)=>Xe(j*Math.exp(c()*ee),.01,.11),Me=j=>.16/(j*20)**1.25,Fe=()=>{let j=a()*6.283,ee=It(Math.cos(j)*6+20,Math.sin(j)*6+20)**2*1.6+It(Math.cos(j)*17+40,Math.sin(j)*17+40)**3*1.5,me=2.6+5.2*Math.sqrt(a()),de=330*(me/2.4)**-1.35*(.62+ee*.85)*(1+c()*.07),O=.88+c()*.05+.12*(ee-.5),T=me/8;return[[Math.cos(j)*me,-2.2*(1-T*T)+.2,Math.sin(j)*me],[Math.cos(j)*Math.cos(O)*de+c()*5,Math.sin(O)*de*1.15,Math.sin(j)*Math.cos(O)*de+c()*5],[De(.034),a(),a()*.01+me*.0012]]},$e=()=>{let j=a(),ee=a()*6.283,me=Math.sqrt(a())*Re(.75,.28,j),de=Re(90,330,j**.8)*(.94+a()*.12);return[[Math.cos(ee)*me,-2,Math.sin(ee)*me],[Math.cos(ee)*me*13+6,de,Math.sin(ee)*me*13+c()*3],[De(.024,.3),a(),.085+a()*.035]]},We=()=>{let j=Re(.62,1.46,a()**.7),ee=a()*30,me=6.6-.45*ee+c()*(7+ee*.32),de=32-.89*ee+c()*(7+ee*.32),O=a()<.22;return[[me*.06,-.5,de*.06],[me/j,490*j+c()*8,de/j],[O?.045+a()*a()*.08:De(.032,.45),a(),10+a()*.03]]},ze=8e4,Ke=Array.from({length:ze},(j,ee)=>ee%20<9?Fe:ee%20<11?$e:We),Oe=j=>{let[ee,me,de]=j,O=Me(de[0]);return[ee,me,[...de,O]]},pt=we(ze,j=>Oe(Ke[Math.min(ze-1,Math.round(j*ze))]()),oe,{},{}),ht=we(9e3,()=>{let j=a()*6.283,ee=a()<.35,me=ee?a():3+a()*5,de=ee?60+a()*260:40+a()*170,O=ee?1.4:.5+a()*.6;return[[Math.cos(j)*me,0,Math.sin(j)*me],[Math.cos(j)*Math.cos(O)*de,Math.sin(O)*de,Math.sin(j)*Math.cos(O)*de],[a()<.05?1.6+a()*3.4:.01+a()*a()*.06,a(),a()*.06,3.4+a()*6]]},oe,{DUST:1},{transparent:!0,depthWrite:!1});ht.renderOrder=8;let st=we(420,()=>{let j=Y[a()*H|0],ee=a()<.4,me=ee?.01+a()*.012:De(.02,.5);return[[c()*.55,a()*1.4-.6,c()*.55],[c()*9,c()*7,c()*9],[me,a(),j.cut-12+a()*a()*1.2,ee?9:Me(me)*3]]},ve,{CRUMB:1},{}),Je=()=>{pt.geometry.setDrawRange(0,Math.min(ze,e().fly))},Qe=xe(),rt=xe(),dt=xe(),it=xe(),At=new vt,J=(j,ee)=>{m.copy(ee),t.setNut(j,ee)},Ae=j=>{let ee=n.gustAt(305,-275,j),me=825*825*145e-7,de=me*(ee*2.4+Math.sin(j*.9+3.05)*.6*(.3+ee)+Math.sin(j*2.1-5.5)*.15);return[.83*de,-.55*de]};return{at:(j,ee)=>{let me=n.I.uGust.value,de=_e(12.2,13.6,j)*(1-_e(16,17.5,j));me.x=.1+1*de,me.y=.45-.25*de;let[O,T]=Ae(ee);Qe.set(yh[0]+O,yh[1],yh[2]+T);let h=0;if(t.uNutS.w=0,t.look(j),j<=22){t.pose(22,ee),it.copy(u.position),At.copy(u.quaternion);let C=Xe((j-16)/6,0,1),L=C<.86?C/.93:1-3.84*(1-C)**2,G=_e(12.3,15.9,j)*2.3*(1-_e(16,17.5,j)),N=j<16?1:1-_e(16,18,j),V=.05*Math.sin(j*4.1)*de*N+.012*Math.sin(ee*1.3)*N;rt.set(Qe.x+V*30,Qe.y-jy-G,Qe.z),dt.copy(rt).lerp(it,_e(0,1,L)),dt.y=rt.y+(it.y-rt.y)*L*L,w.copy(x).multiply(m.setFromAxisAngle(xe(.2,.1,1).normalize(),V*1.5)),m.copy(w).slerp(At,_e(0,1,L*.82+C*.18)),J(dt,m.clone()),h=Xe(L*1.6,0,1)*(1-_e(.84,1,C)),Ee(j,ee,Qe,h),p(0),t.uNutS.w=j>16?1-_e(21.2,21.8,j):0}else if(j<=30)t.pose(j,ee),m.copy(u.quaternion),Ee(j,ee,Qe.set(0,900,0),0),p(0);else{t.pose(30,ee),it.copy(u.position),At.copy(u.quaternion);let C=Xe((j-30)/(Cr-30),0,1),L=j<Cr?0:j<33?(j-Cr)*.15:j<37?.432+(j-33)*.24:1.392+(j-37)*.3;p(Math.min(L,1.4));let G=i.uGap.value;if(L<=0)dt.copy(it).setY(it.y-G*C*C);else{let N=Math.max(0,L-.05),V=1-Math.exp(-N/.2),X=(K,k)=>Math.max(0,k*(L-K)-490*(L-K)**2)*(L>K?1:0),ie=ls[0]*V,D=ls[1]*V;dt.set(ie,f(ie,D)+P(ie,D)+6.25-1.5*(1-Math.exp(-L/.012))*Math.exp(-N/.04)-.55*_e(.25,.7,L)+X(.045,66)+X(.19,27)+X(.252,11),D)}w.setFromAxisAngle(xe(ls[1],0,-ls[0]).normalize(),Math.hypot(dt.x,dt.z)/6.4),J(dt,w.multiply(At)),Ee(j,ee,Qe.set(0,900,0),0),t.jump(L,P),oe.uTau.value=L}let y=j>8&&j<22,S=j>Cr&&j<40;$.visible=j>8&&j<55.7,Z.instanceCount=H*2,st.visible=y,ve.uTau.value=Math.max(0,j-12),ve.uOff.value.copy(Qe),pt.visible=ht.visible=S,i.uBang.value=j>Cr?_e(0,.05,E):0},amount:Je,dig:P,stamp:I,unstamp:z,hang:Qe,strands:$,grains:pt,dust:ht,HIT:Cr,get tau(){return E},get nut(){return u.position}}}var Mh=`uniform vec4 uBox; uniform mat4 uCap; uniform vec3 uPull, uLag; uniform vec2 uGrab; uniform float uSig, uBurst, uScale;
float near_(vec2 l) { vec2 d = l - uGrab; return exp(-dot(d, d) / (uSig * uSig)); }
float sdB(vec2 c) { vec2 d = abs(c) - uBox.xy * .5 + uBox.z; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uBox.z; }
float grainy(vec2 l) { return clamp(near_(l) * length(uPull) * .20 - .05, 0., 1.); }`,Zp=`uniform mat4 uVP; varying vec3 vP, vN, vL; varying float vE; attribute vec2 aC, aD; attribute vec4 aQ; ${Mh}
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
#endif`,Yy=`varying vec3 vP, vN, vL; varying float vE; uniform sampler2D uFace; uniform vec2 uFs; uniform float uShow, uDrip; ${Mh}
vec3 sharp(vec3 d) { return mood(dec(textureLod(uSharp, dir2uv(d), 0.).rgb), d); }
void main() { vec2 cell = floor(vL.xy * 13.); float gone = max(grainy(vL.xy), uBurst); if (hash(cell + floor(vL.z * 9.)) < gone * 1.25) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = .045 + .955 * pow(1. - nv, 5.); vec3 r = reflect(-v, n), R = sharp(r); float sh = shadow(vP, n, SHR); float ed = -sdB(vL.xy), front = step(.0, vL.z), g = 1. - smoothstep(.20, .235, ed); float side = 1. - smoothstep(uBox.w * .5 - .30, uBox.w * .5 - .24, abs(vL.z)); 
  vec3 sp = uSunC * (ggx(n, v, uSun, .09) * 1.2 + ggx(n, v, uSun, .30) * .25) * sh; vec3 col;
  vec3 t = refract(-v, n, .67); vec3 body = vec3(.0035) + R * F * .62; if (front > .5 && g < 1.) { vec2 u = vL.xy / uFs + .5; vec3 f = texture2D(uFace, u, FACE).rgb; f *= f; body += f * .62 * uShow; }
  vec3 rim = sharp(t) * vec3(.80, .90, .93) * .80 + R * (F * 1.1 + .05) + vec3(.02, .03, .032); float core = side * smoothstep(.55, .95, nv) ; rim = mix(rim, vec3(.006) + R * F * 1.1, core * .92); rim *= mix(1., .35, smoothstep(.10, .215, ed) * front);
  col = mix(body, rim, max(g, 1. - front)) + sp; if (uDrip > 0.) for (int k = 0; k < 3; k++) { float cs = k == 0 ? 1.35 : k == 1 ? .62 : .26; vec2 c = vL.xy / cs + float(k) * 3.7; if (k == 0) c.y += uTime * .05 * hash(vec2(floor(c.x), 4.)) * 6.; vec2 i = floor(c), q = fract(c) - .5 - (vec2(hash(i), hash(i + 5.)) - .5) * .5; q.y *= k == 0 ? (q.y > 0. ? .62 : 1.) : .88; float R = (.12 + .20 * hash(i + 9.)), an = atan(q.y, q.x), d = length(q) / (R * (1. + .10 * sin(an * 2. + hash(i) * 6.) + .06 * sin(an * 3. + 2.))); if (d > 1. || hash(i + 3.) > uDrip * (k == 0 ? .20 : k == 1 ? .46 : .55)) continue; vec3 m = normalize(n * sqrt(1.02 - d * d) + mat3(uCap) * vec3(q / R, 0.) * .85); vec2 u = (vL.xy - q * cs * 1.7) / uFs + .5; vec3 f = texture2D(uFace, u).rgb; f *= f; vec3 rf = sharp(refract(-v, m, .8) * vec3(1., -1., 1.)); col = (g < .5 ? f * .6 * uShow : col * .6) + rf * .16 * smoothstep(.2, 1., d) * smoothstep(1., .82, d) + sharp(reflect(-v, m)) * (.04 + .5 * pow(d, 6.)) * .9 + uSunC * ggx(m, v, uSun, .12) * .8; col *= mix(.45, 1., smoothstep(1., .86, d)); col += vec3(.55) * smoothstep(.30, .12, length(q / R - vec2(-.32, .38))) * uAmb; break; }
  gl_FragColor = vec4(col, 1); }`,Jy=`uniform float uPx; attribute vec4 aS; varying vec4 vI; varying vec3 vP; varying vec2 vF; ${Mh}
void main() { vec2 l = position.xy * uBox.xy * .5; float d = sdB(l); if (d > -.05) { vec2 q = l; l *= .5; for (int i = 0; i < 6; i++) { vec2 m = (l + q) * .5; if (sdB(m) < -.05) l = m; else q = m; } } float w = near_(l), s = grainy(l), b = uBurst; float on = max(smoothstep(aS.y * .8, aS.y * .8 + .12, s), smoothstep(aS.y * .35, aS.y * .35 + .25, b)); vF = l; vI = vec4(aS.y, on, 0, 0); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (on <= 0.) return;
  vec3 pull = mix(uPull, uLag, aS.z); vec3 p = vec3(l, position.z * uBox.w * .5) + pull * w * (1. + .12 * (aS.w - .5)); vec3 j = vec3(sin(aS.y * 91.), sin(aS.z * 77. + 1.), sin(aS.w * 83. + 2.)); float sp = length(pull) * w; p += j * (sp * .085 + .02) * (1. - .5 * w); p.y -= sp * .10 * aS.w * aS.w; vec3 dir = normalize(vec3(l * .5, position.z * .8) + j * 1.6); p += dir * b * (1.2 + 5.5 * aS.z * aS.z) + vec3(0, -3.2 * b * b * aS.w, 0); p = (uCap * vec4(p, 1)).xyz; vP = p; vec4 e = viewMatrix * vec4(p, 1); float r = aS.x * uScale * mix(.6, 1.1, on); gl_Position = projectionMatrix * e; gl_PointSize = clamp(2.5 * r / (uPx * -e.z), 1., 60.); }`,Zy=`varying vec4 vI; varying vec3 vP; varying vec2 vF; uniform sampler2D uFace; uniform vec2 uFs;
void main() { vec2 c = (gl_PointCoord * 2. - 1.) * 1.2; float s = vI.x, r = length(c), an = atan(c.y, c.x), rad = .95 + .11 * sin(an * 3. + s * 40.) + .07 * sin(an * 5. + s * 91.); if (r > rad) discard; vec3 v = normalize(cameraPosition - vP), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad; vec3 q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.3); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v);
  vec3 f = texture2D(uFace, vF / uFs + .5).rgb; f *= f; float k = fract(s * 57.3); vec3 col = k < .55 ? vec3(.016, .015, .016) : k < .8 ? vec3(.62, .48, .32) : vec3(.30, .24, .18); col = mix(col, f, step(.03, max(f.r, max(f.g, f.b))) * .85); vec3 l = col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) + sky(n)) + f * .25 + uSunC * ggx(n, v, uSun, .2) + env(reflect(-v, n)) * fres(dot(n, v)) * .6; gl_FragColor = vec4(l, 1); }`;function $p({U:i,mat:e,add:t,scene:n,casters:s,opt:r}){let a=matchMedia("(pointer: coarse)").matches,c=Ep({touch:a,base:r.base||""}),o=new oi(c.cv);o.colorSpace=on,o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=nn;let l={uBox:{value:new ke(13.2,2.9,1.45,1.2)},uCap:{value:new Ve},uPull:{value:xe(0,0,0)},uLag:{value:xe(0,0,0)},uGrab:{value:new tt},uSig:{value:3},uBurst:{value:0},uScale:{value:1},uFace:{value:o},uFs:{value:new tt(c.CW,c.CH)},uShow:{value:1},uDrip:{value:0}},u=[];for(let re=0;re<4;re++){let Ee=[[1,1],[-1,1],[-1,-1],[1,-1]],[oe,ve]=[Ee[re],Ee[(re+1)%4]];for(let Me=0;Me<=16;Me++){let Fe=(re+Me/16)*Math.PI/2;u.push([oe[0],oe[1],Math.cos(Fe),Math.sin(Fe)])}let we=(re+1)*Math.PI/2,De=re%2?8:16;for(let Me=1;Me<De;Me++)u.push([Re(oe[0],ve[0],Me/De),Re(oe[1],ve[1],Me/De),Math.cos(we),Math.sin(we)])}u.push(u[0]);let d=[];for(let re=0;re<12;re++)d.push([0,1,1,re/12]);for(let re=0;re<=8;re++){let Ee=(1-re/8)*Math.PI/2;d.push([Math.cos(Ee),Math.sin(Ee),1,1])}for(let re=0;re<=8;re++){let Ee=re/8*Math.PI/2;d.push([Math.cos(Ee),Math.sin(Ee),-1,1])}for(let re=11;re>=0;re--)d.push([0,1,-1,re/12]);let f=u.length,m=[],x=[],w=[],v=[];d.forEach((re,Ee)=>u.forEach((oe,ve)=>{if(m.push(oe[0],oe[1]),x.push(oe[2],oe[3]),w.push(...re),Ee<d.length-1&&ve<f-1){let we=Ee*f+ve,De=we+f;v.push(we,De,we+1,we+1,De,De+1)}}));let g=new bt;g.setAttribute("position",new mt(new Float32Array(m.length/2*3),3)),g.setAttribute("aC",new gt(m,2)),g.setAttribute("aD",new gt(x,2)),g.setAttribute("aQ",new gt(w,4)),g.setIndex(v);let b=t(g,e(Zp,Yy,l,{side:xt},{FACE:a?"0.":"-.4"}),Zp,!0,n,s),E=Sn(31),A=a?9e3:22e3,P=new Float32Array(A*3),R=new Float32Array(A*4);for(let re=0;re<A;re++)P.set([E()*2-1,E()*2-1,E()<.5?E()*2-1:1],re*3),R.set([.03+.045*E()**2,E(),E(),E()],re*4);let p=new bt;p.setAttribute("position",new mt(P,3)),p.setAttribute("aS",new mt(R,4));let _=new Dn(p,e(Jy,Zy,l));_.frustumCulled=!1,n.add(_);let U={x:xe(0,0,0),v:xe(0,0,0),l:xe(0,0,0),off:xe(0,0,0),ov:xe(0,0,0),to:xe(0,0,0),hold:!1,burst:0,bt:-9},I=xe(0,0,0),z=new vt,H=new Ve,F=-9,B="";return{body:b,dust:_,set:({p:re,quat:Ee,scale:oe=1,box:ve,a:we,b:De,k:Me=1,t:Fe,show:$e=1,wet:We=0})=>{I.copy(re),z.copy(Ee),l.uCap.value.compose(xe().copy(re).add(xe().copy(U.off).applyQuaternion(Ee)),Ee,xe(oe,oe,oe)),H.copy(l.uCap.value).invert(),l.uScale.value=oe,l.uBox.value.set(...ve),l.uShow.value=$e,l.uDrip.value=We;let ze=Fe-U.bt;l.uBurst.value=ze>=0&&ze<1.6?_e(0,.28,ze)*(1-_e(.45,1.5,ze)):0,_.visible=l.uBurst.value>0||U.x.lengthSq()+U.l.lengthSq()>.002;let Ke=we+De+Me.toFixed(2),Oe=Math.abs(Fe-F);(Oe>(a?.06:.041)||Ke!==B&&(a||!Oe||Oe>.03))&&(c.draw(ve[0],ve[1],we,De,Me,Fe,Xe(Math.abs(Fe-F),0,.05)),o.needsUpdate=!0,F=Fe,B=Ke)},step:re=>{for(let oe=0;oe<2;oe++){let ve=re/2;U.v.addScaledVector(xe().subVectors(U.to,U.x),(U.hold?420:190)*ve).multiplyScalar(Math.exp(-(U.hold?30:9)*ve)),U.x.addScaledVector(U.v,ve)}U.l.lerp(U.x,1-Math.exp(-re*7));let Ee=U.hold?xe().copy(U.to).multiplyScalar(.1):xe(0,0,0);U.off.lerp(Ee,1-Math.exp(-re*4)),l.uPull.value.copy(U.x),l.uLag.value.copy(U.l)},fit:(re,Ee)=>{a||!c.fit(Xe(Math.round(re*.064),56,96),Ee?8.8:15)||(o.dispose(),o.needsUpdate=!0,l.uFs.value.set(c.CW,c.CH),B="")},hit:(re,Ee)=>{let oe=re.origin.clone().applyMatrix4(H),ve=re.direction.clone().transformDirection(H),we=-oe.z/ve.z;if(!(we>0))return null;let De=oe.addScaledVector(ve,we),Me=l.uBox.value;return Ee||Math.abs(De.x)<Me.x/2+.3&&Math.abs(De.y)<Me.y/2+.3?De:null},grab:re=>{l.uGrab.value.set(re.x,re.y),l.uSig.value=Math.max(1.5,l.uBox.value.y*.42),U.from=re.clone(),U.hold=!0,U.to.set(0,0,0)},move:re=>{U.to.set(re.x-U.from.x,re.y-U.from.y,0);let Ee=U.to.length();Ee>9&&U.to.multiplyScalar(9/Ee)},drop:re=>{U.hold&&U.to.length()<.25&&(U.bt=re),U.hold=!1,U.to.set(0,0,0)},J:U,C:l,F:c,DIM:Gn,pos:I,quat:z,show:re=>{b.visible=re,re||(_.visible=!1)},touch:a}}var Qp=`precision highp float; varying vec2 vU; uniform sampler2D uS, uF; uniform vec2 uN; uniform vec4 uPill, uDig2; uniform vec4 uGo; uniform vec4 uBr; uniform float uBrR, uWash;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float pill(vec2 c) { vec2 d = abs(c - uPill.xy) - uPill.zw + uPill.w; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uPill.w; }
/* \u0433\u043E\u0440\u043A\u0430 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0435\u043C \u043A\u0440\u0430\u0435 \u043A\u0430\u043F\u0441\u0443\u043B\u044B */
float heap(vec2 c) { vec2 d = c - uPill.xy; float x = d.x / (uPill.z * .93), k = max(0., 1. - x * x); float top = uPill.w * sqrt(max(0., 1. - pow(max(0., abs(d.x) - uPill.z + uPill.w) / uPill.w, 2.))); float t = pow(k, .8) * uPill.w * (.34 + .30 * vn(vec2(d.x * 1.1 / uPill.w, 3.)) + .07 * vn(vec2(d.x * 9. / uPill.w, 9.))) * (.8 + .2 * sin(x * 2.2 + .8)); return top + t - d.y; }
bool wall(vec2 c) { return uGo.z > .5 && pill(c) < 0.; }
float hold(vec2 c, vec4 s) { vec2 q = c / uN.y; if (uGo.z > .5 && uGo.x < 1.24) { vec2 d = c - uPill.xy; if (d.y > 0. && heap(c) > 0. && pill(c) > -1.) return 9.; }
  float a = vn(vec2(q.x * 9., q.y * 2.2 + 4.)), b = vn(vec2(q.x * 31., q.y * 3. + 9.)), st = uGo.x * 1.55 - a * .75 - (1. - q.y) * .10 - b * .22; float hd = mix(1.5, .07 * b * b, smoothstep(0., .26, st)); if (pill(c) < 1.) hd *= mix(1., .22, smoothstep(.0, .06, uGo.x)); return hd * exp(-s.y * 2.4) * (1. - smoothstep(.92, 1.25, uGo.x)); }
`,$y=`${Qp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN; vec4 s = texture2D(uS, (c + .5) * e); float ex = max(0., s.x - hold(c, s)); if (ex <= 0.) { gl_FragColor = vec4(0); return; } vec2 k_ = c / uN.y; float r = .34 + .46 * vn(vec2(k_.x * 13., k_.y * 1.5 - uGo.w * .25)) + .14 * vn(vec2(k_.x * 47., k_.y * 6.)); float q = ex * r; bool w = wall(c);
  vec2 b = c - vec2(0, 1); float cap = 1.7; bool in_ = !w && (wall(b) || heap(b) > 0. && b.y > uPill.y && uGo.z > .5); float dn = in_ ? 0. : min(q, max(0., cap - (c.y < 1. ? 0. : texture2D(uS, (b + .5) * e).x))); float re = q - dn, sd = c.x < uPill.x ? -1. : 1.; if (!in_) sd = h1(c + floor(uGo.w * 60.)) < .5 ? -1. : 1.; float a = min(re, max(0., cap - texture2D(uS, (b + vec2(sd, 0) + .5) * e).x)) * (in_ ? .95 : .5); if (in_ && wall(b + vec2(sd, 0))) a = 0.; float side = in_ ? re * .8 - a : 0.; side = max(0., side); gl_FragColor = vec4(dn, sd < 0. ? a : 0., sd > 0. ? a : 0., side * sd); }`,Qy=`${Qp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN, u = (c + .5) * e; vec4 s = texture2D(uS, u), f = texture2D(uF, u); float out_ = f.x + f.y + f.z + abs(f.w);
  float iD = c.y < uN.y - 1. ? texture2D(uF, u + vec2(0, e.y)).x : 0., iR = texture2D(uF, u + vec2(e.x, e.y)).y, iL = texture2D(uF, u + vec2(-e.x, e.y)).z, sl = max(0., texture2D(uF, u - vec2(e.x, 0)).w), sr = max(0., -texture2D(uF, u + vec2(e.x, 0)).w); if (c.x < 1.) iL = sl = 0.; if (c.x > uN.x - 2.) iR = sr = 0.; if (c.y > uN.y - 2.) iD = iR = iL = 0.;
  float left = max(0., s.x - out_), add = iD + iR + iL + sl + sr, h = left + add; float v = mix(s.y, min(1.5, add * 1.6), .22); if (uGo.z > .5 && v > .02) { float av = (texture2D(uS, u + vec2(e.x, 0)).x + texture2D(uS, u - vec2(e.x, 0)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .25; h = mix(h, av, .16 * min(1., v * 3.)); } float mv = max(s.w, step(.03, add)); if (mv > 0. && uGo.z > .5) h = mix(h, (texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .5, .30 * step(1., c.y) * smoothstep(.15, .6, h));
  if (uGo.z > .5) v = mix(v, (texture2D(uS, u + vec2(0, e.y)).y + texture2D(uS, u - vec2(0, e.y)).y) * .5, .6);
  if (uGo.y > 0.) { vec2 q = c / uN.y; float n = vn(q * 5.) * .45 + vn(q * 17. + 3.) * .33 + vn(q * 63. + 9.) * .22, k = smoothstep(0., .32, uGo.y * 1.32 - n); h = max(h, k * (1.02 + .55 * (vn(q * 8. + 20.) - .5) + .30 * (vn(q * 27.) - .5))); }
  if (uBrR > 0.) { vec2 a = uBr.xy, b = uBr.zw - a; float d = length(c - a - b * clamp(dot(c - a, b) / max(dot(b, b), 1e-3), 0., 1.)) + (vn(c * .35) - .5) * uBrR * .22, r = d / uBrR; float w = smoothstep(.86, 1.02, r), rg = exp(-pow((r - 1.22) / .17, 2.)) * min(h, 1.) * .22; h = h * w + rg; v = max(v, (1. - w) * .6); }
  if (uWash != 0.) { vec2 q = c + vec2(-uWash * 5., uWash * 1.2); vec4 a = texture2D(uS, (q + .5) * e); h = mix(h, a.x, .85); h = max(0., h * .955 - .012 * vn(c * .06 + uGo.w * 3.)); }
  if (uGo.x >= 1.24) h *= .965; h = max(0., h); float sm = (texture2D(uS, u + vec2(0, 2. * e.y)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x + texture2D(uS, u - vec2(0, 2. * e.y)).x + h) * .2; if (abs(sm - h) > .55) sm = h; gl_FragColor = vec4(h, v, mix(s.z, sm, .5), uGo.y > 0. ? 0. : mv); }`;function em({gl:i,blitTo:e}){let t={type:Qt,depthBuffer:!1,minFilter:Ct,magFilter:Ct},n=null,s=null,r=null,a=0,c=0,o=1,l=1,u=36.9,d=0,f=!0,m=document.createElement("canvas"),x=new oi(m);x.colorSpace=on,x.minFilter=Ct,x.generateMipmaps=!1;let w=m.getContext("2d",{willReadFrequently:!0}),v={uS:{value:null},uF:{value:null},uN:{value:new tt},uPill:{value:new ke(0,0,1,1)},uDig2:{value:new ke},uGo:{value:new ke},uBr:{value:new ke},uBrR:{value:0},uWash:{value:0}},g=[],b=()=>{for(let R of[n,s])i.setRenderTarget(R),i.setClearColor(0,0),i.clear();f=!0,u=36.9},E=(R,p)=>{[n,s,r].forEach(I=>I?.dispose()),o=R,l=p;let _=Math.min(.5,420/p);a=Math.round(R*_),c=Math.round(p*_),[n,s,r]=[0,1,2].map(()=>new Xt(a,c,t)),v.uN.value.set(a,c);let U=R>900?.5:1;m.width=R*U,m.height=p*U,w.setTransform(U,0,0,U,0,0),x.dispose(),x.needsUpdate=!0,b()},A=R=>{if(d+=1/60,v.uGo.value.set(Xe((R-40.3)/4.3,0,1.3),R<39.6?Xe((R-37.15)/1.55,0,1):0,R>38?1:0,d),g.length){let p=g.shift(),_=a/o;v.uBr.value.set(p[0]*_,(l-p[1])*_,p[2]*_,(l-p[3])*_),v.uBrR.value=p[4]*_}else v.uBrR.value=0;v.uS.value=n.texture,e($y,v,r),v.uF.value=r.texture,e(Qy,v,s),[n,s]=[s,n],f=!1};return{size:E,run:(R,p,_=2)=>{let U=a/o;if(p&&v.uPill.value.set(p[0]*U,(l-p[1])*U,p[2]*U,p[3]*U),R<37&&f)return!1;if(R>46.7)return f||b(),u=R,!1;if(R<u-.02){v.uWash.value=R<37?1.6:1;for(let F=0;F<_;F++)A(R);return u=Math.max(R,u-.22),R<36.95&&u<=37&&b(),v.uWash.value=0,!f}if(v.uWash.value=0,f&&R>46.2)return u=R,!1;f&&(u=36.9);let I=0,z=R-u>1.2?900:Math.max(_,Math.min(20,Math.ceil((R-u)/.006))),H=Math.max(.006,(R-u)/z);for(;u<R&&I<z;)u=Math.min(R,u+H),A(u),I++;if(!I&&R>=37)for(;I<_;I++)A(R);return!0},brush:g,heapX:w,heapT:x,heapC:m,get tex(){return n.texture},get on(){return!f},wipe:b,U:v}}var tm=`
uniform sampler2D uSand, uSCol, uSNrm, uHeap; uniform vec4 uPill2; uniform vec3 uGl; uniform vec2 uCss;
float sdP(vec2 c) { vec2 d = abs(c - uPill2.xy) - uPill2.zw + uPill2.w; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uPill2.w; }
float thick(vec2 u) { return max(texture2D(uSand, u).z * uGl.y, texture2D(uHeap, u).r * 1.6); }
uniform float uTm; vec4 two(sampler2D s, vec2 px, float v) { float a = fract(uTm), b = fract(uTm + .5), w = abs(a * 2. - 1.); vec2 p = px / 640.; if (v < .03) return texture2D(s, p); v = min(v, 1.) * .055; return mix(texture2D(s, p + vec2(.37, a * v)), texture2D(s, p + vec2(.71, b * v + .23)), w); }
float grit(vec2 px, float v) { return two(uSNrm, px, v).a; }
vec4 single(vec2 px, out float sh) { sh = 0.; vec4 o = vec4(0); vec2 cell = floor(px / 26.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = cell + vec2(x, y); float a = hash(c), b = hash(c + 7.7), d = hash(c + 31.3), t = uGl.x - a * 1.15; if (t < 0. || d > .60) continue; bool st = b < .62; if (!st && t > .30) continue; vec2 p = (c + .25 + .5 * vec2(hash(c + 3.), hash(c + 5.))) * 26.; float r = mix(2.6, 6.2, d * d * 2.8) * (st ? 1. : 1. + 3. * t); if (!st) p += vec2((a - .5) * 260. * t, 90. * t - 900. * t * t); vec2 q = px - p; float an = atan(q.y, q.x), rr = r * (1. + .16 * sin(an * 3. + b * 40.) + .10 * sin(an * 5. + b * 90.)), l = length(q); vec2 qs = q - vec2(3., -4.5) * (st ? 1. : 1. + t * 14.); sh = max(sh, smoothstep(rr * 1.35, rr * .55, length(qs)) * (st ? .55 : .3 * (1. - t * 3.))); if (l < rr) { vec3 n = normalize(vec3(q / rr, sqrt(max(.05, 1. - l * l / rr / rr)))); vec3 k = a < .16 ? vec3(.10, .08, .065) : a < .5 ? vec3(.62, .47, .30) : a < .75 ? vec3(.74, .62, .46) : vec3(.55, .32, .16); o = vec4(k * (.35 + .95 * max(0., dot(n, normalize(vec3(-.5, .75, .45))))) + pow(max(0., n.y * .6 - n.x * .5 + n.z * .3), 14.) * .8, smoothstep(rr, rr - 1., l)); } } return o; }
vec3 sandOn(vec3 c) { vec2 px = vU * uCss, e = 1.5 / uCss; float sh; if (uGl.x > 0. && uGl.x < 2.4) { vec4 s = single(px, sh); c *= 1. - sh; c = mix(c, s.rgb * .30, s.a); }
  float vy = 0.; for (int i = -2; i <= 2; i++) vy += texture2D(uSand, vU + vec2(0, float(i) * 3.) / uCss).y * .2; float h = thick(vU), off = smoothstep(.10, .5, vy) * vy; { vec2 us = vU + vec2(-5., 7.) / uCss; float hs = thick(us), as = smoothstep(-.05, .10, hs * 1.25 - (1. - grit(px + vec2(-5, 7), off)) * .62); c *= 1. - .42 * as; }
  if (h < .012) return c; float gt = grit(px, off), a = smoothstep(-.03, .05, h * 1.30 - (1. - gt) * .62 - .03); if (a <= 0.) return c;
  vec4 lt = two(uSCol, px, off), gn = two(uSNrm, px, off); vec3 col = lt.rgb * lt.rgb; vec2 e2 = 3.5 / uCss; vec2 g = vec2(thick(vU + vec2(e2.x, 0)) - thick(vU - vec2(e2.x, 0)), thick(vU + vec2(0, e2.y)) - thick(vU - vec2(0, e2.y))); g = clamp(g, -.9, .9);
  float d = sdP(px), im = uGl.z * smoothstep(1.6, .9, uGl.y * 0. + 1.) ; vec2 dg = vec2(sdP(px + vec2(2, 0)) - sdP(px - vec2(2, 0)), sdP(px + vec2(0, 2)) - sdP(px - vec2(0, 2))) * .25; float bw = uPill2.w * .13; g += -dg * exp(-d * d / (bw * bw)) * .85 * im - dg * exp(-pow((d - bw * 2.3) / (bw * 1.1), 2.)) * -.35 * im;
  vec3 n = normalize(vec3(-g * 1.5 + (gn.xy * 2. - 1.) * 1.05, 1.)); vec3 L = normalize(vec3(-.55, .62, .56)); float nl = max(0., dot(n, L)), ao = gn.z * gn.z; vec3 k = col * vec3(1.12, 1.02, .90); float sunl = lt.a * .5 + .5; vec3 l = k * (vec3(1.55, 1.30, 1.02) * nl * sunl + vec3(.32, .40, .52) * ao); float thin = exp(-h * 2.3); l += k * vec3(1.9, 1.10, .46) * thin * (.4 + .9 * gt); l *= mix(1., .80, smoothstep(0., -bw * 2., d) * im); l += pow(max(0., dot(n, normalize(L + vec3(0, 0, 1)))), 40.) * .10;
  vec3 base = l * .62; return mix(c, base, a); }
`;var e1=`
vec3 ball(vec2 c, float s, vec3 col, vec3 p, float sh, out float a) { float r = length(c), an = atan(c.y, c.x), rad = .93 + .12 * sin(an * 3. + s * 40.) + .08 * sin(an * 5. + s * 91.); a = step(r, rad); vec3 v = normalize(cameraPosition - p), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad, q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.2); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v); return col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) * sh + sky(n)) + uSunC * ggx(n, v, uSun, .24) * sh * .8; }
vec3 tone(float s) { float k = fract(s * 57.31), g = fract(s * 913.7); vec3 c = k < .5 ? vec3(.66, .54, .37) : k < .72 ? vec3(.54, .36, .18) : k < .9 ? vec3(.78, .73, .62) : k < .95 ? vec3(.06, .05, .045) : vec3(.60, .30, .20); return c * (.75 + .5 * g); }`,Sh=`uniform float uPx; attribute vec4 aS; varying float vI; varying vec3 vP;
void put(vec3 p, float r) { vP = p; vI = aS.x; vec4 e = viewMatrix * vec4(p, 1); gl_Position = projectionMatrix * e; gl_PointSize = r <= 0. ? 0. : clamp(2.5 * r / (uPx * -e.z), 1.2, 40.); if (r <= 0.) gl_Position = vec4(2, 2, 2, 1); }`,nm=`${Sh} uniform vec4 uAt, uFig; uniform vec3 uRad; uniform float uGo;
vec3 psi(vec2 p, vec2 m) { p *= 1.5708; vec2 a = cos(p * m.x), b = cos(p * m.y), c = -m.x * 1.5708 * sin(p * m.x), d = -m.y * 1.5708 * sin(p * m.y); return vec3(a.x * b.y - b.x * a.y, c.x * b.y - d.x * a.y, a.x * d.y - b.x * c.y); }
vec2 settle(vec2 p, vec2 m) { for (int i = 0; i < 7; i++) { vec3 f = psi(p, m); vec2 s = f.x * f.yz / (dot(f.yz, f.yz) + .35); float l = length(s); p -= s * min(1., .11 / max(l, 1e-4)); } return p; }
void main() { vec2 q = aS.yz * 2. - 1.; vec2 a = settle(q, uFig.xy), b = settle(q, uFig.zw); float g = clamp(uGo * 1.7 - aS.w * .7, 0., 1.); g = g * g * (3. - 2. * g); vec2 p = mix(a, b, g); float hop = sin(g * 3.1416) * (.12 + .9 * fract(aS.x * 71.) * fract(aS.x * 71.)); p += (vec2(fract(aS.x * 331.), fract(aS.x * 733.)) - .5) * (.030 + .10 * sin(g * 3.1416)); float beat = pow(.5 + .5 * sin(uTime * 7.2), 6.) * step(.72, fract(aS.x * 17.)) * .16; float l = length(p); float r = .040 + .034 * fract(aS.x * 97.) * fract(aS.x * 97.); if (l > .93) r = 0.; float c = cos(uAt.w), s = sin(uAt.w); p *= uRad.xz; put(uAt.xyz + vec3(p.x * c + p.y * s, r * .6 + hop + beat, p.y * c - p.x * s), r); }`,wh=`varying float vI; varying vec3 vP; ${e1} void main() { float a; vec3 c = ball((gl_PointCoord * 2. - 1.) * 1.25, vI, tone(vI), vP, shadow(vP + vec3(0, .1, 0), vec3(0, 1, 0), 1.), a); if (a < .5) discard; gl_FragColor = vec4(c, 1); }`,im=`${Sh} uniform vec4 uTop; uniform float uFall, uOpen;
void main() { float u = aS.y; bool b = u > .62; float t, r = .026 + .030 * aS.w * aS.w; vec3 p = uTop.xyz; float a = aS.z * 6.283; if (fract(aS.x * 41.) > uOpen) { put(p, 0.); return; } if (!b) { t = fract(u * 9.7 + uTime * 2.1); float y = uFall * t * (.35 + .65 * t); float w = .16 + .10 * y / uFall + .10 * aS.w * aS.w; p += vec3(cos(a) * w * aS.w, -y, sin(a) * w * aS.w); } else { t = fract(u * 13.7 + uTime * 1.5); float R = .4 + 2.6 * aS.w; p.y -= uFall; p += vec3(cos(a) * R * t, 1.1 * t * (1. - t) * (1. - aS.w * .5) * 2. - R * t * .52, sin(a) * R * t); r *= 1. - .3 * t; } put(p, r); }`,sm=`uniform mat4 uVP; varying vec3 vP, vN; uniform vec4 uPile; uniform vec2 uCone;
void main() { vec3 q = position; float r = q.x * uPile.w, a = q.y; vec2 d = vec2(cos(a), sin(a)); float w = (vn(d * 2.3 + 4.) - .5) * .5 + (vn(d * r * 1.4 + 9.) - .5) * .35; vP = uPile.xyz + vec3(d.x * r, uCone.x - uCone.y * (r + w * smoothstep(0., .8, q.x)) - .14 * exp(-r * r * 1.6) * min(1., abs(uCone.y) * 4.) - q.z, d.y * r); vN = normalize(vec3(d.x * uCone.y, 1., d.y * uCone.y)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1); }`,rm="varying vec3 vP, vN; uniform sampler2D uCol, uNrm; uniform float uDeep; void main() { vec2 a = vec2(vP.x, -vP.z) / 13.; vec4 k = texture2D(uCol, a), l = texture2D(uNrm, a); vec3 c = k.rgb * k.rgb; vec2 g = l.xy * 2. - 1.; vec3 n = normalize(vN + vec3(g.x, 0, -g.y) * .9), v = normalize(cameraPosition - vP); float sh = shadow(vP, vN, SHR); c *= vec3(1.1, 1.03, .95) * (uSunC / PI * k.a * max(0., dot(vN, uSun)) / uSun.y * sh + sky(vN) * l.z * mix(1., .55, uDeep)); gl_FragColor = vec4(c + uSunC * ggx(n, v, uSun, .32) * sh * .4, 1); }",am=`uniform vec4 uWave; uniform vec3 uDir; uniform float uBig; attribute float aG; varying vec3 vP; varying vec3 vW;
void main() { vec2 q = position.xz, d = uDir.xy, s = vec2(-d.y, d.x), w = uWave.xy + s * q.x + d * q.y; float f = uWave.z + (vn(w * .045 + 3.) - .5) * 15. + (vn(w * .13 + 8.) - .5) * 5., b = f - q.y, g = uDir.z > .5 ? aG : position.y, h = b > 0. ? 2.9 * (1. - exp(-b * .075)) + .75 * exp(-pow((b - 2.2) / 2.0, 2.)) * uWave.w : b * .2; h += uBig * exp(-pow((b - 17.) / 12., 2.)) * smoothstep(-1., 7., b) * (.85 + .3 * vn(w * .03)); h += b > 0. ? (sin(q.y * .32 + uTime * 2.6 + vn(w * .1) * 5.) * .10 + sin(q.x * .21 - uTime * 1.9) * .07) * min(1., b * .08) : 0.; vP = vec3(w.x, g + h, w.y); vW = vec3(b, h, q.x); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1); }`,om=`varying vec3 vP, vW; uniform sampler2D uFoam; uniform vec4 uWave; uniform float uBig;
void main() { if (vW.x < 0.) discard; vec3 dx = dFdx(vP), dz = dFdy(vP), n = normalize(cross(dx, dz)); if (n.y < 0.) n = -n; vec2 q = vP.xz; float e = .35, t = uTime; vec2 fl = q + uWave.z * .55 * vec2(.55, .83) * -1.; if (uBig > 0.) fl = fl * 1.8 - vP.y * vec2(.7, .5); float a = vn(fl * .55 + vec2(t * .5, 0)) + .5 * vn(fl * 1.4 - t * .7), ax = vn((fl + vec2(e, 0)) * .55 + vec2(t * .5, 0)) + .5 * vn((fl + vec2(e, 0)) * 1.4 - t * .7), az = vn((fl + vec2(0, e)) * .55 + vec2(t * .5, 0)) + .5 * vn((fl + vec2(0, e)) * 1.4 - t * .7); n = normalize(n + vec3(a - ax, 0, a - az) * .55); vec3 v = normalize(cameraPosition - vP); float d = max(0., vW.y), F = fres(dot(n, v)), sh = shadow(vP, vec3(0, 1, 0), 2.);
  vec3 abs_ = exp(-d / max(.25, v.y) * vec3(.34, .085, .062)), deep = vec3(.10, .34, .36) * (uSunC / PI * .55 * sh + sky(vec3(0, 1, 0))) * .8; float ca = pow(1. - abs(vn(fl * .42 + t * .35) * 2. - 1.), 5.) * .8; vec3 c = deep * (1. - abs_.g) + env(reflect(-v, n)) * F + uSunC * ggx(n, v, uSun, .10) * sh + uSunC * .018 * ca * sh * exp(-d * .4); float al = max(1. - (abs_.r + abs_.g + abs_.b) / 3., F);
  vec2 u = fl / 26.; float l1 = vn(fl * .9) * .5 + vn(fl * 2.1 + 5.) * .3 + vn(fl * 5.2 + 9.) * .2, ce = 1. - abs(vn(fl * .62 + 3.) * 2. - 1.), web = smoothstep(.62, .97, ce + (l1 - .5) * .55); float edge = exp(-vW.x * .55), lace = web * exp(-max(0., vW.x - 1.) * .040) * smoothstep(.0, .3, l1); float fo = clamp(edge * (1.2 * l1 + .35) * 1.5 + lace * .85, 0., 1.); fo = smoothstep(.22, .72, fo); vec3 bub = vec3(.90, .93, .92) * (uSunC / PI * (.30 + .75 * sat(dot(n, uSun))) * sh + sky(vec3(0, 1, 0))) * (.72 + .5 * vn(fl * 7.)); c = mix(c, bub, fo); al = mix(al, .96, fo) * smoothstep(0., .35, vW.x); gl_FragColor = vec4(c, al); }`,cm="varying vec3 vP, vN; varying vec4 vC; attribute vec4 color; void main() { vec4 p = modelMatrix * vec4(position, 1); vP = p.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = color; gl_Position = projectionMatrix * viewMatrix * p; }",lm=`varying vec3 vP, vN; varying vec4 vC; uniform float uBack; vec3 shp(vec3 d) { return mood(dec(textureLod(uSharp, dir2uv(d), 0.).rgb), d); }
void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = fres(nv), sh = shadow(vP, n, 1.4); vec3 r = reflect(-v, n), t = refract(-v, n, .62), tint = vC.rgb; vec3 thr = shp(normalize(t + vec3(0, .25, 0))) * tint * tint; vec3 c = shp(r) * F * 1.2 + uSunC * (ggx(n, v, uSun, .06) * 1.6 + .35 * ggx(-n, v, uSun, .14)) * sh; float ed = pow(1. - nv, 1.7), dk = smoothstep(.62, .93, 1. - nv), lp = smoothstep(.93, 1., 1. - nv); c += thr * (.05 + .30 * ed) * (1. - .80 * dk) + thr * lp * 1.1; float a = clamp(.10 + .85 * ed + F, 0., .97); if (uBack > .5) { c *= .55; a *= .5; } gl_FragColor = vec4(c, a); }`,Th=`uniform mat4 uVP; varying vec3 vP, vN; varying vec2 vT;
void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); }
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; vT = uv; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,um="varying vec3 vP, vN; varying vec2 vT; uniform sampler2D uPic; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), c = texture2D(uPic, vT).rgb; c *= c; bool bk = dot(n, v) < 0.; if (bk) { n = -n; c = vec3(.80, .79, .75); } float sh = shadow(vP, n, SHR), nl = dot(n, uSun); c *= uSunC / PI * (sat(nl) + .30 * sat(-nl)) * sh + sky(n); gl_FragColor = vec4(c + uSunC * ggx(n, v, uSun, .45) * sh * .3, 1); }",hm="attribute vec3 aR; uniform vec4 uBox; uniform float uAmt; varying vec2 vQ; varying float vA; void main() { vec2 q = position.xy; float sp = 760. + 240. * aR.z; vec3 b = vec3(aR.x - .5, 0., aR.y - .5) * uBox.w; b.y = uBox.y + 44. - mod(aR.z * 977. + uTime * sp, 90.); b.xz += uBox.xz; float len = 7. + 6. * aR.y; vec3 p = b + vec3(.07, 1., .03) * q.y * len; vec4 e = viewMatrix * vec4(p, 1); e.x += q.x * (.018 + .018 * aR.x) * max(1., -e.z / 40.); vA = fract(aR.x * 77.7) < uAmt ? smoothstep(16., 34., -e.z) * smoothstep(150., 80., -e.z) : 0.; vQ = q; gl_Position = projectionMatrix * e; }",fm="varying vec2 vQ; varying float vA; void main() { float a = vA * (1. - vQ.x * vQ.x) * smoothstep(0., .25, vQ.y) * smoothstep(1., .6, vQ.y) * .50; if (a < .01) discard; gl_FragColor = vec4(env(vec3(0, .3, -1)) * 1.9 + .02, a); }",dm=`${Sh} uniform vec4 uBox; uniform float uAmt; uniform sampler2D uGnd; void main() { float T0 = .26 + .10 * aS.y, u = uTime / T0 + aS.x * 7., n = floor(u), t = fract(u) * T0; float id = floor(aS.z * 420.); vec2 c = vec2(hash(vec2(id, n)), hash(vec2(id + 9., n + 3.))) - .5; float a = aS.w * 6.283 + id; vec3 p = uBox.xyz + vec3(c.x * uBox.w * .72, 0., c.y * uBox.w * .72); float v0 = 34. + 46. * aS.y, h = v0 * t - 490. * t * t; p += vec3(cos(a) * t * (12. + 22. * aS.y), max(0., h), sin(a) * t * (12. + 22. * aS.y)); put(p, h > 0. && hash(vec2(id, 5.)) < uAmt ? .05 + .055 * aS.y : 0.); }`,pm="varying float vI; varying vec3 vP; void main() { vec2 c = gl_PointCoord * 2. - 1.; float r = dot(c, c); if (r > 1.) discard; vec3 v = normalize(cameraPosition - vP); vec3 n = normalize(vec3(c.x, -c.y, sqrt(1. - r))); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v); gl_FragColor = vec4(env(refract(-v, n, .75)) * .9 + env(reflect(-v, n)) * fres(dot(n, v)) * 1.5, .75); }";var $i=.8,n1=xe(0,1,0),i1=new Ve,s1=(i,e)=>new vt().setFromRotationMatrix(i1.lookAt(i,e,n1)),r1=i=>i*i*i*(i*(i*6-15)+10),a1=i=>(i=Xe(i,0,1),1-Math.exp(-5.5*i)*Math.cos(i*6.2)*(1-i)),us={pc:[{c:[-.72,4.5],a:.16,d:37,y:9.5,l:8.3,o:[-.5,8.9,0],s:1,sx:.2,sy:-.02},{c:[-52,14],a:.3,d:39,y:21,l:6.2,o:[0,12.8,-2],s:1,sx:.24,sy:0,e:-.28},{c:[-8,70],a:-.42,d:48,y:21,l:9.6,o:[-1.2,17.6,1],s:.86,sx:.18,sy:0,e:-.16},{c:[62,30],a:.62,d:42,y:13,l:6.6,o:[1,13.2,-1],s:1,sx:.22,sy:0,e:-.1},{c:[58,-36],a:.1,d:40,y:15,l:6,o:[1.5,11.6,-3],s:1,sx:.2,sy:0,e:-.18},{c:[-1.2,4.5],a:-.26,d:44,y:12,l:10.6,o:[3.4,18.2,-1],s:1,sx:.2,sy:-.02,e:-.04},{c:[44,-42],a:.86,d:44,y:11.5,l:11.4,o:[4,15.2,-2],s:1,sx:.1,sy:-.06,e:0}],ph:[{c:[-.6,5],a:.16,d:42,y:12.8,l:10.7,o:[0,12.2,0],s:.92,sx:0,sy:.22},{c:[-52,14],a:.3,d:46,y:27,l:6,o:[0,15.4,-3],s:.96,sx:0,sy:.3,e:-.34},{c:[-8,70],a:-.42,d:50,y:23,l:11,o:[0,20.4,3],s:.98,sx:0,sy:.27,e:-.2},{c:[62,30],a:.62,d:48,y:19,l:7,o:[0,16.6,-1],s:.98,sx:0,sy:.28,e:-.16},{c:[58,-36],a:.1,d:46,y:21,l:6.4,o:[0,14,-3],s:.92,sx:0,sy:.28,e:-.25},{c:[-1.2,4.5],a:-.26,d:50,y:15,l:12,o:[0,20.4,0],s:.98,sx:0,sy:.24,e:-.06},{c:[44,-42],a:.86,d:48,y:13,l:13,o:[0,19,-2],s:.98,sx:0,sy:.06,e:0}]},Ah=[54,60,66,72,78,84],Eh=1.7,o1=i=>[[40,"pill"],[47.7,i?"tall":"home"],[54,"pill"],[55.7,"music"],[59.9,"pill"],[61.7,"timer"],[65.9,"pill"],[69.1,"msg"],[71.8,"pill"],[74.5,"file"],[77.9,"pill"],[79.5,"rain"],[83.4,"pill"]];function mm({U:i,L:e,mat:t,add:n,near:s,far:r,tale:a,cap:c,props:o,maps:l}){let{scene:u,casters:d,H:f}=s,{sCol:m,sNrm:x}=l,w=c.touch,v=Sn(21),g=c.F.S,b=(k,q,ae={},fe={SQ:1})=>{let ye=n(k,t(Ji,Sr,{uMat:{value:new ke(...q)}},{side:xt,...ae},fe),Ji,!0,u,d);return ye.visible=!1,ye},E=(k,q,ae,fe,ye={},he=()=>[v(),v(),v(),v()])=>{let Ie=new Float32Array(k*4);for(let Ue=0;Ue<k;Ue++)Ie.set(he(Ue),Ue*4);let pe=new bt;pe.setAttribute("position",new mt(new Float32Array(k*3),3)),pe.setAttribute("aS",new mt(Ie,4));let be=new Dn(pe,t(q,ae,fe,ye));return be.frustumCulled=!1,be.visible=!1,u.add(be),be};us.pc.forEach((k,q)=>{q&&q!==5&&s.spread(q,k.c[0],k.c[1],k.a)});let A=us.pc[1].c,P=b(o.slab,[.9,.3,.8,.25],{},{SQ:1,STONE:1});P.position.set(A[0],f(...A)-.75,A[1]),P.rotation.y=.35;let R={uAt:{value:new ke(A[0],P.position.y+2.6,A[1],.35)},uRad:{value:xe(8.9,1,7.3)},uFig:{value:new ke},uGo:{value:0}},p=E(w?9e3:2e4,nm,wh,R),_=[[1,3],[2,5],[1,4],[3,5],[2,3],[1,6],[3,4]],U=k=>{let q=k/3.4,ae=Math.floor(q),fe=_e(0,.42,q-ae),ye=_[ae%7],he=_[(ae+1)%7];R.uFig.value.set(...ye,...he),R.uGo.value=fe},I=new bt;{let k=[],q=[];for(let ae=0;ae<=27;ae++)for(let fe=0;fe<=64;fe++)if(k.push(Math.min(1,ae/26),fe/64*6.283185,ae>26?1:0),ae<27&&fe<64){let ye=ae*65+fe;q.push(ye,ye+1,ye+65,ye+1,ye+66,ye+65)}I.setAttribute("position",new gt(k,3)),I.setIndex(q)}let z=b(o.lower,[1.6,.22,.6,.3]),H=b(o.upper,[1.6,.22,.6,.3]),F=[0,1].map(k=>({uPile:{value:new ke},uCone:{value:new tt},uDeep:{value:k?.3:.6},uCol:{value:m},uNrm:{value:x}})),B=F.map(k=>{let q=new Ut(I,t(sm,rm,k,{side:xt}));return q.frustumCulled=!1,q.visible=!1,u.add(q),q}),Y={uTop:{value:new ke},uFall:{value:5},uOpen:{value:1}},Z=E(w?1600:3200,im,wh,Y),$=5.05,se=5.43,te=(k,q)=>{let ae=0,fe=$;for(let ye=0;ye<22;ye++){let he=(ae+fe)/2;k-q*he>-se*Math.sqrt(Math.max(0,1-(he/$)**2))?ae=he:fe=he}return ae},le=(k,q)=>{let ae=te(k,q),fe=0;for(let ye=0;ye<40;ye++){let he=(ye+.5)/40*ae,Ie=-se*Math.sqrt(1-(he/$)**2);fe+=Math.max(0,k-q*he-Ie)*he*ae/40}return fe},Se=-.75,re=$*Math.sqrt(1-(Se/se)**2),Ee=le(Se,0),oe=(k,q)=>{let ae=-se-1,fe=3;for(let ye=0;ye<20;ye++){let he=(ae+fe)/2;le(he,q)<k?ae=he:fe=he}return ae},ve=k=>{if(k<le(Se-.5*re,-.5))return[oe(k,-.5),.5];let q=0,ae=.5;for(let fe=0;fe<16;fe++){let ye=(q+ae)/2;le(Se-ye*re,-ye)>k?q=ye:ae=ye}return[Se-q*re,q]},we=0,De=(k,q,ae)=>{let fe=us.pc[2],ye=ae?0:9.6,he=fe.c[0]+Math.cos(fe.a)*ye,Ie=fe.c[1]-Math.sin(fe.a)*ye,pe=f(he,Ie)+4.5,be=pe+8.6,Ue=Math.sin(k*.9)*.012,ft=Math.sin(Ue)*20;(q<=0||we>k)&&(we=k),g.left=Xe(1500*(1-q*1.02)-Math.max(0,k-we),0,1500);let ct=g.left/1500;z.position.set(he,pe,Ie),z.scale.setScalar($i),z.rotation.set(.03,.4,-.05),H.position.set(he-ft,be,Ie),H.scale.setScalar($i),H.rotation.set(0,.9+Math.sin(k*.35)*.06,Ue);let[lt,Nt]=ve(Ee*ct),Yt=oe(Ee*(1-ct),.5);F[0].uPile.value.set(he-ft,be,Ie,te(lt,-Nt)*$i),F[0].uCone.value.set(lt*$i,-Nt),F[1].uPile.value.set(he,pe,Ie,te(Yt,.5)*$i),F[1].uCone.value.set(Yt*$i,.5),B[0].visible=ct>.004,B[1].visible=ct<.997,Y.uTop.value.set(he-ft,be-6.5*$i,Ie,0),Y.uFall.value=Math.max(1,be-6.5*$i-(pe+Yt*$i)),Y.uOpen.value=ct>.002?1:0},Me=us.pc[3],Fe=[.72,.694],$e=us.pc[6],We=[Math.sin(.98),Math.cos(.98)],ze=new bt;{let k=[],q=[],ae=[];for(let he=0;he<190;he++)for(let Ie=0;Ie<150;Ie++){let pe=(Ie/149-.5)*150,be=-105+140*(he/189),Ue=Me.c[1]+Fe[0]*pe+Fe[1]*be,ft=Me.c[0]-Fe[1]*pe+Fe[0]*be;if(k.push(pe,f(ft,Ue),be),q.push(f($e.c[0]-We[1]*pe+We[0]*be,$e.c[1]+We[0]*pe+We[1]*be)),Ie<149&&he<189){let ct=he*150+Ie;ae.push(ct,ct+1,ct+150,ct+1,ct+150+1,ct+150)}}ze.setAttribute("position",new gt(k,3)),ze.setAttribute("aG",new gt(q,1)),ze.setIndex(ae)}let Ke={uWave:{value:new ke(...Me.c,-60,1)},uDir:{value:xe(Fe[0],Fe[1],0)},uBig:{value:0}},Oe=new Ut(ze,t(am,om,Ke,{transparent:!0}));Oe.frustumCulled=!1,Oe.visible=!1,Oe.renderOrder=3,u.add(Oe);let pt=b(o.inside,[2.4,.15,.7,.2]),ht=[1,0].map(k=>{let q=new Ut(o.glass,t(cm,lm,{uBack:{value:k}},{transparent:!0,depthWrite:!1,side:k?pn:Kn}));return q.frustumCulled=!1,q.visible=!1,q.renderOrder=k?4:5,u.add(q),q}),st=(k,q)=>{let ae=q<.52?Re(-88,15,1-(1-q/.52)**2):Re(15,-96,((q-.52)/.48)**1.7),fe=q<.52?ae:15;Ke.uWave.value.z=ae,Ke.uWave.value.w=q<.52?1:.35,i.uWet.value.set(0,q>0?fe+2+Me.c[0]*Fe[0]+Me.c[1]*Fe[1]:-99,Fe[0],Fe[1]),Ke.uDir.value.set(...Fe,0),Ke.uBig.value=0,Oe.visible=q>0&&ae>-92;let ye=Math.min(ae-13,0),he=q>0?Math.max(ye,-90):-90,Ie=Me.c[0]+Fe[0]*he+.5,pe=Me.c[1]+Fe[1]*he+1,be=_e(-1,-14,he-0),Ue=he*.3-.9,ft=f(Ie,pe)+Re(2.3,3.6,be)+Math.sin(k*2.1)*.25*be,ct=new Ve().compose(xe(Ie,ft,pe),new vt().setFromEuler(new Vt(0,Me.a+.32+.25*Math.sin(he*.05),.07+.06*Math.sin(k*1.7)*be,"YXZ")).multiply(new vt().setFromAxisAngle(xe(1,0,0),Ue)),xe(.86,.86,.86)).multiply(new Ve().makeTranslation(-8,0,0));for(let lt of[pt,...ht])lt.matrixAutoUpdate=!1,lt.matrix.copy(ct),lt.matrixWorldNeedsUpdate=!0;g.type=_e(.34,.56,q)},Je=k=>{let q=_e(84.3,86.5,k);Ke.uDir.value.set(...We,1),Ke.uWave.value.set(...$e.c,Re(-70,60,q),1),Ke.uBig.value=27*_e(.12,.75,q),i.uWet.value.set(1,-99,0,1),Oe.visible=!0},Qe={uCrab:{value:new tt}},rt=new Pn;{let k=o.crabg;for(let q in k.attributes)rt.setAttribute(q,k.attributes[q]);rt.setIndex(k.index),rt.setAttribute("iA",new Ht(new Float32Array([0,0,0,1]),4)),rt.setAttribute("iB",new Ht(new Float32Array([0,0,1,0]),4)),rt.instanceCount=1}let dt=n(rt,t(wr,Kc,{...r.I,...Qe,uMat:{value:new ke(6,.5,.4,0)}},{side:xt},{CRAB:1}),wr,!0,u,d,{CRAB:1});dt.visible=!1;let it=document.createElement("canvas");it.width=384,it.height=500;{let k=it.getContext("2d");k.fillStyle="#fbfaf7",k.fillRect(0,0,384,500),k.fillStyle="#2f7ddb",k.beginPath(),k.roundRect(34,40,92,92,18),k.fill(),k.fillStyle="#fff",k.font="700 58px Golos, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText("W",80,88),k.fillStyle="#26221d",k.textAlign="left",k.font="600 40px Golos, sans-serif",k.fillText("\u043E\u0442\u0447\u0451\u0442.docx",34,180),k.fillStyle="#c9c4ba";for(let q=0;q<7;q++)k.fillRect(34,232+q*32,[310,286,316,240,300,312,150][q],10)}let At=new oi(it);At.colorSpace=on,At.anisotropy=8,At.generateMipmaps=!0,At.minFilter=nn;let J=n(o.sheet,t(Th,um,{uPic:{value:At}},{side:xt}),Th,!0,u,d);J.visible=!1;let Ae=us.pc[4],Te=k=>{let q=Re(-27,3.2,k),ae=5.5+2.6*Math.sin(q*.13+.6),fe=Math.cos(Ae.a),ye=Math.sin(Ae.a);return[Ae.c[0]-q*fe+ae*ye,Ae.c[1]+q*ye+ae*fe,q]},j=k=>Xe(k/.62,0,1),ee=-1,me=0,de=k=>{let q=j(k),ae=Math.round(q*160);if(ae===ee)return;let fe=ee<0||q<me,ye=fe?-1:me;ee=ae,me=q,a.stamp(Ae.c[0],Ae.c[1],he=>{for(let Ie=0;Ie<520;Ie++){let pe=Ie/520;if(pe>q)break;if(pe<ye-.21)continue;let[be,Ue]=Te(pe),[ft,ct]=Te(pe+.004),lt=Math.hypot(ft-be,ct-Ue),Nt=(ft-be)/lt,Yt=(ct-Ue)/lt;if(pe<q-.2&&pe>=ye-.2&&he(be,Ue,2.3,-.34*(.7+.6*It(Ie*.3,3)),1),Ie%7===0&&pe>ye)for(let zt of[-1,1])for(let Et=0;Et<3;Et++){let Wt=3.3+Et*.55,Dt=(Ie/7+Et)%2*.9;he(be+Yt*zt*Wt+Nt*(Dt+Et*.5),Ue-Nt*zt*Wt+Yt*(Dt+Et*.5),.6,-.62,0)}}},fe)},O=(k,q,ae,fe)=>{let ye=j(q),[he,Ie]=Te(ye),[pe,be]=Te(ye+.01),Ue=Math.atan2(pe-he,be-Ie),ft=ye>0&&ye<1?1:.1,ct=_e(.8,1,q),lt=he+ct*Math.sin(Ae.a+2.2)*16,Nt=Ie+ct*Math.cos(Ae.a+2.2)*-10;de(q);let Yt=rt.attributes;Yt.iA.setXYZW(0,lt,f(lt,Nt)+.1,Nt,.82),Yt.iB.setXYZW(0,Ue+1.35,0,1,0),Yt.iA.needsUpdate=Yt.iB.needsUpdate=!0,Qe.uCrab.value.set(ye*120+ct*60,Math.max(ft,ct>0&&ct<1?1:0));let[zt,Et]=Te(Math.max(0,ye-.235)),Wt=_e(.66,.8,q),Dt=f(zt,Et),wn=new vt().setFromEuler(new Vt(.06,Ae.a+.14+Math.sin(ye*40)*.05,0,"YXZ"));if(J.position.set(zt,Dt+.55,Et),J.quaternion.copy(wn),Wt>0){let en=xe(zt,Dt+6,Et),ci=xe(zt,Dt+.55,Et),Tn=Wt;J.position.set(0,0,0).addScaledVector(ci,(1-Tn)**2).addScaledVector(en,2*Tn*(1-Tn)).addScaledVector(xe(ae.x,ae.y-1.2,ae.z+.9),Tn*Tn),J.quaternion.slerp(wn.copy(fe).multiply(new vt().setFromAxisAngle(xe(1,0,0),Math.PI/2)),_e(0,.7,Tn))}J.scale.setScalar(Re(.98,.1,_e(.55,1,Wt))),J.visible=Wt<.995,g.file=_e(.76,.84,q)},T={uBox:{value:new ke},uAmt:{value:0}},h=new Pn;{let k=w?700:1800,q=new Float32Array(k*3);for(let ae=0;ae<q.length;ae++)q[ae]=v();h.setAttribute("position",new gt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),h.setIndex([0,1,2,1,3,2]),h.setAttribute("aR",new Ht(q,3)),h.instanceCount=k}let y=new Ut(h,t(hm,fm,T,{transparent:!0,depthWrite:!1,side:xt}));y.frustumCulled=!1,y.visible=!1,y.renderOrder=9,u.add(y);let S=E(w?1200:2600,dm,pm,T,{transparent:!0,depthWrite:!1},k=>[v(),v(),k/2600,v()]);S.renderOrder=8;let C=i.uSun.value.clone(),L=i.uSunC.value.clone(),G=xe(C.x,0,C.z).normalize().multiplyScalar(Math.cos(.2)).setY(Math.sin(.2)),N=[[],[P,p],[z,H,...B,Z],[pt,...ht,Oe],[dt,J],[y,S],[Oe]],V=()=>{N.flat().forEach(k=>{k.visible=!1}),i.uGrow.value=1,i.uSpot.value.set(0,0,1,1),i.uWet.value.set(0,-99,0,1),i.uPit.value=0,s.settle(0),ee>=0&&(ee=-1,a.unstamp()),i.uSun.value.copy(C),i.uSunC.value.copy(L),i.uAmb.value.setScalar(1),i.uMood.value.set(0,0,0,0),i.uFire.value.w=0},X=k=>{let q=_e(78.2,79.8,k)*(1-_e(82.6,83.8,k)),ae=_e(82.8,84.2,k);return i.uAmb.value.set(Re(1,.78,ae),Re(1,.78,ae),Re(1,.85,ae)).multiplyScalar(Re(1,.62,q)),i.uMood.value.z=q,i.uSunC.value.copy(L).multiply(xe(Re(1,.05,q)*Re(1,1.05,ae),Re(1,.06,q)*Re(1,.62,ae),Re(1,.07,q)*Re(1,.3,ae))),i.uMood.value.x=ae,i.uSun.value.copy(C).lerp(G,ae).normalize(),q},ie=(k,q)=>k[q],D=(k,q)=>{let ae=o1(q),fe=0;for(;fe<ae.length-1&&k>=ae[fe+1][0];)fe++;return[ae[Math.max(0,fe-1)][1],ae[fe][1],(k-ae[fe][0])/1.35]},K=(k,q,ae,fe,ye)=>{let he=ae<fe,Ie=he?us.ph:us.pc,pe=0;for(;pe<6&&k>=Ah[pe];)pe++;let be=pe?(k-Ah[pe-1])/Eh:1,Ue=pe?r1(Xe(be,0,1)):1,ft=ie(Ie,Math.max(0,pe-1)),ct=ie(Ie,pe),lt=Xe((k-(pe?Ah[pe-1]+Eh*.8:46))/(6-Eh*.8),0,1),Nt=(qe,nt=0)=>Re(ft[qe]??nt,ct[qe]??nt,Ue),Yt=(qe,nt)=>.1*(nt-.5)*(qe%2?1:-1),zt=Re(ft.a+(pe>1?Yt(pe-1,1):0),ct.a+(pe?Yt(pe,lt):0),Ue)+ye.x*.035,Et=xe(Re(ft.c[0],ct.c[0],Ue),0,Re(ft.c[1],ct.c[1],Ue)),Wt=Nt("d"),Dt=Nt("y")+3.5*Math.sin(Ue*Math.PI)-ye.y*1.1,wn=xe(Et.x+Math.sin(zt)*Wt,Dt,Et.z+Math.cos(zt)*Wt),en=xe(Et.x,Nt("l"),Et.z),ci=s1(wn,en),Tn={pos:wn,q:ci,fov:he?47*Xe(.46/(ae/fe),1,1.12):33*Xe(1.5/(ae/fe),1,1.2),sx:Nt("sx"),sy:Nt("sy"),near:4,far:600,focus:Math.hypot(Wt,Dt-Nt("l"))-1.5,lens:.85,near_:!0,isle:0,pano:1,shC:Et.clone().setY(4),shR:27,shD:60,exp:Re(1,he?1.32:1.22,_e(72.2,73.2,k)*(1-_e(78,78.8,k)))},li=ft.o,ui=ct.o,$n=[0,1,2].map(qe=>Re(li[qe],ui[qe],Ue)),Di=xe(Et.x+Math.cos(zt)*$n[0]+Math.sin(zt)*$n[2],$n[1]+.22*Math.sin(q*.9),Et.z-Math.sin(zt)*$n[0]+Math.cos(zt)*$n[2]),Fi=new vt().setFromEuler(new Vt(Nt("e")+.02*Math.sin(q*.7),zt*.55+.04*Math.sin(q*.5),.01*Math.sin(q*.6)-.1*Math.sin(Ue*Math.PI)*(pe%2?1:-1),"YXZ")),[ge,Ne,Ze]=D(k,he),Be=a1(Ze),M=Gn[ge],W=Gn[Ne],Q=Re(M[0],W[0],Be),ne=Math.max(2.6,Re(M[1],W[1],Be)),ce=qe=>Gn[qe][1]<4?Gn[qe][1]/2:1.75;c.show(!0),Tn.bare=pe>1&&pe<5||pe===1&&be>=1||pe===6&&be>=.5;let Pe=Ue<.5?Math.max(0,pe-1):pe,He=pe?1-_e(0,.3,be)*(1-_e(.62,1,be)):1;N.forEach((qe,nt)=>{let wt=nt===pe||nt===pe-1&&be<1;qe.forEach(Ye=>{Ye.visible=wt})}),i.uSpot.value.set(Et.x,Et.z,1,pe?0:1),i.uGrow.value=He,s.settle(Pe>0&&Pe!==5?Pe:0),i.uWet.value.set(0,-99,0,1),i.uPit.value=0,pe!==4&&!(pe===5&&be<1)&&ee>=0&&(ee=-1,a.unstamp());let Le=qe=>qe===pe?lt:1;pe===6&&Je(k),P.visible&&U(q),z.visible&&De(q,Le(2),he),pt.visible&&st(q,Le(3)),dt.visible&&O(q,Le(4),Di,Fi);let Ce=X(k);return pe===5&&(T.uBox.value.set(Et.x,f(Et.x,Et.z),Et.z,110),T.uAmt.value=Ce,i.uWet.value.x=_e(78.6,80.4,k),i.uPit.value=_e(78.8,81.5,k),y.visible=S.visible=Ce>.01),c.set({p:Di,quat:Fi,scale:Nt("s"),box:[Q,ne,Math.min(ne/2,Re(ce(ge),ce(Ne),Xe(Be,0,1))),1.05],a:ge,b:Ne,k:_e(0,.8,Ze),t:q,wet:pe===5?.62*_e(78.8,80.5,k)*(1-.5*_e(83,84.5,k)):pe===6?.3:0}),Tn.exp*=1+.55*Ce,Tn};return V(),{shot:K,hide:V,H:f,S:g,sun0:C,sc0:L}}var c1=()=>{let i=r=>r-Math.floor(r),e=(r,a)=>{let c=i(r*.1031),o=i(a*.1031),l=c,u=c*(o+33.33)+o*(l+33.33)+l*(c+33.33);return i((c+u+o+u)*(l+u))},t=r=>(r&255)-((r&255)>127?256:0),n=new Uint16Array(131072);for(let r=0;r<256;r++)for(let a=0;a<256;a++)n[(r*256+a)*2]=ji.toHalfFloat(e(t(a),t(r))),n[(r*256+a)*2+1]=ji.toHalfFloat(e(t(a+37),t(r+17)));let s=new zn(n,256,256,wi,Qt);return s.wrapS=s.wrapT=hn,s.minFilter=s.magFilter=Ct,s.needsUpdate=!0,s},Pr=[{n:8e3,sm:1536,taps:0,dpr:1,px:.6,tp:.5,ms:2,fly:1e4},{n:12e3,sm:2048,taps:0,dpr:1.25,px:.95,tp:.8,ms:2,fly:15e3},{n:22e3,sm:3072,taps:1,dpr:1.75,px:1.6,tp:1.25,ms:4,fly:25e3},{n:32e3,sm:3072,taps:2,dpr:2,px:2.4,ms:4,fly:5e4},{n:4e4,sm:4096,taps:2,dpr:2,px:4.2,ms:4,fly:8e4}],l1="assets"in window?window.assets:"";async function gm(i,e={}){let t=new Uc({canvas:i,antialias:!1,powerPreference:"high-performance",depth:!1});t.toneMapping=jn,t.outputColorSpace=dn,t.autoClear=!1,t.info.autoReset=!1;let n=matchMedia("(pointer: coarse)").matches,s=e.level??(n?2:4),r=Pr[s],a=n?{shn:6,r:"1.50",far:0,an:2,wave:256,lodA:1500,lodB:6500}:{shn:8,r:"1.70",far:1,an:4,wave:512,lodA:2200,lodB:9e3},c=[],o=!0;{let ge=0,Ne=Ze=>{ge&&c.push(Ze-ge),ge=Ze,o&&requestAnimationFrame(Ne)};requestAnimationFrame(Ne)}let l=()=>c.length<8?60:1e3/[...c].sort((ge,Ne)=>ge-Ne)[c.length>>2],u={"sky-soft.webp":91,"sky-sharp.webp":84,"sky-clear.webp":45,"leaf-shade.webp":33,"sand-col.webp":131,"sand-nrm.webp":202,"sand-lit.webp":233,"nut-col.webp":184,"nut-nrm.webp":293,"sand03-nrm.webp":71,"sand03-col.webp":96,"grains.glb":20,"nut.glb":68,"life.glb":290,"veg.glb":726,"nut-hair.bin":75},d=Object.values(u).reduce((ge,Ne)=>ge+Ne),f=0,m=()=>e.progress?.(Math.min(1,f/d)),x=async ge=>{let Ne=await fetch(l1+ge);if(!Ne.ok)throw Error(ge+" "+Ne.status);let Ze=Ne.body.getReader(),Be=[],M=0,W=0;for(;;){let{done:Q,value:ne}=await Ze.read();if(Q)break;Be.push(ne),M+=ne.length;let ce=Math.min(u[ge]||0,M/1024);f+=ce-W,W=ce,m()}return f+=(u[ge]||0)-W,m(),new Blob(Be)},w=async(ge,Ne={})=>{let Ze=await createImageBitmap(await x(ge),{imageOrientation:Ne.flip?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),Be=new Zt(Ze);return Be.colorSpace=on,Be.flipY=!1,Be.anisotropy=Ne.an?a.an:1,Ne.rep?Be.wrapS=Be.wrapT=hn:Ne.round&&(Be.wrapS=hn),Ne.flat&&(Be.generateMipmaps=!1,Be.minFilter=Ct),Be.needsUpdate=!0,Be},v=new zc().setMeshoptDecoder(Jd),g=async ge=>{let Ne=await v.parseAsync(await(await x(ge)).arrayBuffer(),""),Ze={};return Ne.scene.updateMatrixWorld(!0),Ne.scene.traverse(Be=>{if(Be.isMesh){let M=Be.geometry.clone();for(let W in M.attributes){let Q=M.attributes[W];if(W==="position"||W==="normal"){let ne=new Float32Array(Q.count*3),ce=xe();for(let Pe=0;Pe<Q.count;Pe++)ce.fromBufferAttribute(Q,Pe),W==="position"?ce.applyMatrix4(Be.matrixWorld):ce.transformDirection(Be.matrixWorld),ce.toArray(ne,Pe*3);M.setAttribute(W,new mt(ne,3))}}Ze[Be.name||Be.parent.name]=M}}),Ze},[b,E,A,P,R,p,_,U,I,z,H,F,B,Y,Z,$]=await Promise.all([w("sky-soft.webp",{flip:1,flat:1,round:1}),w("sky-sharp.webp",{flip:1,flat:1,round:1}),w("sky-clear.webp",{flip:1,round:1}),w("leaf-shade.webp",{flip:1,flat:1}),w("sand-col.webp",{flat:1,flip:1}),w("sand-nrm.webp",{flat:1,flip:1}),w("sand-lit.webp",{flat:1,flip:1}),w("nut-col.webp",{an:4,round:1}),w("nut-nrm.webp",{an:4,round:1}),w("sand03-nrm.webp",{rep:1,an:8,flip:1}),w("sand03-col.webp",{rep:1,an:8,flip:1}),g("grains.glb"),g("nut.glb"),g("life.glb"),g("veg.glb"),x("nut-hair.bin").then(ge=>ge.arrayBuffer())]),se=()=>Promise.all([g("props.glb"),g("reef.glb")]),te=n?null:se();te?.catch(()=>{});let le=xe(...Zi.sun).normalize(),Se=()=>new ke(0,-99,0,.1),re={uSun:{value:le},uSunC:{value:xe(...Zi.sunC)},uSH:{value:Zi.sh.map(ge=>xe(...ge))},uCam:{value:xe()},uTime:{value:0},uNz:{value:c1()},uGap:{value:3},uNut:{value:new ke(0,9,0,6.5)},uNutS:{value:new ke},uEnv:{value:b},uSharp:{value:E},uLeaf:{value:P},uCloud:{value:null},uLeafO:{value:new ke(0,0,1,0)},uShadow:{value:null},uShM:{value:new Ve},uShT:{value:new ke},uFar:{value:null},uFarM:{value:new Ve},uFarT:{value:new ke},uVP:{value:new Ve},uOcc:{value:[Se(),Se(),Se()]},uPush:{value:0},uGrow:{value:1},uAmb:{value:xe(1,1,1)},uMood:{value:new ke},uFire:{value:new ke},uDigO:{value:new tt},uWet:{value:new ke(0,-99,0,1)},uSpot:{value:new ke(0,0,1,1)},uPit:{value:0},uDig:{value:null},uBang:{value:0},uLeafK:{value:1},uPx:{value:.02},uLens:{value:new ke(38,900,.003,1)}},Ee=[],oe=Zd.replace("LOGMAX",Zi.log.toFixed(5)),ve=(ge,Ne,Ze={},Be={},M={})=>{let W=new Rn({uniforms:{...re,...Ze},vertexShader:oe+ge,fragmentShader:`#define FRAG
`+oe+Ne,defines:{SHN:a.shn,SHR:a.r,SHADOWS:1,...M},...Be});return Ee.push(W),W},we=(ge,Ne,Ze,Be,M,W,Q={})=>{let ne=new Ut(ge,Ne);return ne.frustumCulled=!1,M.add(ne),Be&&(ne.userData.d=new Rn({uniforms:Ne.uniforms,vertexShader:oe+Ze,fragmentShader:$d,defines:{DEPTH:1,...Q},side:xt}),W.push(ne)),ne},De=new bt().setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3)),Me=new ai,Fe=new Ut(De),$e=new Mi;Fe.frustumCulled=!1,Me.add(Fe);let We=new Map,ze=(ge,Ne,Ze,Be={})=>{let M=We.get(ge);M||We.set(ge,M=new Rn({vertexShader:oh,fragmentShader:ge,uniforms:Ne,defines:Be,depthTest:!1,depthWrite:!1})),M.uniforms=Ne,Fe.material=M,t.setRenderTarget(Ze),t.render(Me,$e)},Ke=(ge,Ne,Ze)=>{let Be=new Xt(1024,1024,{depthBuffer:!1,wrapS:hn,wrapT:hn,minFilter:nn,generateMipmaps:!0,anisotropy:a.an});return ze(ep,{uA:{value:ge},uB:{value:Ne},uK:{value:Ze}},Be),Be.texture},Oe=Ke(R,_,0),pt=Ke(p,_,1);[R,p,_].forEach(ge=>ge.dispose());{let ge=new Xt(1024,512,{type:Qt,depthBuffer:!1,wrapS:hn});ze(Qd,{},ge),re.uCloud.value=ge.texture}let ht=()=>r,st=await mp({U:re,LIGHT:Zi,LEVELS:Pr,L:ht,opt:e,maps:{sCol:Oe,sNrm:pt,nCol:U,nNrm:I,meso:e.meso===!1?null:[z,H]},models:{grains:F,nutG:B,life:Y},hairB:$,mat:ve,add:we}),Je=await Ap({gl:t,U:re,L:a,add:we,mat:ve,veg:Z,blitTo:ze,maps:{sky:A,sandN:z,sandC:H}}),Qe=Jp({U:re,L:ht,near:st,far:Je,mat:ve,add:we}),rt=$p({U:re,mat:ve,add:we,scene:st.scene,casters:st.casters,opt:e}),dt=em({gl:t,blitTo:ze}),it=new Mi(-1,1,1,-1,1,90),At=new Ve().makeTranslation(.5,.5,.5).multiply(new Ve().makeScale(.5,.5,.5)),J,Ae,Te=ge=>{let Ne=new Xn(ge,ge,Nn);return Ne.compareFunction=wa,Ne.minFilter=Ne.magFilter=Ct,new Xt(ge,ge,{depthTexture:Ne,minFilter:Ft,magFilter:Ft})},j=ge=>{ge?.depthTexture?.dispose(),ge?.dispose()},ee=(ge,Ne,Ze,Be,M,W)=>{it.left=it.bottom=-Be,it.right=it.top=Be,it.near=1,it.far=M*2,it.position.copy(Ze).addScaledVector(le,M),it.up.set(0,1,0),it.lookAt(Ze),it.updateMatrixWorld(),it.updateProjectionMatrix(),re.uVP.value.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),Ne.multiplyMatrices(At,re.uVP.value);let Q=re.uShadow.value,ne=re.uFar.value;re.uShadow.value=re.uFar.value=null,t.setRenderTarget(ge),t.clear();for(let{scene:ce,casters:Pe}of W){let He=Pe.map(Ce=>Ce.material),Le=ce.children.map(Ce=>Ce.visible);ce.children.forEach(Ce=>{Ce.visible=Ce.visible&&!!Ce.userData.d}),Pe.forEach(Ce=>{Ce.material=Ce.userData.d}),t.render(ce,it),Pe.forEach((Ce,qe)=>{Ce.material=He[qe]}),ce.children.forEach((Ce,qe)=>{Ce.visible=Le[qe]})}re.uShadow.value=Q,re.uFar.value=ne},me=()=>{J?.width!==r.sm&&(j(J),J=Te(r.sm),re.uShadow.value=J.depthTexture)},de=()=>{Ae=Te(a.far?4096:2048),Je.spread(null,!0),Je.birds.visible=!1,ee(Ae,re.uFarM.value,xe(-5e3,0,-6600),17500,3e4,[Je]),Je.birds.visible=!0,Je.reset(),re.uFar.value=Ae.depthTexture;let ge=35e3/Ae.width;re.uFarT.value.set(1/Ae.width,4e-4,ge*1.2,0)},O=new an(34,1,4,600),T=re.uLens.value,h={x:0,y:0,tx:0,ty:0},y=(ge,Ne,Ze)=>new Rn({vertexShader:oh,fragmentShader:ge,uniforms:Ne,defines:Ze||{},depthTest:!1,depthWrite:!1}),S={uC:{value:null},uD:{value:null},uB:{value:null},uG:{value:null},uPx:{value:new tt},uDof:{value:T},uZ:{value:new tt(4,600)},uHor:{value:.3},uInf:{value:0},uExp:{value:Zi.exp},uSeed:{value:0},uCut:{value:2.2},uBack:{value:new Ve},uKeep:{value:xe(0,0,0)},uSand:{value:null},uSCol:{value:Oe},uSNrm:{value:pt},uHeap:{value:null},uPill2:{value:new ke(0,0,1,1)},uGl:{value:xe(0,1,0)},uCss:{value:new tt},uTm:{value:0},uDive:{value:new ke},uTone:{value:xe()}};S.uHeap.value=dt.heapT;let C=y(up,S),L=[24,36,60].slice(0,n?2:3).map(ge=>y(hp,S,{TAPS:ge})),G=y(fp,S),N=y(dp,S),V=y(pp,S),X=y(Hc,S),ie=y(Hc.replace("//GLASS//",tm),S,{GLASS:1}),D=y(Hc.replace("//GLASS//",zp),S,{DIVE:1}),K=(ge,Ne,Ze,Be,M)=>{S.uC.value=Ne,S.uPx.value.set(Be,M),Fe.material=ge,t.setRenderTarget(Ze),t.render(Me,$e)},k=(ge,Ne,Ze)=>Math.min(devicePixelRatio,ge.dpr,Math.sqrt((n?ge.tp??ge.px:ge.px)*1e6/Ne/Ze)),q,ae,fe,ye,he,Ie=0,pe=0,be=(ge,Ne,Ze={})=>new Xt(ge,Ne,{type:Qt,depthBuffer:!1,...Ze}),Ue=(ge=i.clientWidth||innerWidth,Ne=i.clientHeight||innerHeight,Ze=k(r,ge,Ne))=>(t.setPixelRatio(Ze),t.setSize(ge,Ne,!1),Ie=Math.round(ge*Ze),pe=Math.round(Ne*Ze),[q,ae,fe,ye,he].forEach(j),q=be(Ie,pe,{samples:r.ms,depthBuffer:!0,depthTexture:new Xn(Ie,pe,Nn)}),ae=be(Ie,pe),fe=be(Ie>>1,pe>>1),ye=be(Ie>>1,pe>>1),he=be(Ie>>3,pe>>3),st.layout(ge<Ne?"ph":"pc"),rt.fit(pe,ge>=Ne),(S.uCss.value.x!==ge||S.uCss.value.y!==Ne)&&dt.size(ge,Ne),S.uCss.value.set(ge,Ne),[ge,Ne]),ft=[i.clientWidth||innerWidth,i.clientHeight||innerHeight],ct={},lt={},Nt=Yp({U:re,near:st,far:Je,tale:Qe,cap:rt,mouse:h,film:lt,opt:e});Object.assign(lt,{level:0,tris:0,gl:t,mouse:h,LIGHT:Zi,U:re,P:S,cam:O,near:st,far:Je,tale:Qe,cap:rt,pane:dt,shot:Nt,T:Rh});let Yt=new Ve,zt=new Ve,Et=(ge,Ne,Ze)=>(O.aspect=Ne/Ze,O.fov=ge.fov,O.near=ge.near,O.far=ge.far,O.position.copy(ge.pos),O.quaternion.copy(ge.q),O.updateMatrixWorld(),O.updateProjectionMatrix(),O.projectionMatrix.elements[8]=-ge.sx,O.projectionMatrix.elements[9]=-ge.sy,O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.matrixWorldInverse.copy(O.matrixWorld).invert(),O),Wt=(ge,Ne,Ze={})=>{ge=Xe(ge,0,Rh.END);let[Be,M]=ft;re.uTime.value=Ne;let W=Ze.dp??Rh.pace(ge)/60;W&&(Et(Nt(ge-W,Math.max(0,Ne-1/60),Be,M),Be,M),zt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse));let Q=Nt(ge,Ne,Be,M,!0);Et(Q,Be,M),re.uCam.value.copy(O.position),re.uLeafK.value=Q.pano,Je.I.uSink.value=Q.near_?.8:0,re.uPx.value=2*Math.tan(O.fov*Math.PI/360)/pe,T.set(Q.focus,Q.lens*pe*(Be<M?.85:1),Q.near<5&&Q.far<1e4?.0045:Q.soft??.0045,pe*(Q.blur??.03)),S.uZ.value.set(Q.near,Q.far),S.uInf.value=Q.isle>0?1:0,S.uSeed.value=Ne*60%97,S.uHor.value=.5-.5*O.projectionMatrix.elements[9],S.uExp.value=Zi.exp*(Q.exp??1),t.info.reset(),Q.isle&&Je.update(ge,Ne,O),st.scene.visible=Q.near_,st.frame(Q,O);let ne=lt.end?.set;if(ne){let Le=Q.deep?ne.scene:st.scene;rt.body.parent!==Le&&Le.add(rt.body,rt.dust),Q.deep&&lt.end.frame(O)}let ce=[!!Q.isle,Q.near_,Q.deep,r.sm].join();if(ce===ct.key&&Math.abs(ge-ct.p)<.02&&Math.abs(Ne-ct.t)<.05)ct.key="";else{Object.assign(ct,{key:ce,p:ge,t:Ne});let Le=[];Q.isle&&Le.push(Je),Q.near_&&Le.push(st),Q.deep&&Le.push({scene:ne.scene,casters:[...ne.casters,rt.body]}),ee(J,re.uShM.value,Q.shC,Q.shR,Q.shD,Le);let Ce=2*Q.shR/r.sm;re.uShT.value.set(1/r.sm,6e-4,Ce*3.2,0)}t.setRenderTarget(q),t.clear(),Q.isle&&t.render(Je.scene,O),Q.near_&&t.render(st.scene,O),Q.deep&&t.render(ne.scene,O),lt.tris=t.info.render.triangles,S.uD.value=q.depthTexture;let He=q.texture;W&&Q.shut&&(Yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse).invert(),S.uBack.value.multiplyMatrices(zt,Yt),S.uKeep.value.set(Q.keep?Q.keep[0]:-1,Q.keep?Q.keep[1]:-1,Q.shut),K(V,He,ae,1/Ie,1/pe),He=ae.texture),K(C,He,fe,1/Ie,1/pe),K(L[r.taps],fe.texture,ye,2/Ie,2/pe),K(G,ye.texture,fe,2/Ie,2/pe),K(N,He,he,.055*pe/Ie,.055),S.uB.value=fe.texture,S.uG.value=he.texture;{let Le=dt.run(ge,Q.pill,Ze.sim??2)||dt.heaps;S.uSand.value=dt.tex,S.uTm.value=dt.U.uGo.value.w*1.6,Q.pill&&S.uPill2.value.set(Q.pill[0],M-Q.pill[1],Q.pill[2],Q.pill[3]),S.uGl.value.set(ge<40?Math.max(0,ge-36.95):0,1,ge>38.6&&ge<48.5?_e(38.8,39.5,ge)*(1-_e(40.6,43.4,ge)):0);let Ce=lt.end?.dive(ge);Ce&&(S.uDive.value.set(Ce[0],Ce[1],0,Ne),ge<89?S.uTone.value.set(.105,.27,.235):S.uTone.value.set(...u1([.105,.27,.235],[.01,.04,.05],_e(90.4,91,ge)))),K(Ce?D:Le?ie:X,He,null,1/Ie,1/pe)}},Dt=t.getContext(),wn=n?null:Dt.getExtension("EXT_disjoint_timer_query_webgl2"),en=null,ci=0,Tn=(ge,Ne,Ze)=>{if(en&&Dt.getQueryParameter(en,Dt.QUERY_RESULT_AVAILABLE)){let M=Dt.getQueryParameter(en,Dt.QUERY_RESULT)/1e6;en.level===s&&!Dt.getParameter(wn.GPU_DISJOINT_EXT)&&(lt.gpu=lt.gpu?Re(lt.gpu,M,.2):M),Dt.deleteQuery(en),en=null}let Be=wn&&!en&&++ci%6===0;Be&&(en=Dt.createQuery(),en.level=s,Dt.beginQuery(wn.TIME_ELAPSED_EXT,en)),Wt(ge,Ne,Ze),Be&&Dt.endQuery(wn.TIME_ELAPSED_EXT),li.length&&ui()},li=[],ui=()=>{let[ge,Ne]=li.shift(),Ze=new Map([[ge,ge.visible]]);ge.children.forEach(Be=>{Ze.set(Be,Be.visible),Be.visible=!1}),Ne.traverse(Be=>{Be!==Ne&&Ze.set(Be,Be.visible),Be.visible=!0}),ge.visible=!0,t.setRenderTarget(q),t.render(ge,O),Ze.forEach((Be,M)=>{M.visible=Be})},$n=ge=>{s=ge,r=Pr[ge],lt.gpu=0,st.amount(),Qe.amount(),me(),lt.size(...ft)},Di=ge=>{let Ne=k(Pr[ge],...ft);return .3+.7*Ne*Ne/k(Pr.at(-1),...ft)**2},Fi=!1;return lt.tune=async()=>{let ge=new Uint8Array(4),Ne=performance.now(),Ze=async Be=>{let M=performance.now();Wt(Be,1),Dt.readPixels(0,0,1,1,Dt.RGBA,Dt.UNSIGNED_BYTE,ge);let W=performance.now()-M;return await new Promise(Q=>setTimeout(Q)),W};for(let Be of[24,38,47,20.5,31,4,12,34,42]){if(await Ze(Be)>500&&await Ze(Be)>500){Fi=!0;break}if(performance.now()-Ne>4e3)break}if(Fi&&e.level===void 0)$n(0);else if(e.level===void 0){let Be=0;for(let Q of[5,24,42]){let ne=1e9,ce=performance.now();for(let Pe=0;Pe<8&&performance.now()-ce<150;Pe++)ne=Math.min(ne,await Ze(Q));Be=Math.max(Be,ne)}let M=s,W=1e3/Math.min(120,lt.hz);for(;M>3&&Be*Di(M)>W*.72;)M--;for(;M&&Be*Di(M)>12;)M--;M!==s&&$n(M)}dt.wipe()},Object.defineProperty(lt,"level",{get:()=>s}),Object.defineProperty(lt,"hz",{get:l}),lt.cost=Di,lt.levels=Pr.length,Object.assign(lt,{frame:Tn,size:(ge,Ne,Ze)=>{ft=Ue(ge,Ne,Ze)},setLevel:$n}),st.amount(),Qe.amount(),me(),de(),ft=Ue(),lt.warm=(ge,Ne=[])=>{let Ze=[];for(let[Be,M]of ge){t.setRenderTarget(q),Ze.push(t.compileAsync(Be,O));let W=M.map(Q=>Q.material);M.forEach(Q=>{Q.material=Q.userData.d}),t.setRenderTarget(J),Ze.push(t.compileAsync(Be,it)),M.forEach((Q,ne)=>{Q.material=W[ne]})}for(let[Be,M]of Ne)Fe.material=Be,t.setRenderTarget(M),Ze.push(t.compileAsync(Me,$e));return t.setRenderTarget(null),Promise.all(Ze)},await lt.warm([[Je.scene,Je.casters],[st.scene,st.casters]],[[C,q],...L.map(ge=>[ge,q]),[G,q],[N,q],[V,q],[X,null],[ie,null]]),o=!1,n||await lt.tune(),lt.later=async()=>{let[ge,Ne]=await(te||se()),Ze=new Set([...st.scene.children,...Je.scene.children]);lt.end=jp({U:re,L:ht,mat:ve,add:we,far:Je,cap:rt,reef:Ne,camp:ge.camp,opt:e}),lt.acts=mm({U:re,L:ht,mat:ve,add:we,near:st,far:Je,tale:Qe,cap:rt,props:{...ge,crabg:Z.crabg},maps:{sCol:Oe,sNrm:pt}});let Be=lt.end.set;if(await lt.warm([[st.scene,st.casters],[Je.scene,Je.casters],[Be.scene,[...Be.casters]]],[[D,null]]),!n&&!Fi)for(let M of[st.scene,Je.scene,Be.scene])li.push(...M.children.filter(W=>!Ze.has(W)).map(W=>[M,W]))},lt.flush=async()=>{for(;li.length;){for(let ge=0;ge<8&&li.length;ge++)ui();await new Promise(ge=>setTimeout(ge))}},lt}var u1=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),Rh={FROM:22,TO:30,END:100,pace:i=>i<8?1.45:i<16?.8:i<22?5.4:i<30?0:i<33?1.8:i<37?1.6:0};var Pi=[[10,.55],[16,.55],[22,.75],[30,.7],[33,.5],[37,.45],[40,.9],[46,1.7],[54,1.15],[60,1.15],[66,1.15],[72,1.15],[78,1.2],[84,1.8],[91,2.2],[100,0]],Ch=Pi.reduce((i,e)=>i+e[1],0)+1,Na=24,vm=i=>{for(let e=0;e<Pi.length-1;e++){if(i<=Pi[e][1])return Re(Pi[e][0],Pi[e+1][0],i/Pi[e][1]);i-=Pi[e][1]}return 100},Ph=i=>{let e=0;for(let t=0;t<Pi.length-1;t++){let[n,s]=Pi[t],r=Pi[t+1][0];if(i<=r)return e+s*Xe((i-n)/(r-n),0,1);e+=s}return e},Ih=[10,24,43.5,50.4,57.8,63.6,70,76,81.5,88.5,94,100],xm=i=>i<8?1.45:i<12?2.6:i<16?1.7:i<22?5.4:0,h1=i=>i<16?9:i<22?6:i<30?14:i<33?2:i<37?3.4:i<40?3:i<46?4.6:i<54?6:9,bm=(i,e,t)=>{let n=e-i;if(Math.abs(n)<1e-4)return e;let s=Math.max(1,Math.abs(n)/14),r=h1(n<0?i-.001:i)*(i>29.9&&i<33?1:s);return i+Xe(n*(1-Math.exp(-t*5)),-r*t,r*t)};function ym(i){let e=i.heapC,t=i.heapX,n=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),s=new Map,r=[],a=!1,c=0,o=!1,l=0,u=!1,d=g=>{let b=g.getBoundingClientRect(),E=Math.ceil(b.width),A=new Int16Array(Math.max(0,E)).fill(-1);if(!E)return null;let P=getComputedStyle(g);if(g.matches(".btn, .chip")){let z=Math.min(b.height/2,parseFloat(P.borderRadius)||0);for(let H=0;H<E;H++){let F=Math.max(0,z-Math.min(H,E-H));A[H]=b.top+z-Math.sqrt(Math.max(0,z*z-F*F)),F>z*.55&&(A[H]=-1)}return{x:Math.round(b.left),out:A,max:7}}n.canvas.width=E,n.canvas.height=Math.ceil(b.height)+8,n.font=`${P.fontWeight} ${P.fontSize} ${P.fontFamily}`,n.letterSpacing=P.letterSpacing;let R=n.measureText("\u041D"),p=document.createRange(),_=document.createTreeWalker(g,4);for(let z;z=_.nextNode();)for(let H of z.data.matchAll(/\S+/g)){p.setStart(z,H.index),p.setEnd(z,H.index+H[0].length);let F=p.getBoundingClientRect();n.fillText(H[0],F.left-b.left,F.top-b.top+(F.height-R.fontBoundingBoxAscent-R.fontBoundingBoxDescent)/2+R.fontBoundingBoxAscent)}let U=n.getImageData(0,0,E,n.canvas.height).data,I=n.canvas.height;for(let z=0;z<E;z++)for(let H=0;H<I;H++)if(U[(H*E+z)*4+3]>120){A[z]=b.top+H;break}return{x:Math.round(b.left),out:A,max:Xe(parseFloat(P.fontSize)*.15,5,13)}},f=g=>{let b=d(g);if(!b)return null;let{out:E,max:A}=b,P=E.length,R=new Float32Array(P),p=b.x*.37+(E[P>>1]||0),_=0,U=new Float32Array(P);for(let I=0;I<P;I++)_=E[I]>0&&(I===0||Math.abs(E[I]-E[I-1])<2)?_+1:0,U[I]=_;_=0;for(let I=P-1;I>=0;I--)_=E[I]>0&&(I===P-1||Math.abs(E[I]-E[I+1])<2)?_+1:0,U[I]=Math.min(U[I],_);for(let I=0;I<P;I++)R[I]=Math.min(U[I]*.62,A*Xe((It((I+p)*.031,p)-.3)*1.7,0,1)*(.72+.5*It((I+p)*.23,3))+(U[I]>3?.8:0));return{...b,h:R,k:0,to:1}};return{set:g=>{for(let b of s.keys())g.includes(b)||(s.delete(b),a=!0);for(let b of g)if(!s.has(b)){let E=f(b);E&&s.set(b,E),a=!0}},tick:(g,b)=>{c=b,l+=g,(a||r.length)&&(u=!0);for(let E of s.values())b>0&&E.to&&(E.to=Math.max(0,1-b)),Math.abs(E.to-E.k)>.004?(E.k+=(E.to-E.k)*(1-Math.exp(-g*(E.to?5:9))),u=!0):E.k=E.to;if(i.heaps=[...s.values()].some(E=>E.k>.01)||r.length>0,!u){l=0;return}if(!i.heaps&&!o){a=u=!1;return}if(!(l<.028&&!a)){g=Math.min(l,.06),l=0,u=!1,t.clearRect(0,0,innerWidth,innerHeight*1.2),t.fillStyle="#fff";for(let E of s.values())if(E.k>.01){t.beginPath();for(let A=0;A<E.h.length;A++){let P=E.h[A]*E.k;P>.4&&t.rect(E.x+A,E.out[A]-P,1.4,P+2.5)}t.fill()}for(let E=r.length-1;E>=0;E--){let A=r[E];if(A.vy+=1500*g,A.vx*=.985,A.x+=A.vx*g,A.y+=A.vy*g,A.y>innerHeight*1.2){r.splice(E,1);continue}t.fillRect(A.x-A.r,A.y-A.r,A.r*2,A.r*2.4)}i.heapT.needsUpdate=!0,a=!1,o=i.heaps}},drop:g=>{let b=s.get(g);if(!(!b||!b.to)){b.to=0;for(let E=0;E<b.h.length;E+=1)b.h[E]>1.2&&Math.random()<.5&&r.push({x:b.x+E,y:b.out[E]-Math.random()*b.h[E],vx:(Math.random()-.5)*46,vy:-Math.random()*40,r:.9+Math.random()*1.5})}},clear:()=>{s.clear(),r.length=0,a=!0},all:s}}function _m(){let i,e,t={},n=!1,s=0,r=(m,x)=>{let w=i.createBuffer(1,m*i.sampleRate,i.sampleRate),v=w.getChannelData(0),g=0;for(let b=0;b<v.length;b++){let E=Math.random()*2-1;g=x?g*.985+E*.12:E,v[b]=g}return w},a=(m,x,w,v=.7)=>{let g=i.createBufferSource(),b=i.createBiquadFilter(),E=i.createGain();return g.buffer=m,g.loop=!0,g.start(0,Math.random()*2),b.type=x,b.frequency.value=w,b.Q.value=v,E.gain.value=0,g.connect(b).connect(E).connect(e),{f:b,g:E.gain}},c=()=>{i=new AudioContext;let m=i.createBiquadFilter();e=i.createGain(),e.gain.value=0,m.type="lowpass",m.frequency.value=18e3,e.connect(m).connect(i.destination),t.lp=m.frequency;let x=t.white=r(4),w=t.brown=r(5,1);t.surf=a(w,"lowpass",620),t.foam=a(x,"bandpass",2600,.5),t.leaf=a(x,"highpass",5200),t.sand=a(x,"bandpass",6400,.9),t.rain=a(x,"bandpass",3800,.35),t.deep=a(w,"lowpass",180)},o=(m,x,w,v="bandpass",g=0)=>{let b=i.createBufferSource(),E=i.createBiquadFilter(),A=i.createGain(),P=i.currentTime+g;b.buffer=t.white,E.type=v,E.frequency.value=m,E.Q.value=1.2,A.gain.setValueAtTime(w,P),A.gain.exponentialRampToValueAtTime(5e-4,P+x),b.connect(E).connect(A).connect(e),b.start(P,Math.random()*3,x+.05)},l=()=>{let m=i.createOscillator(),x=i.createGain(),w=i.currentTime;m.frequency.setValueAtTime(92,w),m.frequency.exponentialRampToValueAtTime(34,w+.22),x.gain.setValueAtTime(.9,w),x.gain.exponentialRampToValueAtTime(.001,w+.42),m.connect(x).connect(e),m.start(w),m.stop(w+.45),o(900,.35,.5,"lowpass"),o(4200,.9,.16,"bandpass",.05)};return{toggle:()=>(i||c(),n=!n,i.resume(),e.gain.setTargetAtTime(n?.55:0,i.currentTime,.15),n),tick:(m,x,w)=>{let v=m<s,g=s;if(s=m,!n)return;let b=i.currentTime,E=(_,U)=>_.setTargetAtTime(U,b,.12),A=m<8?.8-m*.05:m<30?.28:m<84?.22:m<91?.1:.5,P=.55+.45*Math.sin(x*.62),R=_e(84.6,85.6,m)*(1-_e(90.6,91.4,m)),p=m>22.2&&m<30?.35:1;if(E(t.surf.g,A*(.5+.5*P)),E(t.foam.g,A*.1*P*P),E(t.leaf.g,(m>5&&m<22?.05+.07*Math.max(0,Math.sin(x*.9)):m<84?.012:.004)*p),E(t.sand.g,Xe(w,0,1)*.16),E(t.rain.g,_e(78.6,79.6,m)*(1-_e(82.8,84,m))*.3),E(t.deep.g,R*.9),E(t.lp,R>.3?520:m>22.2&&m<30?2600:18e3),!v){for(let _=12.5;_<16;_+=.32)g<_&&m>=_&&o(1500+Math.random()*2600,.05,.35);g<30.12&&m>=30.12&&m<33&&l(),m>79&&m<83.5&&Math.random()<.25&&o(900+Math.random()*1600,.04,.05),m>91&&Math.random()<.05&&o(1800+Math.random()*2500,.03,.1)}},rest:m=>{i&&n&&e.gain.setTargetAtTime(m?0:.55,i.currentTime,.4)},get on(){return n}}}function Mm(i){let s=Math.min(3,devicePixelRatio||1),r=i.getContext("2d"),a=Sn(5),c=[],o=[];i.width=300*s,i.height=144*s;let l=66,u=(v,g)=>{let b=Math.max(0,Math.abs(v-150)-150+37);return Math.hypot(b,g-37)<32};for(let v=0;v<9e3;v++){let g=a()*300,b=a()*74;u(g,b)&&c.push([g,b+l,.9+a()*1.3,["#e9cfa2","#d8b684","#f6ead2","#b98d5c","#6d5138","#f0ddb9"][a()*6|0],74-b+9*Math.abs(g/300-.5)*2+5*(It(g*.05,3)-.5)])}c.sort((v,g)=>v[4]-g[4]);let d=0,f=0,m=!0,x=performance.now(),w=v=>{if(!m)return;requestAnimationFrame(w);let g=Math.min(.05,(v-x)/1e3);x=v,f+=(d-f)*(1-Math.exp(-g*10)),r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,300,144);let b=Math.round(c.length*f);for(let A=0;A<b;A++){let P=c[A];r.fillStyle=P[3],r.fillRect(P[0]-P[2]/2,P[1]-P[2]/2,P[2],P[2])}if(f<.985)for(let A=0;A<5;A++)o.push([300/2+(a()-.5)*7,-4,.9+a()*1.1,90+a()*60,(a()-.5)*14]);let E=l+74-5-64*f;for(let A=o.length-1;A>=0;A--){let P=o[A];if(P[3]+=620*g,P[1]+=P[3]*g,P[0]+=P[4]*g,P[1]>E){o.splice(A,1);continue}r.fillStyle=A%5?"#d8b684":"#8a6a49",r.fillRect(P[0],P[1],P[2],P[2]*1.7)}r.strokeStyle="#1d140b",r.lineWidth=2.5,r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.save(),r.beginPath(),r.rect(0,0,300,144),r.rect(300/2-13,l-3,26,8),r.clip("evenodd"),r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.stroke(),r.restore()};return requestAnimationFrame(w),{set:v=>{d=v},get full(){return f>.97},stop:()=>{m=!1}}}var Vn=document.documentElement,In=i=>document.querySelector(i),Oa=i=>[...document.querySelectorAll(i)],Sm=()=>location.hash.match(/^#t-([\d.]+)/),Is=(i,e)=>{try{return e===void 0?sessionStorage.getItem(i):(sessionStorage.setItem(i,e),e)}catch{return null}},Tm=Is("atoll-live"),f1=!Tm&&matchMedia("(prefers-reduced-motion: reduce)").matches,Ir=In("#film"),Li=In("#hero"),Ua=matchMedia("(pointer: coarse)").matches;history.scrollRestoration="manual";var Ii=Vn.classList.contains("inner")?document.body:document.scrollingElement,Ba=Oa("[data-p]").map(i=>{let[e,t]=i.dataset.p.split(",").map(Number);return{el:i,a:e,b:t,on:null,heap:Oa("[data-heap]").filter(n=>i.contains(n))}}),za=(i,e=0)=>{if(Vn.dataset.why)return;Vn.dataset.why=i,Vn.classList.add("still"),location.hash.includes("fps")&&(In("#fps").hidden=!1,In("#fps").textContent="\u0431\u0435\u0437 3D: "+i),Vn.classList.remove("wet","dark","grab","held"),Li.style.height="";let t=Ba.map(({el:s},r)=>{let a=r?document.createElement("div"):In(".shot"),c=r?"s"+r:"still";return s.inert=!1,r&&(a.className="shot",a.append(s),Li.append(a)),a.insertAdjacentHTML("afterbegin",`<picture aria-hidden="true"><source media="(max-aspect-ratio: 1/1)" srcset="${c}-ph.webp"><img ${r?'loading="lazy"':""} decoding="async" src="${c}-pc.webp" alt=""></picture>`),a}),n=()=>Vn.classList.toggle("dark",t.some((s,r)=>{let a=s.getBoundingClientRect();return r>6&&a.top<36&&a.bottom>36}));if(addEventListener("scroll",n,{passive:!0,capture:!0}),n(),i!=="webgl2"&&Is("atoll-live","1")){let s=document.createElement("button");s.type="button",s.className="alive",s.textContent="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0435\u0439",s.onclick=()=>{Is("atoll-live","1"),location.reload()},In(".say").append(s),Is("atoll-live","")}e>47&&t[Ba.findLastIndex(s=>s.a<=e)].scrollIntoView()},Lh=_m(),wm=In("#snd");wm.onclick=()=>{let i=Lh.toggle();wm.setAttribute("aria-pressed",i)};if(f1)za("calm");else if(!document.createElement("canvas").getContext("webgl2"))za("webgl2");else{let i=location.hash.match(/&q([1-5])/)||void 0;Li.style.height=Ch*100+"vh";let e=Mm(In("#load canvas"));gm(Ir,{progress:e.set,level:i&&i[1]-1}).then(t=>d1(t,e)).catch(t=>{console.error(t),za("error")})}async function d1(i,e){let t=0,n=0,s=0,r=!0,a=0,c=0,o=0,l=i.levels-1,u=-1,d=0,f=0,m=!1,x=!1,w=0,v=!1,g=In("#fps"),b={gap:[],s:0,code:0},E=ym(i.pane),A=In("header .btn"),P=In("#labels"),R=In(".shot"),p=()=>(Li.offsetHeight-R.offsetHeight)/(Ch-1),_=()=>{let O=Sm();return O?Xe(+O[1],0,100):vm(Math.max(0,Ii.scrollTop-Li.offsetTop)/p())},U=O=>Ii.scrollTo({top:Li.offsetTop+Ph(O)*p(),behavior:"instant"}),I=Sm(),[z=0,H=0]=(Is("atoll-back")||"").split(" ").map(Number);I?s=+I[1]:H>Na?(U(H),s=H,Is("atoll-back",`${z} 0`)):Ii.scrollTop<innerHeight*.5?(U(Na),x=!0):s=_();let F=()=>{x&&s<19.4&&(s=19.4)};addEventListener("wheel",F,{passive:!0}),addEventListener("touchmove",F,{passive:!0}),addEventListener("keydown",O=>{["Escape"," ","ArrowDown","PageDown","End","Enter"].includes(O.key)&&F()}),addEventListener("click",O=>{O.target.closest("a, button")||F()});let B=null,Y=!1,Z=0,$=0,se=0,te=O=>Li.offsetTop+Ph(O)*p(),le=O=>{if(se=0,I||!r)return;let T=te(100),h=Ih.findLast(S=>S<s-.6)??10,y=Ih.find(S=>S>s+.6);B=Ii.scrollTop>T+40?{src:O,a:100}:x?{src:O,a:10,b:Na}:{src:O,a:h,b:y},B.lo=te(B.a),B.hi=B.b?te(B.b):1e9},Se=()=>{if(!B||!r)return;let O=Xe(Ii.scrollTop,B.lo,B.hi);Math.abs(O-Ii.scrollTop)<1.5||(Ii.scrollTo({top:O,behavior:"instant"}),B.src==="touch"&&!Y&&!Ii.style.overflowY&&(Ii.style.overflowY="hidden",setTimeout(()=>{Ii.style.overflowY=""},90)))},re=O=>{if(B){if(Se(),!Y&&O-Z>450){B=null;return}B.src==="wheel"&&(Math.abs(s-B.a)<.2||Math.abs(s-B.b)<.2)&&(se||=O,O-se>350&&le("wheel"))}};addEventListener("touchstart",()=>{Y=!0,Z=performance.now(),le("touch")},{passive:!0});for(let O of["touchend","touchcancel"])addEventListener(O,T=>{Y=T.touches.length>0,Z=performance.now()},{passive:!0});addEventListener("wheel",O=>{if(O.ctrlKey)return;let T=performance.now();(!B||T-$>250)&&le("wheel"),$=Z=T},{passive:!0}),addEventListener("keydown",()=>{B=null}),addEventListener("scroll",()=>{Z=performance.now(),Se()},{passive:!0,capture:!0});let Ee={pc:[["pet",-6.2,4.3,-7.4,5.9,-1],["clock",-.2,4.3,.5,5.9,1],["weather",6.2,4.3,7,5.9,1],["music",.8,-4.3,1.8,-5.9,1]],ph:[["pet",-4.4,7.4,-3.9,8.7,1],["clock",2,7.4,2.6,8.7,1],["weather",6.3,2,7,-8.8,-1],["music",-4.2,-7.4,-3.6,-8.8,1]]},oe=new ue,ve=In("#labels svg"),we=Object.fromEntries(Oa("#labels span").map(O=>[O.dataset.k,O])),De=Object.fromEntries(Oa("#labels path").map(O=>[O.dataset.k,O])),Me=O=>{let T=O>49.1&&O<53.8;if(P.classList.toggle("on",T),!T)return;let h=innerWidth,y=R.clientHeight,S=(C,L)=>(oe.set(C,L,0).applyMatrix4(i.cap.C.uCap.value).project(i.cam),[(oe.x+1)/2*h,(1-oe.y)/2*y]);ve.setAttribute("viewBox",`0 0 ${h} ${y}`);for(let[C,L,G,N,V,X]of Ee[h<y?"ph":"pc"]){let[ie,D]=S(L,G),[K,k]=S(N,V),q=we[C].offsetWidth,ae=X<0?K-q-20:K+20;De[C].setAttribute("d",`M${ie} ${D}L${K} ${k}h${X*14}`),we[C].style.transform=`translate(${ae}px,${k}px) translateY(-50%)`}},Fe=new ha,$e=O=>{let T=Ir.getBoundingClientRect();oe.set((O.clientX-T.left)/T.width*2-1,1-(O.clientY-T.top)/T.height*2,.5);let h=i.cam.position.clone();return oe.unproject(i.cam),Fe.ray.origin.copy(h),Fe.ray.direction.copy(oe.sub(h).normalize()),Fe.ray},We=()=>i.cap.body.visible&&s>46.2,ze=null,Ke=null,Oe=(O,T)=>{Ke&&s>38.4&&s<46.7&&i.pane.on&&(i.pane.brush.push([Ke[0],Ke[1],O,T,Ua?30:34]),i.pane.brush.length>40&&i.pane.brush.shift(),w=1),Ke=[O,T]};R.addEventListener("pointerdown",O=>{if(O.target.closest("a, button"))return;if(Ke=[O.clientX,O.clientY],i.end?.tap($e(O),s)){navigator.vibrate?.(12);return}if(!We())return;let T=i.cap.hit($e(O));T&&(i.cap.grab(T),ze=O.pointerId,Vn.classList.add("held"),O.pointerType==="mouse"&&O.preventDefault())}),addEventListener("pointermove",O=>{let T=O.pointerType==="mouse";if(T&&(i.mouse.tx=O.clientX/innerWidth*2-1,i.mouse.ty=O.clientY/innerHeight*2-1),ze===O.pointerId){let h=i.cap.hit($e(O),!0);h&&i.cap.move(h)}else T&&(Oe(O.clientX,O.clientY),We()?Vn.classList.toggle("grab",!!i.cap.hit($e(O))):Vn.classList.remove("grab"))},{passive:!0});for(let O of["pointerup","pointercancel"])addEventListener(O,T=>{ze===T.pointerId&&(ze=null,i.cap.drop(t),Vn.classList.remove("held"))});R.addEventListener("touchmove",O=>{if(ze!==null)O.preventDefault();else{let T=O.touches[0];Oe(T.clientX,T.clientY)}},{passive:!1}),addEventListener("touchend",()=>{Ke=null},{passive:!0}),addEventListener("deviceorientation",O=>{O.gamma!=null&&Ua&&(i.mouse.tx=Xe(O.gamma/28,-1,1),i.mouse.ty=Xe((O.beta-45)/40,-1,1),i.tilt=i.mouse.tx)},{passive:!0});for(let O of Ba)for(let T of O.heap)for(let h of["pointerenter","pointerdown","focus"])T.addEventListener(h,()=>E.drop(T));A.addEventListener("pointerenter",()=>E.drop(A));let pt=In("#mark"),[ht,st]=pt.children,Je=O=>{let T=O>98&&i.end;if(pt.classList.toggle("on",!!T),!T)return;let h=innerWidth,y=R.clientHeight,S=i.end.ring(O,h,y),C=_e(98.6,99.7,O),L=S.w*Re(1,.8,C),G=Re(S.h,L*67/155,C),N=L*14/155,V=(X,ie)=>{for(let D in ie)X.setAttribute(D,ie[D])};pt.setAttribute("viewBox",`0 0 ${h} ${y}`),V(ht,{x:S.x-L/2+N/2,y:S.y-G/2+N/2,width:L-N,height:G-N,rx:(G-N)/2,"stroke-width":N*Re(.45,1,C),fill:`rgba(6,17,28,${_e(99.2,99.7,O)})`}),V(st,{cx:Re(S.fx,S.x-L*27/155,C),cy:S.y,r:L*14/155*Re(.25,1,C)}),pt.style.opacity=_e(98.1,99,O),Ir.style.opacity=1-.72*_e(98.7,99.8,O)},Qe=O=>{let T=[];for(let h of Ba){let y=O>=h.a&&O<h.b;y!==h.on&&(h.on=y,h.el.classList.toggle("on",y),h.el.inert=!y),y&&O>45&&O<84&&T.push(...h.heap)}O>43&&O<84&&T.push(A),E.set(T),Me(O),Vn.classList.toggle("dark",O>85.9),Vn.classList.toggle("wet",O>79&&O<84),Je(O)},rt={hit:!1},dt=(O,T)=>{E.tick(O,_e(79,81.5,s)),i.cap.step(O),i.end?.tick(O),i.frame(s,t,T===void 0?{}:{dp:T}),Qe(s);let h=s>39&&s<46.7&&i.pane.on?.5:0;w+=(Math.max(h,s>37&&s<38.6?1:0)-w)*Math.min(1,O*4),Lh.tick(s,t,w);let y=s>30.12&&s<33;y&&!rt.hit&&T>0&&navigator.vibrate?.(28),rt.hit=y},it=1e3/120,At=O=>{if(!r||(requestAnimationFrame(At),O<d-1.5))return;d=Math.max(d+it,O-it);let T=(O-n)/1e3,h=Math.min(.1,T);if(n=O,document.hidden)return;re(O);let y=Li.getBoundingClientRect().bottom<0;if(y!==v&&(v=y,Lh.rest(y)),y){x=!1,s=_();return}t+=h;let S=s,C=performance.now();u>=0&&(i.setLevel(u),u=-1),x?(s+=xm(s)*h,s>=22&&(x=!1,s=22)):s=bm(s,_(),h);let L=i.mouse;L.x+=(L.tx-L.x)*(1-Math.exp(-h*3)),L.y+=(L.ty-L.y)*(1-Math.exp(-h*3)),dt(h,s-S),b.gap.push(T),b.s+=T,b.code+=performance.now()-C,b.s>.8&&J()},J=()=>{let O=b.gap.sort((G,N)=>G-N),T=O.length,h=1/O[T>>1],y=i.gpu||0,S=i.level,C=Math.min(120,i.hz);if(location.hash.includes("fps")&&(g.hidden=!1,g.textContent=`${(T/b.s).toFixed(0)} \u043A/\u0441, \u0445\u0443\u0434\u0448\u0438\u0439 \u043A\u0430\u0434\u0440 ${(O[T-1]*1e3).toFixed(0)} \u043C\u0441, \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 ${y?y.toFixed(1)+" \u043C\u0441":"\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"}, \u043A\u043E\u0434 ${(b.code/T).toFixed(1)} \u043C\u0441, \u044D\u043A\u0440\u0430\u043D ${i.hz.toFixed(0)} \u0413\u0446, ${(i.tris/1e6).toFixed(1)} \u043C\u043B\u043D \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432, ${Ir.width}\xD7${Ir.height}, \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E ${S+1} \u0438\u0437 ${i.levels}, p ${s.toFixed(1)}`),b.gap=[],b.s=b.code=0,c++,a=h<(S>3?Math.max(47,C*.78):47)&&!(y&&y<Math.min(8,700/C)&&h>25)?a+1:0,o=!Ua&&y&&S<l&&y*i.cost(S+1)/i.cost(S)<(S>2?450/C:7.5)?o+1:0,c<3||m)return;let L=G=>Math.abs(G-30)<1.2;a>=2&&S?(f||=h,a=c=0,u=Math.max(0,S-(h<28?2:1)),l=u):a>=2&&L(h)&&L(f)?(m=!0,u=Ua?2:3):a>=3&&h<20&&!Tm&&!location.hash.includes("fps")?(r=!1,za("slow",s)):o>=4&&(o=c=0,u=S+1)};document.addEventListener("visibilitychange",()=>{n=performance.now()});let Ae=innerWidth,Te=innerHeight;addEventListener("resize",()=>{(innerWidth!==Ae||Math.abs(innerHeight-Te)>130)&&(Ae=innerWidth,Te=innerHeight,i.size(Ae,R.clientHeight),E.clear())});let j=()=>{Date.now()-z<6e4||!Is("atoll-back",`${Date.now()} ${s.toFixed(1)}`)?za("lost",s):location.reload()};Ir.addEventListener("webglcontextlost",O=>{O.preventDefault(),r&&(r=!1,document.hidden?document.addEventListener("visibilitychange",j,{once:!0}):j())}),Oa('a[href^="#"]').forEach(O=>O.addEventListener("click",T=>{let h=In(O.getAttribute("href"));h&&(T.preventDefault(),B=null,h===Li||h.contains(Li)?U(Na):h.scrollIntoView({behavior:"smooth"}))}));let ee=i.later().catch(O=>console.error(O));I?await ee:Ua||(await Promise.race([ee,new Promise(O=>setTimeout(O,4e3))]),await i.flush()),window.__film=Object.assign(i,{stop:()=>{r=!1},step:dt,dress:Qe,hp:E,caps:Ba}),Object.defineProperty(i,"p",{get:()=>s,set:O=>{s=O}}),i.frame(s,0),Qe(s);let me=()=>{Vn.classList.add("ready"),I||document.getElementById(location.hash.slice(1))?.scrollIntoView(),setTimeout(()=>e.stop(),700),location.hash.includes("stop")||requestAnimationFrame(O=>{n=O,At(O)})},de=()=>e.full||I?me():requestAnimationFrame(de);e.set(1),de()}})();
