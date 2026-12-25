/* three.js, MIT, threejs.org */
(()=>{var Yh=0,rl=1,Jh=2;var Gr=1,Zh=2,Hs=3,ti=0,pn=1,At=2,ts=0,Ws=1,al=2,ol=3,cl=4,Vr=5;var ns=100,$h=101,Qh=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,ll=204,ul=205,ad=206,od=207,cd=208,ld=209,ud=210,hd=211,dd=212,fd=213,pd=214,Xa=0,Ka=1,ja=2,Fi=3,Ya=4,Ja=5,Za=6,$a=7,hl=0,md=1,gd=2,Cn=0,dl=1,fl=2,pl=3,ml=4,gl=5,vl=6,xl=7,Xc="attached",vd="detached",bl=300,Ei=301,Bi=302,Hr=303,Wr=304,gn=1e3,hn=1001,ws=1002,St=1003,qs=1004;var qr=1005;var _t=1006,vo=1007;var bn=1008;var en=1009,_l=1010,yl=1011,Xs=1012,xo=1013,_n=1014,kt=1015,qt=1016,bo=1017,_o=1018,is=1020,Ml=35902,Sl=35899,wl=1021,Tl=1022,on=1023,Kn=1026,ni=1027,Ks=1028,yo=1029,ki=1030,Mo=1031;var So=1033,Xr=33776,Kr=33777,jr=33778,Yr=33779,wo=35840,To=35841,Ao=35842,Eo=35843,Ro=36196,Co=37492,Po=37496,Io=37488,Lo=37489,Jr=37490,Do=37491,No=37808,Fo=37809,Uo=37810,Oo=37811,Bo=37812,ko=37813,zo=37814,Go=37815,Vo=37816,Ho=37817,Wo=37818,qo=37819,Xo=37820,Ko=37821,jo=36492,Yo=36494,Jo=36495,Zo=36283,$o=36284,Zr=36285,Qo=36286;var Yi=2300,Ji=2301,Wa=2302,Kc=2303,jc=2400,Yc=2401,Jc=2402,xd=2500;var Al=0,$r=1,js=2,bd=3200;var ec=0,_d=1,mn="",Ht="srgb",Qt="srgb-linear",xr="linear",bt="srgb";var qa=7680;var yd=519,Md=512,Sd=513,wd=514,Qr=515,Td=516,Ad=517,El=518,Rl=519,Cl=35044,Pl=35048;var Il="300 es",An=2e3,Ts=2001;function wp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Tp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tp.Float16Array=Float16Array);function Ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=As("canvas");return i.style.display="block",i}var sh={},Es=null;function br(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function Rd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Rd(i);let e="THREE."+i.shift();if(Es)Es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Rd(i);let e="THREE."+i.shift();if(Es)Es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function En(...i){let e=i.join(" ");e in sh||(sh[e]=!0,We(...i))}function Cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pd={[Xa]:Xa,[ja]:Za,[Ya]:Ya,[Fi]:Ja,[Ka]:Ka,[Za]:ja,[$a]:$a,[Ja]:Fi},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,gr=Math.PI/180,Zi=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function Ep(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rp(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function Cp(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function Pp(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Np(i,e){return i+Math.random()*(e-i)}function Fp(i){return i*(.5-Math.random())}function Up(i){i!==void 0&&(rh=i);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Op(i){return i*gr}function Bp(i){return i*Zi}function kp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gp(i,e,t,n,s){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),m=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(c*u,o*d,o*h,c*l);break;case"YZY":i.set(o*h,c*u,o*d,c*l);break;case"ZXZ":i.set(o*d,o*h,c*u,c*l);break;case"XZX":i.set(c*u,o*v,o*m,c*l);break;case"YXY":i.set(o*m,c*u,o*v,c*l);break;case"ZYZ":i.set(o*v,o*m,c*u,c*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nc={DEG2RAD:gr,RAD2DEG:Zi,generateUUID:ii,clamp:ht,euclideanModulo:Ll,mapLinear:Ep,inverseLerp:Rp,lerp:vr,damp:Cp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Dp,randFloat:Np,randFloatSpread:Fp,seededRandom:Up,degToRad:Op,radToDeg:Bp,isPowerOfTwo:kp,ceilPowerOfTwo:zp,floorPowerOfTwo:ea,setQuaternionFromProperEuler:Gp,normalize:Nl,denormalize:Dl},Je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],v=r[a+2],S=r[a+3];if(d!==S||o!==h||l!==m||u!==v){let g=o*h+l*m+u*v+d*S;g<0&&(h=-h,m=-m,v=-v,S=-S,g=-g);let f=1-c;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);f=Math.sin(f*M)/A,c=Math.sin(c*M)/A,o=o*f+h*c,l=l*f+m*c,u=u*f+v*c,d=d*f+S*c}else{o=o*f+h*c,l=l*f+m*c,u=u*f+v*c,d=d*f+S*c;let M=1/Math.sqrt(o*o+l*l+u*u+d*d);o*=M,l*=M,u*=M,d*=M}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],v=r[a+3];return e[t]=c*v+u*d+o*m-l*h,e[t+1]=o*v+u*h+l*d-c*m,e[t+2]=l*v+u*m+c*h-o*d,e[t+3]=u*v-c*d-o*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),d=c(r/2),h=o(n/2),m=o(s/2),v=o(r/2);switch(a){case"XYZ":this._x=h*u*d+l*m*v,this._y=l*m*d-h*u*v,this._z=l*u*v+h*m*d,this._w=l*u*d-h*m*v;break;case"YXZ":this._x=h*u*d+l*m*v,this._y=l*m*d-h*u*v,this._z=l*u*v-h*m*d,this._w=l*u*d+h*m*v;break;case"ZXY":this._x=h*u*d-l*m*v,this._y=l*m*d+h*u*v,this._z=l*u*v+h*m*d,this._w=l*u*d-h*m*v;break;case"ZYX":this._x=h*u*d-l*m*v,this._y=l*m*d+h*u*v,this._z=l*u*v-h*m*d,this._w=l*u*d+h*m*v;break;case"YZX":this._x=h*u*d+l*m*v,this._y=l*m*d+h*u*v,this._z=l*u*v-h*m*d,this._w=l*u*d-h*m*v;break;case"XZY":this._x=h*u*d-l*m*v,this._y=l*m*d-h*u*v,this._z=l*u*v+h*m*d,this._w=l*u*d+h*m*v;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],d=t[10],h=n+c+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-o)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>c&&n>d){let m=2*Math.sqrt(1+n-c-d);this._w=(u-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(c>d){let m=2*Math.sqrt(1+c-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+u)/m}else{let m=2*Math.sqrt(1+d-n-c);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(o+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),d=2*(r*n-a*t);return this.x=t+o*l+a*d-c*u,this.y=n+o*u+c*l-r*d,this.z=s+o*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new Y,ah=new yt,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],d=n[7],h=n[2],m=n[5],v=n[8],S=s[0],g=s[3],f=s[6],M=s[1],A=s[4],w=s[7],E=s[2],b=s[5],p=s[8];return r[0]=a*S+c*M+o*E,r[3]=a*g+c*A+o*b,r[6]=a*f+c*w+o*p,r[1]=l*S+u*M+d*E,r[4]=l*g+u*A+d*b,r[7]=l*f+u*w+d*p,r[2]=h*S+m*M+v*E,r[5]=h*g+m*A+v*b,r[8]=h*f+m*w+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=u*a-c*l,h=c*o-u*r,m=l*r-a*o,v=t*d+n*h+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(s*l-u*n)*S,e[2]=(c*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*o)*S,e[5]=(s*r-c*t)*S,e[6]=m*S,e[7]=(n*o-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yc=new et,oh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:oh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:oh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var ut=Vp();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=As("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hp=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Wp=0,Sc=new Y,Ut=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hn,s=hn,r=_t,a=bn,c=on,o=en,l=i.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ii(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=bl;Ut.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],m=o[5],v=o[9],S=o[2],g=o[6],f=o[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(v+g)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,w=(m+1)/2,E=(f+1)/2,b=(u+h)/4,p=(d+S)/4,_=(v+g)/4;return A>w&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=p/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-v)*(g-v)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(d-S)/M,this.z=(h-u)/M,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ve(0,0,e,t),this.scissorTest=!1,this.viewport=new Ve(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ut({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,d,h,m,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,d,h,m,v,S,g)}set(e,t,n,s,r,a,c,o,l,u,d,h,m,v,S,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=c,f[13]=o,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=v,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,v=c*u,S=c*d;t[0]=o*u,t[4]=-o*d,t[8]=l,t[1]=m+v*l,t[5]=h-S*l,t[9]=-c*o,t[2]=S-h*l,t[6]=v+m*l,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,m=o*d,v=l*u,S=l*d;t[0]=h+S*c,t[4]=v*c-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-c,t[2]=m*c-v,t[6]=S+h*c,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,m=o*d,v=l*u,S=l*d;t[0]=h-S*c,t[4]=-a*d,t[8]=v+m*c,t[1]=m+v*c,t[5]=a*u,t[9]=S-h*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,m=a*d,v=c*u,S=c*d;t[0]=o*u,t[4]=v*l-m,t[8]=h*l+S,t[1]=o*d,t[5]=S*l+h,t[9]=m*l-v,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,m=a*l,v=c*o,S=c*l;t[0]=o*u,t[4]=S-h*d,t[8]=v*d+m,t[1]=d,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=m*d+v,t[10]=h-S*d}else if(e.order==="XZY"){let h=a*o,m=a*l,v=c*o,S=c*l;t[0]=o*u,t[4]=-d,t[8]=l*u,t[1]=h*d+S,t[5]=a*u,t[9]=m*d-v,t[2]=v*d-m,t[6]=c*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qp,e,Xp)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(n,Mn)),Pi.normalize(),pa.crossVectors(Mn,Pi),s[0]=Pi.x,s[4]=pa.x,s[8]=Mn.x,s[1]=Pi.y,s[5]=pa.y,s[9]=Mn.y,s[2]=Pi.z,s[6]=pa.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],d=n[5],h=n[9],m=n[13],v=n[2],S=n[6],g=n[10],f=n[14],M=n[3],A=n[7],w=n[11],E=n[15],b=s[0],p=s[4],_=s[8],P=s[12],R=s[1],D=s[5],N=s[9],C=s[13],O=s[2],B=s[6],z=s[10],G=s[14],$=s[3],j=s[7],ce=s[11],te=s[15];return r[0]=a*b+c*R+o*O+l*$,r[4]=a*p+c*D+o*B+l*j,r[8]=a*_+c*N+o*z+l*ce,r[12]=a*P+c*C+o*G+l*te,r[1]=u*b+d*R+h*O+m*$,r[5]=u*p+d*D+h*B+m*j,r[9]=u*_+d*N+h*z+m*ce,r[13]=u*P+d*C+h*G+m*te,r[2]=v*b+S*R+g*O+f*$,r[6]=v*p+S*D+g*B+f*j,r[10]=v*_+S*N+g*z+f*ce,r[14]=v*P+S*C+g*G+f*te,r[3]=M*b+A*R+w*O+E*$,r[7]=M*p+A*D+w*B+E*j,r[11]=M*_+A*N+w*z+E*ce,r[15]=M*P+A*C+w*G+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],d=e[6],h=e[10],m=e[14],v=e[3],S=e[7],g=e[11],f=e[15],M=o*m-l*h,A=c*m-l*d,w=c*h-o*d,E=a*m-l*u,b=a*h-o*u,p=a*d-c*u;return t*(S*M-g*A+f*w)-n*(v*M-g*E+f*b)+s*(v*A-S*E+f*p)-r*(v*w-S*b+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=e[9],h=e[10],m=e[11],v=e[12],S=e[13],g=e[14],f=e[15],M=t*c-n*a,A=t*o-s*a,w=t*l-r*a,E=n*o-s*c,b=n*l-r*c,p=s*l-r*o,_=u*S-d*v,P=u*g-h*v,R=u*f-m*v,D=d*g-h*S,N=d*f-m*S,C=h*f-m*g,O=M*C-A*N+w*D+E*R-b*P+p*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(c*C-o*N+l*D)*B,e[1]=(s*N-n*C-r*D)*B,e[2]=(S*p-g*b+f*E)*B,e[3]=(h*b-d*p-m*E)*B,e[4]=(o*R-a*C-l*P)*B,e[5]=(t*C-s*R+r*P)*B,e[6]=(g*w-v*p-f*A)*B,e[7]=(u*p-h*w+m*A)*B,e[8]=(a*N-c*R+l*_)*B,e[9]=(n*R-t*N-r*_)*B,e[10]=(v*b-S*w+f*M)*B,e[11]=(d*w-u*b-m*M)*B,e[12]=(c*P-a*D-o*_)*B,e[13]=(t*D-n*P+s*_)*B,e[14]=(S*A-v*E-g*M)*B,e[15]=(u*E-d*A+h*M)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,d=c+c,h=r*l,m=r*u,v=r*d,S=a*u,g=a*d,f=c*d,M=o*l,A=o*u,w=o*d,E=n.x,b=n.y,p=n.z;return s[0]=(1-(S+f))*E,s[1]=(m+w)*E,s[2]=(v-A)*E,s[3]=0,s[4]=(m-w)*b,s[5]=(1-(h+f))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(v+A)*p,s[9]=(g-M)*p,s[10]=(1-(h+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),c=us.set(s[4],s[5],s[6]).length(),o=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let l=1/a,u=1/c,d=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=An,o=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),v,S;if(o)v=r/(a-r),S=a*r/(a-r);else if(c===An)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(c===Ts)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=An,o=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),v,S;if(o)v=1/(a-r),S=a/(a-r);else if(c===An)v=-2/(a-r),S=-(a+r)/(a-r);else if(c===Ts)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new Y,Dn=new Be,qp=new Y(0,0,0),Xp=new Y(1,1,1),Pi=new Y,pa=new Y,Mn=new Y,lh=new Be,uh=new yt,Jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kp=0,hh=new Y,hs=new yt,di=new Be,ma=new Y,ar=new Y,jp=new Y,Yp=new yt,dh=new Y(1,0,0),fh=new Y(0,1,0),ph=new Y(0,0,1),mh={type:"added"},Jp={type:"removed"},ds={type:"childadded",child:null},wc={type:"childremoved",child:null},Tc=!0,Ac=!0,Dt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Jt,n=new yt,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new et}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ar,ma,this.up):di.lookAt(ma,ar,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(di),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),ds.child=e,this.dispatchEvent(ds),ds.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let d=o[l];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),v=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=e}};Dt.DEFAULT_UP=new Y(0,1,0);var Bn=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),f=this._getHandJoint(l,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,v=.005;l.inputState.pinching&&h>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Ll(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ec(a,r,e+1/3),this.g=Ec(a,r,e),this.b=Ec(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ut.workingToColorSpace(rn.copy(this),e),Math.round(ht(rn.r*255,0,255))*65536+Math.round(ht(rn.g*255,0,255))*256+Math.round(ht(rn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let d=a-c;switch(l=u<=.5?d/(a+c):d/(2-a-c),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Ht){ut.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Wi),Nn.s===0&&(Nn.h=Wi.h),Wi.s===0&&(Wi.h=Nn.h);let n=vr(Nn.h,Wi.h,t),s=vr(Nn.s,Wi.s,t),r=vr(Nn.l,Wi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new it;it.NAMES=Id;var _i=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new Y,fi=new Y,Rc=new Y,pi=new Y,fs=new Y,ps=new Y,gh=new Y,Cc=new Y,Pc=new Y,Ic=new Y,Lc=new Ve,Dc=new Ve,Nc=new Ve,yr=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),fi.subVectors(n,t),Rc.subVectors(e,t);let a=Fn.dot(Fn),c=Fn.dot(fi),o=Fn.dot(Rc),l=fi.dot(fi),u=fi.dot(Rc),d=a*l-c*c;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(l*o-c*u)*h,v=(a*u-c*o)*h;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,pi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,pi.x),o.addScaledVector(a,pi.y),o.addScaledVector(c,pi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),fi.subVectors(e,t),Fn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Fn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;fs.subVectors(s,n),ps.subVectors(r,n),Cc.subVectors(e,n);let o=fs.dot(Cc),l=ps.dot(Cc);if(o<=0&&l<=0)return t.copy(n);Pc.subVectors(e,s);let u=fs.dot(Pc),d=ps.dot(Pc);if(u>=0&&d<=u)return t.copy(s);let h=o*d-u*l;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(fs,a);Ic.subVectors(e,r);let m=fs.dot(Ic),v=ps.dot(Ic);if(v>=0&&m<=v)return t.copy(r);let S=m*l-o*v;if(S<=0&&l>=0&&v<=0)return c=l/(l-v),t.copy(n).addScaledVector(ps,c);let g=u*v-m*d;if(g<=0&&d-u>=0&&m-v>=0)return gh.subVectors(r,s),c=(d-u)/(d-u+(m-v)),t.copy(s).addScaledVector(gh,c);let f=1/(g+S+h);return a=S*f,c=h*f,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),va.subVectors(this.max,or),ms.subVectors(e.a,or),gs.subVectors(e.b,or),vs.subVectors(e.c,or),!Fc($p,ms,gs,vs,va)))return!1;Ii.subVectors(gs,ms),Li.subVectors(vs,gs),qi.subVectors(ms,vs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-qi.z,qi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,qi.z,0,-qi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-qi.y,qi.x,0];return Fc(t,ms,gs,vs,va)?(xa.crossVectors(Ii,Li),t=[xa.x,xa.y,xa.z],Fc(t,ms,gs,vs,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Un=new Y,ga=new wn,ms=new Y,gs=new Y,vs=new Y,Ii=new Y,Li=new Y,qi=new Y,or=new Y,va=new Y,xa=new Y,Xi=new Y,$p=[1,0,0,0,1,0,0,0,1];function Fc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let c=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),o=e.dot(Xi),l=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var Gt=new Y,ba=new Je,Qp=0,mt=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=kt,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nl(e,this.array)}};var Is=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},em=new wn,cr=new Y,Uc=new Y,an=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Uc)),this.expandByPoint(cr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tm=0,Tn=new Be,Oc=new Dt,xs=new Y,Sn=new wn,lr=new wn,Wn=new Y,_a=new Y,ya=new Y,Tt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?Ls:Is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,Sn.min),ya.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(_a),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];lr.setFromBufferAttribute(c),this.morphTargetsRelative?(_a.addVectors(Sn.min,lr.min),ya.addVectors(Sn.max,lr.max),Sn.expandByPoint(_a),Sn.expandByPoint(ya)):(Sn.expandByPoint(lr.min),Sn.expandByPoint(lr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Wn.fromBufferAttribute(c,l),o&&(xs.fromBufferAttribute(e,l),Wn.add(xs)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)c[P]=new Y,o[P]=new Y;let u=new Y,d=new Y,h=new Y,m=new Je,v=new Je,S=new Je,g=new Y,f=new Y;function M(P,R,D){l[P]=l[R]=l[D]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,R),S.fromBufferAttribute(r,D),d.sub(u),h.sub(u),v.sub(m),S.sub(m);let N=1/(v.x*S.y-S.x*v.y);isFinite(N)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(h,-v.y).multiplyScalar(N),f.copy(h).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(N),c[P].add(g),c[R].add(g),c[D].add(g),o[P].add(f),o[R].add(f),o[D].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,R=A.length;P<R;++P){let D=A[P],N=D.start,C=D.count;for(let O=N,B=Math.min(e.count,N+C);O<B;O+=3)M(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let w=new Y,E=new Y,b=new Y,p=new Y;function _(P){b.fromBufferAttribute(s,P),p.copy(b);let R=c[P];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),E.crossVectors(p,R);let N=E.dot(o[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,N)}for(let P=0,R=n.count;P<R;++P)l[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new Y,r=new Y,a=new Y,c=new Y,o=new Y,l=new Y,u=new Y,d=new Y;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),S=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),c.add(u),o.add(u),l.add(u),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,d=c.normalized,h=new l.constructor(o.length*u),m=0,v=0;for(let S=0,g=o.length;S<g;S++){c.isInterleavedBufferAttribute?m=o[S]*c.data.stride+c.offset:m=o[S]*u;for(let f=0;f<u;f++)h[v++]=l[m++]}return new mt(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,d=l.length;u<d;u++){let h=l[u],m=e(h,n);o.push(m)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let d=0,h=l.length;d<h;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new Y,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nl(e,this.data.array)}},Bc=new Y,nm=new Y,im=new et,On=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bc.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),s=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,vn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ws,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=ul,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gi=new Y,kc=new Y,Ma=new Y,Sa=new Y,Ui=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ma),c=Sa.dot(this.direction),o=-Sa.dot(Ma),l=Sa.lengthSq(),u=Math.abs(1-a*a),d,h,m,v;if(u>0)if(d=a*o-c,h=a*c-o,v=r*u,d>=0)if(h>=-v)if(h<=v){let S=1/u;d*=S,h*=S,m=d*(d+a*h+2*c)+h*(a*d+h+2*o)+l}else h=r,d=Math.max(0,-(a*h+c)),m=-d*d+h*(h+2*o)+l;else h=-r,d=Math.max(0,-(a*h+c)),m=-d*d+h*(h+2*o)+l;else h<=-v?(d=Math.max(0,-(-a*r+c)),h=d>0?-r:Math.min(Math.max(-r,-o),r),m=-d*d+h*(h+2*o)+l):h<=v?(d=0,h=Math.min(Math.max(-r,-o),r),m=h*(h+2*o)+l):(d=Math.max(0,-(a*r+c)),h=d>0?r:Math.min(Math.max(-r,-o),r),m=-d*d+h*(h+2*o)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+c)),m=-d*d+h*(h+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kc).addScaledVector(Ma,h),m}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(c=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,v=t.x-a.x,S=t.y-a.y,g=t.z-a.z,f=n.x-a.x,M=n.y-a.y,A=n.z-a.z,w=Math.abs(o),E=Math.abs(l),b=Math.abs(u),p,_,P,R,D,N,C,O,B,z,G,$;if(w>=E&&w>=b?(P=o,N=d,B=v,$=f,o>=0?(p=l,_=u,R=h,D=m,C=S,O=g,z=M,G=A):(p=u,_=l,R=m,D=h,C=g,O=S,z=A,G=M)):E>=b?(P=l,N=h,B=S,$=M,l>=0?(p=u,_=o,R=m,D=d,C=g,O=v,z=A,G=f):(p=o,_=u,R=d,D=m,C=v,O=g,z=f,G=A)):(P=u,N=m,B=g,$=A,u>=0?(p=o,_=l,R=d,D=h,C=v,O=S,z=f,G=M):(p=l,_=o,R=h,D=d,C=S,O=v,z=M,G=f)),P===0)return null;let j=p/P,ce=_/P,te=1/P,he=R-j*N,Ae=D-ce*N,ie=C-j*B,ve=O-ce*B,J=z-j*$,ue=G-ce*$,ae=J*ve-ue*ie,Ie=he*ue-Ae*J,qe=ie*Ae-ve*he;if(s){if(ae<0||Ie<0||qe<0)return null}else if((ae<0||Ie<0||qe<0)&&(ae>0||Ie>0||qe>0))return null;let Fe=ae+Ie+qe;if(Fe===0)return null;let je=te*(ae*N+Ie*B+qe*$);return(Fe>0?je<0:je>0)?null:this.at(je/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xh=new Be,Ki=new Ui,wa=new an,bh=new Y,Ta=new Y,Aa=new Y,Ea=new Y,_h=new Y,yh=new Y,Mh=new Y,Ra=new Je,Ca=new Je,Pa=new Je,zc=new Ve,Ia=new Ve,Sh=new Y,La=new Y,Bt=class extends Dt{constructor(e=new Tt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Ia.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=o[l];d!==0&&(zc.fromBufferAttribute(a[l],t),c?Ia.addScaledVector(zc,d):Ia.addScaledVector(zc.sub(n),d))}n.add(Ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(wa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(wa,bh)===null||Ki.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(c!==null)if(Array.isArray(a))for(let v=0,S=h.length;v<S;v++){let g=h[v],f=a[g.materialIndex],M=Math.max(g.start,m.start),A=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let w=M,E=A;w<E;w+=3){let b=c.getX(w),p=c.getX(w+1),_=c.getX(w+2);s=Da(this,f,e,n,l,u,d,b,p,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let g=v,f=S;g<f;g+=3){let M=c.getX(g),A=c.getX(g+1),w=c.getX(g+2);s=Da(this,a,e,n,l,u,d,M,A,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let v=0,S=h.length;v<S;v++){let g=h[v],f=a[g.materialIndex],M=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let w=M,E=A;w<E;w+=3){let b=w,p=w+1,_=w+2;s=Da(this,f,e,n,l,u,d,b,p,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let g=v,f=S;g<f;g+=3){let M=g,A=g+1,w=g+2;s=Da(this,a,e,n,l,u,d,M,A,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rm(i,e,t,n,s,r,a,c){let o;if(e.side===pn?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===ti,c),o===null)return null;La.copy(c),La.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(La);return l<t.near||l>t.far?null:{distance:l,point:La.clone(),object:i}}function Da(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,Ta),i.getVertexAttribute("position",o,Aa),i.getVertexAttribute("position",l,Ea);let u=rm(i,e,t,n,Ta,Aa,Ea,Sh);if(u){let d=new Y;yr.getBarycoord(Sh,Ta,Aa,Ea,d),s&&(i.getVertexAttribute("uv",c,Ra),i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",l,Pa),u.uv=new Je().addScaledVector(Ra,d.x).addScaledVector(Ca,d.y).addScaledVector(Pa,d.z)),r&&(i.getVertexAttribute("uv1",c,Ra),i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",l,Pa),u.uv1=new Je().addScaledVector(Ra,d.x).addScaledVector(Ca,d.y).addScaledVector(Pa,d.z)),a&&(i.getVertexAttribute("normal",c,_h),i.getVertexAttribute("normal",o,yh),i.getVertexAttribute("normal",l,Mh),u.normal=new Y().addScaledVector(_h,d.x).addScaledVector(yh,d.y).addScaledVector(Mh,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:o,c:l,normal:new Y,materialIndex:0};yr.getNormal(Ta,Aa,Ea,h.normal),u.face=h,u.barycoord=d}return u}var ur=new Ve,wh=new Ve,Th=new Ve,Ah=new Ve,hr=new Ve,Na=new Y,Gc=new an,Eh=new Be,Vc=new Ui,Mr=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(s),e.ray.intersectsSphere(Gc)!==!1&&(Eh.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(Eh),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(hr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,hr),n.x=hr.x,n.y=hr.y,n.z=hr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ve,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wh.fromBufferAttribute(s.attributes.skinIndex,e),Th.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ur.copy(t),t.set(0,0,0,0)):(ur.set(t.x,t.y,t.z,1),t.set(0,0,0)),ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Th.getComponent(r);if(a!==0){let c=wh.getComponent(r);Ah.copy(ur).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(Ah,a)}}return t.isVector4&&(t.w=ur.w),t.applyMatrix4(this.bindMatrixInverse)}},Fs=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends Ut{constructor(e=null,t=1,n=1,s,r,a,c,o,l=St,u=St,d,h){super(null,a,c,o,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rh=new Be,am=new Be,Sr=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:am;Rh.multiplyMatrices(c,t[r]),Rh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kn(t,e,e,on,kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Fs),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let c=n[s];e.boneInverses.push(c.toArray())}return e}},Zt=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Be,Ch=new Be,Fa=[],Ph=new wn,om=new Be,dr=new Bt,fr=new an,wr=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Ph.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),fr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Ch.multiplyMatrices(n,bs),dr.matrixWorld=Ch,dr.raycast(e,Fa);for(let a=0,c=Fa.length;a<c;a++){let o=Fa[a];o.instanceId=r,o.object=this,t.push(o)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(s*this.count),s,this.count,Ks,kt));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new an,cm=new Je(.5,.5),Ua=new Y,Jn=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],d=r[5],h=r[6],m=r[7],v=r[8],S=r[9],g=r[10],f=r[11],M=r[12],A=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-a,m-u,f-v,E-M).normalize(),s[1].setComponents(l+a,m+u,f+v,E+M).normalize(),s[2].setComponents(l+c,m+d,f+S,E+A).normalize(),s[3].setComponents(l-c,m-d,f-S,E-A).normalize(),n)s[4].setComponents(o,h,g,w).normalize(),s[5].setComponents(l-o,m-h,f-g,E-w).normalize();else if(s[4].setComponents(l-o,m-h,f-g,E-w).normalize(),t===An)s[5].setComponents(l+o,m+h,f+g,E+w).normalize();else if(t===Ts)s[5].setComponents(o,h,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=cm.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new Be,no=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jn),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Jn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Us=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},io=new Y,so=new Y,Lh=new Be,pr=new Ui,Oa=new an,Hc=new Y,Dh=new Y,$i=class extends Dt{constructor(e=new Tt,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)io.fromBufferAttribute(t,s-1),so.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=io.distanceTo(so);e.setAttribute("lineDistance",new wt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;Lh.copy(s).invert(),pr.copy(e.ray).applyMatrix4(Lh);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let S=m,g=v-1;S<g;S+=l){let f=u.getX(S),M=u.getX(S+1),A=Ba(this,e,pr,o,f,M,S);A&&t.push(A)}if(this.isLineLoop){let S=u.getX(v-1),g=u.getX(m),f=Ba(this,e,pr,o,S,g,v-1);f&&t.push(f)}}else{let m=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let S=m,g=v-1;S<g;S+=l){let f=Ba(this,e,pr,o,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){let S=Ba(this,e,pr,o,v-1,m,v-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ba(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(io.fromBufferAttribute(c,s),so.fromBufferAttribute(c,r),t.distanceSqToSegment(io,so,Hc,Dh)>n)return;Hc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hc);if(!(l<e.near||l>e.far))return{distance:l,point:Dh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Nh=new Y,Fh=new Y,Tr=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nh.fromBufferAttribute(t,s),Fh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nh.distanceTo(Fh);e.setAttribute("lineDistance",new wt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ar=class extends $i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Os=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new Be,Zc=new Ui,ka=new an,za=new Y,yi=class extends Dt{constructor(e=new Tt,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Uh.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(Uh);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=h,S=m;v<S;v++){let g=l.getX(v);za.fromBufferAttribute(d,g),Oh(za,g,o,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=h,S=m;v<S;v++)za.fromBufferAttribute(d,v),Oh(za,v,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Oh(i,e,t,n,s,r,a){let c=Zc.distanceSqToPoint(i);if(c<t){let o=new Y;Zc.closestPointToPoint(i,o),o.applyMatrix4(n);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends Ut{constructor(e=[],t=Ei,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qi=class extends Ut{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rn=class extends Ut{constructor(e,t,n=_n,s,r,a,c=St,o=St,l,u=Kn,d=1){if(u!==Kn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends Rn{constructor(e,t=_n,n=Ei,s,r,a=St,c=St,o,l=Kn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bs=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],d=[],h=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function v(S,g,f,M,A,w,E,b,p,_,P){let R=w/p,D=E/_,N=w/2,C=E/2,O=b/2,B=p+1,z=_+1,G=0,$=0,j=new Y;for(let ce=0;ce<z;ce++){let te=ce*D-C;for(let he=0;he<B;he++){let Ae=he*R-N;j[S]=Ae*M,j[g]=te*A,j[f]=O,l.push(j.x,j.y,j.z),j[S]=0,j[g]=0,j[f]=b>0?1:-1,u.push(j.x,j.y,j.z),d.push(he/p),d.push(1-ce/_),G+=1}}for(let ce=0;ce<_;ce++)for(let te=0;te<p;te++){let he=h+te+B*ce,Ae=h+te+B*(ce+1),ie=h+(te+1)+B*(ce+1),ve=h+(te+1)+B*ce;o.push(he,Ae,ve),o.push(Ae,ie,ve),$+=6}c.addGroup(m,$,P),m+=$,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pr=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,d=e/c,h=t/o,m=[],v=[],S=[],g=[];for(let f=0;f<u;f++){let M=f*h-a;for(let A=0;A<l;A++){let w=A*d-r;v.push(w,-M,0),S.push(0,0,1),g.push(A/c),g.push(1-f/o)}}for(let f=0;f<o;f++)for(let M=0;M<c;M++){let A=M+l*f,w=M+l*(f+1),E=M+1+l*(f+1),b=M+1+l*f;m.push(A,w,b),m.push(w,E,b)}this.setIndex(m),this.setAttribute("position",new wt(v,3)),this.setAttribute("normal",new wt(S,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bh(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bh(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ld={clone:ss,merge:cn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ro=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ao=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oo=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ni(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function dm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[c+o]}return s}function fm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends Zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,c=2*t-n;break;case Jc:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Yc:a=e,o=2*n-t;break;case Jc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),S=v*v,g=S*v,f=-h*g+2*h*S-h*v,M=(1+h)*g+(-1.5-2*h)*S+(-.5+h)*v+1,A=(-1-m)*g+(1.5+m)*S+.5*v,w=m*g-m*S;for(let E=0;E!==c;++E)r[E]=f*a[u+E]+M*a[l+E]+A*a[o+E]+w*a[d+E];return r}},lo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==c;++h)r[h]=a[l+h]*d+a[o+h]*u;return r}},uo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends Zn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,d=this.outTangents;if(!u||!d){let v=(n-t)/(s-t),S=1-v;for(let g=0;g!==c;++g)r[g]=a[l+g]*S+a[o+g]*v;return r}let h=c*2,m=e-1;for(let v=0;v!==c;++v){let S=a[l+v],g=a[o+v],f=m*h+v*2,M=d[f],A=d[f+1],w=e*h+v*2,E=u[w],b=u[w+1],p=mm(n,t,M,E,s);r[v]=Dd(p,S,A,b,g)}return r}};function Dd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=Dd(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=pm(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),mr(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yi:t=this.InterpolantFactoryMethodDiscrete;break;case Ji:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yi;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;mr(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;mr(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){Qe("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&Ap(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let d=c*n,h=d-n,m=d+n;for(let v=0;v!==n;++v){let S=t[d+v];if(S!==t[h+v]||S!==t[m+v]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let d=c*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,mr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ji;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Yi;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ir.prototype.ValueTypeName="color";var Si=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Si.prototype.ValueTypeName="number";var fo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)yt.slerpFlat(r,0,a,l-c,a,l,o);return r}},wi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends xn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Yi;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var Lr=class{constructor(e="",t=-1,n=[],s=xd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(vm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let u=dm(o);o=kh(o,1,u),l=kh(l,1,u),!s&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new Si(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Ir;case"quaternion":return wi;case"bool":case"boolean":return Mi;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gm(i.type);if(i.times===void 0){let n=[],s=[];fm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),mr(i.settings)&&(t.settings={inTangents:Ni(i.settings.inTangents,Float32Array),outTangents:Ni(i.settings.outTangents,Float32Array)}),t}var Xn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var po=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let m=l[d],v=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new po,$n=class{constructor(e){this.manager=e!==void 0?e:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},$c=class extends Error{constructor(e,t){super(e),this.response=t}},ks=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:s});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=vi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=h?parseInt(h):0,v=m!==0,S=0,g=new ReadableStream({start(f){M();function M(){d.read().then(({done:A,value:w})=>{if(A)f.close();else{S+=w.byteLength;let E=new ProgressEvent("progress",{lengthComputable:v,loaded:S,total:m});for(let b=0,p=u.length;b<p;b++){let _=u[b];_.onProgress&&_.onProgress(E)}f.enqueue(w),M()}},A=>{f.error(A)})}}});return new Response(g)}else throw new $c(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,c));case"json":return l.json();default:if(c==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(c),h=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(v=>m.decode(v))}}}).then(l=>{Xn.add(`file:${e}`,l);let u=vi[e];delete vi[e];for(let d=0,h=u.length;d<h;d++){let m=u[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=vi[e];if(u===void 0)throw this.manager.itemError(e),l;delete vi[e];for(let d=0,h=u.length;d<h;d++){let m=u[d];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _s=new WeakMap,mo=class extends $n{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=_s.get(a);d===void 0&&(d=[],_s.set(a,d)),d.push({onLoad:t,onError:s})}return a}let c=As("img");function o(){u(),t&&t(this);let d=_s.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}_s.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Xn.remove(`image:${e}`);let h=_s.get(this)||[];for(let m=0;m<h.length;m++){let v=h[m];v.onError&&v.onError(d)}_s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Xn.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Dr=class extends $n{constructor(e){super(e)}load(e,t,n,s){let r=new Ut,a=new mo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Wc=new Be,Hh=new Y,Wh=new Y,Gs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ga=new Y,Va=new yt,qn=new Y,Nr=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ga,Va,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ga,Va,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new Y,qh=new Je,Xh=new Je,Wt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Xh),t.subVectors(Xh,qh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qc=class extends Gs{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fr=class extends zs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},el=class extends Gs{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},Ur=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new el}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qn=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tl=class extends Gs{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new tl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ei=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qc=new WeakMap,Br=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{qc.has(a)===!0?(s&&s(qc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),qc.set(o,l),Xn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Xn.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ys=-90,Ms=1,Vs=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(ys,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Wt(ys,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Wt(ys,Ms,e,t);a.layers=this.layers,this.add(a);let c=new Wt(ys,Ms,e,t);c.layers=this.layers,this.add(c);let o=new Wt(ys,Ms,e,t);o.layers=this.layers,this.add(o);let l=new Wt(ys,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},go=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ul="\\[\\]\\.:\\/",xm=new RegExp("["+Ul+"]","g"),Ol="[^"+Ul+"]",bm="[^"+Ul.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",Ol),ym=/(WCOD+)?/.source.replace("WCOD",bm),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),wm=new RegExp("^"+_m+ym+Mm+Sm+"$"),Tm=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],nl=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(t.objectIndex)||Ha.includes(s)||Ha.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=nl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);var Kh=new Be,kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(e,t=!0,n=[]){return il(e,this,n,t),n.sort(jh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)il(e[s],this,n,t);return n.sort(jh),n}};function jh(i,e){return i.distance-e.distance}function il(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,c=r.length;a<c;a++)il(r[a],e,t,!0)}}var sl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var xi=Am();function Am(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function Em(i){Math.abs(i)>65504&&We("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),xi.floatView[0]=i;let e=xi.uint32View[0],t=e>>23&511;return xi.baseTable[t]+((e&8388607)>>xi.shiftTable[t])}function Rm(i){let e=i>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[e]+(i&1023)]+xi.exponentTable[e],xi.floatView[0]}var zr=class{static toHalfFloat(e){return Em(e)}static fromHalfFloat(e){return Rm(e)}};function Bl(i,e,t,n){let s=Cm(n);switch(t){case wl:return i*e;case Ks:return i*e/s.components*s.byteLength;case yo:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case Tl:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case So:return i*e*4/s.components*s.byteLength;case Xr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Ao:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case Co:case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:case Jr:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Yo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zr:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cm(i){switch(i){case en:case _l:return{byteLength:1,components:1};case Xs:case yl:case qt:return{byteLength:2,components:1};case bo:case _o:return{byteLength:2,components:4};case _n:case xo:case kt:return{byteLength:4,components:1};case Ml:case Sl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Im(i){let e=new WeakMap;function t(o,l){let u=o.array,d=o.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,d),o.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let v=1;v<h.length;v++){let S=h[m],g=h[v];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++m,h[m]=g)}h.length=m+1;for(let v=0,S=h.length;v<S;v++){let g=h[v];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Fm,alphatest_fragment:Um,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:km,batching_pars_vertex:zm,batching_vertex:Gm,begin_vertex:Vm,beginnormal_vertex:Hm,bsdfs:Wm,iridescence_fragment:qm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:Jm,color_fragment:Zm,color_pars_fragment:$m,color_pars_vertex:Qm,color_vertex:eg,common:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:cg,envmap_fragment:lg,envmap_common_pars_fragment:ug,envmap_pars_fragment:hg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:bg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Eg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:zg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:qg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Kg,morphtarget_vertex:jg,normal_fragment_begin:Yg,normal_fragment_maps:Jg,normal_pars_fragment:Zg,normal_pars_vertex:$g,normal_vertex:Qg,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:c0,dithering_fragment:l0,dithering_pars_fragment:u0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:b0,skinnormal_vertex:_0,specularmap_fragment:y0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:E0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:I0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:U0,depth_vert:O0,depth_frag:B0,distance_vert:k0,distance_frag:z0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:H0,linedashed_frag:W0,meshbasic_vert:q0,meshbasic_frag:X0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:Y0,meshmatcap_frag:J0,meshnormal_vert:Z0,meshnormal_frag:$0,meshphong_vert:Q0,meshphong_frag:ev,meshphysical_vert:tv,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:cv,sprite_vert:lv,sprite_frag:uv},ia=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:ts});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),c=t.minFilter;return t.minFilter===bn&&(t.minFilter=_t),new Vs(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new Bt(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(i,e,t){return new ia(i,{minFilter:bn,generateMipmaps:e,type:qt,colorSpace:Qt,depthBuffer:t})}function Js(i,e,t){return new dn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:pn,blending:ts,depthTest:!1,depthWrite:!1})}function Fd(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ud(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hv=256,Od=256,dv=512,Gl=class{constructor(e){this._cubeMapGenerator=new rc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ea(6/r),16),hv),c=Math.min(2*a,Od),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=_t);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/c),h.sourceSize.value=c,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ei||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ea(s),Od),dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fv(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ri={basic:{uniforms:cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:cn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:cn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:cn([Ue.points,Ue.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:cn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:cn([Ue.common,Ue.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:cn([Ue.sprite,Ue.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:cn([Ue.common,Ue.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:cn([Ue.lights,Ue.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ri.physical={uniforms:cn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ic={r:0,b:0,g:0},pv=new Be,sf=new et;sf.set(-1,0,0,0,1,0,0,0,1);function mv(i,e,t,n,s,r){let a=new it(0),c=s===!0?0:1,o,l,u=null,d=0,h=null,m=new WeakMap,v=null;function S(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Ei||p===Bi||p===Hr||p===Wr)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(E):b=e.get(b)}return b}function g(E){let b=E.background,p=m.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p));let _=E.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==_){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new Gl(i)),p.renderTarget=v.fromTexture(b,_,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function f(E){let b=!1,p=S(E);p===null?A(a,c):p&&p.isColor&&(A(p,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let p=S(b);p&&p.isCubeTexture?(l===void 0&&(l=new Bt(new Bs(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ss(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sf),l.material.toneMapped=ut.getTransfer(p.colorSpace)!==bt,(u!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new Bt(new Pr(2,2),new dn({name:"BackgroundMaterial",uniforms:ss(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=ut.getTransfer(p.colorSpace)!==bt,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function A(E,b){E.getRGB(ic,Fl(i)),t.buffers.color.setClear(ic.r,ic.g,ic.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),c=b,A(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,A(a,c)},render:f,addToRenderList:M,dispose:w}}function gv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function c(D,N,C,O,B){let z=!1,G=d(D,O,C,N);r!==G&&(r=G,l(r.object)),z=m(D,O,C,B),z&&v(D,O,C,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,w(D,N,C,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,N,C,O){let B=O.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let G=D.isInstancedMesh===!0?D.id:0,$=z[G];$===void 0&&($={},z[G]=$);let j=$[C.id];j===void 0&&(j={},$[C.id]=j);let ce=j[B];return ce===void 0&&(ce=h(o()),j[B]=ce),ce}function h(D){let N=[],C=[],O=[];for(let B=0;B<t;B++)N[B]=0,C[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:O,object:D,attributes:{},index:null}}function m(D,N,C,O){let B=r.attributes,z=N.attributes,G=0,$=C.getAttributes();for(let j in $)if($[j].location>=0){let te=B[j],he=z[j];if(he===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(he=D.instanceColor)),te===void 0||te.attribute!==he||he&&te.data!==he.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function v(D,N,C,O){let B={},z=N.attributes,G=0,$=C.getAttributes();for(let j in $)if($[j].location>=0){let te=z[j];te===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let he={};he.attribute=te,te&&te.data&&(he.data=te.data),B[j]=he,G++}r.attributes=B,r.attributesNum=G,r.index=O}function S(){let D=r.newAttributes;for(let N=0,C=D.length;N<C;N++)D[N]=0}function g(D){f(D,0)}function f(D,N){let C=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;C[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),B[D]!==N&&(i.vertexAttribDivisor(D,N),B[D]=N)}function M(){let D=r.newAttributes,N=r.enabledAttributes;for(let C=0,O=N.length;C<O;C++)N[C]!==D[C]&&(i.disableVertexAttribArray(C),N[C]=0)}function A(D,N,C,O,B,z,G){G===!0?i.vertexAttribIPointer(D,N,C,B,z):i.vertexAttribPointer(D,N,C,O,B,z)}function w(D,N,C,O){S();let B=O.attributes,z=C.getAttributes(),G=N.defaultAttributeValues;for(let $ in z){let j=z[$];if(j.location>=0){let ce=B[$];if(ce===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor)),ce!==void 0){let te=ce.normalized,he=ce.itemSize,Ae=e.get(ce);if(Ae===void 0)continue;let ie=Ae.buffer,ve=Ae.type,J=Ae.bytesPerElement,ue=ve===i.INT||ve===i.UNSIGNED_INT||ce.gpuType===xo;if(ce.isInterleavedBufferAttribute){let ae=ce.data,Ie=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,qe=ce.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Fe=0;Fe<j.locationSize;Fe++)f(j.location+Fe,ae.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<j.locationSize;Fe++)g(j.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Fe=0;Fe<j.locationSize;Fe++)A(j.location+Fe,he/j.locationSize,ve,te,Ie*J,(qe+he/j.locationSize*Fe)*J,ue)}else{if(ce.isInstancedBufferAttribute){for(let ae=0;ae<j.locationSize;ae++)f(j.location+ae,ce.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ae=0;ae<j.locationSize;ae++)g(j.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ae=0;ae<j.locationSize;ae++)A(j.location+ae,he/j.locationSize,ve,te,he*J,he/j.locationSize*ae*J,ue)}}else if(G!==void 0){let te=G[$];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(j.location,te);break;case 3:i.vertexAttrib3fv(j.location,te);break;case 4:i.vertexAttrib4fv(j.location,te);break;default:i.vertexAttrib1fv(j.location,te)}}}}M()}function E(){P();for(let D in n){let N=n[D];for(let C in N){let O=N[C];for(let B in O){let z=O[B];for(let G in z)u(z[G].object),delete z[G];delete O[B]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let C in N){let O=N[C];for(let B in O){let z=O[B];for(let G in z)u(z[G].object),delete z[G];delete O[B]}}delete n[D.id]}function p(D){for(let N in n){let C=n[N];for(let O in C){let B=C[O];if(B[D.id]===void 0)continue;let z=B[D.id];for(let G in z)u(z[G].object),delete z[G];delete B[D.id]}}}function _(D){for(let N in n){let C=n[N],O=D.isInstancedMesh===!0?D.id:0,B=C[O];if(B!==void 0){for(let z in B){let G=B[z];for(let $ in G)u(G[$].object),delete G[$];delete B[z]}delete C[O],Object.keys(C).length===0&&delete n[N]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function vv(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==on&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let _=p===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==en&&p!==kt&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:w,maxSamples:E,samples:b}}function bv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,c=new et,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let v=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||v===null||v.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,A=M*4,w=f.clippingState||null;o.value=w,w=u(v,h,A,m);for(let E=0;E!==A;++E)w[E]=t[E];f.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,v){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=o.value,v!==!0||g===null){let f=m+S*4,M=h.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let A=0,w=m;A!==S;++A,w+=4)a.copy(d[A]).applyMatrix4(M,c),a.normal.toArray(g,w),g[w+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var Bd=256,_v=3,yv=20,rf=256,af=16,Mv=3,Sv=new Y,wv=new it,oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=Sv}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,h=o.autoClearColor,m=o.autoClearDepth,v=o.autoClearStencil,S=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(e.background=o.getClearColor(wv));let g=new Vs(n,s,u);return g.position.copy(c),g.update(o,e),o.autoClear=d,o.autoClearColor=h,o.autoClearDepth=m,o.autoClearStencil=v,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bd,ea(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Bi?this._setSize(e.image.length===0?Bd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ac(e,!1,!1),n=Math.log2(e)-_v;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Av());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/af);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-Mv)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(rf*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tv(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function Av(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function Ev(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function Rv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Hr||m===Wr)if(e.has(h)){let v=e.get(h).texture;return c(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let S=new ia(v.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",l),c(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,v=m===Hr||m===Wr,S=m===Ei||m===Bi;if(v||S){let g=t.get(h),f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new oc(i)),g=v?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return v&&M&&M.height>0||S&&M&&o(M)?(n===null&&(n=new oc(i)),g=v?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function c(h,m){return m===Hr?h.mapping=Ei:m===Wr&&(h.mapping=Bi),h}function o(h){let m=0,v=6;for(let S=0;S<v;S++)h[S]!==void 0&&m++;return m===v}function l(h){let m=h.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&En("WebGLRenderer: "+n+" extension not supported."),s}}}function Pv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function c(v){o(v.target)}function o(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",c),delete s[v.id],a.unregister(v);let S=r.get(v);S&&(e.remove(S),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",c),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(v){let S=v.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function d(v){let S=v.index,g=v.attributes.position,f=0;if(g===void 0)return;let M=S!==null?S.count:g.count-1,A=g.count>=65535?Ls:Is,w=new A(Math.ceil(M/3)*6,1),E=w.array;if(S!==null){let p=S.array;f=S.version;for(let _=0,P=0;_<M;_+=3){let R=p[_+0],D=p[_+1],N=p[_+2];E[P++]=R,E[P++]=D,E[P++]=D,E[P++]=N,E[P++]=N,E[P++]=R}}else{f=g.version;for(let p=0,_=0;p<M;p+=3){let P=p+0,R=p+1,D=p+2;E[_++]=P,E[_++]=R,E[_++]=R,E[_++]=D,E[_++]=D,E[_++]=P}}w.version=f;let b=r.get(v);b&&e.remove(b),r.set(v,w)}function h(v){let S=r.get(v);if(S){let g=v.index;g!==null&&S.version<g.version&&d(v)}else d(v);return r.get(v)}function m(){for(let v in s){let S=s[v].deref();S!==void 0&&o(S)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function Iv(i,e,t){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let S=0;for(let g=0;g<m;g++)S+=h[g];t.update(S,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function Lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dv(i,e,t){let n=new WeakMap,s=new Ve;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==d){let P=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let m=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],f=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],A=0;m===!0&&(A=1),v===!0&&(A=2),S===!0&&(A=3);let w=c.attributes.position.count*A,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*E*4*d),p=new _r(b,w,E,d);p.type=kt,p.needsUpdate=!0;let _=A*4;for(let R=0;R<d;R++){let D=g[R],N=f[R],C=M[R],O=w*E*4*R;for(let B=0;B<D.count;B++){let z=B*_;m===!0&&(s.fromBufferAttribute(D,B),b[O+z+0]=s.x,b[O+z+1]=s.y,b[O+z+2]=s.z,b[O+z+3]=0),v===!0&&(s.fromBufferAttribute(N,B),b[O+z+4]=s.x,b[O+z+5]=s.y,b[O+z+6]=s.z,b[O+z+7]=0),S===!0&&(s.fromBufferAttribute(C,B),b[O+z+8]=s.x,b[O+z+9]=s.y,b[O+z+10]=s.z,b[O+z+11]=C.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Je(w,E)},n.set(c,h),c.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<l.length;S++)m+=l[S];let v=c.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",v),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Nv(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var Fv={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function Uv(i,e,t,n,s,r){let a=new Ot(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new Tt;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Bt(u,d),m=new Qn(-1,1,1,-1,0,1),v=null,S=null,g=!1,f,M=null,A=[],w=!1,E=performance.now();this.setSize=function(b,p){a.setSize(b,p),c!==null&&c.setSize(b,p),o!==null&&o.setSize(b,p);for(let _=0;_<A.length;_++){let P=A[_];P.setSize&&P.setSize(b,p)}},this.setEffects=function(b){A=b,w=A.length>0&&A[0].isRenderPass===!0;let p=a.width,_=a.height;A.length>0&&c===null&&(c=new Ot(p,_,{type:qt,depthBuffer:!1,stencilBuffer:!1}),o=new Ot(p,_,{type:qt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new Rn(p,_),r===!0&&(l.format=ni,l.type=is)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let D=A[R];D.setSize&&D.setSize(p,_),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(b,p){if(g||b.toneMapping===Cn&&A.length===0)return!1;if(M=p,p!==null){let _=p.width,P=p.height;(a.width!==_||a.height!==P)&&this.setSize(_,P)}return w===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=Cn,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=f,g=!0;let p=performance.now(),_=(p-E)/1e3;E=p;let P=a,R=c;for(let D=0;D<A.length;D++){let N=A[D];N.enabled!==!1&&(N.render(b,R,P,_),N.needsSwap!==!1&&(P=R,R=R===c?o:c))}if(v!==b.outputColorSpace||S!==b.toneMapping){v=b.outputColorSpace,S=b.toneMapping,d.defines={},ut.getTransfer(v)===bt&&(d.defines.SRGB_TRANSFER="");let D=Fv[S];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(M),b.render(h,m),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var of=new Ut,cf=new Rn(1,1),lf=new Rr(1),uf=new _r,hf=new to,df=new Er,kd=[],zd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),Kt(t,n)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),Kt(t,n)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),Kt(t,n)}}function Wv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function uc(i){return i.version===0&&(i.compareFunction=Rl,i.needsUpdate=!0),i}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(cf):r=of,t.setTexture2D(e||r,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hf,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(lf):r=df,t.setTextureCube(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uf,s)}function nx(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return kv;case 35666:return zv;case 35674:return Gv;case 35675:return Vv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return qv;case 35668:case 35672:return Xv;case 35669:case 35673:return Kv;case 5125:return jv;case 36294:return Yv;case 36295:return Jv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(i,e){i.uniform1fv(this.addr,e)}function sx(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function rx(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function ax(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function ox(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cx(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lx(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ux(i,e){i.uniform1iv(this.addr,e)}function hx(i,e){i.uniform2iv(this.addr,e)}function dx(i,e){i.uniform3iv(this.addr,e)}function fx(i,e){i.uniform4iv(this.addr,e)}function px(i,e){i.uniform1uiv(this.addr,e)}function mx(i,e){i.uniform2uiv(this.addr,e)}function gx(i,e){i.uniform3uiv(this.addr,e)}function vx(i,e){i.uniform4uiv(this.addr,e)}function xx(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uc(cf):a=of;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function bx(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hf,r[a])}function _x(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uc(lf):a=df;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function yx(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||uf,r[a])}function Mx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Wd(i,e){i.seq.push(e),i.map[e.id]=e}function Sx(i,e,t){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Wd(t,l===void 0?new Vl(c,i,e):new Hl(c,i,e));break}else{let d=t.map[c];d===void 0&&(d=new Wl(c),Wd(t,d)),t=d}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);Sx(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wx=37297,Tx=0;function Ax(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Xd=new et;function Ex(i){ut._getMatrix(Xd,ut.workingColorSpace,i);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(e),c)}else return r}function Rx(i,e){let t=Ex(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[vl]:"AgX",[xl]:"Neutral",[gl]:"Custom"};function Px(i,e){let t=Cx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sc=new Y;function Ix(){ut.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function na(i){return i!==""}function jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Fx,Ux)}function Ux(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ql(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(i){return i.replace(Ox,Bx)}function Bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var kx={[Gr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function zx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Bi]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[hl]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=zx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vx(t),d=Wx(t),h=Lx(t),m=Dx(r),v=s.createProgram(),S,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),g.length>0&&(g+=`
`)):(S=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Cn?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=ql(a),a=jd(a,t),a=Yd(a,t),c=ql(c),c=jd(c,t),c=Yd(c,t),a=Jd(a),c=Jd(c),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=f+S+a,A=f+g+c,w=qd(s,s.VERTEX_SHADER,M),E=qd(s,s.FRAGMENT_SHADER,A);s.attachShader(v,w),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(E)||"",O=D.trim(),B=N.trim(),z=C.trim(),G=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{let j=Kd(s,w,"vertex"),ce=Kd(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+j+`
`+ce)}else O!==""?We("WebGLProgram: Program Info Log:",O):(B===""||z==="")&&($=!1);$&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:B,prefix:S},fragmentShader:{log:z,prefix:g}})}s.deleteShader(w),s.deleteShader(E),p=new Ys(s,v),_=Nx(s,v)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,wx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}var Xx=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kl(e),t.set(e,n)),n}},Kl=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function Kx(i){return i===ki||i===Jr||i===Zr}function jx(i,e,t,n,s,r){let a=new Cs,c=new Xl,o=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return o.add(p),p===0?"uv":`uv${p}`}function v(p,_,P,R,D,N){let C=R.fog,O=D.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=e.get(p.envMap||B,z),$=h[p.type],j=n.precision;p.precision!==null&&(j=n.getMaxPrecision(p.precision),j!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",j,"instead."));let ce=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=ce!==void 0?ce.length:0,he=0;O.morphAttributes.position!==void 0&&(he=1),O.morphAttributes.normal!==void 0&&(he=2),O.morphAttributes.color!==void 0&&(he=3);let Ae,ie,ve,J;if($){let xe=ri[$];Ae=xe.vertexShader,ie=xe.fragmentShader}else{Ae=p.vertexShader,ie=p.fragmentShader;let xe=c.getVertexShaderStage(p),Ne=c.getFragmentShaderStage(p);c.update(p,xe,Ne),ve=xe.id,J=Ne.id}let ue=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,qe=D.isBatchedMesh===!0,Fe=!!p.map,je=!!p.matcap,Ze=!!G,Xe=Ze&&G.isPMREMTexture===!0,ot=!!p.aoMap,st=!!p.lightMap,Mt=!!p.bumpMap&&p.wireframe===!1,ct=!!p.normalMap,It=!!p.displacementMap,Ee=!!p.emissiveMap,be=!!p.metalnessMap,Q=!!p.roughnessMap,le=p.anisotropy>0,I=p.clearcoat>0,ge=p.diffuseRoughness>0,_e=p.dispersion>0,De=p.retroreflectivity>0,pe=p.iridescence>0,U=p.sheen>0,W=p.transmission>0,k=le&&!!p.anisotropyMap,y=I&&!!p.clearcoatMap,x=I&&!!p.clearcoatNormalMap,L=I&&!!p.clearcoatRoughnessMap,q=ge&&!!p.diffuseRoughnessMap,H=pe&&!!p.iridescenceMap,Z=pe&&!!p.iridescenceThicknessMap,se=U&&!!p.sheenColorMap,X=U&&!!p.sheenRoughnessMap,K=!!p.specularMap,ye=!!p.specularColorMap,Te=!!p.specularIntensityMap,F=W&&!!p.transmissionMap,re=W&&!!p.thicknessMap,me=!!p.gradientMap,Se=!!p.alphaMap,Re=p.alphaTest>0,Le=!!p.alphaHash,$e=!!p.extensions,Me=Cn;p.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Me=i.toneMapping);let de=Xe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,fe={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:Ae,fragmentShader:ie,defines:p.defines,customVertexShaderID:ve,customFragmentShaderID:J,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:j,batching:qe,batchingColor:qe&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Fe,matcap:je,envMap:Ze,envMapMode:Ze&&G.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?de.length-1:null,envMapSize:Xe?de[0].width:null,aoMap:ot,lightMap:st,bumpMap:Mt,normalMap:ct,displacementMap:It,emissiveMap:Ee,normalMapObjectSpace:ct&&p.normalMapType===_d,normalMapTangentSpace:ct&&p.normalMapType===ec,packedNormalMap:ct&&p.normalMapType===ec&&Kx(p.normalMap.format),metalnessMap:be,roughnessMap:Q,anisotropy:le,anisotropyMap:k,clearcoat:I,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:L,diffuseRoughness:ge,diffuseRoughnessMap:q,dispersion:_e,retroreflection:De,iridescence:pe,iridescenceMap:H,iridescenceThicknessMap:Z,sheen:U,sheenColorMap:se,sheenRoughnessMap:X,specularMap:K,specularColorMap:ye,specularIntensityMap:Te,transmission:W,transmissionMap:F,thicknessMap:re,gradientMap:me,opaque:p.transparent===!1&&p.blending===Ws&&p.alphaToCoverage===!1,alphaMap:Se,alphaTest:Re,alphaHash:Le,combine:p.combine,mapUv:Fe&&m(p.map.channel),aoMapUv:ot&&m(p.aoMap.channel),lightMapUv:st&&m(p.lightMap.channel),bumpMapUv:Mt&&m(p.bumpMap.channel),normalMapUv:ct&&m(p.normalMap.channel),displacementMapUv:It&&m(p.displacementMap.channel),emissiveMapUv:Ee&&m(p.emissiveMap.channel),metalnessMapUv:be&&m(p.metalnessMap.channel),roughnessMapUv:Q&&m(p.roughnessMap.channel),anisotropyMapUv:k&&m(p.anisotropyMap.channel),clearcoatMapUv:y&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:H&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:se&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(p.sheenRoughnessMap.channel),specularMapUv:K&&m(p.specularMap.channel),specularColorMapUv:ye&&m(p.specularColorMap.channel),specularIntensityMapUv:Te&&m(p.specularIntensityMap.channel),transmissionMapUv:F&&m(p.transmissionMap.channel),thicknessMapUv:re&&m(p.thicknessMap.channel),alphaMapUv:Se&&m(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ct||le),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Fe||Se),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Fe&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===bt,decodeVideoTextureEmissive:Ee&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===bt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===At,flipSided:p.side===pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return fe.vertexUv1s=o.has(1),fe.vertexUv2s=o.has(2),fe.vertexUv3s=o.has(3),o.clear(),fe}function S(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)_.push(P),_.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(g(_,p),f(_,p)),_.push(p.customProgramCacheKey),_.join()}function g(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function f(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let _=h[p.type],P;if(_){let R=ri[_];P=Ld.clone(R.uniforms)}else P=p.uniforms;return P}function A(p,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new qx(i,_,p,s),l.push(P),u.set(_,P)),P}function w(p){if(--p.usedTimes===0){let _=l.indexOf(p);l[_]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){c.remove(p)}function b(){c.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:b}}function Yx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function c(h,m,v,S,g,f){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:m,material:v,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:f},i[e]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=v,M.materialVariant=a(h),M.groupOrder=S,M.renderOrder=h.renderOrder,M.z=g,M.group=f),e++,M}function o(h,m,v,S,g,f,M){M.reversedDepth===!0&&(g=-g);let A=c(h,m,v,S,g,f);v.transmission>0?n.push(A):v.transparent===!0?s.push(A):t.push(A)}function l(h,m,v,S,g,f){let M=c(h,m,v,S,g,f);v.transmission>0?n.unshift(M):v.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,m){t.length>1&&t.sort(h||Jx),n.length>1&&n.sort(m||$d),s.length>1&&s.sort(m||$d)}function d(){for(let h=e,m=i.length;h<m;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:u}}function Zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qd,i.set(n,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new it};break;case"SpotLight":t={position:new Y,direction:new Y,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var eb=0;function tb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nb(i){let e=new $x,t=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Be,a=new Be;function c(l){let u=0,d=0,h=0,m=0,v=0,S=0,g=0,f=0,M=0,A=0,w=0,E=0,b=0,p=0,_=0,P=0;l.sort(tb);for(let D=0,N=l.length;D<N;D++){let C=l[D],O=C.color,B=C.intensity,z=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ki?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=O.r*B,d+=O.g*B,h+=O.b*B;else if(C.isSunLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,ce=t.get(C);ce.shadowIntensity=j.intensity,ce.shadowBias=j.bias,ce.shadowNormalBias=j.normalBias,ce.shadowRadius=j.radius,ce.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[v]=ce,n.sunShadowMap[v]=G;let te=j.getViewportCount();for(let he=0;he<te;he++)n.sunShadowMatrix[S+he]=j.getMatrix(he),n.sunShadowCascade[S+he]=j._cascadeData[he];S+=te,v++}n.sun[m]=$,m++}else if(C.isDirectionalLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,ce=t.get(C);ce.shadowIntensity=j.intensity,ce.shadowBias=j.bias,ce.shadowNormalBias=j.normalBias,ce.shadowRadius=j.radius,ce.shadowMapSize=j.mapSize,n.directionalShadow[g]=ce,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=C.shadow.matrix,E++}n.directional[g]=$,g++}else if(C.isSpotLight){let $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(O).multiplyScalar(B),$.distance=z,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[M]=$;let j=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,j.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[M]=j.matrix,C.castShadow){let ce=t.get(C);ce.shadowIntensity=j.intensity,ce.shadowBias=j.bias,ce.shadowNormalBias=j.normalBias,ce.shadowRadius=j.radius,ce.shadowMapSize=j.mapSize,n.spotShadow[M]=ce,n.spotShadowMap[M]=G,p++}M++}else if(C.isRectAreaLight){let $=e.get(C);$.color.copy(O).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=$,A++}else if(C.isPointLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let j=C.shadow,ce=t.get(C);ce.shadowIntensity=j.intensity,ce.shadowBias=j.bias,ce.shadowNormalBias=j.normalBias,ce.shadowRadius=j.radius,ce.shadowMapSize=j.mapSize,ce.shadowCameraNear=j.camera.near,ce.shadowCameraFar=j.camera.far,n.pointShadow[f]=ce,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=C.shadow.matrix,b++}n.point[f]=$,f++}else if(C.isHemisphereLight){let $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[w]=$,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==m||R.directionalLength!==g||R.pointLength!==f||R.spotLength!==M||R.rectAreaLength!==A||R.hemiLength!==w||R.numSunShadows!==v||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==p||R.numSpotMaps!==_)&&(n.sun.length=m,n.directional.length=g,n.spot.length=M,n.rectArea.length=A,n.point.length=f,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,R.sunLength=m,R.directionalLength=g,R.pointLength=f,R.spotLength=M,R.rectAreaLength=A,R.hemiLength=w,R.numSunShadows=v,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=p,R.numSpotMaps=_,n.version=eb++)}function o(l,u){let d=0,h=0,m=0,v=0,S=0,g=0,f=u.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let w=l[M];if(w.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),h++}else if(w.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),v++}else if(w.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),m++}else if(w.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:c,setupView:o,state:n}}function ef(i){let e=new nb(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){n.push(d)}function o(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function ib(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new ef(i),e.set(s,[c])):r>=a.length?(c=new ef(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`,ab=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ob=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],tf=new Be,ta=new Y,zl=new Y;function cb(i,e,t){let n=new Jn,s=new Je,r=new Je,a=new Ve,c=new ao,o=new oo,l={},u=t.maxTextureSize,d={[ti]:pn,[pn]:ti,[At]:At},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new Tt;v.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Bt(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let f=this.type;this.render=function(b,p,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Zh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ts),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=f!==this.type;C&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=b.length;O<B;O++){let z=b[O],G=z.shadow;if(G===void 0){We("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||C===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hs){if(z.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ot(s.x,s.y,{format:ki,type:qt,minFilter:_t,magFilter:_t,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new Rn(s.x,s.y,kt),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=Kn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=St,G.map.depthTexture.magFilter=St}else z.isPointLight?(G.map=new ia(s.x),G.map.depthTexture=new Rr(s.x,_n)):(G.map=new Ot(s.x,s.y),G.map.depthTexture=new Rn(s.x,s.y,_n)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=Kn,this.type===Gr?(G.map.depthTexture.compareFunction=j?El:Qr,G.map.depthTexture.minFilter=_t,G.map.depthTexture.magFilter=_t):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=St,G.map.depthTexture.magFilter=St);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ce=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,_);let te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let he=0;he<ce;he++){let Ae=G.getCamera(he);if(z.isPointLight){let ie=G.camera,ve=G.matrix,J=z.distance||ie.far;J!==ie.far&&(ie.far=J,ie.updateProjectionMatrix()),ta.setFromMatrixPosition(z.matrixWorld),ie.position.copy(ta),zl.copy(ie.position),zl.add(ab[he]),ie.up.copy(ob[he]),ie.lookAt(zl),ie.updateMatrixWorld(),ve.makeTranslation(-ta.x,-ta.y,-ta.z),tf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),G._frustum.setFromProjectionMatrix(tf,ie.coordinateSystem,ie.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,he),i.clear();else{he===0&&(i.setRenderTarget(G.map),i.clear());let ie=G.getViewport(he);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),N.viewport(a)}n=G.getFrustum(he),w(p,_,Ae,z,te,this.type)}G.isPointLightShadow!==!0&&this.type===Hs&&M(G,_),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,D)};function M(b,p){let _=e.update(S);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ot(s.x,s.y,{format:ki,type:qt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,_,h,S,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,_,m,S,null)}function A(b,p,_,P){let R=null,D=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=_.isPointLight===!0?o:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=R.uuid,C=p.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let B=O[C];B===void 0&&(B=R.clone(),O[C]=B,p.addEventListener("dispose",E)),R=B}if(R.visible=p.visible,R.wireframe=p.wireframe,P===Hs?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=_}return R}function w(b,p,_,P,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Hs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let O=e.update(b),B=b.material;if(Array.isArray(B)){let z=O.groups;for(let G=0,$=z.length;G<$;G++){let j=z[G],ce=B[j.materialIndex];if(ce&&ce.visible){let te=A(b,ce,P,D);b.onBeforeShadow(i,b,p,_,O,te,j),i.renderBufferDirect(_,null,O,te,b,j),b.onAfterShadow(i,b,p,_,O,te,j)}}}else if(B.visible){let z=A(b,B,P,D);b.onBeforeShadow(i,b,p,_,O,z,null),i.renderBufferDirect(_,null,O,z,b,null),b.onAfterShadow(i,b,p,_,O,z,null)}}let C=b.children;for(let O=0,B=C.length;O<B;O++)w(C[O],p,_,P,R,D)}function E(b){b.target.removeEventListener("dispose",E);for(let _ in l){let P=l[_],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function lb(i,e){function t(){let F=!1,re=new Ve,me=null,Se=new Ve(0,0,0,0);return{setMask:function(Re){me!==Re&&!F&&(i.colorMask(Re,Re,Re,Re),me=Re)},setLocked:function(Re){F=Re},setClear:function(Re,Le,$e,Me,de){de===!0&&(Re*=Me,Le*=Me,$e*=Me),re.set(Re,Le,$e,Me),Se.equals(re)===!1&&(i.clearColor(Re,Le,$e,Me),Se.copy(re))},reset:function(){F=!1,me=null,Se.set(-1,0,0,0)}}}function n(){let F=!1,re=!1,me=null,Se=null,Re=null;return{setReversed:function(Le){if(re!==Le){let $e=e.get("EXT_clip_control");Le?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),re=Le;let Me=Re;Re=null,this.setClear(Me)}},getReversed:function(){return re},setTest:function(Le){Le?ae(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Le){me!==Le&&!F&&(i.depthMask(Le),me=Le)},setFunc:function(Le){if(re&&(Le=Pd[Le]),Se!==Le){switch(Le){case Xa:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Le}},setLocked:function(Le){F=Le},setClear:function(Le){Re!==Le&&(Re=Le,re&&(Le=1-Le),i.clearDepth(Le))},reset:function(){F=!1,me=null,Se=null,Re=null,re=!1}}}function s(){let F=!1,re=null,me=null,Se=null,Re=null,Le=null,$e=null,Me=null,de=null;return{setTest:function(fe){F||(fe?ae(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(fe){re!==fe&&!F&&(i.stencilMask(fe),re=fe)},setFunc:function(fe,xe,Ne){(me!==fe||Se!==xe||Re!==Ne)&&(i.stencilFunc(fe,xe,Ne),me=fe,Se=xe,Re=Ne)},setOp:function(fe,xe,Ne){(Le!==fe||$e!==xe||Me!==Ne)&&(i.stencilOp(fe,xe,Ne),Le=fe,$e=xe,Me=Ne)},setLocked:function(fe){F=fe},setClear:function(fe){de!==fe&&(i.clearStencil(fe),de=fe)},reset:function(){F=!1,re=null,me=null,Se=null,Re=null,Le=null,$e=null,Me=null,de=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},d={},h={},m=new WeakMap,v=[],S=null,g=!1,f=null,M=null,A=null,w=null,E=null,b=null,p=null,_=new it(0,0,0),P=0,R=!1,D=null,N=null,C=null,O=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=$>=2);let ce=null,te={},he=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),ie=new Ve().fromArray(he),ve=new Ve().fromArray(Ae);function J(F,re,me,Se){let Re=new Uint8Array(4),Le=i.createTexture();i.bindTexture(F,Le),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<me;$e++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(re+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Le}let ue={};ue[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Fi),ct(!1),It(rl),ae(i.CULL_FACE),st(ts);function ae(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Ie(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function qe(F,re){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===re&&h[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),h[i.DRAW_FRAMEBUFFER]=re,h[i.READ_FRAMEBUFFER]=re,!0):h[F]===re?!1:(i.bindFramebuffer(F,re),h[F]=re,!0)}function Fe(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function je(F,re){let me=v,Se=!1;if(F){me=m.get(re),me===void 0&&(me=[],m.set(re,me));let Re=F.textures;if(me.length!==Re.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,$e=Re.length;Le<$e;Le++)me[Le]=i.COLOR_ATTACHMENT0+Le;me.length=Re.length,Se=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Se=!0);Se&&i.drawBuffers(me)}function Ze(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let Xe={[ns]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};Xe[ed]=i.MIN,Xe[td]=i.MAX;let ot={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function st(F,re,me,Se,Re,Le,$e,Me,de,fe){if(F===ts){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(ae(i.BLEND),g=!0),F!==Vr){if(F!==f||fe!==R){if((M!==ns||E!==ns)&&(i.blendEquation(i.FUNC_ADD),M=ns,E=ns),fe)switch(F){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}A=null,w=null,b=null,p=null,_.set(0,0,0),P=0,f=F,R=fe}return}Re=Re||re,Le=Le||me,$e=$e||Se,(re!==M||Re!==E)&&(i.blendEquationSeparate(Xe[re],Xe[Re]),M=re,E=Re),(me!==A||Se!==w||Le!==b||$e!==p)&&(i.blendFuncSeparate(ot[me],ot[Se],ot[Le],ot[$e]),A=me,w=Se,b=Le,p=$e),(Me.equals(_)===!1||de!==P)&&(i.blendColor(Me.r,Me.g,Me.b,de),_.copy(Me),P=de),f=F,R=!1}function Mt(F,re){F.side===At?Ie(i.CULL_FACE):ae(i.CULL_FACE);let me=F.side===pn;re&&(me=!me),ct(me),F.blending===Ws&&F.transparent===!1?st(ts):st(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;c.setTest(Se),Se&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){D!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),D=F)}function It(F){F!==Yh?(ae(i.CULL_FACE),F!==N&&(F===rl?i.cullFace(i.BACK):F===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),N=F}function Ee(F){F!==C&&(G&&i.lineWidth(F),C=F)}function be(F,re,me){F?(ae(i.POLYGON_OFFSET_FILL),(O!==re||B!==me)&&(O=re,B=me,a.getReversed()&&(re=-re,me=-me),i.polygonOffset(re,me))):Ie(i.POLYGON_OFFSET_FILL)}function Q(F){F?ae(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function le(F){F===void 0&&(F=i.TEXTURE0+z-1),ce!==F&&(i.activeTexture(F),ce=F)}function I(F,re,me){me===void 0&&(ce===null?me=i.TEXTURE0+z-1:me=ce);let Se=te[me];Se===void 0&&(Se={type:void 0,texture:void 0},te[me]=Se),(Se.type!==F||Se.texture!==re)&&(ce!==me&&(i.activeTexture(me),ce=me),i.bindTexture(F,re||ue[F]),Se.type=F,Se.texture=re)}function ge(){let F=te[ce];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function pe(){try{i.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function U(){try{i.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function k(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function y(){try{i.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function x(){try{i.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function L(){try{i.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function q(){try{i.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function H(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function Z(F,re){d[F]!==re&&(i.pixelStorei(F,re),d[F]=re)}function se(F){ie.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ie.copy(F))}function X(F){ve.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function K(F,re){let me=l.get(re);me===void 0&&(me=new WeakMap,l.set(re,me));let Se=me.get(F);Se===void 0&&(Se=i.getUniformBlockIndex(re,F.name),i.uniformBlockBinding(re,Se,Se),me.set(F,Se))}function ye(F,re,me){let Re=l.get(re).get(F);o[Re]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,me),o[Re]=me)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ce=null,te={},h={},o={},m=new WeakMap,v=[],S=null,g=!1,f=null,M=null,A=null,w=null,E=null,b=null,p=null,_=new it(0,0,0),P=0,R=!1,D=null,N=null,C=null,O=null,B=null,ie.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:ae,disable:Ie,bindFramebuffer:qe,getBoundFramebuffer:Fe,drawBuffers:je,useProgram:Ze,setBlending:st,setMaterial:Mt,setFlipSided:ct,setCullFace:It,setLineWidth:Ee,setPolygonOffset:be,setScissorTest:Q,activeTexture:le,bindTexture:I,unbindTexture:ge,compressedTexImage2D:_e,compressedTexImage3D:De,texImage2D:L,texImage3D:q,pixelStorei:Z,getParameter:H,updateUBOMapping:K,uniformBlockBinding:ye,texStorage2D:y,texStorage3D:x,texSubImage2D:pe,texSubImage3D:U,compressedTexSubImage2D:W,compressedTexSubImage3D:k,scissor:se,viewport:X,reset:Te}}function ub(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,d=new Set,h,m=new WeakMap,v=new Set,S=new FinalizationRegistry(y=>v.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(y,x){return g?new OffscreenCanvas(y,x):As("canvas")}function M(y,x,L){let q=1,H=k(y);if((H.width>L||H.height>L)&&(q=L/Math.max(H.width,H.height)),q<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let Z=Math.floor(q*H.width),se=Math.floor(q*H.height);h===void 0&&(h=f(Z,se));let X=x?f(Z,se):h;return X.width=Z,X.height=se,X.getContext("2d").drawImage(y,0,0,Z,se),We("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+Z+"x"+se+")."),X}else return"data"in y&&We("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),y;return y}function A(y){return y.type===kt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function w(y){i.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,x,L,q,H,Z=!1){if(y!==null){if(i[y]!==void 0)return i[y];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let se;q&&(se=e.get("EXT_texture_norm16"),se||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(L===i.FLOAT&&(X=i.R32F),L===i.HALF_FLOAT&&(X=i.R16F),L===i.UNSIGNED_BYTE&&(X=i.R8),L===i.UNSIGNED_SHORT&&se&&(X=se.R16_EXT),L===i.SHORT&&se&&(X=se.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.R8UI),L===i.UNSIGNED_SHORT&&(X=i.R16UI),L===i.UNSIGNED_INT&&(X=i.R32UI),L===i.BYTE&&(X=i.R8I),L===i.SHORT&&(X=i.R16I),L===i.INT&&(X=i.R32I)),x===i.RG&&(L===i.FLOAT&&(X=i.RG32F),L===i.HALF_FLOAT&&(X=i.RG16F),L===i.UNSIGNED_BYTE&&(X=i.RG8),L===i.UNSIGNED_SHORT&&se&&(X=se.RG16_EXT),L===i.SHORT&&se&&(X=se.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RG8UI),L===i.UNSIGNED_SHORT&&(X=i.RG16UI),L===i.UNSIGNED_INT&&(X=i.RG32UI),L===i.BYTE&&(X=i.RG8I),L===i.SHORT&&(X=i.RG16I),L===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGB8UI),L===i.UNSIGNED_SHORT&&(X=i.RGB16UI),L===i.UNSIGNED_INT&&(X=i.RGB32UI),L===i.BYTE&&(X=i.RGB8I),L===i.SHORT&&(X=i.RGB16I),L===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),L===i.UNSIGNED_INT&&(X=i.RGBA32UI),L===i.BYTE&&(X=i.RGBA8I),L===i.SHORT&&(X=i.RGBA16I),L===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&se&&(X=se.RGB16_EXT),L===i.SHORT&&se&&(X=se.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let K=Z?xr:ut.getTransfer(H);L===i.FLOAT&&(X=i.RGBA32F),L===i.HALF_FLOAT&&(X=i.RGBA16F),L===i.UNSIGNED_BYTE&&(X=K===bt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&se&&(X=se.RGBA16_EXT),L===i.SHORT&&se&&(X=se.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function p(y,x){let L;return y?x===null||x===_n||x===is?L=i.DEPTH24_STENCIL8:x===kt?L=i.DEPTH32F_STENCIL8:x===Xs&&(L=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===_n||x===is?L=i.DEPTH_COMPONENT24:x===kt?L=i.DEPTH_COMPONENT32F:x===Xs&&(L=i.DEPTH_COMPONENT16),L}function _(y,x){return A(y)===!0||y.isFramebufferTexture&&y.minFilter!==St&&y.minFilter!==_t?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function P(y){let x=new WeakRef(y);n.get(y).__ref=x,v.add(x),S.register(y,x,x)}function R(y){let x=n.get(y).__ref;x!==void 0&&(v.delete(x),S.unregister(x))}function D(y){C(y.target)}function N(y){O(y.target)}function C(y){y.removeEventListener("dispose",D),R(y),z(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function O(y){y.removeEventListener("dispose",N),R(y),$(y)}function B(){for(let y of v){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):C(x))}v.clear(),d.clear()}function z(y){let x=n.get(y);if(x.__webglInit===void 0)return;let L=y.source,q=m.get(L);if(q){let H=q[x.__cacheKey];H.usedTimes--,H.usedTimes===0&&G(y),Object.keys(q).length===0&&m.delete(L)}n.remove(y)}function G(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let L=y.source,q=m.get(L);delete q[x.__cacheKey],a.memory.textures--}function $(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let L=y.depthTexture;if(L&&L.renderTarget===y&&C(L),y.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let Z=0;Z<x.__webglFramebuffer[H].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[H][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let q=y.textures;for(let H=0,Z=q.length;H<Z;H++){let se=n.get(q[H]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(q[H])}n.remove(y)}let j=0;function ce(){j=0}function te(){return j}function he(y){j=y}function Ae(){let y=j;return y>=s.maxTextures&&We("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,y}function ie(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function ve(y,x){let L=n.get(y);if(y.isVideoTexture&&U(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&L.__version!==y.version){let q=y.image;if(q===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{st(L,y,x);return}}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function J(y,x){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){st(L,y,x);return}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function ue(y,x){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){st(L,y,x);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function ae(y,x){let L=n.get(y);if(y.version>0&&L.__version!==y.version){Mt(L,y,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let Ie={[gn]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[ws]:i.MIRRORED_REPEAT},qe={[St]:i.NEAREST,[qs]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},Fe={[Md]:i.NEVER,[Rl]:i.ALWAYS,[Sd]:i.LESS,[Qr]:i.LEQUAL,[wd]:i.EQUAL,[El]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function je(y,x){let L=x.magFilter,q=x.minFilter;if(x.type===kt&&x.format!==Kn&&x.format!==ni&&e.has("OES_texture_float_linear")===!1&&((L!==St||q!==St&&q!==qs)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=St,q=q!==St&&q!==_t&&x.mipmaps.length>0?qs:St),i.texParameteri(y,i.TEXTURE_WRAP_S,Ie[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ie[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ie[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,qe[L]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,qe[q]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Fe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===St||x.minFilter!==qr&&x.minFilter!==bn||x.type===kt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ze(y,x){let L=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",D),P(x));let q=x.source,H=m.get(q);H===void 0&&(H={},m.set(q,H));let Z=ie(x);if(Z!==y.__cacheKey){H[Z]===void 0&&(H[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),H[Z].usedTimes++;let se=H[y.__cacheKey];se!==void 0&&(H[y.__cacheKey].usedTimes--,se.usedTimes===0&&G(x)),y.__cacheKey=Z,y.__webglTexture=H[Z].texture}return L}function Xe(y,x,L){return Math.floor(Math.floor(y/L)/x)}function ot(y,x,L,q){let Z=y.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,q,x.data);else{Z.sort((Te,F)=>Te.start-F.start);let se=0;for(let Te=1;Te<Z.length;Te++){let F=Z[se],re=Z[Te],me=F.start+F.count,Se=Xe(re.start,x.width,4),Re=Xe(F.start,x.width,4);re.start<=me+1&&Se===Re&&Xe(re.start+re.count-1,x.width,4)===Se?F.count=Math.max(F.count,re.start+re.count-F.start):(++se,Z[se]=re)}Z.length=se+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Te=0,F=Z.length;Te<F;Te++){let re=Z[Te],me=Math.floor(re.start/4),Se=Math.ceil(re.count/4),Re=me%x.width,Le=Math.floor(me/x.width),$e=Se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Re,Le,$e,Me,L,q,x.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function st(y,x,L){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let H=Ze(y,x),Z=x.source;t.bindTexture(q,y.__webglTexture,i.TEXTURE0+L);let se=n.get(Z);if(Z.version!==se.__version||H===!0){if(t.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let Me=ut.getPrimaries(ut.workingColorSpace),de=x.colorSpace===mn?null:ut.getPrimaries(x.colorSpace),fe=x.colorSpace===mn||Me===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=M(x.image,!1,s.maxTextureSize);K=W(x,K);let ye=r.convert(x.format,x.colorSpace),Te=r.convert(x.type),F=b(x.internalFormat,ye,Te,x.normalized,x.colorSpace,x.isVideoTexture);je(q,x);let re,me=x.mipmaps,Se=x.isVideoTexture!==!0,Re=se.__version===void 0||H===!0,Le=Z.dataReady,$e=_(x,K);if(x.isDepthTexture)F=p(x.format===ni,x.type),Re&&(Se?t.texStorage2D(i.TEXTURE_2D,1,F,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,F,K.width,K.height,0,ye,Te,null));else if(x.isDataTexture)if(me.length>0){Se&&Re&&t.texStorage2D(i.TEXTURE_2D,$e,F,me[0].width,me[0].height);for(let Me=0,de=me.length;Me<de;Me++)re=me[Me],Se?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,ye,Te,re.data):t.texImage2D(i.TEXTURE_2D,Me,F,re.width,re.height,0,ye,Te,re.data);x.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(i.TEXTURE_2D,$e,F,K.width,K.height),Le&&ot(x,K,ye,Te)):t.texImage2D(i.TEXTURE_2D,0,F,K.width,K.height,0,ye,Te,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,F,me[0].width,me[0].height,K.depth);for(let Me=0,de=me.length;Me<de;Me++)if(re=me[Me],x.format!==on)if(ye!==null)if(Se){if(Le)if(x.layerUpdates.size>0){let fe=Bl(re.width,re.height,x.format,x.type);for(let xe of x.layerUpdates){let Ne=re.data.subarray(xe*fe/re.data.BYTES_PER_ELEMENT,(xe+1)*fe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,xe,re.width,re.height,1,ye,Ne)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,K.depth,ye,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,F,re.width,re.height,K.depth,0,re.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,K.depth,ye,Te,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,F,re.width,re.height,K.depth,0,ye,Te,re.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Se&&Re&&t.texStorage2D(i.TEXTURE_2D,$e,F,me[0].width,me[0].height);for(let Me=0,de=me.length;Me<de;Me++)re=me[Me],x.format!==on?ye!==null?Se?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,ye,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,F,re.width,re.height,0,re.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,ye,Te,re.data):t.texImage2D(i.TEXTURE_2D,Me,F,re.width,re.height,0,ye,Te,re.data)}else if(x.isDataArrayTexture)if(Se){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,F,K.width,K.height,K.depth),Le)if(x.layerUpdates.size>0){let Me=Bl(K.width,K.height,x.format,x.type);for(let de of x.layerUpdates){let fe=K.data.subarray(de*Me/K.data.BYTES_PER_ELEMENT,(de+1)*Me/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,K.width,K.height,1,ye,Te,fe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ye,Te,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,K.width,K.height,K.depth,0,ye,Te,K.data);else if(x.isData3DTexture)Se?(Re&&t.texStorage3D(i.TEXTURE_3D,$e,F,K.width,K.height,K.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ye,Te,K.data)):t.texImage3D(i.TEXTURE_3D,0,F,K.width,K.height,K.depth,0,ye,Te,K.data);else if(x.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(i.TEXTURE_2D,$e,F,K.width,K.height);else{let Me=K.width,de=K.height;for(let fe=0;fe<$e;fe++)t.texImage2D(i.TEXTURE_2D,fe,F,Me,de,0,ye,Te,null),Me>>=1,de>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==Me){Me.appendChild(K),d.add(x),Me.onpaint=Ne=>{let tt=Ne.changedElements;for(let vt of d)tt.includes(vt.image)&&(vt.needsUpdate=!0)},Me.requestPaint();return}let de;try{de=Me.getElementImageDefaultSize(K)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;Me.requestPaint();return}let fe=Math.ceil(de.width),xe=Math.ceil(de.height);if(fe===0||xe===0)return;(Re||y.__width!==fe||y.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,fe,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=fe,y.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:fe,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(Se&&Re){let Me=k(me[0]);t.texStorage2D(i.TEXTURE_2D,$e,F,Me.width,Me.height)}for(let Me=0,de=me.length;Me<de;Me++)re=me[Me],Se?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ye,Te,re):t.texImage2D(i.TEXTURE_2D,Me,F,ye,Te,re);x.generateMipmaps=!1}else if(Se){if(Re){let Me=k(K);t.texStorage2D(i.TEXTURE_2D,$e,F,Me.width,Me.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Te,K)}else t.texImage2D(i.TEXTURE_2D,0,F,ye,Te,K);A(x)&&x.mipmapsAutoUpdate===!0&&w(q),se.__version=Z.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Mt(y,x,L){if(x.image.length!==6)return;let q=Ze(y,x),H=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+L);let Z=n.get(H);if(H.version!==Z.__version||q===!0){t.activeTexture(i.TEXTURE0+L);let se=ut.getPrimaries(ut.workingColorSpace),X=x.colorSpace===mn?null:ut.getPrimaries(x.colorSpace),K=x.colorSpace===mn||se===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,Te=x.image[0]&&x.image[0].isDataTexture,F=[];for(let xe=0;xe<6;xe++)!ye&&!Te?F[xe]=M(x.image[xe],!0,s.maxCubemapSize):F[xe]=Te?x.image[xe].image:x.image[xe],F[xe]=W(x,F[xe]);let re=F[0],me=r.convert(x.format,x.colorSpace),Se=r.convert(x.type),Re=b(x.internalFormat,me,Se,x.normalized,x.colorSpace),Le=x.isVideoTexture!==!0,$e=Z.__version===void 0||q===!0,Me=H.dataReady,de=_(x,re);je(i.TEXTURE_CUBE_MAP,x);let fe;if(x.isDepthTexture){if(Re=p(x.format===ni,x.type),$e)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,re.width,re.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Re,re.width,re.height,0,me,Se,null)}else if(ye){Le&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Re,re.width,re.height);for(let xe=0;xe<6;xe++){fe=F[xe].mipmaps;for(let Ne=0;Ne<fe.length;Ne++){let tt=fe[Ne];x.format!==on?me!==null?Le?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,tt.width,tt.height,me,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,Re,tt.width,tt.height,0,tt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,tt.width,tt.height,me,Se,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,Re,tt.width,tt.height,0,me,Se,tt.data)}}}else{if(fe=x.mipmaps,Le&&$e){fe.length>0&&de++;let xe=k(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Re,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,F[xe].width,F[xe].height,me,Se,F[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Re,F[xe].width,F[xe].height,0,me,Se,F[xe].data);for(let Ne=0;Ne<fe.length;Ne++){let vt=fe[Ne].image[xe].image;Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,vt.width,vt.height,me,Se,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,Re,vt.width,vt.height,0,me,Se,vt.data)}}else{Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me,Se,F[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Re,me,Se,F[xe]);for(let Ne=0;Ne<fe.length;Ne++){let tt=fe[Ne];Le?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,me,Se,tt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,Re,me,Se,tt.image[xe])}}}A(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Z.__version=H.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ct(y,x,L,q,H,Z){let se=r.convert(L.format,L.colorSpace),X=r.convert(L.type),K=b(L.internalFormat,se,X,L.normalized,L.colorSpace),ye=n.get(x),Te=n.get(L);if(Te.__renderTarget=x,!ye.__hasExternalTextures){let F=Math.max(1,x.width>>Z),re=Math.max(1,x.height>>Z);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,Z,K,F,re,x.depth,0,se,X,null):t.texImage2D(H,Z,K,F,re,0,se,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),pe(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,H,Te.__webglTexture,0,De(x)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,H,Te.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(y,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let q=x.depthTexture,H=q&&q.isDepthTexture?q.type:null,Z=p(x.stencilBuffer,H),se=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(x),Z,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,y)}else{let q=x.textures;for(let H=0;H<q.length;H++){let Z=q[H],se=r.convert(Z.format,Z.colorSpace),X=r.convert(Z.type),K=b(Z.internalFormat,se,X,Z.normalized,Z.colorSpace);pe(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(x),K,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(y,x,L){let q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(x.depthTexture);H.__renderTarget=x;let Z=q?x.depthTexture.image[0]:x.depthTexture.image;(!H.__webglTexture||Z.width!==x.width||Z.height!==x.height)&&(Z.width=x.width,Z.height=x.height,x.depthTexture.needsUpdate=!0),q?ae(x.depthTexture,0):ve(x.depthTexture,0);let se=H.__webglTexture,X=De(x),K=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ye=x.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Kn)pe(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,K,se,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ye,K,se,0);else if(x.depthTexture.format===ni)pe(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,K,se,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ye,K,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(y){let x=n.get(y),L=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let q=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let H=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",H)};q.addEventListener("dispose",H),x.__depthDisposeCallback=H}x.__boundDepthTexture=q}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let q=0;q<6;q++)Ee(x.__webglFramebuffer[q],y,q);else y.texture.mipmaps.length>0?Ee(x.__webglFramebuffer[0],y,0):Ee(x.__webglFramebuffer,y,0);else if(L){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),It(x.__webglDepthbuffer[q],y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Z)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),It(x.__webglDepthbuffer,y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(y,x,L){let q=n.get(y);x!==void 0&&ct(q.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&be(y)}function le(y){let x=y.texture,L=n.get(y),q=n.get(x);y.addEventListener("dispose",N),P(y);let H=y.textures,Z=y.isWebGLCubeRenderTarget===!0,se=H.length>1;if(se||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,a.memory.textures++),Z){L.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){L.__webglFramebuffer[X]=[];for(let K=0;K<x.mipmaps.length;K++)L.__webglFramebuffer[X][K]=i.createFramebuffer()}else L.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){L.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)L.__webglFramebuffer[X]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(se)for(let X=0,K=H.length;X<K;X++){let ye=n.get(H[X]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&pe(y)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let X=0;X<H.length;X++){let K=H[X];L.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[X]);let ye=r.convert(K.format,K.colorSpace),Te=r.convert(K.type),F=b(K.internalFormat,ye,Te,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),re=De(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,F,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,L.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),It(L.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),je(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ct(L.__webglFramebuffer[X][K],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else ct(L.__webglFramebuffer[X],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);A(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(se){for(let X=0,K=H.length;X<K;X++){let ye=H[X],Te=n.get(ye),F=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(F=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Te.__webglTexture),je(F,ye),ct(L.__webglFramebuffer,y,ye,i.COLOR_ATTACHMENT0+X,F,0),A(ye)&&w(F)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,q.__webglTexture),je(X,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)ct(L.__webglFramebuffer[K],y,x,i.COLOR_ATTACHMENT0,X,K);else ct(L.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,X,0);A(x)?w(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&be(y)}function I(y){let x=y.textures;for(let L=0,q=x.length;L<q;L++){let H=x[L];if(A(H)&&H.mipmapsAutoUpdate===!0){let Z=E(y),se=n.get(H).__webglTexture;t.bindTexture(Z,se),w(Z),t.unbindTexture()}}}let ge=[];function _e(y){if(y.samples>0){if(pe(y)===!1){let x=y.textures,L=y.width,q=y.height,H=i.COLOR_BUFFER_BIT,Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(y),X=x.length>1;if(X)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);let Te=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,L,q,0,0,L,q,H,i.NEAREST),o===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+ye),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&ge.push(Z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);let Te=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&o){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function De(y){return Math.min(s.maxSamples,y.samples)}function pe(y){let x=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function U(y){let x=a.render.frame;u.get(y)!==x&&(u.set(y,x),y.update())}function W(y,x){let L=y.colorSpace,q=y.format,H=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||L!==Qt&&L!==mn&&(ut.getTransfer(L)===bt?(q!==on||H!==en)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",L)),x}function k(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=ce,this.getTextureUnits=te,this.setTextureUnits=he,this.setTexture2D=ve,this.setTexture2DArray=J,this.setTexture3D=ue,this.setTextureCube=ae,this.rebindTextures=Q,this.setupRenderTarget=le,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=pe,this.dispose=B}function hb(i,e){function t(n,s=mn){let r,a=ut.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===yl)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===kt)return i.FLOAT;if(n===qt)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Tl)return i.RGB;if(n===on)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Ks)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===Xr||n===Kr||n===jr||n===Yr)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===To||n===Ao||n===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Jr||n===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Co)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===No||n===Fo||n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Go||n===Vo||n===Ho||n===Wo||n===qo||n===Xo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Yo||n===Jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===$o||n===Zr||n===Qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fb=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:db,fragmentShader:fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,d=null,h=null,m=null,v=null,S=typeof XRWebGLBinding<"u",g=new jl,f={},M=t.getContextAttributes(),A=null,w=null,E=[],b=[],p=new Je,_=null,P=null,R=new Wt;R.viewport=new Ve;let D=new Wt;D.viewport=new Ve;let N=[R,D],C=new go,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ve=E[ie];return ve===void 0&&(ve=new Ps,E[ie]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ie){let ve=E[ie];return ve===void 0&&(ve=new Ps,E[ie]=ve),ve.getGripSpace()},this.getHand=function(ie){let ve=E[ie];return ve===void 0&&(ve=new Ps,E[ie]=ve),ve.getHandSpace()};function z(ie){let ve=b.indexOf(ie.inputSource);if(ve===-1)return;let J=E[ve];J!==void 0&&(J.update(ie.inputSource,ie.frame,l||a),J.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let ie=0;ie<E.length;ie++){let ve=b[ie];ve!==null&&(b[ie]=null,E[ie].disconnect(ve))}O=null,B=null,g.reset();for(let ie in f)delete f[ie];if(e.setRenderTarget(A),m=null,h=null,d=null,s=null,w=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),P!==null){let ie=P.camera;ie.fov=P.fov,ie.zoom=P.zoom,ie.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){c=ie,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ue=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=M.stencil?ni:Kn,ue=M.stencil?is:_n);let Ie={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Ot(h.textureWidth,h.textureHeight,{format:on,type:en,depthTexture:new Rn(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Ot(m.framebufferWidth,m.framebufferHeight,{format:on,type:en,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(ie){for(let ve=0;ve<ie.removed.length;ve++){let J=ie.removed[ve],ue=b.indexOf(J);ue>=0&&(b[ue]=null,E[ue].disconnect(J))}for(let ve=0;ve<ie.added.length;ve++){let J=ie.added[ve],ue=b.indexOf(J);if(ue===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=b.length){b.push(J),ue=Ie;break}else if(b[Ie]===null){b[Ie]=J,ue=Ie;break}if(ue===-1)break}let ae=E[ue];ae&&ae.connect(J)}}function j(ie,ve){ve===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ve.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ve=ie.near,J=ie.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(J=g.depthFar)),C.near=D.near=R.near=ve,C.far=D.far=R.far=J,(O!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,B=C.far),C.layers.mask=ie.layers.mask|6,R.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let ue=ie.parent,ae=C.cameras;j(C,ue);for(let Ie=0;Ie<ae.length;Ie++)j(ae[Ie],ue);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&ie.isPerspectiveCamera&&(P={camera:ie,fov:ie.fov,zoom:ie.zoom}),ce(ie,C,ue)};function ce(ie,ve,J){J===null?ie.matrix.copy(ve.matrixWorld):(ie.matrix.copy(J.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ve.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Zi*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&m===null))return o},this.setFoveation=function(ie){o=ie,h!==null&&(h.fixedFoveation=ie),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(ie){return f[ie]};let te=null;function he(ie,ve){if(u=ve.getViewerPose(l||a),v=ve,u!==null){let J=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ue=!1;J.length!==C.cameras.length&&(C.cameras.length=0,ue=!0);for(let Fe=0;Fe<J.length;Fe++){let je=J[Fe],Ze=null;if(m!==null)Ze=m.getViewport(je);else{let ot=d.getViewSubImage(h,je);Ze=ot.viewport,Fe===0&&(e.setRenderTargetTextures(w,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(w))}let Xe=N[Fe];Xe===void 0&&(Xe=new Wt,Xe.layers.enable(Fe),Xe.viewport=new Ve,N[Fe]=Xe),Xe.matrix.fromArray(je.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(je.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Fe===0&&(C.matrix.copy(Xe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ue===!0&&C.cameras.push(Xe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Fe=d.getDepthInformation(J[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(ae&&ae.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Fe=0;Fe<J.length;Fe++){let je=J[Fe].camera;if(je){let Ze=f[je];Ze||(Ze=new Cr,f[je]=Ze);let Xe=d.getCameraImage(je);Ze.sourceTexture=Xe}}}}for(let J=0;J<E.length;J++){let ue=b[J],ae=E[J];ue!==null&&ae!==void 0&&ae.update(ue,ve,l||a)}te&&te(ie,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),v=null}let Ae=new nf;Ae.setAnimationLoop(he),this.setAnimationLoop=function(ie){te=ie},this.dispose=function(){}}},pb=new Be,ff=new et;ff.set(-1,0,0,0,1,0,0,0,1);function mb(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Fl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,M,A,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),h(g,f),f.isMeshPhysicalMaterial&&m(g,f,w)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),S(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&c(g,f)):f.isPointsMaterial?o(g,f,M,A):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=e.get(f),A=M.envMap,w=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ff),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function c(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function o(g,f,M,A){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=A*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,M){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){let M=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gb(i,e,t,n){let s={},r={};function a(M,A){let w=A.program;n.uniformBlockBinding(M,w,s[M.id])}function c(M,A){let w=s[M.id];w===void 0&&(v(M),w=o(M),s[M.id]=w,M.addEventListener("dispose",g));let E=A.program;n.updateUBOMapping(M,E);let b=e.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function o(M){let A=i.createBuffer(),w=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(M){let A=s[M.id],w=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,p=w.length;b<p;b++){let _=w[b];if(Array.isArray(_))for(let P=0,R=_.length;P<R;P++)u(_[P],b,P,E);else u(_,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,w,E){if(h(M,A,w,E)===!0){let b=M.__offset,p=M.value;if(Array.isArray(p)){let _=0;for(let P=0;P<p.length;P++){let R=p[P],D=S(R,!0);d(R,M.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,A,w){typeof M=="number"||typeof M=="boolean"?A[w]=M:M.isMatrix3?(A[w]=M.elements[0],A[w+1]=M.elements[1],A[w+2]=M.elements[2],A[w+3]=0,A[w+4]=M.elements[3],A[w+5]=M.elements[4],A[w+6]=M.elements[5],A[w+7]=0,A[w+8]=M.elements[6],A[w+9]=M.elements[7],A[w+10]=M.elements[8],A[w+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-w),w):M.toArray(A,w)}function h(M,A,w,E){let b=M.value,p=A+"_"+w;if(Array.isArray(b)){E[p]===void 0&&(E[p]=[]);let _=E[p],P=!1;for(let R=0;R<b.length;R++)m(b[R],_,R)===!0&&(P=!0);return P}return m(b,E,p)}function m(M,A,w){if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:ArrayBuffer.isView(M)?A[w]=M.slice():A[w]=M.clone(),!0;{let E=A[w];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function v(M){let A=M.uniforms,w=0,E=16;for(let p=0,_=A.length;p<_;p++){let P=Array.isArray(A[p])?A[p]:[A[p]];for(let R=0,D=P.length;R<D;R++){let N=P[R],C=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(A[p])||Array.isArray(N.value),B=w;for(let G=0,$=C.length;G<$;G++){let j=C[G],ce=S(j,O),te=w%E,he=te%ce.boundary,Ae=te+he;w+=he,Ae!==0&&E-Ae<ce.storage&&(w+=E-Ae),G===0&&(B=w),w+=ce.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((w-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let b=w%E;return b>0&&(w+=E-b),M.__size=w,M.__cache={},this}function S(M,A){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):We("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(M){let A=M.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:c,dispose:f}}var vb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function xb(){return si===null&&(si=new kn(vb,16,16,ki,qt),si.name="DFG_LUT",si.minFilter=_t,si.magFilter=_t,si.wrapS=hn,si.wrapT=hn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var cc=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=en}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let S=m,g=new Set([So,Mo,yo]),f=new Set([en,_n,Xs,is,bo,_o]),M=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,p=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,C=null,O=null,B=null;this._outputColorSpace=Ht;let z=0,G=0,$=null,j=-1,ce=null,te=new Ve,he=new Ve,Ae=null,ie=new it(0),ve=0,J=t.width,ue=t.height,ae=1,Ie=null,qe=null,Fe=new Ve(0,0,J,ue),je=new Ve(0,0,J,ue),Ze=!1,Xe=new Jn,ot=new no,st=!1,Mt=!1,ct=new Be,It=new Y,Ee=new Ve,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function le(){return $===null?ae:1}let I=n;function ge(T,V){return t.getContext(T,V)}let _e,De,pe,U,W,k,y,x,L,q,H,Z,se,X,K,ye,Te,F,re,me,Se,Re,Le;try{let T={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){let V="webgl2";if(I=ge(V,T),I===null)throw ge(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Qe("WebGLRenderer: "+T.message),T}function $e(){_e=new Cv(I),_e.init(),Se=new hb(I,_e),De=new xv(I,_e,e,Se),pe=new lb(I,_e),De.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),C=I.createFramebuffer(),O=I.createFramebuffer(),B=I.createFramebuffer(),U=new Lv(I),W=new Yx,k=new ub(I,_e,pe,W,De,Se,U),y=new Rv(R),x=new Im(I),Re=new gv(I,x),L=new Pv(I,x,U,Re),q=new Nv(I,L,x,Re,U),F=new Dv(I,De,k),K=new bv(W),H=new jx(R,y,_e,De,Re,K),Z=new mb(R,W),se=new Zx,X=new ib(_e),Te=new mv(R,y,pe,q,v,o),ye=new cb(R,q,De),Le=new gb(I,U,De,pe),re=new vv(I,_e,U),me=new Iv(I,_e,U),U.programs=H.programs,R.capabilities=De,R.extensions=_e,R.properties=W,R.renderLists=se,R.shadowMap=ye,R.state=pe,R.info=U}S!==en&&(P=new Uv(S,t.width,t.height,c,s,r));let Me=new Yl(R,I);this.xr=Me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T===void 0||T===ae||(ae=T,this.setSize(J,ue,!1))},this.getSize=function(T){return T.set(J,ue)},this.setSize=function(T,V,oe=!0){if(Me.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,ue=V,t.width=Math.floor(T*ae),t.height=Math.floor(V*ae),oe===!0&&(t.style.width=T+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(J*ae,ue*ae).floor()},this.setDrawingBufferSize=function(T,V,oe){J=T,ue=V,ae=oe,t.width=Math.floor(T*oe),t.height=Math.floor(V*oe),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(S===en){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,V,oe,ee){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,V,oe,ee),pe.viewport(te.copy(Fe).multiplyScalar(le()).round())},this.getScissor=function(T){return T.copy(je)},this.setScissor=function(T,V,oe,ee){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,V,oe,ee),pe.scissor(he.copy(je).multiplyScalar(le()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(T){pe.setScissorTest(Ze=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){qe=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,oe=!0){let ee=0;if(T){let ne=!1;if($!==null){let Ce=$.texture.format;ne=g.has(Ce)}if(ne){let Ce=$.texture.type,ze=f.has(Ce),Pe=Te.getClearColor(),Oe=Te.getClearAlpha(),Ye=Pe.r,rt=Pe.g,pt=Pe.b;ze?(M[0]=Ye,M[1]=rt,M[2]=pt,M[3]=Oe,I.clearBufferuiv(I.COLOR,0,M)):(A[0]=Ye,A[1]=rt,A[2]=pt,A[3]=Oe,I.clearBufferiv(I.COLOR,0,A))}else ee|=I.COLOR_BUFFER_BIT}V&&(ee|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&I.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Te.dispose(),se.dispose(),X.dispose(),k.dispose(),W.dispose(),y.dispose(),q.dispose(),L.dispose(),Re.dispose(),Le.dispose(),H.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",yn),Me.removeEventListener("sessionend",ha),hi.stop()};function de(T){T.preventDefault(),br("WebGLRenderer: Context Lost."),D=!0}function fe(){br("WebGLRenderer: Context Restored."),D=!1;let T=U.autoReset,V=ye.enabled,oe=ye.autoUpdate,ee=ye.needsUpdate,ne=ye.type;$e(),U.autoReset=T,ye.enabled=V,ye.autoUpdate=oe,ye.needsUpdate=ee,ye.type=ne}function xe(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ne(T){let V=T.target;V.removeEventListener("dispose",Ne),tt(V)}function tt(T){vt(T),W.remove(T)}function vt(T){let V=W.get(T).programs;V!==void 0&&(V.forEach(function(oe){H.releaseProgram(oe)}),(T.isShaderMaterial||T.isNodeMaterial)&&H.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,oe,ee,ne,Ce){V===null&&(V=be);let ze=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Pe=yp(T,V,oe,ee,ne);pe.setMaterial(ee,ze);let Oe=oe.index,Ye=1;if(ee.wireframe===!0){if(Oe=L.getWireframeAttribute(oe),Oe===void 0)return;Ye=2}let rt=oe.drawRange,pt=oe.attributes.position,He=rt.start*Ye,ft=(rt.start+rt.count)*Ye;Ce!==null&&(He=Math.max(He,Ce.start*Ye),ft=Math.min(ft,(Ce.start+Ce.count)*Ye)),Oe!==null?(He=Math.max(He,0),ft=Math.min(ft,Oe.count)):pt!=null&&(He=Math.max(He,0),ft=Math.min(ft,pt.count));let Ft=ft-He;if(Ft<0||Ft===1/0)return;Re.setup(ne,ee,Pe,oe,Oe);let Ct,Et=re;if(Oe!==null&&(Ct=x.get(Oe),Et=me,Et.setIndex(Ct)),ne.isMesh)ee.wireframe===!0?(pe.setLineWidth(ee.wireframeLinewidth*le()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(ne.isLine){let tn=ee.linewidth;tn===void 0&&(tn=1),pe.setLineWidth(tn*le()),ne.isLineSegments?Et.setMode(I.LINES):ne.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else ne.isPoints?Et.setMode(I.POINTS):ne.isSprite&&Et.setMode(I.TRIANGLES);if(ne.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Et.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let tn=ne._multiDrawStarts,Ge=ne._multiDrawCounts,ln=ne._multiDrawCount,xt=Oe?x.get(Oe).bytesPerElement:1,Vi=W.get(ee).currentProgram.getUniforms();for(let nn=0;nn<ln;nn++)Vi.setValue(I,"_gl_DrawID",nn),Et.render(tn[nn]/xt,Ge[nn])}else if(ne.isInstancedMesh)Et.renderInstances(He,Ft,ne.count);else if(oe.isInstancedBufferGeometry){let tn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ge=Math.min(oe.instanceCount,tn);Et.renderInstances(He,Ft,Ge)}else Et.render(He,Ft)};function nt(T,V,oe,ee){N!==null&&T.isNodeMaterial&&N.setObject(ee,T),st===!0&&K.setState(T,oe,!1),T.transparent===!0&&T.side===At&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,rr(T,V,ee),T.side=ti,T.needsUpdate=!0,rr(T,V,ee),T.side=At):rr(T,V,ee)}this.compile=function(T,V,oe=null){oe===null&&(oe=T),N!==null&&N.renderStart(T,V,oe),b=X.get(oe),b.init(V),_.push(b),oe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(V.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),T!==oe&&T.traverseVisible(function(ne){ne.isLight&&ne.layers.test(V.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Mt=this.localClippingEnabled,st=K.init(this.clippingPlanes,Mt),st===!0&&K.setGlobalState(this.clippingPlanes,V),N!==null&&ye.render(b.state.shadowsArray,oe,V);let ee=new Set;return T.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ce=ne.material;if(Ce)if(Array.isArray(Ce))for(let ze=0;ze<Ce.length;ze++){let Pe=Ce[ze];nt(Pe,oe,V,ne),ee.add(Pe)}else nt(Ce,oe,V,ne),ee.add(Ce)}),b=_.pop(),N!==null&&N.renderEnd(),ee},this.compileAsync=function(T,V,oe=null){let ee=this.compile(T,V,oe);return new Promise(ne=>{function Ce(){if(ee.forEach(function(ze){let Oe=W.get(ze).currentProgram;(Oe===void 0||Oe.isReady())&&ee.delete(ze)}),ee.size===0){ne(T);return}setTimeout(Ce,10)}_e.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Lt=null;function zt(T){Lt&&Lt(T)}function yn(){hi.stop()}function ha(){hi.start()}let hi=new nf;hi.setAnimationLoop(zt),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(T){Lt=T,Me.setAnimationLoop(T),T===null?hi.stop():hi.start()},Me.addEventListener("sessionstart",yn),Me.addEventListener("sessionend",ha),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(T,V);let oe=Me.enabled===!0&&Me.isPresenting===!0,ee=P!==null&&($===null||oe)&&P.begin(R,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(V),V=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,V,$),b=X.get(T,_.length),b.init(V),b.state.textureUnits=k.getTextureUnits(),_.push(b),ct.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ot.setFromArrayCamera(V):Xe.setFromProjectionMatrix(ct,An,V.reversedDepth),Mt=this.localClippingEnabled,st=K.init(this.clippingPlanes,Mt),E=se.get(T,p.length),E.init(),p.push(E),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();ze!==null&&jt(ze,V,-1/0,R.sortObjects)}jt(T,V,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Ie,qe),Q=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Q&&Te.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),st===!0&&K.beginShadows();let ne=b.state.shadowsArray;if(ye.render(ne,T,V),st===!0&&K.endShadows(),(ee&&P.hasRenderPass())===!1){let ze=E.opaque,Pe=E.transmissive;if(b.setupLights(),V.isArrayCamera){let Oe=V.cameras;if(Pe.length>0)for(let Ye=0,rt=Oe.length;Ye<rt;Ye++){let pt=Oe[Ye];Zu(ze,Pe,T,pt)}Q&&Te.render(T);for(let Ye=0,rt=Oe.length;Ye<rt;Ye++){let pt=Oe[Ye];cs(E,T,pt,pt.viewport)}}else Pe.length>0&&Zu(ze,Pe,T,V),Q&&Te.render(T),cs(E,T,V)}$!==null&&G===0&&(k.updateMultisampleRenderTarget($),k.updateRenderTargetMipmap($)),ee&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,V),Re.resetDefaultState(),j=-1,ce=null,_.pop(),_.length>0?(b=_[_.length-1],k.setTextureUnits(b.state.textureUnits),st===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,N!==null&&N.renderEnd()};function jt(T,V,oe,ee){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)oe=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let ze=V.isArrayCamera?ot:Xe;if(!T.frustumCulled||T.intersectsFrustum(ze)){ee&&Ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);let Pe=q.update(T),Oe=T.material;Oe.visible&&E.push(T,Pe,Oe,oe,Ee.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let ze=V.isArrayCamera?ot:Xe;if(!T.frustumCulled||T.intersectsFrustum(ze)){let Pe=q.update(T),Oe=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ee.copy(T.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ee.copy(Pe.boundingSphere.center)),Ee.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Oe)){let Ye=Pe.groups;for(let rt=0,pt=Ye.length;rt<pt;rt++){let He=Ye[rt],ft=Oe[He.materialIndex];ft&&ft.visible&&E.push(T,Pe,ft,oe,Ee.z,He,V)}}else Oe.visible&&E.push(T,Pe,Oe,oe,Ee.z,null,V)}}}let Ce=T.children;for(let ze=0,Pe=Ce.length;ze<Pe;ze++)jt(Ce[ze],V,oe,ee)}function cs(T,V,oe,ee){let{opaque:ne,transmissive:Ce,transparent:ze}=T;b.setupLightsView(oe),st===!0&&K.setGlobalState(R.clippingPlanes,oe),ee&&pe.viewport(te.copy(ee)),ne.length>0&&da(ne,V,oe),Ce.length>0&&da(Ce,V,oe),ze.length>0&&da(ze,V,oe),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Zu(T,V,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ee.id]===void 0){let He=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ee.id]=new Ot(1,1,{generateMipmaps:!0,type:He?qt:en,minFilter:bn,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ce=b.state.transmissionRenderTarget[ee.id],ze=ee.viewport||te;Ce.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let Pe=R.getRenderTarget(),Oe=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(ie),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),Q&&Te.render(oe);let rt=R.toneMapping;R.toneMapping=Cn;let pt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),b.setupLightsView(ee),st===!0&&K.setGlobalState(R.clippingPlanes,ee),da(T,oe,ee),k.updateMultisampleRenderTarget(Ce),k.updateRenderTargetMipmap(Ce),_e.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ft=0,Ft=V.length;ft<Ft;ft++){let Ct=V[ft],{object:Et,geometry:tn,material:Ge,group:ln}=Ct;if(Ge.side===At&&Et.layers.test(ee.layers)){let xt=Ge.side;Ge.side=pn,Ge.needsUpdate=!0,$u(Et,oe,ee,tn,Ge,ln),Ge.side=xt,Ge.needsUpdate=!0,He=!0}}He===!0&&(k.updateMultisampleRenderTarget(Ce),k.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Pe,Oe,Ye),R.setClearColor(ie,ve),pt!==void 0&&(ee.viewport=pt),R.toneMapping=rt}function da(T,V,oe){let ee=V.isScene===!0?V.overrideMaterial:null;for(let ne=0,Ce=T.length;ne<Ce;ne++){let ze=T[ne],{object:Pe,geometry:Oe,group:Ye}=ze,rt=ze.material;rt.allowOverride===!0&&ee!==null&&(rt=ee),Pe.layers.test(oe.layers)&&$u(Pe,V,oe,Oe,rt,Ye)}}function $u(T,V,oe,ee,ne,Ce){N!==null&&ne.isNodeMaterial&&N.setObject(T,ne),T.onBeforeRender(R,V,oe,ee,ne,Ce),T.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ne.onBeforeRender(R,V,oe,ee,T,Ce),ne.transparent===!0&&ne.side===At&&ne.forceSinglePass===!1?(ne.side=pn,ne.needsUpdate=!0,R.renderBufferDirect(oe,V,ee,ne,T,Ce),ne.side=ti,ne.needsUpdate=!0,R.renderBufferDirect(oe,V,ee,ne,T,Ce),ne.side=At):R.renderBufferDirect(oe,V,ee,ne,T,Ce),T.onAfterRender(R,V,oe,ee,ne,Ce)}function Qu(T){let V=0;for(let oe of T)oe.texture!==null&&V++;return V}function rr(T,V,oe){V.isScene!==!0&&(V=be);let ee=W.get(T),ne=b.state.lights,Ce=b.state.shadowsArray,ze=ne.state.version,Pe=H.getParameters(T,ne.state,Ce,V,oe,b.state.lightProbeGridArray),Oe=H.getProgramCacheKey(Pe),Ye=ee.programs;ee.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,ee.fog=V.fog;let rt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ee.envMap=y.get(T.envMap||ee.environment,rt),ee.envMapRotation=ee.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",Ne),Ye=new Map,ee.programs=Ye,ee.programVariants=new Map);let pt=Ye.get(Oe);if(pt!==void 0){if(ee.currentProgram===pt&&ee.lightsStateVersion===ze)return th(T,Pe),pt}else Pe.uniforms=H.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,oe,Pe),T.onBeforeCompile(Pe,R),pt=H.acquireProgram(Pe,Oe),Ye.set(Oe,pt),ee.uniforms=Pe.uniforms;let He=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=K.uniform),th(T,Pe),ee.needsLights=Sp(T),ee.lightsStateVersion=ze,ee.needsLights&&(He.ambientLightColor.value=ne.state.ambient,He.sunLights.value=ne.state.sun,He.sunLightShadows.value=ne.state.sunShadow,He.directionalLights.value=ne.state.directional,He.directionalLightShadows.value=ne.state.directionalShadow,He.spotLights.value=ne.state.spot,He.spotLightShadows.value=ne.state.spotShadow,He.rectAreaLights.value=ne.state.rectArea,He.ltc_1.value=ne.state.rectAreaLTC1,He.ltc_2.value=ne.state.rectAreaLTC2,He.pointLights.value=ne.state.point,He.pointLightShadows.value=ne.state.pointShadow,He.hemisphereLights.value=ne.state.hemi,He.sunShadowMatrix.value=ne.state.sunShadowMatrix,He.sunShadowCascade.value=ne.state.sunShadowCascade,He.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,He.spotLightMatrix.value=ne.state.spotLightMatrix,He.spotLightMap.value=ne.state.spotLightMap,He.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=Qu(b.state.lightProbeGridArray),ee.currentProgram=pt,ee.uniformsList=null,pt}function _p(T,V,oe,ee,ne){let Ce=W.get(T),ze=Ce.currentProgram.id+","+ee+","+ne,Pe=Ce.programVariants.get(ze);return Pe===void 0?(Pe=rr(T,V,oe),Ce.programVariants.set(ze,Pe)):(Ce.currentProgram=Pe,Ce.uniformsList=null,Ce.outputColorSpace=ee,Ce.toneMapping=ne),Pe}function eh(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function th(T,V){let oe=W.get(T);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function yp(T,V,oe,ee,ne){V.isScene!==!0&&(V=be),k.resetTextureUnits();let Ce=V.fog,ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?V.environment:null,Pe=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ut.workingColorSpace,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ye=y.get(ee.envMap||ze,Oe),rt=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pt=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),He=!!oe.morphAttributes.position,ft=!!oe.morphAttributes.normal,Ft=!!oe.morphAttributes.color,Ct=Cn;ee.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let Et=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,tn=Et!==void 0?Et.length:0,Ge=W.get(ee),ln=b.state.lights;if(st===!0&&(Mt===!0||T!==ce)){let Pt=T===ce&&ee.id===j;K.setState(ee,T,Pt)}let xt=!1,Vi=!1;ee.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==ln.state.version||ne.isBatchedMesh&&Ge.batching===!1||!ne.isBatchedMesh&&Ge.batching===!0||ne.isBatchedMesh&&Ge.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ge.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ge.instancing===!1||!ne.isInstancedMesh&&Ge.instancing===!0||ne.isSkinnedMesh&&Ge.skinning===!1||!ne.isSkinnedMesh&&Ge.skinning===!0||ne.isInstancedMesh&&Ge.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ge.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ge.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ge.instancingMorph===!1&&ne.morphTexture!==null||Ge.envMap!==Ye||ee.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==K.numPlanes||Ge.numIntersection!==K.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==pt||Ge.morphTargets!==He||Ge.morphNormals!==ft||Ge.morphColors!==Ft||Ge.morphTargetsCount!==tn||Ge.numLightProbeGrids!==Qu(b.state.lightProbeGridArray)?xt=!0:(Ge.outputColorSpace!==Pe||Ge.toneMapping!==Ct)&&(Vi=!0):(xt=!0,Ge.__version=ee.version);let nn=Ge.currentProgram;(xt===!0||Vi===!0)&&(nn=Vi===!0?_p(ee,V,ne,Pe,Ct):rr(ee,V,ne),N&&ee.isNodeMaterial&&N.onUpdateProgram(ee,nn,Ge));let fa=!1,Ci=!1,Hi=!1,gt=nn.getUniforms(),Yt=Ge.uniforms;if(pe.useProgram(nn.program)&&(fa=!0,Ci=!0,Hi=!0),ee.id!==j&&(j=ee.id,Ci=!0),fa||ce!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(I,"projectionMatrix",T.projectionMatrix),gt.setValue(I,"viewMatrix",T.matrixWorldInverse);let Vt=gt.map.cameraPosition;Vt!==void 0&&Vt.setValue(I,It.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&gt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&gt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),ce!==T&&(ce=T,Ci=!0,Hi=!0)}if(Ge.needsLights&&(ln.state.sunShadowMap.length>0&&gt.setValue(I,"sunShadowMap",ln.state.sunShadowMap,k),ln.state.directionalShadowMap.length>0&&gt.setValue(I,"directionalShadowMap",ln.state.directionalShadowMap,k),ln.state.spotShadowMap.length>0&&gt.setValue(I,"spotShadowMap",ln.state.spotShadowMap,k),ln.state.pointShadowMap.length>0&&gt.setValue(I,"pointShadowMap",ln.state.pointShadowMap,k)),ne.isSkinnedMesh){gt.setOptional(I,ne,"bindMatrix"),gt.setOptional(I,ne,"bindMatrixInverse");let Pt=ne.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),gt.setValue(I,"boneTexture",Pt.boneTexture,k))}ne.isBatchedMesh&&(gt.setOptional(I,ne,"batchingTexture"),gt.setValue(I,"batchingTexture",ne._matricesTexture,k),gt.setOptional(I,ne,"batchingIdTexture"),gt.setValue(I,"batchingIdTexture",ne._indirectTexture,k),gt.setOptional(I,ne,"batchingColorTexture"),ne._colorsTexture!==null&&gt.setValue(I,"batchingColorTexture",ne._colorsTexture,k));let Ln=oe.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&F.update(ne,oe,nn),(Ci||Ge.receiveShadow!==ne.receiveShadow)&&(Ge.receiveShadow=ne.receiveShadow,gt.setValue(I,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&V.environment!==null&&(Yt.envMapIntensity.value=V.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=xb()),Ci){if(gt.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Mp(Yt,Hi),Ce&&ee.fog===!0&&Z.refreshFogUniforms(Yt,Ce),Z.refreshMaterialUniforms(Yt,ee,ae,ue,b.state.transmissionRenderTarget[T.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Pt=w,Vt=0;for(let Hn of b.state.lightProbeGridArray)Hn.texture!==null&&(Pt.textures[Vt]=Hn.texture,Pt.min[Vt]=Hn.boundingBox.min,Pt.max[Vt]=Hn.boundingBox.max,Pt.resolution[Vt]=Hn.resolution,Pt.intensity[Vt]=Hn.intensity,Vt++);for(let Hn in Pt)Pt[Hn].length=Vt;Yt.probesSH.value=Pt.textures,Yt.probesMin.value=Pt.min,Yt.probesMax.value=Pt.max,Yt.probesResolution.value=Pt.resolution,Yt.probesIntensity.value=Pt.intensity}Ys.upload(I,eh(Ge),Yt,k)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ys.upload(I,eh(Ge),Yt,k),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&gt.setValue(I,"center",ne.center),gt.setValue(I,"modelViewMatrix",ne.modelViewMatrix),gt.setValue(I,"normalMatrix",ne.normalMatrix),gt.setValue(I,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Pt=ee.uniformsGroups;for(let Vt=0,Hn=Pt.length;Vt<Hn;Vt++){let ih=Pt[Vt];Le.update(ih,nn),Le.bind(ih,nn)}}return nn}function Mp(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Sp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,V,oe){let ee=W.get(T);ee.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),W.get(T.texture).__webglTexture=V,W.get(T.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let oe=W.get(T);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,oe=0){$=T,z=V,G=oe;let ee=null,ne=!1,Ce=!1;if(T){let Pe=W.get(T);if(Pe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(I.FRAMEBUFFER,Pe.__webglFramebuffer),te.copy(T.viewport),he.copy(T.scissor),Ae=T.scissorTest,pe.viewport(te),pe.scissor(he),pe.setScissorTest(Ae),j=-1;return}else if(Pe.__webglFramebuffer===void 0)k.setupRenderTarget(T);else if(Pe.__hasExternalTextures)k.rebindTextures(T,W.get(T.texture).__webglTexture,W.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let rt=T.depthTexture;if(Pe.__boundDepthTexture!==rt){if(rt!==null&&W.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ce=!0);let Ye=W.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?ee=Ye[V][oe]:ee=Ye[V],ne=!0):T.samples>0&&k.useMultisampledRTT(T)===!1?ee=W.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?ee=Ye[oe]:ee=Ye,te.copy(T.viewport),he.copy(T.scissor),Ae=T.scissorTest}else te.copy(Fe).multiplyScalar(ae).round(),he.copy(je).multiplyScalar(ae).round(),Ae=Ze;if(oe!==0&&(ee=C),pe.bindFramebuffer(I.FRAMEBUFFER,ee)&&pe.drawBuffers(T,ee),pe.viewport(te),pe.scissor(he),pe.setScissorTest(Ae),ne){let Pe=W.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,oe)}else if(Ce){let Pe=V;for(let Oe=0;Oe<T.textures.length;Oe++){let Ye=W.get(T.textures[Oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Oe,Ye.__webglTexture,oe,Pe)}}else if(T!==null&&oe!==0){let Pe=W.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pe.__webglTexture,oe)}j=-1};function nh(T){let V=W.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=De.textureFormatReadable(T.format),V.__typeReadable=De.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,oe,ee,ne,Ce,ze,Pe=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=W.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Oe=Oe[ze]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let Ye=pe.getBoundFramebuffer(I.READ_FRAMEBUFFER);pe.bindFramebuffer(I.READ_FRAMEBUFFER,Oe);try{let rt=T.textures[Pe],pt=rt.format,He=rt.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe);let ft=nh(rt);if(ft.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-ee&&oe>=0&&oe<=T.height-ne&&I.readPixels(V,oe,ee,ne,Se.convert(pt),Se.convert(He),Ce)}finally{pe.bindFramebuffer(I.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,V,oe,ee,ne,Ce,ze,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=W.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Oe=Oe[ze]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(V>=0&&V<=T.width-ee&&oe>=0&&oe<=T.height-ne){let Ye=pe.getBoundFramebuffer(I.READ_FRAMEBUFFER);pe.bindFramebuffer(I.READ_FRAMEBUFFER,Oe);let rt=T.textures[Pe],pt=rt.format,He=rt.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Pe);let ft=nh(rt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(V,oe,ee,ne,Se.convert(pt),Se.convert(He),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(I.READ_FRAMEBUFFER,Ye);let Ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cd(I,Ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ft),I.deleteSync(Ct),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,oe=0){let ee=Math.pow(2,-oe),ne=Math.floor(T.image.width*ee),Ce=Math.floor(T.image.height*ee),ze=V!==null?V.x:0,Pe=V!==null?V.y:0;k.setTexture2D(T,0),pe.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,oe,0,0,ze,Pe,ne,Ce),pe.unbindTexture()},this.copyTextureToTexture=function(T,V,oe=null,ee=null,ne=0,Ce=0){let ze,Pe,Oe,Ye,rt,pt,He,ft,Ft,Ct=T.isCompressedTexture?T.mipmaps[Ce]:T.image;if(oe!==null)ze=oe.max.x-oe.min.x,Pe=oe.max.y-oe.min.y,Oe=oe.isBox3?oe.max.z-oe.min.z:1,Ye=oe.min.x,rt=oe.min.y,pt=oe.isBox3?oe.min.z:0;else{let gt=Math.pow(2,-ne);ze=Math.floor(T.width*gt),Pe=Math.floor(T.height*gt),T.isDataArrayTexture?Oe=Ct.depth:T.isData3DTexture?Oe=Math.floor(Ct.depth*gt):Oe=1,Ye=0,rt=0,pt=0}ee!==null?(He=ee.x,ft=ee.y,Ft=ee.z):(He=0,ft=0,Ft=0);let Et=Se.convert(V.format),tn=Se.convert(V.type),Ge;V.isData3DTexture?(k.setTexture3D(V,0),Ge=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(k.setTexture2DArray(V,0),Ge=I.TEXTURE_2D_ARRAY):(k.setTexture2D(V,0),Ge=I.TEXTURE_2D),pe.activeTexture(I.TEXTURE0),pe.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let ln=pe.getParameter(I.UNPACK_ROW_LENGTH),xt=pe.getParameter(I.UNPACK_IMAGE_HEIGHT),Vi=pe.getParameter(I.UNPACK_SKIP_PIXELS),nn=pe.getParameter(I.UNPACK_SKIP_ROWS),fa=pe.getParameter(I.UNPACK_SKIP_IMAGES);pe.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),pe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),pe.pixelStorei(I.UNPACK_SKIP_PIXELS,Ye),pe.pixelStorei(I.UNPACK_SKIP_ROWS,rt),pe.pixelStorei(I.UNPACK_SKIP_IMAGES,pt);let Ci=T.isDataArrayTexture||T.isData3DTexture,Hi=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let gt=W.get(T),Yt=W.get(V),Ln=W.get(gt.__renderTarget),Pt=W.get(Yt.__renderTarget);pe.bindFramebuffer(I.READ_FRAMEBUFFER,Ln.__webglFramebuffer),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Vt=0;Vt<Oe;Vt++)Ci&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(T).__webglTexture,ne,pt+Vt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(V).__webglTexture,Ce,Ft+Vt)),I.blitFramebuffer(Ye,rt,Ye+ze,rt+Pe,He,ft,He+ze,ft+Pe,I.DEPTH_BUFFER_BIT,I.NEAREST);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ne!==0||T.isRenderTargetTexture||W.has(T)){let gt=W.get(T),Yt=W.get(V);pe.bindFramebuffer(I.READ_FRAMEBUFFER,O),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,B);for(let Ln=0;Ln<Oe;Ln++)Ci?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.__webglTexture,ne,pt+Ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gt.__webglTexture,ne),Hi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,Ce,Ft+Ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,Ce),ne!==0?I.blitFramebuffer(Ye,rt,Ye+ze,rt+Pe,He,ft,He+ze,ft+Pe,I.COLOR_BUFFER_BIT,I.NEAREST):Hi?I.copyTexSubImage3D(Ge,Ce,He,ft,Ft+Ln,Ye,rt,ze,Pe):I.copyTexSubImage2D(Ge,Ce,He,ft,Ye,rt,ze,Pe);pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Hi?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ge,Ce,He,ft,Ft,ze,Pe,Oe,Et,tn,Ct.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Ge,Ce,He,ft,Ft,Ct.width,Ct.height,Oe,Et,Ct.data):I.texSubImage3D(Ge,Ce,He,ft,Ft,ze,Pe,Oe,Et,tn,Ct):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,He,ft,ze,Pe,Et,tn,Ct.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,He,ft,Ct.width,Ct.height,Et,Ct.data):I.texSubImage2D(I.TEXTURE_2D,Ce,He,ft,ze,Pe,Et,tn,Ct);pe.pixelStorei(I.UNPACK_ROW_LENGTH,ln),pe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt),pe.pixelStorei(I.UNPACK_SKIP_PIXELS,Vi),pe.pixelStorei(I.UNPACK_SKIP_ROWS,nn),pe.pixelStorei(I.UNPACK_SKIP_IMAGES,fa),Ce===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&I.generateMipmap(Ge),pe.unbindTexture()},this.initRenderTarget=function(T){W.get(T).__webglFramebuffer===void 0&&k.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?k.setTextureCube(T,0):T.isData3DTexture?k.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?k.setTexture2DArray(T,0):k.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){z=0,G=0,$=null,pe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var bb=new Float64Array(1),n1=new Int32Array(bb.buffer);function Jl(i,e){if(e===Al)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===js||e===$r){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===js)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function pf(i){let e=new Map,t=new Map,n=i.clone();return mf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function mf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)mf(i.children[n],e.children[n],t)}var hc=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new dc(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dc(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ai.extractUrlBase(e);a=Ai.resolveURL(l,this.path)}else a=Ai.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new ks(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},c)}catch(u){c(u)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===_f){try{a[dt.KHR_BINARY_GLTF]=new xu(e)}catch(d){s&&s(d);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case dt.KHR_MATERIALS_UNLIT:a[d]=new tu;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[d]=new bu(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[d]=new _u;break;case dt.KHR_MESH_QUANTIZATION:a[d]=new yu;break;default:h.indexOf(d)>=0&&c[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function _b(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eu=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new it(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],Qt);let d=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new Or(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ur(u),l.distance=d;break;case"spot":l=new Fr(u),l.distance=d,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),ai(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},tu=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yn}extendParams(e,t,n){let s=[];e.color=new it(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(r,r)}return Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(r[0],r[1],r[2],Qt),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},mu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},gu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=s.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(m),u,d,h,s.mode,s.filter),m})})}else return null}},vu=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(u=>(o[l]=u,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,m=[];for(let v of d){let S=new Be,g=new Y,f=new yt,M=new Y(1,1,1),A=new wr(v.geometry,v.material,h);for(let E=0;E<h;E++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,E),o.ROTATION&&f.fromBufferAttribute(o.ROTATION,E),o.SCALE&&M.fromBufferAttribute(o.SCALE,E),A.setMatrixAt(E,S.compose(g,f,M));let w=null;for(let E in o)if(E==="_COLOR_0"){let b=o[E];A.instanceColor=new Zt(b.array,b.itemSize,b.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(w===null){let p=A.geometry;w=new Tt,w.name=p.name;for(let _ in p.attributes)w.setAttribute(_,p.attributes[_]);for(let _ in p.morphAttributes)w.morphAttributes[_]=p.morphAttributes[_];p.index!==null&&w.setIndex(p.index),w.morphTargetsRelative=p.morphTargetsRelative;for(let _ of p.groups)w.addGroup(_.start,_.count,_.materialIndex);p.boundingBox!==null&&(w.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(w.boundingSphere=p.boundingSphere.clone()),w.drawRange.start=p.drawRange.start,w.drawRange.count=p.drawRange.count,w.userData=Object.assign({},p.userData),A.geometry=w}let b=o[E];w.setAttribute(E,new Zt(b.array,b.itemSize,b.normalized))}Dt.prototype.copy.call(A,v),this.parser.assignFinalMaterial(A),m.push(A)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},_f="glTF",sa=12,gf={JSON:1313821514,BIN:5130562},xu=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-sa,r=new DataView(e,sa),a=0;for(;a<s;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===gf.JSON){let l=new Uint8Array(e,sa+a,c);this.content=n.decode(l)}else if(o===gf.BIN){let l=sa+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let u in a){let d=Su[u]||u.toLowerCase();c[d]=a[u]}for(let u in e.attributes){let d=Su[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],m=$s[h.componentType];l[d]=m.name,o[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(m){for(let v in m.attributes){let S=m.attributes[v],g=o[v];g!==void 0&&(S.normalized=g)}d(m)},c,l,Qt,h)})})}},_u=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},yu=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},fc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,u=s-t,d=(n-t)/u,h=d*d,m=h*d,v=e*l,S=v-l,g=-2*m+3*h,f=m-h,M=1-g,A=f-h+d;for(let w=0;w!==c;w++){let E=a[S+w+c],b=a[S+w+o]*u,p=a[v+w+c],_=a[v+w]*u;r[w]=M*E+A*b+g*p+f*_}return r}},yb=new yt,Mu=class extends fc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yb.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vf={9728:St,9729:_t,9984:qs,9985:vo,9986:qr,9987:bn},xf={33071:hn,33648:ws,10497:gn},Zl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mb={CUBICSPLINE:void 0,LINEAR:Ji,STEP:Yi},$l={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new es({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],c=[],o=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;c.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;o.push(h)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Tb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ab(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ql(t.attributes):e=i.indices+":"+Ql(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ql(i.targets[n]);return e}function Ql(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Eb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Rb=new Be,Tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _b,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Dr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Br(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return rs(r,c,s),ai(c,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,u]of a.children.entries())r(u,c.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ai.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Zl[s.type],c=$s[s.componentType],o=s.normalized===!0,l=new c(s.count*a);return Promise.resolve(new mt(l,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=Zl[s.type],l=$s[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*o,h=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,S,g;if(m&&m!==d){let f=Math.floor(h/m),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,A=t.cache.get(M);A||(S=new l(c,f*m,s.count*m/u),A=new Ds(S,m/u),t.cache.add(M,A)),g=new Ns(A,o,h%m/u,v)}else c===null?S=new l(s.count*o):S=new l(c,h,s.count*o),g=new mt(S,o,v);if(s.sparse!==void 0){let f=Zl.SCALAR,M=$s[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,E=new M(a[1],A,s.sparse.count*f),b=new l(a[2],w,s.sparse.count*o);c!==null&&(g=new mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let p=0,_=E.length;p<_;p++){let P=E[p];if(g.setX(P,b[p*o]),o>=2&&g.setY(P,b[p*o+1]),o>=3&&g.setZ(P,b[p*o+2]),o>=4&&g.setW(P,b[p*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=v}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||c.name||"",u.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(u.name=c.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=vf[h.magFilter]||_t,u.minFilter=vf[h.minFilter]||bn,u.wrapS=xf[h.wrapS]||gn,u.wrapT=xf[h.wrapT]||gn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==St&&u.minFilter!==_t,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(m,v){t.parse(h,m,v)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let m=new Blob([h],{type:a.mimeType});return o=c.createObjectURL(m),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(h){return new Promise(function(m,v){let S=m;t.isImageBitmapLoader===!0&&(S=function(g){let f=new Ut(g);f.needsUpdate=!0,m(f)}),t.load(Ai.resolveURL(h,r.path),S,void 0,v)})})}let d=u.then(function(h){return l===!0&&c.revokeObjectURL(o),ai(h,a),h.userData.mimeType=a.mimeType||Eb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new Os,vn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new Us,vn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(s||r||a){let c="ClonedMaterial:"+n.uuid+":";s&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return es}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},l=[];if(o[dt.KHR_MATERIALS_UNLIT]){let d=s[dt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(c,r,t))}else{let d=r.pbrMetallicRoughness||{};if(c.color=new it(1,1,1),c.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;c.color.setRGB(h[0],h[1],h[2],Qt),c.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",d.baseColorTexture,Ht)),c.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,c.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=At);let u=r.alphaMode||$l.OPAQUE;if(u===$l.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,u===$l.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yn&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;c.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Yn&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yn){let d=r.emissiveFactor;c.emissive=new it().setRGB(d[0],d[1],d[2],Qt)}return r.emissiveTexture!==void 0&&a!==Yn&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(l).then(function(){let d=new a(c);return r.name&&(d.name=r.name),ai(d,r),t.associations.set(d,{materials:e}),r.extensions&&rs(s,d,r),d})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(c){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return bf(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],u=Ab(l),d=s[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=bf(new Tt,l,t),l.mode===Pn.TRIANGLE_STRIP?h=h.then(m=>Jl(m,$r)):l.mode===Pn.TRIANGLE_FAN&&(h=h.then(m=>Jl(m,js))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let u=a[o].material===void 0?Sb(this.cache):this.getDependency("material",a[o].material);c.push(u)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),u=o[o.length-1],d=[];for(let m=0,v=u.length;m<v;m++){let S=u[m],g=a[m],f,M=l[m];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0){let A=r.isSkinnedMesh===!0,w=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");A&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=A&&w?new Mr(S,M):new Bt(S,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===Pn.LINES)f=new Tr(S,M);else if(g.mode===Pn.LINE_STRIP)f=new $i(S,M);else if(g.mode===Pn.LINE_LOOP)f=new Ar(S,M);else if(g.mode===Pn.POINTS)f=new yi(S,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&Tb(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ai(f,r),g.extensions&&rs(s,f,g),t.assignFinalMaterial(f),d.push(f)}for(let m=0,v=d.length;m<v;m++)t.associations.set(d[m],{meshes:e,primitives:m});if(d.length===1)return r.extensions&&rs(s,d[0],r),d[0];let h=new Bn;r.extensions&&rs(s,h,r),t.associations.set(h,{meshes:e});for(let m=0,v=d.length;m<v;m++)h.add(d[m]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(nc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,c=[],o=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){c.push(d);let h=new Be;r!==null&&h.fromArray(r.array,l*16),o.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sr(c,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],c=[],o=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let m=s.channels[d],v=s.samplers[m.sampler],S=m.target,g=S.node,f=s.parameters!==void 0?s.parameters[v.input]:v.input,M=s.parameters!==void 0?s.parameters[v.output]:v.output;S.node!==void 0&&(a.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",f)),o.push(this.getDependency("accessor",M)),l.push(v),u.push(S))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],m=d[1],v=d[2],S=d[3],g=d[4],f=[];for(let A=0,w=h.length;A<w;A++){let E=h[A],b=m[A],p=v[A],_=S[A],P=g[A];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,b,p,_,P);if(R)for(let D=0;D<R.length;D++)f.push(R[D])}let M=new Lr(r,void 0,f);return ai(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=s.children||[];for(let l=0,u=c.length;l<u;l++)a.push(n.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(h,Rb)});for(let m=0,v=d.length;m<v;m++)u.add(d[m]);if(u.userData.pivot!==void 0&&d.length>0){let m=u.userData.pivot,v=d[0];u.pivot=new Y().fromArray(m),u.position.x-=m[0],u.position.y-=m[1],u.position.z-=m[2],v.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let u;if(r.isBone===!0?u=new Fs:l.length>1?u=new Bn:l.length===1?u=l[0]:u=new Dt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),ai(u,r),r.extensions&&rs(n,u,r),r.matrix!==void 0){let d=new Be;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Bn;n.name&&(r.name=s.createUniqueName(n.name)),ai(r,n),n.extensions&&rs(t,r,n);let a=n.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(s.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let u=0,d=o.length;u<d;u++){let h=o[u];h.parent!==null?r.add(pf(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,m]of s.associations)(h instanceof vn||h instanceof Ut)&&d.set(h,m);return u.traverse(h=>{let m=s.associations.get(h);m!=null&&d.set(h,m)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(m){m.morphTargetInfluences&&o.push(m.name?m.name:m.uuid)}Gi[r.path]===Gi.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let u;switch(Gi[r.path]){case Gi.weights:u=Si;break;case Gi.rotation:u=wi;break;case Gi.translation:case Gi.scale:u=Oi;break;default:n.itemSize===1?u=Si:u=Oi;break}let d=s.interpolation!==void 0?Mb[s.interpolation]:Ji,h=this._getArrayFromAccessor(n);for(let m=0,v=o.length;m<v;m++){let S=new u(o[m]+"."+Gi[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof wi?Mu:fc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cb(i,e,t){let n=e.attributes,s=new wn;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new Y(o[0],o[1],o[2]),new Y(l[0],l[1],l[2])),c.normalized){let u=wu($s[c.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new Y,o=new Y;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],m=h.min,v=h.max;if(m!==void 0&&v!==void 0){if(o.setX(Math.max(Math.abs(m[0]),Math.abs(v[0]))),o.setY(Math.max(Math.abs(m[1]),Math.abs(v[1]))),o.setZ(Math.max(Math.abs(m[2]),Math.abs(v[2]))),h.normalized){let S=wu($s[h.componentType]);o.multiplyScalar(S)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}i.boundingBox=s;let a=new an;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function bf(i,e,t){let n=e.attributes,s=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){i.setAttribute(c,o)})}for(let a in n){let c=Su[a]||a.toLowerCase();c in i.attributes||s.push(r(n[a],c))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});s.push(a)}return ut.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),ai(i,e),Cb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wb(i,e.targets,t):i})}var yf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?c(e):c(i),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function c(f){for(var M=new Uint8Array(f.length),A=0;A<f.length;++A){var w=f.charCodeAt(A);M[A]=w>96?w-97:w>64?w-39:w+4}for(var E=0,A=0;A<f.length;++A)M[E++]=M[A]<60?n[M[A]]:(M[A]-60)*64+M[++A];return M.buffer.slice(0,E)}function o(f,M,A,w,E,b,p){var _=f.exports.sbrk,P=w+3&-4,R=_(P*E),D=_(b.length),N=new Uint8Array(f.exports.memory.buffer);N.set(b,D);var C=M(R,w,E,D,b.length);if(C==0&&p&&p(R,P,E),A.set(N.subarray(R,R+w*E)),_(R-_(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function m(f){var M={object:new Worker(f),pending:0,requests:{}};return M.object.onmessage=function(A){var w=A.data;M.pending-=w.count,M.requests[w.id][w.action](w.value),delete M.requests[w.id]},M}function v(f){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),A=new Blob([M],{type:"text/javascript"}),w=URL.createObjectURL(A),E=d.length;E<f;++E)d[E]=m(w);for(var E=f;E<d.length;++E)d[E].object.postMessage({});d.length=f,URL.revokeObjectURL(w)}function S(f,M,A,w,E){for(var b=d[0],p=1;p<d.length;++p)d[p].pending<b.pending&&(b=d[p]);return new Promise(function(_,P){var R=new Uint8Array(A),D=++h;b.pending+=f,b.requests[D]={resolve:_,reject:P},b.object.postMessage({id:D,count:f,size:M,source:R,mode:w,filter:E},[R.buffer])})}function g(f){var M=f.data;self.ready.then(function(A){if(!M.id)return self.close();try{var w=new Uint8Array(M.count*M.size);o(A,A.exports[M.mode],w,M.count,M.size,M.source,A.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:w},[w.buffer])}catch(E){self.postMessage({id:M.id,count:M.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(f){v(f)},decodeVertexBuffer:function(f,M,A,w,E){o(r,r.exports.meshopt_decodeVertexBuffer,f,M,A,w,r.exports[l[E]])},decodeIndexBuffer:function(f,M,A,w){o(r,r.exports.meshopt_decodeIndexBuffer,f,M,A,w)},decodeIndexSequence:function(f,M,A,w){o(r,r.exports.meshopt_decodeIndexSequence,f,M,A,w)},decodeGltfBuffer:function(f,M,A,w,E,b){o(r,r.exports[u[E]],f,M,A,w,r.exports[l[b]])},decodeGltfBufferAsync:function(f,M,A,w,E){return d.length>0?S(f,M,A,u[w],l[E]):a.then(function(){var b=new Uint8Array(f*M);return o(r,r.exports[u[w]],b,f,M,A,r.exports[l[E]]),b})}}})();var Mf=`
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
vec3 env(vec3 d) { return dec(textureLod(uEnv, dir2uv(d), 0.).rgb); }
vec3 sky(vec3 n) { return max(vec3(0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3. * n.z * n.z - 1.) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
/* \u0440\u0435\u043B\u044C\u0435\u0444 \u0443\u0434\u0430\u0440\u0430 */
uniform sampler2D uDig; uniform float uBang; float digH(vec2 q) { q = q / 56. + .5; return all(lessThan(abs(q - .5), vec2(.497))) ? textureLod(uDig, q, 0.).r : 0.; }
vec3 digN(vec2 q) { float e = .36; return vec3(digH(q - vec2(e, 0)) - digH(q + vec2(e, 0)), 0., digH(q - vec2(0, e)) - digH(q + vec2(0, e))) / (2. * e); }
float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); vec2 e = vec2(0, 1);
  return mix(mix(mix(hash3(i), hash3(i + e.yxx), f.x), mix(hash3(i + e.xyx), hash3(i + e.yyx), f.x), f.y), mix(mix(hash3(i + e.xxy), hash3(i + e.yxy), f.x), mix(hash3(i + e.xyy), hash3(i + 1.), f.x), f.y), f.z); }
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
`,ra="uniform mat4 uVP; varying vec3 vP, vN;",aa=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,Sf="void main() { gl_FragColor = vec4(1); }",Au=`${ra} void place(out vec3 p, out vec3 n) { p = position; n = normal; if (uBang > 0.) { p.y += digH(p.xz); n = normalize(n / n.y + digN(p.xz)); } } void more() {} ${aa}`,wf=`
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
  float nl = max(0., dot(N, uSun)), flat_ = uSun.y, lit = l4.r * nl / flat_, ao = l4.g, sh = shadow(vP, N, SHR) * leaf(vP), o = occ(vP, N);
  vec3 L = uSunC / PI * lit * sh, A = sky(normalize(N + n * .4)) * ao * o; A += vec3(.035, .018, .008) * (1. - o) * uSunC.r / PI;
  vec3 c = col * (L + A * (1. + .25 * col)); float r = .32; c += uSunC * ggx(n, v, uSun, r) * step(.35, l4.r) * sh * .8;
  c *= mix(.5, 1., smoothstep(9., 23., length(vP.xz - vec2(-1.4, 4.)))); vec3 pd = normalize(vP - vec3(0, 9, 0)); c = mix(c, env(pd), uFade.z * smoothstep(uFade.x, uFade.y, length(vP.xz)));
  gl_FragColor = vec4(c, 1. - (1. - uFade.z) * smoothstep(85., 180., length(vP.xz)));
}`,Eu=`${ra} attribute vec4 iPos, iQ, iCol; attribute vec3 iVel; varying vec4 vCol; varying vec3 vO; varying float vAo;
uniform float uPush;
vec3 rot(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void place(out vec3 p, out vec3 n) { vec4 q = iQ; float fl = length(iVel); if (fl > 0.) { float a = uPush * fl * 1.5 + uTime * .02 * fl; q = normalize(vec4(q.xyz * cos(a) + q.w * vec3(sin(a), 0, 0), q.w * cos(a))); }
  n = rot(q, normal); p = iPos.xyz + rot(q, position) * iPos.w; p += vec3(iVel.x, 0, iVel.z) * uPush + vec3(0, iVel.y * sin(min(uPush, 1.) * 1.57), 0); if (uBang > 0.) { if (length(iVel) > 0.) p = mix(p, iPos.xyz, uBang); p.y += digH(iPos.xz) - (p.y > 2.4 || iPos.y > .75 ? uBang * 9. : 0.); } }
void more() { vCol = iCol; vO = position; vAo = smoothstep(-.9, .75, rot(iQ, position).y); if (length(iVel) > 0.) vAo = 1.; } ${aa}`,Tf=`
varying vec3 vP, vN, vO; varying vec4 vCol; varying float vAo;
void main() {
  vec3 fn = normalize(cross(dFdx(vP), dFdy(vP))), n0 = normalize(vN), v = normalize(cameraPosition - vP); if (dot(fn, v) < 0.) fn = -fn; vec3 n = normalize(mix(n0, fn, .35)); if (dot(n, v) < 0.) n = normalize(n - v * dot(n, v) * 1.02);
  float glass = vCol.a, k = vn3(vO * 3.1 + vCol.rgb * 40.); vec3 col = vCol.rgb * vCol.rgb * vec3(1.12, .99, .80); col *= mix(.72, 1.18, k); n = normalize(n + (vec3(vn3(vO * 6.), vn3(vO * 6. + 9.), vn3(vO * 6. + 21.)) - .5) * .35);
  float sh = shadow(vP, n0, SHR) * leaf(vP), o = occ(vP, n), nl = dot(n, uSun), ao = mix(.30, 1., vAo);
  float dif = mix(max(0., nl), sat(nl * .6 + .4) * .92, glass * .75), back = pow(sat(dot(-v, uSun)), 2.) * glass * .8 * sat(.7 - nl);
  vec3 c = col * (uSunC / PI * (dif + back) * sh * mix(.75, 1., vAo) + sky(normalize(n + vec3(0, .7, 0))) * ao * o + vec3(.035, .018, .008) * (1. - o) * uSunC.r / PI);
  vec3 rf = refract(-v, n, .66), tr = env(rf) * mix(col * 1.5, vec3(1., .93, .80), .25) * ao * o; c = mix(c, tr * (.5 + .7 * sh), glass * .40);
  float r = mix(.42, .16, glass), f = fres(dot(n, v)); c += env(reflect(-v, n)) * vec3(1., .95, .88) * f * ao * o * mix(.25, .6, glass) + uSunC * ggx(n, v, uSun, r) * sh * 1.3;
  gl_FragColor = vec4(c, 1);
}`,Ru=`${ra} varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vO = position; vU = uv; } ${aa}`,Af=`
varying vec3 vP, vN, vO; varying vec2 vU; uniform mat4 modelMatrix; uniform sampler2D uCol, uNrm;
void main() {
  vec3 col = texture(uCol, vU).rgb, m = texture(uNrm, vU).rgb; col *= col; col = mix(vec3(dot(col, vec3(.3, .6, .1))), col, .82); float cap = smoothstep(.62, .86, vO.z / length(vO)), d1 = vn3(vO * vec3(34., 34., 12.) + 3.), d2 = vn3(vO * 95.); col *= mix(1., .42 + .75 * d1 + .35 * d2, .25 + .65 * cap); vec2 g = m.xy * 2. - 1.; float ao = m.z; ao *= ao;
  vec3 N = normalize(vN), ax = normalize(mat3(modelMatrix) * vec3(0, 0, 1)), T = normalize(cross(ax, N)), B = cross(N, T), n = normalize(T * (g.x + (d1 - .5) * .5 * cap) + B * (g.y + (d2 - .5) * .7 * cap) + N * sqrt(max(.04, 1. - dot(g, g)))), v = normalize(cameraPosition - vP);
  float sh = shadow(vP, N, SHR * 1.6) * leaf(vP), nl = sat(dot(n, uSun)) * smoothstep(-.12, .18, dot(N, uSun)); vec3 F = normalize(B + T * g.x * .6 - n * dot(B, n));
  float tl = dot(F, uSun), tv = dot(F, v), sp = pow(sat(sqrt(1. - tl * tl) * sqrt(1. - tv * tv) - tl * tv), 26.) * sat(dot(N, uSun) + .15);
  vec3 un = sky(n); un *= mix(1., mix(.45, .8, sat(-uSun.x * N.x + .5)), sat(-N.y * 1.2)); float rim = pow(1. - sat(dot(N, v)), 3.);
  vec3 c = col * (uSunC / PI * nl * sh * mix(.6, 1., ao) * 1.7 + un * ao * 1.15) + uSunC * sp * sh * ao * .016 * vec3(1, .86, .66) + col * uSunC * rim * sat(dot(-v, uSun) * .7 + .5) * .10 * sh;
  gl_FragColor = vec4(c, 1);
}`,Qs=`${ra} uniform sampler2D uPts; uniform mat4 modelMatrix_; uniform float uPx, uLong; attribute vec2 iWC; attribute vec3 iC; varying vec3 vC, vT; varying float vA, vS;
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
void more() { vC = iC; } ${aa}`,pc=`
varying vec3 vP, vN, vC, vT; varying float vA, vS;
void main() {
  vec3 T = normalize(vT), n = normalize(vN), v = normalize(cameraPosition - vP), out_ = normalize(vP - uNut.xyz); float tl = dot(T, uSun), tv = dot(T, v), sl = sqrt(max(0., 1. - tl * tl)), sv = sqrt(max(0., 1. - tv * tv));
  float sh = shadow(vP, out_, SHR) * leaf(vP), bk = pow(sat(dot(-v, uSun) * .5 + .5), 3.); vec3 col = vC * vC * vec3(.92, 1.04, .92);
  vec3 c = col * (uSunC / PI * (sl * mix(.55, 1., sat(dot(n, uSun))) * 1.3 + bk * 1.4) * sh + sky(out_) * .85) + uSunC * pow(sat(sl * sv - tl * tv), 40.) * sh * .035 * vec3(1, .85, .62);
  gl_FragColor = vec4(c, vA * (1. - .25 * vS * vS));
}`,Cu=`${ra} attribute vec4 color; varying vec4 vC; varying vec3 vO; void place(out vec3 p, out vec3 n) { p = (modelMatrix * vec4(position, 1)).xyz; n = normalize(mat3(modelMatrix) * normal); } void more() { vC = color; vO = position; } ${aa}`,Ef=`
varying vec3 vP, vN, vO; varying vec4 vC; uniform vec4 uMat;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP), col = mix(vC.rgb, vC.rgb * vC.rgb * 1.5, .6); if (dot(N, v) < 0.) N = -N; float eye = step(max(col.r, col.g), .03), e = .02; vec3 q = vO * uMat.x; float h = vn3(q) + .5 * vn3(q * 2.7);
  vec3 g = vec3(vn3(q + vec3(e, 0, 0) * 4.) + .5 * vn3((q + vec3(e, 0, 0) * 4.) * 2.7), vn3(q + vec3(0, e, 0) * 4.) + .5 * vn3((q + vec3(0, e, 0) * 4.) * 2.7), vn3(q + vec3(0, 0, e) * 4.) + .5 * vn3((q + vec3(0, 0, e) * 4.) * 2.7)) - h; vec3 n = normalize(N - g * uMat.y * (1. - eye));
  col *= mix(1., .62 + .5 * h, uMat.w * (1. - eye)); float pit = smoothstep(.62, .80, vn3(vO * uMat.x * 1.9 + 3.)); col *= 1. - pit * .35 * uMat.w * (1. - eye);
  float sh = shadow(vP, N, SHR) * leaf(vP), o = occ1(vP, N, uNut), ao = mix(.30, 1., sat(vC.a * 1.6)), nl = dot(n, uSun), r = mix(uMat.z, .08, eye), f = mix(.04 + .16 * pow(1. - sat(dot(n, v)), 4.), fres(dot(n, v)), eye);
  vec3 c = col * (uSunC / PI * (sat(nl) + .22 * sat(nl * .5 + .5) * vec3(1., .5, .3) * (1. - eye)) * sh + sky(n) * ao * o); c += env(reflect(-v, n)) * f * ao * mix(.45, 1., eye) + uSunC * ggx(n, v, uSun, r) * sh;
  gl_FragColor = vec4(c, 1);
}`,Rf="varying vec3 vP, vN; varying vec3 vL; void main() { vec4 w = modelMatrix * vec4(position, 1); vP = w.xyz; vL = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",Cf=`
varying vec3 vP, vN, vL; uniform vec4 uDrop; uniform float uDropA;
void main() {
  vec3 n = normalize(vN), v = normalize(vP - cameraPosition), t = refract(v, n, 1. / 1.333); vec3 q = vP - uDrop.xyz; float b = dot(q, t), l = -b + sqrt(max(0., b * b - dot(q, q) + uDrop.w * uDrop.w)); vec3 q2 = q + t * l, n2 = -normalize(q2), d = refract(t, n2, 1.333); if (dot(d, d) < .1) d = reflect(t, n2);
  vec3 p2 = uDrop.xyz + q2; vec3 c = dec(textureLod(uSharp, dir2uv(d) - vec2(uDropA, 0.), 0.).rgb) * 1.15; vec3 o = p2 - uNut.xyz; float B = dot(o, d), D = B * B - dot(o, o) + uNut.w * uNut.w; if (D > 0. && -B + sqrt(D) > 0.) c = mix(c, vec3(.045, .022, .010) * (1. + 2. * uSunC.r / PI * .2), smoothstep(0., 9., D));
  float cs = pow(sat(dot(d, uSun)), 220.); c += uSunC * cs * 6.; float f = fres(-dot(n, v)); c = mix(c * .97, env(reflect(v, n)), f) + uSunC * ggx(n, -v, uSun, .07) * .8; c *= mix(.55, 1., smoothstep(0., .35, -dot(n, v)));
  gl_FragColor = vec4(c, 1);
}`,Pf=`uniform float uTau, uPx, uFloor; uniform vec3 uAir, uOff; attribute vec3 aV; attribute vec4 aS; varying vec4 vI; varying vec3 vP;
void main() { float t = uTau - (aS.z > 5. ? aS.z - 10. : aS.z); if (aS.z > 5. && uTau < .22 && uFloor > .5) t = 0.; vI = vec4(aS.y, 0, aS.x, t); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (t <= 0.) return; float k = aS.w, e = (1. - exp(-k * t)) / k; vec3 p = position + uOff; p.xz += aV.xz * e + uAir.xz * (t - e) * (.5 + aS.y); p.y += (aV.y + 981. / k) * e - 981. * t / k + uAir.y * (t - e);
  if (uFloor > .5 && p.y < digH(p.xz) + .02) return; float r = aS.x;
  #ifdef DUST
  r *= r > 1. ? 1. + t * 2.6 : 1.; p.y = max(p.y, r > 1. ? .4 * r : 0.); vI.y = r > 1. ? .016 * exp(-t * 1.8) * smoothstep(0., .05, t) : exp(-t * .5);
  #else
  vI.y = 1.;
  #endif
  vP = p; vec4 v = viewMatrix * vec4(p, 1); float px = 2. * r / (uPx * max(.5, -v.z)); if (-v.z < 1.5) return; float mn = 1.35; if (px < mn) { vI.y *= px * px / (mn * mn); px = mn; } gl_Position = projectionMatrix * v; gl_PointSize = min(px * 1.25, 640.); }`,If=`varying vec4 vI; varying vec3 vP;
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
}`,Lf="varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",Df="varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; uniform float uAlpha; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec2 z = vec2(1024, 512), u = dir2uv(normalize(uIV * (p.xyz / p.w))) * z - .5, i = floor(u), f = u - i; f = f * f * f * (f * (f * 6. - 15.) + 10.) * .35 + f * .65; gl_FragColor = vec4(dec(textureLod(uEnv, (i + f + .5) / z, 0.).rgb), uAlpha); }",Pu=`precision highp float; varying vec2 vU; uniform vec4 uDof; uniform vec2 uZ, uPx; uniform float uHor, uInf; uniform sampler2D uC, uD;
float lin(float z) { return z >= 1. ? 1e7 : 2. * uZ.x * uZ.y / (uZ.y + uZ.x - (z * 2. - 1.) * (uZ.y - uZ.x)); }
float coc(float z, float y) { if (z >= 1. && uInf < .5) return uDof.w * .8 * smoothstep(.045, .012, y - uHor); float d = lin(z), c = 1. / uDof.x - 1. / d; c *= abs(c) / (abs(c) + uDof.z) * (c < 0. ? .62 : 1.); return clamp(c * uDof.y, -uDof.w, uDof.w * .8); }`,Iu="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0, 1); }",Nf=`${Pu} void main() { vec3 s = vec3(0); float w = 0., c = 1e3, far = 0.; for (int i = 0; i < 4; i++) { vec2 u = vU + (vec2(i & 1, i >> 1) - .5) * uPx; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); float k = 1. / (1. + max(a.r, max(a.g, a.b)) * .25), q = coc(texture2D(uD, u).r, u.y); s += a * k; w += k; c = min(c, q); far = max(far, q); } gl_FragColor = vec4(s / w, c < 0. ? c : far); }`,Ff=`precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform vec4 uDof;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() { vec4 c0 = texture2D(uC, vU); float R = uDof.w * .5, a0 = hash(gl_FragCoord.xy) * 6.283, me = max(0., c0.a) * .5; vec3 f = c0.rgb, n = vec3(0); float fw = 1., nw = 0., nc = 0.;
  for (int i = 0; i < TAPS; i++) { float k = (float(i) + .5) / float(TAPS), r = sqrt(k) * R, a = float(i) * 2.39996 + a0; vec4 s = texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx); float sc = s.a * .5;
    float w = smoothstep(r - 1., r + 1., sc) * smoothstep(r - 1., r + 1., me + 1.); f += s.rgb * w; fw += w; float q = smoothstep(r - 1., r + 1., -sc) * R * R / max(1., sc * sc) / float(TAPS); n += s.rgb * q; nw += q; nc -= q * sc; }
  f /= fw; float A = clamp(nw, 0., 1.) * smoothstep(.4, 2.2, nc / max(nw, 1e-3)); if (nw > 0.) n /= nw; gl_FragColor = vec4(mix(f, n, A), max(A, smoothstep(.3, 1.9, me))); }`,Uf="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; void main() { vec4 s = vec4(0); float w = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec4 a = texture2D(uC, vU + vec2(x, y) * uPx); float k = (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.) / (1. + dot(a.rgb, vec3(.08))); s += a * k; w += k; } gl_FragColor = s / w; }",Of="precision highp float; varying vec2 vU; uniform sampler2D uC; uniform vec2 uPx; uniform float uCut; void main() { vec3 s = vec3(0); float w = 0.; for (int i = 0; i < 24; i++) { float k = (float(i) + .5) / 24., r = sqrt(k), a = float(i) * 2.39996; float g = exp(-2.5 * k); s += max(vec3(0), min(texture2D(uC, vU + vec2(cos(a), sin(a)) * r * uPx).rgb, vec3(24)) - uCut) * g; w += g; } gl_FragColor = vec4(s / w, 1); }",Bf=`${Pu} uniform mat4 uBack; uniform vec3 uKeep; float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
bool kept(vec2 u) { float d = lin(texture2D(uD, u).r); return d > uKeep.x && d < uKeep.y; }
void main() { vec4 c = texture2D(uC, vU); if (kept(vU)) { gl_FragColor = c; return; } float z = texture2D(uD, vU).r; vec4 q = uBack * vec4(vec3(vU, z) * 2. - 1., 1.); vec2 v = (q.xy / q.w * .5 + .5 - vU) * uKeep.z; float l = length(v / uPx); if (l < .7) { gl_FragColor = c; return; } v *= min(1., 160. * uPx.y / length(v)); vec4 s = vec4(0); float w = 0., j = hash(gl_FragCoord.xy); for (int i = 0; i < 14; i++) { vec2 u = vU + v * ((float(i) + j) / 14. - .5); if (kept(u)) continue; vec3 a = min(texture2D(uC, u).rgb, vec3(30)); s += vec4(a, 1); } gl_FragColor = s.w > 0. ? vec4(s.rgb / s.w, 1) : c; }`,Lu=`${Pu} uniform sampler2D uB, uG; uniform float uExp, uSeed;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
//GLASS//
vec3 agx(vec3 v) { v = mat3(.842479, .0423283, .0423756, .0784336, .878469, .0784336, .0792237, .0791661, .879142) * v; v = clamp((log2(max(v, 1e-9)) + 12.47393) / 16.5, 0., 1.); vec3 x = v * v, y = x * x; v = 15.5 * y * x - 40.14 * y * v + 31.96 * y - 6.868 * x * v + .4298 * x + .1191 * v - .00232;
  float l = dot(v, vec3(.2126, .7152, .0722)); v = pow(max(v, 0.), vec3(1.5)); l = dot(v, vec3(.2126, .7152, .0722)); v = l + (v - l) * 1.18; return mat3(1.19688, -.0528969, -.0529716, -.0980209, 1.1519, -.0980435, -.0990297, -.0989612, 1.15107) * v; }
void main() { vec4 a = texture2D(uC, vU), b = texture2D(uB, vU); vec3 c = mix(a.rgb, b.rgb, b.a); c += texture2D(uG, vU).rgb * .16;
#ifdef GLASS
c = sandOn(c);
#endif
c = agx(c * uExp * vec3(1.035, 1., .955)); float g = hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.xy + 77. + uSeed) - 1.; c += g * .010; gl_FragColor = vec4(c, 1); }`;var oi={sh:[[.30973,.29901,.28582],[-.16937,-.0888,.00779],[-.05955,-.05777,-.05851],[-.04199,-.04627,-.05113],[-.00647,-.01391,-.02443],[.02167,.00684,-.01249],[.00252,.00662,.01188],[.02503,.0344,.04157],[.01971,.02432,.02846]],exp:2.6,tile:10.6,sun:[-.69529,.54464,-.46898],sunC:[5.6,4.9559999999999995,4.06],log:6.022367813028454,step:.06784264656514177};var Ke=(i,e,t)=>i+(e-i)*t,at=(i,e,t)=>Math.min(t,Math.max(e,i)),ke=(i,e,t)=>(t=at((t-i)/(e-i),0,1),t*t*(3-2*t)),we=(i,e,t)=>new Y(i,e,t),zn=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},mc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},$t=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s*=s*(3-2*s),r*=r*(3-2*r),Ke(Ke(mc(t,n),mc(t+1,n),s),Ke(mc(t,n+1),mc(t+1,n+1),s),r)};var as=13.5,In=.05,Nu=22,Ib=30;async function kf({U:i,LIGHT:e,LEVELS:t,L:n,opt:s,maps:r,models:a,hairB:c,mat:o,add:l}){let{sCol:u,sNrm:d,sLit:h,nCol:m,nNrm:v,meso:S}=r,{grains:g,nutG:f,life:M}=a,A=new _i,w=[],E=(Ee,be,Q,le=!0)=>l(Ee,be,Q,le,A,w),b,p=(Ee,be)=>{let Q=Math.hypot(Ee,be),le=be*.95+Ee*.3+($t(Ee*.03+5,be*.05)-.5)*11,I=le*.72,ge=Math.atan2(be,Ee),_e=(Math.sin(I)+.28*Math.sin(2*I+.9))*.4*ke(7,26,Q)*Ke(.45,1.1,$t(Ee*.04,be*.04));_e+=($t(Ee*.42,be*.42)-.5)*.34+($t(Ee*1.3+9,be*1.3)-.5)*.13;let De=1+.16*Math.sin(ge*3+1)+.5*($t(ge*5+20,1)-.5);return _e*ke(170,60,Q)-4.6*ke(48,185,Q)-.55*Math.exp(-((Q/4.1)**2))+.32*De*Math.exp(-(((Q-6.4*De)/1.6)**2))};{let Q=new Float32Array(327600),le=new Float32Array(260*420*3),I=new Uint32Array(259*420*6),ge=0;for(let De=0;De<260;De++){let pe=.2*950**(De/259);for(let U=0;U<420;U++){let W=U/420*6.283185,k=Math.cos(W)*pe,y=Math.sin(W)*pe,x=.12,L=(De*420+U)*3,q=we(p(k-x,y)-p(k+x,y),2*x,p(k,y-x)-p(k,y+x)).normalize();if(Q.set([k,p(k,y)-.045,y],L),q.toArray(le,L),De<259){let H=De*420+(U+1)%420;I.set([De*420+U,H,De*420+U+420,H,H+420,De*420+U+420],ge),ge+=6}}}let _e=new Tt;_e.setAttribute("position",new mt(Q,3)),_e.setAttribute("normal",new mt(le,3)),_e.setIndex(new mt(I,1)),b=E(_e,o(Au,wf,{uCol:{value:u},uNrm:{value:d},uLit:{value:h},uTile:{value:e.tile},uFade:{value:new Y(62,140,1)},...S&&{uMesoN:{value:S[0]},uMesoC:{value:S[1]},uMeso:{value:.8}}},{side:At,blending:Vr},S?{MESO:1}:{}),Au,!1),b.renderOrder=-1}let _=zn(8),P=()=>Math.sqrt(-2*Math.log(_()+1e-9))*Math.cos(6.283185*_()),R=Array.from({length:12},()=>({p:[],q:[],c:[],v:[]})),D=[];{let Ee=[[.8,.71,.57,.9],[.74,.56,.35,.62],[.9,.86,.78,.12],[.085,.072,.062,.05],[.47,.25,.11,.15],[.82,.57,.46,.1],[.5,.46,.4,.25]],be=[.44,.66,.79,.845,.9,.94,1],Q=[.14,.28,.42,.55,.67,.77,.86,.94,.955,.97,.996,1],le=(U,W)=>U.findIndex(k=>W<k),I=[],ge=.158;for(let U=-29;U<29;U+=ge)for(let W=-29;W<29;W+=ge){let[k,y]=[U*Math.cos(In)-W*Math.sin(In),W*Math.cos(In)+U*Math.sin(In)],x=ke(1,.74,Math.hypot((k+1)/28,(y-4)/18));_()<x*.92&&I.push([U+(_()-.5)*ge*1.5,W+(_()-.5)*ge*1.5])}for(let U=I.length-1;U>0;U--){let W=_()*(U+1)|0;[I[U],I[W]]=[I[W],I[U]]}I.length=Math.min(I.length,t[2].n);{let U=new Map(I.map(W=>[W,_()*(Math.abs(W[0]*Math.cos(In)-W[1]*Math.sin(In))<11?.5:1)]));I.sort((W,k)=>U.get(W)-U.get(k))}for(let U=0;U<620;U++){let W=_()*6.283,k=1.5+_()*9,y=Math.sin(W)*k,x=Math.cos(W)*k;I.unshift([x,y,.1+2.2*_()**2.2*ke(12,4,k)])}let _e=new yt,De=new Jt;for(let[U,[W,k,y=0]]of I.entries()){if(U>=t[2].n)break;let x=!y&&U%260===7,L=Math.hypot(W,k),q=y?.026+_()*.05:x?.16+_()*.15:at(.08*Math.exp(P()*.3),.03,.17),H=x?8+(_()*3|0):le(Q,_()),Z=y||q<.082&&L>1.2&&L<8.6&&_()<.55*ke(8.6,4,L),se=y?[1,.93,.82,.06]:Ee[x?[2,5,2,6][_()*4|0]:le(be,_())],X=Math.exp(P()*.13),K=H>7&&H<10?.55:1,ye=R[H],Te=Z?ke(8.6,2,L)*(.35+_()):0;ye.p.push(W,p(W,k)+y+q*(Z?.5:-.25+_()*.85)*K,k,q),De.set(P()*.9*K,_()*6.283,P()*.9*K),_e.setFromEuler(De),ye.q.push(_e.x,_e.y,_e.z,_e.w),ye.c.push(...[0,1,2].map(F=>Math.sqrt(at(se[F]*X*Math.exp(P()*.035),0,1))*255),se[3]*255),ye.v.push(W/(L||1)*Te*2.3,Te*(.1+_()*_()*1.5),k/(L||1)*Te*2.3)}let pe=o(Eu,Tf);Object.keys(g).sort().forEach((U,W)=>{let k=R[W],y=new ei;y.index=g[U].index,y.setAttribute("position",g[U].attributes.position),y.setAttribute("normal",g[U].attributes.normal);let x=(q,H,Z,se=Float32Array,X=!1)=>y.setAttribute(q,new Zt(new se(H),Z,X));x("iPos",k.p,4),x("iQ",k.q,4),x("iCol",k.c,4,Uint8Array,!0),x("iVel",k.v,3),y.userData.n=k.p.length/4;let L=E(y,pe,Eu);D.push(L)})}let N=()=>D.forEach(Ee=>{Ee.geometry.instanceCount=Math.ceil(Ee.geometry.userData.n*n().n/t[2].n)}),C=new Be().makeRotationX(-Math.PI/2),O=new Be,B=E(f.nut,o(Ru,Af,{uCol:{value:m},uNrm:{value:v}}),Ru);B.matrixAutoUpdate=!1;let z={l:we(),r:.52},G={uPts:{value:null},modelMatrix_:{value:O}};{let Ee=new DataView(c),be=Ee.getUint32(0,!0),Q=12,le=be+Q+1,I=1152,ge=Math.ceil(le*9/I),_e=new Float32Array(I*ge*4),De=new Float32Array(le*2),pe=new Uint8Array(le*3),U=4;for(let L=0;L<be;L++){let q=[0,1,2].map(H=>Ee.getInt16(U+H*2,!0)/32767);U+=6;for(let H=0;H<9;H++){if(H)for(let Z=0;Z<3;Z++)q[Z]+=Ee.getInt8(U++)/127*e.step;_e.set(q,(L*9+H)*4)}De[L*2]=Ee.getUint8(U++)/255*.004*as,De[L*2+1]=1;for(let H=0;H<3;H++)pe[L*3+H]=Ee.getUint8(U++)}z.fill=(L,q)=>{for(let H=0;H<=Q;H++){let Z=zn(H*91+5),se=H===Q,X=Z()*6.283,K=se?0:1.6+Z()*3.4,ye=se?null:we(Math.cos(X)*(1+Z()*5),9.5+Z()*7,Math.sin(X)*(1+Z()*4.5)),Te=we(Z()-.5,.9,Z()-.5).normalize(),F=we(Z()-.5,Z()-.5,Z()-.5).multiplyScalar(1.6);for(let re=0;re<9;re++){let me=re/8,Se=se?q(me):ye.clone().addScaledVector(Te,K*me).addScaledVector(F,Math.sin(me*3.1+H)*.8);Se.applyMatrix4(L),_e.set(Se.toArray(),((be+H)*9+re)*4)}De[(be+H)*2]=se?.02:.012+Z()*.012,De[(be+H)*2+1]=0,pe.set(se?[150,112,74]:[[150,110,72],[112,78,46],[182,142,98]][H%3],(be+H)*3)}G.uPts.value.needsUpdate=!0,k.attributes.iWC.needsUpdate=k.attributes.iC.needsUpdate=!0};let W=(L,q)=>{for(let H=0;H<36;H++)[_e[L*36+H],_e[q*36+H]]=[_e[q*36+H],_e[L*36+H]]};G.uPts.value=new kn(_e,I,ge,on,kt),G.uPts.value.needsUpdate=!0;let k=new ei,y=[],x=[];for(let L=0;L<17;L++)y.push(-1,L,0,1,L,0),L<16&&x.push(L*2,L*2+1,L*2+2,L*2+1,L*2+3,L*2+2);k.setAttribute("position",new wt(y,3)),k.setIndex(x),k.setAttribute("iWC",new Zt(De,2)),k.setAttribute("iC",new Zt(pe,3,!0)),k.instanceCount=le,z.hair=E(k,o(Qs,pc,G,{transparent:!0,side:At}),Qs),z.hair.renderOrder=5}let $={};for(let[Ee,be]of[["shell",[4.2,.8,.38,.55]],["crab",[9,1.1,.36,.5]],["cockle",[11,.35,.5,.35]],["cockle2",[11,.35,.5,.35]],["cerith",[8,.5,.45,.5]],["coral",[9,1.6,.7,.5]]]){let Q=E(M[Ee],o(Cu,Ef,{uMat:{value:new Ve(...be)}},{side:At}),Cu);Q.matrixAutoUpdate=!1,$[Ee]=Q}let j=(Ee,be)=>[Ee*Math.cos(In)+be*Math.sin(In),be*Math.cos(In)-Ee*Math.sin(In)],ce=(Ee,be,Q,le,I=1,ge=0,_e=0,De=0)=>{[be,Q]=j(be,Q),le+=In,$[Ee].matrix.compose(we(be,p(be,Q)+De,Q),new yt().setFromEuler(new Jt(ge,le,_e,"YXZ")),we(I,I,I)).multiply(C),$[Ee].matrixWorldNeedsUpdate=!0},te=new Bt(f.drop,o(Rf,Cf,{uDrop:{value:new Ve},uDropA:{value:0}}));te.frustumCulled=!1,te.matrixAutoUpdate=!1,A.add(te);let he=[],Ae=new Bt(new Tt,o(Lf,Df,{uIP:{value:new Be},uIV:{value:new et},uAlpha:{value:1}},{depthTest:!1,depthWrite:!1,blending:Vr}));Ae.geometry.setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),Ae.frustumCulled=!1,Ae.renderOrder=-9,A.add(Ae);let ie=new Jt(.62,.25,.52),ve=new yt,J=new yt,ue=we(),ae=0,Ie=0,qe="",Fe=(Ee,be)=>{B.position.copy(Ee),B.quaternion.copy(be),O.makeRotationFromQuaternion(be).multiply(C).scale(we(as,as,as)).setPosition(Ee),B.matrix.copy(O),B.matrixWorldNeedsUpdate=!0,i.uNut.value.set(Ee.x,Ee.y,Ee.z,6.35)},je=Ee=>{let be=Ee>20;[b,...D,...Object.values($)].forEach(Q=>{Q.visible=be}),te.visible=Ee<30.1},Ze={},Xe=(Ee,be)=>{for(let Q in Ze){let[le,I,ge]=Ze[Q],_e=Math.hypot(I,ge),De=Math.max(0,Ee-.02-_e/210),pe=74-_e*2.4,U=pe/490,W=De<U?De:U,k=at(De-U,0,U*.35),y=pe*W-490*W*W+(pe*.35*k-490*k*k),x=W/U*.55*(_e%1>.5?1:-1),L=$[Q];L.matrix.copy(le),L.matrix.elements[13]=0,L.matrix.elements[12]=L.matrix.elements[14]=0,L.matrix.premultiply(new Be().makeRotationAxis(we(ge/_e,0,-I/_e),x*(1-.6*W/U))),L.matrix.setPosition(I*(1+.06*W/U),le.elements[13]+be(I,ge)+y,ge*(1+.06*W/U)),L.matrixWorldNeedsUpdate=!0}},ot=()=>{for(let Ee in $){let be=$[Ee].matrix.clone();Ze[Ee]=[be,be.elements[12],be.elements[14]]}},st=(Ee,be)=>{let Q=(Ee-Nu)/(Ib-Nu);ve.setFromEuler(ie).premultiply(J.setFromAxisAngle(we(0,1,0),In+.22)),J.setFromAxisAngle(we(.35,.9,.25).normalize(),-.1+Q*.2+be*.0016),ve.premultiply(J),O.makeRotationFromQuaternion(ve).multiply(C).scale(we(as,as,as));let le=f.nut.attributes.position;ae=1e3;for(let ge=0;ge<le.count;ge+=3)ae=Math.min(ae,ue.fromBufferAttribute(le,ge).applyMatrix4(O).y);let I=3-.35*Q-.25*(1-Math.exp(-be/60));i.uGap.value=I,Fe(we(0,I-ae,0),ve),i.uPush.value=.25+Q*.5+.25*(1-Math.exp(-be/25))},Mt=Ee=>{if(qe===Ee)return;qe=Ee;let be=Ee==="ph",Q=be?[-2.9,11,-.2,.95]:[-10.4,6.2,-.1,1.12];for(let k of["shell","crab"])ce(k,Q[0],Q[1],Q[2],Q[3],0,0,.06);{let[k,y]=j(Q[0]-.55*Q[3],Q[1]);i.uOcc.value[0].set(k,p(k,y)+1.1*Q[3],y,1*Q[3])}ce("cockle",be?5.4:8.8,be?10.6:8.6,.7,1.25,.28,.1,-.1),ce("cockle2",be?1.4:-4.6,be?14.2:11.4,2.4,1,-.3,.2,-.05),ce("cerith",be?6.6:11.6,be?3.8:3.2,1,1.15,Math.PI/2-.12,0,.2),ce("coral",be?-2.2:2.6,be?15.4:12.6,.5,1,0,.15,.06),st(Nu,0);let le=O.clone().invert(),I=i.uNut.value,ge=(k,y,x)=>([k,x]=j(k,x),we(k,y,x)),_e=be?ge(-5.7,-3,2.6):ge(-6.6,-2.2,2.2),De=we(I.x,I.y,I.z),pe=De.clone().add(ge(-5.5,1.1,1.6)),U=z.r*1.3,W=De.clone().add(_e);z.fill(le,k=>pe.clone().lerp(W.clone().setY(W.y+U),k).add(we(-Math.sin(k*3.14)*.75,Math.sin(k*3.14)*.5,.2*Math.sin(k*6)))),z.l.copy(W).applyMatrix4(le);{let[k,y,x]=be?ct.ph:ct.pc;i.uLeafO.value.set(k,y,Math.cos(x),Math.sin(x))}ot()},ct={pc:s.leaf||[46,-10,1.2],ph:s.leaf||[34,-10,.7]};return{scene:A,casters:w,frame:(Ee,be)=>{Ae.visible=Ee.pano>0,Ae.material.uniforms.uAlpha.value=Ee.pano,b.material.uniforms.uFade.value.z=Ee.pano,Ae.material.uniforms.uIP.value.copy(be.projectionMatrixInverse),Ae.material.uniforms.uIV.value.setFromMatrix4(be.matrixWorld);let Q=we().copy(z.l).applyMatrix4(O);te.matrix.makeScale(z.r,z.r,z.r).setPosition(Q),te.matrix.multiply(C),te.matrixWorldNeedsUpdate=!0,te.material.uniforms.uDrop.value.set(Q.x,Q.y,Q.z,z.r);let le=we().subVectors(Q,be.position);te.material.uniforms.uDropA.value=(Math.atan2(le.x,-le.z)+1.66)/6.283185},H:p,nut:B,nutM:O,drop:z,dropM:te,skyO:Ae,land:b,things:$,setNut:Fe,look:je,jump:Xe,uNutS:i.uNutS.value,pose:st,layout:Mt,amount:N,get low(){return ae}}}var Gn=`
uniform sampler2D uSky, uHgt, uWav, uSandN, uSandC, uRip, uDirt; uniform vec4 uReg; uniform vec4 uGust; uniform float uSea; uniform vec4 uHole;
#define PALE vec3(.60, .475, .315)
vec2 suv(vec3 d) { return vec2(.5 + atan(d.x, -d.z) / (2. * PI), sqrt(max(0., asin(clamp(d.y, -1., 1.))) / (.5 * PI))); }
vec3 clear(vec3 d, float l) { return dec(textureLod(uSky, suv(d), l).rgb); }
vec4 land(vec2 q) { return texture(uHgt, (q - uReg.xy) / uReg.z); }
float swash(vec2 q) { return uSea + 3.2 * sin(uTime * .55 + vn(q * .0016) * 9.) + 1.4 * sin(uTime * .9 + vn(q * .004 + 7.) * 7.); }
vec3 haze(vec3 c, vec3 p, vec3 v) { float d = length(cameraPosition - p); vec3 h = clear(normalize(vec3(-v.x, .035, -v.z)), 3.); return mix(h * .92, c, exp(-d / 210000.)); }
float gust(vec2 q, float t) { float x = dot(q, vec2(.83, -.55)) * .0011 - t * .33; return uGust.x + uGust.y * smoothstep(.35, .8, vn(vec2(x, 3.))); }
float tex(vec2 q, float s) { return vn(q * s) * .6 + vn(q * s * 2.7 + 5.) * .4; }
/* \u0441\u0443\u0445\u043E\u0439 \u0438 \u043C\u043E\u043A\u0440\u044B\u0439 \u043F\u0435\u0441\u043E\u043A */
#ifdef FRAG
vec3 sandAlb(vec2 q, float l, float lod) { vec3 a = texture(uSandC, q / 37.5, l).rgb * 2., b = texture(uSandC, q.yx / 141. + .3, l).rgb * 2.; float m = vn(q * .011); vec3 c = PALE * mix(a * a, b * b, .35 + .3 * lod); return c * mix(vec3(.90, .885, .86), vec3(1.10, 1.09, 1.07), vn(q * .0031) * .55 + m * .45); }
vec3 sandNrm(vec2 q, float l, float rp) { vec2 n = (texture(uSandN, q / 200. + .31, l).xy * 2. - 1.) * .9 + (texture(uSandN, q.yx / 67., l).xy * 2. - 1.) * .55 + (texture(uSandN, q / 710., l).xy * 2. - 1.) * .55; vec2 r = (texture(uRip, vec2(q.x * .72 + q.y * .22, q.y) / 190. + (vn(q * .006) - .5) * .5, l).xy * 2. - 1.) * rp; return vec3(n.x + r.x, 0, -n.y + r.y); }
#endif
`,gc="uniform mat4 uVP; varying vec3 vP, vN;",vc=`
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`,Fu=`${Gn}${gc} uniform float uSink; void place(out vec3 p, out vec3 n) { p = vec3(position.x + uCam.x, 0, position.z + uCam.z); p.y = land(p.xz).r - uSink * smoothstep(190., 90., length(p.xz)); n = vec3(0, 1, 0); } void more() {} ${vc}`,zf=`${Gn}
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
  float sh = shadow(vP, N, SHR), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .55, veg) + uSunC * .035 * PALE);
  float f = fres(dot(normalize(N + d * .04), v)); vec3 R = reflect(-v, normalize(N + d * mix(.10, .015, film))); R.y = abs(R.y); c = mix(c, clear(R, mix(3.5, 1., film)), f * wet * mix(.55, 1., film)); c += uSunC * ggx(normalize(N + d * .16), v, uSun, mix(.42, .16, film)) * sh * wet * .6;
  float spark = step(.9965, hash(floor(q * 3.1) + floor(dot(v, vec3(37., 11., 23.)) * 4.))) * smoothstep(900., 200., dist) * dry * (1. - veg); c += uSunC * spark * sh * .55;
  float lace = texture(uDirt, q / 105. + vec2(uTime * .002, 0)).r, edge = smoothstep(7.5, .5, rise) * smoothstep(-1., .4, rise); c = mix(c, vec3(.86, .90, .92) * (uSunC / PI * .8 * sh + sky(vec3(0, 1, 0)) * .9), smoothstep(.50, .72, lace + edge * .55 - .22) * edge * .85);
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,Gf=`precision highp float; varying vec2 vU; uniform float uT; uniform vec4 uW[NW];
void main() { vec3 s = vec3(0); float foam = 0.; for (int i = 0; i < NW; i++) { vec4 w = uW[i]; float k = length(w.xy) * 6.2831853, a = 6.2831853 * dot(w.xy, vU) - uT * w.z + float(i) * 1.7, c = cos(a), q = sin(a); s += vec3(-w.xy / length(w.xy) * k * w.w * q, w.w * c); foam += k * k * w.w * c; } gl_FragColor = vec4(s, foam); }`,Uu=`${Gn} uniform vec4 uTl; varying vec3 vP; varying float vE; void main() { vec3 p = vec3(position.x + uCam.x, 0, position.z + uCam.z); float r = length(position.xz); vec4 l = land(p.xz); vE = l.g; vec4 a = textureLod(uWav, p.xz / uTl.x, clamp(log2(r / 700.), 0., 8.)); p.y = mix(swash(p.xz), uSea, smoothstep(0., 60., uSea - l.r)) + a.z * uTl.x * vE; p.xz -= a.xy * uTl.x * .011 * vE; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }`,Vf=`${Gn}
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
  float fm = smoothstep(.72 - fo * .72, 1.02 - fo * .55, lace + fo * .12); fm *= smoothstep(0., .06, fo); c = mix(c, vec3(.88, .92, .94) * (uSunC / PI * (.55 + .45 * sat(dot(n, uSun))) * sh + sky(n) * .95), fm * .93);
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,Hf=`precision highp float; varying vec2 vU; vec2 h2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float wo(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + h2(mod(i + g, n)) - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
float vs(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h2(mod(i, n)).x, h2(mod(i + vec2(1, 0), n)).x, f.x), mix(h2(mod(i + vec2(0, 1), n)).x, h2(mod(i + 1., n)).x, f.x), f.y); }
void main() { vec2 w = vU + (vec2(vs(vU, 7.), vs(vU + .5, 7.)) - .5) * .10; float l = 1. - smoothstep(0., .20, wo(w, 6.)), m = 1. - smoothstep(0., .26, wo(w + .2, 14.)), k = 1. - smoothstep(0., .35, wo(vU, 31.)); gl_FragColor = vec4(clamp((l * .75 + m * .45) * (.55 + .5 * k) * (.55 + .8 * vs(vU + .3, 5.)), 0., 1.), 0, 0, 1); }`,Wf=`precision highp float; varying vec2 vU; float h(vec2 p) { p = mod(p, 8.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vs(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float H(vec2 u) { float a = u.y * 17. + 1.9 * vs(u * 8.) + .55 * vs(u * 8. * 2. + 3.), f = fract(a); return (f < .68 ? f / .68 : (1. - f) / .32) * (.55 + .6 * vs(u * 8. + 5.)); }
void main() { float e = 1. / 512.; vec2 u = vU; gl_FragColor = vec4(vec2(H(u - vec2(e, 0)) - H(u + vec2(e, 0)), H(u - vec2(0, e)) - H(u + vec2(0, e))) * 1.35 + .5, 0, 1); }`,Ou=`
vec3 sway(vec3 b, float h, float t) { float g = gust(b.xz, t), k = h * h * .0000145; return vec3(.83, 0, -.55) * k * (g * 2.4 + sin(t * .9 + b.x * .01) * .6 * (.3 + g) + sin(t * 2.1 + b.z * .02) * .15); }`,Bu=`${Gn}${gc}${Ou} attribute vec4 iA, iB; attribute vec3 iC; attribute vec4 color; varying vec4 vC; varying vec3 vW;
void place(out vec3 p, out vec3 n) { float a = iB.x, tl = iB.y, c = cos(a), s = sin(a), r = length(position), g = gust(iC.xz, uTime), ph = iB.z * 6.283;
  vec3 q = position, m = normal; float ct = cos(tl), st = sin(tl); q = vec3(q.x * ct - q.y * st, q.x * st + q.y * ct, q.z); m = vec3(m.x * ct - m.y * st, m.x * st + m.y * ct, m.z);
  float al = uv.y, fl = color.a * 6.283, big = r * r * .000036; q.y += big * (sin(uTime * 1.35 + ph) * (4. + 13. * g) - g * 11.); q.z += big * (sin(uTime * 1.05 + ph * 1.7) * (3. + 9. * g) + g * 7. * sin(a));
  q += normal * al * al * (sin(uTime * (4.2 + 2.2 * color.a) + fl + r * .02) * (.5 + 2.6 * g)) + vec3(0, 1, 0) * al * al * sin(uTime * 2.7 + fl * 2.) * (.4 + 1.6 * g);
  p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) * iA.w + iA.xyz + sway(iC, iA.y - iC.y, uTime); n = vec3(m.x * c + m.z * s, m.y, m.z * c - m.x * s); }
void more() { vC = color; vC.rgb = color.rgb * color.rgb * vec3(.60, .70, .66) * (.80 + .40 * iB.w); vW = vec3(uv, length(position)); } ${vc}`,qf=`${Gn}
varying vec3 vP, vN, vW; varying vec4 vC;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 col = vC.rgb, tv = vec3(1); float x = vW.x;
  #ifdef VEIN
  float w = fwidth(x) + 1e-4, k = step(.001, vW.y), mr = smoothstep(.055 + w, .02, abs(x - .5)) * k, fr = x * 15., lw = fwidth(fr), ln = (1. - smoothstep(.10, .24 + lw, abs(fract(fr) - .5))) * smoothstep(1.1, .3, lw) * k; float cr = smoothstep(.55, .75, vn(vec2(x * 40., vW.y * 46.))) * smoothstep(.8, .1, lw) * k; col *= 1. - .16 * ln + .25 * mr; tv = vec3(1. - .42 * ln - .5 * mr - .14 * cr); N = normalize(N + (x - .5) * .5 * dFdx(vP) * 0. + vec3(ln, 0, ln) * .06); col *= .86 + .28 * vn(vec2(x * 8., vW.y * 24.) + vC.a * 50.); col = mix(col, vec3(.20, .115, .045), smoothstep(.80, .90, vn(vec2(x * 4., vW.y * 13.) + vC.a * 90.)) * .55 * k * step(.55, fract(vC.a * 7.3)));
  #endif
  float sh = shadow(vP, N, SHR * 1.2), nl = dot(N, uSun), ao = mix(.34, 1., smoothstep(20., 230., vW.z)); vec3 up = mix(N, vec3(0, 1, 0), .35);
  float dry = smoothstep(.0, .06, col.r - col.g); vec3 T = col * mix(vec3(2.9, 3.0, .60), vec3(1.5, 1.2, .8), dry) * tv; vec3 c = col * (uSunC / PI * max(0., nl) * sh + sky(normalize(up)) * ao) + T * (uSunC / PI * max(0., -nl) * sh * .85 + sky(-N) * ao * .30);
  float f = fres(dot(N, v)); c += clear(normalize(reflect(-v, N) * vec3(1, .9, 1) + vec3(0, .12, 0)), 4.) * f * ao * .32 * (1. - dry) + uSunC * ggx(N, v, uSun, .34) * sh * .5;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,ku=`${Gn}${gc}${Ou} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x); vec3 q = position * iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; p += sway(iA.xyz, q.y, uTime); n = vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s); } void more() { vC = color; vO = position; vU = uv; } ${vc}`,Xf=`${Gn}
varying vec3 vP, vN, vO; varying vec4 vC; varying vec2 vU;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), a = vU.x * 6.283; vec2 cs = vec2(cos(a), sin(a)); float r = vU.y + .10 * (vn3(vec3(cs * 1.6, vU.y * .4)) - .5), f = fract(r), id = floor(r);
  float st = vn3(vec3(cs * 17., vO.y * .05)) * .6 + vn3(vec3(cs * 46., vO.y * .12)) * .4, lum = vn3(vec3(cs * 3., vO.y * .035 + id * 3.)); float scar = smoothstep(.16, .02, f) + smoothstep(.93, 1., f) * .8, crack = smoothstep(.66, .78, st) * smoothstep(.12, .3, f);
  vec3 col = mix(vec3(.205, .172, .138), vec3(.315, .275, .225), lum) * (.62 + .62 * st) * (.75 + .5 * vC.r); col *= 1. - .50 * scar; col *= 1. - .45 * crack; col = mix(col, vec3(.34, .35, .27), smoothstep(.62, .74, vn3(vO * .06 + 4.)) * .35); float br = vC.a; col *= mix(1., .7, br);
  vec3 g = vec3(0, 1, 0) * (smoothstep(.22, 0., f) - smoothstep(.86, 1., f)) * .55 + normalize(cross(vec3(0, 1, 0), N)) * (vn3(vec3(cs * 17. + .25 * vec2(-cs.y, cs.x), vO.y * .05)) - vn3(vec3(cs * 17. - .25 * vec2(-cs.y, cs.x), vO.y * .05))) * 1.1; vec3 n = normalize(N + g * smoothstep(3500., 400., dist));
  float sh = shadow(vP, N, SHR * 1.2), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .72, scar) + uSunC * .10 * PALE * sat(.6 - n.y) * exp(-max(0., vP.y) / 260.)); c += uSunC * ggx(n, v, uSun, .62) * sh * .4;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,zu=`${Gn}${gc}${Ou} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO;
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
void more() { vC = color; vC.rgb *= color.rgb; vO = position; } ${vc}`.replace("void place","uniform vec2 uCrab; void place"),Kf=`${Gn}
varying vec3 vP, vN, vO; varying vec4 vC; uniform vec4 uMat;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP), col = vC.rgb; if (dot(N, v) < 0. && uMat.w < .5) N = -N; vec3 q = vO * uMat.x; float e = .35, h = vn3(q) * .6 + vn3(q * 2.9) * .4, hx = vn3(q + vec3(e, 0, 0)) * .6 + vn3((q + vec3(e, 0, 0)) * 2.9) * .4, hy = vn3(q + vec3(0, e, 0)) * .6 + vn3((q + vec3(0, e, 0)) * 2.9) * .4, hz = vn3(q + vec3(0, 0, e)) * .6 + vn3((q + vec3(0, 0, e)) * 2.9) * .4;
  vec3 n = normalize(N - (vec3(hx, hy, hz) - h) * uMat.y); col *= 1. + (h - .5) * uMat.y * .9; float eye = step(max(col.r, col.g), .02) * step(.9, vC.a);
  #ifdef CROWN
  float fb = smoothstep(.85, .95, vC.a); col *= mix(1., .62 + .7 * h, fb);
  #endif
  float sh = shadow(vP, N, SHR * 1.2), nl = dot(n, uSun); vec3 c = col * (uSunC / PI * max(0., nl) * sh + sky(n) * .92 + uSunC * .10 * PALE * sat(.4 - n.y) * exp(-max(0., vP.y) / 300.));
  #ifdef BUSH
  c += col * vec3(2., 2.3, .6) * uSunC / PI * max(0., -nl * .8 + .15) * sh * .4;
  #endif
  c += clear(normalize(reflect(-v, n) * vec3(1, .9, 1) + vec3(0, .15, 0)), 3.) * min(fres(dot(n, v)), mix(.09, 1., eye)) * mix(mix(.35, .10, uMat.w), 1., eye) + uSunC * ggx(n, v, uSun, mix(uMat.z, .08, eye)) * sh * mix(.6, .12, uMat.w * (1. - eye));
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`,jf=`${Gn}
varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = clear(normalize(vec3(d.x, max(d.y, .0015), d.z)), 0.); float s = dot(d, uSun); c += uSunC * (smoothstep(.99990, .99996, s) * 160. + pow(sat(s), 1600.) * 2.0 + pow(sat(s), 130.) * .13); gl_FragColor = vec4(c, 1); }`,Gu=`precision highp float; varying vec2 vU; uniform vec4 uReg; uniform float uSea; uniform vec4 uRing; uniform vec3 uPass;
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
}`;var xc=-50,Vn=[-24500,-15500,48e3],oa=[-50,-66.5,90,70],Yf=[60,-60],Jf=[4200,900,230],Db=2.39996,Nb=64,er={at:[305,0,-275],top:[-262.2,835,243.4]},Fb=[[197.1,925,-14],[240.6,715,-14.1],[142.8,1075,5.8],[330.9,605,11.1]];async function Zf({gl:i,U:e,L:t,add:n,mat:s,veg:r,blitTo:a,maps:c}){let o=zn(5),l=new _i,u=[],d=we(),h=new Dt,m={uSky:{value:c.sky},uHgt:{value:null},uWav:{value:null},uSandN:{value:c.sandN},uSandC:{value:c.sandC},uRip:{value:null},uDirt:{value:null},uReg:{value:new Ve(...Vn,0)},uGust:{value:new Ve(.12,.45,0,0)},uSea:{value:xc},uHole:{value:new Ve(0,0,3,0)},uTl:{value:new Ve(...Jf,0)},uSink:{value:0},uCrab:{value:new Je}},v=(U,W,k={},y={},x={})=>s(U,W,{...m,...k},y,{FAR:1,...x}),S=(U,W,k,y={},x=!0)=>n(U,W,k,x,l,u,y),g=(U,W={})=>new Ot(U,U,{type:qt,depthBuffer:!1,wrapS:gn,wrapT:gn,minFilter:bn,generateMipmaps:!0,...W}),f=g(1024,{wrapS:hn,wrapT:hn,minFilter:_t,generateMipmaps:!1});a(Gu,{uReg:m.uReg,uSea:m.uSea,uRing:{value:new Ve(...oa)},uPass:{value:we(...Yf,0)}},f),m.uHgt.value=f.texture;let M=new Ot(512,512,{type:kt,depthBuffer:!1});a(Gu,{uReg:m.uReg,uSea:m.uSea,uRing:{value:new Ve(...oa)},uPass:{value:we(...Yf,0)}},M);let A=new Float32Array(512*512*4);i.readRenderTargetPixels(M,0,0,512,512,A),M.dispose();let w=(U,W)=>{let k=at((U-Vn[0])/Vn[2]*512-.5,0,510.9),y=at((W-Vn[1])/Vn[2]*512-.5,0,510.9),x=k|0,L=y|0,q=k-x,H=y-L,Z=(se,X)=>A[(X*512+se)*4];return Ke(Ke(Z(x,L),Z(x+1,L),q),Ke(Z(x,L+1),Z(x+1,L+1),q),H)},E=g(1024,{type:en,anisotropy:4});a(Hf,{},E),m.uDirt.value=E.texture;let b=g(512,{type:en,anisotropy:4});a(Wf,{},b),m.uRip.value=b.texture;let p=36,_=[];for(let U=0;U<p;U++){let W=1.2*1.105**U*(.9+o()*.2),k=2.86+(o()+o()-1)*Ke(.5,1.5,U/p),y=Math.round(W*Math.cos(k))||1,x=Math.round(W*Math.sin(k)),L=Math.hypot(y,x)*6.2832;_.push(new Ve(y,x,Math.sqrt(981*L/Jf[0])*.8,(U<5?.034:.03)*(.7+o()*.6)/L))}let P={uT:{value:0},uW:{value:_}},R=g(t.wave||512,{anisotropy:4});m.uWav.value=R.texture;let D=U=>{P.uT.value=U,a(Gf,P,R,{NW:p})},N=(U,W,k,y,x=1)=>{let L=new Float32Array((k*y+1)*3),q=new Uint32Array((k-1)*y*6+y*3),H=0;for(let se=0;se<k;se++){let X=U*(W/U)**(se/(k-1))**x;for(let K=0;K<y;K++){let ye=(K+(se&1)*.5)/y*6.283185;if(L.set([Math.cos(ye)*X,0,Math.sin(ye)*X],(se*y+K+1)*3),se<k-1){let Te=(K+1)%y,F=se*y+1,re=F+y;q.set(se&1?[F+K,F+Te,re+Te,F+K,re+Te,re+K]:[F+K,F+Te,re+K,F+Te,re+Te,re+K],H),H+=6}}}for(let se=0;se<y;se++)q.set([0,1+(se+1)%y,1+se],H),H+=3;let Z=new Tt;return Z.setAttribute("position",new mt(L,3)),Z.setIndex(new mt(q,1)),Z},C=S(N(20,42e3,t.far?230:170,t.far?384:256),v(Fu,zf,{},{side:At}),Fu,{},!1),O=S(N(30,3e6,t.far?280:190,t.far?448:288),v(Uu,Vf,{},{side:At}),Uu,{},!1);O.renderOrder=2,C.renderOrder=1;let B=S(new Tt().setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),v("varying vec2 vQ; void main() { vQ = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",jf,{uIP:{value:new Be},uIV:{value:new et}},{depthWrite:!1,depthFunc:Fi}),"",{},!1);B.renderOrder=9;let z=[{hero:1,x:er.at[0],z:er.at[2],y:0,s:1,yaw:0,top:er.top,k:-1,tint:.5}],G=(U,W,k)=>z.every(y=>Math.hypot(y.x-U,y.z-W)>k),$=(U,W)=>Math.atan2(w(U,W+500)-w(U,W-500),w(U+500,W)-w(U-500,W)),j=(U,W,k,y=1,x)=>{let L=w(U,W);if(L<xc+32)return;let q=x??Math.PI+$(U,W)+(o()-.5)*1.7;z.push({x:U,z:W,y:L-6,k,s:y,yaw:-q,top:Fb[k],tint:o()})};j(-760,130,3,1,2.6);for(let[U,W,k]of[[14,6,0],[17,2,1],[15,-4,2],[-3,-9,1],[-9,-10,0],[4,-10,2],[10,-8,0],[-15,-8,2],[21,5,3],[-16,4,0],[-23,1,1],[25,-2,0],[30,5,1]])j(U*100,-W*100,k,.9+o()*.25);for(let U=0;U<9e3&&z.length<(t.far?210:150);U++){let W=Vn[0]+o()*Vn[2],k=Vn[1]+o()*36e3;w(W,k)>xc+46+o()*40&&Math.hypot(W,k)>1200&&G(W,k,250+o()*330)&&j(W,k,o()*4|0,.75+o()*.42)}{let U=[(oa[0]-oa[2]+4)*100,oa[1]*100];j(U[0]+120,U[1]-90,1,1,.6),j(U[0]-210,U[1]+160,0,.86,2.4)}let ce=z.map(U=>{let W=U.hero?28:21+(o()*6|0),k=Math.cos(U.yaw),y=Math.sin(U.yaw),x=U.x+(U.top[0]*k+U.top[2]*y)*U.s,L=U.z+(U.top[2]*k-U.top[0]*y)*U.s,q=U.y+U.top[1]*U.s;return U.cx=x,U.cy=q,U.cz=L,Array.from({length:W},(H,Z)=>{let se=Z/(W-1),X=at(Math.round(se*7.6-.3+(o()-.5)*.7),0,7),K=U.s*(.9+o()*.16);return{t:X,d:[x,q+6-se*34*U.s,L,K,Z*Db+U.tint*9+(o()-.5)*.35,(o()-.5)*.22,o(),o(),U.x,U.y,U.z]}})});ce[0]=ce[0].filter(U=>{let W=U.d[4],k=Math.cos(W)*-.45-Math.sin(W)*.89;return U.t<2||k<(U.t<4?.9:.3)});let te=Array(8).fill(0);ce.flat().forEach(U=>te[U.t]++);let he=(U,W,k)=>{let y=new ei;y.index=U.index;for(let x in U.attributes)y.setAttribute(x,U.attributes[x]);for(let[x,L]of W)y.setAttribute(x,new Zt(new Float32Array(k*L),L).setUsage(Pl));return y.instanceCount=0,y},Ae=["a","b","c"],ie=Ae.map(U=>v(Bu,qf,{},{side:At},U==="a"?{VEIN:1}:{})),ve=Ae.map((U,W)=>Array.from({length:8},(k,y)=>S(he(r[`l${y}${U}`],[["iA",4],["iB",4],["iC",3]],W?te[y]:Math.min(te[y],Nb)),ie[W],Bu))),J=v(ku,Xf,{},{side:At}),ue=[-1,0,1,2,3].map(U=>{let W=z.filter(x=>x.k===U),k=S(he(r[U<0?"trunk":`t${U}`],[["iA",4],["iB",4]],W.length),J,ku),y=k.geometry.attributes;return W.forEach((x,L)=>{y.iA.setXYZW(L,x.x,x.y,x.z,x.s),y.iB.setXYZW(L,x.yaw,0,0,x.tint)}),k.geometry.instanceCount=W.length,k}),ae="",Ie=(U,W)=>{let k=[],y=new Jn;W||y.setFromProjectionMatrix(new Be().multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse));let x=z.map(H=>{if(W)return 1;let Z=Math.hypot(H.cx-U.position.x,H.cz-U.position.z,(H.cy-U.position.y)*.5);return Z<1500||y.intersectsSphere(new an(we(H.cx,H.cy,H.cz),620))?Z<t.lodA?0:Z<t.lodB?1:2:-1});k.push(...x);let L=k.join();if(L===ae)return;ae=L;let q=ve.map(()=>Array(8).fill(0));z.forEach((H,Z)=>{if(!(x[Z]<0))for(let se of ce[Z]){let X=x[Z];!X&&q[0][se.t]>=ve[0][se.t].geometry.attributes.iA.count&&(X=1);let K=ve[X][se.t].geometry.attributes,ye=q[X][se.t]++,Te=se.d;K.iA.setXYZW(ye,Te[0],Te[1],Te[2],Te[3]),K.iB.setXYZW(ye,Te[4],Te[5],Te[6],Te[7]),K.iC.setXYZ(ye,Te[8],Te[9],Te[10])}}),ve.forEach((H,Z)=>H.forEach((se,X)=>{let K=se.geometry;K.instanceCount=q[Z][X],se.visible=q[Z][X]>0,se.userData.on=se.visible;for(let ye of["iA","iB","iC"])K.attributes[ye].needsUpdate=!0}))},qe=(U,W,k,y,x=!0)=>{let L=S(he(r[U],y.BIRD?[["iA",4],["iB",4],["iD",4]]:[["iA",4],["iB",4]],W.length),v(zu,Kf,{uMat:{value:new Ve(...k)}},{side:At},y),zu,y,x),q=L.geometry.attributes;return W.forEach((H,Z)=>{q.iA.setXYZW(Z,...H[0]),q.iB.setXYZW(Z,...H[1])}),L.geometry.instanceCount=W.length,L},Fe=qe("crown",[[[...er.at,1],[0,...er.at]]],[.55,.9,.6,0],{CROWN:1}),je=[[],[],[]],Ze=[];for(let U=0;U<14e3&&je[0].length+je[1].length+Ze.length<(t.far?420:260);U++){let W=U<700,k=W?(o()-.5)*7e3:Vn[0]+o()*Vn[2],y=W?(o()-.1)*1800:Vn[1]+o()*36e3,x=w(k,y);if(x<xc+62+o()*30||Math.hypot(k,y)<1050||k>0&&k<900&&y<200)continue;let L=.7+o()*1.25,q=[[k,x-8,y,L*(W?1:1.35)],[o()*6.28,0,.62+o()*.4,0]];W?je[o()*2|0].push(q):Ze.push(q)}let Xe=[.05,.25,.5,1];qe("bush0",je[0],Xe,{BUSH:1}),qe("bush1",je[1],Xe,{BUSH:1}),qe("bushc",Ze,Xe,{BUSH:1});let ot=(U,W,k,y=1,x=0)=>[[U,w(U,W)+x,W,k],[o()*6.28,0,y,0]],st=[.09,.9,.6,0];qe("rock0",[ot(1480,-330,.9),ot(2650,420,1.1),ot(-1750,-260,.8)],st,{}),qe("rock1",[ot(1560,-250,1),ot(1390,-385,.7),ot(-1660,-190,1.1),ot(740,420,.7)],st,{}),qe("rock2",[ot(1610,-390,.6),ot(3300,-350,1),ot(-2900,100,1)],st,{}),qe("drift0",[ot(1050,-520,1,1,2),ot(-1200,-560,.8,1,2)],[.16,.8,.7,0],{}),qe("drift1",[ot(620,210,.8,1,2),ot(2100,-480,1,1,2)],[.16,.8,.7,0],{});let Mt=qe("crabg",[ot(0,0,1)],[6,.5,.4,0],{CRAB:1}),ct=qe("bird",Array.from({length:18},()=>[[0,0,0,1],[0,0,1,0]]),[.3,.05,.5,0],{BIRD:1}),It=Array.from({length:18},(U,W)=>{let k=1300+o()*1700,y=-770-o()*130+Math.max(0,k-2600)*.1,x=(3e3-k)/1700;return{x:k,z:y,h:w(k,y),yaw:o()*6.28,go:4.3+x*.55+o()*.35,a:2.5+(o()-.5)*.9,f:1+o()*.3,ph:o()*9,up:.8+o()*.5,i:W}}),Ee=[560,-318],be=(U,W,k)=>{let y=(W-U.go)/1.45,x=ct.geometry.attributes,L=U.i;if(y<0){x.iA.setXYZW(L,U.x,U.h+4,U.z,1),x.iB.setXYZW(L,U.yaw,0,1,0),x.iD.setXYZW(L,1.15,-2.9,0,.25);return}let q=420*y+330*y*y,H=U.h+4+520*U.up*y+90*y*y,Z=U.a+Math.sin(y*1.3+U.ph)*.35,se=U.x+Math.cos(Z)*q,X=U.z-Math.sin(Z)*q*.8,K=Math.sin(k*21*U.f+U.ph);x.iA.setXYZW(L,se,H,X,1),x.iB.setXYZW(L,Z-Math.PI/2,0,1,0),x.iD.setXYZW(L,.15+K*.85,-.5*Math.cos(k*21*U.f+U.ph)-.2,Math.sin(y*2+U.ph)*.35,-.42*Math.exp(-y))},Q=(U,W)=>{It.forEach(Z=>be(Z,U,W));for(let Z of["iA","iB","iD"])ct.geometry.attributes[Z].needsUpdate=!0;ct.visible=U<8.5;let k=at((U-5.45)/.75,0,1),y=k*k*(3-2*k),x=Ee[0]+46*(1-y),L=Ee[1]+30*(1-y),q=Mt.geometry.attributes,H=ke(.86,1,k);q.iA.setXYZW(0,x,w(x,L)-H*9,L,1.25),q.iB.setXYZW(0,.55,0,1,0),q.iA.needsUpdate=q.iB.needsUpdate=!0,Mt.visible=U<8.5&&H<.99,m.uCrab.value.set(k*26,k>0&&k<1?1:.12),m.uHole.value.set(...Ee,4.2,1)},le=[[0,205,2.5,-49,100,3.2,-58],[1.2,166,1.8,-56,74,3.6,-52],[2.3,124,1.25,-59.6,42,3.4,-36],[3.4,84,1.05,-47,12,3.4,-11],[4.5,48,.95,-29.5,4.5,3.6,-4.4],[5.5,21,.75,-13.2,2.4,3.2,-2],[6.3,8.4,.75,-5.2,1.7,3.6,-1.4],[7.05,3.5,3,-1,.7,7.6,-.5],[8,1.35,7.35,1.05,.1,8.75,-.35]],I=(U,W)=>{let k=0;for(;k<le.length-2&&U>le[k+1][0];)k++;let y=le[k],x=le[k+1],L=x[0]-y[0],q=at((U-y[0])/L,0,1),H=(Z,se)=>Z<=0?(le[1][se]-le[0][se])/(le[1][0]-le[0][0]):Z>=le.length-1?(le[Z][se]-le[Z-1][se])/(le[Z][0]-le[Z-1][0])*.35:(le[Z+1][se]-le[Z-1][se])/(le[Z+1][0]-le[Z-1][0]);return[0,1,2].map(Z=>{let se=W+Z,X=q*q,K=X*q;return((2*K-3*X+1)*y[se]+(K-2*X+q)*L*H(k,se)+(3*X-2*K)*x[se]+(K-X)*L*H(k+1,se))*100})},ge=(U,W,k)=>{d.copy(k.position),D(W),Q(U,W),Ie(k),B.material.uniforms.uIP.value.copy(k.projectionMatrixInverse),B.material.uniforms.uIV.value.setFromMatrix4(k.matrixWorld)},_e=(U,W)=>{let k=[U,W,U].map(L=>(L*=.1031,L-Math.floor(L))),y=k[0]*(k[1]+33.33)+k[1]*(k[2]+33.33)+k[2]*(k[0]+33.33);k=k.map(L=>L+y);let x=(k[0]+k[1])*k[2];return x-Math.floor(x)},De=(U,W)=>{let k=Math.floor(U),y=Math.floor(W),x=(U-k)**2*(3-2*(U-k)),L=(W-y)**2*(3-2*(W-y));return Ke(Ke(_e(k,y),_e(k+1,y),x),Ke(_e(k,y+1),_e(k+1,y+1),x),L)};return{scene:l,casters:u,gustAt:(U,W,k)=>m.uGust.value.x+m.uGust.value.y*ke(.35,.8,De((U*.83-W*.55)*.0011-k*.33,3)),birds:ct,update:ge,spline:I,spread:Ie,H:w,I:m,HERO:er,palms:z,reset:()=>{ae=""}}}var Ub='"Segoe UI Variable Text","Segoe UI",Inter,sans-serif',Ob={weather:'<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.6 1.4A3.4 3.4 0 0 1 17 18z"/><path d="M16 4.5v-1M20 8h1M19 5l.8-.8"/>',timer:'<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M10 3h4"/>',share:'<path d="M12 15V4M8 7.5L12 4l4 3.5M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',zip:'<path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11.5zM10 4v2M12 6v2M10 8v2M12 10v2"/><rect x="9.5" y="13" width="3" height="4" rx="1"/>',swap:'<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>',prev:'<path class="fill" d="M18 6v12l-8-6z"/><path d="M7 6v12"/>',next:'<path class="fill" d="M6 6v12l8-6z"/><path d="M17 6v12"/>',pause:'<path d="M9 6v12M15 6v12" stroke-width="3.6"/>',drop:'<path d="M12 3.5c3.4 4.3 5.6 7 5.6 10a5.6 5.6 0 0 1-11.2 0c0-3 2.200-5.700 5.600-10z"/>',wind:'<path d="M4 9h10a2.6 2.6 0 1 0-2.500-3.300M4 13h14a2.800 2.800 0 1 1-2.700 3.600M4 17h7"/>'},bc=[{t:"\u041F\u0440\u0438\u0431\u043E\u0439",a:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",bg:"c1.webp",c:"#7fc4de",len:204},{t:"\u041E\u0433\u043D\u0438 \u0432 \u0437\u0430\u043B\u0438\u0432\u0435",a:"\u0422\u0438\u0445\u0438\u0439 \u044D\u0444\u0438\u0440",bg:"c2.webp",c:"#e59ad0",len:178},{t:"\u041F\u0435\u0441\u043E\u043A",a:"\u0414\u043E\u043B\u0433\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430",bg:"c3.webp",c:"#ff9a5c",len:231}],tr={pill:[13.2,2.9],home:[17,8.2],tall:[12.4,14.8],music:[15,2.9],timer:[15,2.9],msg:[15,3.35],file:[15,5.9],rain:[15,5.9]};function $f({touch:i,base:e=""}){let t=document.createElement("canvas"),n=i?72:104,s=17.4,r=15;t.width=Math.round(s*n),t.height=Math.round(r*n);let a=t.getContext("2d"),c={};for(let N of bc){let C=new Image;C.src=e+N.bg,c[N.bg]=C}let o=600,l=116,u=(N,C,O,B,z,G)=>{a.beginPath(),a.roundRect(N,C,O,B,z),a.fillStyle=G,a.fill()},d=(N,C,O,B)=>{a.beginPath(),a.arc(N,C,O,0,7),a.fillStyle=B,a.fill()},h=(N,C,O,B,z=600,G="#fff",$="left")=>{a.font=`${z} ${B}px ${Ub}`,a.fillStyle=G,a.textAlign=$,a.textBaseline="middle",a.fillText(N,C,O)},m=(N,C,O,B,z)=>{a.save(),a.beginPath(),a.roundRect(C,O,B,B,z),a.clip(),c[N]?.complete&&a.drawImage(c[N],C,O,B,B),a.restore()},v={},S=N=>v[N]||=(()=>{let C=document.createElement("div");return C.innerHTML=`<svg viewBox="0 0 24 24">${Ob[N]}</svg>`,[...C.firstChild.children].map(O=>{let B=G=>+O.getAttribute(G)||0,z=new Path2D(O.getAttribute("d")||void 0);return O.tagName==="circle"&&z.arc(B("cx"),B("cy"),B("r"),0,7),O.tagName==="rect"&&z.roundRect(B("x"),B("y"),B("width"),B("height"),B("rx")),[O.classList.contains("fill"),z,B("stroke-width")]})})(),g=(N,C,O,B,z="#fff",G=1.6)=>{a.save(),a.translate(C-B/2,O-B/2),a.scale(B/24,B/24),a.strokeStyle=a.fillStyle=z,a.lineCap=a.lineJoin="round";for(let[$,j,ce]of S(N))a.lineWidth=ce||G,$?a.fill(j):a.stroke(j);a.restore()},f=(N,C,O,B,z,G)=>{for(let $=0;$<B;$++){let j=O*at(.25+.75*Math.abs(Math.sin(G*(3.1+$*.37)+$*1.9)),.2,1);u(N+$*O*.24,C-j/2,O*.13,j,O*.065,z)}},M=(N,C,O,B,z,G)=>{a.lineWidth=B,a.lineCap="round",a.strokeStyle="rgba(255,255,255,.16)",a.beginPath(),a.arc(N,C,O,0,7),a.stroke(),a.strokeStyle=z,a.beginPath(),a.arc(N,C,O,-1.571,-1.571+6.283*G),a.stroke()},A={},w=(N,C,O,B,z="Idle")=>{let G=A[N]||=new Pets.Pet(N);G.Mood=z,a.save(),a.translate(C,O),a.scale(B/30,B/30),G.draw(a),a.restore()},E=(N,C,O,B,z)=>{let G=a.createLinearGradient(0,C,0,C+B);G.addColorStop(0,"#242424"),G.addColorStop(1,"#181818"),u(N,C,O,B,z,G)},b=()=>new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"}),p=()=>new Date().toLocaleDateString("ru",{weekday:"long",day:"numeric",month:"long"}),_={pet:"fox",tr:2,left:1500,temp:29,msg:"\u0421\u043A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u0442 \u043E\u0441\u0442\u0440\u043E\u0432",who:"\u0410\u043D\u044F"},P=N=>`${N/60|0}:${String(N%60|0).padStart(2,"0")}`,R={pill(){w(_.pet,26,14,88),h(b(),o/2,l/2+2,42,600,"#fff","center"),g("weather",o-122,l/2,34),h(`${_.temp}\xB0`,o-32,l/2+2,30,600,"#fff","right")},home(N){let C=bc[_.tr];if(o<600){E(14,14,206,206,46),w(_.pet,32,52,170),h(b(),240,66,78,650),h(p().split(", ")[0]+",",243,124,23,400,"#b0b0b0"),h(p().split(", ")[1]||"",243,154,23,400,"#b0b0b0"),E(14,234,o-28,118,46),g("weather",66,293,58),h(`${_.temp}\xB0`,116,294,52,600),h("\u041C\u0430\u043B\u0435",o-40,294,26,400,"#b0b0b0","right"),E(14,366,o-28,l-380,46),m(C.bg,32,384,104,26),h(C.t,156,416,32),h(C.a,156,454,24,400,"#a5a5a5"),f(o-96,434,50,5,C.c,N);let B=N%C.len/C.len;u(34,518,o-68,8,4,"#3a3a3a"),u(34,518,(o-68)*B,8,4,"#fff")}else{E(14,14,176,l-28,44),w(_.pet,30,92,146),h(b(),214,66,78,650),h(p(),217,122,21,400,"#b0b0b0"),E(o-194,14,180,134,44),g("weather",o-148,58,44),h(`${_.temp}\xB0`,o-34,58,46,600,"#fff","right"),h("\u041C\u0430\u043B\u0435",o-34,112,20,400,"#b0b0b0","right"),E(204,160,o-218,l-174,44),m(C.bg,222,178,82,20),h(C.t,322,203,27),h(C.a,322,236,20,400,"#a5a5a5"),f(o-90,218,48,5,C.c,N);let B=N%C.len/C.len;u(222,284,o-254,6,3,"#3a3a3a"),u(222,284,(o-254)*B,6,3,"#fff")}},music(N){let C=bc[_.tr];w(_.pet,26,14,88,"Music"),m(C.bg,128,24,68,18),h(C.t,214,44,28),h(C.a,214,76,20,400,"#a5a5a5"),f(o-92,58,54,5,C.c,N)},timer(N){let C=_.left;M(62,l/2,27,6,"#ff9f0a",C/1500),h(P(C),o/2,l/2+2,46,600,"#ff9f0a","center"),w(_.pet,o-118,14,88,"Think")},msg(){d(72,l/2,42,"#2a9fd8"),h("\u0410",72,l/2+2,38,600,"#fff","center"),h(_.who,136,44,27),a.save(),a.beginPath(),a.rect(136,62,o-176,50),a.clip(),h(_.msg.slice(0,Math.round(_.msg.length*(_.type??1))),136,84,25,400,"#c4c4c4"),a.restore()},file(){[["share","\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F"],["zip","\u0421\u0436\u0430\u0442\u044C \u0432 ZIP"],["swap","\u0421\u0434\u0435\u043B\u0430\u0442\u044C PDF"]].forEach(([N,C],O)=>{let B=18+O*190;E(B,18,184,142,34),g(N,B+92,72,46,"#fff",1.4),h(C,B+92,128,20,500,"#fff","center")}),u(34,180,26,34,4,"#fff"),u(34,196,26,11,0,"#2f7ddb"),h("\u043E\u0442\u0447\u0451\u0442.docx",74,198,22,500),h("240 \u041A\u0411",o-34,198,19,400,"#a5a5a5","right")},rain(){h(`${_.temp}\xB0`,32,66,84,600),h("\u041B\u0438\u0432\u0435\u043D\u044C",36,130,26,500),h("\u041C\u0430\u043B\u0435",36,164,21,400,"#a5a5a5"),g("weather",226,62,62),[["drop","94%"],["wind","11 \u043C/\u0441"]].forEach(([N,C],O)=>{g(N,208,126+O*42,28,"#a5a5a5"),h(C,234,127+O*42,21,500,"#d8d8d8")});for(let N=0;N<8;N++){let C=352+N*29,O=[96,124,108,70,44,26,16,12][N];u(C,34,15,146,8,"#262626"),u(C,180-O,15,O,8,"#4aa3e8"),N%2===0&&h(String((new Date().getHours()+N)%24),C+8,204,17,400,"#a5a5a5","center")}}};return R.tall=R.home,{cv:t,draw:(N,C,O,B,z,G,$)=>{for(let j in A)A[j].tick(Math.min(.05,$));a.setTransform(1,0,0,1,0,0),a.fillStyle="#000",a.fillRect(0,0,t.width,t.height);for(let[j,ce]of[[O,1-at(z*3.5,0,1)],[B,at((z-.28)*2,0,1)]]){if(ce<=0||!j)continue;let[te,he]=tr[j],Ae=n/40;o=te*40,l=he*40,a.setTransform(Ae,0,0,Ae,t.width/2-o/2*Ae,t.height/2-l/2*Ae),a.globalAlpha=ce,a.save(),a.beginPath(),a.roundRect(0,0,o,l,Math.min(l/2,68)),a.clip(),R[j](G),a.restore();let ie=a.createLinearGradient(0,0,o,0);ie.addColorStop(.06,"rgba(255,140,80,0)"),ie.addColorStop(.5,"rgba(255,140,80,.55)"),ie.addColorStop(.94,"rgba(255,140,80,0)"),a.globalAlpha=1}},S:_,CW:s,CH:r,TR:bc,mix:Ke,pets:A}}var nr=22,Vu=30,Bb=we(0,1,0),kb=new Be,ca=(i,e,t=0)=>{let n=new yt().setFromRotationMatrix(kb.lookAt(i,e,Bb));return t?n.multiply(new yt().setFromAxisAngle(we(0,0,1),t)):n};function Qf({U:i,near:e,far:t,tale:n,cap:s,mouse:r,opt:a}){let c={pc:{fov:33,d:[45,39],a:[-.21,.21],h:[5,3.9],look:7.2,sx:.285,sy:-.02,f:[38,33]},ph:{fov:47,d:[45,40],a:[-.13,.13],h:[9.2,7.6],look:7.4,sx:.02,sy:.4,f:[38.5,34]}},o=(b,p,_)=>{let P=p<_,R=P?c.ph:c.pc,D=ke(nr,Vu,b)*.6+(b-nr)/(Vu-nr)*.4,N=Ke(...R.a,D)+r.x*.035,C=Ke(...R.d,D),O=Math.max(2.1,Ke(...R.h,D)-r.y*.7),B=R.fov*(P?at(.46/(p/_),1,1.12):at(1.5/(p/_),1,1.18)),z=we(Math.sin(N)*C,O,Math.cos(N)*C),G=Math.tan(B*Math.PI/360)*C;return{pos:z,q:ca(z,we(0,O,0)),fov:B,sx:P?R.sx:R.sx*at(2.5-.94*p/_,.86,1.42),sy:(O-R.look)/G+R.sy,near:4,far:600,focus:Ke(...R.f,D),lens:1.05,near_:!0,isle:0,pano:1,shC:we(1.5,3,3.5),shR:21,shD:45}},l=(b,p,_,P)=>{let R=_<P,D=we(...t.spline(b,1)),N=we(...t.spline(b,4)),C=b/8,O=t.H(D.x,D.z);return D.y=Math.max(D.y,O+40)+Math.sin(p*1.3)*1.5,{pos:D,q:ca(D,N,Math.sin(b*.8)*.05*(1-C)),fov:R?68:50,sx:0,sy:0,near:14,far:4e6,focus:Ke(3e3,260,ke(6.2,8,b)),lens:.9,soft:.0045,isle:1,pano:0,near_:!1,shC:D.clone().lerp(N,.55).setY(150),shR:Ke(2600,700,ke(3.5,7,b)),shD:4e3,shut:.28}},u=[[8,135,-83,105,10,57,-35],[9.4,52,-46,74,-40,40,-40],[11,22,-20,48,-6,9,-4],[13.2,13,-8,42,0,3.2,0],[16,9.5,-5,41.4,0,2.2,0]],d=(b,p,_)=>{let P=0;for(;P<b.length-2&&p>b[P+1][0];)P++;let R=b[P],D=b[P+1],N=D[0]-R[0],C=at((p-R[0])/N,0,1),O=(G,$)=>G<=0||G>=b.length-1?0:(b[G+1][$]-b[G-1][$])/(b[G+1][0]-b[G-1][0]),B=C*C,z=B*C;return[0,1,2].map(G=>{let $=_+G;return(2*z-3*B+1)*R[$]+(z-2*B+C)*N*O(P,$)+(3*B-2*z)*D[$]+(z-B)*N*O(P+1,$)})},h=(b,p,_=0)=>new yt().setFromEuler(new Jt(p,b,_,"YXZ")),m=we(0,818,0),v=(b,p,_,P)=>{let R=_<P,D=ke(8,12,b),N=we().lerpVectors(m,n.nut,D*.8),C=we(...d(u,b,1)).add(N),O=we(...d(u,b,4)).add(N),B=o(nr,_,P);return C.x+=r.x*1.4,C.y-=r.y*1.1,{pos:C,q:ca(C,O),fov:Ke(R?68:50,B.fov,ke(8,12.5,b)),sx:B.sx*.55*ke(9.5,13,b),sy:B.sy*.5*ke(9.5,13,b),near:3,far:4e6,focus:Ke(260,C.distanceTo(n.nut)-4,ke(8.6,11.8,b)),lens:Ke(.9,1.3,D),blur:.024,isle:1,pano:0,near_:!0,shC:N,shR:Ke(700,330,D),shD:1600,shut:.4}},S=(b,p,_,P)=>{let R=o(nr,_,P),D=ke(16,21.8,b),N=Math.atan2(9.5,41.4),C=42.5,O=Math.atan2(R.pos.x,R.pos.z),B=Ke(N,O,D),z=n.nut,G=Ke(C,Math.hypot(R.pos.x,R.pos.z),D),$=R.pos.y-n.stillY,j=we(z.x+Math.sin(B)*G,z.y+Ke(-5,$,ke(16,19,b)),z.z+Math.cos(B)*G),ce=Math.max(0,2.6-j.y);j.y+=ce;let te=ke(20.6,21.9,b),he=n.nut.clone().lerp(R.shC,ke(20.4,21.4,b));return{pos:j,q:h(B,Ke(Math.atan2(7.2,42.5),0,ke(16,20.5,b)),-.07*Math.sin(D*Math.PI)),fov:R.fov,sx:Ke(R.sx*.55,R.sx,D),sy:Ke(R.sy*.5,R.sy,ke(16,21.5,b)),near:4,far:te>=1?600:4e6,focus:Ke(G-4,R.focus,D),lens:Ke(1.3,1.05,D),blur:Ke(.024,.03,D),isle:te<1?1:0,pano:te,near_:!0,shC:he,shR:Ke(330,21,ke(19.6,21.2,b)),shD:Ke(1600,60,ke(19.6,21.2,b)),shut:.5,keep:[G-11,G+9]}},g=(b,p,_,P)=>{let R=_<P,D=o(Vu,_,P),N=n.tau,C=ke(32.1,33.7,b),O=N>0?Math.exp(-N*9):0,B=R?1.05:.92,z=ke(33.5,38,b);D.pos.add(we(Math.sin(N*170)*.1,Math.sin(N*210+1)*.16+.5*ke(0,.12,N),.5*ke(0,.2,N)).multiplyScalar(O+.3*(1-C)));let G=Math.atan2(D.pos.x,D.pos.z);D.q=h(Ke(G,G+.3,C),B*C+.05*z+.1*Math.sin(C*Math.PI),.16*Math.sin(C*Math.PI)-.05*z),D.pos.lerp(we(Math.sin(G)*33,3.4,Math.cos(G)*33),C),D.fov=Ke(D.fov,R?72:60,C),D.sx*=1-C,D.sy*=1-C;let $=ke(32,32.7,b);return{...D,isle:$>0?1:0,pano:1-$,far:$>0?4e6:600,near:$>0?3:4,focus:Ke(D.focus,90,ke(.5,1,C)),lens:Ke(1.05,.3,C),blur:.024,shR:Ke(21,24,C),shut:.5}},f=b=>b?we(-.6,12.2,5):we(-1.2,8.9,4.5),M=b=>(b=at(b,0,1),1-Math.exp(-5.5*b)*Math.cos(b*6.2)*(1-b)),A=(b,p,_,P)=>{let R=_<P,D=f(R),N=[[46,-.05,0,0],[47.6,-.12,-.6,0],[49.8,-.74,.8,0],[52,.66,2.6,0],[54,.16,.6,0]],[C,O]=d(N,at(b,46,54),1),B=R?42:37,z=we(D.x+Math.sin(C)*B+r.x*1.6,D.y+O-r.y*1.2,D.z+Math.cos(C)*B),G=we(D.x*(R?1:.6),D.y-(R?1.5:.6),D.z);return{pos:z,q:ca(z,G),fov:R?47:33,sx:R?0:.2*ke(46,47.8,b),sy:R?.22:-.02,near:4,far:600,focus:B-1,lens:.85,near_:!0,isle:0,pano:1,shC:we(2,4,5),shR:23,shD:50}},w=(b,p,_,P,R,D)=>{let N=Math.tan(b.fov*Math.PI/360);return we((R-b.sx)*P*N*p/_,(D-b.sy)*P*N,-P).applyQuaternion(b.q).add(b.pos)},E=(b,p,_,P,R)=>{let D=b>39.15&&b<54.01;if(s.show(D),!D){R.pill=null;return}let N=_<P,C=N?.74:.95,O=ke(46.1,47.9,b),B=w(R,_,P,30,0,N?.2:.06),z=f(N),G=B.lerp(we(z.x,z.y+.25*Math.sin(p*.9),z.z),O),$=ca(R.pos,we(R.pos.x,R.pos.y,R.pos.z-1)),j=R.q.clone().slerp(new yt().setFromEuler(new Jt(.02*Math.sin(p*.7),.05*Math.sin(p*.5),.012*Math.sin(p*.6))),O),ce=N?"tall":"home",te=M((b-47.7)/1.5),he=tr.pill,Ae=tr[ce],ie=Math.max(he[0],Ke(he[0],Ae[0],te)),ve=Ke(he[1],Ae[1],te),J=Ke(C,N?.92:1,O);if(s.set({p:G,quat:j,scale:J,box:[ie,ve,Math.min(ve/2,Ke(he[1]/2,1.75,at(te,0,1))),Ke(1.15,1,te)],a:"pill",b:ce,k:ke(47.7,48.7,b),t:p}),b<48.6){let ue=Math.tan(R.fov*Math.PI/360)*30,ae=P/2/ue*C;R.pill=[_/2,P/2*(1-(N?.2:.06)),he[0]/2*ae,he[1]/2*ae]}};return n.at(nr,0),n.stillY=n.nut.y,(b,p,_,P)=>{if((b>=8||!n.done)&&n.at(Math.max(8,b),p),n.done=b<8,b<8)return l(b,p,_,P);if(b<16)return v(b,p,_,P);if(b<22)return S(b,p,_,P);if(b<=30)return s.show(!1),o(b,_,P);if(b<39.15)return s.show(!1),g(b,p,_,P);let R=A(b,p,_,P);return E(b,p,_,P,R),R}}var Hu=[0,825,0],zb=7.1,Ri=160,ep=56,ir=[10.5,-5.5],sr=30.12;function tp({U:i,L:e,near:t,far:n,mat:s,add:r}){let a=zn(77),c=()=>Math.sqrt(-2*Math.log(a()+1e-9))*Math.cos(6.283185*a()),{scene:o,casters:l,nut:u,nutM:d,H:h}=t,m=new yt,v=new yt().setFromEuler(new Jt(.16,.5,-.1)),S=new yt,g=we(0,1,0),f=new Uint16Array(Ri*Ri),M=new kn(f,Ri,Ri,Ks,qt);M.minFilter=M.magFilter=_t,M.needsUpdate=!0,i.uDig.value=M;let A=0,w=-1,E=(Q,le,I=A)=>{if(I<=0)return 0;let ge=Math.hypot(Q,le)+1e-4,_e=Q/ge,De=le/ge,pe=1+.2*($t(_e*1.7+5,De*1.7+5)-.5)+.14*($t(_e*5+9,De*5+9)-.5),U=8.4*pe*(1-Math.exp(-I/.045))+.01,W=3.3*(1-Math.exp(-I/.024))*(1-.3*ke(.1,.55,I)),k=ge/U,y=$t(Q*.8+3,le*.8+9)-.5,x=k<1?-W*(1-k*k)*(1+.1*y):0;x+=1.35*(1-Math.exp(-I/.055))*Math.exp(-(((k-1.1)/(k<1.1?.17:.3))**2))*(.7+1*$t(_e*6+20,De*6+20)+.5*y),x+=.22*(1-Math.exp(-I/.12))*Math.exp(-Math.max(0,k-1.1)*1.4)*(k>1?1+2*y:0);let L=U+128*(1-Math.exp(-I*1.6)),q=(ge-L)/1.7;x+=Math.exp(-I*5.5)*.75*(Math.exp(-q*q)-.55*Math.exp(-((q+1.7)**2)))*ke(0,.03,I);let H=Math.hypot(Q-ir[0],le-ir[1])/4.4,Z=ke(.28,.75,I);return x+=Z*(-1.15*Math.exp(-(H**4))+.42*Math.exp(-(((H-1.22)/.22)**2))*(1+y)),x},b=Q=>{if(!(Math.abs(Q-w)<1e-5)){w=A=Q;for(let le=0;le<Ri;le++)for(let I=0;I<Ri;I++)f[le*Ri+I]=Q<=0?0:zr.toHalfFloat(E(((I+.5)/Ri-.5)*ep,((le+.5)/Ri-.5)*ep));M.needsUpdate=!0}},p=34,_=new Float32Array(1152*4),P=new kn(_,1152,1,on,kt),R=Array.from({length:p},(Q,le)=>{let I=a()*6.283,ge=Math.sqrt(a()),_e=a()*6.283;return{a:we(Math.cos(I)*ge*.5,-.1+a()*.5,Math.sin(I)*ge*.5),b:we(Math.cos(I)*(.3+ge*1.5),6.15-ge*.5,Math.sin(I)*(.3+ge*1.5)),out:.15+a()*.5,cut:le<5?15.2+le*.18:12.5+3*Math.pow(a(),.8),f:.25+a()*.5,ph:a()*9,c:we(Math.cos(_e),a()-.3,Math.sin(_e))}}),D=new ei;{let Q=[],le=[];for(let _e=0;_e<17;_e++)Q.push(-1,_e,0,1,_e,0),_e<16&&le.push(_e*2,_e*2+1,_e*2+2,_e*2+1,_e*2+3,_e*2+2);D.setAttribute("position",new wt(Q,3)),D.setIndex(le);let I=[],ge=[];for(let _e=0;_e<p*2;_e++){let De=R[_e>>1];I.push(.018+De.out*.042,0),ge.push(...[[176,132,84],[150,104,62],[198,158,108],[126,86,52]][(_e>>1)%4])}D.setAttribute("iWC",new Zt(new Float32Array(I),2)),D.setAttribute("iC",new Zt(new Uint8Array(ge),3,!0)),D.instanceCount=p*2}let N=r(D,s(Qs,pc,{uPts:{value:P},modelMatrix_:{value:new Be},uLong:{value:1}},{side:At,transparent:!0}),Qs,!0,o,l);N.renderOrder=6;let C=we(),O=we(),B=we(),z=we(),G=we(),$=(Q,le,I,ge)=>{let _e=u.position,De=m;for(let pe=0;pe<p;pe++){let U=R[pe],W=at((Q-U.cut)*2.2,0,1),k=Q<U.cut;C.copy(U.a).add(I),O.copy(U.b).applyQuaternion(De).add(_e),B.addVectors(C,O).multiplyScalar(.5);let y=1-ke(12.2,15.9,Q)*.8;B.addScaledVector(U.c,U.out*y);let x=1.4+U.out*2.2;for(let L=0;L<9;L++){let q=L/8,H=(pe*2*9+L)*4,Z=H+36;if(k){let se=q*U.f;z.copy(C).multiplyScalar((1-se)**2).addScaledVector(B,2*se*(1-se)).addScaledVector(O,se*se),z.toArray(_,H);let X=1-q*(1-U.f);z.copy(C).multiplyScalar((1-X)**2).addScaledVector(B,2*X*(1-X)).addScaledVector(O,X*X),z.toArray(_,Z)}else{let se=1-Math.exp(-W*5),X=Math.sin(le*7+U.ph)*.1*Math.exp(-W*2)+Math.sin(le*1.4+U.ph)*.05;z.copy(C).addScaledVector(U.c,q*q*x*.55*se+X*q).add(G.set(0,-q*x*(.35+.5*U.f)+q*q*se*U.c.y*.7,0)),z.toArray(_,H),G.copy(U.b).normalize().applyQuaternion(De);let K=ge;z.copy(O).addScaledVector(G,q*x*.55*(1-K*.6)).addScaledVector(U.c,q*(.35+.65*q)*x*(.62-.1*K)+(X+K*.2*Math.sin(le*38+U.ph-q*5))*q).add(G.set(0,q*x*K*(.5+U.f*1.6)-q*q*.25*x*(1-K),0)),z.toArray(_,Z)}}}P.needsUpdate=!0},j={uTau:{value:0},uAir:{value:we(26,3,9)},uOff:{value:we(0,0,0)},uFloor:{value:1}},ce={uTau:{value:0},uAir:{value:we(16,0,-10)},uOff:{value:we(0,0,0)},uFloor:{value:0}},te=(Q,le,I,ge,_e)=>{let De=new Float32Array(Q*3),pe=new Float32Array(Q*3),U=new Float32Array(Q*4);for(let y=0;y<Q;y++){let[x,L,q]=le(y/Q);De.set(x,y*3),pe.set(L,y*3),U.set(q,y*4)}let W=new Tt;W.setAttribute("position",new mt(De,3)),W.setAttribute("aV",new mt(pe,3)),W.setAttribute("aS",new mt(U,4)),W.userData.n=Q;let k=new yi(W,s(Pf,If,{...I},_e,ge));return k.frustumCulled=!1,o.add(k),k},he=(Q=.03,le=.42)=>at(Q*Math.exp(c()*le),.01,.11),Ae=Q=>.16/(Q*20)**1.25,ie=()=>{let Q=a()*6.283,le=$t(Math.cos(Q)*6+20,Math.sin(Q)*6+20)**2*1.6+$t(Math.cos(Q)*17+40,Math.sin(Q)*17+40)**3*1.5,I=2.6+5.2*Math.sqrt(a()),ge=330*(I/2.4)**-1.35*(.62+le*.85)*(1+c()*.07),_e=.88+c()*.05+.12*(le-.5),De=I/8;return[[Math.cos(Q)*I,-2.2*(1-De*De)+.2,Math.sin(Q)*I],[Math.cos(Q)*Math.cos(_e)*ge+c()*5,Math.sin(_e)*ge*1.15,Math.sin(Q)*Math.cos(_e)*ge+c()*5],[he(.034),a(),a()*.01+I*.0012]]},ve=()=>{let Q=a(),le=a()*6.283,I=Math.sqrt(a())*Ke(.75,.28,Q),ge=Ke(90,330,Q**.8)*(.94+a()*.12);return[[Math.cos(le)*I,-2,Math.sin(le)*I],[Math.cos(le)*I*13+6,ge,Math.sin(le)*I*13+c()*3],[he(.024,.3),a(),.085+a()*.035]]},J=()=>{let Q=Ke(.62,1.46,a()**.7),le=a()*30,I=6.6-.45*le+c()*(7+le*.32),ge=32-.89*le+c()*(7+le*.32),_e=a()<.22;return[[I*.06,-.5,ge*.06],[I/Q,490*Q+c()*8,ge/Q],[_e?.045+a()*a()*.08:he(.032,.45),a(),10+a()*.03]]},ue=8e4,ae=Array.from({length:ue},(Q,le)=>le%20<9?ie:le%20<11?ve:J),Ie=Q=>{let[le,I,ge]=Q,_e=Ae(ge[0]);return[le,I,[...ge,_e]]},qe=te(ue,Q=>Ie(ae[Math.min(ue-1,Math.round(Q*ue))]()),j,{},{}),Fe=te(9e3,()=>{let Q=a()*6.283,le=a()<.35,I=le?a():3+a()*5,ge=le?60+a()*260:40+a()*170,_e=le?1.4:.5+a()*.6;return[[Math.cos(Q)*I,0,Math.sin(Q)*I],[Math.cos(Q)*Math.cos(_e)*ge,Math.sin(_e)*ge,Math.sin(Q)*Math.cos(_e)*ge],[a()<.05?1.6+a()*3.4:.01+a()*a()*.06,a(),a()*.06,3.4+a()*6]]},j,{DUST:1},{transparent:!0,depthWrite:!1});Fe.renderOrder=8;let je=te(420,()=>{let Q=R[a()*p|0],le=a()<.4,I=le?.01+a()*.012:he(.02,.5);return[[c()*.55,a()*1.4-.6,c()*.55],[c()*9,c()*7,c()*9],[I,a(),Q.cut-12+a()*a()*1.2,le?9:Ae(I)*3]]},ce,{CRUMB:1},{}),Ze=()=>{qe.geometry.setDrawRange(0,Math.min(ue,e().fly))},Xe=we(),ot=we(),st=we(),Mt=we(),ct=new yt,It=(Q,le)=>{m.copy(le),t.setNut(Q,le)},Ee=Q=>{let le=n.gustAt(305,-275,Q),I=825*825*145e-7,ge=I*(le*2.4+Math.sin(Q*.9+3.05)*.6*(.3+le)+Math.sin(Q*2.1-5.5)*.15);return[.83*ge,-.55*ge]};return{at:(Q,le)=>{let I=n.I.uGust.value,ge=ke(12.2,13.6,Q)*(1-ke(16,17.5,Q));I.x=.1+1*ge,I.y=.45-.25*ge;let[_e,De]=Ee(le);Xe.set(Hu[0]+_e,Hu[1],Hu[2]+De);let pe=0;if(t.uNutS.w=0,t.look(Q),Q<=22){t.pose(22,le),Mt.copy(u.position),ct.copy(u.quaternion);let k=at((Q-16)/6,0,1),y=k<.86?k/.93:1-3.84*(1-k)**2,x=ke(12.3,15.9,Q)*2.3*(1-ke(16,17.5,Q)),L=Q<16?1:1-ke(16,18,Q),q=.05*Math.sin(Q*4.1)*ge*L+.012*Math.sin(le*1.3)*L;ot.set(Xe.x+q*30,Xe.y-zb-x,Xe.z),st.copy(ot).lerp(Mt,ke(0,1,y)),st.y=ot.y+(Mt.y-ot.y)*y*y,S.copy(v).multiply(m.setFromAxisAngle(we(.2,.1,1).normalize(),q*1.5)),m.copy(S).slerp(ct,ke(0,1,y*.82+k*.18)),It(st,m.clone()),pe=at(y*1.6,0,1)*(1-ke(.84,1,k)),$(Q,le,Xe,pe),b(0),t.uNutS.w=Q>16?1-ke(21.2,21.8,Q):0}else if(Q<=30)t.pose(Q,le),m.copy(u.quaternion),$(Q,le,Xe.set(0,900,0),0),b(0);else{t.pose(30,le),Mt.copy(u.position),ct.copy(u.quaternion);let k=at((Q-30)/(sr-30),0,1),y=Q<sr?0:Q<33?(Q-sr)*.15:Q<37?.432+(Q-33)*.24:1.392+(Q-37)*.3;b(Math.min(y,1.6));let x=i.uGap.value;if(y<=0)st.copy(Mt).setY(Mt.y-x*k*k);else{let L=Math.max(0,y-.05),q=1-Math.exp(-L/.2),H=(X,K)=>Math.max(0,K*(y-X)-490*(y-X)**2)*(y>X?1:0),Z=ir[0]*q,se=ir[1]*q;st.set(Z,h(Z,se)+E(Z,se)+6.25-1.5*(1-Math.exp(-y/.012))*Math.exp(-L/.04)-.55*ke(.25,.7,y)+H(.045,66)+H(.19,27)+H(.252,11),se)}S.setFromAxisAngle(we(ir[1],0,-ir[0]).normalize(),Math.hypot(st.x,st.z)/6.4),It(st,S.multiply(ct)),$(Q,le,Xe.set(0,900,0),0),t.jump(y,E),j.uTau.value=y}let U=Q>8&&Q<22,W=Q>sr&&Q<40;N.visible=Q>8,D.instanceCount=p*2,je.visible=U,ce.uTau.value=Math.max(0,Q-12),ce.uOff.value.copy(Xe),qe.visible=Fe.visible=W,i.uBang.value=Q>sr?ke(0,.05,A):0},amount:Ze,dig:E,hang:Xe,strands:N,grains:qe,dust:Fe,HIT:sr,get tau(){return A},get nut(){return u.position}}}var Wu=`uniform vec4 uBox; uniform mat4 uCap; uniform vec3 uPull, uLag; uniform vec2 uGrab; uniform float uSig, uBurst, uScale;
float near_(vec2 l) { vec2 d = l - uGrab; return exp(-dot(d, d) / (uSig * uSig)); }
float sdB(vec2 c) { vec2 d = abs(c) - uBox.xy * .5 + uBox.z; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uBox.z; }
float grainy(vec2 l) { return clamp(near_(l) * length(uPull) * .20 - .05, 0., 1.); }`,np=`uniform mat4 uVP; varying vec3 vP, vN, vL; varying float vE; attribute vec2 aC, aD; attribute vec4 aQ; ${Wu}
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
#endif`,Gb=`varying vec3 vP, vN, vL; varying float vE; uniform sampler2D uFace; uniform vec2 uFs; uniform float uShow, uWet; ${Wu}
vec3 sharp(vec3 d) { return dec(textureLod(uSharp, dir2uv(d), 0.).rgb); }
void main() { vec2 cell = floor(vL.xy * 13.); float gone = max(grainy(vL.xy), uBurst); if (hash(cell + floor(vL.z * 9.)) < gone * 1.25) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = .045 + .955 * pow(1. - nv, 5.); vec3 r = reflect(-v, n), R = sharp(r); float sh = shadow(vP, n, SHR); float ed = -sdB(vL.xy), front = step(.0, vL.z), g = 1. - smoothstep(.20, .235, ed); float side = 1. - smoothstep(uBox.w * .5 - .30, uBox.w * .5 - .24, abs(vL.z)); 
  vec3 sp = uSunC * (ggx(n, v, uSun, .09) * 1.2 + ggx(n, v, uSun, .30) * .25) * sh; vec3 col;
  vec3 t = refract(-v, n, .67); vec3 body = vec3(.0035) + R * F * .62; if (front > .5 && g < 1.) { vec2 u = vL.xy / uFs + .5; vec3 f = texture2D(uFace, u).rgb; f *= f; body += f * .62 * uShow; }
  vec3 rim = sharp(t) * vec3(.80, .90, .93) * .80 + R * (F * 1.1 + .05) + vec3(.02, .03, .032); float core = side * smoothstep(.55, .95, nv) ; rim = mix(rim, vec3(.006) + R * F * 1.1, core * .92); rim *= mix(1., .35, smoothstep(.10, .215, ed) * front);
  col = mix(body, rim, max(g, 1. - front)) + sp; if (uWet > 0.) { vec2 c = vL.xy * 2.4; vec2 i = floor(c); vec2 q = fract(c) - .5 - (vec2(hash(i), hash(i + 5.)) - .5) * .6; float d = length(q) / (.10 + .22 * hash(i + 9.)); if (d < 1. && hash(i + 3.) < uWet * .7) { vec3 m = normalize(n + (mat3(uCap) * vec3(q, 0.)) * -2.6 / .3 * d); col = col * .8 + sharp(reflect(-v, m)) * .22 + uSunC * ggx(m, v, uSun, .1); } }
  gl_FragColor = vec4(col, 1); }`,Vb=`uniform float uPx; attribute vec4 aS; varying vec4 vI; varying vec3 vP; varying vec2 vF; ${Wu}
void main() { vec2 l = position.xy * uBox.xy * .5; float d = sdB(l); if (d > -.05) { vec2 q = l; l *= .5; for (int i = 0; i < 6; i++) { vec2 m = (l + q) * .5; if (sdB(m) < -.05) l = m; else q = m; } } float w = near_(l), s = grainy(l), b = uBurst; float on = max(smoothstep(aS.y * .8, aS.y * .8 + .12, s), smoothstep(aS.y * .35, aS.y * .35 + .25, b)); vF = l; vI = vec4(aS.y, on, 0, 0); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (on <= 0.) return;
  vec3 pull = mix(uPull, uLag, aS.z); vec3 p = vec3(l, position.z * uBox.w * .5) + pull * w * (1. + .12 * (aS.w - .5)); vec3 j = vec3(sin(aS.y * 91.), sin(aS.z * 77. + 1.), sin(aS.w * 83. + 2.)); float sp = length(pull) * w; p += j * (sp * .085 + .02) * (1. - .5 * w); p.y -= sp * .10 * aS.w * aS.w; vec3 dir = normalize(vec3(l * .5, position.z * .8) + j * 1.6); p += dir * b * (1.2 + 5.5 * aS.z * aS.z) + vec3(0, -3.2 * b * b * aS.w, 0); p = (uCap * vec4(p, 1)).xyz; vP = p; vec4 e = viewMatrix * vec4(p, 1); float r = aS.x * uScale * mix(.6, 1.1, on); gl_Position = projectionMatrix * e; gl_PointSize = clamp(2.5 * r / (uPx * -e.z), 1., 60.); }`,Hb=`varying vec4 vI; varying vec3 vP; varying vec2 vF; uniform sampler2D uFace; uniform vec2 uFs;
void main() { vec2 c = (gl_PointCoord * 2. - 1.) * 1.2; float s = vI.x, r = length(c), an = atan(c.y, c.x), rad = .95 + .11 * sin(an * 3. + s * 40.) + .07 * sin(an * 5. + s * 91.); if (r > rad) discard; vec3 v = normalize(cameraPosition - vP), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad; vec3 q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.3); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v);
  vec3 f = texture2D(uFace, vF / uFs + .5).rgb; f *= f; float k = fract(s * 57.3); vec3 col = k < .55 ? vec3(.016, .015, .016) : k < .8 ? vec3(.62, .48, .32) : vec3(.30, .24, .18); col = mix(col, f, step(.03, max(f.r, max(f.g, f.b))) * .85); vec3 l = col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) + sky(n)) + f * .25 + uSunC * ggx(n, v, uSun, .2) + env(reflect(-v, n)) * fres(dot(n, v)) * .6; gl_FragColor = vec4(l, 1); }`;function ip({U:i,mat:e,add:t,scene:n,casters:s,opt:r}){let a=matchMedia("(pointer: coarse)").matches,c=$f({touch:a,base:r.base||""}),o=new Qi(c.cv);o.colorSpace=mn,o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=bn;let l={uBox:{value:new Ve(13.2,2.9,1.45,1.2)},uCap:{value:new Be},uPull:{value:we(0,0,0)},uLag:{value:we(0,0,0)},uGrab:{value:new Je},uSig:{value:3},uBurst:{value:0},uScale:{value:1},uFace:{value:o},uFs:{value:new Je(c.CW,c.CH)},uShow:{value:1},uWet:{value:0}},u=[];for(let te=0;te<4;te++){let he=[[1,1],[-1,1],[-1,-1],[1,-1]],[Ae,ie]=[he[te],he[(te+1)%4]];for(let ue=0;ue<=16;ue++){let ae=(te+ue/16)*Math.PI/2;u.push([Ae[0],Ae[1],Math.cos(ae),Math.sin(ae)])}let ve=(te+1)*Math.PI/2,J=te%2?8:16;for(let ue=1;ue<J;ue++)u.push([Ke(Ae[0],ie[0],ue/J),Ke(Ae[1],ie[1],ue/J),Math.cos(ve),Math.sin(ve)])}u.push(u[0]);let d=[];for(let te=0;te<12;te++)d.push([0,1,1,te/12]);for(let te=0;te<=8;te++){let he=(1-te/8)*Math.PI/2;d.push([Math.cos(he),Math.sin(he),1,1])}for(let te=0;te<=8;te++){let he=te/8*Math.PI/2;d.push([Math.cos(he),Math.sin(he),-1,1])}for(let te=11;te>=0;te--)d.push([0,1,-1,te/12]);let h=u.length,m=[],v=[],S=[],g=[];d.forEach((te,he)=>u.forEach((Ae,ie)=>{if(m.push(Ae[0],Ae[1]),v.push(Ae[2],Ae[3]),S.push(...te),he<d.length-1&&ie<h-1){let ve=he*h+ie,J=ve+h;g.push(ve,J,ve+1,ve+1,J,J+1)}}));let f=new Tt;f.setAttribute("position",new mt(new Float32Array(m.length/2*3),3)),f.setAttribute("aC",new wt(m,2)),f.setAttribute("aD",new wt(v,2)),f.setAttribute("aQ",new wt(S,4)),f.setIndex(g);let M=t(f,e(np,Gb,l,{side:At}),np,!0,n,s),A=zn(31),w=a?9e3:22e3,E=new Float32Array(w*3),b=new Float32Array(w*4);for(let te=0;te<w;te++)E.set([A()*2-1,A()*2-1,A()<.5?A()*2-1:1],te*3),b.set([.03+.045*A()**2,A(),A(),A()],te*4);let p=new Tt;p.setAttribute("position",new mt(E,3)),p.setAttribute("aS",new mt(b,4));let _=new yi(p,e(Vb,Hb,l));_.frustumCulled=!1,n.add(_);let P={x:we(0,0,0),v:we(0,0,0),l:we(0,0,0),off:we(0,0,0),ov:we(0,0,0),to:we(0,0,0),hold:!1,burst:0,bt:-9},R=we(0,0,0),D=new yt,N=new Be,C=-9,O="";return{body:M,dust:_,set:({p:te,quat:he,scale:Ae=1,box:ie,a:ve,b:J,k:ue=1,t:ae,show:Ie=1,wet:qe=0})=>{R.copy(te),D.copy(he),l.uCap.value.compose(we().copy(te).add(we().copy(P.off).applyQuaternion(he)),he,we(Ae,Ae,Ae)),N.copy(l.uCap.value).invert(),l.uScale.value=Ae,l.uBox.value.set(...ie),l.uShow.value=Ie,l.uWet.value=qe;let Fe=ae-P.bt;l.uBurst.value=Fe>=0&&Fe<1.6?ke(0,.28,Fe)*(1-ke(.45,1.5,Fe)):0,_.visible=l.uBurst.value>0||P.x.lengthSq()+P.l.lengthSq()>.002;let je=ve+J+ue.toFixed(2);(Math.abs(ae-C)>(a?.06:.033)||je!==O)&&(c.draw(ie[0],ie[1],ve,J,ue,ae,at(Math.abs(ae-C),0,.05)),o.needsUpdate=!0,C=ae,O=je)},step:te=>{for(let Ae=0;Ae<2;Ae++){let ie=te/2;P.v.addScaledVector(we().subVectors(P.to,P.x),(P.hold?420:190)*ie).multiplyScalar(Math.exp(-(P.hold?30:9)*ie)),P.x.addScaledVector(P.v,ie)}P.l.lerp(P.x,1-Math.exp(-te*7));let he=P.hold?we().copy(P.to).multiplyScalar(.1):we(0,0,0);P.off.lerp(he,1-Math.exp(-te*4)),l.uPull.value.copy(P.x),l.uLag.value.copy(P.l)},hit:(te,he)=>{let Ae=te.origin.clone().applyMatrix4(N),ie=te.direction.clone().transformDirection(N),ve=-Ae.z/ie.z;if(!(ve>0))return null;let J=Ae.addScaledVector(ie,ve),ue=l.uBox.value;return he||Math.abs(J.x)<ue.x/2+.3&&Math.abs(J.y)<ue.y/2+.3?J:null},grab:te=>{l.uGrab.value.set(te.x,te.y),l.uSig.value=Math.max(1.5,l.uBox.value.y*.42),P.from=te.clone(),P.hold=!0,P.to.set(0,0,0)},move:te=>{P.to.set(te.x-P.from.x,te.y-P.from.y,0);let he=P.to.length();he>9&&P.to.multiplyScalar(9/he)},drop:te=>{P.hold&&P.to.length()<.25&&(P.bt=te),P.hold=!1,P.to.set(0,0,0)},J:P,C:l,F:c,DIM:tr,pos:R,show:te=>{M.visible=te,te||(_.visible=!1)},touch:a}}var sp=`precision highp float; varying vec2 vU; uniform sampler2D uS, uF; uniform vec2 uN; uniform vec4 uPill, uDig2; uniform vec4 uGo; uniform vec4 uBr; uniform float uBrR, uWash;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float pill(vec2 c) { vec2 d = abs(c - uPill.xy) - uPill.zw + uPill.w; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uPill.w; }
/* \u0433\u043E\u0440\u043A\u0430 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0435\u043C \u043A\u0440\u0430\u0435 \u043A\u0430\u043F\u0441\u0443\u043B\u044B */
float heap(vec2 c) { vec2 d = c - uPill.xy; float x = d.x / (uPill.z * .93), k = max(0., 1. - x * x); float top = uPill.w * sqrt(max(0., 1. - pow(max(0., abs(d.x) - uPill.z + uPill.w) / uPill.w, 2.))); float t = pow(k, .8) * uPill.w * (.34 + .30 * vn(vec2(d.x * 1.1 / uPill.w, 3.)) + .07 * vn(vec2(d.x * 9. / uPill.w, 9.))) * (.8 + .2 * sin(x * 2.2 + .8)); return top + t - d.y; }
bool wall(vec2 c) { return uGo.z > .5 && pill(c) < 0.; }
float hold(vec2 c, vec4 s) { vec2 q = c / uN.y; if (uGo.z > .5) { vec2 d = c - uPill.xy; if (d.y > 0. && heap(c) > 0. && pill(c) > -1.) return 9.; }
  float a = vn(vec2(q.x * 9., q.y * 2.2 + 4.)), b = vn(vec2(q.x * 31., q.y * 3. + 9.)), st = uGo.x * 1.55 - a * .75 - (1. - q.y) * .10 - b * .22; float hd = mix(1.5, .07 * b * b, smoothstep(0., .26, st)); if (pill(c) < 1.) hd *= mix(1., .22, smoothstep(.0, .06, uGo.x)); return hd * exp(-s.y * 2.4) * (1. - smoothstep(.92, 1.25, uGo.x)); }
`,Wb=`${sp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN; vec4 s = texture2D(uS, (c + .5) * e); float ex = max(0., s.x - hold(c, s)); if (ex <= 0.) { gl_FragColor = vec4(0); return; } vec2 k_ = c / uN.y; float r = .34 + .46 * vn(vec2(k_.x * 13., k_.y * 1.5 - uGo.w * .25)) + .14 * vn(vec2(k_.x * 47., k_.y * 6.)); float q = ex * r; bool w = wall(c);
  vec2 b = c - vec2(0, 1); float cap = 1.7; bool in_ = !w && (wall(b) || heap(b) > 0. && b.y > uPill.y && uGo.z > .5); float dn = in_ ? 0. : min(q, max(0., cap - (c.y < 1. ? 0. : texture2D(uS, (b + .5) * e).x))); float re = q - dn, sd = c.x < uPill.x ? -1. : 1.; if (!in_) sd = h1(c + floor(uGo.w * 60.)) < .5 ? -1. : 1.; float a = min(re, max(0., cap - texture2D(uS, (b + vec2(sd, 0) + .5) * e).x)) * (in_ ? .95 : .5); if (in_ && wall(b + vec2(sd, 0))) a = 0.; float side = in_ ? re * .8 - a : 0.; side = max(0., side); gl_FragColor = vec4(dn, sd < 0. ? a : 0., sd > 0. ? a : 0., side * sd); }`,qb=`${sp}
void main() { vec2 c = floor(gl_FragCoord.xy), e = 1. / uN, u = (c + .5) * e; vec4 s = texture2D(uS, u), f = texture2D(uF, u); float out_ = f.x + f.y + f.z + abs(f.w);
  float iD = c.y < uN.y - 1. ? texture2D(uF, u + vec2(0, e.y)).x : 0., iR = texture2D(uF, u + vec2(e.x, e.y)).y, iL = texture2D(uF, u + vec2(-e.x, e.y)).z, sl = max(0., texture2D(uF, u - vec2(e.x, 0)).w), sr = max(0., -texture2D(uF, u + vec2(e.x, 0)).w); if (c.x < 1.) iL = sl = 0.; if (c.x > uN.x - 2.) iR = sr = 0.; if (c.y > uN.y - 2.) iD = iR = iL = 0.;
  float left = max(0., s.x - out_), add = iD + iR + iL + sl + sr, h = left + add; float v = mix(s.y, min(1.5, add * 1.6), .22); if (uGo.z > .5 && v > .02) { float av = (texture2D(uS, u + vec2(e.x, 0)).x + texture2D(uS, u - vec2(e.x, 0)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .25; h = mix(h, av, .16 * min(1., v * 3.)); } float mv = max(s.w, step(.03, add)); if (mv > 0. && uGo.z > .5) h = mix(h, (texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x) * .5, .30 * step(1., c.y) * smoothstep(.15, .6, h));
  if (uGo.z > .5) v = mix(v, (texture2D(uS, u + vec2(0, e.y)).y + texture2D(uS, u - vec2(0, e.y)).y) * .5, .6);
  if (uGo.y > 0.) { vec2 q = c / uN.y; float n = vn(q * 5.) * .45 + vn(q * 17. + 3.) * .33 + vn(q * 63. + 9.) * .22, k = smoothstep(0., .32, uGo.y * 1.32 - n); h = max(h, k * (1.02 + .55 * (vn(q * 8. + 20.) - .5) + .30 * (vn(q * 27.) - .5))); }
  if (uBrR > 0.) { vec2 a = uBr.xy, b = uBr.zw - a; float d = length(c - a - b * clamp(dot(c - a, b) / max(dot(b, b), 1e-3), 0., 1.)) + (vn(c * .35) - .5) * uBrR * .22, r = d / uBrR; float w = smoothstep(.86, 1.02, r), rg = exp(-pow((r - 1.22) / .17, 2.)) * min(h, 1.) * .22; h = h * w + rg; v = max(v, (1. - w) * .6); }
  if (uWash != 0.) { vec2 q = c + vec2(-uWash * 5., uWash * 1.2); vec4 a = texture2D(uS, (q + .5) * e); h = mix(h, a.x, .85); h = max(0., h * .955 - .012 * vn(c * .06 + uGo.w * 3.)); }
  if (uGo.x >= 1.24 && heap(c) <= 0.) h *= .97; h = max(0., h); float sm = (texture2D(uS, u + vec2(0, 2. * e.y)).x + texture2D(uS, u + vec2(0, e.y)).x + texture2D(uS, u - vec2(0, e.y)).x + texture2D(uS, u - vec2(0, 2. * e.y)).x + h) * .2; if (abs(sm - h) > .55) sm = h; gl_FragColor = vec4(h, v, mix(s.z, sm, .5), uGo.y > 0. ? 0. : mv); }`;function rp({gl:i,blitTo:e}){let t={type:qt,depthBuffer:!1,minFilter:_t,magFilter:_t},n=null,s=null,r=null,a=0,c=0,o=1,l=1,u=36.9,d=0,h=!0,m=document.createElement("canvas"),v=new Qi(m);v.colorSpace=mn,v.minFilter=_t,v.generateMipmaps=!1;let S=m.getContext("2d",{willReadFrequently:!0}),g={uS:{value:null},uF:{value:null},uN:{value:new Je},uPill:{value:new Ve(0,0,1,1)},uDig2:{value:new Ve},uGo:{value:new Ve},uBr:{value:new Ve},uBrR:{value:0},uWash:{value:0}},f=[],M=()=>{for(let b of[n,s])i.setRenderTarget(b),i.setClearColor(0,0),i.clear();h=!0,u=36.9},A=(b,p)=>{[n,s,r].forEach(P=>P?.dispose()),o=b,l=p;let _=Math.min(.5,420/p);a=Math.round(b*_),c=Math.round(p*_),[n,s,r]=[0,1,2].map(()=>new Ot(a,c,t)),g.uN.value.set(a,c),m.width=b,m.height=p,v.dispose(),v.needsUpdate=!0,M()},w=b=>{if(d+=1/60,g.uGo.value.set(at((b-40.3)/5.4,0,1.3),b<39.6?at((b-37.15)/1.55,0,1):0,b>38?1:0,d),f.length){let p=f.shift(),_=a/o;g.uBr.value.set(p[0]*_,(l-p[1])*_,p[2]*_,(l-p[3])*_),g.uBrR.value=p[4]*_}else g.uBrR.value=0;g.uS.value=n.texture,e(Wb,g,r),g.uF.value=r.texture,e(qb,g,s),[n,s]=[s,n],h=!1};return{size:A,run:(b,p,_=2)=>{let P=a/o;if(p&&g.uPill.value.set(p[0]*P,(l-p[1])*P,p[2]*P,p[3]*P),b<37&&h)return!1;if(b>48.5&&!f.length)return h||M(),u=b,!1;if(b<u-.02){g.uWash.value=b<37?1.6:1;for(let C=0;C<_;C++)w(b);return u=Math.max(b,u-.22),b<36.95&&u<=37&&M(),g.uWash.value=0,!h}if(g.uWash.value=0,h&&b>47)return u=b,!1;h&&(u=36.9);let R=0,D=b-u>1.2?900:_,N=Math.max(.009,(b-u)/D);for(;u<b&&R<D;)u=Math.min(b,u+N),w(u),R++;if(!R&&b>=37)for(;R<_;R++)w(b);return!0},brush:f,heapX:S,heapT:v,heapC:m,get tex(){return n.texture},get on(){return!h},wipe:M,U:g}}var ap=`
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
`;var qu=[{n:12e3,hair:1700,sm:2048,shn:4,taps:24,dpr:1.25,ms:2,r:1.3,far:0,wave:256,lodA:1100,lodB:4500,fly:15e3},{n:22e3,hair:3e3,sm:3072,shn:6,taps:36,dpr:1.75,ms:4,r:1.5,far:0,wave:256,lodA:1500,lodB:6500,fly:25e3},{n:4e4,hair:5e3,sm:4096,shn:8,taps:60,dpr:2,ms:4,r:1.7,far:1,wave:512,lodA:2200,lodB:9e3,fly:8e4}],Xb="assets"in window?window.assets:"";async function op(i,e={}){let t=new cc({canvas:i,antialias:!1,powerPreference:"high-performance",depth:!1});t.toneMapping=Cn,t.outputColorSpace=Qt,t.autoClear=!1,t.info.autoReset=!1;let n=matchMedia("(pointer: coarse)").matches,s=e.level??(n?1:2),r=qu[s],a={"sky-soft.webp":91,"sky-sharp.webp":84,"sky-clear.webp":45,"leaf-shade.webp":33,"sand-col.webp":131,"sand-nrm.webp":202,"sand-lit.webp":233,"nut-col.webp":184,"nut-nrm.webp":293,"sand03-nrm.webp":71,"sand03-col.webp":96,"grains.glb":20,"nut.glb":68,"life.glb":290,"veg.glb":726,"nut-hair.bin":75},c=Object.values(a).reduce((de,fe)=>de+fe),o=0,l=()=>e.progress?.(Math.min(1,o/c)),u=async de=>{let fe=await fetch(Xb+de);if(!fe.ok)throw Error(de+" "+fe.status);let xe=fe.body.getReader(),Ne=[],tt=0,vt=0;for(;;){let{done:nt,value:Lt}=await xe.read();if(nt)break;Ne.push(Lt),tt+=Lt.length;let zt=Math.min(a[de]||0,tt/1024);o+=zt-vt,vt=zt,l()}return o+=(a[de]||0)-vt,l(),new Blob(Ne)},d=async(de,fe={})=>{let xe=await createImageBitmap(await u(de),{imageOrientation:fe.flip?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),Ne=new Ut(xe);return Ne.colorSpace=mn,Ne.flipY=!1,Ne.anisotropy=fe.an||1,fe.rep?Ne.wrapS=Ne.wrapT=gn:fe.round&&(Ne.wrapS=gn),fe.flat&&(Ne.generateMipmaps=!1,Ne.minFilter=_t),Ne.needsUpdate=!0,Ne},h=new hc().setMeshoptDecoder(yf),m=async de=>{let fe=await h.parseAsync(await(await u(de)).arrayBuffer(),""),xe={};return fe.scene.updateMatrixWorld(!0),fe.scene.traverse(Ne=>{if(Ne.isMesh){let tt=Ne.geometry.clone();for(let vt in tt.attributes){let nt=tt.attributes[vt];if(vt==="position"||vt==="normal"){let Lt=new Float32Array(nt.count*3),zt=we();for(let yn=0;yn<nt.count;yn++)zt.fromBufferAttribute(nt,yn),vt==="position"?zt.applyMatrix4(Ne.matrixWorld):zt.transformDirection(Ne.matrixWorld),zt.toArray(Lt,yn*3);tt.setAttribute(vt,new mt(Lt,3))}}xe[Ne.name||Ne.parent.name]=tt}}),xe},[v,S,g,f,M,A,w,E,b,p,_,P,R,D,N,C]=await Promise.all([d("sky-soft.webp",{flip:1,flat:1,round:1}),d("sky-sharp.webp",{flip:1,flat:1,round:1}),d("sky-clear.webp",{flip:1,round:1}),d("leaf-shade.webp",{flip:1,flat:1}),d("sand-col.webp",{rep:1,an:8,flip:1}),d("sand-nrm.webp",{rep:1,an:8,flip:1}),d("sand-lit.webp",{rep:1,an:8,flip:1}),d("nut-col.webp",{an:4,round:1}),d("nut-nrm.webp",{an:4,round:1}),d("sand03-nrm.webp",{rep:1,an:8,flip:1}),d("sand03-col.webp",{rep:1,an:8,flip:1}),m("grains.glb"),m("nut.glb"),m("life.glb"),m("veg.glb"),u("nut-hair.bin").then(de=>de.arrayBuffer())]),O=we(...oi.sun).normalize(),B=()=>new Ve(0,-99,0,.1),z={uSun:{value:O},uSunC:{value:we(...oi.sunC)},uSH:{value:oi.sh.map(de=>we(...de))},uCam:{value:we()},uTime:{value:0},uGap:{value:3},uNut:{value:new Ve(0,9,0,6.5)},uNutS:{value:new Ve},uEnv:{value:v},uSharp:{value:S},uLeaf:{value:f},uLeafO:{value:new Ve(0,0,1,0)},uShadow:{value:null},uShM:{value:new Be},uShT:{value:new Ve},uFar:{value:null},uFarM:{value:new Be},uFarT:{value:new Ve},uVP:{value:new Be},uOcc:{value:[B(),B(),B()]},uPush:{value:0},uDig:{value:null},uBang:{value:0},uLeafK:{value:1},uPx:{value:.02},uLens:{value:new Ve(38,900,.003,1)}},G=[],$=Mf.replace("LOGMAX",oi.log.toFixed(5)),j=(de,fe,xe={},Ne={},tt={})=>{let vt=new dn({uniforms:{...z,...xe},vertexShader:$+de,fragmentShader:`#define FRAG
`+$+fe,defines:{SHN:r.shn,SHR:r.r.toFixed(2),SHADOWS:1,...tt},...Ne});return G.push(vt),vt},ce=(de,fe,xe,Ne,tt,vt,nt={})=>{let Lt=new Bt(de,fe);return Lt.frustumCulled=!1,tt.add(Lt),Ne&&(Lt.userData.d=new dn({uniforms:fe.uniforms,vertexShader:$+xe,fragmentShader:Sf,defines:{DEPTH:1,...nt},side:At}),vt.push(Lt)),Lt},te=new Tt().setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),he=new _i,Ae=new Bt(te),ie=new Qn;Ae.frustumCulled=!1,he.add(Ae);let ve=new Map,J=(de,fe,xe,Ne={})=>{let tt=ve.get(de);tt||ve.set(de,tt=new dn({vertexShader:Iu,fragmentShader:de,uniforms:fe,defines:Ne,depthTest:!1,depthWrite:!1})),tt.uniforms=fe,Ae.material=tt,t.setRenderTarget(xe),t.render(he,ie)},ue=()=>r,ae=await kf({U:z,LIGHT:oi,LEVELS:qu,L:ue,opt:e,maps:{sCol:M,sNrm:A,sLit:w,nCol:E,nNrm:b,meso:e.meso===!1?null:[p,_]},models:{grains:P,nutG:R,life:D},hairB:C,mat:j,add:ce}),Ie=await Zf({gl:t,U:z,L:r,add:ce,mat:j,veg:N,blitTo:J,maps:{sky:g,sandN:p,sandC:_}}),qe=tp({U:z,L:ue,near:ae,far:Ie,mat:j,add:ce}),Fe=ip({U:z,mat:j,add:ce,scene:ae.scene,casters:ae.casters,opt:e}),je=rp({gl:t,blitTo:J}),Ze=new Qn(-1,1,1,-1,1,90),Xe=new Be().makeTranslation(.5,.5,.5).multiply(new Be().makeScale(.5,.5,.5)),ot,st,Mt=de=>{let fe=new Rn(de,de,_n);return fe.compareFunction=Qr,fe.minFilter=fe.magFilter=_t,new Ot(de,de,{depthTexture:fe,minFilter:St,magFilter:St})},ct=de=>{de?.depthTexture?.dispose(),de?.dispose()},It=(de,fe,xe,Ne,tt,vt)=>{Ze.left=Ze.bottom=-Ne,Ze.right=Ze.top=Ne,Ze.near=1,Ze.far=tt*2,Ze.position.copy(xe).addScaledVector(O,tt),Ze.up.set(0,1,0),Ze.lookAt(xe),Ze.updateMatrixWorld(),Ze.updateProjectionMatrix(),z.uVP.value.multiplyMatrices(Ze.projectionMatrix,Ze.matrixWorldInverse),fe.multiplyMatrices(Xe,z.uVP.value);let nt=z.uShadow.value,Lt=z.uFar.value;z.uShadow.value=z.uFar.value=null,t.setRenderTarget(de),t.clear();for(let{scene:zt,casters:yn}of vt){let ha=yn.map(jt=>jt.material),hi=zt.children.map(jt=>jt.visible);zt.children.forEach(jt=>{jt.visible=jt.visible&&!!jt.userData.d}),yn.forEach(jt=>{jt.material=jt.userData.d}),t.render(zt,Ze),yn.forEach((jt,cs)=>{jt.material=ha[cs]}),zt.children.forEach((jt,cs)=>{jt.visible=hi[cs]})}z.uShadow.value=nt,z.uFar.value=Lt},Ee=()=>{ct(ot),ct(st),ot=Mt(r.sm),st=Mt(r.far?4096:2048),Ie.spread(null,!0),Ie.birds.visible=!1,It(st,z.uFarM.value,we(-5e3,0,-6600),17500,3e4,[Ie]),Ie.birds.visible=!0,Ie.reset(),z.uFar.value=st.depthTexture,z.uShadow.value=ot.depthTexture;let de=35e3/st.width;z.uFarT.value.set(1/st.width,4e-4,de*1.2,0)},be=new Wt(34,1,4,600),Q=z.uLens.value,le={x:0,y:0,tx:0,ty:0},I=(de,fe,xe)=>new dn({vertexShader:Iu,fragmentShader:de,uniforms:fe,defines:xe||{},depthTest:!1,depthWrite:!1}),ge={uC:{value:null},uD:{value:null},uB:{value:null},uG:{value:null},uPx:{value:new Je},uDof:{value:Q},uZ:{value:new Je(4,600)},uHor:{value:.3},uInf:{value:0},uExp:{value:oi.exp},uSeed:{value:0},uCut:{value:2.2},uBack:{value:new Be},uKeep:{value:we(0,0,0)},uSand:{value:null},uSCol:{value:M},uSNrm:{value:A},uSLit:{value:w},uHeap:{value:null},uPill2:{value:new Ve(0,0,1,1)},uGl:{value:we(0,1,0)},uCss:{value:new Je},uTm:{value:0}};ge.uHeap.value=je.heapT;let _e=I(Nf,ge),De=I(Ff,ge,{TAPS:r.taps}),pe=I(Uf,ge),U=I(Of,ge),W=I(Bf,ge),k=I(Lu,ge),y=I(Lu.replace("//GLASS//",ap),ge,{GLASS:1}),x=(de,fe,xe,Ne,tt)=>{ge.uC.value=fe,ge.uPx.value.set(Ne,tt),Ae.material=de,t.setRenderTarget(xe),t.render(he,ie)},L,q,H,Z,se,X=0,K=0,ye=(de,fe,xe={})=>new Ot(de,fe,{type:qt,depthBuffer:!1,...xe}),Te=(de=innerWidth,fe=innerHeight,xe=Math.min(devicePixelRatio,r.dpr))=>(t.setPixelRatio(xe),t.setSize(de,fe,!1),X=Math.round(de*xe),K=Math.round(fe*xe),[L,q,H,Z,se].forEach(ct),L=ye(X,K,{samples:r.ms,depthBuffer:!0,depthTexture:new Rn(X,K,_n)}),q=ye(X,K),H=ye(X>>1,K>>1),Z=ye(X>>1,K>>1),se=ye(X>>3,K>>3),ae.layout(de<fe?"ph":"pc"),je.size(de,fe),ge.uCss.value.set(de,fe),[de,fe]),F=[innerWidth,innerHeight],re=Qf({U:z,near:ae,far:Ie,tale:qe,cap:Fe,mouse:le,LIGHT:oi,opt:e}),me={level:0,tris:0,gl:t,mouse:le,LIGHT:oi,U:z,P:ge,cam:be,near:ae,far:Ie,tale:qe,cap:Fe,pane:je,shot:re,T:Xu,stats:{}},Se=new Be,Re=new Be,Le=(de,fe,xe)=>(be.aspect=fe/xe,be.fov=de.fov,be.near=de.near,be.far=de.far,be.position.copy(de.pos),be.quaternion.copy(de.q),be.updateMatrixWorld(),be.updateProjectionMatrix(),be.projectionMatrix.elements[8]=-de.sx,be.projectionMatrix.elements[9]=-de.sy,be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.matrixWorldInverse.copy(be.matrixWorld).invert(),be),$e=(de,fe,xe={})=>{de=at(de,0,Xu.END);let[Ne,tt]=F;z.uTime.value=fe;let vt=xe.dp??Xu.pace(de)/60;vt&&(Le(re(de-vt,fe-1/60,Ne,tt),Ne,tt),Re.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse));let nt=re(de,fe,Ne,tt,!0);Le(nt,Ne,tt),z.uCam.value.copy(be.position),z.uLeafK.value=nt.pano,Ie.I.uSink.value=nt.near_?.8:0,z.uPx.value=2*Math.tan(be.fov*Math.PI/360)/K,Q.set(nt.focus,nt.lens*K*(Ne<tt?.85:1),nt.near<5&&nt.far<1e4?.0045:nt.soft??.0045,K*(nt.blur??.03)),ge.uZ.value.set(nt.near,nt.far),ge.uInf.value=nt.isle>0?1:0,ge.uSeed.value=fe*60%97,ge.uHor.value=.5-.5*be.projectionMatrix.elements[9],ge.uExp.value=oi.exp*(nt.exp??1),t.info.reset(),nt.isle&&Ie.update(de,fe,be),ae.scene.visible=nt.near_,ae.frame(nt,be);{let zt=[];nt.isle&&zt.push(Ie),nt.near_&&zt.push(ae),It(ot,z.uShM.value,nt.shC,nt.shR,nt.shD,zt);let yn=2*nt.shR/r.sm;z.uShT.value.set(1/r.sm,6e-4,yn*3.2,0)}t.setRenderTarget(L),t.clear(),nt.isle&&t.render(Ie.scene,be),nt.near_&&t.render(ae.scene,be),me.tris=t.info.render.triangles,ge.uD.value=L.depthTexture;let Lt=L.texture;vt&&nt.shut&&(Se.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse).invert(),ge.uBack.value.multiplyMatrices(Re,Se),ge.uKeep.value.set(nt.keep?nt.keep[0]:-1,nt.keep?nt.keep[1]:-1,nt.shut),x(W,Lt,q,1/X,1/K),Lt=q.texture),x(_e,Lt,H,1/X,1/K),x(De,H.texture,Z,2/X,2/K),x(pe,Z.texture,H,2/X,2/K),x(U,Lt,se,.055*K/X,.055),ge.uB.value=H.texture,ge.uG.value=se.texture;{let zt=je.run(de,nt.pill,xe.sim??2)||je.heaps;ge.uSand.value=je.tex,ge.uTm.value=je.U.uGo.value.w*1.6,nt.pill&&ge.uPill2.value.set(nt.pill[0],tt-nt.pill[1],nt.pill[2],nt.pill[3]),ge.uGl.value.set(de<40?Math.max(0,de-36.95):0,1,de>38.6&&de<48.5?ke(38.8,39.5,de)*(1-ke(40.6,43.4,de)):0),x(zt?y:k,Lt,null,1/X,1/K)}},Me=de=>{s=de,r=qu[de],G.forEach(fe=>{fe.defines.SHN=r.shn,fe.defines.SHR=r.r.toFixed(2),fe.needsUpdate=!0}),De.defines.TAPS=r.taps,De.needsUpdate=!0,ae.amount(),qe.amount(),Ee(),me.size(...F)};return Object.defineProperty(me,"level",{get:()=>s}),Object.assign(me,{frame:$e,size:(de,fe,xe)=>{F=Te(de,fe,xe)},setLevel:Me}),ae.amount(),qe.amount(),Ee(),F=Te(),me}var Xu={FROM:22,TO:30,END:100,pace:i=>i<8?1.45:i<16?.8:i<22?5.4:i<30?0:i<33?1.8:i<37?1.6:0};var ci=[[10,.55],[16,.55],[22,.75],[30,.7],[33,.5],[37,.45],[40,.9],[46,1.7],[54,1.15],[60,1.15],[66,1.15],[72,1.15],[78,1.2],[84,1.8],[91,2.2],[100,0]],Ku=ci.reduce((i,e)=>i+e[1],0)+1,ju=24,cp=i=>{for(let e=0;e<ci.length-1;e++){if(i<=ci[e][1])return Ke(ci[e][0],ci[e+1][0],i/ci[e][1]);i-=ci[e][1]}return 100},lp=i=>{let e=0;for(let t=0;t<ci.length-1;t++){let[n,s]=ci[t],r=ci[t+1][0];if(i<=r)return e+s*at((i-n)/(r-n),0,1);e+=s}return e},up=i=>i<8?1.45:i<12?2.6:i<16?1.7:i<22?5.4:0,Kb=i=>i<16?9:i<22?6:i<30?14:i<33?2:i<37?3.4:i<40?3:i<46?4.6:i<54?6:9,hp=(i,e,t)=>{let n=e-i;if(Math.abs(n)<1e-4)return e;let s=Math.max(1,Math.abs(n)/14),r=Kb(n<0?i-.001:i)*(i>29.9&&i<33?1:s);return i+at(n*(1-Math.exp(-t*5)),-r*t,r*t)};function dp(i){let e=i.heapC,t=i.heapX,n=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),s=new Map,r=[],a=!1,c=0,o=!1,l=S=>{let g=S.getBoundingClientRect(),f=Math.ceil(g.width),M=new Int16Array(Math.max(0,f)).fill(-1);if(!f)return null;let A=getComputedStyle(S);if(S.matches(".btn, .chip")){let P=Math.min(g.height/2,parseFloat(A.borderRadius)||0);for(let R=0;R<f;R++){let D=Math.max(0,P-Math.min(R,f-R));M[R]=g.top+P-Math.sqrt(Math.max(0,P*P-D*D)),D>P*.55&&(M[R]=-1)}return{x:Math.round(g.left),out:M,max:7}}n.canvas.width=f,n.canvas.height=Math.ceil(g.height)+8,n.font=`${A.fontWeight} ${A.fontSize} ${A.fontFamily}`,n.letterSpacing=A.letterSpacing;let w=n.measureText("\u041D"),E=document.createRange(),b=document.createTreeWalker(S,4);for(let P;P=b.nextNode();)for(let R of P.data.matchAll(/\S+/g)){E.setStart(P,R.index),E.setEnd(P,R.index+R[0].length);let D=E.getBoundingClientRect();n.fillText(R[0],D.left-g.left,D.top-g.top+(D.height-w.fontBoundingBoxAscent-w.fontBoundingBoxDescent)/2+w.fontBoundingBoxAscent)}let p=n.getImageData(0,0,f,n.canvas.height).data,_=n.canvas.height;for(let P=0;P<f;P++)for(let R=0;R<_;R++)if(p[(R*f+P)*4+3]>120){M[P]=g.top+R;break}return{x:Math.round(g.left),out:M,max:at(parseFloat(A.fontSize)*.15,5,13)}},u=S=>{let g=l(S);if(!g)return null;let{out:f,max:M}=g,A=f.length,w=new Float32Array(A),E=g.x*.37+(f[A>>1]||0),b=0,p=new Float32Array(A);for(let _=0;_<A;_++)b=f[_]>0&&(_===0||Math.abs(f[_]-f[_-1])<2)?b+1:0,p[_]=b;b=0;for(let _=A-1;_>=0;_--)b=f[_]>0&&(_===A-1||Math.abs(f[_]-f[_+1])<2)?b+1:0,p[_]=Math.min(p[_],b);for(let _=0;_<A;_++)w[_]=Math.min(p[_]*.62,M*at(($t((_+E)*.031,E)-.3)*1.7,0,1)*(.72+.5*$t((_+E)*.23,3))+(p[_]>3?.8:0));return{...g,h:w,k:0,to:1}};return{set:S=>{for(let g of s.keys())S.includes(g)||(s.delete(g),a=!0);for(let g of S)if(!s.has(g)){let f=u(g);f&&s.set(g,f),a=!0}},tick:(S,g)=>{c=g;let f=a||r.length>0;for(let M of s.values())g>0&&M.to&&(M.to=Math.max(0,1-g)),Math.abs(M.to-M.k)>.004?(M.k+=(M.to-M.k)*(1-Math.exp(-S*(M.to?5:9))),f=!0):M.k=M.to;if(i.heaps=[...s.values()].some(M=>M.k>.01)||r.length>0,!!f){if(!i.heaps&&!o){a=!1;return}t.clearRect(0,0,e.width,e.height),t.fillStyle="#fff";for(let M of s.values())if(M.k>.01){t.beginPath();for(let A=0;A<M.h.length;A++){let w=M.h[A]*M.k;w>.4&&t.rect(M.x+A,M.out[A]-w,1.4,w+2.5)}t.fill()}for(let M=r.length-1;M>=0;M--){let A=r[M];if(A.vy+=1500*S,A.vx*=.985,A.x+=A.vx*S,A.y+=A.vy*S,A.y>e.height){r.splice(M,1);continue}t.fillRect(A.x-A.r,A.y-A.r,A.r*2,A.r*2.4)}i.heapT.needsUpdate=!0,a=!1,o=i.heaps}},drop:S=>{let g=s.get(S);if(!(!g||!g.to)){g.to=0;for(let f=0;f<g.h.length;f+=1)g.h[f]>1.2&&Math.random()<.5&&r.push({x:g.x+f,y:g.out[f]-Math.random()*g.h[f],vx:(Math.random()-.5)*46,vy:-Math.random()*40,r:.9+Math.random()*1.5})}},clear:()=>{s.clear(),r.length=0,a=!0},all:s}}function fp(){let i,e,t={},n=!1,s=0,r=(h,m)=>{let v=i.createBuffer(1,h*i.sampleRate,i.sampleRate),S=v.getChannelData(0),g=0;for(let f=0;f<S.length;f++){let M=Math.random()*2-1;g=m?g*.985+M*.12:M,S[f]=g}return v},a=(h,m,v,S=.7)=>{let g=i.createBufferSource(),f=i.createBiquadFilter(),M=i.createGain();return g.buffer=h,g.loop=!0,g.start(0,Math.random()*2),f.type=m,f.frequency.value=v,f.Q.value=S,M.gain.value=0,g.connect(f).connect(M).connect(e),{f,g:M.gain}},c=()=>{i=new AudioContext;let h=i.createBiquadFilter();e=i.createGain(),e.gain.value=0,h.type="lowpass",h.frequency.value=18e3,e.connect(h).connect(i.destination),t.lp=h.frequency;let m=t.white=r(4),v=t.brown=r(5,1);t.surf=a(v,"lowpass",620),t.foam=a(m,"bandpass",2600,.5),t.leaf=a(m,"highpass",5200),t.sand=a(m,"bandpass",6400,.9),t.rain=a(m,"bandpass",3800,.35),t.deep=a(v,"lowpass",180)},o=(h,m,v,S="bandpass",g=0)=>{let f=i.createBufferSource(),M=i.createBiquadFilter(),A=i.createGain(),w=i.currentTime+g;f.buffer=t.white,M.type=S,M.frequency.value=h,M.Q.value=1.2,A.gain.setValueAtTime(v,w),A.gain.exponentialRampToValueAtTime(5e-4,w+m),f.connect(M).connect(A).connect(e),f.start(w,Math.random()*3,m+.05)},l=()=>{let h=i.createOscillator(),m=i.createGain(),v=i.currentTime;h.frequency.setValueAtTime(92,v),h.frequency.exponentialRampToValueAtTime(34,v+.22),m.gain.setValueAtTime(.9,v),m.gain.exponentialRampToValueAtTime(.001,v+.42),h.connect(m).connect(e),h.start(v),h.stop(v+.45),o(900,.35,.5,"lowpass"),o(4200,.9,.16,"bandpass",.05)};return{toggle:()=>(i||c(),n=!n,i.resume(),e.gain.setTargetAtTime(n?.55:0,i.currentTime,.15),n),tick:(h,m,v)=>{let S=h<s,g=s;if(s=h,!n)return;let f=i.currentTime,M=(p,_)=>p.setTargetAtTime(_,f,.12),A=h<8?.8-h*.05:h<30?.28:h<84?.22:h<91?.1:.5,w=.55+.45*Math.sin(m*.62),E=ke(84.6,85.6,h)*(1-ke(90.6,91.4,h)),b=h>22.2&&h<30?.35:1;if(M(t.surf.g,A*(.5+.5*w)),M(t.foam.g,A*.1*w*w),M(t.leaf.g,(h>5&&h<22?.05+.07*Math.max(0,Math.sin(m*.9)):h<84?.012:.004)*b),M(t.sand.g,at(v,0,1)*.16),M(t.rain.g,ke(78.6,79.6,h)*(1-ke(82.8,84,h))*.3),M(t.deep.g,E*.9),M(t.lp,E>.3?520:h>22.2&&h<30?2600:18e3),!S){for(let p=12.5;p<16;p+=.32)g<p&&h>=p&&o(1500+Math.random()*2600,.05,.35);g<30.12&&h>=30.12&&h<33&&l(),h>79&&h<83.5&&Math.random()<.25&&o(900+Math.random()*1600,.04,.05),h>91&&Math.random()<.05&&o(1800+Math.random()*2500,.03,.1)}},get on(){return n}}}function pp(i){let s=Math.min(3,devicePixelRatio||1),r=i.getContext("2d"),a=zn(5),c=[],o=[];i.width=300*s,i.height=144*s;let l=66,u=(g,f)=>{let M=Math.max(0,Math.abs(g-150)-150+37);return Math.hypot(M,f-37)<32};for(let g=0;g<9e3;g++){let f=a()*300,M=a()*74;u(f,M)&&c.push([f,M+l,.9+a()*1.3,["#e9cfa2","#d8b684","#f6ead2","#b98d5c","#6d5138","#f0ddb9"][a()*6|0],74-M+9*Math.abs(f/300-.5)*2+5*($t(f*.05,3)-.5)])}c.sort((g,f)=>g[4]-f[4]);let d=0,h=0,m=!0,v=performance.now(),S=g=>{if(!m)return;requestAnimationFrame(S);let f=Math.min(.05,(g-v)/1e3);v=g,h+=(d-h)*(1-Math.exp(-f*10)),r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,300,144);let M=Math.round(c.length*h);for(let w=0;w<M;w++){let E=c[w];r.fillStyle=E[3],r.fillRect(E[0]-E[2]/2,E[1]-E[2]/2,E[2],E[2])}if(h<.985)for(let w=0;w<5;w++)o.push([300/2+(a()-.5)*7,-4,.9+a()*1.1,90+a()*60,(a()-.5)*14]);let A=l+74-5-64*h;for(let w=o.length-1;w>=0;w--){let E=o[w];if(E[3]+=620*f,E[1]+=E[3]*f,E[0]+=E[4]*f,E[1]>A){o.splice(w,1);continue}r.fillStyle=w%5?"#d8b684":"#8a6a49",r.fillRect(E[0],E[1],E[2],E[2]*1.7)}r.strokeStyle="#1d140b",r.lineWidth=2.5,r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.save(),r.beginPath(),r.rect(0,0,300,144),r.rect(300/2-13,l-3,26,8),r.clip("evenodd"),r.beginPath(),r.roundRect(1.5,l+1.5,297,71,37-1.5),r.stroke(),r.restore()};return requestAnimationFrame(S),{set:g=>{d=g},get full(){return h>.97},stop:()=>{m=!1}}}var os=document.documentElement,ui=i=>document.querySelector(i),la=i=>[...document.querySelectorAll(i)],mp=()=>location.hash.match(/^#t-([\d.]+)/),ua=i=>{os.classList.add("still"),os.dataset.why=i},gp=(i,e)=>{try{if(e===void 0)return localStorage.getItem(i);localStorage.setItem(i,e)}catch{}return null},jb=matchMedia("(prefers-reduced-motion: reduce)").matches,Ju=ui("#film"),li=ui("#hero"),vp=matchMedia("(pointer: coarse)").matches;history.scrollRestoration="manual";var Yu=la("[data-p]").map(i=>{let[e,t]=i.dataset.p.split(",").map(Number);return{el:i,a:e,b:t,on:null,heap:la("[data-heap]").filter(n=>i.contains(n))}}),bp=fp(),xp=ui("#snd");xp.onclick=()=>{let i=bp.toggle();xp.setAttribute("aria-pressed",i)};if(jb)ua("calm");else if(!document.createElement("canvas").getContext("webgl2"))ua("webgl2");else{li.style.height=Ku*100+"vh";let i=pp(ui("#load canvas"));op(Ju,{progress:i.set}).then(e=>Yb(e,i)).catch(e=>{console.error(e),li.style.height="",ua("error")})}async function Yb(i,e){let t=0,n=0,s=0,r=!0,a=0,c=0,o=!1,l=0,u=ui("#fps"),d={n:0,s:0},h=dp(i.pane),m=ui("header .btn"),v=ui("#labels"),S=ui(".shot"),g=()=>(li.offsetHeight-S.offsetHeight)/(Ku-1),f=()=>{let J=mp();return J?at(+J[1],0,100):cp(Math.max(0,scrollY-li.offsetTop)/g())},M=J=>scrollTo({top:li.offsetTop+lp(J)*g(),behavior:"instant"}),A=mp(),w=gp("atoll-seen");A?s=+A[1]:scrollY<innerHeight*.5?(M(ju),o=!0,s=w?16.6:0,gp("atoll-seen",1)):s=f();let E=()=>{o&&s<19.4&&(s=19.4)};addEventListener("wheel",E,{passive:!0}),addEventListener("touchmove",E,{passive:!0}),addEventListener("keydown",J=>{["Escape"," ","ArrowDown","PageDown","End","Enter"].includes(J.key)&&E()}),addEventListener("click",J=>{J.target.closest("a, button")||E()});let b={pc:[["pet",-6.2,4.3,-7.4,5.9,-1],["clock",-.2,4.3,.5,5.9,1],["weather",6.2,4.3,7,5.9,1],["music",.8,-4.3,1.8,-5.9,1]],ph:[["pet",-4.4,7.4,-3.9,8.7,1],["clock",2,7.4,2.6,8.7,1],["weather",6.3,2,7,-8.8,-1],["music",-4.2,-7.4,-3.6,-8.8,1]]},p=new Y,_=ui("#labels svg"),P=Object.fromEntries(la("#labels span").map(J=>[J.dataset.k,J])),R=Object.fromEntries(la("#labels path").map(J=>[J.dataset.k,J])),D=J=>{let ue=J>49.1&&J<53.8;if(v.classList.toggle("on",ue),!ue)return;let ae=innerWidth,Ie=S.clientHeight,qe=(Fe,je)=>(p.set(Fe,je,0).applyMatrix4(i.cap.C.uCap.value).project(i.cam),[(p.x+1)/2*ae,(1-p.y)/2*Ie]);_.setAttribute("viewBox",`0 0 ${ae} ${Ie}`);for(let[Fe,je,Ze,Xe,ot,st]of b[ae<Ie?"ph":"pc"]){let[Mt,ct]=qe(je,Ze),[It,Ee]=qe(Xe,ot),be=P[Fe].offsetWidth,Q=st<0?It-be-20:It+20;R[Fe].setAttribute("d",`M${Mt} ${ct}L${It} ${Ee}h${st*14}`),P[Fe].style.transform=`translate(${Q}px,${Ee}px) translateY(-50%)`}},N=new kr,C=J=>{let ue=Ju.getBoundingClientRect();p.set((J.clientX-ue.left)/ue.width*2-1,1-(J.clientY-ue.top)/ue.height*2,.5);let ae=i.cam.position.clone();return p.unproject(i.cam),N.ray.origin.copy(ae),N.ray.direction.copy(p.sub(ae).normalize()),N.ray},O=()=>i.cap.body.visible&&s>46.2,B=null,z=null,G=(J,ue)=>{z&&s>38.4&&s<48.2&&i.pane.on&&(i.pane.brush.push([z[0],z[1],J,ue,vp?30:34]),i.pane.brush.length>40&&i.pane.brush.shift(),l=1),z=[J,ue]};S.addEventListener("pointerdown",J=>{if(J.target.closest("a, button")||(z=[J.clientX,J.clientY],i.tap?.(C(J),s))||!O())return;let ue=i.cap.hit(C(J));ue&&(i.cap.grab(ue),B=J.pointerId,os.classList.add("held"),J.pointerType==="mouse"&&J.preventDefault())}),addEventListener("pointermove",J=>{let ue=J.pointerType==="mouse";if(ue&&(i.mouse.tx=J.clientX/innerWidth*2-1,i.mouse.ty=J.clientY/innerHeight*2-1),B===J.pointerId){let ae=i.cap.hit(C(J),!0);ae&&i.cap.move(ae)}else ue&&(G(J.clientX,J.clientY),O()?os.classList.toggle("grab",!!i.cap.hit(C(J))):os.classList.remove("grab"))},{passive:!0});for(let J of["pointerup","pointercancel"])addEventListener(J,ue=>{B===ue.pointerId&&(B=null,i.cap.drop(t),os.classList.remove("held"))});S.addEventListener("touchmove",J=>{if(B!==null)J.preventDefault();else{let ue=J.touches[0];G(ue.clientX,ue.clientY)}},{passive:!1}),addEventListener("touchend",()=>{z=null},{passive:!0}),addEventListener("deviceorientation",J=>{J.gamma!=null&&vp&&(i.mouse.tx=at(J.gamma/28,-1,1),i.mouse.ty=at((J.beta-45)/40,-1,1),i.tilt=i.mouse.tx)},{passive:!0});for(let J of Yu)for(let ue of J.heap)for(let ae of["pointerenter","pointerdown","focus"])ue.addEventListener(ae,()=>h.drop(ue));m.addEventListener("pointerenter",()=>h.drop(m));let $=J=>{let ue=[];for(let ae of Yu){let Ie=J>=ae.a&&J<ae.b;Ie!==ae.on&&(ae.on=Ie,ae.el.classList.toggle("on",Ie),ae.el.inert=!Ie),Ie&&J>45&&J<84&&ue.push(...ae.heap)}J>43&&J<84&&ue.push(m),h.set(ue),D(J)},j={hit:!1},ce=(J,ue)=>{h.tick(J,ke(79,81.5,s)),i.cap.step(J),i.frame(s,t,ue===void 0?{}:{dp:ue}),$(s);let ae=s>39&&s<48&&i.pane.on?.5:0;l+=(Math.max(ae,s>37&&s<38.6?1:0)-l)*Math.min(1,J*4),bp.tick(s,t,l);let Ie=s>30.12&&s<33;Ie&&!j.hit&&ue>0&&navigator.vibrate?.(28),j.hit=Ie},te=J=>{if(!r)return;requestAnimationFrame(te);let ue=(J-n)/1e3,ae=Math.min(.1,ue);if(n=J,document.hidden)return;if(li.getBoundingClientRect().bottom<0){s=f();return}t+=ae;let Ie=s;o?(s+=up(s)*ae,s>=22&&(o=!1,s=22)):s=hp(s,f(),ae);let qe=i.mouse;if(qe.x+=(qe.tx-qe.x)*(1-Math.exp(-ae*3)),qe.y+=(qe.ty-qe.y)*(1-Math.exp(-ae*3)),ce(ae,s-Ie),d.n++,d.s+=ue,d.s>.8){let Fe=d.n/d.s;d.n=d.s=0,location.hash.includes("fps")&&(u.hidden=!1,u.textContent=`${Fe.toFixed(0)} \u043A/\u0441, ${(i.tris/1e6).toFixed(2)} \u043C\u043B\u043D \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432, \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E ${i.level+1} \u0438\u0437 3, p ${s.toFixed(1)}`),c++,a=Fe<47?a+1:0,a>=3&&c>3&&(a=c=0,i.level?i.setLevel(i.level-1):Fe<20&&!location.hash.includes("fps")&&(r=!1,li.style.height="",ua("slow")))}};document.addEventListener("visibilitychange",()=>{n=performance.now()});let he=innerWidth,Ae=innerHeight;addEventListener("resize",()=>{(innerWidth!==he||Math.abs(innerHeight-Ae)>130)&&(he=innerWidth,Ae=innerHeight,i.size(he,S.clientHeight),h.clear())}),Ju.addEventListener("webglcontextlost",J=>{J.preventDefault(),r=!1,li.style.height="",ua("lost")}),la('a[href^="#"]').forEach(J=>J.addEventListener("click",ue=>{let ae=ui(J.getAttribute("href"));ae&&(ue.preventDefault(),ae===li||ae.contains(li)?M(ju):ae.scrollIntoView({behavior:"smooth"}))})),await i.warm?.(),window.__film=Object.assign(i,{stop:()=>{r=!1},step:ce,dress:$,hp:h,caps:Yu}),Object.defineProperty(i,"p",{get:()=>s,set:J=>{s=J}}),i.frame(s,0),$(s);let ie=()=>{os.classList.add("ready"),setTimeout(()=>e.stop(),700),location.hash.includes("stop")||requestAnimationFrame(J=>{n=J,te(J)})},ve=()=>e.full||A?ie():requestAnimationFrame(ve);e.set(1),ve()}})();
