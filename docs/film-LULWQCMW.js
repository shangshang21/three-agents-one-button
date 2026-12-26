import{a as Fh}from"./film-JDAUCXVL.js";var cu=0,rc=1,hu=2;var Lr=1,uu=2,Ys=3,Vi=0,Ze=1,$e=2,as=0,Zs=1,ac=2,oc=3,lc=4,go=5;var os=100,fu=101,du=102,pu=103,mu=104,gu=200,xu=201,_u=202,vu=203,cc=204,hc=205,yu=206,Mu=207,Su=208,bu=209,Eu=210,Tu=211,wu=212,Au=213,Ru=214,za=0,ka=1,Ga=2,Fs=3,Va=4,Ha=5,Wa=6,Xa=7,uc=0,Cu=1,Pu=2,ci=0,fc=1,dc=2,pc=3,mc=4,gc=5,xc=6,_c=7;var vc=300,bi=301,Hi=302,Dr=303,Nr=304,Os=1e3,ii=1001,qa=1002,Me=1003,xo=1004;var yc=1005;var We=1006,Iu=1007;var Zn=1008;var Tn=1009,Mc=1010,Sc=1011,$s=1012,_o=1013,wn=1014,Fn=1015,$n=1016,vo=1017,yo=1018,ls=1020,bc=35902,Ec=35899,Tc=1021,wc=1022,An=1023,ai=1026,hi=1027,Ac=1028,Mo=1029,Wi=1030,So=1031;var bo=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,Eo=35840,To=35841,wo=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Io=37488,Lo=37489,zr=37490,Do=37491,No=37808,Uo=37809,Fo=37810,Oo=37811,Bo=37812,zo=37813,ko=37814,Go=37815,Vo=37816,Ho=37817,Wo=37818,Xo=37819,qo=37820,Yo=37821,Zo=36492,$o=36494,Jo=36495,Ko=36283,jo=36284,kr=36285,Qo=36286;var mr=2300,Ya=2301,Oa=2302,jl=2303,Ql=2400,tc=2401,ec=2402;var Lu=3200;var Rc=0,Du=1,Ei="",yn="srgb",ns="srgb-linear",gr="linear",ge="srgb";var Ba=7680;var Nu=519,Uu=512,Fu=513,Ou=514,Cc=515,Bu=516,zu=517,Pc=518,Ic=519,ku=35044;var Lc="300 es",Dn=2e3,xr=2001;function vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var yd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yd.Float16Array=Float16Array);function Md(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gu(){let n=_r("canvas");return n.style.display="block",n}var Oh={},Bs=null;function Dc(...n){let t="THREE."+n.shift();Bs?Bs("log",t,...n):console.log(t,...n)}function Vu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=Vu(n);let t="THREE."+n.shift();if(Bs)Bs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ot(...n){n=Vu(n);let t="THREE."+n.shift();if(Bs)Bs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function si(...n){let t=n.join(" ");t in Oh||(Oh[t]=!0,zt(...n))}function Hu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Wu={[za]:za,[Ga]:Wa,[Va]:Va,[Fs]:Ha,[ka]:ka,[Wa]:Ga,[Xa]:Xa,[Ha]:Fs},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,Za=180/Math.PI;function Gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Sd(n,t){return(n%t+t)%t}function Pl(n,t,e){return(1-e)*n+e*t}function tl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Nc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ed(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var zc=class zc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zc.prototype.isVector2=!0;var Jt=zc,Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==x){let p=l*u+c*d+h*x+f*_;p<0&&(u=-u,d=-d,x=-x,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kc=class kc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;var G=kc,Il=new G,Bh=new Nn,Gc=class Gc{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],x=i[8],_=s[0],p=s[3],m=s[6],y=s[1],T=s[4],E=s[7],C=s[2],S=s[5],g=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*p+o*T+l*S,r[6]=a*m+o*E+l*g,r[1]=c*_+h*y+f*C,r[4]=c*p+h*T+f*S,r[7]=c*m+h*E+f*g,r[2]=u*_+d*y+x*C,r[5]=u*p+d*T+x*S,r[8]=u*m+d*E+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=e*f+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gc.prototype.isMatrix3=!0;var kt=Gc,Ll=new kt,zh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var Qt=Td();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=_r("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wd=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Ad=0,Nl=new G,ln=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,r=We,a=Zn,o=An,l=Tn,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Gr(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=vc;ln.DEFAULT_ANISOTROPY=1;var Vc=class Vc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,E=(d+1)/2,C=(m+1)/2,S=(h+u)/4,g=(f+_)/4,b=(x+p)/4;return T>E&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=g/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=S/s,r=b/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=g/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-x)*(p-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vc.prototype.isVector4=!0;var se=Vc,Ja=class extends oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vr=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var mo=class mo{constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,x,_,p)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,x,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,_=c*f;e[0]=u+_*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Cd)}lookAt(t,e,i){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Di.crossVectors(i,_n),Di.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Di.crossVectors(i,_n)),Di.normalize(),fa.crossVectors(_n,Di),s[0]=Di.x,s[4]=fa.x,s[8]=_n.x,s[1]=Di.y,s[5]=fa.y,s[9]=_n.y,s[2]=Di.z,s[6]=fa.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],x=i[2],_=i[6],p=i[10],m=i[14],y=i[3],T=i[7],E=i[11],C=i[15],S=s[0],g=s[4],b=s[8],D=s[12],I=s[1],B=s[5],W=s[9],N=s[13],V=s[2],X=s[6],j=s[10],H=s[14],et=s[3],q=s[7],it=s[11],Et=s[15];return r[0]=a*S+o*I+l*V+c*et,r[4]=a*g+o*B+l*X+c*q,r[8]=a*b+o*W+l*j+c*it,r[12]=a*D+o*N+l*H+c*Et,r[1]=h*S+f*I+u*V+d*et,r[5]=h*g+f*B+u*X+d*q,r[9]=h*b+f*W+u*j+d*it,r[13]=h*D+f*N+u*H+d*Et,r[2]=x*S+_*I+p*V+m*et,r[6]=x*g+_*B+p*X+m*q,r[10]=x*b+_*W+p*j+m*it,r[14]=x*D+_*N+p*H+m*Et,r[3]=y*S+T*I+E*V+C*et,r[7]=y*g+T*B+E*X+C*q,r[11]=y*b+T*W+E*j+C*it,r[15]=y*D+T*N+E*H+C*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],_=t[7],p=t[11],m=t[15],y=l*d-c*u,T=o*d-c*f,E=o*u-l*f,C=a*d-c*h,S=a*u-l*h,g=a*f-o*h;return e*(_*y-p*T+m*E)-i*(x*y-p*C+m*S)+s*(x*T-_*C+m*g)-r*(x*E-_*S+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],_=t[13],p=t[14],m=t[15],y=e*o-i*a,T=e*l-s*a,E=e*c-r*a,C=i*l-s*o,S=i*c-r*o,g=s*c-r*l,b=h*_-f*x,D=h*p-u*x,I=h*m-d*x,B=f*p-u*_,W=f*m-d*_,N=u*m-d*p,V=y*N-T*W+E*B+C*I-S*D+g*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return t[0]=(o*N-l*W+c*B)*X,t[1]=(s*W-i*N-r*B)*X,t[2]=(_*g-p*S+m*C)*X,t[3]=(u*S-f*g-d*C)*X,t[4]=(l*I-a*N-c*D)*X,t[5]=(e*N-s*I+r*D)*X,t[6]=(p*E-x*g-m*T)*X,t[7]=(h*g-u*E+d*T)*X,t[8]=(a*W-o*I+c*b)*X,t[9]=(i*I-e*W-r*b)*X,t[10]=(x*S-_*E+m*y)*X,t[11]=(f*E-h*S-d*y)*X,t[12]=(o*D-a*B-l*b)*X,t[13]=(e*B-i*D+s*b)*X,t[14]=(_*T-x*C-p*y)*X,t[15]=(h*C-f*T+u*y)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,_=a*h,p=a*f,m=o*f,y=l*c,T=l*h,E=l*f,C=i.x,S=i.y,g=i.z;return s[0]=(1-(_+m))*C,s[1]=(d+E)*C,s[2]=(x-T)*C,s[3]=0,s[4]=(d-E)*S,s[5]=(1-(u+m))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(x+T)*g,s[9]=(p-y)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Dn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===xr)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Dn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Dn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===xr)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};mo.prototype.isMatrix4=!0;var pe=mo,bs=new G,Gn=new pe,Rd=new G(0,0,0),Cd=new G(1,1,1),Di=new G,fa=new G,_n=new G,Gh=new pe,Vh=new Nn,Un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,Hh=new G,Es=new Nn,xi=new pe,da=new G,ur=new G,Id=new G,Ld=new Nn,Wh=new G(1,0,0),Xh=new G(0,1,0),qh=new G(0,0,1),Yh={type:"added"},Dd={type:"removed"},Ts={type:"childadded",child:null},Ul={type:"childremoved",child:null},Fl=!0,Ol=!0,li=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Un,i=new Nn,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new kt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ur,da,this.up):xi.lookAt(da,ur,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(xi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=t}};li.DEFAULT_UP=new G(0,1,0);var ri=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Bl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=Sd(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bl(a,r,t+1/3),this.g=Bl(a,r,t),this.b=Bl(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Qt.workingToColorSpace(nn.copy(this),t),Math.round(ie(nn.r*255,0,255))*65536+Math.round(ie(nn.g*255,0,255))*256+Math.round(ie(nn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=yn){Qt.workingToColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Ki),Vn.s===0&&(Vn.h=Ki.h),Ki.s===0&&(Ki.h=Vn.h);let i=Pl(Vn.h,Ki.h,e),s=Pl(Vn.s,Ki.s,e),r=Pl(Vn.l,Ki.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ue;ue.NAMES=Xu;var Vs=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new G,_i=new G,zl=new G,vi=new G,ws=new G,As=new G,Zh=new G,kl=new G,Gl=new G,Vl=new G,Hl=new se,Wl=new se,Xl=new se,yr=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),_i.subVectors(i,e),zl.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(_i),l=Hn.dot(zl),c=_i.dot(_i),h=_i.dot(zl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Hl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,i),Xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),_i.subVectors(t,e),Hn.cross(_i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Hn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,i),As.subVectors(r,i),kl.subVectors(t,i);let l=ws.dot(kl),c=As.dot(kl);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,s);let h=ws.dot(Gl),f=As.dot(Gl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ws,a);Vl.subVectors(t,r);let d=ws.dot(Vl),x=As.dot(Vl);if(x>=0&&d<=x)return e.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(As,o);let p=h*x-d*f;if(p<=0&&f-h>=0&&d-x>=0)return Zh.subVectors(r,s),o=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Zh,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(i).addScaledVector(ws,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fr),ma.subVectors(this.max,fr),Rs.subVectors(t.a,fr),Cs.subVectors(t.b,fr),Ps.subVectors(t.c,fr),!ql(Ud,Rs,Cs,Ps,ma)))return!1;Ni.subVectors(Cs,Rs),Ui.subVectors(Ps,Cs),ji.subVectors(Rs,Ps);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ji.z,ji.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ji.z,0,-ji.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ji.y,ji.x,0];return ql(e,Rs,Cs,Ps,ma)?(ga.crossVectors(Ni,Ui),e=[ga.x,ga.y,ga.z],ql(e,Rs,Cs,Ps,ma)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new G,new G,new G,new G,new G,new G,new G,new G],Wn=new G,pa=new Oi,Rs=new G,Cs=new G,Ps=new G,Ni=new G,Ui=new G,ji=new G,fr=new G,ma=new G,ga=new G,Qi=new G,Ud=[1,0,0,0,1,0,0,0,1];function ql(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qi.fromArray(n,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Be=new G,xa=new Jt,Fd=0,Mn=class extends oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}};var Mr=class extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fn=class extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Od=new Oi,dr=new G,Yl=new G,Bi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Od.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Yl)),this.expandByPoint(dr.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bd=0,Ln=new pe,Zl=new li,Is=new G,vn=new Oi,pr=new Oi,ei=new G,_a=new G,va=new G,qn=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,vn.min),va.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(_a),this.boundingBox.expandByPoint(va)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(_a.addVectors(vn.min,pr.min),va.addVectors(vn.max,pr.max),vn.expandByPoint(_a),vn.expandByPoint(va)):(vn.expandByPoint(pr.min),vn.expandByPoint(pr.max))}vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),ei.add(Is)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new G,l[D]=new G;let h=new G,f=new G,u=new G,d=new Jt,x=new Jt,_=new Jt,p=new G,m=new G;function y(D,I,B){c[D]=c[I]=c[B]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,I),u.fromBufferAttribute(i,B),d.fromBufferAttribute(r,D),x.fromBufferAttribute(r,I),_.fromBufferAttribute(r,B),f.sub(h),u.sub(h),x.sub(d),_.sub(d);let W=1/(x.x*_.y-_.x*x.y);isFinite(W)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(W),m.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(W),o[D].add(p),o[I].add(p),o[B].add(p),l[D].add(m),l[I].add(m),l[B].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,I=T.length;D<I;++D){let B=T[D],W=B.start,N=B.count;for(let V=W,X=Math.min(t.count,W+N);V<X;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let E=new G,C=new G,S=new G,g=new G;function b(D){S.fromBufferAttribute(s,D),g.copy(S);let I=o[D];E.copy(I),E.sub(S.multiplyScalar(S.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),C.crossVectors(g,I);let W=C.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,W)}for(let D=0,I=i.count;D<I;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[x++]=c[d++]}return new Mn(u,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new G,zd=new G,kd=new kt,Xn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$l.subVectors(i,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kd.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gd=0,is=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Zs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new G,Jl=new G,ya=new G,Ma=new G,br=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jl).addScaledVector(ya,u),d}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,x=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,y=i.y-a.y,T=i.z-a.z,E=Math.abs(l),C=Math.abs(c),S=Math.abs(h),g,b,D,I,B,W,N,V,X,j,H,et;if(E>=C&&E>=S?(D=l,W=f,X=x,et=m,l>=0?(g=c,b=h,I=u,B=d,N=_,V=p,j=y,H=T):(g=h,b=c,I=d,B=u,N=p,V=_,j=T,H=y)):C>=S?(D=c,W=u,X=_,et=y,c>=0?(g=h,b=l,I=d,B=f,N=p,V=x,j=T,H=m):(g=l,b=h,I=f,B=d,N=x,V=p,j=m,H=T)):(D=h,W=d,X=p,et=T,h>=0?(g=l,b=c,I=f,B=u,N=x,V=_,j=m,H=y):(g=c,b=l,I=u,B=f,N=_,V=x,j=y,H=m)),D===0)return null;let q=g/D,it=b/D,Et=1/D,Ct=I-q*W,$t=B-it*W,K=N-q*X,yt=V-it*X,Pt=j-q*et,Lt=H-it*et,ft=Pt*yt-Lt*K,Bt=Ct*Lt-$t*Pt,Ae=K*$t-yt*Ct;if(s){if(ft<0||Bt<0||Ae<0)return null}else if((ft<0||Bt<0||Ae<0)&&(ft>0||Bt>0||Ae>0))return null;let Dt=ft+Bt+Ae;if(Dt===0)return null;let ee=Et*(ft*W+Bt*X+Ae*et);return(Dt>0?ee<0:ee>0)?null:this.at(ee/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$h=new pe,ts=new br,Sa=new Bi,Jh=new G,ba=new G,Ea=new G,Ta=new G,Kh=new G,jh=new G,Qh=new G,wa=new Jt,Aa=new Jt,Ra=new Jt,Kl=new se,Ca=new se,tu=new G,Pa=new G,Sn=class extends li{constructor(t=new qn,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Kl.fromBufferAttribute(a[c],e),o?Ca.addScaledVector(Kl,f):Ca.addScaledVector(Kl.sub(i),f))}i.add(Ca)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Sa.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Sa,Jh)===null||ts.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&($h.copy(r).invert(),ts.copy(t.ray).applyMatrix4($h),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let p=u[x],m=a[p.materialIndex],y=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,C=T;E<C;E+=3){let S=o.getX(E),g=o.getX(E+1),b=o.getX(E+2);s=Ia(this,m,t,i,c,h,f,S,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=x,m=_;p<m;p+=3){let y=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);s=Ia(this,a,t,i,c,h,f,y,T,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let p=u[x],m=a[p.materialIndex],y=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,C=T;E<C;E+=3){let S=E,g=E+1,b=E+2;s=Ia(this,m,t,i,c,h,f,S,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=x,m=_;p<m;p+=3){let y=p,T=p+1,E=p+2;s=Ia(this,a,t,i,c,h,f,y,T,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Vd(n,t,e,i,s,r,a,o){let l;if(t.side===Ze?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:n}}function Ia(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ba),n.getVertexAttribute("position",l,Ea),n.getVertexAttribute("position",c,Ta);let h=Vd(n,t,e,i,ba,Ea,Ta,tu);if(h){let f=new G;yr.getBarycoord(tu,ba,Ea,Ta,f),s&&(n.getVertexAttribute("uv",o,wa),n.getVertexAttribute("uv",l,Aa),n.getVertexAttribute("uv",c,Ra),h.uv=new Jt().addScaledVector(wa,f.x).addScaledVector(Aa,f.y).addScaledVector(Ra,f.z)),r&&(n.getVertexAttribute("uv1",o,wa),n.getVertexAttribute("uv1",l,Aa),n.getVertexAttribute("uv1",c,Ra),h.uv1=new Jt().addScaledVector(wa,f.x).addScaledVector(Aa,f.y).addScaledVector(Ra,f.z)),a&&(n.getVertexAttribute("normal",o,Kh),n.getVertexAttribute("normal",l,jh),n.getVertexAttribute("normal",c,Qh),h.normal=new G().addScaledVector(Kh,f.x).addScaledVector(jh,f.y).addScaledVector(Qh,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};yr.getNormal(ba,Ea,Ta,u.normal),h.face=u,h.barycoord=f}return h}var Ws=class extends ln{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Me,h=Me,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends Mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var es=new Bi,Hd=new Jt(.5,.5),La=new G,ss=class{constructor(t=new Xn,e=new Xn,i=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],_=r[9],p=r[10],m=r[11],y=r[12],T=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,m-x,C-y).normalize(),s[1].setComponents(c+a,d+h,m+x,C+y).normalize(),s[2].setComponents(c+o,d+f,m+_,C+T).normalize(),s[3].setComponents(c-o,d-f,m-_,C-T).normalize(),i)s[4].setComponents(l,u,p,E).normalize(),s[5].setComponents(c-l,d-u,m-p,C-E).normalize();else if(s[4].setComponents(c-l,d-u,m-p,C-E).normalize(),e===Dn)s[5].setComponents(c+l,d+u,m+p,C+E).normalize();else if(e===xr)s[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=Hd.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new pe,ja=class n{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Tr=class extends ln{constructor(t=[],e=bi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wr=class extends ln{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends ln{constructor(t,e,i=wn,s,r,a,o=Me,l=Me,c,h=ai,f=1){if(h!==ai&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends Yn{constructor(t,e=wn,i=bi,s,r,a=Me,o=Me,l,c=ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xs=class n extends qn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(f,2));function x(_,p,m,y,T,E,C,S,g,b,D){let I=E/g,B=C/b,W=E/2,N=C/2,V=S/2,X=g+1,j=b+1,H=0,et=0,q=new G;for(let it=0;it<j;it++){let Et=it*B-N;for(let Ct=0;Ct<X;Ct++){let $t=Ct*I-W;q[_]=$t*y,q[p]=Et*T,q[m]=V,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[m]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(Ct/g),f.push(1-it/b),H+=1}}for(let it=0;it<b;it++)for(let Et=0;Et<g;Et++){let Ct=u+Et+X*it,$t=u+Et+X*(it+1),K=u+(Et+1)+X*(it+1),yt=u+(Et+1)+X*it;l.push(Ct,$t,yt),l.push($t,K,yt),et+=6}o.addGroup(d,et,D),d+=et,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dn=class n extends qn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let T=0;T<c;T++){let E=T*f-r;x.push(E,-y,0),_.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+c*m,E=y+c*(m+1),C=y+1+c*(m+1),S=y+1+c*m;d.push(T,E,S),d.push(E,C,S)}this.setIndex(d),this.setAttribute("position",new fn(x,3)),this.setAttribute("normal",new fn(_,3)),this.setAttribute("uv",new fn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(nu(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function an(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function nu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var qu={clone:cs,merge:an},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qa=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var to=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},no=class extends zi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:r=t,o=2*e-i;break;case ec:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*i-e;break;case ec:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),_=x*x,p=_*x,m=-u*p+2*u*_-u*x,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*x+1,T=(-1-d)*p+(1.5+d)*_+.5*x,E=d*p-d*_;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+y*a[c+C]+T*a[l+C]+E*a[f+C];return r}},io=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},so=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ro=class extends zi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-e)/(s-e),_=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*x;return r}let u=o*2,d=t-1;for(let x=0;x!==o;++x){let _=a[c+x],p=a[l+x],m=d*u+x*2,y=f[m],T=f[m+1],E=t*u+x*2,C=h[E],S=h[E+1],g=Zd(i,e,y,C,s);r[x]=Yu(g,_,T,S,p)}return r}};function Yu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Yd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Zd(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Yu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Yd(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Da(t.settings)&&(i.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Da(this.settings)&&(iu(this.settings.inTangents,t),iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Da(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Md(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let x=0;x!==i;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function su(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ya;var ki=class extends En{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=mr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};ao.prototype.ValueTypeName="color";var oo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};oo.prototype.ValueTypeName="number";var lo=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends En{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=mr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};co.prototype.ValueTypeName="vector";var ho=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zu=new ho,uo=class{constructor(t){this.manager=t!==void 0?t:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=new G,Ua=new Nn,ni=new G,rs=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Na,Ua,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new G,ru=new Jt,au=new Jt,sn=class extends rs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,ru,au),e.subVectors(au,ru)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fo=class extends rs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Pr=class extends qn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ds=-90,Ns=1,qs=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ds,Ns,t,e);s.layers=this.layers,this.add(s);let r=new sn(Ds,Ns,t,e);r.layers=this.layers,this.add(r);let a=new sn(Ds,Ns,t,e);a.layers=this.layers,this.add(a);let o=new sn(Ds,Ns,t,e);o.layers=this.layers,this.add(o);let l=new sn(Ds,Ns,t,e);l.layers=this.layers,this.add(l);let c=new sn(Ds,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},po=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",$d=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Jd="[^"+Fc.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",Oc),jd=/(WCOD+)?/.source.replace("WCOD",Jd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),ep=new RegExp("^"+Kd+jd+Qd+tp+"$"),np=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],nc=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($d,"")}static parseTrackName(t){let e=ep.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);np.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(i)||Fa.includes(e.objectIndex)||Fa.includes(s)||Fa.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=nc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var ou=new pe,Ir=class{constructor(t,e,i=0,s=1/0){this.ray=new br(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,i=[]){return ic(t,this,i,e),i.sort(lu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ic(t[s],this,i,e);return i.sort(lu),i}};function lu(n,t){return n.distance-t.distance}function ic(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ic(r[a],t,e,!0)}}var Hc=class Hc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Hc.prototype.isMatrix2=!0;var sc=Hc;function Bc(n,t,e,i){let s=ip(i);switch(e){case Tc:return n*t;case Ac:return n*t/s.components*s.byteLength;case Mo:return n*t/s.components*s.byteLength;case Wi:return n*t*2/s.components*s.byteLength;case So:return n*t*2/s.components*s.byteLength;case wc:return n*t*3/s.components*s.byteLength;case An:return n*t*4/s.components*s.byteLength;case bo:return n*t*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case To:case Ao:return Math.max(n,16)*Math.max(t,8)/4;case Eo:case wo:return Math.max(n,8)*Math.max(t,8)/2;case Ro:case Co:case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Po:case zr:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zo:case $o:case Jo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ko:case jo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case kr:case Qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(n){switch(n){case Tn:case Mc:return{byteLength:1,components:1};case $s:case Sc:case $n:return{byteLength:2,components:1};case vo:case yo:return{byteLength:2,components:4};case wn:case _o:case Fn:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function rp(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let _=u[d],p=u[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,u[d]=p)}u.length=d+1;for(let x=0,_=u.length;x<_;x++){let p=u[x];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kp=`#ifdef USE_ANISOTROPY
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`uniform sampler2D dfgLUT;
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform float backgroundBlurriness;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,L0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:fp,aomap_pars_fragment:dp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:xp,bsdfs:_p,iridescence_fragment:vp,bumpmap_pars_fragment:yp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:wp,color_pars_vertex:Ap,color_vertex:Rp,common:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Np,colorspace_fragment:Up,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Kp,envmap_vertex:Gp,fog_vertex:Vp,fog_pars_vertex:Hp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:$p,lights_pars_begin:Jp,lights_toon_fragment:jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:fm,map_pars_fragment:dm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:xm,morphinstance_vertex:_m,morphcolor_vertex:vm,morphnormal_vertex:ym,morphtarget_pars_vertex:Mm,morphtarget_vertex:Sm,normal_fragment_begin:bm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:wm,normal_vertex:Am,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Lm,opaque_fragment:Dm,packing:Nm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Zm,specularmap_fragment:$m,specularmap_pars_fragment:Jm,tonemapping_fragment:Km,tonemapping_pars_fragment:jm,transmission_fragment:Qm,transmission_pars_fragment:t0,uv_pars_fragment:e0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:h0,depth_vert:u0,depth_frag:f0,distance_vert:d0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:x0,linedashed_frag:_0,meshbasic_vert:v0,meshbasic_frag:y0,meshlambert_vert:M0,meshlambert_frag:S0,meshmatcap_vert:b0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:w0,meshphong_vert:A0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:P0,meshtoon_vert:I0,meshtoon_frag:L0,points_vert:D0,points_frag:N0,shadow_vert:U0,shadow_frag:F0,sprite_vert:O0,sprite_frag:B0},Wr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:as});r.uniforms.tEquirect.value=e;let a=new Sn(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=We),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Sn(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===bi||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sl(n,t,e){return new Wr(n,{minFilter:Zn,generateMipmaps:t,type:$n,colorSpace:ns,depthBuffer:e})}function Ks(n,t,e){return new bn({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Ze,blending:as,depthTest:!1,depthWrite:!1})}function $u(n){return Ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(n){return Ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z0=256,Ku=256,k0=512,qc=class{constructor(t){this._cubeMapGenerator=new il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tl(6/r),16),z0),o=Math.min(2*a,Ku),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sl(a,!1,!1),i.texture.minFilter=We);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=G0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bi||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tl(s),Ku),k0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function G0(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},fi={basic:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:an([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:an([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:an([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:an([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:an([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:an([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:an([bt.common,bt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:an([bt.lights,bt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};fi.physical={uniforms:an([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var el={r:0,b:0,g:0},V0=new pe,_f=new kt;_f.set(-1,0,0,0,1,0,0,0,1);function H0(n,t,e,i,s,r){let a=new ue(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,x=null;function _(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let g=S.mapping;(g===bi||g===Hi||g===Dr||g===Nr)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(C):S=t.get(S)}return S}function p(C){let S=C.background,g=d.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(C,g));let b=C.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new qc(n)),g.renderTarget=x.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(C){let S=!1,g=_(C);g===null?T(a,o):g&&g.isColor&&(T(g,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(C,S){let g=_(S);g&&g.isCubeTexture?(c===void 0&&(c=new Sn(new Xs(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:cs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_f),c.material.toneMapped=Qt.getTransfer(g.colorSpace)!==ge,(h!==g||f!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Sn(new dn(2,2),new bn({name:"BackgroundMaterial",uniforms:cs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(g.colorSpace)!==ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,S){C.getRGB(el,Uc(n)),e.buffers.color.setClear(el.r,el.g,el.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,S=1){a.set(C),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:m,addToRenderList:y,dispose:E}}function W0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,W,N,V,X){let j=!1,H=f(B,V,N,W);r!==H&&(r=H,c(r.object)),j=d(B,V,N,X),j&&x(B,V,N,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(B,W,N,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function f(B,W,N,V){let X=V.wireframe===!0,j=i[W.id];j===void 0&&(j={},i[W.id]=j);let H=B.isInstancedMesh===!0?B.id:0,et=j[H];et===void 0&&(et={},j[H]=et);let q=et[N.id];q===void 0&&(q={},et[N.id]=q);let it=q[X];return it===void 0&&(it=u(l()),q[X]=it),it}function u(B){let W=[],N=[],V=[];for(let X=0;X<e;X++)W[X]=0,N[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:N,attributeDivisors:V,object:B,attributes:{},index:null}}function d(B,W,N,V){let X=r.attributes,j=W.attributes,H=0,et=N.getAttributes();for(let q in et)if(et[q].location>=0){let Et=X[q],Ct=j[q];if(Ct===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(Ct=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(Ct=B.instanceColor)),Et===void 0||Et.attribute!==Ct||Ct&&Et.data!==Ct.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function x(B,W,N,V){let X={},j=W.attributes,H=0,et=N.getAttributes();for(let q in et)if(et[q].location>=0){let Et=j[q];Et===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(Et=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(Et=B.instanceColor));let Ct={};Ct.attribute=Et,Et&&Et.data&&(Ct.data=Et.data),X[q]=Ct,H++}r.attributes=X,r.attributesNum=H,r.index=V}function _(){let B=r.newAttributes;for(let W=0,N=B.length;W<N;W++)B[W]=0}function p(B){m(B,0)}function m(B,W){let N=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;N[B]=1,V[B]===0&&(n.enableVertexAttribArray(B),V[B]=1),X[B]!==W&&(n.vertexAttribDivisor(B,W),X[B]=W)}function y(){let B=r.newAttributes,W=r.enabledAttributes;for(let N=0,V=W.length;N<V;N++)W[N]!==B[N]&&(n.disableVertexAttribArray(N),W[N]=0)}function T(B,W,N,V,X,j,H){H===!0?n.vertexAttribIPointer(B,W,N,X,j):n.vertexAttribPointer(B,W,N,V,X,j)}function E(B,W,N,V){_();let X=V.attributes,j=N.getAttributes(),H=W.defaultAttributeValues;for(let et in j){let q=j[et];if(q.location>=0){let it=X[et];if(it===void 0&&(et==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),et==="instanceColor"&&B.instanceColor&&(it=B.instanceColor)),it!==void 0){let Et=it.normalized,Ct=it.itemSize,$t=t.get(it);if($t===void 0)continue;let K=$t.buffer,yt=$t.type,Pt=$t.bytesPerElement,Lt=yt===n.INT||yt===n.UNSIGNED_INT||it.gpuType===_o;if(it.isInterleavedBufferAttribute){let ft=it.data,Bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ae=it.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)m(q.location+Dt,ft.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)p(q.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Dt=0;Dt<q.locationSize;Dt++)T(q.location+Dt,Ct/q.locationSize,yt,Et,Bt*Pt,(Ae+Ct/q.locationSize*Dt)*Pt,Lt)}else{if(it.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)m(q.location+ft,it.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ft=0;ft<q.locationSize;ft++)p(q.location+ft);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ft=0;ft<q.locationSize;ft++)T(q.location+ft,Ct/q.locationSize,yt,Et,Ct*Pt,Ct/q.locationSize*ft*Pt,Lt)}}else if(H!==void 0){let Et=H[et];if(Et!==void 0)switch(Et.length){case 2:n.vertexAttrib2fv(q.location,Et);break;case 3:n.vertexAttrib3fv(q.location,Et);break;case 4:n.vertexAttrib4fv(q.location,Et);break;default:n.vertexAttrib1fv(q.location,Et)}}}}y()}function C(){D();for(let B in i){let W=i[B];for(let N in W){let V=W[N];for(let X in V){let j=V[X];for(let H in j)h(j[H].object),delete j[H];delete V[X]}}delete i[B]}}function S(B){if(i[B.id]===void 0)return;let W=i[B.id];for(let N in W){let V=W[N];for(let X in V){let j=V[X];for(let H in j)h(j[H].object),delete j[H];delete V[X]}}delete i[B.id]}function g(B){for(let W in i){let N=i[W];for(let V in N){let X=N[V];if(X[B.id]===void 0)continue;let j=X[B.id];for(let H in j)h(j[H].object),delete j[H];delete X[B.id]}}}function b(B){for(let W in i){let N=i[W],V=B.isInstancedMesh===!0?B.id:0,X=N[V];if(X!==void 0){for(let j in X){let H=X[j];for(let et in H)h(H[et].object),delete H[et];delete X[j]}delete N[V],Object.keys(N).length===0&&delete i[W]}}}function D(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function X0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==An&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==Fn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:E,maxSamples:C,samples:S}}function Y0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Xn,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,T=y*4,E=m.clippingState||null;l.value=E,E=h(x,u,T,d);for(let C=0;C!==T;++C)E[C]=e[C];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,x){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let m=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,E=d;T!==_;++T,E+=4)a.copy(f[T]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ju=256,Z0=3,$0=20,vf=256,yf=16,J0=3,K0=new G,j0=new ue,rl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=K0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(j0));let p=new qs(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,tl(t))}_fromTexture(t,e){t.mapping===bi||t.mapping===Hi?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sl(t,!1,!1),i=Math.log2(t)-Z0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q0(),this._integrationMaterial=tg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-J0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=eg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Q0(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function tg(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function eg(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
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
	`)}function ng(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Dr||d===Nr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Wr(x.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Dr||d===Nr,_=d===bi||d===Hi;if(x||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new rl(n)),p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return x&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new rl(n)),p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Dr?u.mapping=bi:d===Nr&&(u.mapping=Hi),u}function l(u){let d=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ig(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&si("WebGLRenderer: "+i+" extension not supported."),s}}}function sg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function f(x){let _=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,T=p.count>=65535?Sr:Mr,E=new T(Math.ceil(y/3)*6,1),C=E.array;if(_!==null){let g=_.array;m=_.version;for(let b=0,D=0;b<y;b+=3){let I=g[b+0],B=g[b+1],W=g[b+2];C[D++]=I,C[D++]=B,C[D++]=B,C[D++]=W,C[D++]=W,C[D++]=I}}else{m=p.version;for(let g=0,b=0;g<y;g+=3){let D=g+0,I=g+1,B=g+2;C[b++]=D,C[b++]=I,C[b++]=I,C[b++]=B,C[b++]=B,C[b++]=D}}E.version=m;let S=r.get(x);S&&t.remove(S),r.set(x,E)}function u(x){let _=r.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function rg(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ag(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function og(n,t,e){let i=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let E=o.attributes.position.count*T,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*C*4*f),g=new vr(S,E,C,f);g.type=Fn,g.needsUpdate=!0;let b=T*4;for(let I=0;I<f;I++){let B=p[I],W=m[I],N=y[I],V=E*C*4*I;for(let X=0;X<B.count;X++){let j=X*b;d===!0&&(s.fromBufferAttribute(B,X),S[V+j+0]=s.x,S[V+j+1]=s.y,S[V+j+2]=s.z,S[V+j+3]=0),x===!0&&(s.fromBufferAttribute(W,X),S[V+j+4]=s.x,S[V+j+5]=s.y,S[V+j+6]=s.z,S[V+j+7]=0),_===!0&&(s.fromBufferAttribute(N,X),S[V+j+8]=s.x,S[V+j+9]=s.y,S[V+j+10]=s.z,S[V+j+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Jt(E,C)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function lg(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var cg={[fc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function hg(n,t,e,i,s,r){let a=new rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qn;h.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fn([0,2,0,0,2,0],2));let f=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Sn(h,f),d=new fo(-1,1,1,-1,0,1),x=null,_=null,p=!1,m,y=null,T=[],E=!1,C=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let b=0;b<T.length;b++){let D=T[b];D.setSize&&D.setSize(S,g)}},this.setEffects=function(S){T=S,E=T.length>0&&T[0].isRenderPass===!0;let g=a.width,b=a.height;T.length>0&&o===null&&(o=new rn(g,b,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new rn(g,b,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(I=>I.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Yn(g,b),r===!0&&(c.format=hi,c.type=ls)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let I=0;I<T.length;I++){let B=T[I];B.setSize&&B.setSize(g,b),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,g){if(p||S.toneMapping===ci&&T.length===0)return!1;if(y=g,g!==null){let b=g.width,D=g.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return E===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=m,p=!0;let g=performance.now(),b=(g-C)/1e3;C=g;let D=a,I=o;for(let B=0;B<T.length;B++){let W=T[B];W.enabled!==!1&&(W.render(S,I,D,b),W.needsSwap!==!1&&(D=I,I=I===o?l:o))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,f.defines={},Qt.getTransfer(x)===ge&&(f.defines.SRGB_TRANSFER="");let B=cg[_];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Mf=new ln,Sf=new Yn(1,1),bf=new Ar(1),Ef=new vr,Tf=new Ka,wf=new Tr,Qu=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ol(n,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function mg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),qe(e,i)}}function gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),qe(e,i)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;ef.set(i),n.uniformMatrix4fv(this.addr,!1,ef),qe(e,i)}}function _g(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function Sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function ll(n){return n.version===0&&(n.compareFunction=Ic,n.needsUpdate=!0),n}function wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ll(Sf):r=Mf,e.setTexture2D(t||r,s)}function Ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tf,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ll(bf):r=wf,e.setTextureCube(t||r,s)}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ef,s)}function Pg(n){switch(n){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(n,t){n.uniform1fv(this.addr,t)}function Lg(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function Dg(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function Ng(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function Ug(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fg(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Og(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bg(n,t){n.uniform1iv(this.addr,t)}function zg(n,t){n.uniform2iv(this.addr,t)}function kg(n,t){n.uniform3iv(this.addr,t)}function Gg(n,t){n.uniform4iv(this.addr,t)}function Vg(n,t){n.uniform1uiv(this.addr,t)}function Hg(n,t){n.uniform2uiv(this.addr,t)}function Wg(n,t){n.uniform3uiv(this.addr,t)}function Xg(n,t){n.uniform4uiv(this.addr,t)}function qg(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ll(Sf):a=Mf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Yg(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tf,r[a])}function Zg(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ll(bf):a=wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $g(n,t,e){let i=this.cache,s=t.length,r=ol(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ef,r[a])}function Jg(n){switch(n){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}var Yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function rf(n,t){n.seq.push(t),n.map[t.id]=t}function Kg(n,t,e){let i=n.name,s=i.length;for(Wc.lastIndex=0;;){let r=Wc.exec(i),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rf(e,c===void 0?new Yc(o,n,t):new Zc(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new $c(o),rf(e,f)),e=f}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Kg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function af(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var jg=37297,Qg=0;function tx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var of=new kt;function ex(n){Qt._getMatrix(of,Qt.workingColorSpace,n);let t=`mat3( ${of.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case gr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tx(n.getShaderSource(t),o)}else return r}function nx(n,t){let e=ex(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ix={[fc]:"Linear",[dc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[xc]:"AgX",[_c]:"Neutral",[gc]:"Custom"};function sx(n,t){let e=ix[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new G;function rx(){Qt.getLuminanceCoefficients(nl);let n=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function ox(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Hr(n){return n!==""}function cf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(cx,hx)}function hx(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jc(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(ux,fx)}function fx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var dx={[Lr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function px(n){return dx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mx={[Hi]:"ENVMAP_MODE_REFRACTION"};function gx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function _x(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xx[n.combine]||"ENVMAP_BLENDING_NONE"}function vx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=px(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gx(e),f=_x(e),u=ax(e),d=ox(r),x=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(_=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ci?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Jc(a),a=cf(a,e),a=hf(a,e),o=Jc(o),o=cf(o,e),o=hf(o,e),a=uf(a),o=uf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,T=m+p+o,E=af(s,s.VERTEX_SHADER,y),C=af(s,s.FRAGMENT_SHADER,T);s.attachShader(x,E),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(C)||"",V=B.trim(),X=W.trim(),j=N.trim(),H=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,C);else{let q=lf(s,E,"vertex"),it=lf(s,C,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+q+`
`+it)}else V!==""?zt("WebGLProgram: Program Info Log:",V):(X===""||j==="")&&(et=!1);et&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:X,prefix:_},fragmentShader:{log:j,prefix:p}})}s.deleteShader(E),s.deleteShader(C),g=new Js(s,x),b=lx(s,x)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,jg)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var yx=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jc(t),e.set(t,i)),i}},jc=class{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}};function Mx(n){return n===Wi||n===zr||n===kr}function Sx(n,t,e,i,s,r){let a=new ks,o=new Kc,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,D,I,B,W){let N=I.fog,V=B.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||X,j),et=u[g.type],q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&zt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Et=it!==void 0?it.length:0,Ct=0;V.morphAttributes.position!==void 0&&(Ct=1),V.morphAttributes.normal!==void 0&&(Ct=2),V.morphAttributes.color!==void 0&&(Ct=3);let $t,K,yt,Pt;if(et){let $=fi[et];$t=$.vertexShader,K=$.fragmentShader}else{$t=g.vertexShader,K=g.fragmentShader;let $=o.getVertexShaderStage(g),wt=o.getFragmentShaderStage(g);o.update(g,$,wt),yt=$.id,Pt=wt.id}let Lt=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Bt=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,Dt=!!g.map,ee=!!g.matcap,qt=!!H,jt=qt&&H.isPMREMTexture===!0,Re=!!g.aoMap,ce=!!g.lightMap,Fe=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,Ve=!!g.displacementMap,Oe=!!g.emissiveMap,Ke=!!g.metalnessMap,cn=!!g.roughnessMap,hn=g.anisotropy>0,U=g.clearcoat>0,on=g.diffuseRoughness>0,Yt=g.dispersion>0,ye=g.retroreflectivity>0,pt=g.iridescence>0,xe=g.sheen>0,Ft=g.transmission>0,Gt=hn&&!!g.anisotropyMap,w=U&&!!g.clearcoatMap,M=U&&!!g.clearcoatNormalMap,k=U&&!!g.clearcoatRoughnessMap,st=on&&!!g.diffuseRoughnessMap,tt=pt&&!!g.iridescenceMap,ct=pt&&!!g.iridescenceThicknessMap,gt=xe&&!!g.sheenColorMap,J=xe&&!!g.sheenRoughnessMap,Y=!!g.specularMap,ht=!!g.specularColorMap,At=!!g.specularIntensityMap,P=Ft&&!!g.transmissionMap,Z=Ft&&!!g.thicknessMap,rt=!!g.gradientMap,ut=!!g.alphaMap,vt=g.alphaTest>0,Mt=!!g.alphaHash,F=!!g.extensions,A=ci;g.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(A=n.toneMapping);let at=jt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Q={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:$t,fragmentShader:K,defines:g.defines,customVertexShaderID:yt,customFragmentShaderID:Pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&B.instanceColor!==null,instancingMorph:Bt&&B.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Dt,matcap:ee,envMap:qt,envMapMode:qt&&H.mapping,envMapPMREM:jt,envMapMaxLod:jt?at.length-1:null,envMapSize:jt?at[0].width:null,aoMap:Re,lightMap:ce,bumpMap:Fe,normalMap:ve,displacementMap:Ve,emissiveMap:Oe,normalMapObjectSpace:ve&&g.normalMapType===Du,normalMapTangentSpace:ve&&g.normalMapType===Rc,packedNormalMap:ve&&g.normalMapType===Rc&&Mx(g.normalMap.format),metalnessMap:Ke,roughnessMap:cn,anisotropy:hn,anisotropyMap:Gt,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:on,diffuseRoughnessMap:st,dispersion:Yt,retroreflection:ye,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:xe,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:Y,specularColorMap:ht,specularIntensityMap:At,transmission:Ft,transmissionMap:P,thicknessMap:Z,gradientMap:rt,opaque:g.transparent===!1&&g.blending===Zs&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:vt,alphaHash:Mt,combine:g.combine,mapUv:Dt&&d(g.map.channel),aoMapUv:Re&&d(g.aoMap.channel),lightMapUv:ce&&d(g.lightMap.channel),bumpMapUv:Fe&&d(g.bumpMap.channel),normalMapUv:ve&&d(g.normalMap.channel),displacementMapUv:Ve&&d(g.displacementMap.channel),emissiveMapUv:Oe&&d(g.emissiveMap.channel),metalnessMapUv:Ke&&d(g.metalnessMap.channel),roughnessMapUv:cn&&d(g.roughnessMap.channel),anisotropyMapUv:Gt&&d(g.anisotropyMap.channel),clearcoatMapUv:w&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:Y&&d(g.specularMap.channel),specularColorMapUv:ht&&d(g.specularColorMap.channel),specularIntensityMapUv:At&&d(g.specularIntensityMap.channel),transmissionMapUv:P&&d(g.transmissionMap.channel),thicknessMapUv:Z&&d(g.thicknessMap.channel),alphaMapUv:ut&&d(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ve||hn),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(Dt||ut),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter($=>$.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:A,decodeVideoTexture:Dt&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===ge,decodeVideoTextureEmissive:Oe&&g.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(g.emissiveMap.colorSpace)===ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$e,flipSided:g.side===Ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:F&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F&&g.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)b.push(D),b.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(p(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let b=u[g.type],D;if(b){let I=fi[b];D=qu.clone(I.uniforms)}else D=g.uniforms;return D}function T(g,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new vx(n,b,g,s),c.push(D),h.set(b,D)),D}function E(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:S}}function bx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function df(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,_,p,m){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=x,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),t++,y}function l(u,d,x,_,p,m,y){y.reversedDepth===!0&&(p=-p);let T=o(u,d,x,_,p,m);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,d,x,_,p,m){let y=o(u,d,x,_,p,m);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Ex),i.length>1&&i.sort(d||df),s.length>1&&s.sort(d||df)}function f(){for(let u=t,d=n.length;u<d;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Tx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new pf,n.set(i,[a])):s>=r.length?(a=new pf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function wx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ue};break;case"SpotLight":e={position:new G,direction:new G,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Rx=0;function Cx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Px(n){let t=new wx,e=Ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new pe,a=new pe;function o(c){let h=0,f=0,u=0,d=0,x=0,_=0,p=0,m=0,y=0,T=0,E=0,C=0,S=0,g=0,b=0,D=0;c.sort(Cx);for(let B=0,W=c.length;B<W;B++){let N=c[B],V=N.color,X=N.intensity,j=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Wi?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*X,f+=V.g*X,u+=V.b*X;else if(N.isSunLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,it=e.get(N);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=it,i.sunShadowMap[x]=H;let Et=q.getViewportCount();for(let Ct=0;Ct<Et;Ct++)i.sunShadowMatrix[_+Ct]=q.getMatrix(Ct),i.sunShadowCascade[_+Ct]=q._cascadeData[Ct];_+=Et,x++}i.sun[d]=et,d++}else if(N.isDirectionalLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,it=e.get(N);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=N.shadow.matrix,C++}i.directional[p]=et,p++}else if(N.isSpotLight){let et=t.get(N);et.position.setFromMatrixPosition(N.matrixWorld),et.color.copy(V).multiplyScalar(X),et.distance=j,et.coneCos=Math.cos(N.angle),et.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),et.decay=N.decay,i.spot[y]=et;let q=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,q.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[y]=q.matrix,N.castShadow){let it=e.get(N);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=H,g++}y++}else if(N.isRectAreaLight){let et=t.get(N);et.color.copy(V).multiplyScalar(X),et.halfWidth.set(N.width*.5,0,0),et.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=et,T++}else if(N.isPointLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),et.distance=N.distance,et.decay=N.decay,N.castShadow){let q=N.shadow,it=e.get(N);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,it.shadowCameraNear=q.camera.near,it.shadowCameraFar=q.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=N.shadow.matrix,S++}i.point[m]=et,m++}else if(N.isHemisphereLight){let et=t.get(N);et.skyColor.copy(N.color).multiplyScalar(X),et.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[E]=et,E++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==T||I.hemiLength!==E||I.numSunShadows!==x||I.numDirectionalShadows!==C||I.numPointShadows!==S||I.numSpotShadows!==g||I.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=T,i.point.length=m,i.hemi.length=E,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=y,I.rectAreaLength=T,I.hemiLength=E,I.numSunShadows=x,I.numDirectionalShadows=C,I.numPointShadows=S,I.numSpotShadows=g,I.numSpotMaps=b,i.version=Rx++)}function l(c,h){let f=0,u=0,d=0,x=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let E=c[y];if(E.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),f++}else if(E.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(E.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(E.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function mf(n){let t=new Px(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ix(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new mf(n),t.set(s,[o])):r>=a.length?(o=new mf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`,Nx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Ux=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],gf=new pe,Vr=new G,Xc=new G;function Fx(n,t,e){let i=new ss,s=new Jt,r=new Jt,a=new se,o=new to,l=new eo,c={},h=e.maxTextureSize,f={[Vi]:Ze,[Ze]:Vi,[$e]:$e},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new qn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Sn(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(S,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===uu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let D=n.getRenderTarget(),I=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),W=n.state;W.setBlending(as),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let N=m!==this.type;N&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=S.length;V<X;V++){let j=S[V],H=j.shadow;if(H===void 0){zt("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ys){if(j.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rn(s.x,s.y,{format:Wi,type:$n,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new Yn(s.x,s.y,Fn),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=ai,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Me,H.map.depthTexture.magFilter=Me}else j.isPointLight?(H.map=new Wr(s.x),H.map.depthTexture=new Ar(s.x,wn)):(H.map=new rn(s.x,s.y),H.map.depthTexture=new Yn(s.x,s.y,wn)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=ai,this.type===Lr?(H.map.depthTexture.compareFunction=q?Pc:Cc,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Me,H.map.depthTexture.magFilter=Me);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,b);let Et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ct=0;Ct<it;Ct++){let $t=H.getCamera(Ct);if(j.isPointLight){let K=H.camera,yt=H.matrix,Pt=j.distance||K.far;Pt!==K.far&&(K.far=Pt,K.updateProjectionMatrix()),Vr.setFromMatrixPosition(j.matrixWorld),K.position.copy(Vr),Xc.copy(K.position),Xc.add(Nx[Ct]),K.up.copy(Ux[Ct]),K.lookAt(Xc),K.updateMatrixWorld(),yt.makeTranslation(-Vr.x,-Vr.y,-Vr.z),gf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gf,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(Ct);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),W.viewport(a)}i=H.getFrustum(Ct),E(g,b,$t,j,Et,this.type)}H.isPointLightShadow!==!0&&this.type===Ys&&y(H,b),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(D,I,B)};function y(S,g){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(s.x,s.y,{format:Wi,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,b,d,_,null)}function T(S,g,b,D){let I=null,B=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)I=B;else if(I=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=I.uuid,N=g.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let X=V[N];X===void 0&&(X=I.clone(),V[N]=X,g.addEventListener("dispose",C)),I=X}if(I.visible=g.visible,I.wireframe=g.wireframe,D===Ys?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:f[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=n.properties.get(I);W.light=b}return I}function E(S,g,b,D,I,B){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Ys)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let V=t.update(S),X=S.material;if(Array.isArray(X)){let j=V.groups;for(let H=0,et=j.length;H<et;H++){let q=j[H],it=X[q.materialIndex];if(it&&it.visible){let Et=T(S,it,D,B);S.onBeforeShadow(n,S,g,b,V,Et,q),n.renderBufferDirect(b,null,V,Et,S,q),S.onAfterShadow(n,S,g,b,V,Et,q)}}}else if(X.visible){let j=T(S,X,D,B);S.onBeforeShadow(n,S,g,b,V,j,null),n.renderBufferDirect(b,null,V,j,S,null),S.onAfterShadow(n,S,g,b,V,j,null)}}let N=S.children;for(let V=0,X=N.length;V<X;V++)E(N[V],g,b,D,I,B)}function C(S){S.target.removeEventListener("dispose",C);for(let b in c){let D=c[b],I=S.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function Ox(n,t){function e(){let P=!1,Z=new se,rt=null,ut=new se(0,0,0,0);return{setMask:function(vt){rt!==vt&&!P&&(n.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){P=vt},setClear:function(vt,Mt,F,A,at){at===!0&&(vt*=A,Mt*=A,F*=A),Z.set(vt,Mt,F,A),ut.equals(Z)===!1&&(n.clearColor(vt,Mt,F,A),ut.copy(Z))},reset:function(){P=!1,rt=null,ut.set(-1,0,0,0)}}}function i(){let P=!1,Z=!1,rt=null,ut=null,vt=null;return{setReversed:function(Mt){if(Z!==Mt){let F=t.get("EXT_clip_control");Mt?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let A=vt;vt=null,this.setClear(A)}},getReversed:function(){return Z},setTest:function(Mt){Mt?ft(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!P&&(n.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(Z&&(Mt=Wu[Mt]),ut!==Mt){switch(Mt){case za:n.depthFunc(n.NEVER);break;case ka:n.depthFunc(n.ALWAYS);break;case Ga:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case Va:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Wa:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,Z&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){P=!1,rt=null,ut=null,vt=null,Z=!1}}}function s(){let P=!1,Z=null,rt=null,ut=null,vt=null,Mt=null,F=null,A=null,at=null;return{setTest:function(Q){P||(Q?ft(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Q){Z!==Q&&!P&&(n.stencilMask(Q),Z=Q)},setFunc:function(Q,$,wt){(rt!==Q||ut!==$||vt!==wt)&&(n.stencilFunc(Q,$,wt),rt=Q,ut=$,vt=wt)},setOp:function(Q,$,wt){(Mt!==Q||F!==$||A!==wt)&&(n.stencilOp(Q,$,wt),Mt=Q,F=$,A=wt)},setLocked:function(Q){P=Q},setClear:function(Q){at!==Q&&(n.clearStencil(Q),at=Q)},reset:function(){P=!1,Z=null,rt=null,ut=null,vt=null,Mt=null,F=null,A=null,at=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],_=null,p=!1,m=null,y=null,T=null,E=null,C=null,S=null,g=null,b=new ue(0,0,0),D=0,I=!1,B=null,W=null,N=null,V=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=et>=2);let it=null,Et={},Ct=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),K=new se().fromArray(Ct),yt=new se().fromArray($t);function Pt(P,Z,rt,ut){let vt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(P,Mt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let F=0;F<rt;F++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(Z+F,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Mt}let Lt={};Lt[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),a.setFunc(Fs),ve(!1),Ve(rc),ft(n.CULL_FACE),ce(as);function ft(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ae(P,Z){return P===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(n.bindFramebuffer(P,Z),u[P]=Z,!0)}function Dt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),u[P]||null}function ee(P,Z){let rt=x,ut=!1;if(P){rt=d.get(Z),rt===void 0&&(rt=[],d.set(Z,rt));let vt=P.textures;if(rt.length!==vt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,F=vt.length;Mt<F;Mt++)rt[Mt]=n.COLOR_ATTACHMENT0+Mt;rt.length=vt.length,ut=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(rt)}function qt(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let jt={[os]:n.FUNC_ADD,[fu]:n.FUNC_SUBTRACT,[du]:n.FUNC_REVERSE_SUBTRACT};jt[pu]=n.MIN,jt[mu]=n.MAX;let Re={[gu]:n.ZERO,[xu]:n.ONE,[_u]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[Eu]:n.SRC_ALPHA_SATURATE,[Su]:n.DST_COLOR,[yu]:n.DST_ALPHA,[vu]:n.ONE_MINUS_SRC_COLOR,[hc]:n.ONE_MINUS_SRC_ALPHA,[bu]:n.ONE_MINUS_DST_COLOR,[Mu]:n.ONE_MINUS_DST_ALPHA,[Tu]:n.CONSTANT_COLOR,[wu]:n.ONE_MINUS_CONSTANT_COLOR,[Au]:n.CONSTANT_ALPHA,[Ru]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(P,Z,rt,ut,vt,Mt,F,A,at,Q){if(P===as){p===!0&&(Bt(n.BLEND),p=!1);return}if(p===!1&&(ft(n.BLEND),p=!0),P!==go){if(P!==m||Q!==I){if((y!==os||C!==os)&&(n.blendEquation(n.FUNC_ADD),y=os,C=os),Q)switch(P){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",P);break}else switch(P){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",P);break}T=null,E=null,S=null,g=null,b.set(0,0,0),D=0,m=P,I=Q}return}vt=vt||Z,Mt=Mt||rt,F=F||ut,(Z!==y||vt!==C)&&(n.blendEquationSeparate(jt[Z],jt[vt]),y=Z,C=vt),(rt!==T||ut!==E||Mt!==S||F!==g)&&(n.blendFuncSeparate(Re[rt],Re[ut],Re[Mt],Re[F]),T=rt,E=ut,S=Mt,g=F),(A.equals(b)===!1||at!==D)&&(n.blendColor(A.r,A.g,A.b,at),b.copy(A),D=at),m=P,I=!1}function Fe(P,Z){P.side===$e?Bt(n.CULL_FACE):ft(n.CULL_FACE);let rt=P.side===Ze;Z&&(rt=!rt),ve(rt),P.blending===Zs&&P.transparent===!1?ce(as):ce(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ut=P.stencilWrite;o.setTest(ut),ut&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){B!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),B=P)}function Ve(P){P!==cu?(ft(n.CULL_FACE),P!==W&&(P===rc?n.cullFace(n.BACK):P===hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),W=P}function Oe(P){P!==N&&(H&&n.lineWidth(P),N=P)}function Ke(P,Z,rt){P?(ft(n.POLYGON_OFFSET_FILL),(V!==Z||X!==rt)&&(V=Z,X=rt,a.getReversed()&&(Z=-Z,rt=-rt),n.polygonOffset(Z,rt))):Bt(n.POLYGON_OFFSET_FILL)}function cn(P){P?ft(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function hn(P){P===void 0&&(P=n.TEXTURE0+j-1),it!==P&&(n.activeTexture(P),it=P)}function U(P,Z,rt){rt===void 0&&(it===null?rt=n.TEXTURE0+j-1:rt=it);let ut=Et[rt];ut===void 0&&(ut={type:void 0,texture:void 0},Et[rt]=ut),(ut.type!==P||ut.texture!==Z)&&(it!==rt&&(n.activeTexture(rt),it=rt),n.bindTexture(P,Z||Lt[P]),ut.type=P,ut.texture=Z)}function on(){let P=Et[it];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function pt(){try{n.texSubImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function xe(){try{n.texSubImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function w(){try{n.texStorage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function k(){try{n.texImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function st(){try{n.texImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function tt(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function ct(P,Z){f[P]!==Z&&(n.pixelStorei(P,Z),f[P]=Z)}function gt(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function J(P){yt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function Y(P,Z){let rt=c.get(Z);rt===void 0&&(rt=new WeakMap,c.set(Z,rt));let ut=rt.get(P);ut===void 0&&(ut=n.getUniformBlockIndex(Z,P.name),n.uniformBlockBinding(Z,ut,ut),rt.set(P,ut))}function ht(P,Z,rt){let vt=c.get(Z).get(P);l[vt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,vt,rt),l[vt]=rt)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,Et={},u={},l={},d=new WeakMap,x=[],_=null,p=!1,m=null,y=null,T=null,E=null,C=null,S=null,g=null,b=new ue(0,0,0),D=0,I=!1,B=null,W=null,N=null,V=null,X=null,K.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Bt,bindFramebuffer:Ae,getBoundFramebuffer:Dt,drawBuffers:ee,useProgram:qt,setBlending:ce,setMaterial:Fe,setFlipSided:ve,setCullFace:Ve,setLineWidth:Oe,setPolygonOffset:Ke,setScissorTest:cn,activeTexture:hn,bindTexture:U,unbindTexture:on,compressedTexImage2D:Yt,compressedTexImage3D:ye,texImage2D:k,texImage3D:st,pixelStorei:ct,getParameter:tt,updateUBOMapping:Y,uniformBlockBinding:ht,texStorage2D:w,texStorage3D:M,texSubImage2D:pt,texSubImage3D:xe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Gt,scissor:gt,viewport:J,reset:At}}function Bx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,_=new FinalizationRegistry(w=>x.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,M){return p?new OffscreenCanvas(w,M):_r("canvas")}function y(w,M,k){let st=1,tt=Gt(w);if((tt.width>k||tt.height>k)&&(st=k/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ct=Math.floor(st*tt.width),gt=Math.floor(st*tt.height);u===void 0&&(u=m(ct,gt));let J=M?m(ct,gt):u;return J.width=ct,J.height=gt,J.getContext("2d").drawImage(w,0,0,ct,gt),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+gt+")."),J}else return"data"in w&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function T(w){return w.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){n.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,M,k,st,tt,ct=!1){if(w!==null){if(n[w]!==void 0)return n[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),k===n.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),M===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),k===n.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),k===n.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let Y=ct?gr:Qt.getTransfer(tt);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Y===ge?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),k===n.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(w,M){let k;return w?M===null||M===wn||M===ls?k=n.DEPTH24_STENCIL8:M===Fn?k=n.DEPTH32F_STENCIL8:M===$s&&(k=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wn||M===ls?k=n.DEPTH_COMPONENT24:M===Fn?k=n.DEPTH_COMPONENT32F:M===$s&&(k=n.DEPTH_COMPONENT16),k}function b(w,M){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Me&&w.minFilter!==We?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function D(w){let M=new WeakRef(w);i.get(w).__ref=M,x.add(M),_.register(w,M,M)}function I(w){let M=i.get(w).__ref;M!==void 0&&(x.delete(M),_.unregister(M))}function B(w){N(w.target)}function W(w){V(w.target)}function N(w){w.removeEventListener("dispose",B),I(w),j(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function V(w){w.removeEventListener("dispose",W),I(w),et(w)}function X(){for(let w of x){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):N(M))}x.clear(),f.clear()}function j(w){let M=i.get(w);if(M.__webglInit===void 0)return;let k=w.source,st=d.get(k);if(st){let tt=st[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(w),Object.keys(st).length===0&&d.delete(k)}i.remove(w)}function H(w){let M=i.get(w);n.deleteTexture(M.__webglTexture);let k=w.source,st=d.get(k);delete st[M.__cacheKey],a.memory.textures--}function et(w){let M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&N(k),w.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let ct=0;ct<M.__webglFramebuffer[tt].length;ct++)n.deleteFramebuffer(M.__webglFramebuffer[tt][ct]);else n.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)n.deleteFramebuffer(M.__webglFramebuffer[tt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let st=w.textures;for(let tt=0,ct=st.length;tt<ct;tt++){let gt=i.get(st[tt]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(w)}let q=0;function it(){q=0}function Et(){return q}function Ct(w){q=w}function $t(){let w=q;return w>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function K(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function yt(w,M){let k=i.get(w);if(w.isVideoTexture&&xe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let st=w.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,w,M);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Pt(w,M){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ce(k,w,M);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Lt(w,M){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ce(k,w,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function ft(w,M){let k=i.get(w);if(w.version>0&&k.__version!==w.version){Fe(k,w,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let Bt={[Os]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},Ae={[Me]:n.NEAREST,[xo]:n.NEAREST_MIPMAP_NEAREST,[yc]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Iu]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},Dt={[Uu]:n.NEVER,[Ic]:n.ALWAYS,[Fu]:n.LESS,[Cc]:n.LEQUAL,[Ou]:n.EQUAL,[Pc]:n.GEQUAL,[Bu]:n.GREATER,[zu]:n.NOTEQUAL};function ee(w,M){let k=M.magFilter,st=M.minFilter;if(M.type===Fn&&M.format!==ai&&M.format!==hi&&t.has("OES_texture_float_linear")===!1&&((k!==Me||st!==Me&&st!==xo)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Me,st=st!==Me&&st!==We&&M.mipmaps.length>0?xo:Me),n.texParameteri(w,n.TEXTURE_WRAP_S,Bt[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Bt[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Bt[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Ae[k]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Ae[st]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Me||M.minFilter!==yc&&M.minFilter!==Zn||M.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function qt(w,M){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",B),D(M));let st=M.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let ct=K(M);if(ct!==w.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[ct].usedTimes++;let gt=tt[w.__cacheKey];gt!==void 0&&(tt[w.__cacheKey].usedTimes--,gt.usedTimes===0&&H(M)),w.__cacheKey=ct,w.__webglTexture=tt[ct].texture}return k}function jt(w,M,k){return Math.floor(Math.floor(w/k)/M)}function Re(w,M,k,st){let ct=w.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,st,M.data);else{ct.sort((At,P)=>At.start-P.start);let gt=0;for(let At=1;At<ct.length;At++){let P=ct[gt],Z=ct[At],rt=P.start+P.count,ut=jt(Z.start,M.width,4),vt=jt(P.start,M.width,4);Z.start<=rt+1&&ut===vt&&jt(Z.start+Z.count-1,M.width,4)===ut?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++gt,ct[gt]=Z)}ct.length=gt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let At=0,P=ct.length;At<P;At++){let Z=ct[At],rt=Math.floor(Z.start/4),ut=Math.ceil(Z.count/4),vt=rt%M.width,Mt=Math.floor(rt/M.width),F=ut,A=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,vt,Mt,F,A,k,st,M.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function ce(w,M,k){let st=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=n.TEXTURE_3D);let tt=qt(w,M),ct=M.source;e.bindTexture(st,w.__webglTexture,n.TEXTURE0+k);let gt=i.get(ct);if(ct.version!==gt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let A=Qt.getPrimaries(Qt.workingColorSpace),at=M.colorSpace===Ei?null:Qt.getPrimaries(M.colorSpace),Q=M.colorSpace===Ei||A===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Y=y(M.image,!1,s.maxTextureSize);Y=Ft(M,Y);let ht=r.convert(M.format,M.colorSpace),At=r.convert(M.type),P=S(M.internalFormat,ht,At,M.normalized,M.colorSpace,M.isVideoTexture);ee(st,M);let Z,rt=M.mipmaps,ut=M.isVideoTexture!==!0,vt=gt.__version===void 0||tt===!0,Mt=ct.dataReady,F=b(M,Y);if(M.isDepthTexture)P=g(M.format===hi,M.type),vt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,P,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,P,Y.width,Y.height,0,ht,At,null));else if(M.isDataTexture)if(rt.length>0){ut&&vt&&e.texStorage2D(n.TEXTURE_2D,F,P,rt[0].width,rt[0].height);for(let A=0,at=rt.length;A<at;A++)Z=rt[A],ut?Mt&&e.texSubImage2D(n.TEXTURE_2D,A,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(n.TEXTURE_2D,A,P,Z.width,Z.height,0,ht,At,Z.data);M.generateMipmaps=!1}else ut?(vt&&e.texStorage2D(n.TEXTURE_2D,F,P,Y.width,Y.height),Mt&&Re(M,Y,ht,At)):e.texImage2D(n.TEXTURE_2D,0,P,Y.width,Y.height,0,ht,At,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ut&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,F,P,rt[0].width,rt[0].height,Y.depth);for(let A=0,at=rt.length;A<at;A++)if(Z=rt[A],M.format!==An)if(ht!==null)if(ut){if(Mt)if(M.layerUpdates.size>0){let Q=Bc(Z.width,Z.height,M.format,M.type);for(let $ of M.layerUpdates){let wt=Z.data.subarray($*Q/Z.data.BYTES_PER_ELEMENT,($+1)*Q/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,A,0,0,$,Z.width,Z.height,1,ht,wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,A,0,0,0,Z.width,Z.height,Y.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,A,P,Z.width,Z.height,Y.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,A,0,0,0,Z.width,Z.height,Y.depth,ht,At,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,A,P,Z.width,Z.height,Y.depth,0,ht,At,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ut&&vt&&e.texStorage2D(n.TEXTURE_2D,F,P,rt[0].width,rt[0].height);for(let A=0,at=rt.length;A<at;A++)Z=rt[A],M.format!==An?ht!==null?ut?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,A,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,A,P,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Mt&&e.texSubImage2D(n.TEXTURE_2D,A,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(n.TEXTURE_2D,A,P,Z.width,Z.height,0,ht,At,Z.data)}else if(M.isDataArrayTexture)if(ut){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,F,P,Y.width,Y.height,Y.depth),Mt)if(M.layerUpdates.size>0){let A=Bc(Y.width,Y.height,M.format,M.type);for(let at of M.layerUpdates){let Q=Y.data.subarray(at*A/Y.data.BYTES_PER_ELEMENT,(at+1)*A/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,Y.width,Y.height,1,ht,At,Q)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ht,At,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Y.width,Y.height,Y.depth,0,ht,At,Y.data);else if(M.isData3DTexture)ut?(vt&&e.texStorage3D(n.TEXTURE_3D,F,P,Y.width,Y.height,Y.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ht,At,Y.data)):e.texImage3D(n.TEXTURE_3D,0,P,Y.width,Y.height,Y.depth,0,ht,At,Y.data);else if(M.isFramebufferTexture){if(vt)if(ut)e.texStorage2D(n.TEXTURE_2D,F,P,Y.width,Y.height);else{let A=Y.width,at=Y.height;for(let Q=0;Q<F;Q++)e.texImage2D(n.TEXTURE_2D,Q,P,A,at,0,ht,At,null),A>>=1,at>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let A=n.canvas;if(A.getAttribute("content")!=="drawable"&&A.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==A){A.appendChild(Y),f.add(M),A.onpaint=wt=>{let Vt=wt.changedElements;for(let re of f)Vt.includes(re.image)&&(re.needsUpdate=!0)},A.requestPaint();return}let at;try{at=A.getElementImageDefaultSize(Y)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;A.requestPaint();return}let Q=Math.ceil(at.width),$=Math.ceil(at.height);if(Q===0||$===0)return;(vt||w.__width!==Q||w.__height!==$)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Q,$,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Q,w.__height=$),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Q,height:$}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ut&&vt){let A=Gt(rt[0]);e.texStorage2D(n.TEXTURE_2D,F,P,A.width,A.height)}for(let A=0,at=rt.length;A<at;A++)Z=rt[A],ut?Mt&&e.texSubImage2D(n.TEXTURE_2D,A,0,0,ht,At,Z):e.texImage2D(n.TEXTURE_2D,A,P,ht,At,Z);M.generateMipmaps=!1}else if(ut){if(vt){let A=Gt(Y);e.texStorage2D(n.TEXTURE_2D,F,P,A.width,A.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,At,Y)}else e.texImage2D(n.TEXTURE_2D,0,P,ht,At,Y);T(M)&&M.mipmapsAutoUpdate===!0&&E(st),gt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Fe(w,M,k){if(M.image.length!==6)return;let st=qt(w,M),tt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let ct=i.get(tt);if(tt.version!==ct.__version||st===!0){e.activeTexture(n.TEXTURE0+k);let gt=Qt.getPrimaries(Qt.workingColorSpace),J=M.colorSpace===Ei?null:Qt.getPrimaries(M.colorSpace),Y=M.colorSpace===Ei||gt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ht=M.isCompressedTexture||M.image[0].isCompressedTexture,At=M.image[0]&&M.image[0].isDataTexture,P=[];for(let $=0;$<6;$++)!ht&&!At?P[$]=y(M.image[$],!0,s.maxCubemapSize):P[$]=At?M.image[$].image:M.image[$],P[$]=Ft(M,P[$]);let Z=P[0],rt=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),vt=S(M.internalFormat,rt,ut,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,F=ct.__version===void 0||st===!0,A=tt.dataReady,at=b(M,Z);ee(n.TEXTURE_CUBE_MAP,M);let Q;if(M.isDepthTexture){if(vt=g(M.format===hi,M.type),F)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let $=0;$<6;$++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,vt,Z.width,Z.height,0,rt,ut,null)}else if(ht){Mt&&F&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,vt,Z.width,Z.height);for(let $=0;$<6;$++){Q=P[$].mipmaps;for(let wt=0;wt<Q.length;wt++){let Vt=Q[wt];M.format!==An?rt!==null?Mt?A&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,0,0,Vt.width,Vt.height,rt,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,vt,Vt.width,Vt.height,0,Vt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,0,0,Vt.width,Vt.height,rt,ut,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,vt,Vt.width,Vt.height,0,rt,ut,Vt.data)}}}else{if(Q=M.mipmaps,Mt&&F){Q.length>0&&at++;let $=Gt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,vt,$.width,$.height)}for(let $=0;$<6;$++)if(At){Mt?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,P[$].width,P[$].height,rt,ut,P[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,vt,P[$].width,P[$].height,0,rt,ut,P[$].data);for(let wt=0;wt<Q.length;wt++){let re=Q[wt].image[$].image;Mt?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,0,0,re.width,re.height,rt,ut,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,vt,re.width,re.height,0,rt,ut,re.data)}}else{Mt?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,rt,ut,P[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,vt,rt,ut,P[$]);for(let wt=0;wt<Q.length;wt++){let Vt=Q[wt];Mt?A&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,0,0,rt,ut,Vt.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,vt,rt,ut,Vt.image[$])}}}T(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ct.__version=tt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ve(w,M,k,st,tt,ct){let gt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Y=S(k.internalFormat,gt,J,k.normalized,k.colorSpace),ht=i.get(M),At=i.get(k);if(At.__renderTarget=M,!ht.__hasExternalTextures){let P=Math.max(1,M.width>>ct),Z=Math.max(1,M.height>>ct);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,Y,P,Z,M.depth,0,gt,J,null):e.texImage2D(tt,ct,Y,P,Z,0,gt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),pt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,At.__webglTexture,0,ye(M)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,At.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(w,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){let st=M.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ct=g(M.stencilBuffer,tt),gt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(M),ct,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(M),ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ct,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,w)}else{let st=M.textures;for(let tt=0;tt<st.length;tt++){let ct=st[tt],gt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),Y=S(ct.internalFormat,gt,J,ct.normalized,ct.colorSpace);pt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(M),Y,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(M),Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(w,M,k){let st=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(M.depthTexture);tt.__renderTarget=M;let ct=st?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),st?ft(M.depthTexture,0):yt(M.depthTexture,0);let gt=tt.__webglTexture,J=ye(M),Y=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ht=M.depthTexture.format===hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ai)pt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Y,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Y,gt,0);else if(M.depthTexture.format===hi)pt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Y,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Y,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(w){let M=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=st}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)Oe(M.__webglFramebuffer[st],w,st);else w.texture.mipmaps.length>0?Oe(M.__webglFramebuffer[0],w,0):Oe(M.__webglFramebuffer,w,0);else if(k){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=n.createRenderbuffer(),Ve(M.__webglDepthbuffer[st],w,!1);else{let tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ve(M.__webglDepthbuffer,w,!1);else{let tt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(w,M,k){let st=i.get(w);M!==void 0&&ve(st.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ke(w)}function hn(w){let M=w.texture,k=i.get(w),st=i.get(M);w.addEventListener("dispose",W),D(w);let tt=w.textures,ct=w.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=M.version,a.memory.textures++),ct){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[J][Y]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(gt)for(let J=0,Y=tt.length;J<Y;J++){let ht=i.get(tt[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&pt(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Y=tt[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ht=r.convert(Y.format,Y.colorSpace),At=r.convert(Y.type),P=S(Y.internalFormat,ht,At,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),Z=ye(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,P,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ee(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)ve(k.__webglFramebuffer[J][Y],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Y);else ve(k.__webglFramebuffer[J],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,Y=tt.length;J<Y;J++){let ht=tt[J],At=i.get(ht),P=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,At.__webglTexture),ee(P,ht),ve(k.__webglFramebuffer,w,ht,n.COLOR_ATTACHMENT0+J,P,0),T(ht)&&E(P)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),ee(J,M),M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)ve(k.__webglFramebuffer[Y],w,M,n.COLOR_ATTACHMENT0,J,Y);else ve(k.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,J,0);T(M)?E(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Ke(w)}function U(w){let M=w.textures;for(let k=0,st=M.length;k<st;k++){let tt=M[k];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let ct=C(w),gt=i.get(tt).__webglTexture;e.bindTexture(ct,gt),E(ct),e.unbindTexture()}}}let on=[];function Yt(w){if(w.samples>0){if(pt(w)===!1){let M=w.textures,k=w.width,st=w.height,tt=n.COLOR_BUFFER_BIT,ct=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(w),J=M.length>1;if(J)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);let At=i.get(M[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,k,st,0,0,k,st,tt,n.NEAREST),l===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&on.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);let At=i.get(M[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ye(w){return Math.min(s.maxSamples,w.samples)}function pt(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xe(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Ft(w,M){let k=w.colorSpace,st=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==ns&&k!==Ei&&(Qt.getTransfer(k)===ge?(st!==An||tt!==Tn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",k)),M}function Gt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=it,this.getTextureUnits=Et,this.setTextureUnits=Ct,this.setTexture2D=yt,this.setTexture2DArray=Pt,this.setTexture3D=Lt,this.setTextureCube=ft,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pt,this.dispose=X}function zx(n,t){function e(i,s=Ei){let r,a=Qt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mc)return n.BYTE;if(i===Sc)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===_o)return n.INT;if(i===wn)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===Tc)return n.ALPHA;if(i===wc)return n.RGB;if(i===An)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===hi)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===Mo)return n.RED_INTEGER;if(i===Wi)return n.RG;if(i===So)return n.RG_INTEGER;if(i===bo)return n.RGBA_INTEGER;if(i===Ur||i===Fr||i===Or||i===Br)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===To||i===wo||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Po||i===Io||i===Lo||i===zr||i===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Io)return r.COMPRESSED_R11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zr)return r.COMPRESSED_RG11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Go||i===Vo||i===Ho||i===Wo||i===Xo||i===qo||i===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===$o||i===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ko||i===jo||i===kr||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bn({vertexShader:kx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,_=typeof XRWebGLBinding<"u",p=new Qc,m={},y=e.getContextAttributes(),T=null,E=null,C=[],S=[],g=new Jt,b=null,D=null,I=new sn;I.viewport=new se;let B=new sn;B.viewport=new se;let W=[I,B],N=new po,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let yt=C[K];return yt===void 0&&(yt=new Gs,C[K]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(K){let yt=C[K];return yt===void 0&&(yt=new Gs,C[K]=yt),yt.getGripSpace()},this.getHand=function(K){let yt=C[K];return yt===void 0&&(yt=new Gs,C[K]=yt),yt.getHandSpace()};function j(K){let yt=S.indexOf(K.inputSource);if(yt===-1)return;let Pt=C[yt];Pt!==void 0&&(Pt.update(K.inputSource,K.frame,c||a),Pt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let K=0;K<C.length;K++){let yt=S[K];yt!==null&&(S[K]=null,C[K].disconnect(yt))}V=null,X=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,E=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Lt=null,ft=null;y.depth&&(ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?hi:ai,Lt=y.stencil?ls:wn);let Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new rn(u.textureWidth,u.textureHeight,{format:An,type:Tn,depthTexture:new Yn(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new rn(d.framebufferWidth,d.framebufferHeight,{format:An,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(K){for(let yt=0;yt<K.removed.length;yt++){let Pt=K.removed[yt],Lt=S.indexOf(Pt);Lt>=0&&(S[Lt]=null,C[Lt].disconnect(Pt))}for(let yt=0;yt<K.added.length;yt++){let Pt=K.added[yt],Lt=S.indexOf(Pt);if(Lt===-1){for(let Bt=0;Bt<C.length;Bt++)if(Bt>=S.length){S.push(Pt),Lt=Bt;break}else if(S[Bt]===null){S[Bt]=Pt,Lt=Bt;break}if(Lt===-1)break}let ft=C[Lt];ft&&ft.connect(Pt)}}function q(K,yt){yt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(yt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let yt=K.near,Pt=K.far;p.texture!==null&&(p.depthNear>0&&(yt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),N.near=B.near=I.near=yt,N.far=B.far=I.far=Pt,(V!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,X=N.far),N.layers.mask=K.layers.mask|6,I.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;let Lt=K.parent,ft=N.cameras;q(N,Lt);for(let Bt=0;Bt<ft.length;Bt++)q(ft[Bt],Lt);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),it(K,N,Lt)};function it(K,yt,Pt){Pt===null?K.matrix.copy(yt.matrixWorld):(K.matrix.copy(Pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(yt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(yt.projectionMatrix),K.projectionMatrixInverse.copy(yt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Za*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let Et=null;function Ct(K,yt){if(h=yt.getViewerPose(c||a),x=yt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let Lt=!1;Pt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let Dt=0;Dt<Pt.length;Dt++){let ee=Pt[Dt],qt=null;if(d!==null)qt=d.getViewport(ee);else{let Re=f.getViewSubImage(u,ee);qt=Re.viewport,Dt===0&&(t.setRenderTargetTextures(E,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(E))}let jt=W[Dt];jt===void 0&&(jt=new sn,jt.layers.enable(Dt),jt.viewport=new se,W[Dt]=jt),jt.matrix.fromArray(ee.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ee.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(qt.x,qt.y,qt.width,qt.height),Dt===0&&(N.matrix.copy(jt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(jt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Dt=f.getDepthInformation(Pt[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,s.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Dt=0;Dt<Pt.length;Dt++){let ee=Pt[Dt].camera;if(ee){let qt=m[ee];qt||(qt=new Rr,m[ee]=qt);let jt=f.getCameraImage(ee);qt.sourceTexture=jt}}}}for(let Pt=0;Pt<C.length;Pt++){let Lt=S[Pt],ft=C[Pt];Lt!==null&&ft!==void 0&&ft.update(Lt,yt,c||a)}Et&&Et(K,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),x=null}let $t=new xf;$t.setAnimationLoop(Ct),this.setAnimationLoop=function(K){Et=K},this.dispose=function(){}}},Vx=new pe,Af=new kt;Af.set(-1,0,0,0,1,0,0,0,1);function Hx(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Uc(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),T=y.envMap,E=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Af),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wx(n,t,e,i){let s={},r={};function a(y,T){let E=T.program;i.uniformBlockBinding(y,E,s[y.id])}function o(y,T){let E=s[y.id];E===void 0&&(x(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",p));let C=T.program;i.updateUBOMapping(y,C);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let T=n.createBuffer(),E=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],E=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,g=E.length;S<g;S++){let b=E[S];if(Array.isArray(b))for(let D=0,I=b.length;D<I;D++)h(b[D],S,D,C);else h(b,S,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,T,E,C){if(u(y,T,E,C)===!0){let S=y.__offset,g=y.value;if(Array.isArray(g)){let b=0;for(let D=0;D<g.length;D++){let I=g[D],B=_(I,!0);f(I,y.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function f(y,T,E){typeof y=="number"||typeof y=="boolean"?T[E]=y:y.isMatrix3?(T[E]=y.elements[0],T[E+1]=y.elements[1],T[E+2]=y.elements[2],T[E+3]=0,T[E+4]=y.elements[3],T[E+5]=y.elements[4],T[E+6]=y.elements[5],T[E+7]=0,T[E+8]=y.elements[6],T[E+9]=y.elements[7],T[E+10]=y.elements[8],T[E+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-E),E):y.toArray(T,E)}function u(y,T,E,C){let S=y.value,g=T+"_"+E;if(Array.isArray(S)){C[g]===void 0&&(C[g]=[]);let b=C[g],D=!1;for(let I=0;I<S.length;I++)d(S[I],b,I)===!0&&(D=!0);return D}return d(S,C,g)}function d(y,T,E){if(T[E]===void 0)return typeof y=="number"||typeof y=="boolean"?T[E]=y:ArrayBuffer.isView(y)?T[E]=y.slice():T[E]=y.clone(),!0;{let C=T[E];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return T[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function x(y){let T=y.uniforms,E=0,C=16;for(let g=0,b=T.length;g<b;g++){let D=Array.isArray(T[g])?T[g]:[T[g]];for(let I=0,B=D.length;I<B;I++){let W=D[I],N=Array.isArray(W.value)?W.value:[W.value],V=Array.isArray(T[g])||Array.isArray(W.value),X=E;for(let H=0,et=N.length;H<et;H++){let q=N[H],it=_(q,V),Et=E%C,Ct=Et%it.boundary,$t=Et+Ct;E+=Ct,$t!==0&&C-$t<it.storage&&(E+=C-$t),H===0&&(X=E),E+=it.storage}let j=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new j((E-X)/Float32Array.BYTES_PER_ELEMENT),W.__offset=X}}let S=E%C;return S>0&&(E+=C-S),y.__size=E,y.__cache={},this}function _(y,T){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let T=y.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function qx(){return ui===null&&(ui=new Ws(Xx,16,16,Wi,$n),ui.name="DFG_LUT",ui.minFilter=We,ui.magFilter=We,ui.wrapS=ii,ui.wrapT=ii,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var al=class{constructor(t={}){let{canvas:e=Gu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=d,p=new Set([bo,So,Mo]),m=new Set([Tn,wn,$s,ls,vo,yo]),y=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,g=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,W=null,N=null,V=null,X=null;this._outputColorSpace=yn;let j=0,H=0,et=null,q=-1,it=null,Et=new se,Ct=new se,$t=null,K=new ue(0),yt=0,Pt=e.width,Lt=e.height,ft=1,Bt=null,Ae=null,Dt=new se(0,0,Pt,Lt),ee=new se(0,0,Pt,Lt),qt=!1,jt=new ss,Re=new ja,ce=!1,Fe=!1,ve=new pe,Ve=new G,Oe=new se,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return et===null?ft:1}let U=i;function on(v,R){return e.getContext(v,R)}let Yt,ye,pt,xe,Ft,Gt,w,M,k,st,tt,ct,gt,J,Y,ht,At,P,Z,rt,ut,vt,Mt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",$,!1),U===null){let R="webgl2";if(U=on(R,v),U===null)throw on(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}F()}catch(v){throw e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",$,!1),Ot("WebGLRenderer: "+v.message),v}function F(){Yt=new ig(U),Yt.init(),ut=new zx(U,Yt),ye=new q0(U,Yt,t,ut),pt=new Ox(U,Yt),ye.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),N=U.createFramebuffer(),V=U.createFramebuffer(),X=U.createFramebuffer(),xe=new ag(U),Ft=new bx,Gt=new Bx(U,Yt,pt,Ft,ye,ut,xe),w=new ng(I),M=new rp(U),vt=new W0(U,M),k=new sg(U,M,xe,vt),st=new lg(U,k,M,vt,xe),P=new og(U,ye,Gt),Y=new Y0(Ft),tt=new Sx(I,w,Yt,ye,vt,Y),ct=new Hx(I,Ft),gt=new Tx,J=new Ix(Yt),At=new H0(I,w,pt,st,x,l),ht=new Fx(I,st,ye),Mt=new Wx(U,xe,ye,pt),Z=new X0(U,Yt,xe),rt=new rg(U,Yt,xe),xe.programs=tt.programs,I.capabilities=ye,I.extensions=Yt,I.properties=Ft,I.renderLists=gt,I.shadowMap=ht,I.state=pt,I.info=xe}_!==Tn&&(D=new hg(_,e.width,e.height,o,s,r));let A=new th(I,U);this.xr=A,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=Yt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Yt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(v){v===void 0||v===ft||(ft=v,this.setSize(Pt,Lt,!1))},this.getSize=function(v){return v.set(Pt,Lt)},this.setSize=function(v,R,z=!0){if(A.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=v,Lt=R,e.width=Math.floor(v*ft),e.height=Math.floor(R*ft),z===!0&&(e.style.width=v+"px",e.style.height=R+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(Pt*ft,Lt*ft).floor()},this.setDrawingBufferSize=function(v,R,z){Pt=v,Lt=R,ft=z,e.width=Math.floor(v*z),e.height=Math.floor(R*z),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.setEffects=function(v){if(_===Tn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let R=0;R<v.length;R++)if(v[R].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Et)},this.getViewport=function(v){return v.copy(Dt)},this.setViewport=function(v,R,z,L){v.isVector4?Dt.set(v.x,v.y,v.z,v.w):Dt.set(v,R,z,L),pt.viewport(Et.copy(Dt).multiplyScalar(hn()).round())},this.getScissor=function(v){return v.copy(ee)},this.setScissor=function(v,R,z,L){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,R,z,L),pt.scissor(Ct.copy(ee).multiplyScalar(hn()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(v){pt.setScissorTest(qt=v)},this.setOpaqueSort=function(v){Bt=v},this.setTransparentSort=function(v){Ae=v},this.getClearColor=function(v){return v.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(v=!0,R=!0,z=!0){let L=0;if(v){let O=!1;if(et!==null){let ot=et.texture.format;O=p.has(ot)}if(O){let ot=et.texture.type,St=m.has(ot),lt=At.getClearColor(),xt=At.getClearAlpha(),Rt=lt.r,Nt=lt.g,Ut=lt.b;St?(y[0]=Rt,y[1]=Nt,y[2]=Ut,y[3]=xt,U.clearBufferuiv(U.COLOR,0,y)):(T[0]=Rt,T[1]=Nt,T[2]=Ut,T[3]=xt,U.clearBufferiv(U.COLOR,0,T))}else L|=U.COLOR_BUFFER_BIT}R&&(L|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(L|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&U.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",$,!1),D!==null&&D.dispose(),At.dispose(),gt.dispose(),J.dispose(),Gt.dispose(),Ft.dispose(),w.dispose(),st.dispose(),k.dispose(),vt.dispose(),Mt.dispose(),tt.dispose(),A.dispose(),A.removeEventListener("sessionstart",In),A.removeEventListener("sessionend",jn),de.stop()};function at(v){v.preventDefault(),Dc("WebGLRenderer: Context Lost."),B=!0}function Q(){Dc("WebGLRenderer: Context Restored."),B=!1;let v=xe.autoReset,R=ht.enabled,z=ht.autoUpdate,L=ht.needsUpdate,O=ht.type;F(),xe.autoReset=v,ht.enabled=R,ht.autoUpdate=z,ht.needsUpdate=L,ht.type=O}function $(v){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function wt(v){let R=v.target;R.removeEventListener("dispose",wt),Vt(R)}function Vt(v){re(v),Ft.remove(v)}function re(v){let R=Ft.get(v).programs;R!==void 0&&(R.forEach(function(z){tt.releaseProgram(z)}),(v.isShaderMaterial||v.isNodeMaterial)&&tt.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,z,L,O,ot){R===null&&(R=Ke);let St=O.isMesh&&O.matrixWorld.determinantAffine()<0,lt=la(v,R,z,L,O);pt.setMaterial(L,St);let xt=z.index,Rt=1;if(L.wireframe===!0){if(xt=k.getWireframeAttribute(z),xt===void 0)return;Rt=2}let Nt=z.drawRange,Ut=z.attributes.position,dt=Nt.start*Rt,It=(Nt.start+Nt.count)*Rt;ot!==null&&(dt=Math.max(dt,ot.start*Rt),It=Math.min(It,(ot.start+ot.count)*Rt)),xt!==null?(dt=Math.max(dt,0),It=Math.min(It,xt.count)):Ut!=null&&(dt=Math.max(dt,0),It=Math.min(It,Ut.count));let te=It-dt;if(te<0||te===1/0)return;vt.setup(O,L,lt,z,xt);let Wt,ne=Z;if(xt!==null&&(Wt=M.get(xt),ne=rt,ne.setIndex(Wt)),O.isMesh)L.wireframe===!0?(pt.setLineWidth(L.wireframeLinewidth*hn()),ne.setMode(U.LINES)):ne.setMode(U.TRIANGLES);else if(O.isLine){let Ne=L.linewidth;Ne===void 0&&(Ne=1),pt.setLineWidth(Ne*hn()),O.isLineSegments?ne.setMode(U.LINES):O.isLineLoop?ne.setMode(U.LINE_LOOP):ne.setMode(U.LINE_STRIP)}else O.isPoints?ne.setMode(U.POINTS):O.isSprite&&ne.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ne=O._multiDrawStarts,_t=O._multiDrawCounts,Se=O._multiDrawCount,ae=xt?M.get(xt).bytesPerElement:1,gi=Ft.get(L).currentProgram.getUniforms();for(let tn=0;tn<Se;tn++)gi.setValue(U,"_gl_DrawID",tn),ne.render(Ne[tn]/ae,_t[tn])}else if(O.isInstancedMesh)ne.renderInstances(dt,te,O.count);else if(z.isInstancedBufferGeometry){let Ne=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,_t=Math.min(z.instanceCount,Ne);ne.renderInstances(dt,te,_t)}else ne.render(dt,te)};function De(v,R,z,L){W!==null&&v.isNodeMaterial&&W.setObject(L,v),ce===!0&&Y.setState(v,z,!1),v.transparent===!0&&v.side===$e&&v.forceSinglePass===!1?(v.side=Ze,v.needsUpdate=!0,un(v,R,L),v.side=Vi,v.needsUpdate=!0,un(v,R,L),v.side=$e):un(v,R,L)}this.compile=function(v,R,z=null){z===null&&(z=v),W!==null&&W.renderStart(v,R,z),S=J.get(z),S.init(R),b.push(S),z.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),v!==z&&v.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),W!==null&&W.updateLights(S.state.lightsArray),Fe=this.localClippingEnabled,ce=Y.init(this.clippingPlanes,Fe),ce===!0&&Y.setGlobalState(this.clippingPlanes,R),W!==null&&ht.render(S.state.shadowsArray,z,R);let L=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ot=O.material;if(ot)if(Array.isArray(ot))for(let St=0;St<ot.length;St++){let lt=ot[St];De(lt,z,R,O),L.add(lt)}else De(ot,z,R,O),L.add(ot)}),S=b.pop(),W!==null&&W.renderEnd(),L},this.compileAsync=function(v,R,z=null){let L=this.compile(v,R,z);return new Promise(O=>{function ot(){if(L.forEach(function(St){let xt=Ft.get(St).currentProgram;(xt===void 0||xt.isReady())&&L.delete(St)}),L.size===0){O(v);return}setTimeout(ot,10)}Yt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Bn=null;function Pn(v){Bn&&Bn(v)}function In(){de.stop()}function jn(){de.start()}let de=new xf;de.setAnimationLoop(Pn),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(v){Bn=v,A.setAnimationLoop(v),v===null?de.stop():de.start()},A.addEventListener("sessionstart",In),A.addEventListener("sessionend",jn),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;W!==null&&W.renderStart(v,R);let z=A.enabled===!0&&A.isPresenting===!0,L=D!==null&&(et===null||z)&&D.begin(I,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(A.cameraAutoUpdate===!0&&A.updateCamera(R),R=A.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,R,et),S=J.get(v,b.length),S.init(R),S.state.textureUnits=Gt.getTextureUnits(),b.push(S),ve.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Re.setFromArrayCamera(R):jt.setFromProjectionMatrix(ve,Dn,R.reversedDepth),Fe=this.localClippingEnabled,ce=Y.init(this.clippingPlanes,Fe),C=gt.get(v,g.length),C.init(),g.push(C),this.info.render.frame++,A.enabled===!0&&A.isPresenting===!0){let St=I.xr.getDepthSensingMesh();St!==null&&Ce(St,R,-1/0,I.sortObjects)}Ce(v,R,0,I.sortObjects),C.finish(),W!==null&&W.updateLights(S.state.lightsArray),I.sortObjects===!0&&C.sort(Bt,Ae),cn=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,cn&&At.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Y.beginShadows();let O=S.state.shadowsArray;if(ht.render(O,v,R),ce===!0&&Y.endShadows(),(L&&D.hasRenderPass())===!1){let St=C.opaque,lt=C.transmissive;if(S.setupLights(),R.isArrayCamera){let xt=R.cameras;if(lt.length>0)for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){let Ut=xt[Rt];Qe(St,lt,v,Ut)}cn&&At.render(v);for(let Rt=0,Nt=xt.length;Rt<Nt;Rt++){let Ut=xt[Rt];je(C,v,Ut,Ut.viewport)}}else lt.length>0&&Qe(St,lt,v,R),cn&&At.render(v),je(C,v,R)}et!==null&&H===0&&(Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et)),L&&D.end(I),v.isScene===!0&&v.onAfterRender(I,v,R),vt.resetDefaultState(),q=-1,it=null,b.pop(),b.length>0?(S=b[b.length-1],Gt.setTextureUnits(S.state.textureUnits),ce===!0&&Y.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,W!==null&&W.renderEnd()};function Ce(v,R,z,L){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let St=R.isArrayCamera?Re:jt;if(!v.frustumCulled||v.intersectsFrustum(St)){L&&Oe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ve);let lt=st.update(v),xt=v.material;xt.visible&&C.push(v,lt,xt,z,Oe.z,null,R)}}else if(v.isMesh||v.isLine||v.isPoints){let St=R.isArrayCamera?Re:jt;if(!v.frustumCulled||v.intersectsFrustum(St)){let lt=st.update(v),xt=v.material;if(L&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Oe.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Oe.copy(lt.boundingSphere.center)),Oe.applyMatrix4(v.matrixWorld).applyMatrix4(ve)),Array.isArray(xt)){let Rt=lt.groups;for(let Nt=0,Ut=Rt.length;Nt<Ut;Nt++){let dt=Rt[Nt],It=xt[dt.materialIndex];It&&It.visible&&C.push(v,lt,It,z,Oe.z,dt,R)}}else xt.visible&&C.push(v,lt,xt,z,Oe.z,null,R)}}}let ot=v.children;for(let St=0,lt=ot.length;St<lt;St++)Ce(ot[St],R,z,L)}function je(v,R,z,L){let{opaque:O,transmissive:ot,transparent:St}=v;S.setupLightsView(z),ce===!0&&Y.setGlobalState(I.clippingPlanes,z),L&&pt.viewport(Et.copy(L)),O.length>0&&zn(O,R,z),ot.length>0&&zn(ot,R,z),St.length>0&&zn(St,R,z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Qe(v,R,z,L){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[L.id]===void 0){let dt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[L.id]=new rn(1,1,{generateMipmaps:!0,type:dt?$n:Tn,minFilter:Zn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ot=S.state.transmissionRenderTarget[L.id],St=L.viewport||Et;ot.setSize(St.z*I.transmissionResolutionScale,St.w*I.transmissionResolutionScale);let lt=I.getRenderTarget(),xt=I.getActiveCubeFace(),Rt=I.getActiveMipmapLevel();I.setRenderTarget(ot),I.getClearColor(K),yt=I.getClearAlpha(),yt<1&&I.setClearColor(16777215,.5),I.clear(),cn&&At.render(z);let Nt=I.toneMapping;I.toneMapping=ci;let Ut=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),S.setupLightsView(L),ce===!0&&Y.setGlobalState(I.clippingPlanes,L),zn(v,z,L),Gt.updateMultisampleRenderTarget(ot),Gt.updateRenderTargetMipmap(ot),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let It=0,te=R.length;It<te;It++){let Wt=R[It],{object:ne,geometry:Ne,material:_t,group:Se}=Wt;if(_t.side===$e&&ne.layers.test(L.layers)){let ae=_t.side;_t.side=Ze,_t.needsUpdate=!0,Qn(ne,z,L,Ne,_t,Se),_t.side=ae,_t.needsUpdate=!0,dt=!0}}dt===!0&&(Gt.updateMultisampleRenderTarget(ot),Gt.updateRenderTargetMipmap(ot))}I.setRenderTarget(lt,xt,Rt),I.setClearColor(K,yt),Ut!==void 0&&(L.viewport=Ut),I.toneMapping=Nt}function zn(v,R,z){let L=R.isScene===!0?R.overrideMaterial:null;for(let O=0,ot=v.length;O<ot;O++){let St=v[O],{object:lt,geometry:xt,group:Rt}=St,Nt=St.material;Nt.allowOverride===!0&&L!==null&&(Nt=L),lt.layers.test(z.layers)&&Qn(lt,R,z,xt,Nt,Rt)}}function Qn(v,R,z,L,O,ot){W!==null&&O.isNodeMaterial&&W.setObject(v,O),v.onBeforeRender(I,R,z,L,O,ot),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(I,R,z,L,v,ot),O.transparent===!0&&O.side===$e&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,I.renderBufferDirect(z,R,L,O,v,ot),O.side=Vi,O.needsUpdate=!0,I.renderBufferDirect(z,R,L,O,v,ot),O.side=$e):I.renderBufferDirect(z,R,L,O,v,ot),v.onAfterRender(I,R,z,L,O,ot)}function vs(v){let R=0;for(let z of v)z.texture!==null&&R++;return R}function un(v,R,z){R.isScene!==!0&&(R=Ke);let L=Ft.get(v),O=S.state.lights,ot=S.state.shadowsArray,St=O.state.version,lt=tt.getParameters(v,O.state,ot,R,z,S.state.lightProbeGridArray),xt=tt.getProgramCacheKey(lt),Rt=L.programs;L.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,L.fog=R.fog;let Nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;L.envMap=w.get(v.envMap||L.environment,Nt),L.envMapRotation=L.environment!==null&&v.envMap===null?R.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",wt),Rt=new Map,L.programs=Rt,L.programVariants=new Map);let Ut=Rt.get(xt);if(Ut!==void 0){if(L.currentProgram===Ut&&L.lightsStateVersion===St)return cr(v,lt),Ut}else lt.uniforms=tt.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,z,lt),v.onBeforeCompile(lt,I),Ut=tt.acquireProgram(lt,xt),Rt.set(xt,Ut),L.uniforms=lt.uniforms;let dt=L.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(dt.clippingPlanes=Y.uniform),cr(v,lt),L.needsLights=ha(v),L.lightsStateVersion=St,L.needsLights&&(dt.ambientLightColor.value=O.state.ambient,dt.sunLights.value=O.state.sun,dt.sunLightShadows.value=O.state.sunShadow,dt.directionalLights.value=O.state.directional,dt.directionalLightShadows.value=O.state.directionalShadow,dt.spotLights.value=O.state.spot,dt.spotLightShadows.value=O.state.spotShadow,dt.rectAreaLights.value=O.state.rectArea,dt.ltc_1.value=O.state.rectAreaLTC1,dt.ltc_2.value=O.state.rectAreaLTC2,dt.pointLights.value=O.state.point,dt.pointLightShadows.value=O.state.pointShadow,dt.hemisphereLights.value=O.state.hemi,dt.sunShadowMatrix.value=O.state.sunShadowMatrix,dt.sunShadowCascade.value=O.state.sunShadowCascade,dt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,dt.spotLightMatrix.value=O.state.spotLightMatrix,dt.spotLightMap.value=O.state.spotLightMap,dt.pointShadowMatrix.value=O.state.pointShadowMatrix),L.numLightProbeGrids=vs(S.state.lightProbeGridArray),L.currentProgram=Ut,L.uniformsList=null,Ut}function ys(v,R,z,L,O){let ot=Ft.get(v),St=ot.currentProgram.id+","+L+","+O,lt=ot.programVariants.get(St);return lt===void 0?(lt=un(v,R,z),ot.programVariants.set(St,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=L,ot.toneMapping=O),lt}function Ms(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=Js.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function cr(v,R){let z=Ft.get(v);z.outputColorSpace=R.outputColorSpace,z.batching=R.batching,z.batchingColor=R.batchingColor,z.instancing=R.instancing,z.instancingColor=R.instancingColor,z.instancingMorph=R.instancingMorph,z.skinning=R.skinning,z.morphTargets=R.morphTargets,z.morphNormals=R.morphNormals,z.morphColors=R.morphColors,z.morphTargetsCount=R.morphTargetsCount,z.numClippingPlanes=R.numClippingPlanes,z.numIntersection=R.numClipIntersection,z.vertexAlphas=R.vertexAlphas,z.vertexTangents=R.vertexTangents,z.toneMapping=R.toneMapping}function la(v,R,z,L,O){R.isScene!==!0&&(R=Ke),Gt.resetTextureUnits();let ot=R.fog,St=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?R.environment:null,lt=et===null?I.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Qt.workingColorSpace,xt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Rt=w.get(L.envMap||St,xt),Nt=L.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),dt=!!z.morphAttributes.position,It=!!z.morphAttributes.normal,te=!!z.morphAttributes.color,Wt=ci;L.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Wt=I.toneMapping);let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ne=ne!==void 0?ne.length:0,_t=Ft.get(L),Se=S.state.lights;if(ce===!0&&(Fe===!0||v!==it)){let be=v===it&&L.id===q;Y.setState(L,v,be)}let ae=!1,gi=!1;L.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==Se.state.version||O.isBatchedMesh&&_t.batching===!1||!O.isBatchedMesh&&_t.batching===!0||O.isBatchedMesh&&_t.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&_t.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&_t.instancing===!1||!O.isInstancedMesh&&_t.instancing===!0||O.isSkinnedMesh&&_t.skinning===!1||!O.isSkinnedMesh&&_t.skinning===!0||O.isInstancedMesh&&_t.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&_t.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&_t.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&_t.instancingMorph===!1&&O.morphTexture!==null||_t.envMap!==Rt||L.fog===!0&&_t.fog!==ot||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Y.numPlanes||_t.numIntersection!==Y.numIntersection)||_t.vertexAlphas!==Nt||_t.vertexTangents!==Ut||_t.morphTargets!==dt||_t.morphNormals!==It||_t.morphColors!==te||_t.morphTargetsCount!==Ne||_t.numLightProbeGrids!==vs(S.state.lightProbeGridArray)?ae=!0:(_t.outputColorSpace!==lt||_t.toneMapping!==Wt)&&(gi=!0):(ae=!0,_t.__version=L.version);let tn=_t.currentProgram;(ae===!0||gi===!0)&&(tn=gi===!0?ys(L,R,O,lt,Wt):un(L,R,O),W&&L.isNodeMaterial&&W.onUpdateProgram(L,tn,_t));let ua=!1,Li=!1,Ji=!1,he=tn.getUniforms(),Ye=_t.uniforms;if(pt.useProgram(tn.program)&&(ua=!0,Li=!0,Ji=!0),L.id!==q&&(q=L.id,Li=!0),ua||it!==v){pt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",v.projectionMatrix),he.setValue(U,"viewMatrix",v.matrixWorldInverse);let He=he.map.cameraPosition;He!==void 0&&He.setValue(U,Ve.setFromMatrixPosition(v.matrixWorld)),ye.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&he.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),it!==v&&(it=v,Li=!0,Ji=!0)}if(_t.needsLights&&(Se.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",Se.state.sunShadowMap,Gt),Se.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",Se.state.directionalShadowMap,Gt),Se.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",Se.state.spotShadowMap,Gt),Se.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",Se.state.pointShadowMap,Gt)),O.isSkinnedMesh){he.setOptional(U,O,"bindMatrix"),he.setOptional(U,O,"bindMatrixInverse");let be=O.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),he.setValue(U,"boneTexture",be.boneTexture,Gt))}O.isBatchedMesh&&(he.setOptional(U,O,"batchingTexture"),he.setValue(U,"batchingTexture",O._matricesTexture,Gt),he.setOptional(U,O,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",O._indirectTexture,Gt),he.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",O._colorsTexture,Gt));let kn=z.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&P.update(O,z,tn),(Li||_t.receiveShadow!==O.receiveShadow)&&(_t.receiveShadow=O.receiveShadow,he.setValue(U,"receiveShadow",O.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&R.environment!==null&&(Ye.envMapIntensity.value=R.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=qx()),Li){if(he.setValue(U,"toneMappingExposure",I.toneMappingExposure),_t.needsLights&&ca(Ye,Ji),ot&&L.fog===!0&&ct.refreshFogUniforms(Ye,ot),ct.refreshMaterialUniforms(Ye,L,ft,Lt,S.state.transmissionRenderTarget[v.id]),_t.needsLights&&_t.numLightProbeGrids>0){let be=E,He=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(be.textures[He]=ti.texture,be.min[He]=ti.boundingBox.min,be.max[He]=ti.boundingBox.max,be.resolution[He]=ti.resolution,be.intensity[He]=ti.intensity,He++);for(let ti in be)be[ti].length=He;Ye.probesSH.value=be.textures,Ye.probesMin.value=be.min,Ye.probesMax.value=be.max,Ye.probesResolution.value=be.resolution,Ye.probesIntensity.value=be.intensity}Js.upload(U,Ms(_t),Ye,Gt)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Js.upload(U,Ms(_t),Ye,Gt),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&he.setValue(U,"center",O.center),he.setValue(U,"modelViewMatrix",O.modelViewMatrix),he.setValue(U,"normalMatrix",O.normalMatrix),he.setValue(U,"modelMatrix",O.matrixWorld),L.uniformsGroups!==void 0){let be=L.uniformsGroups;for(let He=0,ti=be.length;He<ti;He++){let Uh=be[He];Mt.update(Uh,tn),Mt.bind(Uh,tn)}}return tn}function ca(v,R){v.ambientLightColor.needsUpdate=R,v.sunLights.needsUpdate=R,v.sunLightShadows.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function ha(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,R,z){let L=Ft.get(v);L.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),Ft.get(v.texture).__webglTexture=R,Ft.get(v.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:z,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,R){let z=Ft.get(v);z.__webglFramebuffer=R,z.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,z=0){et=v,j=R,H=z;let L=null,O=!1,ot=!1;if(v){let lt=Ft.get(v);if(lt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,lt.__webglFramebuffer),Et.copy(v.viewport),Ct.copy(v.scissor),$t=v.scissorTest,pt.viewport(Et),pt.scissor(Ct),pt.setScissorTest($t),q=-1;return}else if(lt.__webglFramebuffer===void 0)Gt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Gt.rebindTextures(v,Ft.get(v.texture).__webglTexture,Ft.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Nt=v.depthTexture;if(lt.__boundDepthTexture!==Nt){if(Nt!==null&&Ft.has(Nt)&&(v.width!==Nt.image.width||v.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ot=!0);let Rt=Ft.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[R])?L=Rt[R][z]:L=Rt[R],O=!0):v.samples>0&&Gt.useMultisampledRTT(v)===!1?L=Ft.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?L=Rt[z]:L=Rt,Et.copy(v.viewport),Ct.copy(v.scissor),$t=v.scissorTest}else Et.copy(Dt).multiplyScalar(ft).round(),Ct.copy(ee).multiplyScalar(ft).round(),$t=qt;if(z!==0&&(L=N),pt.bindFramebuffer(U.FRAMEBUFFER,L)&&pt.drawBuffers(v,L),pt.viewport(Et),pt.scissor(Ct),pt.setScissorTest($t),O){let lt=Ft.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+R,lt.__webglTexture,z)}else if(ot){let lt=R;for(let xt=0;xt<v.textures.length;xt++){let Rt=Ft.get(v.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Rt.__webglTexture,z,lt)}}else if(v!==null&&z!==0){let lt=Ft.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,lt.__webglTexture,z)}q=-1};function hr(v){let R=Ft.get(v);return(R.__readFormat!==v.format||R.__readType!==v.type)&&(R.__readFormat=v.format,R.__readType=v.type,R.__formatReadable=ye.textureFormatReadable(v.format),R.__typeReadable=ye.textureTypeReadable(v.type)),R}this.readRenderTargetPixels=function(v,R,z,L,O,ot,St,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){let Rt=pt.getBoundFramebuffer(U.READ_FRAMEBUFFER);pt.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let Nt=v.textures[lt],Ut=Nt.format,dt=Nt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);let It=hr(Nt);if(It.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-L&&z>=0&&z<=v.height-O&&U.readPixels(R,z,L,O,ut.convert(Ut),ut.convert(dt),ot)}finally{pt.bindFramebuffer(U.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,R,z,L,O,ot,St,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ft.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(R>=0&&R<=v.width-L&&z>=0&&z<=v.height-O){let Rt=pt.getBoundFramebuffer(U.READ_FRAMEBUFFER);pt.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let Nt=v.textures[lt],Ut=Nt.format,dt=Nt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);let It=hr(Nt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(R,z,L,O,ut.convert(Ut),ut.convert(dt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(U.READ_FRAMEBUFFER,Rt);let Wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hu(U,Wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(te),U.deleteSync(Wt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,R=null,z=0){let L=Math.pow(2,-z),O=Math.floor(v.image.width*L),ot=Math.floor(v.image.height*L),St=R!==null?R.x:0,lt=R!==null?R.y:0;Gt.setTexture2D(v,0),pt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,St,lt,O,ot),pt.unbindTexture()},this.copyTextureToTexture=function(v,R,z=null,L=null,O=0,ot=0){let St,lt,xt,Rt,Nt,Ut,dt,It,te,Wt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(z!==null)St=z.max.x-z.min.x,lt=z.max.y-z.min.y,xt=z.isBox3?z.max.z-z.min.z:1,Rt=z.min.x,Nt=z.min.y,Ut=z.isBox3?z.min.z:0;else{let he=Math.pow(2,-O);St=Math.floor(v.width*he),lt=Math.floor(v.height*he),v.isDataArrayTexture?xt=Wt.depth:v.isData3DTexture?xt=Math.floor(Wt.depth*he):xt=1,Rt=0,Nt=0,Ut=0}L!==null?(dt=L.x,It=L.y,te=L.z):(dt=0,It=0,te=0);let ne=ut.convert(R.format),Ne=ut.convert(R.type),_t;R.isData3DTexture?(Gt.setTexture3D(R,0),_t=U.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Gt.setTexture2DArray(R,0),_t=U.TEXTURE_2D_ARRAY):(Gt.setTexture2D(R,0),_t=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,R.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,R.unpackAlignment);let Se=pt.getParameter(U.UNPACK_ROW_LENGTH),ae=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),gi=pt.getParameter(U.UNPACK_SKIP_PIXELS),tn=pt.getParameter(U.UNPACK_SKIP_ROWS),ua=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Wt.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);let Li=v.isDataArrayTexture||v.isData3DTexture,Ji=R.isDataArrayTexture||R.isData3DTexture;if(v.isDepthTexture){let he=Ft.get(v),Ye=Ft.get(R),kn=Ft.get(he.__renderTarget),be=Ft.get(Ye.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,kn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let He=0;He<xt;He++)Li&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(v).__webglTexture,O,Ut+He),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,ot,te+He)),U.blitFramebuffer(Rt,Nt,Rt+St,Nt+lt,dt,It,dt+St,It+lt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||Ft.has(v)){let he=Ft.get(v),Ye=Ft.get(R);pt.bindFramebuffer(U.READ_FRAMEBUFFER,V),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let kn=0;kn<xt;kn++)Li?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,O,Ut+kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,O),Ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,ot,te+kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,ot),O!==0?U.blitFramebuffer(Rt,Nt,Rt+St,Nt+lt,dt,It,dt+St,It+lt,U.COLOR_BUFFER_BIT,U.NEAREST):Ji?U.copyTexSubImage3D(_t,ot,dt,It,te+kn,Rt,Nt,St,lt):U.copyTexSubImage2D(_t,ot,dt,It,Rt,Nt,St,lt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ji?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(_t,ot,dt,It,te,St,lt,xt,ne,Ne,Wt.data):R.isCompressedArrayTexture?U.compressedTexSubImage3D(_t,ot,dt,It,te,Wt.width,Wt.height,xt,ne,Wt.data):U.texSubImage3D(_t,ot,dt,It,te,St,lt,xt,ne,Ne,Wt):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,dt,It,St,lt,ne,Ne,Wt.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,dt,It,Wt.width,Wt.height,ne,Wt.data):U.texSubImage2D(U.TEXTURE_2D,ot,dt,It,St,lt,ne,Ne,Wt);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Se),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,gi),pt.pixelStorei(U.UNPACK_SKIP_ROWS,tn),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,ua),ot===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&U.generateMipmap(_t),pt.unbindTexture()},this.initRenderTarget=function(v){Ft.get(v).__webglFramebuffer===void 0&&Gt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Gt.setTextureCube(v,0):v.isData3DTexture?Gt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Gt.setTexture2DArray(v,0):Gt.setTexture2D(v,0),pt.unbindTexture()},this.resetState=function(){j=0,H=0,et=null,pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Qs=`
precision highp float;
uniform float uRise;      // 0 \u8EBA\u5728\u7EB8\u4E0A\uFF0C1 \u7AD9\u8D77\u6765
uniform float uFrame;     // \u6CB8\u817E\u5E27\u53F7\uFF0C\u4E00\u79D2\u8DF3\u516B\u6B21
uniform vec2  uRes;       // \u753B\u5E03\u50CF\u7D20
uniform float uPx;        // \u4E00\u4E2A\u201C\u8BBE\u8BA1\u50CF\u7D20\u201D\u7B49\u4E8E\u591A\u5C11\u753B\u5E03\u50CF\u7D20
const float KX = .36, KY = .27;   // \u7EB8\u4E0A\u659C\u753B\u6CD5\uFF1A\u8D8A\u9760\u540E\u8D8A\u5F80\u53F3\u4E0A
uniform vec2 uKey[6]; // \u88AB\u8E29\u4E0B\u53BB\u7684\u952E\uFF1A\u7F16\u53F7\u3001\u6C89\u591A\u5C11
vec3 rise(vec3 p,float a,float b){ if(a>.5) for(int i=0;i<6;i++) if(abs(uKey[i].x-a)<.4) p.y-=uKey[i].y; return p; }
`,qr=`
uniform sampler2D uNoise;   // R \u4E91\u72B6  G \u7B14\u89E6  B \u7EB8\u7C92  A \u7EC6\u70B9
`,Rf=`
${Qs}
uniform mat4 uShadowM;
attribute vec3 color; attribute vec4 aK; attribute vec2 aUv;
varying vec3 vC, vN, vW, vL; varying vec4 vK, vS; varying vec2 vU;
void main(){ vec4 w=modelMatrix*vec4(position,1.); w.xyz=rise(w.xyz,aK.x,0.); vL=vW=w.xyz; vC=color; vK=aK; vU=aUv; vN=normalize(mat3(modelMatrix)*normal); vS=uShadowM*w; gl_Position=projectionMatrix*viewMatrix*w; }`,Yx=`
uniform sampler2D uShadow, uDecal; uniform vec3 uInk, uPaper; uniform float uHatch, uShadowOn;
uniform vec4 uPool; uniform vec3 uLampP; uniform vec3 uLampC;          // \u53F0\u706F\uFF1A\u5149\u5708\u4E2D\u5FC3\u548C\u534A\u5F84\u3001\u706F\u5934\u4F4D\u7F6E\u3001\u989C\u8272
uniform vec4 uScrP[3]; uniform vec3 uScrN[3]; uniform vec3 uScrC[3];     // \u5C4F\uFF1A\u4E2D\u5FC3\u3001\u591F\u591A\u8FDC\u3001\u671D\u54EA\u3001\u4EC0\u4E48\u989C\u8272
uniform float uDay;
float nz(vec2 p){ return texture2D(uNoise,p).r; }
float sun(vec3 w, vec3 n, float j){ float k=mix(.42,.80,uDay); vec3 d=normalize(vec3(-1.25,k,-1.)); float dz=w.z+10.3; vec2 h=vec2(w.x-1.25*dz,w.y+k*dz)+j*.25; vec2 a=smoothstep(vec2(4.45,5.15),vec2(4.35,5.05),abs(h-vec2(-15.5,10.5))), m=smoothstep(vec2(.16),vec2(.24),abs(h-vec2(-15.5,10.8))); return a.x*a.y*m.x*m.y*step(0.,dz)*smoothstep(.0,.08,dot(n,d))*smoothstep(.25,.7,uDay); }
// \u6392\u7EBF\uFF1A\u6CBF\u56FA\u5B9A\u659C\u9762\u5207\u7269\u4F53\uFF0C\u7EBF\u5C31\u7C98\u5728\u7269\u4F53\u4E0A\uFF1B\u95F4\u8DDD\u6309\u5C4F\u5E55\u50CF\u7D20\u6311\u6863\uFF0C\u8FDC\u8FD1\u4E00\u6837\u5BC6
float hatch(vec3 p, vec3 dir, float dens, float amt){
  float s = dot(p, dir);
  float fw = max(fwidth(s), 1e-5);
  float want = uPx*dens*fw;
  float lv = log2(want); float f0 = exp2(floor(lv)); float bl = fract(lv);
  vec2 q = vec2(dot(p, vec3(dir.y,-dir.x,dir.z*.3)), s);
  float wob = (nz(q*.045 + uFrame*.37)-.5)*.9;
  float brk = texture2D(uNoise, vec2(q.x*.12, q.y*.021) + uFrame*.113).g;
  float a = abs(fract(s/(f0*2.)+wob*.35)-.5)*2.*(f0*2.)/fw*.5;
  float b = abs(fract(s/(f0*2.)+wob*.35+.5)-.5)*2.*(f0*2.)/fw*.5;
  float w = uPx*(.55+amt*1.5)*(.55+brk*.95);
  float la = 1.-smoothstep(w-.8, w+.8, a);
  float lb = (1.-smoothstep(w-.8, w+.8, b))*(1.-smoothstep(.35,.95,bl));
  return max(la, lb)*step(.2,brk+amt*.35);
}
float shadowAt(vec4 s, float bias){
  if(uShadowOn<.5) return 0.;
  vec3 q = s.xyz/s.w*.5+.5;
  if(q.x<.002||q.y<.002||q.x>.998||q.y>.998||q.z>1.) return 0.;
  vec2 j = (vec2(nz(q.xy*3.1+uFrame*.21), nz(q.yx*3.7+uFrame*.17))-.5)*.006;
  float v = 0.; vec2 e = vec2(.0007,0.);
  v += step(texture2D(uShadow,q.xy+j+e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.xy).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j+e.yx).r+bias, q.z);
  v += step(texture2D(uShadow,q.xy+j-e.yx).r+bias, q.z);
  return smoothstep(.3,.7,v*.25);
}

vec3 grain(vec3 c){ vec2 g=gl_FragCoord.xy/uPx; float a=texture2D(uNoise,g/300.).b,b=texture2D(uNoise,g/900.).r; return c*(1.-(a-.5)*.15-(b-.5)*.09); }
vec3 night(vec3 c){ float l=dot(c,vec3(.3,.55,.15)); return mix(vec3(l),c,.62)*vec3(.41,.29,.47)+vec3(.022,.006,.034); }
// \u7F51\u70B9\uFF1A\u659C 18 \u5EA6\uFF0Ctone \u8D8A\u5927\u70B9\u8D8A\u5927
float dots(float tone, float size){ vec2 g=gl_FragCoord.xy/(uPx*size); g=mat2(.951,.309,-.309,.951)*g; vec2 q=fract(g)-.5; float r=sqrt(clamp(tone,0.,1.)/3.1416)*1.12, w=.9/(uPx*size); return smoothstep(r+w,r-w,length(q))*step(.02,tone); }
// \u8FD4\u56DE\u989C\u8272\uFF1BD \u662F\u8981\u6392\u591A\u5C11\u7EBF
vec3 light(vec3 base, vec3 w, vec3 n, float sh, float dark, out float D){
  float j=nz(w.xz*.05+w.y*.07+uFrame*.05)-.5, j2=texture2D(uNoise,vec2(w.x+w.z*.4,w.y+w.z*.7)*.07).g-.5;
  vec3 tl=uLampP-w; float hh=clamp(w.y/uLampP.y,0.,1.); vec2 pc=mix(uPool.xy,uLampP.xz,hh); float r=length(w.xz-pc), R=uPool.z*(1.-hh*.8);
  float ndl=dot(n,normalize(tl)), on=step(w.y,uLampP.y)*uPool.w;
  float pool=smoothstep(R+.06,R-.06,r+j*.7)*on;
  float face=smoothstep(.02,.12,ndl+(j+j2)*.10), lit=pool*face*(1.-sh);
  float pt=clamp(1.-(r-R)/(R*.34+.6),0.,1.)*(1.-pool)*on*face*(1.-sh);
  float form=.60+.40*smoothstep(-.1,.9,n.y)+.12*n.x;                      // \u6697\u5904\u9760\u671D\u5411\u5206\u9762\uFF1A\u9876\u9762\u4EAE\uFF0C\u4FA7\u9762\u6697
  vec3 dk=mix(night(base)*form*1.45, base*vec3(.64,.63,.82)*mix(form,1.,.35), uDay), wm=base*uLampC, c=mix(dk,wm,lit); c=mix(c,mix(dk,wm,.62),dots(pt*.85,5.6));
  D=(1.-lit)*(.30+.34*(1.-smoothstep(.2,.8,n.y)))+pool*(1.-lit)*.22+dark*.6;
  for(int i=0;i<3;i++){ vec4 P=uScrP[i]; if(P.w<.01) continue; vec3 d=w-P.xyz; float q=length(d), f=dot(d/q,uScrN[i]);
    float fc=smoothstep(-.02,.06,dot(n,-d/q)+j2*.08)*smoothstep(-.02,.10,f), k=q/P.w*(1.3-.3*clamp(f,0.,1.))+j*.16;
    float t=clamp((1.-k)*1.9,0.,1.)*fc, a=smoothstep(.93,.97,t);
    vec3 lc=(dot(base,vec3(.3,.55,.15))*.6+base*.4)*uScrC[i]*1.05;
    c=mix(c, max(c*.6,lc), max(a,dots(t*.75,5.6))*(1.-lit*.82)); D-=a*.3*(1.-lit)+t*.12; }
  float sn=sun(w,n,j); c=mix(c,base*vec3(1.36,1.14,.80)+vec3(.09,.045,0.),sn); D=mix(D,D*.62,uDay)*(1.-sn);
  return c; }
`,Cf=`
${Qs}
${qr}
${Yx}
varying vec3 vC, vN, vW, vL; varying vec4 vK, vS; varying vec2 vU;
void main(){
  vec3 n=normalize(vN); float D; float sh=shadowAt(vS,.0016);
  vec3 base=vC; if(vU.x>-.5){ vec4 t=texture2D(uDecal,vU); base=mix(base,t.rgb,t.a); }
  vec3 c=light(base,vW,n,sh,vK.z,D);
  if(vK.w>.5&&vU.x>-.5){ float y=smoothstep(8.,15.5,vW.y); vec3 sk=mix(vec3(1.,.74,.52),vec3(.66,.76,.90),y); base=mix(base, dot(base,vec3(.3,.55,.15))<.165? sk*vec3(.56,.50,.62):sk, uDay); }
  c=mix(c,base,vK.w); D*=1.-vK.w; float j=nz(vL.xy*.16+vL.z*.11)-.5;
  c*=mix(1.,.84,smoothstep(.60,.66,D+j*.1)); 
  float h1=hatch(vL,vec3(.62,.70,.35),6.4,smoothstep(.3,1.,D)*.75)*smoothstep(.40,.46,D+j*.18);
  float h2=hatch(vL,vec3(-.55,.72,.42),7.4,.35)*smoothstep(.82,.88,D+j*.18);
  c=mix(c,mix(uInk,c*.35,.35),max(h1,h2)*uHatch*.85);
  gl_FragColor=vec4(grain(c),1.); }`,Pf="varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",If=`
${Qs}
${qr}
uniform sampler2D map; uniform float uOn; varying vec2 vU; varying vec3 vW; uniform vec3 uInk; uniform vec4 uFeet[4];
void main(){ vec2 g=gl_FragCoord.xy/uPx; float a=texture2D(uNoise,g/300.).b,b=texture2D(uNoise,g/900.).r;
  vec4 t=texture2D(map,vU); if(t.a<.5) discard; vec3 c=mix(uInk*.8,t.rgb,uOn);
  for(int i=0;i<4;i++){ vec4 q=uFeet[i]; if(q.w<.01) continue; vec2 d=(vW.xz-q.xy)*vec2(1.,1.9); float r=length(d)/q.z; c*=1.-q.w*.80*smoothstep(1.,.25,r); float e=length((vW.xz-q.xy-vec2(.10,.05))*vec2(1.,3.6))/q.z; c*=1.-q.w*.55*smoothstep(.98,.9,e); }
  gl_FragColor=vec4(c*(1.-(a-.5)*.10-(b-.5)*.06),1.); }`,Yr=`uniform float uZ; varying vec2 vU; varying vec3 vW; varying float vR; uniform float uCurl,uBend,uTime; uniform vec4 uPeel;  // \u9876\u4E0A\u7FD8\u591A\u5C11\uFF1B\u626D\uFF1B\u6495\uFF1A\u6298\u7EBF\u4F4D\u7F6E\u3001\u534A\u5F84\u3001\u65B9\u5411
void main(){ vU=uv; vec3 p=position; p.z-=uZ; vR=0.; float k=max(uv.y-.4,0.); p.z+=k*k*uCurl; p.x+=sin(uv.y*5.+uTime*16.)*uBend*uv.y; p.z+=(sin(uv.x*6.+uTime*13.)*.5+.5)*uBend*1.4;
  if(uPeel.y>0.){ vec2 d=normalize(uPeel.zw); float q=dot(p.xy,d), e=q-uPeel.x, R=uPeel.y; if(e>0.){ float a=e/R, nq; if(a<3.14159){ nq=uPeel.x+R*sin(a); p.z+=R*(1.-cos(a)); } else { nq=uPeel.x-(e-3.14159*R); p.z+=2.*R; } p.xy+=d*(nq-q); vR=min(a/3.14159,1.); } }
  vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,cl=`
${Qs}
${qr}
uniform sampler2D map; varying vec2 vU; varying vec3 vW; varying float vR; uniform vec4 uUnder; uniform vec3 uUnderC; uniform float uLit,uSide,uMir,uFoot; uniform vec4 uPh;
void main(){ vec4 t=texture2D(map,vU); if(t.a<.5) discard; vec2 g=gl_FragCoord.xy/uPx; float n=texture2D(uNoise,g/300.).b-.5;
  vec3 c=t.rgb; if(!gl_FrontFacing&&uSide>-.5) c=vec3(.93,.89,.82); c*=1.-.35*sin(clamp(vR,0.,1.)*3.1416);
  float h=(vW.y-uUnder.y), u=smoothstep(uUnder.w,0.,h+(texture2D(uNoise,vW.xy*.2).r-.5)*.5);
  c*=mix(.80,1.,uLit); c=mix(c, c*.35+uUnderC*(.25+dot(c,vec3(.33))*.75), floor(u*3.+.5)/3.*.42);
  if(uSide>.5) c=vec3(.86,.79,.68)*mix(.62,1.,uSide-1.)*mix(.85,1.,uLit);
  if(uMir>.5){ vec3 e=cameraPosition, q=e+(vW-e)*(uFoot-e.y)/(vW.y-e.y); vec2 dd=q.xz-uPh.xy, lq=abs(vec2(dd.x*uPh.z-dd.y*uPh.w,dd.x*uPh.w+dd.y*uPh.z)); if(vW.y>uFoot||lq.x>1.70||lq.y>3.70) discard; float a=(1.-smoothstep(.0,.95,uFoot-vW.y))*.42; gl_FragColor=vec4(c*.8,a); return; }
  gl_FragColor=vec4(c*(1.-n*.05),1.); }`,Lf="precision highp float; uniform sampler2D map; varying vec2 vU; void main(){ if(texture2D(map,vU).a<.5) discard; gl_FragColor=vec4(1.); }",eh=`
${Qs}
${qr}
#ifdef DYN
uniform vec2 uObj;
#endif
uniform float uHullPx, uHullBack;
attribute vec4 aK;
varying vec3 vL;
void main(){
  vec4 w = modelMatrix*vec4(position,1.);
  vec3 n = normalize(mat3(modelMatrix)*normal);
  vec2 o = aK.xy;
  #ifdef DYN
  o = uObj;
  #endif
  vL = w.xyz;
  vec3 a = rise(w.xyz, o.x, o.y), b = rise(w.xyz+n*.02, o.x, o.y);
  vec4 ca = projectionMatrix*viewMatrix*vec4(a,1.), cb = projectionMatrix*viewMatrix*vec4(b,1.);
  vec2 d = cb.xy/cb.w-ca.xy/ca.w; d *= uRes; float l = length(d); d = l>1e-6? d/l : vec2(0.);
  float nn = textureLod(uNoise, w.xy*.31+w.z*.17+uFrame*.23, 0.).r;
  float px = uHullPx*uPx*(.55+nn*.95)*clamp(pow(13./ca.w,.35),.55,1.9);
  ca.xy += d*px*2./uRes*ca.w;
  float hb=uHullBack;
  #ifdef DYN
  hb=min(hb,.04);
  #endif
  float ew=ca.w+hb; ca.z=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*ca.w;
  gl_Position = ca;
}`,nh=`
precision highp float;
uniform vec3 uInk; uniform float uHullShow;
varying vec3 vL;
void main(){ if(uHullShow<.01) discard; gl_FragColor = vec4(uInk,1.); }`,ih=`
${Qs}
${qr}
uniform float uDraw;        // 0..1 \u753B\u5230\u54EA\u4E86
uniform float uBoil, uMis, uWide, uBias;
#ifdef DYN
uniform vec2 uObj;
#endif
attribute vec3 iA, iB;
attribute vec4 iP;          // \u7B14\u753B\u5185\u8D77\u6B62\u957F\u5EA6\u3001\u603B\u957F\u3001\u79CD\u5B50
attribute vec4 iQ;          // \u7C97\u7EC6\u3001\u8D77\u8EAB\u5148\u540E\u3001\u6298\u7EBF z\u3001\u591C\u91CC\u53D8\u767D
attribute vec3 iT;          // \u8D77\u7B14\u3001\u6536\u7B14\u3001\u53E6\u4E00\u5934\u7684\u8D77\u8EAB\u5148\u540E
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy;
#endif
float n1(float x, float s){ return textureLod(uNoise, vec2(x*.071, s), 0.).r-.5; }
void main(){
  float q = clamp((uDraw-iT.x)/max(iT.y-iT.x,1e-5),0.,1.);
  vec4 bad = vec4(2.,2.,2.,1.);
  float lim = q*iP.z;
  if(q<=0.||iP.x>lim){ gl_Position = bad; return; }
  #ifdef DYN
  vec4 a = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iA,1.)).xyz,uObj.x,uObj.y),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise((modelMatrix*vec4(iB,1.)).xyz,uObj.x,uObj.y),1.);
  #else
  vec4 a = projectionMatrix*viewMatrix*vec4(rise(iA,iQ.y,iQ.z),1.);
  vec4 b = projectionMatrix*viewMatrix*vec4(rise(iB,iT.z,iQ.z),1.);
  #endif
  float nr = .12;
  if(a.w<nr&&b.w<nr){ gl_Position = bad; return; }
  float ta=0., tb=1.;
  if(a.w<nr) ta=(nr-a.w)/(b.w-a.w); if(b.w<nr) tb=(nr-a.w)/(b.w-a.w);
  vec4 a2=mix(a,b,ta), b2=mix(a,b,tb);
  vec2 sa=a2.xy/a2.w*uRes*.5, sb=b2.xy/b2.w*uRes*.5;
  vec2 d=sb-sa; float L=max(length(d),.001); d/=L; vec2 nn=vec2(-d.y,d.x);
  float seed=iP.w;
  // \u8D77\u7B14\u6536\u7B14\u90FD\u591A\u51FA\u53BB\u4E00\u70B9\uFF0C\u50CF\u624B\u5FEB\u753B\u8FC7\u4E86\u5934
  float os=0.,oe=0.;
  if(iP.x<=.0001) os=uPx*(1.5+5.*fract(seed*7.31));
  if(iP.y>=iP.z-.0001) oe=uPx*(1.5+6.*fract(seed*3.17));
  float len01=(iP.y-iP.x)/iP.z;
  float t=position.x;
  float tEnd=min(1., (lim-iP.x)/max(iP.y-iP.x,1e-5));
  t=mix(-os/L, tEnd<1.?tEnd:1.+oe/L, t);
  float u=mix(iP.x,iP.y,clamp(mix(ta,tb,t),-.2,1.2));
  float amp=min(uPx*2.6, L/len01*.022+uPx*.25);
  float wob=n1(u*1.6+seed*31., seed*5.7)*2.2 + n1(u*4.3+seed*11., seed*9.1+uFrame*.173)*uBoil*1.5;
  float e=u/iP.z;
  float press=.38+.62*smoothstep(-.02,.10,e)*(1.-smoothstep(.86,1.04,e));
  #ifdef CORD
  press=1.;
  #endif
  press*=.72+.75*(n1(u*2.1+seed*3., seed*2.3+uFrame*.091)+.5);
  float s2=mix(a2.w,b2.w,.5);
  float wd=iQ.x*uWide*uPx*press*clamp(pow(13./s2,.38),.45,2.2);
  wd=max(wd,.9);
  float pad=1.;
  vec2 p=mix(sa,sb,t)+nn*(wob*amp+position.y*(wd*.5+pad))+vec2(1.5,-1.2)*uPx*uMis;
  float tc=t*a2.w/max(b2.w+t*(a2.w-b2.w),1e-4);
  vec4 c=mix(a2,b2,clamp(tc,0.,1.));
  // \u5F80\u955C\u5934\u65B9\u5411\u632A\u51E0\u5398\u7C73\uFF08\u4E16\u754C\u5355\u4F4D\uFF09\uFF0C\u7EBF\u5C31\u538B\u5728\u81EA\u5DF1\u7684\u9762\u4E0A\uFF0C\u53C8\u4E0D\u4F1A\u7A7F\u5230\u524D\u9762\u7684\u4E1C\u897F\u5916\u5934
  float ew=max(c.w-uBias,.05); float zz=(projectionMatrix[2][2]*(-ew)+projectionMatrix[3][2])/ew*c.w;
  gl_Position=vec4(p/(uRes*.5)*c.w,zz,c.w);
  #ifdef CLIP
  vWy=(modelMatrix*vec4(mix(iA,iB,clamp(t,0.,1.)),1.)).y;
  #endif
  vS=position.y*(wd*.5+pad); vPxW=wd*.5; vU=u; vChalk=iQ.w; vSeed=seed;
}`,sh=`
precision highp float;
uniform vec3 uInk, uChalk; uniform float uNight, uFrame, uLineA; uniform sampler2D uNoise;
varying float vS, vU, vPxW, vChalk, vSeed;
#ifdef CLIP
varying float vWy; uniform float uClipY;
#endif
void main(){
  #ifdef CLIP
  if(vWy>uClipY) discard;
  #endif
  float g=texture2D(uNoise, vec2(vU*.35+vSeed, vS*.03+uFrame*.13)).g;
  float r=vPxW*(.82+g*.36);
  float a=1.-smoothstep(r-.7,r+.7,abs(vS));
  gl_FragColor=vec4(mix(uInk,uChalk,vChalk*uNight), a*uLineA);
}`;var Df="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Nf=`precision highp float; varying vec2 v; uniform sampler2D map,map2; uniform vec2 uRes; uniform float uPx,uSplit,uTwo,uImp,uFast,uFr,uDark,uSepia; uniform vec4 uFoc,uStop; uniform vec3 uInk,uPaper;
float h(float x){ return fract(sin(x*91.7+uFr*13.1)*43758.5); }
vec3 pic(vec2 q, vec2 o, float two){ return two>.5? vec3(texture2D(map2,q-o).r,texture2D(map2,q).g,texture2D(map2,q+o).b) : vec3(texture2D(map,q-o).r,texture2D(map,q).g,texture2D(map,q+o).b); }
void main(){ vec2 asp=vec2(uRes.x/uRes.y,1.), d=(v-uFoc.xy)*asp; float k=smoothstep(uFoc.z,uFoc.w,length(d)); vec2 o=vec2(1.,.35)*uPx*uSplit*(.18+k*2.2)/uRes;
  float e=(v.x-.5)*asp.x+(v.y-.5)*-.32, two=uTwo>.001?step(0.,e):0.; vec3 c=pic(v,o,two);
  c*=1.-.22*smoothstep(.55,1.15,length((v-.5)*vec2(1.5,1.3)));
  if(uTwo>.001){ float g=.011*uTwo, w=.0045; c=mix(c,uPaper,smoothstep(g+.001,g-.001,abs(e))); c=mix(c,uInk,smoothstep(w,w-.001,abs(abs(e)-g-w))); }
  float an=atan(d.y,d.x)*14.; float sl=0.; for(int i=0;i<2;i++){ float f=an*(i==0?2.1:3.7)+float(i)*3., id=floor(f), r0=.42+.35*h(id); sl=max(sl,step(.62,h(id+7.))*smoothstep(r0,r0+.25,length(d))*smoothstep(.5,.1,abs(fract(f)-.5)*(1.3-length(d)*.6))); }
  c=mix(c,uPaper,sl*uFast*.8);
  if(uImp>.01){ float l=dot(c,vec3(.3,.55,.15)); float s=step(.34,l); vec3 q=uImp>1.5? mix(uPaper,uInk,s):mix(uInk,uPaper,s); q=mix(q,uImp>1.5?uInk:uPaper,step(.4,sl)); c=q; }
  // \u65F6\u505C\uFF1A\u4E00\u5708\u53CD\u8272\u4ECE\u624B\u673A\u4FA7\u952E\u70B8\u5F00\u53C8\u6536\u56DE\u53BB\uFF0C\u5269\u4E0B\u7684\u4E16\u754C\u6CA1\u4E86\u989C\u8272
  { float l=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(l),c,.10)*vec3(.92,.94,1.08),uStop.w); if(uStop.z>.001){ float d2=length((v-uStop.xy)*asp), in1=smoothstep(uStop.z,uStop.z-.006,d2), rg=smoothstep(.030,.0,abs(d2-uStop.z)); vec3 inv=vec3(1.)-c; inv=mix(inv,inv.brg*vec3(1.1,.9,1.15),.55); c=mix(c,inv,in1); c=mix(c,uPaper,rg*.9); } }
  if(uSepia>.001){ float l=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(.13,.06,.03),vec3(1.,.86,.58),smoothstep(.0,.85,l*1.15)),uSepia*.82); }
  gl_FragColor=vec4(c*(1.-uDark),1.); }`;function Ti(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Uf(n=256){let t=Ti(7),e=new Uint8Array(n*n*4),i=(x,_)=>{let p=new Float32Array(x*_).map(()=>t());return(m,y)=>{let T=m/n*x,E=y/n*_,C=Math.floor(T),S=Math.floor(E),g=T-C,b=E-S;g=g*g*(3-2*g),b=b*b*(3-2*b);let D=p[S%_*x+C%x],I=p[S%_*x+(C+1)%x],B=p[(S+1)%_*x+C%x],W=p[(S+1)%_*x+(C+1)%x];return(D+(I-D)*g)*(1-b)+(B+(W-B)*g)*b}},s=[i(6,6),i(13,13),i(29,29),i(61,61)],r=[.5,.27,.15,.08],a=i(9,90),o=i(22,128),l=i(128,128),c=i(40,90),h=new Float32Array(n*n),f=9,u=-9;for(let x=0;x<n;x++)for(let _=0;_<n;_++){let p=0;s.forEach((m,y)=>p+=m(_,x)*r[y]),h[x*n+_]=p,f=Math.min(f,p),u=Math.max(u,p)}for(let x=0;x<n;x++)for(let _=0;_<n;_++){let p=(x*n+_)*4;e[p]=(h[x*n+_]-f)/(u-f)*255,e[p+1]=(a(_,x)*.55+o(_,x)*.45)*255,e[p+2]=(t()*.45+l(_,x)*.3+c(_,x)*.25)*255,e[p+3]=t()*255}let d=new Ws(e,n,n,An);return d.wrapS=d.wrapT=Os,d.magFilter=We,d.minFilter=Zn,d.generateMipmaps=!0,d.needsUpdate=!0,d}var Pe=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255],$r=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Zr=(n,t,e=1)=>[n[0]+t[0]*e,n[1]+t[1]*e,n[2]+t[2]*e],hl=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],rh=n=>Math.hypot(...n)||1e-9,tr=n=>{let t=rh(n);return[n[0]/t,n[1]/t,n[2]/t]};var hs=class n{constructor(t=1){this.R=Ti(t),this.flat=this.buf(),this.round=this.buf(),this.lines=[],this.delay=0,this.zb=0,this.rank=1,this.jit=.05,this.dark=0,this.chalk=0}buf(){return{p:[],n:[],c:[],k:[],u:[]}}j(t,e=this.jit){return t+(this.R()-.5)*2*e}with(t,e){let i={};for(let s in t)i[s]=this[s],this[s]=t[s];return e(),Object.assign(this,i),this}vert(t,e,i,s,r,a,o){t.p.push(...e),t.n.push(...i),t.c.push(...s),t.k.push(this.delayAt?this.delayAt(e):this.delay,this.zb,r,a),t.u.push(...o||[-1,-1])}tri(t,e,i,s,r={}){let a=r.n||tr(hl($r(e,t),$r(i,t))),o=l=>(r.dark?Array.isArray(r.dark)?r.dark[l]:r.dark:0)+this.dark;[t,e,i].forEach((l,c)=>this.vert(this.flat,l,a,s,o(c),r.win||0,r.uv&&r.uv[c]))}quad(t,e,i,s,r,a={}){let o=a.dark,l=a.uv&&(a.uv.length===4&&typeof a.uv[0]=="number"?[[a.uv[0],a.uv[1]],[a.uv[2],a.uv[1]],[a.uv[2],a.uv[3]],[a.uv[0],a.uv[3]]]:a.uv),c=Array.isArray(o)?o:[o||0,o||0,o||0,o||0];this.tri(t,e,i,r,{...a,dark:[c[0],c[1],c[2]],uv:l&&[l[0],l[1],l[2]]}),this.tri(t,i,s,r,{...a,dark:[c[0],c[2],c[3]],uv:l&&[l[0],l[2],l[3]]})}line(t,e=2,i={}){this.lines.push({pts:t,w:e,dl:this.delayAt?t.map(this.delayAt):null,delay:this.delay,zb:this.zb,chalk:i.chalk??this.chalk,rank:i.rank??this.rank})}loop(t,e,i){this.line([...t,t[0]],e,i)}box(t,e,i,s,r,a,o,l={}){let c=l.top??1,h=l.lean??0,f=l.jit??this.jit,u=[];for(let m of[0,1])for(let[y,T]of[[-1,1],[1,1],[1,-1],[-1,-1]]){let E=m?c:1;u.push([this.j(t+y*s/2*E+m*h,f),e+m*r+(m?this.j(0,f):0),this.j(i+T*a/2*E,f)])}if(l.rot){let m=Math.cos(l.rot),y=Math.sin(l.rot);u.forEach(T=>{let E=T[0]-t,C=T[2]-i;T[0]=t+E*m+C*y,T[2]=i-E*y+C*m})}let d=l.cols||{},x=l.lw??2.4,_=l.dark||0,p=l.grime??0;if(this.quad(u[0],u[1],u[5],u[4],d.f||o,{dark:[_+p,_+p,_,_],uv:l.uvF}),this.quad(u[1],u[2],u[6],u[5],d.r||o,{dark:[_+p,_+p,_,_],uv:l.uvR}),this.quad(u[3],u[0],u[4],u[7],d.l||o,{dark:[_+p,_+p,_,_],uv:l.uvL}),this.quad(u[2],u[3],u[7],u[6],d.b||o,{dark:_}),l.noTop||this.quad(u[4],u[5],u[6],u[7],d.t||o,{dark:_,uv:l.uvT}),l.noBottom||this.quad(u[3],u[2],u[1],u[0],d.b||o,{dark:_+.3}),x){let m=l.edges||"all";this.loop([u[0],u[1],u[5],u[4]],x),this.line([u[5],u[6],u[7],u[4]],x*.85),this.line([u[1],u[2],u[6]],x*.85),this.line([u[0],u[3],u[7]],x*.7),this.line([u[2],u[3]],x*.6)}return u}poly(t,e,i={}){let s=i.uv;for(let r=1;r<t.length-1;r++)this.tri(t[0],t[r],t[r+1],e,{...i,uv:s&&[s[0],s[r],s[r+1]]});i.lw&&this.loop(t,i.lw)}prism(t,e,i,s,r={}){let a=r.jit??this.jit,o=t.map(([h,f])=>[this.j(h,a),this.j(f,a),i]),l=o.map(h=>[this.j(h[0],a*.5),h[1],e]);this.poly(o,s,{uv:r.uv}),this.poly([...l].reverse(),r.back||s),o.forEach((h,f)=>{let u=(f+1)%o.length;this.quad(l[f],l[u],o[u],h,r.sides&&r.sides[f]||r.side||s,{dark:r.sideDark||0})});let c=r.lw??2.4;return c&&(this.loop(o,c),this.loop(l,c*.7),o.forEach((h,f)=>this.line([h,l[f]],c*.8))),[o,l]}panel(t,e,i,s,r,a,o={}){let l=o.jit??this.jit*.7,c=tr(hl(e,i)),h=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,u])=>Zr(Zr(Zr(t,e,this.j(f*s/2,l)),i,this.j(u*r/2,l)),c,o.off??.02));return this.quad(h[0],h[1],h[2],h[3],a,{win:o.win,uv:o.uv,dark:o.dark}),o.lw!==0&&this.loop(h,o.lw??2),h}lathe(t,e,i,s,r,a,o={}){let l=o.hull===!1?this.flat:this.round,c=o.sx??1,h=o.sz??1,f=o.m,u=(_,p,m)=>{let y=[_*Math.cos(m)*c,p,_*Math.sin(m)*h];return f&&(y=f(y)),[y[0]+t,y[1]+e,y[2]+i]},d=s.map((_,p)=>{let m=s[Math.max(0,p-1)],y=s[Math.min(s.length-1,p+1)];return tr([y[1]-m[1],-(y[0]-m[0]),0])}),x=(_,p)=>{let m=[d[_][0]*Math.cos(p),d[_][1],d[_][0]*Math.sin(p)];return f&&(m=f(m)),tr(m)};for(let _=0;_<s.length-1;_++)for(let p=0;p<r;p++){let m=p/r*6.283185,y=(p+1)/r*6.283185,[T,E]=s[_],[C,S]=s[_+1],g=u(T,E,m),b=u(T,E,y),D=u(C,S,y),I=u(C,S,m),B=o.colAt?o.colAt(_,p):a,W=(o.dark||0)+this.dark,N=o.flip,V=[[g,x(_,m)],[I,x(_+1,m)],[D,x(_+1,y)],[g,x(_,m)],[D,x(_+1,y)],[b,x(_,y)]];(N?[0,2,1,3,5,4]:[0,1,2,3,4,5]).forEach(j=>{let H=V[j],et=N?H[1].map(q=>-q):H[1];this.vert(l,H[0],et,B,W,o.win||0)})}(o.rings||[]).forEach(([_,p])=>{let m=[],y=this.R()*6;for(let T=0;T<=22;T++)m.push(u(s[_][0],s[_][1],y+T/22*6.6));this.line(m,p)})}ball(t,e,i,s,r,a={}){let o=a.n||7,l=[];for(let c=0;c<=o;c++){let h=-Math.PI/2+c/o*Math.PI;l.push([Math.cos(h)*s,Math.sin(h)*s*(a.sy??1)])}this.lathe(t,e,i,l,a.seg||12,r,a)}tube(t,e,i,s={}){let r=s.seg||7,a=s.hull===!1?this.flat:this.round,o=[],l=[0,0,1];t.forEach((c,h)=>{let f=tr($r(t[Math.min(h+1,t.length-1)],t[Math.max(h-1,0)]));Math.abs(f[2])>.9&&(l=[0,1,0]);let u=tr(hl(f,l)),d=hl(u,f),x=[],_=Array.isArray(e)?e[0]+(e[1]-e[0])*h/(t.length-1):e;for(let p=0;p<r;p++){let m=p/r*6.283185,y=Zr([u[0]*Math.cos(m),u[1]*Math.cos(m),u[2]*Math.cos(m)],d,Math.sin(m));x.push([Zr(c,y,_),y])}o.push(x)});for(let c=0;c<o.length-1;c++)for(let h=0;h<r;h++){let f=(h+1)%r,u=o[c][h],d=o[c][f],x=o[c+1][f],_=o[c+1][h];[u,x,d,u,_,x].forEach(p=>this.vert(a,p[0],p[1],i,(s.dark||0)+this.dark,0))}}geometry(t){let e=this[t],i=new qn,s=(r,a)=>new Mn(new Float32Array(r),a);return i.setAttribute("position",s(e.p,3)),i.setAttribute("normal",s(e.n,3)),i.setAttribute("color",s(e.c,3)),i.setAttribute("aK",s(e.k,4)),i.setAttribute("aUv",s(e.u,2)),i}merged(){let t=new n;for(let e of["p","n","c","k","u"])t.flat[e]=[...this.flat[e],...this.round[e]];return t.geometry("flat")}};function ah(n,{penSpeed:t=1,seg:e=7,order:i=!0}={}){let s=Ti(99),r=.36,a=.27,o=(S,g)=>[S[0]-r*S[2],S[1]-a*S[2]],l=n.map(S=>{let g=0,b=[0];for(let D=1;D<S.pts.length;D++)g+=rh($r(S.pts[D],S.pts[D-1])),b.push(g);return{...S,acc:b,total:Math.max(g,1e-4),seed:s()}});if(i){let S=[],g=[...new Set(l.map(D=>D.rank))].sort((D,I)=>D-I),b=[-14,0];for(let D of g){let I=l.filter(B=>B.rank===D);for(;I.length;){let B=0,W=1e9,N=!1;I.forEach((X,j)=>{let H=o(X.pts[0]),et=o(X.pts[X.pts.length-1]),q=Math.hypot(H[0]-b[0],H[1]-b[1]),it=Math.hypot(et[0]-b[0],et[1]-b[1]);q<W&&(W=q,B=j,N=!1),it<W&&(W=it,B=j,N=!0)});let V=I.splice(B,1)[0];if(N){V.pts=[...V.pts].reverse(),V.dl=V.dl&&[...V.dl].reverse();let X=[0],j=0;for(let H=1;H<V.pts.length;H++)j+=rh($r(V.pts[H],V.pts[H-1])),X.push(j);V.acc=X}b=o(V.pts[V.pts.length-1]),S.push(V)}}l=S}let c=S=>S<=0?1:S===1?3:S===2?9:20,h=0,f=[];l.forEach(S=>{let g=Math.pow(S.total,.75)+.12;f.push([h,h+g]),h+=g/c(S.rank)});let u=Math.max(...f.map(S=>S[1])),d=[],x=[],_=[],p=[],m=[];l.forEach((S,g)=>{for(let b=0;b<S.pts.length-1;b++)d.push(...S.pts[b]),x.push(...S.pts[b+1]),_.push(S.acc[b],S.acc[b+1],S.total,S.seed),p.push(S.w,S.dl?S.dl[b]:S.delay,S.zb,S.chalk),m.push(f[g][0]/u,f[g][1]/u,S.dl?S.dl[b+1]:S.delay)});let y=new Pr,T=[],E=[];for(let S=0;S<=e;S++)T.push(S/e,-1,0,S/e,1,0);for(let S=0;S<e;S++){let g=S*2;E.push(g,g+2,g+1,g+1,g+2,g+3)}y.setAttribute("position",new fn(T,3)),y.setIndex(E);let C=(S,g,b)=>y.setAttribute(S,new Er(new Float32Array(g),b));return C("iA",d,3),C("iB",x,3),C("iP",_,4),C("iQ",p,4),C("iT",m,3),y.instanceCount=d.length/3,y.boundingSphere=new Bi(new G,1e5),y}var Tt={ink:Pe(1774112),paper:Pe(15984332),wood:Pe(14263401),woodD:Pe(12157260),wall:Pe(12160889),wallD:Pe(10121311),metal:Pe(14209218),metalD:Pe(11050898),black:Pe(4865865),blackD:Pe(3353141),key:Pe(6049883),keyL:Pe(15326402),keyR:Pe(14249034),kraft:Pe(13477491),sheet:Pe(16182488),sheet2:Pe(15194298),note:Pe(15912803),note2:Pe(15706507),mug:Pe(13195326),green:Pe(6192227),tape:Pe(15453068),brass:Pe(14263361)};Tt.tape=Pe(15520147);var us=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)};var $x=n=>3.4*Math.sin(n*.83)+2.1*Math.sin(n*2.31+1.2)+1.1*Math.sin(n*5.7+.4);function Jr(n,t=1){let e=Math.floor(n*6),i=c=>{let h=c/6,f=us(c)<.1?(us(c+900)-.5)*7:0;return Math.round((2561.4+t*($x(h)*.55+(us(c*3+1)-.5)*1.7+f))*100)/100},s=i(e),r=i(e-1),a=c=>{let h=1+Math.floor(us(c*7.7)*4),f=Math.floor((e+c*3)/h),u=Math.pow(us(f*1.7+c*31),2.1),d=Math.pow(us((f-1)*1.7+c*31),2.1),x=((e+c*3)%h+1)/h;return{q:u,w:d+(u-d)*x,hot:(e+c*3)%h===0&&Math.abs(u-d)>.22}},o=s,l=s;for(let c=0;c<40;c++){let h=i(e-c);o=Math.max(o,h),l=Math.min(l,h)}return{k:e,p:s,up:s>=r,row:a,hi:o,lo:l,pct:-24.87+(s-2561.4)/34.1,buy:.5+.28*Math.sin(n*1.1)+.12*(us(Math.floor(e/2))-.5)}}var wi=n=>n.toFixed(2).replace(/^(\d)(\d{3})/,"$1,$2");var oh=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")},pn='Serif,"Songti SC","Noto Serif SC",serif',Jx='UI,"PingFang SC","Helvetica Neue",sans-serif',nr='"SF Mono",Menlo,Consolas,monospace',Kr="#2fc27a",jr="#f0505a",er=(n,t,e,i)=>{n.lineWidth=i,n.lineCap=n.lineJoin="round",n.beginPath(),e.forEach(([s,r],a)=>{let o=(t()-.5)*i*.9,l=(t()-.5)*i*.9;a?n.lineTo(s+o,r+l):n.moveTo(s+o,r+l)}),n.stroke()};function Xi(n,t,e=0){let i=Ti(t),s=[],r=0,a=0;for(let o=0;o<n;o++){let l=e&&o>n*e,c=i()<.13?2.4:1;a=a*.32+(i()-.5)*3*c-(l?.95:0)+(l&&i()<.22?2.6:0);let h=r;r+=a,s.push([h,r,Math.max(h,r)+i()*i()*2.6,Math.min(h,r)-i()*i()*2.8])}return s}function qi(n,t,e,i,s,r,a,o,l=.62,c){let h=1e9,f=-1e9;r.forEach(x=>{h=Math.min(h,x[3]),f=Math.max(f,x[2])}),c&&([h,f]=c);let u=i/r.length,d=x=>e+s-(x-h)/(f-h)*s;return r.forEach((x,_)=>{let p=x[1]>=x[0]?a:o,m=t+_*u+u/2;n.fillStyle=p,n.fillRect(m-u*.06-.6,d(x[2]),u*.12+1.2,d(x[3])-d(x[2]));let y=d(Math.max(x[0],x[1])),T=d(Math.min(x[0],x[1]));n.fillRect(m-u*l/2,y,u*l,Math.max(2,T-y))}),d}var Le=(n,t,e,i,s,r,a="left",o=600,l=Jx)=>{n.font=`${o} ${s}px ${l}`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(t,e,i)},ul=Xi(45,12,.55),Kx=ul[44][1],jx=[Math.min(...ul.map(n=>n[3]))-4,Math.max(...ul.map(n=>n[2]))+1],Ff=Xi(23,31),Of=Xi(23,44,.3),Qx=(()=>{let n=Ti(5);return Array.from({length:46},(t,e)=>20+n()*90+(e>26?50:0))})();function lh(n,t){let s=t.up?Kr:jr;n.fillStyle="#17131d",n.fillRect(0,0,1080,1920);let r=o=>{n.fillStyle="#3a3240",n.fillRect(0,o,1080,3)},a=(o,l)=>[o,o+(t.p-2561.4)*l,o+(t.hi-2561.4)*l+.2,o+(t.lo-2561.4)*l-.2];Le(n,"ETH / USDT",40,84,54,"#f3e6cc","left",800),Le(n,wi(t.p),1040,88,66,s,"right",800,nr),Le(n,"15 \u5206",400,82,34,"#a4968f"),r(120),n.strokeStyle="#2c2532",n.lineWidth=2;for(let o=1;o<6;o++)n.beginPath(),n.moveTo(0,120+o*130),n.lineTo(1080,120+o*130),n.stroke();{let o=ul.concat([a(Kx,.5)]),l=qi(n,20,160,1e3,560,o,Kr,jr,.62,jx)(o[45][1]);n.strokeStyle=s,n.setLineDash([10,10]),n.lineWidth=3,n.beginPath(),n.moveTo(0,l),n.lineTo(1080,l),n.stroke(),n.setLineDash([])}r(770),Qx.forEach((o,l)=>{let c=l===45?40+120*t.row(77).w:o;n.fillStyle=l%3?"#8d3c49":"#2b6f54",n.fillRect(24+l*21.7,930-c,14,c)}),r(940);for(let o=0;o<9;o++){let l=1e3+o*48,c=t.row(40+o),h=t.row(60+o);n.fillStyle=c.hot?"#7c3040":"#4a2430",n.fillRect(1080/2-20-c.w*480,l-36,c.w*480,42),Le(n,wi(t.p+(9-o)*.35),40,l,34,jr,"left",700,nr),Le(n,(c.q*90+2).toFixed(2),1080/2-36,l,34,c.hot?"#fff":"#d8c9b8","right",500,nr),n.fillStyle=h.hot?"#2f7355":"#1f4434",n.fillRect(1080/2+20,l-36,h.w*480,42),Le(n,wi(t.p-.3-o*.35),1080/2+36,l,34,Kr,"left",700,nr),Le(n,(h.q*90+2).toFixed(2),1040,l,34,h.hot?"#fff":"#d8c9b8","right",500,nr)}return r(1446),qi(n,20,1480,500,380,Ff.concat([a(Ff[22][1],.4)]),Kr,jr),n.fillStyle="#3a3240",n.fillRect(1080/2,1446,3,480),qi(n,560,1480,500,380,Of.concat([a(Of[22][1],.5)]),Kr,jr),n.canvas}function zf(){let e=oh(2048,2900),i=Ti(9),s={},r="#2a1c26",a=(c,h,f,u,d,x,_)=>{e.save(),e.beginPath(),e.rect(h,f,u,d),e.clip(),e.translate(h,f),x&&(e.fillStyle=x,e.fillRect(0,0,u,d)),_(u,d),e.restore(),s[c]=[(h+3)/2048,1-(f+d-3)/2900,(h+u-3)/2048,1-(f+3)/2900]},o=(c,h,f,u,d,x=7)=>{e.strokeStyle=r;for(let _=0;_<u;_++)er(e,i,[[c,h+_*d],[c+f*.5,h+_*d],[c+f*(_===u-1?.55:.94+i()*.06),h+_*d]],x)};a("rep",0,0,700,980,null,(c,h)=>{Le(e,"\u52A0\u5BC6\u8D44\u4EA7",60,120,58,r,"left",900,pn),Le(e,"\u65E5\u62A5",60,196,58,r,"left",900,pn),e.fillStyle=r,e.fillRect(60,226,c-120,9),Le(e,"\u5230\u5E95",60,372,118,r,"left",900,pn),Le(e,"\u4E70\u4E0D\u4E70\uFF1F",60,500,118,r,"left",900,pn),qi(e,60,560,580,210,Xi(26,71,.5),"#8b6b52",r),o(60,830,580,4,36)}),a("rep2",700,0,700,980,null,c=>{o(60,90,580,6,38),qi(e,60,340,580,260,Xi(20,8),"#8b6b52",r),e.strokeStyle="#d2452e",e.beginPath(),e.lineWidth=12,e.ellipse(430,450,130,100,-.2,0,6.6),e.stroke(),Le(e,"\uFF1F",560,380,110,"#d2452e","left",900,pn),o(60,680,580,7,38)}),a("calc",1400,0,640,300,"#b9c39a",(c,h)=>Le(e,"200.00",c-34,222,178,"#2b2a22","right",700,nr)),a("note1",1400,300,320,320,null,()=>{Le(e,"\u5148\u7761",160,140,96,r,"center",900,pn),Le(e,"\u4E94\u5206\u949F",160,250,88,r,"center",900,pn)}),a("note2",1720,300,320,320,null,()=>{Le(e,"\u4E0D\u61C2",160,140,96,r,"center",900,pn),Le(e,"\u5C31\u4E0D\u52A8",160,250,88,r,"center",900,pn)}),a("note3",1400,620,320,320,null,()=>{e.strokeStyle=r,er(e,i,[[40,250],[100,170],[150,210],[270,60]],14),er(e,i,[[210,60],[270,60],[270,120]],14),Le(e,"\uFF1F",190,280,120,"#d2452e","left",900,pn)}),a("page",0,980,640,900,null,c=>{e.strokeStyle="#b79a7c";for(let h=0;h<17;h++)er(e,i,[[30,90+h*48],[c-30,90+h*48]],3);Le(e,"\u4E09\u4E2A\u4E00\u8D77\u5F00\u4F1A",50,130,62,r,"left",900,pn),Le(e,"\u4E24\u4E2A\u4EE5\u4E0A\u540C\u610F\u624D\u4E0B\u5355",50,226,54,r,"left",900,pn),Le(e,"\u62FF\u4E0D\u51C6\uFF1A\u4EC0\u4E48\u90FD\u4E0D\u505A",50,322,54,"#d2452e","left",900,pn),e.strokeStyle=r;for(let[h,f]of[[130,480],[320,480],[510,480]])e.lineWidth=9,e.beginPath(),e.ellipse(h,f,62,50,.1,0,6.6),e.stroke(),er(e,i,[[h,f+54],[320,660]],7);e.beginPath(),e.rect(210,662,220,100),e.lineWidth=10,e.stroke(),Le(e,"\u7B49\u7B49",320,736,62,r,"center",900,pn)}),a("page2",640,980,640,900,null,c=>{e.strokeStyle="#b79a7c";for(let h=0;h<17;h++)er(e,i,[[30,90+h*48],[c-30,90+h*48]],3);o(50,130,480,5,48,6),qi(e,60,400,500,260,Xi(14,19,.4),r,r),o(50,740,400,2,48,6)}),a("win",1280,980,768,900,"#3b2c4a",(c,h)=>{let f=Ti(3);e.fillStyle="#f3e6cc",e.beginPath(),e.arc(560,190,74,0,7),e.fill(),e.fillStyle="#3b2c4a",e.beginPath(),e.arc(594,170,68,0,7),e.fill();for(let u=0;u<2;u++){let d=-20;for(;d<c;){let x=60+f()*90,_=180+f()*330-u*90;e.fillStyle=u?"#1f1629":"#2c2039",e.fillRect(d,h-_,x,_);for(let p=0;p<9;p++)f()<.22&&(e.fillStyle="#e9b95c",e.fillRect(d+12+(f()*(x-34)|0),h-_+20+(f()*(_-40)|0),13,18));d+=x+5}}});let l=1900;for(let[c,h,f]of[["l","#efe6d6",hh],["d","#2a1c26",uh]])f.forEach((u,d)=>{let x=0;u.forEach(([_,p],m)=>{let y=Math.round(p*92);_&&a(c+d+","+m,x,l,y,80,null,(T,E)=>{e.fillStyle=h,e.textBaseline="middle";let C=(g,b=500)=>e.font=`${b} ${g}px "Helvetica Neue",Arial,sans-serif`,S=(g,b,D,I="center")=>{e.textAlign=I,e.fillText(g,b,D)};if(_.length===1)C(48),S(_,T/2,E/2+3);else if(_[1]==="/")C(32),S(_[0],T/2,23),S(_[2],T/2,58);else if(/^F\d/.test(_))C(27),S(_,T/2,E/2+2);else if(_==="touch")e.lineWidth=3,e.strokeStyle=h,e.globalAlpha=.5,e.beginPath(),e.arc(T/2,E/2,25,0,7),e.stroke(),e.globalAlpha=1;else if(Bf[_])C(26),S(Bf[_],T-16,22,"right"),C(_==="command"?19:20),S(_,T/2,60);else{let g=m>4;C(23),S(_,g?T-14:14,58,g?"right":"left")}}),x+=y}),l+=82});return{canvas:e.canvas,box:s}}var Bf={control:"\u2303",option:"\u2325",command:"\u2318"},ch=n=>[...n].map(t=>[t,1]),kf=["~/`",...[..."!@#$%^&*()"].map((n,t)=>n+"/"+(t+1)%10),"_/-","+/="].map(n=>[n,1]),Gf=n=>[["tab",1.5],...ch("QWERTYUIOP"),["{/[",1],["}/]",1],["|/\\",n]],Vf=(n,t)=>[["caps lock",n],...ch("ASDFGHJKL"),[":/;",1],[`"/'`,1],["return",t]],Hf=(n,t)=>[["shift",n],...ch("ZXCVBNM"),["</,",1],[">/.",1],["?//",1],["shift",t]],hh=[[["esc",1.5],...Array.from({length:12},(n,t)=>["F"+(t+1),1]),["touch",1]],[...kf,["delete",1.5]],Gf(1),Vf(1.75,1.75),Hf(2.25,2.25),[["fn",1],["control",1],["option",1],["command",1.25],["",5],["command",1.25],["option",1],["\u25C0",1],["\u25B2",1],["\u25B6",1]]],uh=[[["esc",1],...kf.slice(1),["delete",2]],Gf(1.5),Vf(1.75,2.25),Hf(2.25,2.75),[["control",1.25],["option",1.25],["command",1.25],["",6.25],["command",1.25],["option",1.25],["fn",1.25],["control",1.25]]];var t_=(n,t)=>{let e=parseInt(n.slice(1),16);return`rgb(${[16,8,0].map(i=>Math.round((e>>i&255)*t)).join()})`};function Wf(n,t,e={}){let i=[...n],s=230,r=i.map((u,d)=>s*(e.grow?.62+.5*d/Math.max(1,i.length-1):1)*(/[，、。…]/.test(u)?.8:1)),a=r.map((u,d)=>u*(e.v?1.04:/[，、。！？]/.test(i[d])?.62:/[A-Za-z]/.test(i[d])?.66:1)),o=a.reduce((u,d)=>u+d,0),l=e.v?520:o+190,c=e.v?o+170:360,h=oh(l,c);h.translate(l/2,c/2),h.transform(1,e.v?0:-.16,e.v?-.1:-.18,1,0,0),h.textAlign="center",h.textBaseline="middle",h.lineJoin="round",h.miterLimit=3;let f=u=>{let d=-o/2;i.forEach((x,_)=>{let p=d+a[_]/2;d+=a[_],h.font=`900 ${r[_]}px UI,"PingFang SC","Heiti SC",sans-serif`;let m=Math.sin(_*2.7+1)*13;e.v?u(x,m,p,r[_]):u(x,p,m*.6+8,r[_])})};for(let[u,d,x,_]of[[.36,"#fffaf0",0,0],[.205,"#1b1220",11,13],[.205,"#1b1220",0,0]])h.strokeStyle=d,f((p,m,y,T)=>{h.lineWidth=u*T,h.strokeText(p,m+x,y+_)});return h.fillStyle=t,f((u,d,x)=>h.fillText(u,d,x)),f((u,d,x,_)=>{h.save(),h.beginPath(),h.moveTo(d-_,x+_*.2),h.lineTo(d+_,x-_*.1),h.lineTo(d+_,x+_),h.lineTo(d-_,x+_),h.clip(),h.fillStyle=t_(t,.74),h.fillText(u,d,x),h.restore()}),h.canvas}function Xf(n,t){let e=oh(900,230);e.font='900 118px UI,"PingFang SC",sans-serif';let i=e.measureText(n).width+170;e.translate((900-i)/2,34);let s=(r,a)=>{e.fillStyle=a,e.beginPath(),e.moveTo(34-r,-r),e.lineTo(i+r*1.3,-r),e.lineTo(i-34+r,150+r),e.lineTo(-r*1.3,150+r),e.fill()};return e.save(),e.translate(12,14),s(0,"rgba(27,18,32,.6)"),e.restore(),s(13,"#fffaf0"),s(0,"#1b1220"),e.fillStyle=t,e.beginPath(),e.moveTo(34,0),e.lineTo(66,0),e.lineTo(32,150),e.lineTo(0,150),e.fill(),e.fillStyle="#fffaf0",e.textBaseline="middle",e.textAlign="center",e.fillText(n,i/2+18,82),e.canvas}var Te=(n,t,e,i=0,s=0,r=0)=>new pe().compose(new G(n,t,e),new Nn().setFromEuler(new Un(s,i,r,"YXZ")),new G(1,1,1));hs.prototype.at=function(n,t){let e=this.flat.p.length,i=this.round.p.length,s=this.lines.length;t();let r=new G,a=new kt().setFromMatrix4(n);for(let[o,l]of[[this.flat,e],[this.round,i]])for(let c=l;c<o.p.length;c+=3)r.set(o.p[c],o.p[c+1],o.p[c+2]).applyMatrix4(n),o.p[c]=r.x,o.p[c+1]=r.y,o.p[c+2]=r.z,r.set(o.n[c],o.n[c+1],o.n[c+2]).applyMatrix3(a),o.n[c]=r.x,o.n[c+1]=r.y,o.n[c+2]=r.z;for(let o=s;o<this.lines.length;o++)this.lines[o].pts=this.lines[o].pts.map(l=>(r.set(...l).applyMatrix4(n),[r.x,r.y,r.z]));return this};hs.prototype.slab=function(n,t,e,i,s,r,a={}){let o=[];for(let[f,u,d]of[[n/2-i,t/2-i,0],[-n/2+i,t/2-i,90],[-n/2+i,-t/2+i,180],[n/2-i,-t/2+i,270]])for(let x=0;x<=5;x++){let _=(d+18*x)*Math.PI/180;o.push([f+i*Math.cos(_),u+i*Math.sin(_)])}let l=o.map(([f,u])=>[f,s+e,u]),c=o.map(([f,u])=>[f,s,u]);this.poly([...l].reverse(),a.top||r,{dark:a.dark}),o.forEach((f,u)=>{let d=(u+1)%o.length;this.quad(c[d],c[u],l[u],l[d],r,{dark:a.sd??.1})});let h=a.lw??2.2;h&&(this.loop(l,h),e>.12&&this.loop(c,h*.8))};var qf=(n,t,e,i,s,r,a={})=>{let o=a.c??.25,l=[[-t/2,i,e/2],[t/2,i+(a.r||0),e/2-.02],[t/2,i+o*.3,-e/2],[-t/2,i,-e/2]];n.quad(...l,s,{uv:r}),n.loop(l,a.lw??1.7)},ze={x:-2.2,z:-1.6,ry:.1,tilt:.3,w:10.6,d:7.3,sw:9.9,sh:6.19,h:.34},fe={x:1.1,z:6.4,ry:-.1,w:3.7,l:7.7,h:.34},On={x:9.6,z:-5.6,ry:-.3,w:6.9,h:12.1,y:2.2},fl=()=>Te(ze.x,0,ze.z,ze.ry),Qr=()=>fl().multiply(Te(0,ze.h,-ze.d/2,0,-ze.tilt)),ta=()=>Te(fe.x,0,fe.z,fe.ry),fh=()=>Te(On.x,On.y,On.z,On.ry,-.03),ir=[];function Yf(n){ir.length=0;let t=new hs(4);t.jit=.035;let e=t.R,i=-27,s=27,r=-10.5,a=14,o=r;[4.2,3.6,4.4,3.9,4.3,4.1].forEach((f,u)=>{let d=Math.min(o+f,a),x=u%2?Tt.wood:Tt.wood.map((_,p)=>_*(.95-p*.01));t.quad([i,0,d],[s,0,d],[s,0,o],[i,0,o],x),t.line([[i,0,d],[-9,0,d+.03],[6,0,d-.03],[s,0,d]],2.2);for(let _=0;_<9;_++){let p=i+e()*48,m=2+e()*7,y=o+.4+e()*(f-.8);t.line([[p,0,y],[p+m*.4,0,y+(e()-.5)*.3],[p+m,0,y+(e()-.5)*.2]],.7+e()*.7)}o=d});for(let[f,u]of[[-15,3.4],[15.5,9.6],[4.8,-8]])for(let d=.22;d<.8;d+=.2)t.line(Array.from({length:13},(x,_)=>[f+Math.cos(_/12*6.4)*d*1.9,0,u+Math.sin(_/12*6.4)*d*.8]),.9);t.box(0,-1.2,a+.02,54,1.2,.1,Tt.woodD,{lw:2.4});let c=r-.1;t.quad([-40,-1,c],[40,-1,c],[40,30,c],[-40,30,c],Tt.wall,{dark:-.6}),t.line([[-40,0,c+.1],[40,0,c+.1]],2.6),t.at(Te(-15.5,5.2,c+.1),()=>{let f=n.win;t.quad([-4.6,0,.1],[4.6,0,.1],[4.6,10.6,.1],[-4.6,10.6,.1],Tt.blackD,{uv:f,win:1});for(let[u,d,x,_]of[[0,-.5,10.4,.55],[0,10.6,10.2,.5],[-4.85,0,.5,10.6],[4.85,0,.5,10.6],[0,0,.32,10.6],[0,5.6,9.4,.3]])t.box(u,d,.3,x,_,.4,Tt.wallD,{lw:1.9})});let h=(f,u,d,x,_,p,m)=>t.at(Te(f,u,c+.16,0,0,m),()=>{t.panel([0,0,0],[1,0,0],[0,1,0],d,x,p,{uv:n[_],lw:1.8,dark:-.6}),t.ball(0,x/2-.22,.12,.14,Tt.mug,{n:4,seg:8})});h(-6.2,11.2,3.5,4.9,"rep2",Tt.sheet2,.04),h(-1.9,12,3.2,4.4,"page",Tt.sheet,-.05),h(2,11.4,1.9,1.9,"note3",Tt.note,.08),h(1.7,13.8,1.8,1.8,"note2",Tt.note2,-.06),h(5,12.6,3.3,4.6,"page2",Tt.sheet2,.03),t.line([[-6.2,13.5,c+.4],[-3.8,12.9,c+.4],[-1.9,14,c+.4]],1.6),t.line([[-1.9,14,c+.4],[1.4,13.2,c+.4],[5,14.7,c+.4]],1.6),t.at(fl(),()=>{let f=ze.h;t.slab(ze.w,ze.d,f-.06,.5,.06,Tt.metal,{lw:2.6}),t.quad([-4.75,f+.01,-0],[4.75,f+.01,-0],[4.75,f+.01,-3],[-4.75,f+.01,-3],Tt.blackD),hh.forEach((u,d)=>{let x=-4.65,_=9.3/14.5;u.forEach(([p,m],y)=>{let T=m*_,E=-2.72+d*.52,C=x+T/2;x+=T;let S=(g,b,D)=>{ir.push([ir.length+1,C,E+g,p]),t.with({delay:ir.length},()=>t.box(C,f,E+g,T-.09,.11,b,Tt.key,{lw:.9,jit:.01,noBottom:1,uvT:D}))};p==="\u25B2"?(S(-.115,.19),S(.115,.19)):S(0,.42,p?n["l"+d+","+y]:void 0)})}),t.at(Te(0,0,1.9),()=>t.slab(4.1,2.6,.02,.2,f,Tt.metalD,{lw:1.3,dark:0}))}),t.at(Qr(),()=>{let f=ze.w,u=7;t.at(Te(0,0,0,0,Math.PI/2),()=>0),t.box(0,0,-.13,f,u,.2,Tt.metal,{lw:2.8}),t.quad([-f/2+.1,.1,0],[f/2-.1,.1,0],[f/2-.1,u-.1,0],[-f/2+.1,u-.1,0],Tt.blackD),t.at(Te(4,7.35,.1,0,0,.05),()=>t.panel([0,0,0],[1,0,0],[0,1,0],1.7,1.7,Tt.note,{uv:n.note1,lw:1.7,dark:-.6}))}),t.at(Te(On.x,0,On.z,On.ry),()=>{t.slab(5.4,3.8,.22,.5,0,Tt.blackD),t.box(0,.2,-.9,1.1,7,.5,Tt.black)}),t.at(fh(),()=>{t.box(0,0,-.25,On.w+.5,On.h+.5,.45,Tt.blackD,{lw:3}),t.box(0,3,-.8,3,4,.7,Tt.black),t.at(Te(-2.4,.4,.06,0,0,-.06),()=>t.panel([0,-.7,0],[1,0,0],[0,1,0],1.6,1.6,Tt.note2,{uv:n.note2,lw:1.6,dark:-.6})),t.at(Te(-.3,.3,.08,0,0,.07),()=>t.panel([0,-.6,0],[1,0,0],[0,1,0],1.55,1.55,Tt.note,{uv:n.note3,lw:1.6,dark:-.6}))}),t.at(Te(-11.3,0,-6.6,.5),()=>{t.lathe(0,0,0,[[0,0],[1.7,0],[1.75,.3],[1.5,.5],[0,.55]],26,Tt.green,{rings:[[3,1.6]]}),t.tube([[0,.4,0],[-1.5,6,-.2]],.16,Tt.brass),t.ball(-1.5,6,-.2,.36,Tt.brass,{seg:12}),t.tube([[-1.5,6,-.2],[2.9,11.6,.5]],.16,Tt.brass),t.ball(2.9,11.6,.5,.32,Tt.brass,{seg:12});let f=Te(3.4,11.2,.7,0,.28,.55);t.at(f,()=>{t.lathe(0,0,0,[[.5,.5],[.75,.2],[1.2,-.5],[2,-1.7]],30,Tt.green,{rings:[[3,2.6]]}),t.lathe(0,0,0,[[1.95,-1.66],[1.1,-.4],[0,.1]],30,Tt.paper,{hull:!1,flip:!1,win:1}),t.ball(0,-1,0,.62,Tt.paper,{seg:14})})}),t.at(Te(-14.6,0,1.6,.2),()=>{let f=0;for(let u=0;u<8;u++){let d=.16+e()*.34,x=(e()-.5)*.26,_=(e()-.5)*.7,p=(e()-.5)*.6,m=[Tt.sheet,Tt.sheet2,Tt.kraft,Tt.sheet][u%4];t.at(Te(_,f,p,x),()=>{t.box(0,0,0,6.4,d,8.8,m,{lw:2});for(let y=1;y<d/.11;y++)t.line([[-3.2,y*.11,4.42],[3.2,y*.11+(e()-.5)*.03,4.42]],.7);for(let y=0;y<2;y++)if(e()<.75){let T=-3+e()*6;t.quad([3.1,d*.6,T+.3],[3.1+.7,d*.6,T+.3],[3.1+.7,d*.6,T-.3],[3.1,d*.6,T-.3],[Tt.note,Tt.note2,Tt.mug][y+u&1?0:2]),t.loop([[3.1,d*.6,T+.3],[3.8,d*.6,T+.3],[3.8,d*.6,T-.3],[3.1,d*.6,T-.3]],1.2)}}),f+=d}t.at(Te(.1,f+.03,0,-.07),()=>qf(t,6.3,8.7,0,Tt.sheet,n.rep,{c:.9}))}),t.at(Te(-6.6,0,8,.2),()=>{t.box(0,0,0,10.4,.12,7.2,Tt.mug,{lw:2});for(let f of[-1,1]){let x=n[f<0?"page":"page2"],_=p=>.16+.42*Math.sin(Math.min(1,p*1.25)*2.4)*(1-p*.45);for(let p=0;p<6;p++){let m=p/6,y=(p+1)/6,T=B=>f*B*5,E=f<0?1-y:m,C=f<0?1-m:y,S=f<0?T(y):T(m),g=f<0?T(m):T(y),b=f<0?_(y):_(m),D=f<0?_(m):_(y),I=B=>x[0]+(x[2]-x[0])*B;t.quad([S,b,3.4],[g,D,3.4],[g,D,-3.4],[S,b,-3.4],Tt.sheet,{uv:[I(E),x[1],I(C),x[3]]})}for(let p of[3.4,-3.4])t.line(Array.from({length:7},(m,y)=>[f*y/6*5,_(y/6),p]),2);t.line([[f*5,_(1),3.4],[f*5,_(1),-3.4]],2)}t.line([[0,.17,3.4],[0,.17,-3.4]],2.2),t.at(Te(2.4,.62,.6,.9),()=>{t.tube([[0,0,-2],[0,0,1.7]],.17,Tt.blackD),t.tube([[0,0,1.7],[0,0,2.3]],[.16,.02],Tt.brass),t.line([[.12,.16,-1.9],[.12,.16,-.6]],1.6)})}),t.at(Te(12.7,0,3.2,-.16),()=>{t.box(0,0,0,11,.62,4.3,Tt.black,{lw:2.6,cols:{t:Tt.blackD}}),uh.forEach((f,u)=>{let d=-5.25,x=10.5/f.reduce((_,p)=>_+p[1],0);f.forEach(([_,p],m)=>{let y=p*x,T=_.length>1&&_[1]!=="/";t.box(d+y/2,.62,-1.6+u*.8,y-.08,.42,.7,_==="esc"?Tt.keyR:T?Tt.kraft:Tt.keyL,{top:.8,lw:1.3,jit:.018,noBottom:1,uvT:_?n["d"+u+","+m]:void 0}),d+=y})}),t.tube([[-4.4,.3,-2.1],[-4.8,.16,-3.4],[-3.4,.14,-4.6],[-1,.14,-4.4],[.5,.14,-5.4]],.11,Tt.mug)}),t.at(Te(18.6,0,-.4,-.7),()=>{let f=Array.from({length:17},(u,d)=>{let x=d/16*Math.PI;return[Math.cos(x)*2.7,.75+Math.sin(x)*.5,-Math.sin(x)*3.6]});t.tube(f,.34,Tt.black,{seg:9});for(let u of[-1,1])t.at(Te(u*2.6,.95,.5,u*.25,0,u*1.15),()=>{t.lathe(0,0,0,[[0,.55],[1.1,.5],[1.35,.2],[1.35,-.1]],24,Tt.black,{rings:[[1,1.4]]}),t.lathe(0,0,0,[[1.3,-.1],[1.45,-.35],[1.2,-.7],[.7,-.72],[.6,-.4],[0,-.4]],24,Tt.blackD,{rings:[[3,1.2]]})})}),t.at(Te(9.3,0,10,.24),()=>{t.box(0,0,0,3.6,.5,5.6,Tt.kraft,{lw:2.4}),t.quad([-1.45,.53,-1.1],[1.45,.53,-1.1],[1.45,.53,-2.4],[-1.45,.53,-2.4],Tt.green,{uv:n.calc}),t.loop([[-1.45,.53,-1.1],[1.45,.53,-1.1],[1.45,.53,-2.4],[-1.45,.53,-2.4]],1.8);for(let f=0;f<4;f++)for(let u=0;u<4;u++)t.box(-1.2+f*.8,.5,-.45+u*.8,.58,.2,.55,f===3?Tt.keyR:Tt.keyL,{lw:1.3,jit:.015})}),t.at(Te(5.6,0,.6),()=>{t.lathe(0,0,0,[[0,0],[1.2,0],[1.3,.15],[1.36,2.6],[1.2,2.6],[1.18,2.1]],30,Tt.mug,{rings:[[3,2],[4,1.4]]}),t.lathe(0,0,0,[[1.2,2.1],[0,2.1]],30,Tt.blackD,{hull:!1});let f=Array.from({length:9},(u,d)=>{let x=-1.3+d/8*2.6;return[1.25+Math.cos(x)*.95,1.4+Math.sin(x)*.9,0]});t.tube(f,.2,Tt.mug)}),t.line(Array.from({length:24},(f,u)=>[3+Math.cos(u/22*6)*1.25,0,1.9+Math.sin(u/22*6)*1.25]),1.8),t.at(Te(-1.8,.02,6,.3),()=>qf(t,1.9,1.9,0,Tt.note,n.note2,{c:.7}));for(let[f,u,d]of[[14.6,9.6,.85],[16.6,8.3,.7],[-15.6,9.6,.8]]){t.ball(f,d*.85,u,d,Tt.sheet2,{n:6,seg:8,sy:.86});for(let x=0;x<6;x++){let _=e()*6,p=e()*2-.4;t.line(Array.from({length:4},(m,y)=>{let T=_+y*.3,E=p+(e()-.5)*.7;return[f+Math.cos(T)*Math.cos(E)*d*1.03,d*.85+Math.sin(E)*d*.88,u+Math.sin(T)*Math.cos(E)*d*1.03]}),1.1)}}return t.at(ta(),()=>{t.slab(fe.w,fe.l,fe.h,.62,0,Tt.metalD,{top:Tt.blackD,lw:3}),t.box(fe.w/2+.03,.1,-.9,.08,.14,1,Tt.metal,{lw:1.5,jit:.01})}),t}var mn={x:5.7,z:3.95,r:1,h:.36};function Zf(){let n=new hs(8);n.jit=.01;let t=mn.r-.015,e=.7,i=.64,s=mn.h;n.lathe(0,0,0,[[e,s],[t,s],[t,0]],40,Tt.tape,{rings:[[1,1.8],[0,1.3]]}),n.lathe(0,0,0,[[i,0],[i,s+.015],[e,s+.015]],36,Tt.kraft,{hull:!1,rings:[[1,1.4]]});for(let[r,a,o]of[[.8,.2,2.1],[.88,2.6,2.4],[.93,4.4,1.5],[.84,5,1]])n.line(Array.from({length:10},(l,c)=>[Math.cos(a+o*c/9)*r,s+.005,Math.sin(a+o*c/9)*r]),.9);for(let r of[.5,2.7,4.6])n.line([[Math.cos(r)*.72,s+.005,Math.sin(r)*.72],[Math.cos(r+.06)*.97,s+.005,Math.sin(r+.06)*.97]],1.2);return n}var pl=Xi(39,27,.45),dl=pl[38][1],e_=[Math.min(...pl.map(n=>n[3]))-5,Math.max(...pl.map(n=>n[2]))+1],Rn=1170,dh=2532,Ai="#1fbf75",fs="#f0465d",Ie="#eaecef",we="#848e9c",$f="#1f262e",Jf="#252c36";function ph(n,t={}){let e='UI,"PingFang SC","Noto Sans SC",sans-serif',i='"SF Pro Text","Helvetica Neue",Arial,sans-serif',s=(y,T,E,C,S=Ie,g="left",b=400,D=i)=>{n.font=`${b} ${C}px ${D===i?i+","+e:D}`,n.fillStyle=S,n.textAlign=g,n.fillText(y,T,E)},r=(y,T,E,C,S,g)=>{n.fillStyle=g,n.beginPath(),n.roundRect(y,T,E,C,S),n.fill()},a=(y,T,E=11,C=we)=>{n.fillStyle=C,n.beginPath(),n.moveTo(y-E,T-E*.6),n.lineTo(y+E,T-E*.6),n.lineTo(y,T+E*.8),n.fill()},o=t.m||Jr(0),l=o.up?Ai:fs;n.clearRect(0,0,Rn,dh),r(0,0,Rn,dh,150,"#0b0e11"),r(Rn/2-180,40,360,104,52,"#000"),s(t.time||"03:17",130,114,50,"#fff","left",600);for(let y=0;y<4;y++)r(890+y*17,106-y*8,11,10+y*8,3,"#fff");s("5G",966,116,38,"#fff","left",600);{let y=t.bat??3;n.lineWidth=4,n.strokeStyle="#ff3b30",n.beginPath(),n.roundRect(1030,80,74,38,12),n.stroke(),r(1108,92,6,14,3,"#ff3b30"),r(1036,86,6+y*2.4,26,6,"#ff3b30"),s(y+"",1078,111,31,"#ff5a50","center",700)}["\u95EA\u5151","\u73B0\u8D27","\u6760\u6746","\u5408\u7EA6"].forEach((y,T)=>s(y,48+T*130,236,44,T===1?Ie:we,"left",T===1?700:500)),r(190,256,48,6,3,"#f3e6cc"),s("ETH/USDT",48,356,58,Ie,"left",700),a(352,340,13),s(o.pct.toFixed(2)+"%",400,354,38,fs,"left",500),n.strokeStyle=Ie,n.lineWidth=5,n.beginPath(),n.moveTo(1010,318),n.lineTo(1010,362),n.moveTo(1036,306),n.lineTo(1036,352),n.stroke(),r(1e3,328,20,24,4,Ai),r(1026,318,20,22,4,fs),[0,1,2].forEach(y=>{r(1086+y*15,332,8,8,4,Ie)});let c=48,h=582,f=412;r(c,f,h,92,18,Jf),n.fillStyle=Ai,n.beginPath(),n.roundRect(c,f,300,92,18),n.fill(),s("\u4E70\u5165",c+148,f+61,40,"#fff","center",600),s("\u5356\u51FA",c+442,f+61,40,we,"center",600);let u=(y,T)=>r(c,T,h,y,18,Jf);u(88,528),s("\u9650\u4EF7",c+h/2,586,38,Ie,"center",500),a(c+h-40,574),u(118,640),s("\u4EF7\u683C (USDT)",c+h/2,682,27,we,"center"),s("2,561.40",c+h/2,736,44,Ie,"center",600),s("\u2212",c+46,716,52,we,"center"),s("+",c+h-46,716,52,we,"center"),u(118,782),s("\u91D1\u989D (USDT)",c+h/2,824,27,we,"center"),s(t.amt??"200",c+h/2,878,44,Ie,"center",600),s("\u2212",c+46,858,52,we,"center"),s("+",c+h-46,858,52,we,"center"),n.fillStyle="#3a434f",n.fillRect(c+12,952,h-24,5),n.fillStyle=Ie,n.fillRect(c+12,952,h-24,5);for(let y=0;y<5;y++)n.save(),n.translate(c+14+y*(h-28)/4,954),n.rotate(.785),r(-11,-11,22,22,4,Ie),n.restore();s("\u53EF\u7528",c,1040,33,we),s(t.open?"0.00 USDT":"200.00 USDT",c+h,1040,33,Ie,"right"),s("\u6700\u591A\u53EF\u4E70",c,1092,33,we),s(t.open?"0.0000 ETH":"0.0780 ETH",c+h,1092,33,Ie,"right"),s("\u9884\u4F30\u624B\u7EED\u8D39",c,1144,33,we),s("0.20 USDT",c+h,1144,33,Ie,"right");let d=t.buy||0;n.save(),n.translate(c+h/2,1262),n.scale(1-d*.03,1-d*.06),r(-h/2,-52,h,104,22,d>.5?"#14945a":Ai),s("\u4E70\u5165 ETH",0,15,42,"#fff","center",700),n.restore();let x=y=>{let T=Math.sin(y*91.3)*9371.7;return T-Math.floor(T)},_=678,p=1122;s("\u4EF7\u683C",_,446,28,we),s("(USDT)",_,480,26,we),s("\u6570\u91CF",p,446,28,we,"right"),s("(ETH)",p,480,26,we,"right");let m=(y,T,E,C,S,g)=>{let b=o.row(g),D=30+b.w*400;n.fillStyle=b.hot?S:C,n.fillRect(p-D,y-37,D,50),s(wi(T),_,y,34,E,"left",500),s((b.q*86+x(g+o.k)*.9+.03).toFixed(4).slice(0,7),p,y,34,b.hot?"#fff":Ie,"right")};for(let y=0;y<7;y++)m(536+y*51,o.p+(7-y)*.31+.02,fs,"#2b1a22","#5a2433",y);s(wi(o.p),_,912,52,l,"left",700),n.fillStyle=l,n.beginPath();{let T=o.up?1:-1;n.moveTo(918,893-13*T),n.lineTo(905,893+9*T),n.lineTo(931,893+9*T)}n.fill(),s("\u2248 $"+wi(o.p),_,954,28,we);for(let y=0;y<6;y++)m(1016+y*51,o.p-.18-y*.34,Ai,"#13281f","#1d5a3e",20+y);{let y=Math.round(444*o.buy);r(_,1282,y-3,8,4,Ai),r(_+y+3,1282,441-y,8,4,fs),s("\u4E70 "+(o.buy*100).toFixed(0)+"%",_,1332,25,Ai),s("\u5356 "+(100-o.buy*100).toFixed(0)+"%",p,1332,25,fs,"right")}if(n.fillStyle="#14191f",n.fillRect(0,1366,Rn,14),s(`\u5F53\u524D\u59D4\u6258 (${t.open?1:0})`,48,1456,40,Ie,"left",700),s("\u6301\u6709\u8D44\u4EA7",352,1456,40,we,"left",500),s("\u7B56\u7565",566,1456,40,we,"left",500),r(90,1482,170,6,3,"#f3e6cc"),n.fillStyle=$f,n.fillRect(0,1490,Rn,2),t.open){s("ETH/USDT",48,1576,42,Ie,"left",700),s("\u9650\u4EF7 / \u4E70\u5165",48,1632,33,Ai,"left",500),s("12-26 "+(t.at||"03:17:42"),1122,1576,30,we,"right"),s("\u59D4\u6258\u4EF7\u683C",48,1704,32,we),s("2,561.40",420,1704,34,Ie,"left",500),s("\u59D4\u6258\u91D1\u989D",48,1758,32,we),s("200.00 USDT",420,1758,34,Ie,"left",500),s("\u5DF2\u6210\u4EA4",48,1812,32,we),s("0.00%",420,1812,34,Ie,"left",500);let y=t.cancel||0;n.save(),n.translate(1010,1788),n.scale(1-y*.05,1-y*.08),r(-112,-40,224,80,18,y>.5?"#4a5362":"#323b47"),s("\u64A4\u5355",0,13,37,Ie,"center",600),n.restore()}else s("\u6682\u65E0\u59D4\u6258",Rn/2,1700,38,"#5e6673","center");n.fillStyle=$f,n.fillRect(0,1868,Rn,2),s("ETH/USDT \u884C\u60C5",48,1938,38,Ie,"left",600),["15\u5206","1\u65F6","4\u65F6","1\u65E5"].forEach((y,T)=>s(y,700+T*118,1938,32,T?we:Ie,"left",T?400:600));for(let y=0;y<4;y++)n.fillStyle="#171c22",n.fillRect(0,1978+y*92,Rn,2);{let y=pl.concat([[dl,dl+(o.p-2561.4)*.55,dl+(o.hi-2561.4)*.55+.2,dl+(o.lo-2561.4)*.55-.2]]),T=qi(n,40,1964,990,310,y,Ai,fs,.62,e_)(y[y.length-1][1]);n.strokeStyle=l,n.globalAlpha=.55,n.lineWidth=2,n.setLineDash([8,8]),n.beginPath(),n.moveTo(40,T),n.lineTo(1036,T),n.stroke(),n.setLineDash([]),n.globalAlpha=1,r(1012,T-20,158,40,6,l),s(wi(o.p),1091,T+10,28,"#fff","center",600)}t.toast&&(r(Rn/2-190,236,380,104,24,"#e9edf2"),s(t.toast,Rn/2,304,42,"#14181e","center",600)),r(0,2306,Rn,226,0,"#12161b"),n.save(),n.globalCompositeOperation="destination-in",n.beginPath(),n.roundRect(0,0,Rn,dh,150),n.fill(),n.restore(),["\u9996\u9875","\u884C\u60C5","\u4EA4\u6613","\u7406\u8D22","\u8D44\u4EA7"].forEach((y,T)=>{let E=117+T*234,C=T===2?Ie:we;if(n.strokeStyle=C,n.lineWidth=5,n.lineJoin="round",n.beginPath(),T===0)n.moveTo(E-22,2362),n.lineTo(E,2342),n.lineTo(E+22,2362),n.lineTo(E+22,2388),n.lineTo(E-22,2388),n.closePath();else if(T===1)for(let[S,g]of[[-18,20],[0,34],[18,44]])n.moveTo(E+S,2388),n.lineTo(E+S,2388-g);else T===2?(n.moveTo(E-22,2354),n.lineTo(E+20,2354),n.lineTo(E+8,2343),n.moveTo(E+22,2378),n.lineTo(E-20,2378),n.lineTo(E-8,2389)):T===3?(n.arc(E,2365,23,0,6.3),n.moveTo(E,2352),n.lineTo(E,2378)):(n.roundRect(E-24,2346,48,40,8),n.moveTo(E+6,2366),n.lineTo(E+24,2366));n.stroke(),s(y,E,2434,29,C,"center",T===2?600:400)}),r(Rn/2-200,2492,400,12,6,"#fff")}var ud={};Fh(ud,{BOX:()=>_l,PAD:()=>ps,SC:()=>ar,arm:()=>vl,art:()=>cd,screen:()=>yl,sticker:()=>Sh,strip:()=>bh,tapeSticker:()=>Eh});var Kf=11,n_=()=>(Kf=Kf*16807%2147483647)/2147483647,ia=2048,vh=2560,me='UI,"PingFang SC","Microsoft YaHei",sans-serif',ms='"SF Mono",Menlo,Consolas,monospace',gn=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")},nt=gn(ia,vh),na=(n,t,e,i)=>{let s=new Path2D;return s.addPath(new Path2D(n),new DOMMatrix([i,0,0,i,t,e])),s},ke=(n,t,e,i,s=0)=>{let r=new Path2D;return r.roundRect(n,t,e,i,s),r},Jn=(n,t)=>{nt.fillStyle=t,nt.fill(n)},le=(n,t,e,i,s="#23262d",r="left")=>{nt.font=i,nt.fillStyle=s,nt.textAlign=r,nt.fillText(n,t,e)},jf=[];function yh(n,t,e,i,s,r,a){jf.push({x0:n,y0:t,x1:e,y1:i,ps:s,kind:a})}var i_="#0d1117",Mh="#11161e",Qf="#2a323d",Ri="#e6edf3",Cn="#8b949e",Yi="#5d6673",td='Serif,"Songti SC","STSong",serif',s_="#238636";nt.fillStyle=i_;nt.fillRect(0,0,ia,vh);var gs=(n,t,e,i=Qf,s=2)=>{nt.fillStyle=i,nt.fillRect(n,t,e,s)},sa=(n,t,e,i,s=14,r=null,a=Qf)=>{let o=ke(n,t,e,i,s);r&&Jn(o,r),nt.strokeStyle=a,nt.lineWidth=3,nt.stroke(o)},r_=(n,t,e,i,s,r=24)=>{nt.font=`${r}px ${me}`;let a=nt.measureText(e).width+32;return sa(n,t,a,r+20,(r+20)/2,i,i),le(e,n+16,t+r+5,`${r}px ${me}`,s),n+a+14},a_=(n,t)=>Jn(na("M0 7 Q0 0 7 0 H18 L25 7 H44 Q50 7 50 14 V37 Q50 43 43 43 H7 Q0 43 0 37Z",n,t,.9),"#7d8fa3"),o_=(n,t)=>{nt.strokeStyle=Cn,nt.lineWidth=4,nt.stroke(na("M6 0 H28 L42 14 V46 H6Z M28 0 V14 H42",n,t,.9))};nt.fillStyle="#010409";nt.fillRect(0,0,ia,178);le("shangshang21",96,76,`38px ${me}`,Cn);le("/",356,76,`38px ${me}`,Yi);le("three-agents-one-button",384,76,`700 38px ${me}`,Ri);sa(846,42,92,46,23);le("\u516C\u5F00",892,74,`24px ${me}`,Cn,"center");["\u4EE3\u7801","\u8BAE\u9898","\u5408\u5E76\u8BF7\u6C42","\u8BA8\u8BBA","\u52A8\u6001","\u9879\u76EE","\u5B89\u5168"].forEach((n,t)=>le(n,100+t*176,150,`${t?"":"600 "}30px ${me}`,t?Cn:Ri));gs(88,172,84,"#f78166",6);gs(0,178,ia);var l_=[],c_=262;le("\u8FC7\u53BB\u4E00\u5E74\u7684\u63D0\u4EA4",96,236,`28px ${me}`,Cn);["\u5C11","\u591A"].forEach((n,t)=>le(n,t?1952:1690,236,`24px ${me}`,Yi,t?"right":"left"));var ed=["#161b22","#0e4429","#006d32","#26a641","#39d353"];ed.forEach((n,t)=>Jn(ke(1728+t*38,212,28,28,5),n));for(let n=0;n<7;n++)for(let t=0;t<31;t++){let e=118+t*58+4,i=c_+n*60,s=Math.pow(n_(),1.1)*(.5+.7*Math.sin(t*.22+1.1)**2),r=s<.14?0:s<.32?1:s<.52?2:s<.76?3:4;Jn(ke(e,i,46,46,8),ed[r]),l_.push({x:e,y:i,l:r,i:t,j:n})}sa(96,716,200,58,12,"#21262d");le("\u2387 main \u25BE",196,755,`600 27px ${me}`,Ri,"center");le("3 \u4E2A\u5206\u652F\u3000\u30000 \u4E2A\u6807\u7B7E",330,755,`27px ${me}`,Cn);Jn(ke(1690,716,262,58,12),s_);le("<> \u4EE3\u7801 \u25BE",1821,755,`600 29px ${me}`,"#fff","center");var nd=800,id=78,h_=[["src","\u4E09\u4E2A\u667A\u80FD\u4F53\u5148\u5F00\u4F1A\uFF0C\u518D\u8BF4\u8BDD","a41f09c","2 \u4E2A\u6708\u524D",1],["tests","\u56DB\u5C42\u6821\u9A8C\uFF1A\u7ED3\u6784\u3001\u52A8\u4F5C\u3001\u53EF\u884C\u57DF\u3001\u6267\u884C\u524D\u590D\u6838","7be2d10","2 \u4E2A\u6708\u524D",1],["experiments","\u5C01\u5B58 12,214,257 \u6761\u884C\u60C5","3c90e5a","2 \u4E2A\u6708\u524D",1],["docs","\u5F00\u5DE5\u51BB\u7ED3\u7248\u89C4\u683C\u4E66","e07b6f4","2 \u4E2A\u6708\u524D",1],["README.md","\u5199\u5230\u4E00\u534A\uFF0C\u7761\u7740\u4E86","9d1c033","\u521A\u521A",0]];sa(96,nd,1856,id*5,14,Mh);h_.forEach(([n,t,e,i,s],r)=>{let a=nd+r*id;r&&gs(98,a,1852),(s?a_:o_)(128,a+19),le(n,200,a+51,`32px ${me}`,Ri),le(t,560,a+51,`29px ${me}`,Cn),le(e,1650,a+51,`25px ${ms}`,Yi,"right"),le(i,1922,a+51,`28px ${me}`,Cn,"right")});var di=1216,oe=2104,Ge=[420,1024,1636];sa(96,di,1856,1310,14,Mh);le("README",132,di+48,`600 28px ${me}`,Ri);gs(132,di+66,118,"#f78166",5);gs(98,di+70,1852);le("\u62FF\u4E0D\u51C6\u7684\u65F6\u5019\uFF0C\u4EC0\u4E48\u90FD\u4E0D\u505A",140,di+166,`900 72px ${td}`,Ri);{let n=140;for(let[t,e,i]of[["\u7EB8\u9762\u4EA4\u6613","#1c2a3f","#79b8ff"],["\u4E0D\u78B0\u771F\u94B1","#152c20","#56d364"],["\u56DB\u5C42\u6821\u9A8C","#33240f","#f0a35b"],["\u5DF2\u5C01\u5B58","#22272e","#8b949e"]])n=r_(n,di+194,t,e,i)}[["\u4F1A\u8BAE","3"],["\u65B0\u8BA2\u5355","0"],["\u7ED3\u8BBA","HOLD"],["\u53EF\u7528","200.00"]].forEach(([n,t],e)=>{let i=1064+e*222;gs(i,di+112,196,"#3a4350"),le(n,i,di+146,`24px ${me}`,Cn),le(t,i,di+204,`700 ${e===3?44:50}px ${ms}`,e===2?"#f0a35b":Ri)});var ds=(n,t,e,i,s,r=2,a=[])=>{nt.strokeStyle=s,nt.lineWidth=r,nt.setLineDash(a),nt.beginPath(),nt.moveTo(n,t),nt.lineTo(e,i),nt.stroke(),nt.setLineDash([])},gh=(n,t,e,i)=>{nt.fillStyle=i,nt.beginPath(),nt.arc(n,t,e,0,7),nt.fill()},ml=di+262,sd=[[140,552],[740,568],[1356,552]];[["\u56FE 1","\u5DE8\u9CB8\u6301\u4ED3"],["\u56FE 2","\u51B3\u7B56\u6D41\u7A0B"],["\u56FE 3","\u591A\u7A7A\u7406\u7531\u5206\u5E03"]].forEach(([n,t],e)=>{let[i,s]=sd[e];gs(i,ml,s,"#56606e",3),le(n,i,ml+44,`700 29px ${me}`,Ri),le(t,i+70,ml+44,`29px ${me}`,Cn),le(e===1?"\u89C4\u683C\u4E66 V1.5.1":"\u793A\u610F",i+s,ml+44,`23px ${me}`,Yi,"right")});for(let n of[0,2]){let[t,e]=sd[n];for(let i=0;i<6;i++)ds(t+52,oe-i*78,t+e,oe-i*78,i?"#1c232d":"#56606e",i?2:3),le(String(i*20),t+40,oe-i*78+9,`22px ${ms}`,Yi,"right");for(let i=0;i<6;i++)le(["03:00","03:10","03:20","03:30","03:40","03:50"][i],t+84+i*92,oe+34,`20px ${ms}`,Yi,"center")}function rd(n,t){let e=oe,i=n.createLinearGradient(Ge[2]-40,e-350,Ge[2]+40,e);i.addColorStop(0,"#c9b4f7"),i.addColorStop(.26,"#a3a0f8"),i.addColorStop(.5,"#6f8dff"),i.addColorStop(.7,"#4a5cfb"),i.addColorStop(1,"#2b1ff2"),n.fillStyle=i;for(let s of t)n.fill(s)}function xh(n,t,e="#f4f6ff"){let i=Ge[2],s=oe,r=(a,o)=>{n.save(),n.translate(i,s),n.strokeStyle=e,n.lineWidth=o,n.lineCap=n.lineJoin="round",n.stroke(new Path2D(a)),n.restore()};if(t===1)r("M-80 -238 L-46 -184 L-80 -130",27);else if(t===2)r("M-88 -226 L-34 -190 L-88 -154",26),r("M88 -226 L34 -190 L88 -154",26);else if(t===3)for(let a of[-48,48])n.strokeStyle=e,n.lineWidth=18,n.beginPath(),n.arc(i+a,s-188,28,0,7),n.stroke();else t===4?(r("M-80 -166 L-50 -204 L-20 -166",22),r("M20 -166 L50 -204 L80 -166",22)):t===5?(r("M-78 -222 L-40 -184 L-78 -146",24),r("M20 -146 L82 -158",24)):(r("M-80 -238 L-46 -184 L-80 -130",27),r("M16 -132 L82 -132",27))}var xl=[],sr=[];{let t=Ge[0],e=oe,i=o=>na(o,t,e,.92),s=i("M-150 -120 C-196 -160 -222 -215 -218 -276 C-254 -272 -286 -296 -294 -338 C-256 -344 -226 -330 -210 -304 C-200 -334 -170 -352 -134 -350 C-136 -310 -160 -282 -190 -276 C-188 -228 -150 -196 -96 -186Z"),r=i("M-178 0 C-186 -60 -178 -110 -160 -150 C-124 -262 -30 -316 70 -308 C196 -296 262 -180 266 0Z"),a=i("M-180 -40 C-90 -78 60 -40 140 -72 C196 -94 236 -96 258 -84 C264 -56 266 -28 266 0 H-178Z");xl.push(()=>{nt.save(),nt.fillStyle="rgba(80,120,170,.16)",nt.fill(i("M-330 0 V-60 C-300 -90 -270 -120 -240 -150 C-215 -165 -190 -150 -160 -110 L-150 0Z")),nt.strokeStyle="rgba(120,150,190,.45)",nt.lineWidth=3,nt.stroke(i("M-330 -60 C-300 -90 -270 -120 -240 -150 C-215 -165 -190 -150 -160 -110"));let o=nt.createLinearGradient(0,oe-330,0,oe);o.addColorStop(0,"#2b6cb8"),o.addColorStop(1,"#122a47");for(let c of[s,r])nt.fillStyle=o,nt.fill(c);nt.save();let l=new Path2D;l.addPath(s),l.addPath(r),nt.clip(l);for(let c=-300;c<270;c+=13)ds(t+c*.92,oe-340,t+c*.92,oe,"rgba(9,18,32,.42)",4);nt.fillStyle="rgba(190,220,250,.20)",nt.fill(a),nt.restore(),nt.strokeStyle="#6db5ff",nt.lineWidth=5,nt.lineJoin="round",nt.stroke(s),nt.stroke(i("M-178 0 C-186 -60 -178 -110 -160 -150 C-124 -262 -30 -316 70 -308 C196 -296 262 -180 266 0")),nt.restore(),gh(t+150*.92,oe-178*.92,13,"#0b0f15"),gh(t+150*.92,oe-178*.92,8,"#cfe6ff"),ds(t+150*.92+12,oe-178*.92-12,t+200,oe-300,Yi,2),le("\u5CF0\u540E 87",t+178,oe-312,`24px ${ms}`,Cn)}),sr.push(o=>{let l=(c,h)=>{o.fillStyle=h,o.fill(c)};l(s,"#2467c9"),l(r,"#2f7fe6"),l(a,"#e9f3fc"),l(i("M10 -104 C14 -46 -20 -10 -74 -2 C-84 -50 -64 -92 -24 -116Z"),"#1d57ad"),o.fillStyle="#0d1530",o.beginPath(),o.ellipse(t+150*.92,oe-178*.92,13,18,0,0,7),o.fill(),o.strokeStyle="#a9cbea",o.lineWidth=5;for(let c=0;c<4;c++)o.stroke(i(`M${60+c*38} ${-44-c*7} q7 18 2 34`))}),yh(t-286,oe-340,t+262,oe,[s,r],0,"W")}{let n=Ge[1],t=oe,e=ke(n-170,t-300,340,226,14),i=[-140,-70,26,96].map(a=>ke(n+a,t-90,44,92,5)),s=[ke(n-236,t-214,84,58,8),ke(n+152,t-214,84,58,8)],r=(a,o,l,c,h,f=26)=>{let u=ke(a,o,l,c,10);Jn(u,"#121922"),nt.strokeStyle="#4a5563",nt.lineWidth=3,nt.stroke(u),le(h,a+l/2,o+c/2+f*.36,`${f}px ${me}`,Cn,"center")};xl.push(()=>{r(740,t-452,210,78,"A \u5E02\u573A\u5206\u6790"),r(1098,t-452,210,78,"B \u98CE\u9669\u5BA1\u67E5");let a="#d98a4a";for(let[o,l]of[[832,-1],[1216,1]])ds(o,t-372,o,t-300,"#4a5563",3),ds(o,t-300,n+l*262,t-300,"#4a5563",3),ds(n+l*262,t-300,n+l*262,t-186,"#4a5563",3),ds(n+l*262,t-186,n+l*238,t-186,"#4a5563",3);nt.lineJoin="round";for(let o of[...i,...s])Jn(o,"#1c1510"),nt.strokeStyle="#8d5c34",nt.lineWidth=3,nt.stroke(o);Jn(e,"#24180f"),nt.strokeStyle=a,nt.lineWidth=5,nt.stroke(e);for(let o of[-84,56])Jn(ke(n+o,t-238,28,58,4),a);le("C \u6700\u7EC8\u88C1\u51B3\u3000HOLD",n,t-112,`600 27px ${me}`,"#e6b88f","center"),["\u591A","\u7A7A"].forEach((o,l)=>le(o,n+[-194,194][l],t-176,`26px ${me}`,"#b98557","center")),["L1","L2","L3","L4"].forEach((o,l)=>le(o,n+[-118,-48,48,118][l],t-36,`22px ${ms}`,"#b98557","center")),le("\u56DB\u5C42\u6821\u9A8C",n,t+34,`22px ${me}`,Yi,"center")}),sr.push(a=>{for(let o of[...i,...s])a.fillStyle="#dd6420",a.fill(o);a.fillStyle="#f0762b",a.fill(e),a.fillStyle="#2a1208";for(let o of[-84,56])a.fill(ke(n+o,t-238,28,58,5))}),yh(n-250,t-316,n+250,t,[e,...i,...s],0,"C")}{let n=Ge[2],t=oe,e=Array.from({length:6},(r,a)=>{let o=(-103+a*60)*Math.PI/180;return[Math.cos(o)*84,-178+Math.sin(o)*84,88]}),i=e.map(([r,a,o])=>{let l=new Path2D;return l.arc(n+r,t+a,o,0,7),l}),s=new Path2D;s.arc(n,t-178,100,0,7),xl.push(()=>{for(let[r,a,o]of[[-232,-60,20],[-206,-318,14],[226,-330,26],[246,-70,34],[-250,-210,11],[212,-36,12],[178,-376,9],[-168,-392,18]])gh(n+r,t+a,o,"rgba(120,92,190,.35)"),nt.strokeStyle="rgba(160,130,230,.5)",nt.lineWidth=2,nt.beginPath(),nt.arc(n+r,t+a,o,0,7),nt.stroke();i.forEach((r,a)=>{Jn(r,"rgba(98,96,236,.34)"),nt.strokeStyle="rgba(156,160,255,.78)",nt.lineWidth=3,nt.stroke(r)}),nt.globalAlpha=.8,xh(nt,0,"#d6d8ff"),nt.globalAlpha=1,le("n=6",n+150,t-300,`22px ${ms}`,Cn)}),sr.push(r=>{rd(r,[...i,s]),xh(r,0)}),yh(n-200,t-372,n+204,t,[...i,s],0,"G")}xl.forEach(n=>n());{let n=oe+132,t=["\u51CC\u6668\u4E09\u70B9\uFF0C\u884C\u60C5\u8FD8\u5728\u8DF3\u3002\u4E00\u4E2A\u89C9\u5F97\u8BE5\u4E70\uFF0C\u4E00\u4E2A\u89C9\u5F97","\u8BE5\u5356\uFF0C\u7406\u7531\u90FD\u5199\u4E86\u6EE1\u6EE1\u4E00\u9875\u3002\u7B2C\u4E09\u4E2A\u770B\u5B8C\u4E24\u8FB9\uFF0C","\u6309\u4E0B\u4E86\u6682\u505C\u3002\u8FD9\u91CC\u8BB0\u5F55\u7684\u662F\u4E00\u6B21\u6CA1\u6709\u53D1\u751F\u7684\u4EA4\u6613\u3002"],e=["\u6570\u5B57\u6765\u81EA\u4E00\u4E2A\u5DF2\u7ECF\u5C01\u5B58\u7684\u7EB8\u9762\u5B9E\u9A8C\uFF0C\u914D\u56FE\u91CC\u7684","\u884C\u60C5\u53EA\u662F\u793A\u610F\u3002\u7EB8\u9762\u7ED3\u679C\u4E0D\u4EE3\u8868\u6536\u76CA\uFF0C\u4E5F\u4E0D\u4EE3\u8868","\u80FD\u529B\u3002\u6CA1\u4E0B\u5355\u662F\u771F\u7684\u3002"];t.forEach((i,s)=>le(i,140,n+s*46,`31px ${me}`,"#b9c2cd")),e.forEach((i,s)=>le(i,1064,n+s*46,`31px ${me}`,"#7f8996")),le("\u4E70\uFF0C\u8FD8\u662F\u5356\uFF1F",140,n+236,`900 88px ${td}`,Ri),Jn(ke(716,n+160,7,88,2),"#58a6ff")}var ad=gn(2048,116);{let n=ad,t=(i,s,r,a,o,l="left")=>{n.font=a,n.fillStyle=o,n.textAlign=l,n.fillText(i,s,r)},e=(i,s)=>{n.fillStyle=s,n.fill(i)};n.fillStyle="#1b2028",n.fillRect(0,0,2048,116),["#ff5f57","#febc2e","#28c840"].forEach((i,s)=>{n.fillStyle=i,n.beginPath(),n.arc(34+s*27,28,8,0,7),n.fill()}),e(ke(130,9,400,60,12),"#2b323d"),t("three-agents-one-button",158,37,`19px ${me}`,"#dbe2ea"),t("\u884C\u60C5\u300003:17",572,37,`19px ${me}`,"#76808d"),t("+",742,38,`22px ${me}`,"#76808d"),n.fillStyle="#2b323d",n.fillRect(0,54,2048,62),t("\u2039\u3000\u203A\u3000\u27F3",34,94,`26px ${me}`,"#9aa4b1"),e(ke(190,64,1560,42,21),"#171c23"),t("github.com/shangshang21/three-agents-one-button",222,92,`20px ${me}`,"#aab4c0")}var od=gn(ia,vh);od.drawImage(nt.canvas,0,0);var ea=["W","C","G"].map(n=>jf.find(t=>t.kind===n)),ld=()=>{let n=Ge[1],t=oe;return{b:ke(n-170,t-300,340,226,16),L:[-140,-70,26,96].map(e=>ke(n+e,t-90,44,92,6)),a:[ke(n-236,t-214,90,58,12),ke(n+146,t-214,90,58,12)]}},gl=ld(),_h=n=>{let t=new Path2D;t.moveTo(6,6),t.lineTo(122,6);for(let e=0;e<=5;e++)t.lineTo(e%2?116:123,6+e*9.2);t.lineTo(6,52);for(let e=5;e>=0;e--)t.lineTo(e%2?12:5,6+e*9.2);n.fillStyle="#ecd193",n.fill(t),n.fillStyle="rgba(255,255,255,.55)",n.fillRect(14,12,100,7),n.fillStyle="rgba(150,110,50,.35)";for(let e of[38,70,96])n.fillRect(e,8,3,42)},rr=gn(48,48);rr.fillStyle="#ffffff";rr.fillRect(0,0,48,48);rr.fillStyle="#a9c2dd";rr.fillRect(0,0,24,24);rr.fillRect(24,24,24,24);var u_=nt.createPattern(rr.canvas,"repeat");function f_(n,t){if(t<=0)return;let e=ea[n],i=(e.x0+e.x1)/2,s=(e.y0+e.y1)/2;nt.save(),nt.beginPath(),nt.moveTo(i,s),nt.arc(i,s,900,Math.PI/2,Math.PI/2+t*6.2832),nt.closePath(),nt.clip(),sr[n](nt),nt.restore();let r=gn(e.x1-e.x0+160,e.y1-e.y0+160);r.translate(80-e.x0,80-e.y0),r.save(),r.beginPath(),r.moveTo(i,s),r.arc(i,s,900,Math.PI/2,Math.PI/2+t*6.2832),r.closePath(),r.clip(),r.lineJoin="round",r.strokeStyle=["#7fd0ff","#ffb066","#b9c2ff"][n],r.lineWidth=46;for(let a of e.ps)r.stroke(a);r.strokeStyle="#fff",r.lineWidth=34;for(let a of e.ps)r.stroke(a);r.restore(),r.globalCompositeOperation="destination-out",r.lineJoin="round",r.lineWidth=17;for(let a of e.ps)r.fill(a),r.stroke(a);nt.save(),nt.shadowColor=["#4fb8ff","#ff9a3c","#6b78ff"][n],nt.shadowBlur=60,nt.drawImage(r.canvas,e.x0-80,e.y0-80),nt.drawImage(r.canvas,e.x0-80,e.y0-80),nt.restore()}function cd(n,t,e,i){let s=o=>{n.strokeStyle="#fffaf0",n.lineJoin="round",n.lineWidth=30;for(let l of o)n.stroke(l)},r=(o,l,c,h,f,u=0,d=5)=>{n.save(),n.translate(o,l),n.rotate(u),n.fillStyle=f,n.beginPath(),n.roundRect(-c/2,-h/2,c,h,d),n.fill(),n.restore()},a=(o,l,c,h,f)=>{n.strokeStyle=h,n.lineWidth=f,n.lineCap="round",n.lineJoin="round",n.stroke(na(o,l,c,1))};if(t===0){s(ea[0].ps),sr[0](n);let o=Ge[0]+138,l=oe-164,c="#0d1530";e&&(n.fillStyle="#2f7fe6",n.beginPath(),n.arc(o,l,27,0,7),n.fill()),e===1&&r(o,l+4,28,6,c),e===2&&(r(o,l+5,22,26,c,0,11),r(o+2,l-17,50,11,"#123a78",.38)),e===3&&(n.fillStyle="#fff",n.beginPath(),n.arc(o,l,23,0,7),n.fill(),n.fillStyle=c,n.beginPath(),n.arc(o,l,7,0,7),n.fill()),e===4&&a("M-14 6 Q0 -14 14 6",o,l,c,7),e===5&&(r(o,l+6,20,24,c,0,10),r(o,l-18,40,8,"#123a78",-.32))}if(t===1){s([gl.b,...gl.L]);for(let l of gl.L)n.fillStyle="#dd6420",n.fill(l);n.fillStyle="#f0762b",n.fill(gl.b),i&&(n.fillStyle="#fff",n.fill(na("M-176 -212 l12 6 -7 9 9 8 -8 9 9 9 -10 9 6 8 -11 2Z",Ge[1],oe,1)));let o="#2a1208";[-70,70].forEach((l,c)=>{let h=Ge[1]+l,f=oe-209;e===0&&r(h,f,28,58,o),e===1&&r(h,f+4,34,9,o),e===2&&(r(h,f+6,28,46,o),r(h,f-24,52,11,"#8a3a0c",c?-.34:.34)),e===3&&r(h,f,18,20,o),e===4&&a("M-20 12 L0 -12 L20 12",h,f,o,11),e===5&&r(h-24,f+8,28,52,o),e===6&&(r(h,f+6,28,48,o),r(h,f-26,44,9,"#8a3a0c",c?.3:-.3))})}t===2&&(s(ea[2].ps),rd(n,ea[2].ps),xh(n,e))}var bM=ld(),ps=40,_l=[[Ge[0]-286,Ge[0]+262,oe-340],[Ge[1]-186,Ge[1]+186,oe-316],[Ge[2]-200,Ge[2]+204,oe-372]].map(([n,t,e],i)=>({cx:Ge[i],x0:n-ps,x1:t+ps,y0:e-ps,y1:oe+ps}));function hd(n,t){let e=n.width,i=n.height,s=gn(e,i),r=gn(e+400,i+400),a=gn(e,i);s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle="#000",s.fillRect(0,0,e,i),r.fillRect(0,0,e+400,i+400),r.globalCompositeOperation="destination-out",r.drawImage(s.canvas,200,200);for(let c=0;c<32;c++){let h=c/32*6.2832;a.drawImage(s.canvas,Math.cos(h)*4.5*t,Math.sin(h)*4.5*t)}a.globalCompositeOperation="source-in",a.fillStyle="#1b1220",a.fillRect(0,0,e,i),a.globalCompositeOperation="source-over",a.drawImage(n,0,0);let o=gn(e,i),l=(c,h,f,u)=>{o.save(),o.shadowColor=u,o.shadowBlur=f*t,o.shadowOffsetX=5e3+c*t,o.shadowOffsetY=h*t,o.drawImage(r.canvas,-5200,-200),o.restore()};return l(-20,-26,46,"rgba(38,10,48,.62)"),l(-5,-7,10,"rgba(38,10,48,.30)"),l(16,20,30,"rgba(255,250,232,.62)"),o.globalCompositeOperation="destination-in",o.drawImage(s.canvas,0,0),a.drawImage(o.canvas,0,0),a.canvas}function Sh(n,t,e,i=1.6){let s=_l[n],r=gn(Math.round((s.x1-s.x0)*i),Math.round((s.y1-s.y0)*i));return r.scale(i,i),r.translate(-s.x0,-s.y0),cd(r,n,t,e),hd(r.canvas,i)}function vl(n,t=1.6){let e=gn(230*t,130*t);e.scale(t,t);let i=ke(20,34,170,62,24),s=ke(140,20,74,90,24);return e.lineJoin="round",e.strokeStyle="#fffaf0",e.lineWidth=30,e.stroke(i),e.stroke(s),e.fillStyle="#dd6420",e.fill(i),e.fillStyle="#f0762b",e.fill(s),n&&(e.fillStyle="#fff",e.fill(new Path2D("M0 20 L44 20 L30 36 L48 48 L28 62 L46 76 L30 90 L42 112 L0 112Z")),e.globalCompositeOperation="destination-out",e.fill(new Path2D("M0 0 L30 0 L18 34 L34 48 L14 62 L32 76 L16 92 L28 130 L0 130Z"))),hd(e.canvas,t)}function bh(){let e=gn(720,80),i=new Path2D;i.moveTo(8,5);for(let s=0;s<=7;s++)i.lineTo(s%2?2:13,5+s*10);i.lineTo(712,75);for(let s=7;s>=0;s--)i.lineTo(720-(s%2?2:13),5+s*10);i.closePath(),e.fillStyle="#ecd193",e.fill(i),e.fillStyle="rgba(255,255,255,.42)",e.fillRect(16,12,688,9),e.fillStyle="rgba(150,110,50,.28)";for(let s=40;s<700;s+=34)e.fillRect(s+s*7%11,7,3,66);return e.strokeStyle="#1b1220",e.lineWidth=4,e.stroke(i),e.canvas}function Eh(n=1.6){let t=gn(128*n,58*n);return t.scale(n,n),_h(t),t.canvas}var ar={w:2048,h:1280,bar:116,y:1226,F:oe,CX:Ge};function yl(n){return nt.drawImage(od.canvas,0,0),n.cur||(nt.fillStyle=Mh,nt.fillRect(712,oe+150,16,110)),n.tape&&!n.gone[1]&&(nt.save(),nt.translate(Ge[1]-158,oe-186),nt.rotate(-.42),nt.translate(-64,-29),_h(nt),nt.restore()),n.gone.forEach((t,e)=>{if(t){nt.fillStyle=nt.strokeStyle=u_,nt.lineJoin="round",nt.lineWidth=20;for(let i of ea[e].ps)nt.fill(i),nt.stroke(i)}else n.life[e]>0&&(nt.save(),nt.globalAlpha=n.life[e],sr[e](nt),nt.restore(),n.tape&&e===1&&(nt.save(),nt.translate(Ge[1]-158,oe-186),nt.rotate(-.42),nt.translate(-64,-29),_h(nt),nt.restore()));t||f_(e,n.ring[e])}),mh.drawImage(ad.canvas,0,0),mh.drawImage(nt.canvas,0,ar.y,2048,1164,0,116,2048,1164),mh.canvas}var mh=gn(2048,1280);var Nh={};Fh(Nh,{BUY:()=>Kn,CANCEL:()=>Ci,INN:()=>Pi,NAMES:()=>wh,PEEL:()=>pi,RINGS:()=>Al,ROLL:()=>mn,SHOTS:()=>El,SPLITB:()=>_d,T:()=>Ht,TUGS:()=>$i,camAt:()=>Rl,cl:()=>wl,homeP:()=>xs,landings:()=>oa,mix:()=>Tl,moods:()=>Ih,on:()=>Je,openAt:()=>xd,phoneAt:()=>Ph,pulled:()=>Dh,shouts:()=>Lh,ss:()=>md,tracks:()=>Rh,tug:()=>Ch});var Ht={RING:3.7,KEYS:8.2,LEAP:10.5,PHONE:11.3,CALL:13.6,FAST:19.2,GRAB:22,RIP:23.8,SILENT:25.4,SNAP:29,TAPE:31.2,OFF:34.2,DAWN:35.2,HOME:38.2,END:43.1},Kn=[15,16.9,18.3,19.4,20.05,20.55,20.95,21.28,21.56],Ci=[16.1,17.7,18.95,19.75,20.32,20.77,21.13,21.43,21.72],wl=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),md=(n,t,e)=>{let i=wl((n-t)/(e-t));return i*i*(3-2*i)},Tl=(n,t,e)=>n+(t-n)*e,xn=(n,t,e)=>new G(n,t,e),gd=fl(),d_=Qr(),Ah=ta(),fd=fe.w-.26,p_=9.9/2048,Je=(n,t,e=0)=>xn((n/1170-.5)*fd,fe.h+.02+e,(t/2532-.5)*fd*2532/1170).applyMatrix4(Ah),xs=n=>xn((ar.CX[n]/2048-.5)*9.9,6.615-.56-(ar.F-ar.y)*p_,.06).applyMatrix4(d_);var m_=ze.h+.13,g_=(n,t)=>{let e=null,i=9;for(let s of ir){let r=Math.hypot(s[1]-n,s[2]-t);r<i&&(i=r,e=s)}return{id:e[0],p:xn(e[1],m_,e[2]).applyMatrix4(gd)}},or=(n,t,e=ze.h)=>({p:xn(n,e,t).applyMatrix4(gd)}),Ue=(n,t)=>({p:Je(n,t)}),Zi=(n,t,e)=>({p:xn(n,t,e)}),aa=class{constructor(t){this.i=t,this.s=[{t0:-9,t1:-9,a:{p:xs(t)},b:{p:xs(t)},h:0,home:1}]}hop(t,e,i,s=1,r={}){let a=this.s[this.s.length-1];return this.s.push({t0:t,t1:t+e,a:a.b,b:i,h:s,...r}),this}get(t){let e=this.s.length-1;for(;e&&this.s[e].t0>t;)e--;let i=this.s[e],s=this.s[e+1],r,a=1,o=0,l=wl((t-i.t0)/Math.max(.001,i.t1-i.t0));if(l<1){let c=i.ease?l*l*(3-2*l):l;r=i.a.p.clone().lerp(i.b.p,c),r.y+=i.h*4*l*(1-l),o=1,a=1+.16*Math.min(1,i.h)*Math.abs(1-2*l)}else{r=i.b.p.clone();let c=t-i.t1;i.h&&(a=1-.34*Math.min(1,i.h*1.3)*Math.exp(-c*13)*Math.cos(c*24)),s&&s.t0-t<.12&&(a*=1-.2*(1-(s.t0-t)/.12))}return{p:r,sq:a,air:o,k:l,s:i,i:e,since:t-i.t1,vx:i.b.p.x-i.a.p.x}}},$i=[[27.15,.36,4.7,6.25],[27.72,.36,4.1,6.8],[28.24,.32,3.5,7.35]],lr=null,oa=[];function Rh(){if(lr)return lr;let n=new aa(0),t=new aa(1),e=new aa(2),i=(h,f)=>{let u=g_(h,f);return{p:u.p,id:u.id,on:"key"}};t.hop(5.75,.5,i(-.3,-2.7),.9),n.hop(6.75,.55,i(-3.4,-2.2),.8),e.hop(7.15,.5,i(3.6,-2.7),.9);let s=(h,f)=>f.forEach(([u,d,x,_,p])=>h.hop(u,d,_<.2?i(x,_):or(x,_),p));s(t,[[8.2,.28,.3,-2.2,.5],[8.55,.26,-.5,-1.6,.45],[8.88,.26,.5,-1.1,.45],[9.2,.28,.1,-.6,.5],[9.6,.36,.5,1.4,.6]]),s(n,[[8.4,.36,-2.7,-1.6,.65],[8.9,.36,-2.1,-.6,.65],[9.42,.42,-1.6,1.4,.75]]),s(e,[[8.3,.2,3.1,-2.2,.4],[8.55,.2,2.6,-1.6,.4],[8.8,.2,3.1,-1.1,.4],[9.05,.2,2.5,-.6,.4],[9.35,.3,2.6,.8,.55],[9.75,.24,2.3,1.9,.4]]),t.hop(Ht.LEAP,.85,Ue(600,980),1.7,{big:1}),n.hop(Ht.LEAP+.22,.95,Ue(260,1420),1.9,{big:1}),e.hop(Ht.LEAP+.42,.9,Ue(960,1560),1.7,{big:1});let r=[250,1225],a=[1075,1745],o=14.2;Kn.forEach((h,f)=>{let u=Math.min(.62,f?(h-Kn[f-1])*.72:.62);n.hop(h-u,u,Ue(...r),Tl(1.5,.55,f/8),{flop:1})}),Ci.forEach((h,f)=>{let u=Math.min(.5,f?(h-Ci[f-1])*.7:.55);e.hop(h-u,u,Ue(...a),Tl(1.2,.5,f/8),{flop:1})});let l=[...Kn.map(h=>[h,0]),...Ci.map(h=>[h,1])].sort((h,f)=>h[0]-f[0]);l.forEach(([h,f],u)=>{let d=l[u+1]?.[0]??Ht.GRAB,x=Math.min(.34,(d-h)*.7);h<21.2&&t.hop(h+.1,x,f?Ue(800,1560):Ue(560,1130),.3)}),t.hop(Ht.GRAB-.45,.42,Ue(600,1480),1.3),n.hop(Ht.GRAB-.22,.2,Ue(190,1480),.2),e.hop(Ht.GRAB-.2,.2,Ue(1010,1480),.2),n.hop(Ht.RIP,.7,Zi(-1.25,0,7.5),1.3,{fall:1}),e.hop(Ht.RIP,.62,Zi(3.75,0,7.7),1.2,{fall:1}),e.hop(26.1,.3,Zi(4.1,0,6.8),.5).hop(26.5,.3,Zi(5.25,0,5.75),.45),$i.forEach(([h,f,u,d])=>e.hop(h,f,Zi(u,0,d),.06,{drag:1})),n.hop(26.5,.4,Ue(330,1500),.7).hop(27.05,.42,Ue(900,900),.7).hop(27.75,.4,Zi(3.75,0,5),.7),n.hop(Ht.SNAP-.5,.5,Zi(4.75,.02,6.1),1.6,{flop:1}),e.hop(Ht.SNAP,.3,Zi(3,0,8),.35),e.hop(29.55,.4,Ue(1090,2060),.8).hop(30.15,.34,Ue(1090,1500),.5),n.hop(29.5,.42,Ue(640,2230),.9).hop(30.08,.4,Ue(30,1700),.7),n.hop(Ht.TAPE-.26,.26,Ue(30,1640),.5),e.hop(Ht.TAPE-.28,.28,Ue(1090,1480),.5),[32.1,32.55].forEach(h=>{n.hop(h,.3,Ue(30,1640),.5),e.hop(h+.06,.28,Ue(1090,1480),.5)}),t.hop(32.95,.42,{p:xn(fe.w/2+1.05,0,-.75).applyMatrix4(Ah)},.8);let c=(h,f,u)=>u.forEach(([d,x,_,p])=>h.hop(f+d,x,_,p));return c(e,36.1,[[0,.32,or(2,2.2),.7],[.36,.24,or(2.3,.8),.4],[.62,.2,i(2.6,-.7),.35],[.84,.2,i(2.9,-1.7),.35],[1.08,.2,i(3,-2.7),.35]]),c(n,36.22,[[0,.36,or(-1,2.2),.8],[.4,.3,or(-1.8,.8),.5],[.74,.26,i(-2.6,-.7),.4],[1.04,.26,i(-3.2,-2.2),.4]]),c(t,35.95,[[0,.34,Ue(900,700),.5],[.4,.3,or(.6,1.6),.7],[.74,.22,i(.2,-.6),.4],[1,.2,i(-.2,-1.7),.4],[1.24,.2,i(-.3,-2.7),.4]]),n.hop(37.6,.5,{p:xs(0)},.8,{in:1}),e.hop(37.45,.5,{p:xs(2)},.8,{in:1}),t.hop(37.8,.5,{p:xs(1)},.9,{in:1}),lr=[n,t,e],lr.forEach((h,f)=>h.s.slice(1).forEach(u=>oa.push({t:+u.t1.toFixed(3),who:f,key:!!u.b.id,ch:u.b.ch,drag:!!u.drag,h:u.h,in:!!u.in,big:!!u.big,px:u.b.p.x}))),lr}var pi=[[6,6.8],[5,5.8],[6.45,7.2]],Al=[[4.75,5.6],[Ht.RING,4.75],[5.2,6.05]],Pi=[38.1,38.3,37.95],Ch=n=>n<Ht.GRAB||n>Ht.RIP?0:Math.sin((n-Ht.GRAB)*(5+(n-Ht.GRAB)*3.2))*(.25+.75*(n-Ht.GRAB)/(Ht.RIP-Ht.GRAB)),xd=n=>{let t=0;for(let e of Kn)n>=e&&t++;for(let e of Ci)n>=e&&t--;return t>0},dd=(n,t,e)=>n.some(i=>t>=i&&t<i+e),pd=(n,t)=>{let e=-9;for(let i of n)t>=i&&(e=i);return e};function Ph(n){let t=n<Ht.PHONE?0:n<Ht.OFF?1:0,e=xd(n),i=pd(Kn,n),s=pd(Ci,n),r=n-Math.max(i,s);return{on:t,key:e?dd(Kn,n,.09)?"bp":r<.7?"ot":"o":dd(Ci,n,.09)?"cp":r<.7?"ct":"c",gr:Math.exp(-(n-i)*5),rd:Math.exp(-(n-s)*5)}}var ra=(n,t)=>[6.4,9.1,12.4,13.2,26,32.8,34.9].some(e=>n>e+t&&n<e+t+.12);function Ih(n){return n<Ht.PHONE?[ra(n,.2)?1:0,ra(n,0)?1:0,0]:n<Ht.CALL-.5?[5,0,5]:n<Ht.GRAB?[2,n>Ht.FAST-1?6:5,2]:n<Ht.RIP?[2,6,2]:n<Ht.SILENT+.7?[3,3,3]:n<Ht.TAPE?[n>Ht.SNAP-.5&&n<Ht.SNAP+.3?2:5,ra(n,0)?1:6,$i.some(t=>n>t[0]-.1&&n<t[0]+t[1]+.1)?2:n>Ht.SNAP&&n<Ht.SNAP+.4?3:5]:n<32.9?[4,4,4]:n<Ht.OFF?[0,2,0]:[ra(n,.2)?1:0,ra(n,0)?1:0,0]}var x_=(n,t,e,i,s,r,a=0)=>({s:n,c:t,t:e,d:i,p:s,k:r,rz:a}),Ml="#2fc27a",Sl="#f0505a",bl="#f2cf63",Th="#f3e6cc";var __="#3b8cf0",v_="#f5832f",wh=[["DeepSeek",__],["Claude",v_],["Codex","#7c88ff"]],Lh=()=>{let n=[],t=xn(0,0,0),e=(...a)=>{let o=x_(...a);return/[，！。]/.test(o.s)&&!/^[买撤]/.test(o.s)&&(o.over=1),n.push(o),o},i=(a,o,l,c=0)=>a.clone().add(xn(o,l,c)),s=a=>{let o=Math.sin(a*91.7+4.1)*4375.8;return o-Math.floor(o)};[[0,6.9,.95],[1,5.72,1],[2,7.28,.95]].forEach(([a,o,l])=>{let c=e(wh[a][0],wh[a][1],o,l,xs(a).add(xn([.1,0,-.1][a],2.45,.9)),.52,[.06,-.05,.05][a]);c.tag=1}),e("\u4E70\uFF01",Ml,14.25,.7,Je(-150,700,1.5),.42,.12),e("\u64A4\uFF01",Sl,15.55,.55,Je(1420,1380,1.2),.4,-.1),e("\u4E70\uFF01",Ml,16.45,.5,Je(-150,700,1.4),.46,.16),e("\u64A4\uFF01",Sl,17.25,.45,Je(1420,1380,1.2),.44,-.14),e("\u4E70\u4E70\u4E70\uFF01",Ml,17.95,.5,Je(-60,640,1.7),.4,.1),e("\u64A4\u64A4\u64A4\uFF01",Sl,18.6,.5,Je(1300,1400,1.5),.38,-.1);for(let a=0;a<30;a++)for(let o of[0,1]){let l=19.25+a*.073+o*.035,c=s(a*2+o),h=s(a*5.3+o*9+2),f=a/30,u=e(o?"\u64A4":"\u4E70",o?Sl:Ml,l,.34,(o?Je(1075,1745):Je(250,1225)).add(xn((c-.5)*3.6,.1+h*2.5,c>.72?.8:-.9-h*.8)),.26+.22*f+.12*s(a+40+o),(c-.5)*.7);u.rush=1}e("\u4F46\u662F\uFF0C",bl,22.05,.72,Je(585,700,2.5),.52,.05),e("\u6211\u62D2\u7EDD\uFF01",bl,22.78,.92,Je(585,700,2.6),.74,-.04),e("\u2026\u2026\u624B\u3002",Th,25.5,.78,Je(640,860,1.5),.42,.05),oa.filter(a=>a.big).forEach(a=>{let o=lr[a.who].s.find(l=>Math.abs(l.t1-a.t)<.002);e("\u556A",Th,a.t,.3,i(o.b.p,.9,.5,.2),.24,(a.who-1)*.2)}),e("\u549A",Th,Ht.SNAP,.4,xn(6,1.7,5.2),.3,.1),e("\u556A",bl,Ht.TAPE,.45,Je(330,1300,1.75),.24,.12);let r=xn(fe.w/2+.3,2.5,-1.4).applyMatrix4(Ah);return e("\u505C\u3002",bl,Ht.OFF,1.05,i(r,-.9,-.2,-.6),.72,-.05),n},Xt=(n,t,e,i=[.5,.45,.3,.95])=>({p:xn(...n),l:xn(...t),f:e,F:i}),El=[[0,3.5,Xt([-1.2,13.6,33],[-.8,4.7,-2],37),Xt([-2.2,8.6,17],[-2.5,3,-5.5],34),"io"],[3.5,5.85,Xt([-2.4,4.6,5.4],[-2.55,2.75,-5.8],26),Xt([-2.4,4.2,4.2],[-2.55,2.7,-5.8],25),"l"],[5.85,8.05,Xt([-2.5,6.4,11.4],[-2.45,2,-5],36),Xt([-2.5,5.8,10.4],[-2.4,1.6,-4.6],36),"l"],[8.05,10.5,Xt([-.4,6.9,9.4],[-2.4,1.7,-4.2],38),Xt([.6,6.2,10.4],[-2.2,1.7,-3.4],38),"io"],[10.5,11.95,Xt([8.4,2.3,10.2],[.2,1.7,2.4],36),Xt([7.6,3.1,12.2],[1,.8,5],34),"io"],[11.95,14.5,Xt([-1,11.6,20.5],[1.05,.9,5.2],27),Xt([-1.2,10.4,20],[1.05,1.05,5],26),"l"],[14.5,19.2,Xt([-.9,9.4,18.6],[1.05,1.1,5.3],26),Xt([-.2,7.8,17.4],[1.05,1.1,5.7],25),"l"],[19.2,21.55,Xt([-.9,4.8,13.6],[.2,1.1,5.9],25),Xt([-.7,4.2,12.6],[.2,1.1,5.9],25),"l"],[21.55,23.8,Xt([.8,5,19],[1.05,1.35,6.6],28),Xt([.9,3.2,15.8],[1.05,1.3,6.6],28),"i"],[23.8,25.4,Xt([.9,3.4,17.6],[1.1,1.5,6.6],31),Xt([.6,5.6,18.2],[1,.9,6.8],30),"o"],[25.4,26.3,Xt([1.2,15.5,11.4],[1.25,0,7],31),Xt([1.2,15,11.2],[1.25,0,7],31),"l"],[26.3,28.45,Xt([12.6,5.2,12.2],[5.2,.75,5],27),Xt([12.2,5,13],[4.7,.75,5.7],29),"l"],[28.45,29.6,Xt([11.8,4.4,13],[5,1.15,5.5],31),Xt([11.4,4.5,13.8],[4.6,1,6],32),"o"],[29.6,30.75,Xt([2.6,5.4,19],[2,1,6.9],31),Xt([.9,4.6,17],[1.05,1.1,6.6],28),"io"],[30.75,31.9,Xt([-.2,4,14.8],[.95,1.1,6.6],27),Xt([.2,3.4,12.6],[.75,1.15,6.7],24),"io"],[31.9,33.05,Xt([1,3.8,16.8],[1.05,1.15,6.8],28),Xt([1.1,4,17.4],[1.1,1.2,6.8],28),"l"],[33.05,35.2,Xt([7.4,3.6,15.4],[3,.85,6],26),Xt([7.2,4.6,16.6],[2.4,.7,6],27),"l"],[35.2,37.6,Xt([-2.4,13.6,34],[-2.4,4.7,-2],40),Xt([-1.6,9.6,21],[-1.4,2.4,-1.4],36),"io"],[37.6,40,Xt([-2.5,6.4,11.4],[-2.45,2.2,-5],36),Xt([-2.5,5.9,9.6],[-2.45,2.4,-5.4],34),"o"],[40,44,Xt([-2.42,4.5,5],[-2.55,2.75,-5.8],26),Xt([-2.42,4.3,4.3],[-2.55,2.75,-5.8],24),"l"]],_d=[Xt([2.6,5.4,15],[2.2,.95,7.2],25),Xt([2.4,4.8,14],[2.2,.95,7.2],25)],y_={l:n=>n,io:n=>n*n*(3-2*n),i:n=>n*n,o:n=>1-(1-n)*(1-n)};function Rl(n,t){let e=El.length-1;for(;e&&El[e][0]>n;)e--;let[i,s,r,a,o]=El[e],l=y_[o](wl((n-i)/(s-i))),[c,h]=t?_d:[r,a],f={p:c.p.clone().lerp(h.p,l),l:c.l.clone().lerp(h.l,l),f:Tl(c.f,h.f,l),F:c.F,i:e},u=n>Ht.GRAB&&n<Ht.RIP?.05*(n-Ht.GRAB):0;for(let d of[Ht.RIP,Ht.OFF,...n<Ht.FAST?Kn:[]])n>=d&&(u+=(d===Ht.RIP?.5:.1)*Math.exp(-(n-d)*9));return f.p.x+=Math.sin(n*71)*u+Math.sin(n*.9)*.05,f.p.y+=Math.cos(n*83)*u+Math.sin(n*1.25)*.05,f}var Dh=n=>$i.reduce((t,e,i)=>t+md(n,e[0],e[0]+e[1])*[.72,.95,1][i],0);Qt.enabled=!1;var _s=n=>new G(...n),{T:mt,cl:Ii,ss:Zt,mix:_e}=Nh,mi=(n,t=!0)=>{let e=new wr(n);return e.generateMipmaps=t,e.minFilter=t?Zn:We,e.anisotropy=16,e};async function FM(n,t={}){let e=new al({canvas:n,antialias:!1,preserveDrawingBuffer:!!t.rec,powerPreference:"high-performance"});e.outputColorSpace=ns,e.autoClear=!1;let i=zf(),s=2048,r=new rn(s,s,{depthTexture:new Yn(s,s,wn),minFilter:Me,magFilter:Me}),a=new sn(30,1,.3,200),o=new Vs,l=new G(-7,11,-4.4),c=Qr(),h=ta(),f=fh(),u=F=>new G(0,0,1).transformDirection(F),d=new G(0,1,0),x=(F,A,at,Q)=>new G(A,at,Q).applyMatrix4(F),_={uFrame:{value:0},uTime:{value:0},uRes:{value:new Jt(1,1)},uPx:{value:1},uNoise:{value:Uf()},uDecal:{value:mi(i.canvas)},uShadow:{value:r.depthTexture},uShadowM:{value:new pe},uShadowOn:{value:1},uInk:{value:_s(Tt.ink)},uPaper:{value:_s(Tt.paper)},uChalk:{value:_s(Tt.paper)},uNight:{value:1},uHatch:{value:1},uDay:{value:0},uFeet:{value:Array.from({length:4},()=>new se)},uPh:{value:new se(fe.x,fe.z,Math.cos(fe.ry),Math.sin(fe.ry))},uKey:{value:Array.from({length:6},()=>new Jt(-1,0))},uDraw:{value:1},uBoil:{value:1},uMis:{value:.6},uWide:{value:1},uBias:{value:.09},uLineA:{value:1},uHullPx:{value:2.3},uHullBack:{value:.05},uHullShow:{value:1},uPool:{value:new se(-1.4,3,11.2,1)},uLampP:{value:l},uLampC:{value:new G(1.06,.99,.84)},uScrP:{value:[x(c,0,3.3,0),x(f,0,6,.2),x(h,0,.4,0)].map((F,A)=>new se(F.x,F.y,F.z,[9,17,10][A]))},uScrN:{value:[u(c),u(f),d]},uScrC:{value:[new G(.8,.92,1),new G(1,.52,.52),new G(.5,.7,.8)]}},p=(F,A,at={},Q={})=>new bn({vertexShader:F,fragmentShader:A,uniforms:{..._,...Q},...at}),m=(F,A,at={},Q=o)=>{let $=new Sn(F,A);return $.frustumCulled=!1,at.sh!==0&&$.layers.enable(1),Q.add($),$},y=Yf(i.box),T=p(Rf,Cf,{polygonOffset:!0,polygonOffsetFactor:1.2,polygonOffsetUnits:2,side:$e}),E=Rh();m(y.geometry("flat"),T);let C=y.geometry("round");m(C,T),m(C,p(eh,nh,{side:Ze}),{sh:0}),m(ah(y.lines,{order:!1,seg:3}),p(ih,sh,{transparent:!0,depthWrite:!1,side:$e}),{sh:0}).renderOrder=2;let S=(F,A,at,Q,$,wt,Vt,re)=>{let De=m(new dn(A,at),p(Pf,If,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},{map:{value:F},uOn:{value:1}}),{sh:0});return De.renderOrder=1,De.matrixAutoUpdate=!1,De.matrix.copy(Q).multiply(new pe().makeTranslation($,wt,Vt)),re&&De.matrix.multiply(new pe().makeRotationX(-Math.PI/2)),De.material.uniforms},g={gone:[0,0,0],life:[0,0,0],ring:[0,0,0],tape:0,cur:1},b=mi(yl(g));S(b,ze.sw,ze.sh,c,0,3.52,.03);let D=(F,A,at)=>{let Q=document.createElement("canvas");Q.width=F*at,Q.height=A*at;let $=Q.getContext("2d");return $.scale(at,at),$},I=t.small?.62:1,B=D(1080,1920,I),W=mi(B.canvas),N=D(1170,2532,I),V=mi(N.canvas);lh(B,Jr(0)),ph(N,{}),S(W,On.w,On.w/1080*1920*.985,f,0,6.28,.02);let X=fe.w-.26,j=S(V,X,X*2532/1170,h,0,fe.h+.012,0,1),H={c:{},ct:{toast:"\u5DF2\u64A4\u5355"},cp:{open:1,cancel:1},o:{open:1},ot:{open:1,toast:"\u4E0B\u5355\u6210\u529F"},bp:{buy:1}},et="",q=-1,it=null,Et=[[0,17,4],[15.8,18,4],[18,18,3],[20.2,19,3],[21.9,20,2],[25.4,21,2],[29.6,23,2],[31.2,24,1]],Ct={},$t=(F,A,at)=>Ct[[F,A,at]]||=mi(Sh(F,A,at)),K={uUnder:{value:new se(0,0,0,.001)},uUnderC:{value:_s([1,1,1])},uLit:{value:1}},yt=[],Pt=new pe().makeTranslation(0,fe.h+.02,0).multiply(new pe().makeScale(1,-1,1)).multiply(new pe().makeTranslation(0,-fe.h-.02,0)),Lt=(F,A,at,Q={})=>{let $={map:{value:A},uCurl:{value:60},uBend:{value:0},uPeel:{value:new se(0,0,1,.6)},uUnder:{value:new se},uUnderC:{value:_s([1,1,1])},uLit:K.uLit,...Q},wt=m(F,p(Yr,cl,{side:$e},$),{},at);Object.assign($,{uZ:{value:0},uSide:{value:0},uMir:{value:0},uFoot:{value:fe.h+.02}}),Object.assign(wt.material.uniforms,$),wt.renderOrder=3,wt.userData={u:$,dep:p(Yr,Lf,{side:$e},$),side:[]};for(let re=1;re<=5;re++){let De=m(F,p(Yr,cl,{side:$e},{...$,uZ:{value:re*3.4},uSide:{value:re===5?1.01:1.6}}),{sh:0},wt);De.renderOrder=3,wt.userData.side.push(De)}let Vt=m(F,p(Yr,cl,{side:$e,blending:go,depthTest:!1,depthWrite:!1},{...$,uMir:{value:1}}),{sh:0});return Vt.renderOrder=2,Vt.matrixAutoUpdate=!1,wt.userData.mir=Vt,yt.push(wt),wt},ft=_l.map((F,A)=>{let at=F.x1-F.x0,Q=F.y1-F.y0,$=new dn(at,Q,24,24);$.translate((F.x0+F.x1)/2-F.cx,Q/2-ps,0);let wt=new ri;return wt.rotation.order="YXZ",o.add(wt),{G:wt,m:Lt($,$t(A,0),wt),i:A,w:at,h:Q}}),Bt=new dn(230,130,10,1);Bt.translate(95,0,0);let Ae=[mi(vl(0)),mi(vl(1))],Dt=Lt(Bt,Ae[0],ft[1].G),ee=Lt(Bt,Ae[0],ft[1].G),qt=Lt(Bt,Ae[1],o);qt.rotation.order="YXZ";for(let F of[Dt,ee,qt])F.userData.u.uCurl.value=0;let jt=new dn(128,58,12,1),Re=Lt(jt,mi(Eh()),ft[1].G),ce=Lt(new dn(1,1,30,1),mi(bh()),o);Re.userData.u.uCurl.value=ce.userData.u.uCurl.value=0,ce.userData.side.forEach(F=>F.visible=!1),ce.userData.u.uSide.value=-1,ce.material.uniforms.uSide.value=-1;let Fe=Lt(new dn(1,1,40,1),ce.userData.u.map.value,o);Fe.userData.u.uCurl.value=0,Fe.userData.u.uSide.value=Fe.material.uniforms.uSide.value=-1,Fe.userData.side.forEach(F=>F.visible=!1);let ve=Zf(),Ve=new ri,Oe={uObj:{value:new Jt}};o.add(Ve);{let F=ve.geometry("flat"),A=ve.geometry("round");m(F,T,{},Ve),m(A,T,{},Ve),m(A,p(eh,nh,{side:Ze,defines:{DYN:1}},Oe),{sh:0},Ve),m(ah(ve.lines,{order:!1,seg:3}),p(ih,sh,{transparent:!0,depthWrite:!1,side:$e,defines:{DYN:1}},Oe),{sh:0},Ve).renderOrder=2}let Ke=Lh().concat([{s:"\u523A\u5566",c:"#f2cf63",t:mt.RIP+.04,d:.62,p:Je(560,600,2.6),k:.92,rz:.16,top:1}]),cn={},hn=Ke.map(F=>{let A=cn[F.s+F.c]||=mi(F.tag?Xf(F.s,F.c):Wf(F.s,F.c,F.o)),at=A.image.width,Q=A.image.height,$=m(new dn(at*.0062,Q*.0062),new Hs({map:A,transparent:!0,alphaTest:F.slow?.02:.4,depthTest:!(F.top||F.over)}),{sh:0});return $.renderOrder=F.top||F.over?9:4,$.visible=!1,$}),U=new Un(-ze.tilt,ze.ry,0,"YXZ"),on={v:""},Yt=new G,ye=9.9/2048,pt=(F,A)=>{let at=[6.75,5.75,7.15][F],Q=mt.LEAP+.22*F,$=_e(ye,.0036,Zt(A,at,at+.5));return $=_e($,.0031,Zt(A,Q,Q+.8)),$=_e($,.0036,Zt(A,36,36.5)),_e($,ye,Zt(A,Pi[F]-.5,Pi[F]))},xe=0,Ft={flat:0,poke:[-9,-9,-9]};function Gt(F){let A=Math.floor(F*12+1e-4)/12;_.uFrame.value=Math.floor(xe*8)%3,_.uTime.value=t.rec?A:Math.floor(xe*12)/12;let at=Zt(F,mt.DAWN,mt.DAWN+2.2);_.uDay.value=at,_.uPool.value.w=1-.9*Zt(F,mt.DAWN+.4,mt.DAWN+1.8);let Q=Ph(F);{let de=F>=mt.OFF&&F<mt.DAWN+.8?it??=t.rec?mt.OFF:xe:(it=null,t.rec?F:xe),Ce=F<mt.PHONE?1:F<mt.RIP?1.6:1,je=Jr(de,Ce),Qe=Et.reduce((un,ys)=>F>=ys[0]?ys:un),zn=Kn.filter(un=>un<=F).length,Qn=[Q.key,je.k,Ce,Qe[1],Qe[2]].join();Q.on&&Qn!==et&&(et=Qn,ph(N,{...H[Q.key],m:je,time:"03:"+Qe[1],bat:Qe[2],at:`03:${Qe[1]}:${String(7+zn*17%50).padStart(2,"0")}`}),V.needsUpdate=!0);let vs=Math.floor(je.k/2);vs!==q&&(q=vs,lh(B,je),W.needsUpdate=!0)}j.uOn.value=Q.on;let $=_.uScrC.value[2],wt=_.uScrP.value[2];wt.w=Q.on*(7+4*Math.max(Q.gr,Q.rd)),$.set(.55,.72,.85).lerp(Yt.set(.25,1.05,.6),Ii(Q.gr)).lerp(Yt.set(1.1,.35,.42),Ii(Q.rd)),_.uScrP.value[0].w=9*(1-at*.8),_.uScrP.value[1].w=17*(1-at*.8),K.uLit.value=F>mt.OFF&&F<mt.DAWN?.75:_e(.9,1,at);let Vt=[0,1,2].map(de=>F>=pi[de][0]&&F<Pi[de]?1:0),re=[0,1,2].map(de=>F<Pi[de]?0:1-Zt(F,Pi[de]+.55,Pi[de]+1.5)),De=Al.map(([de,Ce],je)=>Vt[je]||F>20?0:Ii((A-de)/(Ce-de))),Bn=Math.floor(F*1.6)%2,Pn=[Vt,re.map(de=>de.toFixed(2)),De.map(de=>de.toFixed(2)),Bn,F>mt.TAPE].join();Pn!==on.v&&(on.v=Pn,yl({gone:Vt,life:re,ring:De,tape:F>mt.TAPE,cur:Bn}),b.needsUpdate=!0);let In=0,jn=_.uKey.value;return jn.forEach(de=>de.set(-1,0)),E.forEach(de=>de.s.forEach((Ce,je)=>{if(!Ce.b.id||In>5)return;let Qe=de.s[je+1]?.t0??99;F>Ce.t1-.02&&F<Qe+.15&&jn[In++].set(Ce.b.id,.11*Zt(F,Ce.t1-.02,Ce.t1+.03)*(1-Zt(F,Qe,Qe+.12)))})),{t:F,q:A,P:Q,gone:Vt,day:at}}function w(F){let{q:A}=F,at=Ih(A),Q=A>=mt.RIP&&A<43,$=Ch(A);ft.forEach((v,R)=>{let z=v.G,L=E[R].get(A),O=pt(R,A),[ot,St]=pi[R];if(z.visible=!!F.gone[R],!z.visible)return;let lt=v.m.userData.u;!t.rec&&R<2&&!at[R]&&(xe+R*1.7)%4.3<.13&&(at[R]=1);let xt=xe-Ft.poke[R];xt<.7&&(at[R]=xt<.5?3:1),lt.map.value=$t(R,at[R],R===1&&Q?1:0),v.m.userData.side.forEach(_t=>_t.visible=!0),z.position.copy(L.p);let Rt=Math.atan2(a.position.x-L.p.x,a.position.z-L.p.z)*.82,Nt=Math.hypot(a.position.x-L.p.x,a.position.z-L.p.z),Ut=-Math.min(.75,Math.atan2(a.position.y-L.p.y,Nt)*.52),dt=0,It=1,te=L.sq;if(lt.uPeel.value.set(0,0,1,.7),lt.uBend.value=0,lt.uCurl.value=70+(L.air?40:0),R===0&&(It=L.vx<-.4&&A<13||A>36.1?-1:1,A>27&&A<30.05&&(It=A<28.4?1:-1),A>=mt.GRAB-.2&&A<mt.RIP&&(It=-1)),L.air){let _t=Math.sin(L.k*Math.PI);dt+=L.s.flop?(R?-1:1)*_e(.55,-.05,L.k):L.s.big?[.5,-.25,-.6][R]*_t:L.s.fall?(R?-1:1)*6.283*L.k:(L.vx>0?-1:1)*.22*_t,L.s.in&&(Ut=_e(Ut,-ze.tilt,L.k),Rt=_e(Rt,ze.ry,L.k))}else dt+=Math.sin(xe*2.1+R*2)*.025,t.rec||(te*=1+.012*Math.sin(xe*3.4+R)),L.s.flop&&L.since<.5&&(dt+=(R?-1:1)*-.05);if(R===2&&A>26.95&&A<mt.SNAP){let _t=Math.max(...$i.map(Se=>Zt(A,Se[0]-.12,Se[0]+.1)*(1-Zt(A,Se[0]+Se[1],Se[0]+Se[1]+.16))));dt=-.16-.5*_t+Math.sin(A*46)*.04*_t,te*=1-.08*_t}if(R===2&&A>mt.SNAP&&A<mt.SNAP+.45&&(dt=-.9*(1-Zt(A,mt.SNAP+.1,mt.SNAP+.45))),L.s.fall&&!L.air&&(Ut=R?-1:-.9,dt+=R?-.35:.3,A>mt.SILENT+.3)){let _t=Zt(A,mt.SILENT+.3,mt.SILENT+.6);Ut=_e(Ut,-.2,_t),dt*=1-_t}if(A>=mt.CALL&&A<mt.GRAB&&!L.air&&(te*=1+.03*Math.sin(A*40)),A<St+.02&&A<20){v.m.userData.side.forEach(gi=>gi.visible=!1),z.rotation.copy(U),z.scale.setScalar(O);let _t=Ii((A-ot)/(St-ot)),Se=(v.w+v.h*.7)*.62;lt.uCurl.value=0,lt.uBend.value=9*Zt(_t,0,.15)*(1-Zt(_t,.2,.4));let ae=Zt(_t,.18,.85);lt.uPeel.value.set(_e(Se,-v.w*.05,ae),_e(34,60,ae),R===2?-1:1,.8),_t>.85&&(lt.uPeel.value.x=_e(-v.w*.05,Se,(_t-.85)/.15));return}if(A>=mt.GRAB&&A<mt.RIP&&(Yt.set(1,0,0).applyAxisAngle(d,fe.ry),z.position.addScaledVector(Yt,$*.42),dt+=-$*(R===1?.22:.16),R!==1&&(dt+=(R?-1:1)*(.18+Math.abs($)*.1))),R===1&&A>33.8&&A<mt.OFF+.5){let _t=Zt(A,33.8,33.95)*(1-Zt(A,34,mt.OFF));dt+=-.25*_t+.32*Zt(A,34.05,mt.OFF)*(1-Zt(A,mt.OFF+.15,mt.OFF+.45))}if(Ft.flat>.001&&A>8&&(Ut=_e(Ut,-1.46,Ft.flat),dt*=1-Ft.flat,z.position.y+=.05*Ft.flat),xt<.55){let _t=1-(1-xt/.55)**2;Rt+=6.2832*_t,z.position.y+=.7*Math.sin(Math.min(1,xt/.5)*Math.PI)}L.s.fall||(z.position.y+=Math.abs(Math.sin(dt))*[235,140,70][R]*O*(L.air?1-Math.sin(L.k*Math.PI):1)),z.rotation.set(Ut,Rt,dt);let Wt=1/Math.sqrt(Math.max(.4,te));z.scale.set(O*Wt*It,O*te,O);let ne=lt.uUnder.value,Ne=F.P.on&&L.p.y<3?1:0;ne.set(0,L.p.y-(L.air?.6:.1),0,Ne?.35+.9*Math.max(F.P.gr,F.P.rd):.001),lt.uUnderC.value.set(.6,.75,.85).lerp(_s([.18,.95,.52]),Ii(F.P.gr)).lerp(_s([1,.22,.32]),Ii(F.P.rd))});let wt=ft[1],Vt=wt.G.visible,re=Math.sin(A*9)*.12,De=A>mt.CALL&&A<mt.GRAB,Bn=E[1].get(A),Pn=.25+re*.3,In=.25-re*.3,jn=.62,de=.62;if((A<pi[1][1]+.02&&A<20||A>Pi[1]-.08)&&(Pn=In=0,jn=de=.5),Bn.air&&(Pn=In=.7),De&&(Pn=.5+re*3,In=.5-re*3),A>=mt.GRAB-.1&&A<mt.RIP){let v=R=>Yt.copy(R.G.position).sub(wt.G.position).length();jn=Ii((v(ft[0])/.0031-210)/190,.62,2.4),de=Ii((v(ft[2])/.0031-210)/190,.62,2.4),Pn=In=-.02}A>mt.TAPE+.5&&A<32.9&&(Pn=.7+Math.sin(A*14)*.35,In=.7-Math.sin(A*14)*.35),A>33.8&&A<mt.OFF+.4&&(Pn=0,jn=.9),Dt.visible=Vt&&(A<mt.RIP||A>=mt.TAPE-.02),ee.visible=Vt&&!(A<20&&A>pi[1][0]+.2&&A<pi[1][1]-.06),A<20&&A>pi[1][0]+.5&&A<pi[1][1]-.06&&(Dt.visible=!1),Dt.position.set(-150,185,-5),ee.position.set(150,185,-5),Dt.rotation.set(0,0,-Pn),ee.rotation.set(0,0,In),Dt.scale.set(-jn,.62,1),ee.scale.set(de,.62,1),Re.visible=Vt&&A>=mt.TAPE,Re.position.set(-172,186,9),Re.rotation.set(0,0,-.42),Re.scale.setScalar(.95);for(let v of[Dt,ee,Re])v.userData.u.uUnder.value.copy(wt.m.userData.u.uUnder.value),v.userData.u.uUnderC.value.copy(wt.m.userData.u.uUnderC.value);if(qt.visible=A>=mt.RIP&&A<mt.TAPE-.02,qt.visible){let v=.0031*_e(1.15,.8,Zt(A,mt.SILENT-.3,30)),R=Je(330,1480,.7),z=Je(520,1980,.05),L=Ii((A-mt.RIP)/1.55),O=L;if(A<29.95)qt.position.copy(R).lerp(z,O),qt.position.y+=1.5*4*O*(1-O),qt.rotation.set(_e(0,-1.5,Zt(O,.5,1)),.1,_e(0,9.6,O)),O>=1&&(qt.position.y=z.y+Math.abs(Math.sin((A-mt.RIP-1.55)*16))*.22*Math.exp(-(A-mt.RIP-1.55)*6)),qt.scale.set(v,v,v);else{let ot=Zt(A,30,30.6);Yt.set(-150,185,8).applyMatrix4(wt.G.matrixWorld),qt.position.copy(z).lerp(Yt,ot),qt.position.y+=Math.sin(ot*Math.PI)*.6,qt.rotation.set(_e(-1.5,wt.G.rotation.x,ot),_e(.1,wt.G.rotation.y,ot),_e(9.6,9.42478,ot)+0),qt.scale.set(v,v,v)}qt.userData.u.uUnder.value.set(0,0,0,.001)}let Ce=mn.h/2-.01,je=Math.max(...$i.map(v=>Zt(A,v[0]-.1,v[0]+.05)*(1-Zt(A,v[0]+v[1],v[0]+v[1]+.2)))),Qe=Dh(A),zn=mn.x-.1*je-.05*Qe,Qn=mn.z+.08*je+.04*Qe;Ve.position.set(zn,.01,Qn),Ve.rotation.y=-Qe/mn.r+(A>mt.SNAP?.35*Math.exp(-(A-mt.SNAP)*5)*Math.sin((A-mt.SNAP)*22):0);let vs=pt(2,A),un=(v,R,z)=>new G(R*pt(v,A),z*pt(v,A),34*pt(v,A)).applyQuaternion(ft[v].G.quaternion).add(ft[v].G.position),ys=Zt(A,26.82,27),Ms=A>=mt.SNAP,cr=new G(4.95,Ce+.03,5.98);{let v=new G(5.72,Ce+.12,5.42+.04*Math.sin(A*3)),R=Ms?cr.clone().lerp(v,Zt(A,mt.SNAP,mt.SNAP+.22)):v.clone().lerp(un(2,62,78),ys),z=R.x-zn,L=R.z-Qn,O=Math.hypot(z,L),ot=Math.atan2(L,z)-Math.acos(Math.min(1,mn.r/O)),St=[zn+Math.cos(ot)*mn.r,Qn+Math.sin(ot)*mn.r],lt=Fe.geometry.attributes.position,xt=lt.count/2,Rt=14,Nt=Ms?.1*Math.exp(-(A-mt.SNAP)*4):.015*je;for(let Ut=0;Ut<xt;Ut++){let dt,It=Ce+.01,te;if(Ut<Rt){let Wt=ot-1.5*(1-Ut/(Rt-1));dt=zn+Math.cos(Wt)*(mn.r+.012),te=Qn+Math.sin(Wt)*(mn.r+.012)}else{let Wt=(Ut-Rt+1)/(xt-Rt),ne=(1-je)*.1*Math.sin(Wt*3.14);dt=_e(St[0],R.x,Wt)+ne*.7,te=_e(St[1],R.z,Wt)+ne*.5,It=_e(Ce+.01,R.y,Wt*Wt)+Math.sin(Wt*12+A*60)*Nt*Math.sin(Wt*3.14)}It=Math.max(It,Ce+.01),lt.setXYZ(Ut,dt,It+Ce,te),lt.setXYZ(Ut+xt,dt,It-Ce,te)}lt.needsUpdate=!0,Fe.userData.u.uUnder.value.set(0,0,0,.001)}if(ce.visible=Ms&&A<mt.TAPE,ce.visible){let v=Zt(A,mt.SNAP+.34,mt.SNAP+.56),R=A>30?un(2,_e(62,-110,Zt(A,30,30.2)),_e(78,120,Zt(A,30,30.2))):un(2,62,78),z=un(0,A>30.1?250:200,110),L=Zt(A,mt.SNAP,mt.SNAP+.3),O=cr.clone().lerp(R.clone().add(new G(1.35,-.2,-1)),L*.55);O.y=Math.max(O.y,Ce+.02),O.lerp(z,v);let ot=R,St=Zt(A,mt.TAPE-.3,mt.TAPE-.02);if(St>0){let dt=new G(-172,186,26).applyMatrix4(wt.G.matrixWorld),It=new G(.19,.09,0);O.lerp(dt.clone().sub(It),St),ot.lerp(dt.clone().add(It),St)}let lt=O.distanceTo(ot),xt=.22*v*Math.min(1,1.6/lt)*(1-St),Rt=.2*(1-v)*Math.exp(-(A-mt.SNAP)*3),Nt=ce.geometry.attributes.position,Ut=Nt.count/2;for(let dt=0;dt<Ut;dt++){let It=dt/(Ut-1),te=_e(O.x,ot.x,It),Wt=_e(O.z,ot.z,It)+Math.cos(It*9+A*31)*Rt*.6,ne=Ce*_e(1,.62,St),Ne=Math.max(_e(O.y,ot.y,It)-xt*4*It*(1-It)+Math.sin(It*11+A*40)*Rt*(1-It*.7),ne+.02+(Wt>2.6&&te<3.1?fe.h:0));Nt.setXYZ(dt,te,Ne+ne,Wt+.02),Nt.setXYZ(dt+Ut,te,Ne-ne,Wt-.02)}Nt.needsUpdate=!0,ce.userData.u.uUnder.value.set(0,0,0,.001)}let la=Math.cos(fe.ry),ca=Math.sin(fe.ry),ha=v=>{let R=v.x-fe.x,z=v.z-fe.z,L=R*la-z*ca,O=R*ca+z*la;return Math.abs(L)<fe.w*.62&&Math.abs(O)<fe.l*.54},hr=_.uFeet.value;ft.forEach((v,R)=>{let z=v.G.position,L=Math.max(0,z.y-fe.h-.02),O=v.G.visible&&A>mt.LEAP&&ha(z)&&A<37;hr[R].set(z.x,z.z-.02,[.86,.62,.46][R]*(1+L*.5),O?Math.max(0,1-L/1.6):0)});{let v=qt.position,R=Math.max(0,v.y-fe.h-.05);hr[3].set(v.x+.12,v.z,.42*(1+R*.6),qt.visible&&A<30&&ha(v)?Math.max(0,1-R/1.4):0)}o.updateMatrixWorld(),yt.forEach(v=>{let R=v.visible&&v!==ce&&v!==Fe&&A>mt.LEAP&&A<37;for(let L=v.parent;L;L=L.parent)R=R&&L.visible;let z=v.userData.mir;z.visible=R,R&&(z.matrix.multiplyMatrices(Pt,v.matrixWorld),z.matrixWorld.copy(z.matrix))})}let M=F=>Ke.forEach((A,at)=>{let Q=hn[at],$=F-A.t;if(Q.visible=$>=0&&$<A.d,!Q.visible)return;let wt=Math.min(1,Math.floor($*24)/24/.13),Vt=1+2.7*(wt-1)**3+1.7*(wt-1)**2,re=$>A.d-.08?.8:1,De=Math.floor(F*12);if(Q.position.copy(A.p),A.to&&Q.position.lerp(A.to,Zt($,.16,.42)),A.top&&Q.position.copy(a.position).add(Yt.set(0,.13,-1).applyQuaternion(a.quaternion).multiplyScalar(6)),Q.quaternion.copy(a.quaternion),Q.rotateZ(A.rz+Math.sin(De*2.4)*(A.slow?.012:.035)),A.slow){Q.position.y+=$*.22+Math.sin(De*1.7)*.03,a.aspect<.9&&(a.updateMatrixWorld(),Yt.copy(Q.position).project(a),Math.abs(Yt.x)>.7&&(Yt.x=Math.sign(Yt.x)*(.74+.06*Math.sin(A.t*40)),Q.position.copy(Yt.unproject(a))));let Bn=Math.min(1,$/.4)*Math.min(1,(A.d-$)/.3);Q.scale.setScalar(Math.max(.01,A.k*(.7+.3*Bn))),Q.material.opacity=Bn;return}if(A.rush){Q.scale.setScalar(A.k*(.55+Math.min(1,$/.1)*.6+$*.5));return}Q.scale.setScalar(Math.max(.01,A.k*Vt*re*(A.top?.55+.12*$:1)))}),k=new sn(100,1,1.5,60);k.position.copy(l),k.up.set(0,0,-1),k.lookAt(-4,0,2.2),k.updateMatrixWorld(),k.layers.set(1);let st=[];o.traverse(F=>{F.userData.dep&&st.push(F)});let tt=()=>{_.uShadowM.value.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),_.uShadow.value=null;let F=st.map(A=>{let at=A.material;return A.material=A.userData.dep,at});e.setRenderTarget(r),e.clear(),e.render(o,k),e.setRenderTarget(null),st.forEach((A,at)=>A.material=F[at]),_.uShadow.value=r.depthTexture},ct=[],gt=new Vs,J=new rs,Y={map:{value:null},map2:{value:null},uRes:_.uRes,uPx:_.uPx,uInk:_.uInk,uPaper:_.uPaper,uSplit:{value:1},uTwo:{value:0},uImp:{value:0},uFast:{value:0},uFr:{value:0},uDark:{value:0},uStop:{value:new se},uSepia:{value:0},uFoc:{value:new se}};gt.add(new Sn(new dn(2,2),new bn({vertexShader:Df,fragmentShader:Nf,uniforms:Y,depthTest:!1}))),gt.children[0].frustumCulled=!1;let ht=0,At=0,P=(F,A)=>{ht=F,At=A,e.setPixelRatio(1),e.setSize(F,A,!1),_.uRes.value.set(F,A),_.uPx.value=Math.max(.75,Math.min(F/620,A/860)),ct.forEach(at=>at.dispose()),ct.length=0;for(let at=0;at<2;at++)ct.push(new rn(F,A,{samples:t.aa??4}))},Z=(F,A=0)=>{a.position.copy(F.p);{let at=ht/At;a.fov=at>1?F.f*.92:at<.78?114.592*Math.atan(Math.tan(F.f/114.592)*_e(1,.8/at,.8)):F.f}a.aspect=ht/At,A?a.setViewOffset(ht,At,A*ht,0,ht,At):a.clearViewOffset(),a.updateProjectionMatrix(),a.lookAt(F.l),F.i===16&&ht/At<.78&&a.rotateY(-.03),a.updateMatrixWorld()},rt=(F,A,at,Q)=>{Z(F,A),w(at),o.updateMatrixWorld(),w(at),M(at.t),Q||tt(),e.setRenderTarget(ct[Q]),e.setClearColor(1774112,1),e.clear(),e.render(o,a),e.setRenderTarget(null)},ut=(F,A=F,at)=>{xe=A,at&&Object.assign(Ft,at);let Q=Gt(F),$=F>=mt.FAST&&F<mt.GRAB-.45,wt=Rl(F);rt(wt,$?.235:0,Q,0),$&&rt(Rl(F,1),-.235,Q,1),Y.map.value=ct[0].texture,Y.map2.value=ct[1].texture,Y.uTwo.value=$?Math.min(1,(F-mt.FAST)/.12):0;let Vt=F-mt.RIP;Y.uImp.value=Vt>=0&&Vt<.085?1:Vt>=.085&&Vt<.17?2:Vt>=.17&&Vt<.25?1:0,Y.uFast.value=Math.max(Vt>=0?1-Zt(Vt,.2,.7):0,F>mt.LEAP&&F<mt.LEAP+1.2?.8*Zt(F,mt.LEAP,mt.LEAP+.15)*(1-Zt(F,mt.LEAP+.7,mt.LEAP+1.2)):0,$?.35*Zt(F,20.4,21.3):0);{let re=F-mt.OFF;Yt.set(fe.w/2,.2,-.9).applyMatrix4(h).project(a);let De=re<0||re>1.05?0:re<.5?2.3*(1-(1-re/.5)**3):2.3*(1-((re-.5)/.55)**2);Y.uStop.value.set(Yt.x*.5+.5,Yt.y*.5+.5,De,Zt(F,mt.OFF+.3,mt.OFF+.5)*(1-Zt(F,mt.DAWN+.5,mt.DAWN+2))),Y.uSepia.value=0}Y.uFr.value=Math.floor(F*12)%7,Y.uFoc.value.set(...wt.F),Y.uDark.value=t.rec?1-Zt(F,0,.7)+Zt(F,mt.END-.7,mt.END-.05):0,e.render(gt,J)},vt=new Ir;return{draw:ut,size:P,hit:(F,A)=>{vt.setFromCamera(new Jt(F,A),a);let at=vt.intersectObjects(ft.filter(Q=>Q.G.visible).map(Q=>Q.m),!1)[0];return at?ft.findIndex(Q=>Q.m===at.object):-1},r:e,T:mt,CUES:{T:mt,BUY:Kn,CANCEL:Ci,L:oa,RINGS:Al,PEEL:pi,TUGS:$i},dbg:{u:_,cam:a,sc:o,who:ft}}}export{ud as pg,FM as scene};
/*! For license information please see film-LULWQCMW.js.LEGAL.txt */
