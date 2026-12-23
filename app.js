(()=>{var Tx=Object.defineProperty;var Ex=(s,t,e)=>t in s?Tx(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Nt=(s,t,e)=>Ex(s,typeof t!="symbol"?t+"":t,e);var Em=0,Pf=1,Am=2;var Va=1,Kc=2,Po=3,er=0,Un=1,Ei=2,Cr=0,Io=1,If=2,Lf=3,Df=4,Cm=5;var Rr=100,Rm=101,Pm=102,Im=103,Lm=104,Dm=200,Nm=201,Om=202,Um=203,Nf=204,Of=205,Fm=206,Bm=207,zm=208,km=209,Vm=210,Gm=211,Hm=212,Wm=213,Xm=214,xc=0,vc=1,yc=2,Mo=3,Sc=4,Mc=5,bc=6,wc=7,Uf=0,qm=1,Ym=2,ns=0,Ff=1,Bf=2,zf=3,kf=4,Vf=5,Gf=6,Hf=7;var Wf=300,ws=301,nr=302,Ga=303,Ha=304,Tc=1e3,Ji=1001,Ec=1002,Be=1003,Qc=1004;var Xf=1005;var Nn=1006,Zm=1007;var Pr=1008;var Jn=1009,qf=1010,Yf=1011,Lo=1012,jc=1013,Vi=1014,hi=1015,Gi=1016,th=1017,eh=1018,Ir=1020,Zf=35902,Jf=35899,$f=1021,Kf=1022,Hi=1023,Ki=1026,is=1027,nh=1028,ih=1029,ir=1030,sh=1031;var rh=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,uh=37492,fh=37496,dh=37488,ph=37489,Za=37490,mh=37491,gh=37808,_h=37809,xh=37810,vh=37811,yh=37812,Sh=37813,Mh=37814,bh=37815,wh=37816,Th=37817,Eh=37818,Ah=37819,Ch=37820,Rh=37821,Ph=36492,Ih=36494,Lh=36495,Dh=36283,Nh=36284,Ja=36285,Oh=36286;var va=2300,Ac=2301,gc=2302,bf=2303,wf=2400,Tf=2401,Ef=2402;var Jm=3200;var Uh=0,$m=1,Ts="",Ln="srgb",ya="srgb-linear",Sa="linear",Se="srgb";var _c=7680;var Km=519,Qm=512,jm=513,tg=514,Qf=515,eg=516,ng=517,jf=518,td=519,ig=35044,ed=35048;var nd="300 es",wi=2e3,bo=2001;function Ax(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Cx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cx.Float16Array=Float16Array);function Rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sg(){let s=Ma("canvas");return s.style.display="block",s}var Qp={},wo=null;function id(...s){let t="THREE."+s.shift();wo?wo("log",t,...s):console.log(t,...s)}function rg(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=rg(s);let t="THREE."+s.shift();if(wo)wo("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Xt(...s){s=rg(s);let t="THREE."+s.shift();if(wo)wo("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $i(...s){let t=s.join(" ");t in Qp||(Qp[t]=!0,Yt(...s))}function og(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ag={[xc]:xc,[yc]:bc,[Sc]:Sc,[Mo]:Mc,[vc]:vc,[bc]:yc,[wc]:wc,[Mc]:Mo},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qu=Math.PI/180,Cc=180/Math.PI;function $a(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function me(s,t,e){return Math.max(t,Math.min(e,s))}function Px(s,t){return(s%t+t)%t}function ju(s,t,e){return(1-e)*s+e*t}function Fh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function sd(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ix(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Lx(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var cd=class cd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cd.prototype.isVector2=!0;var ue=cd,ji=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let _=1-a;if(p<.9995){let S=Math.acos(p),L=Math.sin(S);_=Math.sin(_*S)/L,a=Math.sin(a*S)/L,l=l*_+d*a,c=c*_+f*a,h=h*_+g*a,u=u*_+x*a}else{l=l*_+d*a,c=c*_+f*a,h=h*_+g*a,u=u*_+x*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hd=class hd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tf.copy(this).projectOnVector(t),this.sub(tf)}reflect(t){return this.sub(tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hd.prototype.isVector3=!0;var it=hd,tf=new it,jp=new ji,ud=class ud{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],_=i[6],S=i[1],L=i[4],y=i[7],w=i[2],b=i[5],m=i[8];return r[0]=o*x+a*S+l*w,r[3]=o*p+a*L+l*b,r[6]=o*_+a*y+l*m,r[1]=c*x+h*S+u*w,r[4]=c*p+h*L+u*b,r[7]=c*_+h*y+u*m,r[2]=d*x+f*S+g*w,r[5]=d*p+f*L+g*b,r[8]=d*_+f*y+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ef.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ef.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ef.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ud.prototype.isMatrix3=!0;var Kt=ud,ef=new Kt,tm=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),em=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dx(){let s={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(i.r=So(i.r),i.g=So(i.g),i.b=So(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ts?Sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ya]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:tm,fromXYZ:em,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:tm,fromXYZ:em,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),s}var pe=Dx();function Ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function So(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var oo,Rc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{oo===void 0&&(oo=Ma("canvas")),oo.width=t.width,oo.height=t.height;let i=oo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=oo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nx=0,To=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=$a(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(nf(i[o].image)):r.push(nf(i[o]))}else r=nf(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function nf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Rc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Ox=0,sf=new it,On=class s extends Qi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ji,i=Ji,r=Nn,o=Pr,a=Hi,l=Jn,c=s.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=$a(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tc:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tc:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Wf;On.DEFAULT_ANISOTROPY=1;var fd=class fd{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,y=(f+1)/2,w=(_+1)/2,b=(h+d)/4,m=(u+x)/4,M=(g+p)/4;return L>y&&L>w?L<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(L),i=b/n,r=m/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=m/r,i=M/r),this.set(n,i,r,e),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fd.prototype.isVector4=!0;var Ie=fd,Pc=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new To(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $c=class $c{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,p)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=g,_[11]=x,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $c().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ao.setFromMatrixColumn(t,0).length(),r=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ux,t,Fx)}lookAt(t,e,n){let i=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ws.crossVectors(n,oi),Ws.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ws.crossVectors(n,oi)),Ws.normalize(),Wl.crossVectors(oi,Ws),i[0]=Ws.x,i[4]=Wl.x,i[8]=oi.x,i[1]=Ws.y,i[5]=Wl.y,i[9]=oi.y,i[2]=Ws.z,i[6]=Wl.z,i[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],_=n[14],S=n[3],L=n[7],y=n[11],w=n[15],b=i[0],m=i[4],M=i[8],D=i[12],v=i[1],R=i[5],A=i[9],P=i[13],I=i[2],U=i[6],F=i[10],N=i[14],z=i[3],B=i[7],T=i[11],G=i[15];return r[0]=o*b+a*v+l*I+c*z,r[4]=o*m+a*R+l*U+c*B,r[8]=o*M+a*A+l*F+c*T,r[12]=o*D+a*P+l*N+c*G,r[1]=h*b+u*v+d*I+f*z,r[5]=h*m+u*R+d*U+f*B,r[9]=h*M+u*A+d*F+f*T,r[13]=h*D+u*P+d*N+f*G,r[2]=g*b+x*v+p*I+_*z,r[6]=g*m+x*R+p*U+_*B,r[10]=g*M+x*A+p*F+_*T,r[14]=g*D+x*P+p*N+_*G,r[3]=S*b+L*v+y*I+w*z,r[7]=S*m+L*R+y*U+w*B,r[11]=S*M+L*A+y*F+w*T,r[15]=S*D+L*P+y*N+w*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],_=t[15],S=l*f-c*d,L=a*f-c*u,y=a*d-l*u,w=o*f-c*h,b=o*d-l*h,m=o*u-a*h;return e*(x*S-p*L+_*y)-n*(g*S-p*w+_*b)+i*(g*L-x*w+_*m)-r*(g*y-x*b+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],_=t[15],S=e*a-n*o,L=e*l-i*o,y=e*c-r*o,w=n*l-i*a,b=n*c-r*a,m=i*c-r*l,M=h*x-u*g,D=h*p-d*g,v=h*_-f*g,R=u*p-d*x,A=u*_-f*x,P=d*_-f*p,I=S*P-L*A+y*R+w*v-b*D+m*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(a*P-l*A+c*R)*U,t[1]=(i*A-n*P-r*R)*U,t[2]=(x*m-p*b+_*w)*U,t[3]=(d*b-u*m-f*w)*U,t[4]=(l*v-o*P-c*D)*U,t[5]=(e*P-i*v+r*D)*U,t[6]=(p*y-g*m-_*L)*U,t[7]=(h*m-d*y+f*L)*U,t[8]=(o*A-a*v+c*M)*U,t[9]=(n*v-e*A-r*M)*U,t[10]=(g*b-x*y+_*S)*U,t[11]=(u*y-h*b-f*S)*U,t[12]=(a*D-o*R-l*M)*U,t[13]=(e*R-n*D+i*M)*U,t[14]=(x*L-g*w-p*S)*U,t[15]=(h*w-u*L+d*S)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,p=o*u,_=a*u,S=l*c,L=l*h,y=l*u,w=n.x,b=n.y,m=n.z;return i[0]=(1-(x+_))*w,i[1]=(f+y)*w,i[2]=(g-L)*w,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+_))*b,i[6]=(p+S)*b,i[7]=0,i[8]=(g+L)*m,i[9]=(p-S)*m,i[10]=(1-(d+x))*m,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ao.set(i[0],i[1],i[2]).length(),a=ao.set(i[4],i[5],i[6]).length(),l=ao.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Oi.copy(this);let c=1/o,h=1/a,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===wi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===wi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$c.prototype.isMatrix4=!0;var Ce=$c,ao=new it,Oi=new Ce,Ux=new it(0,0,0),Fx=new it(1,1,1),Ws=new it,Wl=new it,oi=new it,nm=new Ce,im=new ji,Ms=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return im.setFromEuler(this),this.setFromQuaternion(im,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ms.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bx=0,sm=new it,lo=new ji,ms=new Ce,Xl=new it,da=new it,zx=new it,kx=new ji,rm=new it(1,0,0),om=new it(0,1,0),am=new it(0,0,1),lm={type:"added"},Vx={type:"removed"},co={type:"childadded",child:null},rf={type:"childremoved",child:null},of=!0,af=!0,Zn=class s extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new it,e=new Ms,n=new ji,i=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Kt}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=of,this.matrixWorldAutoUpdate=af,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(rm,t)}rotateY(t){return this.rotateOnAxis(om,t)}rotateZ(t){return this.rotateOnAxis(am,t)}translateOnAxis(t,e){return sm.copy(t).applyQuaternion(this.quaternion),this.position.add(sm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rm,t)}translateY(t){return this.translateOnAxis(om,t)}translateZ(t){return this.translateOnAxis(am,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xl.copy(t):Xl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(da,Xl,this.up):ms.lookAt(Xl,da,this.up),this.quaternion.setFromRotationMatrix(ms),i&&(ms.extractRotation(i.matrixWorld),lo.setFromRotationMatrix(ms),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lm),co.child=t,this.dispatchEvent(co),co.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vx),rf.child=t,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lm),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),of}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),of=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),af}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),af=t}};Zn.DEFAULT_UP=new it(0,1,0);var ys=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gx={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),_=this._getHandJoint(c,x);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ys;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function lf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Px(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lf(o,r,t+1/3),this.g=lf(o,r,t),this.b=lf(o,r,t-1/3)}return pe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=lg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=So(t.r),this.g=So(t.g),this.b=So(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return pe.workingToColorSpace(Mn.copy(this),t),Math.round(me(Mn.r*255,0,255))*65536+Math.round(me(Mn.g*255,0,255))*256+Math.round(me(Mn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,i=Mn.g,r=Mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Ln){pe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,i=Mn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Sr),Ui.s===0&&(Ui.h=Sr.h),Sr.s===0&&(Sr.h=Ui.h);let n=ju(Ui.h,Sr.h,e),i=ju(Ui.s,Sr.s,e),r=ju(Ui.l,Sr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ae;ae.NAMES=lg;var Ta=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new it,gs=new it,cf=new it,_s=new it,ho=new it,uo=new it,cm=new it,hf=new it,uf=new it,ff=new it,df=new Ie,pf=new Ie,mf=new Ie,Ea=class s{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fi.subVectors(t,e),i.cross(Fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Fi.subVectors(i,e),gs.subVectors(n,e),cf.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(gs),l=Fi.dot(cf),c=gs.dot(gs),h=gs.dot(cf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(t,e),pf.fromBufferAttribute(t,n),mf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(df,r.x),o.addScaledVector(pf,r.y),o.addScaledVector(mf,r.z),o}static isFrontFacing(t,e,n,i){return Fi.subVectors(n,e),gs.subVectors(t,e),Fi.cross(gs).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Fi.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ho.subVectors(i,n),uo.subVectors(r,n),hf.subVectors(t,n);let l=ho.dot(hf),c=uo.dot(hf);if(l<=0&&c<=0)return e.copy(n);uf.subVectors(t,i);let h=ho.dot(uf),u=uo.dot(uf);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ho,o);ff.subVectors(t,r);let f=ho.dot(ff),g=uo.dot(ff);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(uo,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return cm.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(cm,a);let _=1/(p+x+d);return o=x*_,a=d*_,e.copy(n).addScaledVector(ho,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ts=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ql.copy(n.boundingBox)),ql.applyMatrix4(t.matrixWorld),this.union(ql)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pa),Yl.subVectors(this.max,pa),fo.subVectors(t.a,pa),po.subVectors(t.b,pa),mo.subVectors(t.c,pa),!gf(Hx,fo,po,mo,Yl)))return!1;Xs.subVectors(po,fo),qs.subVectors(mo,po),Mr.subVectors(fo,mo);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-Mr.z,Mr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,Mr.z,0,-Mr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-Mr.y,Mr.x,0];return gf(e,fo,po,mo,Yl)?(Zl.crossVectors(Xs,qs),e=[Zl.x,Zl.y,Zl.z],gf(e,fo,po,mo,Yl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new it,new it,new it,new it,new it,new it,new it,new it],Bi=new it,ql=new ts,fo=new it,po=new it,mo=new it,Xs=new it,qs=new it,Mr=new it,pa=new it,Yl=new it,Zl=new it,br=new it,Hx=[1,0,0,0,1,0,0,0,1];function gf(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){br.fromArray(s,r);let a=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),l=t.dot(br),c=e.dot(br),h=n.dot(br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new it,Jl=new ue,Wx=0,ki=class extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ig,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?sd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jl.fromBufferAttribute(this,e),Jl.applyMatrix3(t),this.setXY(e,Jl.x,Jl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ix(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lx(t,this.array)}};var Aa=class extends ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ca=class extends ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yn=class extends ki{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xx=new ts,ma=new it,_f=new it,Zs=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_f.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(_f)),this.expandByPoint(ma.copy(t.center).sub(_f))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qx=0,bi=new Ce,xf=new Zn,go=new it,ai=new ts,ga=new ts,Yi=new it,$l=new it,Kl=new it,Js=class s extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ax(t)?Ca:Aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,n){return bi.makeTranslation(t,e,n),this.applyMatrix4(bi),this}scale(t,e,n){return bi.makeScale(t,e,n),this.applyMatrix4(bi),this}lookAt(t){return xf.lookAt(t),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?($l.addVectors(this.boundingBox.min,ai.min),Kl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint($l),this.boundingBox.expandByPoint(Kl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?($l.addVectors(ai.min,ga.min),Kl.addVectors(ai.max,ga.max),ai.expandByPoint($l),ai.expandByPoint(Kl)):(ai.expandByPoint(ga.min),ai.expandByPoint(ga.max))}ai.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Yi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yi.fromBufferAttribute(a,c),l&&(go.fromBufferAttribute(t,c),Yi.add(go)),i=Math.max(i,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new it,l[D]=new it;let h=new it,u=new it,d=new it,f=new ue,g=new ue,x=new ue,p=new it,_=new it;function S(D,v,R){c[D]=c[v]=c[R]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,v),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,v),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let A=1/(g.x*x.y-x.x*g.y);isFinite(A)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(A),_.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(A),a[D].add(p),a[v].add(p),a[R].add(p),l[D].add(_),l[v].add(_),l[R].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let D=0,v=L.length;D<v;++D){let R=L[D],A=R.start,P=R.count;for(let I=A,U=Math.min(t.count,A+P);I<U;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new it,w=new it,b=new it,m=new it;function M(D){b.fromBufferAttribute(i,D),m.copy(b);let v=a[D];y.copy(v),y.sub(b.multiplyScalar(b.dot(v))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),w.crossVectors(m,v);let A=w.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,A)}for(let D=0,v=n.count;D<v;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new it,r=new it,o=new it,a=new it,l=new it,c=new it,h=new it,u=new it;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let _=0;_<h;_++)d[g++]=c[f++]}return new ki(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vf=new it,Yx=new it,Zx=new Kt,zi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=vf.subVectors(n,e).cross(Yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(vf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zx.getNormalMatrix(t),i=this.coplanarPoint(vf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jx=0,$s=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=Io,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Of,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vs=new it,yf=new it,Ql=new it,jl=new it,Lc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yf.copy(t).add(e).multiplyScalar(.5),Ql.copy(e).sub(t).normalize(),jl.copy(this.origin).sub(yf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ql),a=jl.dot(this.direction),l=-jl.dot(Ql),c=jl.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yf).addScaledVector(Ql,d),f}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let n=vs.dot(this.direction),i=vs.dot(vs)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,_=n.x-o.x,S=n.y-o.y,L=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),m,M,D,v,R,A,P,I,U,F,N,z;if(y>=w&&y>=b?(D=l,A=u,U=g,z=_,l>=0?(m=c,M=h,v=d,R=f,P=x,I=p,F=S,N=L):(m=h,M=c,v=f,R=d,P=p,I=x,F=L,N=S)):w>=b?(D=c,A=d,U=x,z=S,c>=0?(m=h,M=l,v=f,R=u,P=p,I=g,F=L,N=_):(m=l,M=h,v=u,R=f,P=g,I=p,F=_,N=L)):(D=h,A=f,U=p,z=L,h>=0?(m=l,M=c,v=u,R=d,P=g,I=x,F=_,N=S):(m=c,M=l,v=d,R=u,P=x,I=g,F=S,N=_)),D===0)return null;let B=m/D,T=M/D,G=1/D,X=v-B*A,tt=R-T*A,V=P-B*U,q=I-T*U,j=F-B*z,et=N-T*z,Z=j*q-et*V,ut=X*et-tt*j,Mt=V*tt-q*X;if(i){if(Z<0||ut<0||Mt<0)return null}else if((Z<0||ut<0||Mt<0)&&(Z>0||ut>0||Mt>0))return null;let at=Z+ut+Mt;if(at===0)return null;let _t=G*(Z*A+ut*U+Mt*z);return(at>0?_t<0:_t>0)?null:this.at(_t/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dc=class extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hm=new Ce,wr=new Lc,tc=new Zs,um=new it,ec=new it,nc=new it,ic=new it,fm=new it,dm=new it,pm=new it,sc=new ue,rc=new ue,oc=new ue,Sf=new Ie,ac=new Ie,mm=new it,lc=new it,Ti=class extends Zn{constructor(t=new Js,e=new Dc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ac.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Sf.fromBufferAttribute(o[c],e),a?ac.addScaledVector(Sf,u):ac.addScaledVector(Sf.sub(n),u))}n.add(ac)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(tc.containsPoint(wr.origin)===!1&&(wr.intersectSphere(tc,um)===null||wr.origin.distanceToSquared(um)>(t.far-t.near)**2))&&(hm.copy(r).invert(),wr.copy(t.ray).applyMatrix4(hm),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],_=o[p.materialIndex],S=Math.max(p.start,f.start),L=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,w=L;y<w;y+=3){let b=a.getX(y),m=a.getX(y+1),M=a.getX(y+2);i=cc(this,_,t,n,c,h,u,b,m,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,_=x;p<_;p+=3){let S=a.getX(p),L=a.getX(p+1),y=a.getX(p+2);i=cc(this,o,t,n,c,h,u,S,L,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],_=o[p.materialIndex],S=Math.max(p.start,f.start),L=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,w=L;y<w;y+=3){let b=y,m=y+1,M=y+2;i=cc(this,_,t,n,c,h,u,b,m,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,_=x;p<_;p+=3){let S=p,L=p+1,y=p+2;i=cc(this,o,t,n,c,h,u,S,L,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function $x(s,t,e,n,i,r,o,a){let l;if(t.side===Un?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===er,a),l===null)return null;lc.copy(a),lc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(lc);return c<e.near||c>e.far?null:{distance:c,point:lc.clone(),object:s}}function cc(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ec),s.getVertexAttribute("position",l,nc),s.getVertexAttribute("position",c,ic);let h=$x(s,t,e,n,ec,nc,ic,mm);if(h){let u=new it;Ea.getBarycoord(mm,ec,nc,ic,u),i&&(s.getVertexAttribute("uv",a,sc),s.getVertexAttribute("uv",l,rc),s.getVertexAttribute("uv",c,oc),h.uv=new ue().addScaledVector(sc,u.x).addScaledVector(rc,u.y).addScaledVector(oc,u.z)),r&&(s.getVertexAttribute("uv1",a,sc),s.getVertexAttribute("uv1",l,rc),s.getVertexAttribute("uv1",c,oc),h.uv1=new ue().addScaledVector(sc,u.x).addScaledVector(rc,u.y).addScaledVector(oc,u.z)),o&&(s.getVertexAttribute("normal",a,fm),s.getVertexAttribute("normal",l,dm),s.getVertexAttribute("normal",c,pm),h.normal=new it().addScaledVector(fm,u.x).addScaledVector(dm,u.y).addScaledVector(pm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new it,materialIndex:0};Ea.getNormal(ec,nc,ic,d.normal),h.face=d,h.barycoord=u}return h}var Ra=class extends On{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Be,h=Be,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends ki{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_o=new Ce,gm=new Ce,hc=[],_m=new ts,Kx=new Ce,_a=new Ti,xa=new Zs,Pa=class extends Ti{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_o),_m.copy(t.boundingBox).applyMatrix4(_o),this.boundingBox.union(_m)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_o),xa.copy(t.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_o),gm.multiplyMatrices(n,_o),_a.matrixWorld=gm,_a.raycast(t,hc);for(let o=0,a=hc.length;o<a;o++){let l=hc[o];l.instanceId=r,l.object=this,e.push(l)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(i*this.count),i,this.count,nh,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tr=new Zs,Qx=new ue(.5,.5),uc=new it,Ks=class{constructor(t=new zi,e=new zi,n=new zi,i=new zi,r=new zi,o=new zi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],_=r[11],S=r[12],L=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,f-h,_-g,w-S).normalize(),i[1].setComponents(c+o,f+h,_+g,w+S).normalize(),i[2].setComponents(c+a,f+u,_+x,w+L).normalize(),i[3].setComponents(c-a,f-u,_-x,w-L).normalize(),n)i[4].setComponents(l,d,p,y).normalize(),i[5].setComponents(c-l,f-d,_-p,w-y).normalize();else if(i[4].setComponents(c-l,f-d,_-p,w-y).normalize(),e===wi)i[5].setComponents(c+l,f+d,_+p,w+y).normalize();else if(e===bo)i[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){Tr.center.set(0,0,0);let e=Qx.distanceTo(t.center);return Tr.radius=.7071067811865476+e,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(uc.x=i.normal.x>0?t.max.x:t.min.x,uc.y=i.normal.y>0?t.max.y:t.min.y,uc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new Ce,Nc=class s{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ks),n[i].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ks),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ia=class extends On{constructor(t=[],e=ws,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends On{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class extends On{constructor(t,e,n=Vi,i,r,o,a=Be,l=Be,c,h=Ki,u=1){if(h!==Ki&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new To(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Da=class extends bs{constructor(t,e=Vi,n=ws,i,r,o=Be,a=Be,l,c=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Na=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ao=class s extends Js{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Yn(c,3)),this.setAttribute("normal",new Yn(h,3)),this.setAttribute("uv",new Yn(u,2));function g(x,p,_,S,L,y,w,b,m,M,D){let v=y/m,R=w/M,A=y/2,P=w/2,I=b/2,U=m+1,F=M+1,N=0,z=0,B=new it;for(let T=0;T<F;T++){let G=T*R-P;for(let X=0;X<U;X++){let tt=X*v-A;B[x]=tt*S,B[p]=G*L,B[_]=I,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[_]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(X/m),u.push(1-T/M),N+=1}}for(let T=0;T<M;T++)for(let G=0;G<m;G++){let X=d+G+U*T,tt=d+G+U*(T+1),V=d+(G+1)+U*(T+1),q=d+(G+1)+U*T;l.push(X,tt,q),l.push(tt,V,q),z+=6}a.addGroup(f,z,D),f+=z,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ar=class s extends Js{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],p=[];for(let _=0;_<h;_++){let S=_*d-o;for(let L=0;L<c;L++){let y=L*u-r;g.push(y,-S,0),x.push(0,0,1),p.push(L/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<a;S++){let L=S+c*_,y=S+c*(_+1),w=S+1+c*(_+1),b=S+1+c*_;f.push(L,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Yn(g,3)),this.setAttribute("normal",new Yn(x,3)),this.setAttribute("uv",new Yn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Lr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(vm(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(vm(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function bn(s){let t={};for(let e=0;e<s.length;e++){let n=Lr(s[e]);for(let i in n)t[i]=n[i]}return t}function vm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var cg={clone:Lr,merge:bn},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,es=class extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(i.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new it().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oc=class extends es{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oa=class extends $s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Uc=class extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function fc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wf,endingEnd:wf}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,a=2*e-n;break;case Ef:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tf:o=t,l=2*n-e;break;case Ef:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,_=-d*p+2*d*x-d*g,S=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,L=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let w=0;w!==a;++w)r[w]=_*o[h+w]+S*o[c+w]+L*o[l+w]+y*o[u+w];return r}},zc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Vc=class extends Qs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(i-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],_=f*d+g*2,S=u[_],L=u[_+1],y=t*d+g*2,w=h[y],b=h[y+1],m=iv(n,e,S,w,i);r[g]=hg(m,x,L,b,p)}return r}};function hg(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function nv(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function iv(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=hg(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=nv(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ci=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xo(e,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xo(t.times,Array),values:xo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),fc(t.settings)&&(n.settings={inTangents:xo(t.settings.inTangents,Array),outTangents:xo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case Ac:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break;case bf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return bf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;fc(this.settings)&&(ym(this.settings.inTangents,t),ym(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;fc(this.settings)&&(Sm(this.settings.inTangents,t),Sm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Rx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,fc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ym(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Sm(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ac;var js=class extends ci{constructor(t,e,n){super(t,e,n)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=va;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends ci{constructor(t,e,n,i){super(t,e,n,i)}};Gc.prototype.ValueTypeName="color";var Hc=class extends ci{constructor(t,e,n,i){super(t,e,n,i)}};Hc.prototype.ValueTypeName="number";var Wc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ji.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ua=class extends ci{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends ci{constructor(t,e,n){super(t,e,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=va;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ci{constructor(t,e,n,i){super(t,e,n,i)}};Xc.prototype.ValueTypeName="vector";var qc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ug=new qc,Yc=class{constructor(t){this.manager=t!==void 0?t:ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ba=class extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mf=new Ce,Mm=new it,bm=new it,Zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mm),bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===bo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dc=new it,pc=new ji,Zi=new it,za=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dc,pc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,pc,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(dc,pc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,pc,Zi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ys=new it,wm=new ue,Tm=new ue,Dn=class extends za{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(Qu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,wm,Tm),e.subVectors(Tm,wm)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ka=class extends za{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Af=class extends Zc{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vo=-90,yo=1,Ro=class extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(vo,yo,t,e);i.layers=this.layers,this.add(i);let r=new Dn(vo,yo,t,e);r.layers=this.layers,this.add(r);let o=new Dn(vo,yo,t,e);o.layers=this.layers,this.add(o);let a=new Dn(vo,yo,t,e);a.layers=this.layers,this.add(a);let l=new Dn(vo,yo,t,e);l.layers=this.layers,this.add(l);let c=new Dn(vo,yo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var od="\\[\\]\\.:\\/",sv=new RegExp("["+od+"]","g"),ad="[^"+od+"]",rv="[^"+od.replace("\\.","")+"]",ov=/((?:WC+[\/:])*)/.source.replace("WC",ad),av=/(WCOD+)?/.source.replace("WCOD",rv),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),hv=new RegExp("^"+ov+av+lv+cv+"$"),uv=["material","materials","bones","map"],mc=["__proto__","constructor","prototype"],Cf=class{constructor(t,e,n){let i=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(t){let e=hv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(mc.includes(n)||mc.includes(e.objectIndex)||mc.includes(i)||mc.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Cf;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kT=new Float32Array(1);var dd=class dd{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};dd.prototype.isMatrix2=!0;var Rf=dd;function ld(s,t,e,n){let i=fv(n);switch(e){case $f:return s*t;case nh:return s*t/i.components*i.byteLength;case ih:return s*t/i.components*i.byteLength;case ir:return s*t*2/i.components*i.byteLength;case sh:return s*t*2/i.components*i.byteLength;case Kf:return s*t*3/i.components*i.byteLength;case Hi:return s*t*4/i.components*i.byteLength;case rh:return s*t*4/i.components*i.byteLength;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ah:case ch:return Math.max(s,16)*Math.max(t,8)/4;case oh:case lh:return Math.max(s,8)*Math.max(t,8)/2;case hh:case uh:case dh:case ph:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fh:case Za:case mh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Ih:case Lh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dh:case Nh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ja:case Oh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fv(s){switch(s){case Jn:case qf:return{byteLength:1,components:1};case Lo:case Yf:case Gi:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Vi:case jc:case hi:return{byteLength:4,components:1};case Zf:case Jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dg(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function pv(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let g=1;g<d.length;g++){let x=d[f],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let p=d[g];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gv=`#ifdef USE_ALPHAHASH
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
#endif`,_v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sv=`#ifdef USE_AOMAP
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
#endif`,Mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bv=`#ifdef USE_BATCHING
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
#endif`,wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cv=`#ifdef USE_IRIDESCENCE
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
#endif`,Rv=`#ifdef USE_BUMPMAP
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bv=`#define PI 3.141592653589793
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
} // validated`,zv=`vec3 transformedNormal = objectNormal;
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
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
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
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,oy=`#ifdef USE_ANISOTROPY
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,fy=`uniform sampler2D dfgLUT;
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
}`,dy=`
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,My=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,by=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wy=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jy=`float getShadowMask() {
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
}`,tS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eS=`#ifdef USE_SKINNING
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
#endif`,nS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iS=`#ifdef USE_SKINNING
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
#endif`,sS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lS=`#ifdef USE_TRANSMISSION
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
#endif`,cS=`#ifdef USE_TRANSMISSION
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
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mS=`uniform sampler2D t2D;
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
}`,gS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_S=`uniform float backgroundBlurriness;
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`#include <common>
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
}`,SS=`#if DEPTH_PACKING == 3200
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
}`,MS=`#define DISTANCE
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
}`,bS=`#define DISTANCE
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ES=`uniform float scale;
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
}`,AS=`uniform vec3 diffuse;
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
}`,CS=`#include <common>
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
}`,RS=`uniform vec3 diffuse;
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
}`,PS=`#define LAMBERT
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
}`,IS=`#define LAMBERT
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
}`,LS=`#define MATCAP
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
}`,DS=`#define MATCAP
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
}`,NS=`#define NORMAL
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
}`,OS=`#define NORMAL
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
}`,US=`#define PHONG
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
}`,FS=`#define PHONG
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
}`,BS=`#define STANDARD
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
}`,zS=`#define STANDARD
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
}`,kS=`#define TOON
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
}`,VS=`#define TOON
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
}`,GS=`uniform float size;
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
}`,HS=`uniform vec3 diffuse;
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
}`,WS=`#include <common>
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
}`,XS=`uniform vec3 color;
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
}`,qS=`uniform float rotation;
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
}`,YS=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:mv,alphahash_pars_fragment:gv,alphamap_fragment:_v,alphamap_pars_fragment:xv,alphatest_fragment:vv,alphatest_pars_fragment:yv,aomap_fragment:Sv,aomap_pars_fragment:Mv,batching_pars_vertex:bv,batching_vertex:wv,begin_vertex:Tv,beginnormal_vertex:Ev,bsdfs:Av,iridescence_fragment:Cv,bumpmap_pars_fragment:Rv,clipping_planes_fragment:Pv,clipping_planes_pars_fragment:Iv,clipping_planes_pars_vertex:Lv,clipping_planes_vertex:Dv,color_fragment:Nv,color_pars_fragment:Ov,color_pars_vertex:Uv,color_vertex:Fv,common:Bv,defaultnormal_vertex:zv,displacementmap_pars_vertex:kv,displacementmap_vertex:Vv,emissivemap_fragment:Gv,emissivemap_pars_fragment:Hv,colorspace_fragment:Wv,colorspace_pars_fragment:Xv,envmap_fragment:qv,envmap_common_pars_fragment:Yv,envmap_pars_fragment:Zv,envmap_pars_vertex:Jv,envmap_physical_pars_fragment:oy,envmap_vertex:$v,fog_vertex:Kv,fog_pars_vertex:Qv,fog_fragment:jv,fog_pars_fragment:ty,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:sy,lights_pars_begin:ry,lights_toon_fragment:ay,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:hy,lights_physical_fragment:uy,lights_physical_pars_fragment:fy,lights_fragment_begin:dy,lights_fragment_maps:py,lights_fragment_end:my,lightprobes_pars_fragment:gy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:yy,map_fragment:Sy,map_pars_fragment:My,map_particle_fragment:by,map_particle_pars_fragment:wy,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ey,morphinstance_vertex:Ay,morphcolor_vertex:Cy,morphnormal_vertex:Ry,morphtarget_pars_vertex:Py,morphtarget_vertex:Iy,normal_fragment_begin:Ly,normal_fragment_maps:Dy,normal_pars_fragment:Ny,normal_pars_vertex:Oy,normal_vertex:Uy,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:ky,iridescence_pars_fragment:Vy,opaque_fragment:Gy,packing:Hy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:Yy,roughnessmap_fragment:Zy,roughnessmap_pars_fragment:Jy,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Ky,shadowmap_vertex:Qy,shadowmask_pars_fragment:jy,skinbase_vertex:tS,skinning_pars_vertex:eS,skinning_vertex:nS,skinnormal_vertex:iS,specularmap_fragment:sS,specularmap_pars_fragment:rS,tonemapping_fragment:oS,tonemapping_pars_fragment:aS,transmission_fragment:lS,transmission_pars_fragment:cS,uv_pars_fragment:hS,uv_pars_vertex:uS,uv_vertex:fS,worldpos_vertex:dS,background_vert:pS,background_frag:mS,backgroundCube_vert:gS,backgroundCube_frag:_S,cube_vert:xS,cube_frag:vS,depth_vert:yS,depth_frag:SS,distance_vert:MS,distance_frag:bS,equirect_vert:wS,equirect_frag:TS,linedashed_vert:ES,linedashed_frag:AS,meshbasic_vert:CS,meshbasic_frag:RS,meshlambert_vert:PS,meshlambert_frag:IS,meshmatcap_vert:LS,meshmatcap_frag:DS,meshnormal_vert:NS,meshnormal_frag:OS,meshphong_vert:US,meshphong_frag:FS,meshphysical_vert:BS,meshphysical_frag:zS,meshtoon_vert:kS,meshtoon_frag:VS,points_vert:GS,points_frag:HS,shadow_vert:WS,shadow_frag:XS,sprite_vert:qS,sprite_frag:YS},ja=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ia(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ao(5,5,5),r=new es({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Cr});r.uniforms.tEquirect.value=e;let o=new Ti(i,r),a=e.minFilter;return e.minFilter===Pr&&(e.minFilter=Nn),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},kh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new Ti(new Ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ws||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vh(s,t,e){return new ja(s,{minFilter:Pr,generateMipmaps:t,type:Gi,colorSpace:ya,depthBuffer:e})}function No(s,t,e){return new es({name:s,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Un,blending:Cr,depthTest:!1,depthWrite:!1})}function fg(s){return No(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dg(s){return No(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ZS=256,pg=256,JS=512,gd=class{constructor(t){this._cubeMapGenerator=new kh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Fh(6/r),16),ZS),a=Math.min(2*o,pg),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vh(o,!1,!1),n.texture.minFilter=Nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$S());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ws||t.mapping===nr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fh(i),pg),JS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $S(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},rs={basic:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:bn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:bn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ae(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:bn([It.points,It.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:bn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:bn([It.common,It.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:bn([It.sprite,It.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:bn([It.common,It.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:bn([It.lights,It.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};rs.physical={uniforms:bn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Bh={r:0,b:0,g:0},KS=new Ce,Ng=new Kt;Ng.set(-1,0,0,0,1,0,0,0,1);function QS(s,t,e,n,i,r){let o=new ae(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let m=b.mapping;(m===ws||m===nr||m===Ga||m===Ha)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,m=f.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(w,m));let M=w.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==M){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new gd(s)),m.renderTarget=g.fromTexture(b,M,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function _(w){let b=!1,m=x(w);m===null?L(o,a):m&&m.isColor&&(L(m,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(w,b){let m=x(b);m&&m.isCubeTexture?(c===void 0&&(c=new Ti(new Ao(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:Lr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(KS.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ng),c.material.toneMapped=pe.getTransfer(m.colorSpace)!==Se,(h!==m||u!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ti(new Ar(2,2),new es({name:"BackgroundMaterial",uniforms:Lr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(m.colorSpace)!==Se,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function L(w,b){w.getRGB(Bh,rd(s)),e.buffers.color.setClear(Bh.r,Bh.g,Bh.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,L(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,L(o,a)},render:_,addToRenderList:S,dispose:y}}function jS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(R,A,P,I,U){let F=!1,N=u(R,I,P,A);r!==N&&(r=N,c(r.object)),F=f(R,I,P,U),F&&g(R,I,P,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(R,A,P,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,A,P,I){let U=I.wireframe===!0,F=n[A.id];F===void 0&&(F={},n[A.id]=F);let N=R.isInstancedMesh===!0?R.id:0,z=F[N];z===void 0&&(z={},F[N]=z);let B=z[P.id];B===void 0&&(B={},z[P.id]=B);let T=B[U];return T===void 0&&(T=d(l()),B[U]=T),T}function d(R){let A=[],P=[],I=[];for(let U=0;U<e;U++)A[U]=0,P[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:I,object:R,attributes:{},index:null}}function f(R,A,P,I){let U=r.attributes,F=A.attributes,N=0,z=P.getAttributes();for(let B in z)if(z[B].location>=0){let G=U[B],X=F[B];if(X===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),G===void 0||G.attribute!==X||X&&G.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(R,A,P,I){let U={},F=A.attributes,N=0,z=P.getAttributes();for(let B in z)if(z[B].location>=0){let G=F[B];G===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(G=R.instanceColor));let X={};X.attribute=G,G&&G.data&&(X.data=G.data),U[B]=X,N++}r.attributes=U,r.attributesNum=N,r.index=I}function x(){let R=r.newAttributes;for(let A=0,P=R.length;A<P;A++)R[A]=0}function p(R){_(R,0)}function _(R,A){let P=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;P[R]=1,I[R]===0&&(s.enableVertexAttribArray(R),I[R]=1),U[R]!==A&&(s.vertexAttribDivisor(R,A),U[R]=A)}function S(){let R=r.newAttributes,A=r.enabledAttributes;for(let P=0,I=A.length;P<I;P++)A[P]!==R[P]&&(s.disableVertexAttribArray(P),A[P]=0)}function L(R,A,P,I,U,F,N){N===!0?s.vertexAttribIPointer(R,A,P,U,F):s.vertexAttribPointer(R,A,P,I,U,F)}function y(R,A,P,I){x();let U=I.attributes,F=P.getAttributes(),N=A.defaultAttributeValues;for(let z in F){let B=F[z];if(B.location>=0){let T=U[z];if(T===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(T=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(T=R.instanceColor)),T!==void 0){let G=T.normalized,X=T.itemSize,tt=t.get(T);if(tt===void 0)continue;let V=tt.buffer,q=tt.type,j=tt.bytesPerElement,et=q===s.INT||q===s.UNSIGNED_INT||T.gpuType===jc;if(T.isInterleavedBufferAttribute){let Z=T.data,ut=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Mt=T.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)_(B.location+at,Z.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<B.locationSize;at++)p(B.location+at);s.bindBuffer(s.ARRAY_BUFFER,V);for(let at=0;at<B.locationSize;at++)L(B.location+at,X/B.locationSize,q,G,ut*j,(Mt+X/B.locationSize*at)*j,et)}else{if(T.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)_(B.location+Z,T.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let Z=0;Z<B.locationSize;Z++)p(B.location+Z);s.bindBuffer(s.ARRAY_BUFFER,V);for(let Z=0;Z<B.locationSize;Z++)L(B.location+Z,X/B.locationSize,q,G,X*j,X/B.locationSize*Z*j,et)}}else if(N!==void 0){let G=N[z];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(B.location,G);break;case 3:s.vertexAttrib3fv(B.location,G);break;case 4:s.vertexAttrib4fv(B.location,G);break;default:s.vertexAttrib1fv(B.location,G)}}}}S()}function w(){D();for(let R in n){let A=n[R];for(let P in A){let I=A[P];for(let U in I){let F=I[U];for(let N in F)h(F[N].object),delete F[N];delete I[U]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let A=n[R.id];for(let P in A){let I=A[P];for(let U in I){let F=I[U];for(let N in F)h(F[N].object),delete F[N];delete I[U]}}delete n[R.id]}function m(R){for(let A in n){let P=n[A];for(let I in P){let U=P[I];if(U[R.id]===void 0)continue;let F=U[R.id];for(let N in F)h(F[N].object),delete F[N];delete U[R.id]}}}function M(R){for(let A in n){let P=n[A],I=R.isInstancedMesh===!0?R.id:0,U=P[I];if(U!==void 0){for(let F in U){let N=U[F];for(let z in N)h(N[z].object),delete N[z];delete U[F]}delete P[I],Object.keys(P).length===0&&delete n[A]}}}function D(){v(),o=!0,r!==i&&(r=i,c(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function tM(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(m){return!(m!==Hi&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let M=m===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Jn&&m!==hi&&!M&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:y,maxSamples:w,samples:b}}function nM(s){let t=this,e=null,n=0,i=!1,r=!1,o=new zi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,_=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,L=S*4,y=_.clippingState||null;l.value=y,y=h(g,d,L,f);for(let w=0;w!==L;++w)y[w]=e[w];_.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let _=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<_)&&(p=new Float32Array(_));for(let L=0,y=f;L!==x;++L,y+=4)o.copy(u[L]).applyMatrix4(S,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var mg=256,iM=3,sM=20,Og=256,Ug=16,rM=3,oM=new it,aM=new ae,Gh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=oM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(aM));let p=new Ro(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mg,Fh(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===nr?this._setSize(t.image.length===0?mg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vh(t,!1,!1),n=Math.log2(t)-iM;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lM(),this._integrationMaterial=cM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ug);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-rM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Og*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lM(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Og}u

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
	`)}function cM(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ug}},`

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
	`)}function hM(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sM}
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
	`)}function uM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ga||f===Ha)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ja(g.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ga||f===Ha,x=f===ws||f===nr;if(g||x){let p=e.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Gh(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return g&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new Gh(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Ga?d.mapping=ws:f===Ha&&(d.mapping=nr),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function fM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&$i("WebGLRenderer: "+n+" extension not supported."),i}}}function dM(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let S=x!==null?x.count:p.count-1,L=p.count>=65535?Ca:Aa,y=new L(Math.ceil(S/3)*6,1),w=y.array;if(x!==null){let m=x.array;_=x.version;for(let M=0,D=0;M<S;M+=3){let v=m[M+0],R=m[M+1],A=m[M+2];w[D++]=v,w[D++]=R,w[D++]=R,w[D++]=A,w[D++]=A,w[D++]=v}}else{_=p.version;for(let m=0,M=0;m<S;m+=3){let D=m+0,v=m+1,R=m+2;w[M++]=D,w[M++]=v,w[M++]=v,w[M++]=R,w[M++]=R,w[M++]=D}}y.version=_;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function pM(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gM(s,t,e){let n=new WeakMap,i=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],L=0;f===!0&&(L=1),g===!0&&(L=2),x===!0&&(L=3);let y=a.attributes.position.count*L,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*u),m=new ba(b,y,w,u);m.type=hi,m.needsUpdate=!0;let M=L*4;for(let v=0;v<u;v++){let R=p[v],A=_[v],P=S[v],I=y*w*4*v;for(let U=0;U<R.count;U++){let F=U*M;f===!0&&(i.fromBufferAttribute(R,U),b[I+F+0]=i.x,b[I+F+1]=i.y,b[I+F+2]=i.z,b[I+F+3]=0),g===!0&&(i.fromBufferAttribute(A,U),b[I+F+4]=i.x,b[I+F+5]=i.y,b[I+F+6]=i.z,b[I+F+7]=0),x===!0&&(i.fromBufferAttribute(P,U),b[I+F+8]=i.x,b[I+F+9]=i.y,b[I+F+10]=i.z,b[I+F+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:m,size:new ue(y,w)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function _M(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var xM={[Ff]:"LINEAR_TONE_MAPPING",[Bf]:"REINHARD_TONE_MAPPING",[zf]:"CINEON_TONE_MAPPING",[kf]:"ACES_FILMIC_TONE_MAPPING",[Gf]:"AGX_TONE_MAPPING",[Hf]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function vM(s,t,e,n,i,r){let o=new li(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Js;h.setAttribute("position",new Yn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yn([0,2,0,0,2,0],2));let u=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ti(h,u),f=new ka(-1,1,1,-1,0,1),g=null,x=null,p=!1,_,S=null,L=[],y=!1,w=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let M=0;M<L.length;M++){let D=L[M];D.setSize&&D.setSize(b,m)}},this.setEffects=function(b){L=b,y=L.length>0&&L[0].isRenderPass===!0;let m=o.width,M=o.height;L.length>0&&a===null&&(a=new li(m,M,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new li(m,M,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&L.some(v=>v.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new bs(m,M),r===!0&&(c.format=is,c.type=Ir)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let v=0;v<L.length;v++){let R=L[v];R.setSize&&R.setSize(m,M),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===ns&&L.length===0)return!1;if(S=m,m!==null){let M=m.width,D=m.height;(o.width!==M||o.height!==D)&&this.setSize(M,D)}return y===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=ns,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=_,p=!0;let m=performance.now(),M=(m-w)/1e3;w=m;let D=o,v=a;for(let R=0;R<L.length;R++){let A=L[R];A.enabled!==!1&&(A.render(b,v,D,M),A.needsSwap!==!1&&(D=v,v=v===a?l:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,u.defines={},pe.getTransfer(g)===Se&&(u.defines.SRGB_TRANSFER="");let R=xM[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(S),b.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fg=new On,Bg=new bs(1,1),zg=new Da(1),kg=new ba,Vg=new Ic,Gg=new Ia,gg=[],_g=[],xg=new Float32Array(16),vg=new Float32Array(9),yg=new Float32Array(4);function Oo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=gg[i];if(r===void 0&&(r=new Float32Array(i),gg[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function an(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wh(s,t){let e=_g[t];e===void 0&&(e=new Int32Array(t),_g[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function yM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function SM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function MM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function bM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function wM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;yg.set(n),s.uniformMatrix2fv(this.addr,!1,yg),ln(e,n)}}function TM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;vg.set(n),s.uniformMatrix3fv(this.addr,!1,vg),ln(e,n)}}function EM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;xg.set(n),s.uniformMatrix4fv(this.addr,!1,xg),ln(e,n)}}function AM(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function CM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function RM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function PM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function IM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function LM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function DM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function NM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function Xh(s){return s.version===0&&(s.compareFunction=td,s.needsUpdate=!0),s}function OM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xh(Bg):r=Fg,e.setTexture2D(t||r,i)}function UM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vg,i)}function FM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xh(zg):r=Gg,e.setTextureCube(t||r,i)}function BM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||kg,i)}function zM(s){switch(s){case 5126:return yM;case 35664:return SM;case 35665:return MM;case 35666:return bM;case 35674:return wM;case 35675:return TM;case 35676:return EM;case 5124:case 35670:return AM;case 35667:case 35671:return CM;case 35668:case 35672:return RM;case 35669:case 35673:return PM;case 5125:return IM;case 36294:return LM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return BM}}function kM(s,t){s.uniform1fv(this.addr,t)}function VM(s,t){let e=Oo(t,this.size,2);s.uniform2fv(this.addr,e)}function GM(s,t){let e=Oo(t,this.size,3);s.uniform3fv(this.addr,e)}function HM(s,t){let e=Oo(t,this.size,4);s.uniform4fv(this.addr,e)}function WM(s,t){let e=Oo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function XM(s,t){let e=Oo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function qM(s,t){let e=Oo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function YM(s,t){s.uniform1iv(this.addr,t)}function ZM(s,t){s.uniform2iv(this.addr,t)}function JM(s,t){s.uniform3iv(this.addr,t)}function $M(s,t){s.uniform4iv(this.addr,t)}function KM(s,t){s.uniform1uiv(this.addr,t)}function QM(s,t){s.uniform2uiv(this.addr,t)}function jM(s,t){s.uniform3uiv(this.addr,t)}function tb(s,t){s.uniform4uiv(this.addr,t)}function eb(s,t,e){let n=this.cache,i=t.length,r=Wh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Xh(Bg):o=Fg;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function nb(s,t,e){let n=this.cache,i=t.length,r=Wh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Vg,r[o])}function ib(s,t,e){let n=this.cache,i=t.length,r=Wh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Xh(zg):o=Gg;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function sb(s,t,e){let n=this.cache,i=t.length,r=Wh(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||kg,r[o])}function rb(s){switch(s){case 5126:return kM;case 35664:return VM;case 35665:return GM;case 35666:return HM;case 35674:return WM;case 35675:return XM;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return ZM;case 35668:case 35672:return JM;case 35669:case 35673:return $M;case 5125:return KM;case 36294:return QM;case 36295:return jM;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}var _d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zM(e.type)}},xd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rb(e.type)}},vd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function Sg(s,t){s.seq.push(t),s.map[t.id]=t}function ob(s,t,e){let n=s.name,i=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),o=pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sg(e,c===void 0?new _d(a,s,t):new xd(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new vd(a),Sg(e,u)),e=u}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ob(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Mg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ab=37297,lb=0;function cb(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bg=new Kt;function hb(s){pe._getMatrix(bg,pe.workingColorSpace,s);let t=`mat3( ${bg.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case Sa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cb(s.getShaderSource(t),a)}else return r}function ub(s,t){let e=hb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fb={[Ff]:"Linear",[Bf]:"Reinhard",[zf]:"Cineon",[kf]:"ACESFilmic",[Gf]:"AgX",[Hf]:"Neutral",[Vf]:"Custom"};function db(s,t){let e=fb[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zh=new it;function pb(){pe.getLuminanceCoefficients(zh);let s=zh.x.toFixed(4),t=zh.y.toFixed(4),e=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function gb(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _b(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Qa(s){return s!==""}function Tg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(s){return s.replace(xb,vb)}function vb(s,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yd(e)}var yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(s){return s.replace(yb,Sb)}function Sb(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cg(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Mb={[Va]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function bb(s){return Mb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wb={[nr]:"ENVMAP_MODE_REFRACTION"};function Tb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":wb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Eb={[Uf]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Ym]:"ENVMAP_BLENDING_ADD"};function Ab(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Eb[s.combine]||"ENVMAP_BLENDING_NONE"}function Cb(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tb(e),u=Ab(e),d=mb(e),f=gb(r),g=i.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qa).join(`
`),p.length>0&&(p+=`
`)):(x=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),p=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?ie.tonemapping_pars_fragment:"",e.toneMapping!==ns?db("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ub("linearToOutputTexel",e.outputColorSpace),pb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),o=yd(o),o=Tg(o,e),o=Eg(o,e),a=yd(a),a=Tg(a,e),a=Eg(a,e),o=Ag(o),a=Ag(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+x+o,L=_+p+a,y=Mg(i,i.VERTEX_SHADER,S),w=Mg(i,i.FRAGMENT_SHADER,L);i.attachShader(g,y),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(v){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(g)||"",A=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(w)||"",I=R.trim(),U=A.trim(),F=P.trim(),N=!0,z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,y,w);else{let B=wg(i,y,"vertex"),T=wg(i,w,"fragment");Xt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+I+`
`+B+`
`+T)}else I!==""?Yt("WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(z=!1);z&&(v.diagnostics={runnable:N,programLog:I,vertexShader:{log:U,prefix:x},fragmentShader:{log:F,prefix:p}})}i.deleteShader(y),i.deleteShader(w),m=new Do(i,g),M=_b(i,g)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,ab)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var Rb=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Md(t),e.set(t,n)),n}},Md=class{constructor(t){this.id=Rb++,this.code=t,this.usedTimes=0}};function Pb(s){return s===ir||s===Za||s===Ja}function Ib(s,t,e,n,i,r){let o=new wa,a=new Sd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,M,D,v,R,A){let P=v.fog,I=R.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?v.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=t.get(m.envMap||U,F),z=d[m.type],B=n.precision;m.precision!==null&&(B=n.getMaxPrecision(m.precision),B!==m.precision&&Yt("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let T=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,G=T!==void 0?T.length:0,X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let tt,V,q,j;if(z){let ct=rs[z];tt=ct.vertexShader,V=ct.fragmentShader}else{tt=m.vertexShader,V=m.fragmentShader;let ct=a.getVertexShaderStage(m),At=a.getFragmentShaderStage(m);a.update(m,ct,At),q=ct.id,j=At.id}let et=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),ut=R.isInstancedMesh===!0,Mt=R.isBatchedMesh===!0,at=!!m.map,_t=!!m.matcap,bt=!!N,mt=bt&&N.isPMREMTexture===!0,Ot=!!m.aoMap,Dt=!!m.lightMap,$=!!m.bumpMap&&m.wireframe===!1,Vt=!!m.normalMap,Qt=!!m.displacementMap,re=!!m.emissiveMap,$t=!!m.metalnessMap,fe=!!m.roughnessMap,ge=m.anisotropy>0,W=m.clearcoat>0,te=m.diffuseRoughness>0,ee=m.dispersion>0,Ht=m.retroreflectivity>0,xt=m.iridescence>0,ne=m.sheen>0,Ft=m.transmission>0,Gt=ge&&!!m.anisotropyMap,O=W&&!!m.clearcoatMap,E=W&&!!m.clearcoatNormalMap,Y=W&&!!m.clearcoatRoughnessMap,dt=te&&!!m.diffuseRoughnessMap,lt=xt&&!!m.iridescenceMap,vt=xt&&!!m.iridescenceThicknessMap,Tt=ne&&!!m.sheenColorMap,K=ne&&!!m.sheenRoughnessMap,rt=!!m.specularMap,wt=!!m.specularColorMap,Pt=!!m.specularIntensityMap,k=Ft&&!!m.transmissionMap,st=Ft&&!!m.thicknessMap,pt=!!m.gradientMap,yt=!!m.alphaMap,Et=m.alphaTest>0,ht=!!m.alphaHash,St=!!m.extensions,ot=ns;m.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ot=s.toneMapping);let ft=mt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,gt={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:tt,fragmentShader:V,defines:m.defines,customVertexShaderID:q,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:Mt,batchingColor:Mt&&R._colorsTexture!==null,instancing:ut,instancingColor:ut&&R.instanceColor!==null,instancingMorph:ut&&R.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:at,matcap:_t,envMap:bt,envMapMode:bt&&N.mapping,envMapPMREM:mt,envMapMaxLod:mt?ft.length-1:null,envMapSize:mt?ft[0].width:null,aoMap:Ot,lightMap:Dt,bumpMap:$,normalMap:Vt,displacementMap:Qt,emissiveMap:re,normalMapObjectSpace:Vt&&m.normalMapType===$m,normalMapTangentSpace:Vt&&m.normalMapType===Uh,packedNormalMap:Vt&&m.normalMapType===Uh&&Pb(m.normalMap.format),metalnessMap:$t,roughnessMap:fe,anisotropy:ge,anisotropyMap:Gt,clearcoat:W,clearcoatMap:O,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:te,diffuseRoughnessMap:dt,dispersion:ee,retroreflection:Ht,iridescence:xt,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:ne,sheenColorMap:Tt,sheenRoughnessMap:K,specularMap:rt,specularColorMap:wt,specularIntensityMap:Pt,transmission:Ft,transmissionMap:k,thicknessMap:st,gradientMap:pt,opaque:m.transparent===!1&&m.blending===Io&&m.alphaToCoverage===!1,alphaMap:yt,alphaTest:Et,alphaHash:ht,combine:m.combine,mapUv:at&&f(m.map.channel),aoMapUv:Ot&&f(m.aoMap.channel),lightMapUv:Dt&&f(m.lightMap.channel),bumpMapUv:$&&f(m.bumpMap.channel),normalMapUv:Vt&&f(m.normalMap.channel),displacementMapUv:Qt&&f(m.displacementMap.channel),emissiveMapUv:re&&f(m.emissiveMap.channel),metalnessMapUv:$t&&f(m.metalnessMap.channel),roughnessMapUv:fe&&f(m.roughnessMap.channel),anisotropyMapUv:Gt&&f(m.anisotropyMap.channel),clearcoatMapUv:O&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(m.sheenRoughnessMap.channel),specularMapUv:rt&&f(m.specularMap.channel),specularColorMapUv:wt&&f(m.specularColorMap.channel),specularIntensityMapUv:Pt&&f(m.specularIntensityMap.channel),transmissionMapUv:k&&f(m.transmissionMap.channel),thicknessMapUv:st&&f(m.thicknessMap.channel),alphaMapUv:yt&&f(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Vt||ge),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(at||yt),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&Vt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(ct=>ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:at&&m.map.isVideoTexture===!0&&pe.getTransfer(m.map.colorSpace)===Se,decodeVideoTextureEmissive:re&&m.emissiveMap.isVideoTexture===!0&&pe.getTransfer(m.emissiveMap.colorSpace)===Se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ei,flipSided:m.side===Un,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:St&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&m.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function x(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)M.push(D),M.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(p(M,m),_(M,m)),M.push(m.customProgramCacheKey),M.join()}function p(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function _(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function S(m){let M=d[m.type],D;if(M){let v=rs[M];D=cg.clone(v.uniforms)}else D=m.uniforms;return D}function L(m,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Cb(s,M,m,i),c.push(D),h.set(M,D)),D}function y(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){a.remove(m)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:L,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function Lb(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Db(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Rg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,p,_){let S=s[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:_},s[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=p,S.group=_),t++,S}function l(d,f,g,x,p,_,S){S.reversedDepth===!0&&(p=-p);let L=a(d,f,g,x,p,_);g.transmission>0?n.push(L):g.transparent===!0?i.push(L):e.push(L)}function c(d,f,g,x,p,_){let S=a(d,f,g,x,p,_);g.transmission>0?n.unshift(S):g.transparent===!0?i.unshift(S):e.unshift(S)}function h(d,f){e.length>1&&e.sort(d||Db),n.length>1&&n.sort(f||Rg),i.length>1&&i.sort(f||Rg)}function u(){for(let d=t,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Nb(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Pg,s.set(n,[o])):i>=r.length?(o=new Pg,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ob(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new ae};break;case"SpotLight":e={position:new it,direction:new it,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new it,halfWidth:new it,halfHeight:new it};break}return s[t.id]=e,e}}}function Ub(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Fb=0;function Bb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zb(s){let t=new Ob,e=Ub(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new it,r=new Ce,o=new Ce;function a(c){let h=0,u=0,d=0,f=0,g=0,x=0,p=0,_=0,S=0,L=0,y=0,w=0,b=0,m=0,M=0,D=0;c.sort(Bb);for(let R=0,A=c.length;R<A;R++){let P=c[R],I=P.color,U=P.intensity,F=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ir?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,T=e.get(P);T.shadowIntensity=B.intensity,T.shadowBias=B.bias,T.shadowNormalBias=B.normalBias,T.shadowRadius=B.radius,T.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=T,n.sunShadowMap[g]=N;let G=B.getViewportCount();for(let X=0;X<G;X++)n.sunShadowMatrix[x+X]=B.getMatrix(X),n.sunShadowCascade[x+X]=B._cascadeData[X];x+=G,g++}n.sun[f]=z,f++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,T=e.get(P);T.shadowIntensity=B.intensity,T.shadowBias=B.bias,T.shadowNormalBias=B.normalBias,T.shadowRadius=B.radius,T.shadowMapSize=B.mapSize,n.directionalShadow[p]=T,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=z,p++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(I).multiplyScalar(U),z.distance=F,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[S]=z;let B=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,B.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[S]=B.matrix,P.castShadow){let T=e.get(P);T.shadowIntensity=B.intensity,T.shadowBias=B.bias,T.shadowNormalBias=B.normalBias,T.shadowRadius=B.radius,T.shadowMapSize=B.mapSize,n.spotShadow[S]=T,n.spotShadowMap[S]=N,m++}S++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(I).multiplyScalar(U),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[L]=z,L++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let B=P.shadow,T=e.get(P);T.shadowIntensity=B.intensity,T.shadowBias=B.bias,T.shadowNormalBias=B.normalBias,T.shadowRadius=B.radius,T.shadowMapSize=B.mapSize,T.shadowCameraNear=B.camera.near,T.shadowCameraFar=B.camera.far,n.pointShadow[_]=T,n.pointShadowMap[_]=N,n.pointShadowMatrix[_]=P.shadow.matrix,b++}n.point[_]=z,_++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(U),z.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[y]=z,y++}}L>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let v=n.hash;(v.sunLength!==f||v.directionalLength!==p||v.pointLength!==_||v.spotLength!==S||v.rectAreaLength!==L||v.hemiLength!==y||v.numSunShadows!==g||v.numDirectionalShadows!==w||v.numPointShadows!==b||v.numSpotShadows!==m||v.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=L,n.point.length=_,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,v.sunLength=f,v.directionalLength=p,v.pointLength=_,v.spotLength=S,v.rectAreaLength=L,v.hemiLength=y,v.numSunShadows=g,v.numDirectionalShadows=w,v.numPointShadows=b,v.numSpotShadows=m,v.numSpotMaps=M,n.version=Fb++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=0,_=h.matrixWorldInverse;for(let S=0,L=c.length;S<L;S++){let y=c[S];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(_),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),d++}else if(y.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(_),g++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function Ig(s){let t=new zb(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kb(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ig(s),t.set(i,[a])):r>=o.length?(a=new Ig(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gb=`uniform sampler2D shadow_pass;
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
}`,Hb=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Wb=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Lg=new Ce,Ka=new it,md=new it;function Xb(s,t,e){let n=new Ks,i=new ue,r=new ue,o=new Ie,a=new Uc,l=new Fc,c={},h=e.maxTextureSize,u={[er]:Un,[Un]:er,[Ei]:Ei},d=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Vb,fragmentShader:Gb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Js;g.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ti(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let _=this.type;this.render=function(b,m,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Kc&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);let D=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Cr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=_!==this.type;P&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=b.length;I<U;I++){let F=b[I],N=F.shadow;if(N===void 0){Yt("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let z=N.getFrameExtents();i.multiply(z),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,N.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Po){if(F.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new li(i.x,i.y,{format:ir,type:Gi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new bs(i.x,i.y,hi),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=Ki,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Be,N.map.depthTexture.magFilter=Be}else F.isPointLight?(N.map=new ja(i.x),N.map.depthTexture=new Da(i.x,Vi)):(N.map=new li(i.x,i.y),N.map.depthTexture=new bs(i.x,i.y,Vi)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=Ki,this.type===Va?(N.map.depthTexture.compareFunction=B?jf:Qf,N.map.depthTexture.minFilter=Nn,N.map.depthTexture.magFilter=Nn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Be,N.map.depthTexture.magFilter=Be);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let T=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,M);let G=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let X=0;X<T;X++){let tt=N.getCamera(X);if(F.isPointLight){let V=N.camera,q=N.matrix,j=F.distance||V.far;j!==V.far&&(V.far=j,V.updateProjectionMatrix()),Ka.setFromMatrixPosition(F.matrixWorld),V.position.copy(Ka),md.copy(V.position),md.add(Hb[X]),V.up.copy(Wb[X]),V.lookAt(md),V.updateMatrixWorld(),q.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Lg.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Lg,V.coordinateSystem,V.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,X),s.clear();else{X===0&&(s.setRenderTarget(N.map),s.clear());let V=N.getViewport(X);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(o)}n=N.getFrustum(X),y(m,M,tt,F,G,this.type)}N.isPointLightShadow!==!0&&this.type===Po&&S(N,M),N.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(D,v,R)};function S(b,m){let M=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new li(i.x,i.y,{format:ir,type:Gi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(m,null,M,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(m,null,M,f,x,null)}function L(b,m,M,D){let v=null,R=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)v=R;else if(v=M.isPointLight===!0?l:a,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let A=v.uuid,P=m.uuid,I=c[A];I===void 0&&(I={},c[A]=I);let U=I[P];U===void 0&&(U=v.clone(),I[P]=U,m.addEventListener("dispose",w)),v=U}if(v.visible=m.visible,v.wireframe=m.wireframe,D===Po?v.side=m.shadowSide!==null?m.shadowSide:m.side:v.side=m.shadowSide!==null?m.shadowSide:u[m.side],v.alphaMap=m.alphaMap,v.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,v.map=m.map,v.clipShadows=m.clipShadows,v.clippingPlanes=m.clippingPlanes,v.clipIntersection=m.clipIntersection,v.displacementMap=m.displacementMap,v.displacementScale=m.displacementScale,v.displacementBias=m.displacementBias,v.wireframeLinewidth=m.wireframeLinewidth,v.linewidth=m.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let A=s.properties.get(v);A.light=M}return v}function y(b,m,M,D,v,R){if(b.visible===!1)return;if(b.layers.test(v)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Po)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let I=t.update(b),U=b.material;if(Array.isArray(U)){let F=I.groups;for(let N=0,z=F.length;N<z;N++){let B=F[N],T=U[B.materialIndex];if(T&&T.visible){let G=L(b,T,D,R);b.onBeforeShadow(s,b,m,M,I,G,B),s.renderBufferDirect(M,null,I,G,b,B),b.onAfterShadow(s,b,m,M,I,G,B)}}}else if(U.visible){let F=L(b,U,D,R);b.onBeforeShadow(s,b,m,M,I,F,null),s.renderBufferDirect(M,null,I,F,b,null),b.onAfterShadow(s,b,m,M,I,F,null)}}let P=b.children;for(let I=0,U=P.length;I<U;I++)y(P[I],m,M,D,v,R)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let D=c[M],v=b.target.uuid;v in D&&(D[v].dispose(),delete D[v])}}}function qb(s,t){function e(){let k=!1,st=new Ie,pt=null,yt=new Ie(0,0,0,0);return{setMask:function(Et){pt!==Et&&!k&&(s.colorMask(Et,Et,Et,Et),pt=Et)},setLocked:function(Et){k=Et},setClear:function(Et,ht,St,ot,ft){ft===!0&&(Et*=ot,ht*=ot,St*=ot),st.set(Et,ht,St,ot),yt.equals(st)===!1&&(s.clearColor(Et,ht,St,ot),yt.copy(st))},reset:function(){k=!1,pt=null,yt.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,pt=null,yt=null,Et=null;return{setReversed:function(ht){if(st!==ht){let St=t.get("EXT_clip_control");ht?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),st=ht;let ot=Et;Et=null,this.setClear(ot)}},getReversed:function(){return st},setTest:function(ht){ht?Z(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(ht){pt!==ht&&!k&&(s.depthMask(ht),pt=ht)},setFunc:function(ht){if(st&&(ht=ag[ht]),yt!==ht){switch(ht){case xc:s.depthFunc(s.NEVER);break;case vc:s.depthFunc(s.ALWAYS);break;case yc:s.depthFunc(s.LESS);break;case Mo:s.depthFunc(s.LEQUAL);break;case Sc:s.depthFunc(s.EQUAL);break;case Mc:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case wc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=ht}},setLocked:function(ht){k=ht},setClear:function(ht){Et!==ht&&(Et=ht,st&&(ht=1-ht),s.clearDepth(ht))},reset:function(){k=!1,pt=null,yt=null,Et=null,st=!1}}}function i(){let k=!1,st=null,pt=null,yt=null,Et=null,ht=null,St=null,ot=null,ft=null;return{setTest:function(gt){k||(gt?Z(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(gt){st!==gt&&!k&&(s.stencilMask(gt),st=gt)},setFunc:function(gt,ct,At){(pt!==gt||yt!==ct||Et!==At)&&(s.stencilFunc(gt,ct,At),pt=gt,yt=ct,Et=At)},setOp:function(gt,ct,At){(ht!==gt||St!==ct||ot!==At)&&(s.stencilOp(gt,ct,At),ht=gt,St=ct,ot=At)},setLocked:function(gt){k=gt},setClear:function(gt){ft!==gt&&(s.clearStencil(gt),ft=gt)},reset:function(){k=!1,st=null,pt=null,yt=null,Et=null,ht=null,St=null,ot=null,ft=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,_=null,S=null,L=null,y=null,w=null,b=null,m=null,M=new ae(0,0,0),D=0,v=!1,R=null,A=null,P=null,I=null,U=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=z>=2);let T=null,G={},X=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),V=new Ie().fromArray(X),q=new Ie().fromArray(tt);function j(k,st,pt,yt){let Et=new Uint8Array(4),ht=s.createTexture();s.bindTexture(k,ht),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let St=0;St<pt;St++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(st+St,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return ht}let et={};et[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Mo),Vt(!1),Qt(Pf),Z(s.CULL_FACE),Dt(Cr);function Z(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function ut(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Mt(k,st){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===st&&d[s.READ_FRAMEBUFFER]===st?!1:(s.bindFramebuffer(s.FRAMEBUFFER,st),d[s.DRAW_FRAMEBUFFER]=st,d[s.READ_FRAMEBUFFER]=st,!0):d[k]===st?!1:(s.bindFramebuffer(k,st),d[k]=st,!0)}function at(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function _t(k,st){let pt=g,yt=!1;if(k){pt=f.get(st),pt===void 0&&(pt=[],f.set(st,pt));let Et=k.textures;if(pt.length!==Et.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,St=Et.length;ht<St;ht++)pt[ht]=s.COLOR_ATTACHMENT0+ht;pt.length=Et.length,yt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(pt)}function bt(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let mt={[Rr]:s.FUNC_ADD,[Rm]:s.FUNC_SUBTRACT,[Pm]:s.FUNC_REVERSE_SUBTRACT};mt[Im]=s.MIN,mt[Lm]=s.MAX;let Ot={[Dm]:s.ZERO,[Nm]:s.ONE,[Om]:s.SRC_COLOR,[Nf]:s.SRC_ALPHA,[Vm]:s.SRC_ALPHA_SATURATE,[zm]:s.DST_COLOR,[Fm]:s.DST_ALPHA,[Um]:s.ONE_MINUS_SRC_COLOR,[Of]:s.ONE_MINUS_SRC_ALPHA,[km]:s.ONE_MINUS_DST_COLOR,[Bm]:s.ONE_MINUS_DST_ALPHA,[Gm]:s.CONSTANT_COLOR,[Hm]:s.ONE_MINUS_CONSTANT_COLOR,[Wm]:s.CONSTANT_ALPHA,[Xm]:s.ONE_MINUS_CONSTANT_ALPHA};function Dt(k,st,pt,yt,Et,ht,St,ot,ft,gt){if(k===Cr){p===!0&&(ut(s.BLEND),p=!1);return}if(p===!1&&(Z(s.BLEND),p=!0),k!==Cm){if(k!==_||gt!==v){if((S!==Rr||w!==Rr)&&(s.blendEquation(s.FUNC_ADD),S=Rr,w=Rr),gt)switch(k){case Io:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case If:s.blendFunc(s.ONE,s.ONE);break;case Lf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Df:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xt("WebGLState: Invalid blending: ",k);break}else switch(k){case Io:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case If:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lf:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",k);break}L=null,y=null,b=null,m=null,M.set(0,0,0),D=0,_=k,v=gt}return}Et=Et||st,ht=ht||pt,St=St||yt,(st!==S||Et!==w)&&(s.blendEquationSeparate(mt[st],mt[Et]),S=st,w=Et),(pt!==L||yt!==y||ht!==b||St!==m)&&(s.blendFuncSeparate(Ot[pt],Ot[yt],Ot[ht],Ot[St]),L=pt,y=yt,b=ht,m=St),(ot.equals(M)===!1||ft!==D)&&(s.blendColor(ot.r,ot.g,ot.b,ft),M.copy(ot),D=ft),_=k,v=!1}function $(k,st){k.side===Ei?ut(s.CULL_FACE):Z(s.CULL_FACE);let pt=k.side===Un;st&&(pt=!pt),Vt(pt),k.blending===Io&&k.transparent===!1?Dt(Cr):Dt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let yt=k.stencilWrite;a.setTest(yt),yt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(k){R!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),R=k)}function Qt(k){k!==Em?(Z(s.CULL_FACE),k!==A&&(k===Pf?s.cullFace(s.BACK):k===Am?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),A=k}function re(k){k!==P&&(N&&s.lineWidth(k),P=k)}function $t(k,st,pt){k?(Z(s.POLYGON_OFFSET_FILL),(I!==st||U!==pt)&&(I=st,U=pt,o.getReversed()&&(st=-st,pt=-pt),s.polygonOffset(st,pt))):ut(s.POLYGON_OFFSET_FILL)}function fe(k){k?Z(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function ge(k){k===void 0&&(k=s.TEXTURE0+F-1),T!==k&&(s.activeTexture(k),T=k)}function W(k,st,pt){pt===void 0&&(T===null?pt=s.TEXTURE0+F-1:pt=T);let yt=G[pt];yt===void 0&&(yt={type:void 0,texture:void 0},G[pt]=yt),(yt.type!==k||yt.texture!==st)&&(T!==pt&&(s.activeTexture(pt),T=pt),s.bindTexture(k,st||et[k]),yt.type=k,yt.texture=st)}function te(){let k=G[T];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Ht(){try{s.compressedTexImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function xt(){try{s.texSubImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function ne(){try{s.texSubImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function O(){try{s.texStorage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function E(){try{s.texStorage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function Y(){try{s.texImage2D(...arguments)}catch(k){Xt("WebGLState:",k)}}function dt(){try{s.texImage3D(...arguments)}catch(k){Xt("WebGLState:",k)}}function lt(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function vt(k,st){u[k]!==st&&(s.pixelStorei(k,st),u[k]=st)}function Tt(k){V.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),V.copy(k))}function K(k){q.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function rt(k,st){let pt=c.get(st);pt===void 0&&(pt=new WeakMap,c.set(st,pt));let yt=pt.get(k);yt===void 0&&(yt=s.getUniformBlockIndex(st,k.name),s.uniformBlockBinding(st,yt,yt),pt.set(k,yt))}function wt(k,st,pt){let Et=c.get(st).get(k);l[Et]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Et,pt),l[Et]=pt)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},T=null,G={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,_=null,S=null,L=null,y=null,w=null,b=null,m=null,M=new ae(0,0,0),D=0,v=!1,R=null,A=null,P=null,I=null,U=null,V.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ut,bindFramebuffer:Mt,getBoundFramebuffer:at,drawBuffers:_t,useProgram:bt,setBlending:Dt,setMaterial:$,setFlipSided:Vt,setCullFace:Qt,setLineWidth:re,setPolygonOffset:$t,setScissorTest:fe,activeTexture:ge,bindTexture:W,unbindTexture:te,compressedTexImage2D:ee,compressedTexImage3D:Ht,texImage2D:Y,texImage3D:dt,pixelStorei:vt,getParameter:lt,updateUBOMapping:rt,uniformBlockBinding:wt,texStorage2D:O,texStorage3D:E,texSubImage2D:xt,texSubImage3D:ne,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Gt,scissor:Tt,viewport:K,reset:Pt}}function Yb(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(O=>g.delete(O)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(O,E){return p?new OffscreenCanvas(O,E):Ma("canvas")}function S(O,E,Y){let dt=1,lt=Gt(O);if((lt.width>Y||lt.height>Y)&&(dt=Y/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let vt=Math.floor(dt*lt.width),Tt=Math.floor(dt*lt.height);d===void 0&&(d=_(vt,Tt));let K=E?_(vt,Tt):d;return K.width=vt,K.height=Tt,K.getContext("2d").drawImage(O,0,0,vt,Tt),Yt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+Tt+")."),K}else return"data"in O&&Yt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),O;return O}function L(O){return O.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){s.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(O,E,Y,dt,lt,vt=!1){if(O!==null){if(s[O]!==void 0)return s[O];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Tt;dt&&(Tt=t.get("EXT_texture_norm16"),Tt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===s.RED&&(Y===s.FLOAT&&(K=s.R32F),Y===s.HALF_FLOAT&&(K=s.R16F),Y===s.UNSIGNED_BYTE&&(K=s.R8),Y===s.UNSIGNED_SHORT&&Tt&&(K=Tt.R16_EXT),Y===s.SHORT&&Tt&&(K=Tt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(K=s.R8UI),Y===s.UNSIGNED_SHORT&&(K=s.R16UI),Y===s.UNSIGNED_INT&&(K=s.R32UI),Y===s.BYTE&&(K=s.R8I),Y===s.SHORT&&(K=s.R16I),Y===s.INT&&(K=s.R32I)),E===s.RG&&(Y===s.FLOAT&&(K=s.RG32F),Y===s.HALF_FLOAT&&(K=s.RG16F),Y===s.UNSIGNED_BYTE&&(K=s.RG8),Y===s.UNSIGNED_SHORT&&Tt&&(K=Tt.RG16_EXT),Y===s.SHORT&&Tt&&(K=Tt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(K=s.RG8UI),Y===s.UNSIGNED_SHORT&&(K=s.RG16UI),Y===s.UNSIGNED_INT&&(K=s.RG32UI),Y===s.BYTE&&(K=s.RG8I),Y===s.SHORT&&(K=s.RG16I),Y===s.INT&&(K=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(K=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(K=s.RGB16UI),Y===s.UNSIGNED_INT&&(K=s.RGB32UI),Y===s.BYTE&&(K=s.RGB8I),Y===s.SHORT&&(K=s.RGB16I),Y===s.INT&&(K=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),Y===s.UNSIGNED_INT&&(K=s.RGBA32UI),Y===s.BYTE&&(K=s.RGBA8I),Y===s.SHORT&&(K=s.RGBA16I),Y===s.INT&&(K=s.RGBA32I)),E===s.RGB&&(Y===s.UNSIGNED_SHORT&&Tt&&(K=Tt.RGB16_EXT),Y===s.SHORT&&Tt&&(K=Tt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),E===s.RGBA){let rt=vt?Sa:pe.getTransfer(lt);Y===s.FLOAT&&(K=s.RGBA32F),Y===s.HALF_FLOAT&&(K=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(K=rt===Se?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Tt&&(K=Tt.RGBA16_EXT),Y===s.SHORT&&Tt&&(K=Tt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function m(O,E){let Y;return O?E===null||E===Vi||E===Ir?Y=s.DEPTH24_STENCIL8:E===hi?Y=s.DEPTH32F_STENCIL8:E===Lo&&(Y=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vi||E===Ir?Y=s.DEPTH_COMPONENT24:E===hi?Y=s.DEPTH_COMPONENT32F:E===Lo&&(Y=s.DEPTH_COMPONENT16),Y}function M(O,E){return L(O)===!0||O.isFramebufferTexture&&O.minFilter!==Be&&O.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function D(O){let E=new WeakRef(O);n.get(O).__ref=E,g.add(E),x.register(O,E,E)}function v(O){let E=n.get(O).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function R(O){P(O.target)}function A(O){I(O.target)}function P(O){O.removeEventListener("dispose",R),v(O),F(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function I(O){O.removeEventListener("dispose",A),v(O),z(O)}function U(){for(let O of g){let E=O.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):P(E))}g.clear(),u.clear()}function F(O){let E=n.get(O);if(E.__webglInit===void 0)return;let Y=O.source,dt=f.get(Y);if(dt){let lt=dt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&N(O),Object.keys(dt).length===0&&f.delete(Y)}n.remove(O)}function N(O){let E=n.get(O);s.deleteTexture(E.__webglTexture);let Y=O.source,dt=f.get(Y);delete dt[E.__cacheKey],o.memory.textures--}function z(O){let E=n.get(O);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=O.depthTexture;if(Y&&Y.renderTarget===O&&P(Y),O.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let vt=0;vt<E.__webglFramebuffer[lt].length;vt++)s.deleteFramebuffer(E.__webglFramebuffer[lt][vt]);else s.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)s.deleteFramebuffer(E.__webglFramebuffer[lt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=O.textures;for(let lt=0,vt=dt.length;lt<vt;lt++){let Tt=n.get(dt[lt]);Tt.__webglTexture&&(s.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(dt[lt])}n.remove(O)}let B=0;function T(){B=0}function G(){return B}function X(O){B=O}function tt(){let O=B;return O>=i.maxTextures&&Yt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,O}function V(O){let E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.mipmapsAutoUpdate),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function q(O,E){let Y=n.get(O);if(O.isVideoTexture&&ne(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Y.__version!==O.version){let dt=O.image;if(dt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(Y,O,E);return}}else O.isExternalTexture&&(Y.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function j(O,E){let Y=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Y.__version!==O.version){Dt(Y,O,E);return}else O.isExternalTexture&&(Y.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function et(O,E){let Y=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Y.__version!==O.version){Dt(Y,O,E);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function Z(O,E){let Y=n.get(O);if(O.version>0&&Y.__version!==O.version){$(Y,O,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}let ut={[Tc]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[Ec]:s.MIRRORED_REPEAT},Mt={[Be]:s.NEAREST,[Qc]:s.NEAREST_MIPMAP_NEAREST,[Xf]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[Zm]:s.LINEAR_MIPMAP_NEAREST,[Pr]:s.LINEAR_MIPMAP_LINEAR},at={[Qm]:s.NEVER,[td]:s.ALWAYS,[jm]:s.LESS,[Qf]:s.LEQUAL,[tg]:s.EQUAL,[jf]:s.GEQUAL,[eg]:s.GREATER,[ng]:s.NOTEQUAL};function _t(O,E){let Y=E.magFilter,dt=E.minFilter;if(E.type===hi&&E.format!==Ki&&E.format!==is&&t.has("OES_texture_float_linear")===!1&&((Y!==Be||dt!==Be&&dt!==Qc)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Be,dt=dt!==Be&&dt!==Nn&&E.mipmaps.length>0?Qc:Be),s.texParameteri(O,s.TEXTURE_WRAP_S,ut[E.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,ut[E.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,ut[E.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,Mt[Y]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,Mt[dt]),E.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Be||E.minFilter!==Xf&&E.minFilter!==Pr||E.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function bt(O,E){let Y=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",R),D(E));let dt=E.source,lt=f.get(dt);lt===void 0&&(lt={},f.set(dt,lt));let vt=V(E);if(vt!==O.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[vt].usedTimes++;let Tt=lt[O.__cacheKey];Tt!==void 0&&(lt[O.__cacheKey].usedTimes--,Tt.usedTimes===0&&N(E)),O.__cacheKey=vt,O.__webglTexture=lt[vt].texture}return Y}function mt(O,E,Y){return Math.floor(Math.floor(O/Y)/E)}function Ot(O,E,Y,dt){let vt=O.updateRanges;if(vt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Y,dt,E.data);else{vt.sort((Pt,k)=>Pt.start-k.start);let Tt=0;for(let Pt=1;Pt<vt.length;Pt++){let k=vt[Tt],st=vt[Pt],pt=k.start+k.count,yt=mt(st.start,E.width,4),Et=mt(k.start,E.width,4);st.start<=pt+1&&yt===Et&&mt(st.start+st.count-1,E.width,4)===yt?k.count=Math.max(k.count,st.start+st.count-k.start):(++Tt,vt[Tt]=st)}vt.length=Tt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),wt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Pt=0,k=vt.length;Pt<k;Pt++){let st=vt[Pt],pt=Math.floor(st.start/4),yt=Math.ceil(st.count/4),Et=pt%E.width,ht=Math.floor(pt/E.width),St=yt,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(s.TEXTURE_2D,0,Et,ht,St,ot,Y,dt,E.data)}O.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function Dt(O,E,Y){let dt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=s.TEXTURE_3D);let lt=bt(O,E),vt=E.source;e.bindTexture(dt,O.__webglTexture,s.TEXTURE0+Y);let Tt=n.get(vt);if(vt.version!==Tt.__version||lt===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=pe.getPrimaries(pe.workingColorSpace),ft=E.colorSpace===Ts?null:pe.getPrimaries(E.colorSpace),gt=E.colorSpace===Ts||ot===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let rt=S(E.image,!1,i.maxTextureSize);rt=Ft(E,rt);let wt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),k=b(E.internalFormat,wt,Pt,E.normalized,E.colorSpace,E.isVideoTexture);_t(dt,E);let st,pt=E.mipmaps,yt=E.isVideoTexture!==!0,Et=Tt.__version===void 0||lt===!0,ht=vt.dataReady,St=M(E,rt);if(E.isDepthTexture)k=m(E.format===is,E.type),Et&&(yt?e.texStorage2D(s.TEXTURE_2D,1,k,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,k,rt.width,rt.height,0,wt,Pt,null));else if(E.isDataTexture)if(pt.length>0){yt&&Et&&e.texStorage2D(s.TEXTURE_2D,St,k,pt[0].width,pt[0].height);for(let ot=0,ft=pt.length;ot<ft;ot++)st=pt[ot],yt?ht&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,st.width,st.height,wt,Pt,st.data):e.texImage2D(s.TEXTURE_2D,ot,k,st.width,st.height,0,wt,Pt,st.data);E.generateMipmaps=!1}else yt?(Et&&e.texStorage2D(s.TEXTURE_2D,St,k,rt.width,rt.height),ht&&Ot(E,rt,wt,Pt)):e.texImage2D(s.TEXTURE_2D,0,k,rt.width,rt.height,0,wt,Pt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,k,pt[0].width,pt[0].height,rt.depth);for(let ot=0,ft=pt.length;ot<ft;ot++)if(st=pt[ot],E.format!==Hi)if(wt!==null)if(yt){if(ht)if(E.layerUpdates.size>0){let gt=ld(st.width,st.height,E.format,E.type);for(let ct of E.layerUpdates){let At=st.data.subarray(ct*gt/st.data.BYTES_PER_ELEMENT,(ct+1)*gt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,ct,st.width,st.height,1,wt,At)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,st.width,st.height,rt.depth,wt,st.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,k,st.width,st.height,rt.depth,0,st.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?ht&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,st.width,st.height,rt.depth,wt,Pt,st.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,k,st.width,st.height,rt.depth,0,wt,Pt,st.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{yt&&Et&&e.texStorage2D(s.TEXTURE_2D,St,k,pt[0].width,pt[0].height);for(let ot=0,ft=pt.length;ot<ft;ot++)st=pt[ot],E.format!==Hi?wt!==null?yt?ht&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,st.width,st.height,wt,st.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,k,st.width,st.height,0,st.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?ht&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,st.width,st.height,wt,Pt,st.data):e.texImage2D(s.TEXTURE_2D,ot,k,st.width,st.height,0,wt,Pt,st.data)}else if(E.isDataArrayTexture)if(yt){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,k,rt.width,rt.height,rt.depth),ht)if(E.layerUpdates.size>0){let ot=ld(rt.width,rt.height,E.format,E.type);for(let ft of E.layerUpdates){let gt=rt.data.subarray(ft*ot/rt.data.BYTES_PER_ELEMENT,(ft+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,rt.width,rt.height,1,wt,Pt,gt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Pt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,rt.width,rt.height,rt.depth,0,wt,Pt,rt.data);else if(E.isData3DTexture)yt?(Et&&e.texStorage3D(s.TEXTURE_3D,St,k,rt.width,rt.height,rt.depth),ht&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Pt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,k,rt.width,rt.height,rt.depth,0,wt,Pt,rt.data);else if(E.isFramebufferTexture){if(Et)if(yt)e.texStorage2D(s.TEXTURE_2D,St,k,rt.width,rt.height);else{let ot=rt.width,ft=rt.height;for(let gt=0;gt<St;gt++)e.texImage2D(s.TEXTURE_2D,gt,k,ot,ft,0,wt,Pt,null),ot>>=1,ft>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ot=s.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ot){ot.appendChild(rt),u.add(E),ot.onpaint=At=>{let oe=At.changedElements;for(let Jt of u)oe.includes(Jt.image)&&(Jt.needsUpdate=!0)},ot.requestPaint();return}let ft;try{ft=ot.getElementImageDefaultSize(rt)}catch(At){if(At.name!=="InvalidStateError")throw At;ot.requestPaint();return}let gt=Math.ceil(ft.width),ct=Math.ceil(ft.height);if(gt===0||ct===0)return;(Et||O.__width!==gt||O.__height!==ct)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,gt,ct,0,s.RGBA,s.UNSIGNED_BYTE,null),O.__width=gt,O.__height=ct),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,rt,{width:gt,height:ct}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(yt&&Et){let ot=Gt(pt[0]);e.texStorage2D(s.TEXTURE_2D,St,k,ot.width,ot.height)}for(let ot=0,ft=pt.length;ot<ft;ot++)st=pt[ot],yt?ht&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,wt,Pt,st):e.texImage2D(s.TEXTURE_2D,ot,k,wt,Pt,st);E.generateMipmaps=!1}else if(yt){if(Et){let ot=Gt(rt);e.texStorage2D(s.TEXTURE_2D,St,k,ot.width,ot.height)}ht&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Pt,rt)}else e.texImage2D(s.TEXTURE_2D,0,k,wt,Pt,rt);L(E)&&E.mipmapsAutoUpdate===!0&&y(dt),Tt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function $(O,E,Y){if(E.image.length!==6)return;let dt=bt(O,E),lt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+Y);let vt=n.get(lt);if(lt.version!==vt.__version||dt===!0){e.activeTexture(s.TEXTURE0+Y);let Tt=pe.getPrimaries(pe.workingColorSpace),K=E.colorSpace===Ts?null:pe.getPrimaries(E.colorSpace),rt=E.colorSpace===Ts||Tt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,Pt=E.image[0]&&E.image[0].isDataTexture,k=[];for(let ct=0;ct<6;ct++)!wt&&!Pt?k[ct]=S(E.image[ct],!0,i.maxCubemapSize):k[ct]=Pt?E.image[ct].image:E.image[ct],k[ct]=Ft(E,k[ct]);let st=k[0],pt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),Et=b(E.internalFormat,pt,yt,E.normalized,E.colorSpace),ht=E.isVideoTexture!==!0,St=vt.__version===void 0||dt===!0,ot=lt.dataReady,ft=M(E,st);_t(s.TEXTURE_CUBE_MAP,E);let gt;if(E.isDepthTexture){if(Et=m(E.format===is,E.type),St)if(ht)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,st.width,st.height);else for(let ct=0;ct<6;ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,st.width,st.height,0,pt,yt,null)}else if(wt){ht&&St&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Et,st.width,st.height);for(let ct=0;ct<6;ct++){gt=k[ct].mipmaps;for(let At=0;At<gt.length;At++){let oe=gt[At];E.format!==Hi?pt!==null?ht?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,oe.width,oe.height,pt,oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Et,oe.width,oe.height,0,oe.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,oe.width,oe.height,pt,yt,oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Et,oe.width,oe.height,0,pt,yt,oe.data)}}}else{if(gt=E.mipmaps,ht&&St){gt.length>0&&ft++;let ct=Gt(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Et,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Pt){ht?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,k[ct].width,k[ct].height,pt,yt,k[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,k[ct].width,k[ct].height,0,pt,yt,k[ct].data);for(let At=0;At<gt.length;At++){let Jt=gt[At].image[ct].image;ht?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,Jt.width,Jt.height,pt,yt,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Et,Jt.width,Jt.height,0,pt,yt,Jt.data)}}else{ht?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,pt,yt,k[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,pt,yt,k[ct]);for(let At=0;At<gt.length;At++){let oe=gt[At];ht?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,pt,yt,oe.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Et,pt,yt,oe.image[ct])}}}L(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),vt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Vt(O,E,Y,dt,lt,vt){let Tt=r.convert(Y.format,Y.colorSpace),K=r.convert(Y.type),rt=b(Y.internalFormat,Tt,K,Y.normalized,Y.colorSpace),wt=n.get(E),Pt=n.get(Y);if(Pt.__renderTarget=E,!wt.__hasExternalTextures){let k=Math.max(1,E.width>>vt),st=Math.max(1,E.height>>vt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,rt,k,st,E.depth,0,Tt,K,null):e.texImage2D(lt,vt,rt,k,st,0,Tt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,lt,Pt.__webglTexture,0,Ht(E)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,lt,Pt.__webglTexture,vt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(O,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,O),E.depthBuffer){let dt=E.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,vt=m(E.stencilBuffer,lt),Tt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht(E),vt,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht(E),vt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,vt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,O)}else{let dt=E.textures;for(let lt=0;lt<dt.length;lt++){let vt=dt[lt],Tt=r.convert(vt.format,vt.colorSpace),K=r.convert(vt.type),rt=b(vt.internalFormat,Tt,K,vt.normalized,vt.colorSpace);xt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht(E),rt,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht(E),rt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,rt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function re(O,E,Y){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(E.depthTexture);lt.__renderTarget=E;let vt=dt?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),dt?Z(E.depthTexture,0):q(E.depthTexture,0);let Tt=lt.__webglTexture,K=Ht(E),rt=dt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,wt=E.depthTexture.format===is?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ki)xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,rt,Tt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,wt,rt,Tt,0);else if(E.depthTexture.format===is)xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,rt,Tt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,wt,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(O){let E=n.get(O),Y=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){let dt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=dt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)re(E.__webglFramebuffer[dt],O,dt);else O.texture.mipmaps.length>0?re(E.__webglFramebuffer[0],O,0):re(E.__webglFramebuffer,O,0);else if(Y){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=s.createRenderbuffer(),Qt(E.__webglDepthbuffer[dt],O,!1);else{let lt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,vt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Qt(E.__webglDepthbuffer,O,!1);else{let lt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,vt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(O,E,Y){let dt=n.get(O);E!==void 0&&Vt(dt.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&$t(O)}function ge(O){let E=O.texture,Y=n.get(O),dt=n.get(E);O.addEventListener("dispose",A),D(O);let lt=O.textures,vt=O.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=E.version,o.memory.textures++),vt){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let rt=0;rt<E.mipmaps.length;rt++)Y.__webglFramebuffer[K][rt]=s.createFramebuffer()}else Y.__webglFramebuffer[K]=s.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)Y.__webglFramebuffer[K]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let K=0,rt=lt.length;K<rt;K++){let wt=n.get(lt[K]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&xt(O)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let K=0;K<lt.length;K++){let rt=lt[K];Y.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[K]);let wt=r.convert(rt.format,rt.colorSpace),Pt=r.convert(rt.type),k=b(rt.internalFormat,wt,Pt,rt.normalized,rt.colorSpace,O.isXRRenderTarget===!0),st=Ht(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,st,k,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,Y.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Qt(Y.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(vt){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),_t(s.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let rt=0;rt<E.mipmaps.length;rt++)Vt(Y.__webglFramebuffer[K][rt],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,rt);else Vt(Y.__webglFramebuffer[K],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);L(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let K=0,rt=lt.length;K<rt;K++){let wt=lt[K],Pt=n.get(wt),k=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(k=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Pt.__webglTexture),_t(k,wt),Vt(Y.__webglFramebuffer,O,wt,s.COLOR_ATTACHMENT0+K,k,0),L(wt)&&y(k)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(K=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,dt.__webglTexture),_t(K,E),E.mipmaps.length>0)for(let rt=0;rt<E.mipmaps.length;rt++)Vt(Y.__webglFramebuffer[rt],O,E,s.COLOR_ATTACHMENT0,K,rt);else Vt(Y.__webglFramebuffer,O,E,s.COLOR_ATTACHMENT0,K,0);L(E)?y(K):E.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&$t(O)}function W(O){let E=O.textures;for(let Y=0,dt=E.length;Y<dt;Y++){let lt=E[Y];if(L(lt)&&lt.mipmapsAutoUpdate===!0){let vt=w(O),Tt=n.get(lt).__webglTexture;e.bindTexture(vt,Tt),y(vt),e.unbindTexture()}}}let te=[];function ee(O){if(O.samples>0){if(xt(O)===!1){let E=O.textures,Y=O.width,dt=O.height,lt=s.COLOR_BUFFER_BIT,vt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(O),K=E.length>1;if(K)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);let Pt=n.get(E[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pt,0)}s.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,lt,s.NEAREST),l===!0&&(te.length=0,te.push(s.COLOR_ATTACHMENT0+wt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&te.push(vt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);let Pt=n.get(E[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,Pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let E=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ht(O){return Math.min(i.maxSamples,O.samples)}function xt(O){let E=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ne(O){let E=o.render.frame;h.get(O)!==E&&(h.set(O,E),O.update())}function Ft(O,E){let Y=O.colorSpace,dt=O.format,lt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Y!==ya&&Y!==Ts&&(pe.getTransfer(Y)===Se?(dt!==Hi||lt!==Jn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",Y)),E}function Gt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=T,this.getTextureUnits=G,this.setTextureUnits=X,this.setTexture2D=q,this.setTexture2DArray=j,this.setTexture3D=et,this.setTextureCube=Z,this.rebindTextures=fe,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=xt,this.dispose=U}function Zb(s,t){function e(n,i=Ts){let r,o=pe.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===th)return s.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qf)return s.BYTE;if(n===Yf)return s.SHORT;if(n===Lo)return s.UNSIGNED_SHORT;if(n===jc)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Gi)return s.HALF_FLOAT;if(n===$f)return s.ALPHA;if(n===Kf)return s.RGB;if(n===Hi)return s.RGBA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===is)return s.DEPTH_STENCIL;if(n===nh)return s.RED;if(n===ih)return s.RED_INTEGER;if(n===ir)return s.RG;if(n===sh)return s.RG_INTEGER;if(n===rh)return s.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===lh||n===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===fh||n===dh||n===ph||n===Za||n===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dh)return r.COMPRESSED_R11_EAC;if(n===ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gh||n===_h||n===xh||n===vh||n===yh||n===Sh||n===Mh||n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Ch||n===Rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_h)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Th)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ah)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ph||n===Ih||n===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ph)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Nh||n===Ja||n===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new es({vertexShader:Jb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ti(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Qi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new bd,_={},S=e.getContextAttributes(),L=null,y=null,w=[],b=[],m=new ue,M=null,D=null,v=new Dn;v.viewport=new Ie;let R=new Dn;R.viewport=new Ie;let A=[v,R],P=new Jc,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=w[V];return q===void 0&&(q=new Eo,w[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=w[V];return q===void 0&&(q=new Eo,w[V]=q),q.getGripSpace()},this.getHand=function(V){let q=w[V];return q===void 0&&(q=new Eo,w[V]=q),q.getHandSpace()};function F(V){let q=b.indexOf(V.inputSource);if(q===-1)return;let j=w[q];j!==void 0&&(j.update(V.inputSource,V.frame,c||o),j.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",z);for(let V=0;V<w.length;V++){let q=b[V];q!==null&&(b[V]=null,w[V].disconnect(q))}I=null,U=null,p.reset();for(let V in _)delete _[V];if(t.setRenderTarget(L),f=null,d=null,u=null,i=null,y=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),D!==null){let V=D.camera;V.fov=D.fov,V.zoom=D.zoom,V.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(L=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",N),i.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,et=null,Z=null;S.depth&&(Z=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=S.stencil?is:Ki,et=S.stencil?Ir:Vi);let ut={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:Hi,type:Jn,depthTexture:new bs(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new li(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(V){for(let q=0;q<V.removed.length;q++){let j=V.removed[q],et=b.indexOf(j);et>=0&&(b[et]=null,w[et].disconnect(j))}for(let q=0;q<V.added.length;q++){let j=V.added[q],et=b.indexOf(j);if(et===-1){for(let ut=0;ut<w.length;ut++)if(ut>=b.length){b.push(j),et=ut;break}else if(b[ut]===null){b[ut]=j,et=ut;break}if(et===-1)break}let Z=w[et];Z&&Z.connect(j)}}function B(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let q=V.near,j=V.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(j=p.depthFar)),P.near=R.near=v.near=q,P.far=R.far=v.far=j,(I!==P.near||U!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,U=P.far),P.layers.mask=V.layers.mask|6,v.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let et=V.parent,Z=P.cameras;B(P,et);for(let ut=0;ut<Z.length;ut++)B(Z[ut],et);P.projectionMatrix.copy(v.projectionMatrix),P.projectionMatrixInverse.copy(v.projectionMatrixInverse),D===null&&V.isPerspectiveCamera&&(D={camera:V,fov:V.fov,zoom:V.zoom}),T(V,P,et)};function T(V,q,j){j===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(j.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(V){return _[V]};let G=null;function X(V,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let j=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let et=!1;j.length!==P.cameras.length&&(P.cameras.length=0,et=!0);for(let at=0;at<j.length;at++){let _t=j[at],bt=null;if(f!==null)bt=f.getViewport(_t);else{let Ot=u.getViewSubImage(d,_t);bt=Ot.viewport,at===0&&(t.setRenderTargetTextures(y,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(y))}let mt=A[at];mt===void 0&&(mt=new Dn,mt.layers.enable(at),mt.viewport=new Ie,A[at]=mt),mt.matrix.fromArray(_t.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(_t.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(bt.x,bt.y,bt.width,bt.height),at===0&&(P.matrix.copy(mt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),et===!0&&P.cameras.push(mt)}let Z=i.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let at=u.getDepthInformation(j[0]);at&&at.isValid&&at.texture&&p.init(at,i.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<j.length;at++){let _t=j[at].camera;if(_t){let bt=_[_t];bt||(bt=new Na,_[_t]=bt);let mt=u.getCameraImage(_t);bt.sourceTexture=mt}}}}for(let j=0;j<w.length;j++){let et=b[j],Z=w[j];et!==null&&Z!==void 0&&Z.update(et,q,c||o)}G&&G(V,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let tt=new Dg;tt.setAnimationLoop(X),this.setAnimationLoop=function(V){G=V},this.dispose=function(){}}},Kb=new Ce,Hg=new Kt;Hg.set(-1,0,0,0,1,0,0,0,1);function Qb(s,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,rd(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,S,L,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),u(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),d(p,_),_.isMeshPhysicalMaterial&&f(p,_,y)):_.isMeshMatcapMaterial?(r(p,_),g(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),x(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,S,L):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Un&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Un&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let S=t.get(_),L=S.envMap,y=S.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(y)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hg),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,S,L){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*S,p.scale.value=L*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function u(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,S){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Un&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function x(p,_){let S=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jb(s,t,e,n){let i={},r={};function o(S,L){let y=L.program;n.uniformBlockBinding(S,y,i[S.id])}function a(S,L){let y=i[S.id];y===void 0&&(g(S),y=l(S),i[S.id]=y,S.addEventListener("dispose",p));let w=L.program;n.updateUBOMapping(S,w);let b=t.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let L=s.createBuffer(),y=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),L}function c(S){let L=i[S.id],y=S.uniforms,w=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let b=0,m=y.length;b<m;b++){let M=y[b];if(Array.isArray(M))for(let D=0,v=M.length;D<v;D++)h(M[D],b,D,w);else h(M,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,L,y,w){if(d(S,L,y,w)===!0){let b=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let D=0;D<m.length;D++){let v=m[D],R=x(v,!0);u(v,S.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,S.__data)}}function u(S,L,y){typeof S=="number"||typeof S=="boolean"?L[y]=S:S.isMatrix3?(L[y]=S.elements[0],L[y+1]=S.elements[1],L[y+2]=S.elements[2],L[y+3]=0,L[y+4]=S.elements[3],L[y+5]=S.elements[4],L[y+6]=S.elements[5],L[y+7]=0,L[y+8]=S.elements[6],L[y+9]=S.elements[7],L[y+10]=S.elements[8],L[y+11]=0):ArrayBuffer.isView(S)?L.set(S.subarray(0,L.length-y),y):S.toArray(L,y)}function d(S,L,y,w){let b=S.value,m=L+"_"+y;if(Array.isArray(b)){w[m]===void 0&&(w[m]=[]);let M=w[m],D=!1;for(let v=0;v<b.length;v++)f(b[v],M,v)===!0&&(D=!0);return D}return f(b,w,m)}function f(S,L,y){if(L[y]===void 0)return typeof S=="number"||typeof S=="boolean"?L[y]=S:ArrayBuffer.isView(S)?L[y]=S.slice():L[y]=S.clone(),!0;{let w=L[y];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return L[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function g(S){let L=S.uniforms,y=0,w=16;for(let m=0,M=L.length;m<M;m++){let D=Array.isArray(L[m])?L[m]:[L[m]];for(let v=0,R=D.length;v<R;v++){let A=D[v],P=Array.isArray(A.value)?A.value:[A.value],I=Array.isArray(L[m])||Array.isArray(A.value),U=y;for(let N=0,z=P.length;N<z;N++){let B=P[N],T=x(B,I),G=y%w,X=G%T.boundary,tt=G+X;y+=X,tt!==0&&w-tt<T.storage&&(y+=w-tt),N===0&&(U=y),y+=T.storage}let F=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new F((y-U)/Float32Array.BYTES_PER_ELEMENT),A.__offset=U}}let b=y%w;return b>0&&(y+=w-b),S.__size=y,S.__cache={},this}function x(S,L){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",S),L===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(S){let L=S.target;L.removeEventListener("dispose",p),s.deleteBuffer(i[L.id]),delete i[L.id],delete r[L.id]}function _(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:o,update:a,dispose:_}}var t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function e1(){return ss===null&&(ss=new Ra(t1,16,16,ir,Gi),ss.name="DFG_LUT",ss.minFilter=Nn,ss.magFilter=Nn,ss.wrapS=Ji,ss.wrapT=Ji,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Hh=class{constructor(t={}){let{canvas:e=sg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Jn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,p=new Set([rh,sh,ih]),_=new Set([Jn,Vi,Lo,Ir,th,eh]),S=new Uint32Array(4),L=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,m=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1,A=null,P=null,I=null,U=null;this._outputColorSpace=Ln;let F=0,N=0,z=null,B=-1,T=null,G=new Ie,X=new Ie,tt=null,V=new ae(0),q=0,j=e.width,et=e.height,Z=1,ut=null,Mt=null,at=new Ie(0,0,j,et),_t=new Ie(0,0,j,et),bt=!1,mt=new Ks,Ot=new Nc,Dt=!1,$=!1,Vt=new Ce,Qt=new it,re=new Ie,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ge(){return z===null?Z:1}let W=n;function te(C,H){return e.getContext(C,H)}let ee,Ht,xt,ne,Ft,Gt,O,E,Y,dt,lt,vt,Tt,K,rt,wt,Pt,k,st,pt,yt,Et,ht;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),W===null){let H="webgl2";if(W=te(H,C),W===null)throw te(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(C){throw e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Xt("WebGLRenderer: "+C.message),C}function St(){ee=new fM(W),ee.init(),yt=new Zb(W,ee),Ht=new eM(W,ee,t,yt),xt=new qb(W,ee),Ht.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),P=W.createFramebuffer(),I=W.createFramebuffer(),U=W.createFramebuffer(),ne=new mM(W),Ft=new Lb,Gt=new Yb(W,ee,xt,Ft,Ht,yt,ne),O=new uM(v),E=new pv(W),Et=new jS(W,E),Y=new dM(W,E,ne,Et),dt=new _M(W,Y,E,Et,ne),k=new gM(W,Ht,Gt),rt=new nM(Ft),lt=new Ib(v,O,ee,Ht,Et,rt),vt=new Qb(v,Ft),Tt=new Nb,K=new kb(ee),Pt=new QS(v,O,xt,dt,g,l),wt=new Xb(v,dt,Ht),ht=new jb(W,ne,Ht,xt),st=new tM(W,ee,ne),pt=new pM(W,ee,ne),ne.programs=lt.programs,v.capabilities=Ht,v.extensions=ee,v.properties=Ft,v.renderLists=Tt,v.shadowMap=wt,v.state=xt,v.info=ne}x!==Jn&&(D=new vM(x,e.width,e.height,a,i,r));let ot=new wd(v,W);this.xr=ot,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C===void 0||C===Z||(Z=C,this.setSize(j,et,!1))},this.getSize=function(C){return C.set(j,et)},this.setSize=function(C,H,nt=!0){if(ot.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,et=H,e.width=Math.floor(C*Z),e.height=Math.floor(H*Z),nt===!0&&(e.style.width=C+"px",e.style.height=H+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(j*Z,et*Z).floor()},this.setDrawingBufferSize=function(C,H,nt){j=C,et=H,Z=nt,e.width=Math.floor(C*nt),e.height=Math.floor(H*nt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(x===Jn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(at)},this.setViewport=function(C,H,nt,J){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,H,nt,J),xt.viewport(G.copy(at).multiplyScalar(ge()).round())},this.getScissor=function(C){return C.copy(_t)},this.setScissor=function(C,H,nt,J){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,H,nt,J),xt.scissor(X.copy(_t).multiplyScalar(ge()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){xt.setScissorTest(bt=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,nt=!0){let J=0;if(C){let Q=!1;if(z!==null){let Ct=z.texture.format;Q=p.has(Ct)}if(Q){let Ct=z.texture.type,Bt=_.has(Ct),Rt=Pt.getClearColor(),Lt=Pt.getClearAlpha(),Wt=Rt.r,qt=Rt.g,de=Rt.b;Bt?(S[0]=Wt,S[1]=qt,S[2]=de,S[3]=Lt,W.clearBufferuiv(W.COLOR,0,S)):(L[0]=Wt,L[1]=qt,L[2]=de,L[3]=Lt,W.clearBufferiv(W.COLOR,0,L))}else J|=W.COLOR_BUFFER_BIT}H&&(J|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),A=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),D!==null&&D.dispose(),Pt.dispose(),Tt.dispose(),K.dispose(),Gt.dispose(),Ft.dispose(),O.dispose(),dt.dispose(),Y.dispose(),Et.dispose(),ht.dispose(),lt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Te),ot.removeEventListener("sessionend",ye),nn.stop()};function ft(C){C.preventDefault(),id("WebGLRenderer: Context Lost."),R=!0}function gt(){id("WebGLRenderer: Context Restored."),R=!1;let C=ne.autoReset,H=wt.enabled,nt=wt.autoUpdate,J=wt.needsUpdate,Q=wt.type;St(),ne.autoReset=C,wt.enabled=H,wt.autoUpdate=nt,wt.needsUpdate=J,wt.type=Q}function ct(C){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){let H=C.target;H.removeEventListener("dispose",At),oe(H)}function oe(C){Jt(C),Ft.remove(C)}function Jt(C){let H=Ft.get(C).programs;H!==void 0&&(H.forEach(function(nt){lt.releaseProgram(nt)}),(C.isShaderMaterial||C.isNodeMaterial)&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,nt,J,Q,Ct){H===null&&(H=$t);let Bt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Rt=Mi(C,H,nt,J,Q);xt.setMaterial(J,Bt);let Lt=nt.index,Wt=1;if(J.wireframe===!0){if(Lt=Y.getWireframeAttribute(nt),Lt===void 0)return;Wt=2}let qt=nt.drawRange,de=nt.attributes.position,kt=qt.start*Wt,he=(qt.start+qt.count)*Wt;Ct!==null&&(kt=Math.max(kt,Ct.start*Wt),he=Math.min(he,(Ct.start+Ct.count)*Wt)),Lt!==null?(kt=Math.max(kt,0),he=Math.min(he,Lt.count)):de!=null&&(kt=Math.max(kt,0),he=Math.min(he,de.count));let We=he-kt;if(We<0||We===1/0)return;Et.setup(Q,J,Rt,nt,Lt);let Pe,Ae=st;if(Lt!==null&&(Pe=E.get(Lt),Ae=pt,Ae.setIndex(Pe)),Q.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*ge()),Ae.setMode(W.LINES)):Ae.setMode(W.TRIANGLES);else if(Q.isLine){let vn=J.linewidth;vn===void 0&&(vn=1),xt.setLineWidth(vn*ge()),Q.isLineSegments?Ae.setMode(W.LINES):Q.isLineLoop?Ae.setMode(W.LINE_LOOP):Ae.setMode(W.LINE_STRIP)}else Q.isPoints?Ae.setMode(W.POINTS):Q.isSprite&&Ae.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let vn=Q._multiDrawStarts,zt=Q._multiDrawCounts,In=Q._multiDrawCount,ve=Lt?E.get(Lt).bytesPerElement:1,vr=Ft.get(J).currentProgram.getUniforms();for(let yn=0;yn<In;yn++)vr.setValue(W,"_gl_DrawID",yn),Ae.render(vn[yn]/ve,zt[yn])}else if(Q.isInstancedMesh)Ae.renderInstances(kt,We,Q.count);else if(nt.isInstancedBufferGeometry){let vn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,zt=Math.min(nt.instanceCount,vn);Ae.renderInstances(kt,We,zt)}else Ae.render(kt,We)};function Ne(C,H,nt,J){A!==null&&C.isNodeMaterial&&A.setObject(J,C),Dt===!0&&rt.setState(C,nt,!1),C.transparent===!0&&C.side===Ei&&C.forceSinglePass===!1?(C.side=Un,C.needsUpdate=!0,ri(C,H,J),C.side=er,C.needsUpdate=!0,ri(C,H,J),C.side=Ei):ri(C,H,J)}this.compile=function(C,H,nt=null){nt===null&&(nt=C),A!==null&&A.renderStart(C,H,nt),b=K.get(nt),b.init(H),M.push(b),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),C!==nt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),A!==null&&A.updateLights(b.state.lightsArray),$=this.localClippingEnabled,Dt=rt.init(this.clippingPlanes,$),Dt===!0&&rt.setGlobalState(this.clippingPlanes,H),A!==null&&wt.render(b.state.shadowsArray,nt,H);let J=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ct=Q.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Rt=Ct[Bt];Ne(Rt,nt,H,Q),J.add(Rt)}else Ne(Ct,nt,H,Q),J.add(Ct)}),b=M.pop(),A!==null&&A.renderEnd(),J},this.compileAsync=function(C,H,nt=null){let J=this.compile(C,H,nt);return new Promise(Q=>{function Ct(){if(J.forEach(function(Bt){let Lt=Ft.get(Bt).currentProgram;(Lt===void 0||Lt.isReady())&&J.delete(Bt)}),J.size===0){Q(C);return}setTimeout(Ct,10)}ee.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let $e=null;function Oe(C){$e&&$e(C)}function Te(){nn.stop()}function ye(){nn.start()}let nn=new Dg;nn.setAnimationLoop(Oe),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(C){$e=C,ot.setAnimationLoop(C),C===null?nn.stop():nn.start()},ot.addEventListener("sessionstart",Te),ot.addEventListener("sessionend",ye),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;A!==null&&A.renderStart(C,H);let nt=ot.enabled===!0&&ot.isPresenting===!0,J=D!==null&&(z===null||nt)&&D.begin(v,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,H,z),b=K.get(C,M.length),b.init(H),b.state.textureUnits=Gt.getTextureUnits(),M.push(b),Vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ot.setFromArrayCamera(H):mt.setFromProjectionMatrix(Vt,wi,H.reversedDepth),$=this.localClippingEnabled,Dt=rt.init(this.clippingPlanes,$),w=Tt.get(C,m.length),w.init(),m.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Bt=v.xr.getDepthSensingMesh();Bt!==null&&Ee(Bt,H,-1/0,v.sortObjects)}Ee(C,H,0,v.sortObjects),w.finish(),A!==null&&A.updateLights(b.state.lightsArray),v.sortObjects===!0&&w.sort(ut,Mt),fe=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,fe&&Pt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&rt.beginShadows();let Q=b.state.shadowsArray;if(wt.render(Q,C,H),Dt===!0&&rt.endShadows(),(J&&D.hasRenderPass())===!1){let Bt=w.opaque,Rt=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Lt=H.cameras;if(Rt.length>0)for(let Wt=0,qt=Lt.length;Wt<qt;Wt++){let de=Lt[Wt];si(Bt,Rt,C,de)}fe&&Pt.render(C);for(let Wt=0,qt=Lt.length;Wt<qt;Wt++){let de=Lt[Wt];xn(w,C,de,de.viewport)}}else Rt.length>0&&si(Bt,Rt,C,H),fe&&Pt.render(C),xn(w,C,H)}z!==null&&N===0&&(Gt.updateMultisampleRenderTarget(z),Gt.updateRenderTargetMipmap(z)),J&&D.end(v),C.isScene===!0&&C.onAfterRender(v,C,H),Et.resetDefaultState(),B=-1,T=null,M.pop(),M.length>0?(b=M[M.length-1],Gt.setTextureUnits(b.state.textureUnits),Dt===!0&&rt.setGlobalState(v.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,A!==null&&A.renderEnd()};function Ee(C,H,nt,J){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Bt=H.isArrayCamera?Ot:mt;if(!C.frustumCulled||C.intersectsFrustum(Bt)){J&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Vt);let Rt=dt.update(C),Lt=C.material;Lt.visible&&w.push(C,Rt,Lt,nt,re.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Bt=H.isArrayCamera?Ot:mt;if(!C.frustumCulled||C.intersectsFrustum(Bt)){let Rt=dt.update(C),Lt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),re.copy(Rt.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(Vt)),Array.isArray(Lt)){let Wt=Rt.groups;for(let qt=0,de=Wt.length;qt<de;qt++){let kt=Wt[qt],he=Lt[kt.materialIndex];he&&he.visible&&w.push(C,Rt,he,nt,re.z,kt,H)}}else Lt.visible&&w.push(C,Rt,Lt,nt,re.z,null,H)}}}let Ct=C.children;for(let Bt=0,Rt=Ct.length;Bt<Rt;Bt++)Ee(Ct[Bt],H,nt,J)}function xn(C,H,nt,J){let{opaque:Q,transmissive:Ct,transparent:Bt}=C;b.setupLightsView(nt),Dt===!0&&rt.setGlobalState(v.clippingPlanes,nt),J&&xt.viewport(G.copy(J)),Q.length>0&&Ge(Q,H,nt),Ct.length>0&&Ge(Ct,H,nt),Bt.length>0&&Ge(Bt,H,nt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function si(C,H,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let kt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new li(1,1,{generateMipmaps:!0,type:kt?Gi:Jn,minFilter:Pr,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Ct=b.state.transmissionRenderTarget[J.id],Bt=J.viewport||G;Ct.setSize(Bt.z*v.transmissionResolutionScale,Bt.w*v.transmissionResolutionScale);let Rt=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(Ct),v.getClearColor(V),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),fe&&Pt.render(nt);let qt=v.toneMapping;v.toneMapping=ns;let de=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Dt===!0&&rt.setGlobalState(v.clippingPlanes,J),Ge(C,nt,J),Gt.updateMultisampleRenderTarget(Ct),Gt.updateRenderTargetMipmap(Ct),ee.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let he=0,We=H.length;he<We;he++){let Pe=H[he],{object:Ae,geometry:vn,material:zt,group:In}=Pe;if(zt.side===Ei&&Ae.layers.test(J.layers)){let ve=zt.side;zt.side=Un,zt.needsUpdate=!0,Ke(Ae,nt,J,vn,zt,In),zt.side=ve,zt.needsUpdate=!0,kt=!0}}kt===!0&&(Gt.updateMultisampleRenderTarget(Ct),Gt.updateRenderTargetMipmap(Ct))}v.setRenderTarget(Rt,Lt,Wt),v.setClearColor(V,q),de!==void 0&&(J.viewport=de),v.toneMapping=qt}function Ge(C,H,nt){let J=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ct=C.length;Q<Ct;Q++){let Bt=C[Q],{object:Rt,geometry:Lt,group:Wt}=Bt,qt=Bt.material;qt.allowOverride===!0&&J!==null&&(qt=J),Rt.layers.test(nt.layers)&&Ke(Rt,H,nt,Lt,qt,Wt)}}function Ke(C,H,nt,J,Q,Ct){A!==null&&Q.isNodeMaterial&&A.setObject(C,Q),C.onBeforeRender(v,H,nt,J,Q,Ct),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(v,H,nt,J,C,Ct),Q.transparent===!0&&Q.side===Ei&&Q.forceSinglePass===!1?(Q.side=Un,Q.needsUpdate=!0,v.renderBufferDirect(nt,H,J,Q,C,Ct),Q.side=er,Q.needsUpdate=!0,v.renderBufferDirect(nt,H,J,Q,C,Ct),Q.side=Ei):v.renderBufferDirect(nt,H,J,Q,C,Ct),C.onAfterRender(v,H,nt,J,Q,Ct)}function sn(C){let H=0;for(let nt of C)nt.texture!==null&&H++;return H}function ri(C,H,nt){H.isScene!==!0&&(H=$t);let J=Ft.get(C),Q=b.state.lights,Ct=b.state.shadowsArray,Bt=Q.state.version,Rt=lt.getParameters(C,Q.state,Ct,H,nt,b.state.lightProbeGridArray),Lt=lt.getProgramCacheKey(Rt),Wt=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;let qt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=O.get(C.envMap||J.environment,qt),J.envMapRotation=J.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",At),Wt=new Map,J.programs=Wt,J.programVariants=new Map);let de=Wt.get(Lt);if(de!==void 0){if(J.currentProgram===de&&J.lightsStateVersion===Bt)return He(C,Rt),de}else Rt.uniforms=lt.getUniforms(C),A!==null&&C.isNodeMaterial&&A.build(C,nt,Rt),C.onBeforeCompile(Rt,v),de=lt.acquireProgram(Rt,Lt),Wt.set(Lt,de),J.uniforms=Rt.uniforms;let kt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=rt.uniform),He(C,Rt),J.needsLights=Gl(C),J.lightsStateVersion=Bt,J.needsLights&&(kt.ambientLightColor.value=Q.state.ambient,kt.sunLights.value=Q.state.sun,kt.sunLightShadows.value=Q.state.sunShadow,kt.directionalLights.value=Q.state.directional,kt.directionalLightShadows.value=Q.state.directionalShadow,kt.spotLights.value=Q.state.spot,kt.spotLightShadows.value=Q.state.spotShadow,kt.rectAreaLights.value=Q.state.rectArea,kt.ltc_1.value=Q.state.rectAreaLTC1,kt.ltc_2.value=Q.state.rectAreaLTC2,kt.pointLights.value=Q.state.point,kt.pointLightShadows.value=Q.state.pointShadow,kt.hemisphereLights.value=Q.state.hemi,kt.sunShadowMatrix.value=Q.state.sunShadowMatrix,kt.sunShadowCascade.value=Q.state.sunShadowCascade,kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,kt.spotLightMatrix.value=Q.state.spotLightMatrix,kt.spotLightMap.value=Q.state.spotLightMap,kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=sn(b.state.lightProbeGridArray),J.currentProgram=de,J.uniformsList=null,de}function ro(C,H,nt,J,Q){let Ct=Ft.get(C),Bt=Ct.currentProgram.id+","+J+","+Q,Rt=Ct.programVariants.get(Bt);return Rt===void 0?(Rt=ri(C,H,nt),Ct.programVariants.set(Bt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=J,Ct.toneMapping=Q),Rt}function rn(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Do.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function He(C,H){let nt=Ft.get(C);nt.outputColorSpace=H.outputColorSpace,nt.batching=H.batching,nt.batchingColor=H.batchingColor,nt.instancing=H.instancing,nt.instancingColor=H.instancingColor,nt.instancingMorph=H.instancingMorph,nt.skinning=H.skinning,nt.morphTargets=H.morphTargets,nt.morphNormals=H.morphNormals,nt.morphColors=H.morphColors,nt.morphTargetsCount=H.morphTargetsCount,nt.numClippingPlanes=H.numClippingPlanes,nt.numIntersection=H.numClipIntersection,nt.vertexAlphas=H.vertexAlphas,nt.vertexTangents=H.vertexTangents,nt.toneMapping=H.toneMapping}function Mi(C,H,nt,J,Q){H.isScene!==!0&&(H=$t),Gt.resetTextureUnits();let Ct=H.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,Rt=z===null?v.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:pe.workingColorSpace,Lt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Wt=O.get(J.envMap||Bt,Lt),qt=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,de=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!nt.morphAttributes.position,he=!!nt.morphAttributes.normal,We=!!nt.morphAttributes.color,Pe=ns;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let Ae=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,vn=Ae!==void 0?Ae.length:0,zt=Ft.get(J),In=b.state.lights;if(Dt===!0&&($===!0||C!==T)){let Le=C===T&&J.id===B;rt.setState(J,C,Le)}let ve=!1,vr=!1;J.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==In.state.version||Q.isBatchedMesh&&zt.batching===!1||!Q.isBatchedMesh&&zt.batching===!0||Q.isBatchedMesh&&zt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&zt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&zt.instancing===!1||!Q.isInstancedMesh&&zt.instancing===!0||Q.isSkinnedMesh&&zt.skinning===!1||!Q.isSkinnedMesh&&zt.skinning===!0||Q.isInstancedMesh&&zt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&zt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&zt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&zt.instancingMorph===!1&&Q.morphTexture!==null||zt.envMap!==Wt||J.fog===!0&&zt.fog!==Ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==rt.numPlanes||zt.numIntersection!==rt.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==de||zt.morphTargets!==kt||zt.morphNormals!==he||zt.morphColors!==We||zt.morphTargetsCount!==vn||zt.numLightProbeGrids!==sn(b.state.lightProbeGridArray)?ve=!0:(zt.outputColorSpace!==Rt||zt.toneMapping!==Pe)&&(vr=!0):(ve=!0,zt.__version=J.version);let yn=zt.currentProgram;(ve===!0||vr===!0)&&(yn=vr===!0?ro(J,H,Q,Rt,Pe):ri(J,H,Q),A&&J.isNodeMaterial&&A.onUpdateProgram(J,yn,zt));let Hl=!1,Hs=!1,yr=!1,xe=yn.getUniforms(),fn=zt.uniforms;if(xt.useProgram(yn.program)&&(Hl=!0,Hs=!0,yr=!0),J.id!==B&&(B=J.id,Hs=!0),Hl||T!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(W,"projectionMatrix",C.projectionMatrix),xe.setValue(W,"viewMatrix",C.matrixWorldInverse);let on=xe.map.cameraPosition;on!==void 0&&on.setValue(W,Qt.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&xe.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xe.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Hs=!0,yr=!0)}if(zt.needsLights&&(In.state.sunShadowMap.length>0&&xe.setValue(W,"sunShadowMap",In.state.sunShadowMap,Gt),In.state.directionalShadowMap.length>0&&xe.setValue(W,"directionalShadowMap",In.state.directionalShadowMap,Gt),In.state.spotShadowMap.length>0&&xe.setValue(W,"spotShadowMap",In.state.spotShadowMap,Gt),In.state.pointShadowMap.length>0&&xe.setValue(W,"pointShadowMap",In.state.pointShadowMap,Gt)),Q.isSkinnedMesh){xe.setOptional(W,Q,"bindMatrix"),xe.setOptional(W,Q,"bindMatrixInverse");let Le=Q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),xe.setValue(W,"boneTexture",Le.boneTexture,Gt))}Q.isBatchedMesh&&(xe.setOptional(W,Q,"batchingTexture"),xe.setValue(W,"batchingTexture",Q._matricesTexture,Gt),xe.setOptional(W,Q,"batchingIdTexture"),xe.setValue(W,"batchingIdTexture",Q._indirectTexture,Gt),xe.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&xe.setValue(W,"batchingColorTexture",Q._colorsTexture,Gt));let Ni=nt.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&k.update(Q,nt,yn),(Hs||zt.receiveShadow!==Q.receiveShadow)&&(zt.receiveShadow=Q.receiveShadow,xe.setValue(W,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=e1()),Hs){if(xe.setValue(W,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&fa(fn,yr),Ct&&J.fog===!0&&vt.refreshFogUniforms(fn,Ct),vt.refreshMaterialUniforms(fn,J,Z,et,b.state.transmissionRenderTarget[C.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Le=y,on=0;for(let qi of b.state.lightProbeGridArray)qi.texture!==null&&(Le.textures[on]=qi.texture,Le.min[on]=qi.boundingBox.min,Le.max[on]=qi.boundingBox.max,Le.resolution[on]=qi.resolution,Le.intensity[on]=qi.intensity,on++);for(let qi in Le)Le[qi].length=on;fn.probesSH.value=Le.textures,fn.probesMin.value=Le.min,fn.probesMax.value=Le.max,fn.probesResolution.value=Le.resolution,fn.probesIntensity.value=Le.intensity}Do.upload(W,rn(zt),fn,Gt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Do.upload(W,rn(zt),fn,Gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xe.setValue(W,"center",Q.center),xe.setValue(W,"modelViewMatrix",Q.modelViewMatrix),xe.setValue(W,"normalMatrix",Q.normalMatrix),xe.setValue(W,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Le=J.uniformsGroups;for(let on=0,qi=Le.length;on<qi;on++){let Kp=Le[on];ht.update(Kp,yn),ht.bind(Kp,yn)}}return yn}function fa(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Gl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,H,nt){let J=Ft.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ft.get(C.texture).__webglTexture=H,Ft.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let nt=Ft.get(C);nt.__webglFramebuffer=H,nt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,nt=0){z=C,F=H,N=nt;let J=null,Q=!1,Ct=!1;if(C){let Rt=Ft.get(C);if(Rt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(W.FRAMEBUFFER,Rt.__webglFramebuffer),G.copy(C.viewport),X.copy(C.scissor),tt=C.scissorTest,xt.viewport(G),xt.scissor(X),xt.setScissorTest(tt),B=-1;return}else if(Rt.__webglFramebuffer===void 0)Gt.setupRenderTarget(C);else if(Rt.__hasExternalTextures)Gt.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let qt=C.depthTexture;if(Rt.__boundDepthTexture!==qt){if(qt!==null&&Ft.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Ct=!0);let Wt=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?J=Wt[H][nt]:J=Wt[H],Q=!0):C.samples>0&&Gt.useMultisampledRTT(C)===!1?J=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?J=Wt[nt]:J=Wt,G.copy(C.viewport),X.copy(C.scissor),tt=C.scissorTest}else G.copy(at).multiplyScalar(Z).round(),X.copy(_t).multiplyScalar(Z).round(),tt=bt;if(nt!==0&&(J=P),xt.bindFramebuffer(W.FRAMEBUFFER,J)&&xt.drawBuffers(C,J),xt.viewport(G),xt.scissor(X),xt.setScissorTest(tt),Q){let Rt=Ft.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Rt.__webglTexture,nt)}else if(Ct){let Rt=H;for(let Lt=0;Lt<C.textures.length;Lt++){let Wt=Ft.get(C.textures[Lt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Lt,Wt.__webglTexture,nt,Rt)}}else if(C!==null&&nt!==0){let Rt=Ft.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rt.__webglTexture,nt)}B=-1};function Gs(C){let H=Ft.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Ht.textureFormatReadable(C.format),H.__typeReadable=Ht.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,nt,J,Q,Ct,Bt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Wt=xt.getBoundFramebuffer(W.READ_FRAMEBUFFER);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Lt);try{let qt=C.textures[Rt],de=qt.format,kt=qt.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Rt);let he=Gs(qt);if(he.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-J&&nt>=0&&nt<=C.height-Q&&W.readPixels(H,nt,J,Q,yt.convert(de),yt.convert(kt),Ct)}finally{xt.bindFramebuffer(W.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,H,nt,J,Q,Ct,Bt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(H>=0&&H<=C.width-J&&nt>=0&&nt<=C.height-Q){let Wt=xt.getBoundFramebuffer(W.READ_FRAMEBUFFER);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Lt);let qt=C.textures[Rt],de=qt.format,kt=qt.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Rt);let he=Gs(qt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,We),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels(H,nt,J,Q,yt.convert(de),yt.convert(kt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(W.READ_FRAMEBUFFER,Wt);let Pe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await og(W,Pe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,We),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(We),W.deleteSync(Pe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,nt=0){let J=Math.pow(2,-nt),Q=Math.floor(C.image.width*J),Ct=Math.floor(C.image.height*J),Bt=H!==null?H.x:0,Rt=H!==null?H.y:0;Gt.setTexture2D(C,0),xt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,nt,0,0,Bt,Rt,Q,Ct),xt.unbindTexture()},this.copyTextureToTexture=function(C,H,nt=null,J=null,Q=0,Ct=0){let Bt,Rt,Lt,Wt,qt,de,kt,he,We,Pe=C.isCompressedTexture?C.mipmaps[Ct]:C.image;if(nt!==null)Bt=nt.max.x-nt.min.x,Rt=nt.max.y-nt.min.y,Lt=nt.isBox3?nt.max.z-nt.min.z:1,Wt=nt.min.x,qt=nt.min.y,de=nt.isBox3?nt.min.z:0;else{let xe=Math.pow(2,-Q);Bt=Math.floor(C.width*xe),Rt=Math.floor(C.height*xe),C.isDataArrayTexture?Lt=Pe.depth:C.isData3DTexture?Lt=Math.floor(Pe.depth*xe):Lt=1,Wt=0,qt=0,de=0}J!==null?(kt=J.x,he=J.y,We=J.z):(kt=0,he=0,We=0);let Ae=yt.convert(H.format),vn=yt.convert(H.type),zt;H.isData3DTexture?(Gt.setTexture3D(H,0),zt=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Gt.setTexture2DArray(H,0),zt=W.TEXTURE_2D_ARRAY):(Gt.setTexture2D(H,0),zt=W.TEXTURE_2D),xt.activeTexture(W.TEXTURE0),xt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let In=xt.getParameter(W.UNPACK_ROW_LENGTH),ve=xt.getParameter(W.UNPACK_IMAGE_HEIGHT),vr=xt.getParameter(W.UNPACK_SKIP_PIXELS),yn=xt.getParameter(W.UNPACK_SKIP_ROWS),Hl=xt.getParameter(W.UNPACK_SKIP_IMAGES);xt.pixelStorei(W.UNPACK_ROW_LENGTH,Pe.width),xt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Pe.height),xt.pixelStorei(W.UNPACK_SKIP_PIXELS,Wt),xt.pixelStorei(W.UNPACK_SKIP_ROWS,qt),xt.pixelStorei(W.UNPACK_SKIP_IMAGES,de);let Hs=C.isDataArrayTexture||C.isData3DTexture,yr=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let xe=Ft.get(C),fn=Ft.get(H),Ni=Ft.get(xe.__renderTarget),Le=Ft.get(fn.__renderTarget);xt.bindFramebuffer(W.READ_FRAMEBUFFER,Ni.__webglFramebuffer),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let on=0;on<Lt;on++)Hs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,Q,de+on),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ft.get(H).__webglTexture,Ct,We+on)),W.blitFramebuffer(Wt,qt,Wt+Bt,qt+Rt,kt,he,kt+Bt,he+Rt,W.DEPTH_BUFFER_BIT,W.NEAREST);xt.bindFramebuffer(W.READ_FRAMEBUFFER,null),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||Ft.has(C)){let xe=Ft.get(C),fn=Ft.get(H);xt.bindFramebuffer(W.READ_FRAMEBUFFER,I),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,U);for(let Ni=0;Ni<Lt;Ni++)Hs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.__webglTexture,Q,de+Ni):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xe.__webglTexture,Q),yr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,fn.__webglTexture,Ct,We+Ni):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,fn.__webglTexture,Ct),Q!==0?W.blitFramebuffer(Wt,qt,Wt+Bt,qt+Rt,kt,he,kt+Bt,he+Rt,W.COLOR_BUFFER_BIT,W.NEAREST):yr?W.copyTexSubImage3D(zt,Ct,kt,he,We+Ni,Wt,qt,Bt,Rt):W.copyTexSubImage2D(zt,Ct,kt,he,Wt,qt,Bt,Rt);xt.bindFramebuffer(W.READ_FRAMEBUFFER,null),xt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else yr?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(zt,Ct,kt,he,We,Bt,Rt,Lt,Ae,vn,Pe.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(zt,Ct,kt,he,We,Pe.width,Pe.height,Lt,Ae,Pe.data):W.texSubImage3D(zt,Ct,kt,he,We,Bt,Rt,Lt,Ae,vn,Pe):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ct,kt,he,Bt,Rt,Ae,vn,Pe.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ct,kt,he,Pe.width,Pe.height,Ae,Pe.data):W.texSubImage2D(W.TEXTURE_2D,Ct,kt,he,Bt,Rt,Ae,vn,Pe);xt.pixelStorei(W.UNPACK_ROW_LENGTH,In),xt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ve),xt.pixelStorei(W.UNPACK_SKIP_PIXELS,vr),xt.pixelStorei(W.UNPACK_SKIP_ROWS,yn),xt.pixelStorei(W.UNPACK_SKIP_IMAGES,Hl),Ct===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(zt),xt.unbindTexture()},this.initRenderTarget=function(C){Ft.get(C).__webglFramebuffer===void 0&&Gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Gt.setTextureCube(C,0):C.isData3DTexture?Gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Gt.setTexture2DArray(C,0):Gt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){F=0,N=0,z=null,xt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Es(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Qg(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var jn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},rl={duration:.5,overwrite:!1,delay:0},kd,mn,Ue,Ci=1e8,we=1/Ci,Ld=Math.PI*2,i1=Ld/4,s1=0,jg=Math.sqrt,r1=Math.cos,o1=Math.sin,cn=function(t){return typeof t=="string"},Xe=function(t){return typeof t=="function"},Cs=function(t){return typeof t=="number"},iu=function(t){return typeof t>"u"},ls=function(t){return typeof t=="object"},Qn=function(t){return t!==!1},Vd=function(){return typeof window<"u"},qh=function(t){return Xe(t)||cn(t)},t_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Tn=Array.isArray,a1=/random\([^)]+\)/g,l1=/,\s*/g,Wg=/(?:-?\.?\d|\.)+/gi,Gd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ur=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Td=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hd=/[+-]=-?[.\d]+/,c1=/[^,'"\[\]\s]+/gi,h1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ke,os,Dd,Wd,fi={},$h={},e_,n_=function(t){return($h=Fo(t,fi))&&En},su=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ol=function(t,e){return!e&&console.warn(t)},i_=function(t,e){return t&&(fi[t]=e)&&$h&&($h[t]=e)||fi},al=function(){return 0},u1={suppressEvents:!0,isStart:!0,kill:!1},Yh={suppressEvents:!0,kill:!1},f1={suppressEvents:!0},Xd={},rr=[],Nd={},s_,$n={},Ed={},Xg=30,Zh=[],qd="",Yd=function(t){var e=t[0],n,i;if(ls(e)||Xe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Zh.length;i--&&!Zh[i].targetTest(e););n=Zh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Kd(t[i],n)))||t.splice(i,1);return t},or=function(t){return t._gsap||Yd(Ri(t))[0]._gsap},Zd=function(t,e,n){return(n=t[e])&&Xe(n)?t[e]():iu(n)&&t.getAttribute&&t.getAttribute(e)||n},Fn=function(t,e){return(t=t.split(",")).forEach(e)||t},qe=function(t){return Math.round(t*1e5)/1e5||0},ze=function(t){return Math.round(t*1e7)/1e7||0},Fr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},d1=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Kh=function(){var t=rr.length,e=rr.slice(0),n,i;for(Nd={},rr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Jd=function(t){return!!(t._initted||t._startAt||t.add)},r_=function(t,e,n,i){rr.length&&!mn&&Kh(),t.render(e,n,i||!!(mn&&e<0&&Jd(t))),rr.length&&!mn&&Kh()},o_=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(c1).length<2?e:cn(t)?t.trim():t},a_=function(t){return t},di=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},p1=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Fo=function(t,e){for(var n in e)t[n]=e[n];return t},qg=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ls(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},Qh=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},nl=function(t){var e=t.parent||ke,n=t.keyframes?p1(Tn(t.keyframes)):di;if(Qn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},m1=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},l_=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},ru=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},ar=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Dr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},g1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Od=function(t,e,n,i){return t._startAt&&(mn?t._startAt.revert(Yh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},_1=function s(t){return!t||t._ts&&s(t.parent)},Yg=function(t){return t._repeat?Bo(t._tTime,t=t.duration()+t._rDelay)*t:0},Bo=function(t,e){var n=Math.floor(t=ze(t/e));return t&&n===t?n-1:n},jh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ou=function(t){return t._end=ze(t._start+(t._tDur/Math.abs(t._ts||t._rts||we)||0))},au=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ze(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ou(t),n._dirty||Dr(n,t)),t},c_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=jh(t.rawTime(),e),(!e._dur||ul(0,e.totalDuration(),n)-e._tTime>we)&&e.render(n,!0)),Dr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-we}},as=function(t,e,n,i){return e.parent&&ar(e),e._start=ze((Cs(n)?n:!n&&tu(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ke?Ai(t,n,e):t._time)+e._delay),e._end=ze(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),l_(t,e,"_first","_last",t._sort?"_start":0),tu(e)||(t._recent=e),i||c_(t,e),t._ts<0&&au(t,t._tTime),t},h_=function(t,e){return(fi.ScrollTrigger||su("scrollTrigger",e))&&fi.ScrollTrigger.create(e,t)},u_=function(t,e,n,i,r){if(tp(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&s_!==Kn.frame)return rr.push(t),t._lazy=[r,i],1},x1=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},tu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},v1=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&x1(t)&&!(!t._initted&&tu(t))||(t._ts<0||t._dp._ts<0)&&!tu(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=ul(0,t._tDur,e),h=Bo(l,a),t._yoyo&&h&1&&(o=1-o),h!==Bo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||mn||i||t._zTime===we||!e&&t._zTime){if(!t._initted&&u_(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?we:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Od(t,e,n,!0),t._onUpdate&&!n&&ui(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ui(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&ar(t,1),!n&&!mn&&(ui(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},y1=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},zo=function(t,e,n,i){var r=t._repeat,o=ze(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:ze(o*(r+1)+t._rDelay*r):o,a>0&&!i&&au(t,t._tTime=t._tDur*a),t.parent&&ou(t),n||Dr(t.parent,t),t},Zg=function(t){return t instanceof wn?Dr(t):zo(t,t._dur)},S1={_start:0,endTime:al,totalDuration:al},Ai=function s(t,e,n){var i=t.labels,r=t._recent||S1,o=t.duration()>=Ci?r.endTime(!1):t._dur,a,l,c;return cn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Tn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},il=function(t,e,n){var i=Cs(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Qn(l.vars.inherit)&&l.parent;o.immediateRender=Qn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Ze(e[0],o,e[r+1])},lr=function(t,e){return t||t===0?e(t):e},ul=function(t,e,n){return n<t?t:n>e?e:n},gn=function(t,e){return!cn(t)||!(e=h1.exec(t))?"":e[1]},M1=function(t,e,n){return lr(n,function(i){return ul(t,e,i)})},Ud=[].slice,f_=function(t,e){return t&&ls(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ls(t[0]))&&!t.nodeType&&t!==os},b1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return cn(i)&&!e||f_(i,1)?(r=n).push.apply(r,Ri(i)):n.push(i)})||n},Ri=function(t,e,n){return Ue&&!e&&Ue.selector?Ue.selector(t):cn(t)&&!n&&(Dd||!ko())?Ud.call((e||Wd).querySelectorAll(t),0):Tn(t)?b1(t,n):f_(t)?Ud.call(t,0):t?[t]:[]},Fd=function(t){return t=Ri(t)[0]||ol("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ri(e,n.querySelectorAll?n:n===t?ol("Invalid scope")||Wd.createElement("div"):t)}},d_=function(t){return t.sort(function(){return .5-Math.random()})},p_=function(t){if(Xe(t))return t;var e=ls(t)?t:{each:t},n=Nr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return cn(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,g){var x=(g||e).length,p=o[x],_,S,L,y,w,b,m,M,D;if(!p){if(D=e.grid==="auto"?0:(e.grid||[1,Ci])[1],!D){for(m=-Ci;m<(m=g[D++].getBoundingClientRect().left)&&D<x;);D<x&&D--}for(p=o[x]=[],_=l?Math.min(D,x)*h-.5:i%D,S=D===Ci?0:l?x*u/D-.5:i/D|0,m=0,M=Ci,b=0;b<x;b++)L=b%D-_,y=S-(b/D|0),p[b]=w=c?Math.abs(c==="y"?y:L):jg(L*L+y*y),w>m&&(m=w),w<M&&(M=w);i==="random"&&d_(p),p.max=m-M,p.min=M,p.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(D>x?x-1:c?c==="y"?x/D:D:Math.max(D,x/D))||0)*(i==="edges"?-1:1),p.b=x<0?r-x:r,p.u=gn(e.amount||e.each)||0,n=n&&x<0?U1(n):n}return x=(p[d]-p.min)/p.max||0,ze(p.b+(n?n(x):x)*p.v)+p.u}},Bd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=ze(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Cs(n)?0:gn(n))}},m_=function(t,e){var n=Tn(t),i,r;return!n&&ls(t)&&(i=n=t.radius||Ci,t.values?(t=Ri(t.values),(r=!Cs(t[0]))&&(i*=i)):t=Bd(t.increment)),lr(e,n?Xe(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Ci,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,r||h===o||Cs(o)?h:h+gn(o)}:Bd(t))},g_=function(t,e,n,i){return lr(Tn(t)?!e:n===!0?!!(n=0):!i,function(){return Tn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},w1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},T1=function(t,e){return function(n){return t(parseFloat(n))+(e||gn(n))}},E1=function(t,e,n){return x_(t,e,0,1,n)},__=function(t,e,n){return lr(n,function(i){return t[~~e(i)]})},A1=function s(t,e,n){var i=e-t;return Tn(t)?__(t,s(0,t.length),e):lr(n,function(r){return(i+(r-t)%i)%i+t})},C1=function s(t,e,n){var i=e-t,r=i*2;return Tn(t)?__(t,s(0,t.length-1),e):lr(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Vo=function(t){return t.replace(a1,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(l1);return g_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},x_=function(t,e,n,i,r){var o=e-t,a=i-n;return lr(r,function(l){return n+((l-t)/o*a||0)})},R1=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=cn(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Tn(t)&&!Tn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(g){g*=u;var x=Math.min(d,~~g);return h[x](g-x)},n=e}else i||(t=Fo(Tn(t)?[]:{},t));if(!h){for(l in e)Qd.call(a,t,l,"get",e[l]);r=function(g){return ip(g,a)||(o?t.p:t)}}}return lr(n,r)},Jg=function(t,e,n){var i=t.labels,r=Ci,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ui=function(t,e,n){var i=t.vars,r=i[e],o=Ue,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&rr.length&&Kh(),a&&(Ue=a),h=l?r.apply(c,l):r.call(c),Ue=o,h},tl=function(t){return ar(t),t.scrollTrigger&&t.scrollTrigger.kill(!!mn),t.progress()<1&&ui(t,"onInterrupt"),t},Uo,v_=[],y_=function(t){if(t)if(t=!t.name&&t.default||t,Vd()||t.headless){var e=t.name,n=Xe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:al,render:ip,add:Qd,kill:q1,modifier:X1,rawVars:0},o={targetTest:0,get:0,getSetter:lu,aliases:{},register:0};if(ko(),t!==i){if($n[e])return;di(i,di(Qh(t,r),o)),Fo(i.prototype,Fo(r,Qh(t,o))),$n[i.prop=e]=i,t.targetTest&&(Zh.push(i),Xd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}i_(e,i),t.register&&t.register(En,i,Bn)}else v_.push(t)},Re=255,el={aqua:[0,Re,Re],lime:[0,Re,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Re],navy:[0,0,128],white:[Re,Re,Re],olive:[128,128,0],yellow:[Re,Re,0],orange:[Re,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Re,0,0],pink:[Re,192,203],cyan:[0,Re,Re],transparent:[Re,Re,Re,0]},Ad=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Re+.5|0},S_=function(t,e,n){var i=t?Cs(t)?[t>>16,t>>8&Re,t&Re]:0:el.black,r,o,a,l,c,h,u,d,f,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),el[t])i=el[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Re,i&Re,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Re,t&Re]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Wg),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=Ad(l+1/3,r,o),i[1]=Ad(l,r,o),i[2]=Ad(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Gd),n&&i.length<4&&(i[3]=1),i}else i=t.match(Wg)||el.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/Re,o=i[1]/Re,a=i[2]/Re,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},M_=function(t){var e=[],n=[],i=-1;return t.split(As).forEach(function(r){var o=r.match(Ur)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},$g=function(t,e,n){var i="",r=(t+i).match(As),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=S_(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=M_(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(As,"1").split(Ur),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(As),u=c.length-1;a<u;a++)i+=c[a]+r[a];return i+c[u]},As=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in el)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),P1=/hsl[a]?\(/,$d=function(t){var e=t.join(" "),n;if(As.lastIndex=0,As.test(e))return n=P1.test(e),t[1]=$g(t[1],n),t[0]=$g(t[0],n,M_(t[1])),!0},ll,Kn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,g=function x(p){var _=s()-i,S=p===!0,L,y,w,b;if((_>t||_<0)&&(n+=_-e),i+=_,w=i-n,L=w-o,(L>0||S)&&(b=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,o+=L+(L>=r?0:r-L),y=1),S||(l=c(x)),y)for(f=0;f<a.length;f++)a[f](w,d,b,p)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){e_&&(!Dd&&Vd()&&(os=Dd=window,Wd=os.document||{},fi.gsap=En,(os.gsapVersions||(os.gsapVersions=[])).push(En.version),n_($h||os.GreenSockGlobals||!os.gsap&&os||{}),v_.forEach(y_)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,o-u.time*1e3+1|0)},ll=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ll=0,c=al},lagSmoothing:function(p,_){t=p||1/0,e=Math.min(_||33,t)},fps:function(p){r=1e3/(p||240),o=u.time*1e3+r},add:function(p,_,S){var L=_?function(y,w,b,m){p(y,w,b,m),u.remove(L)}:p;return u.remove(p),a[S?"unshift":"push"](L),ko(),L},remove:function(p,_){~(_=a.indexOf(p))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},u})(),ko=function(){return!ll&&Kn.wake()},_e={},I1=/^[\d.\-M][\d.\-,\s]/,L1=/["']/g,D1=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(L1,"").trim():+c,i=l.substr(a+1).trim();return e},N1=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},O1=function(t){var e=(t+"").split("("),n=_e[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[D1(e[1])]:N1(t).split(",").map(o_)):_e._CE&&I1.test(t)?_e._CE("",t):n},U1=function(t){return function(e){return 1-t(1-e)}},Nr=function(t,e){return t&&(Xe(t)?t:_e[t]||O1(t))||e},Br=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Fn(t,function(a){_e[a]=fi[a]=r,_e[o=a.toLowerCase()]=n;for(var l in r)_e[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_e[a+"."+l]=r[l]}),r},b_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Cd=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Ld*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*o1((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:b_(a);return r=Ld/r,l.config=function(c,h){return s(t,c,h)},l},Rd=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:b_(n);return i.config=function(r){return s(t,r)},i};Fn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Br(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});_e.Linear.easeNone=_e.none=_e.Linear.easeIn;Br("Elastic",Cd("in"),Cd("out"),Cd());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Br("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Br("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Br("Circ",function(s){return-(jg(1-s*s)-1)});Br("Sine",function(s){return s===1?1:-r1(s*i1)+1});Br("Back",Rd("in"),Rd("out"),Rd());_e.SteppedEase=_e.steps=fi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-we;return function(a){return((i*ul(0,o,a)|0)+r)*n}}};rl.ease=_e["quad.out"];Fn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return qd+=s+","+s+"Params,"});var Kd=function(t,e){this.id=s1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Zd,this.set=e?e.getSetter:lu},cl=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,zo(this,+e.duration,1,1),this.data=e.data,Ue&&(this._ctx=Ue,Ue.data.push(this)),ll||Kn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,zo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ko(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(au(this,n),!r._dp||r.parent||c_(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&as(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===we||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),r_(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Yg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Yg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Bo(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-we?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?jh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-we?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ul(-Math.abs(this._delay),a,r),i!==!1),ou(this),g1(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ko(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==we,o;if(r)for(this._tTime-=we,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+we){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=ze(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&as(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Qn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?jh(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=f1);var i=mn;return mn=n,Jd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Zg(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Zg(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ai(this,n),Qn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Qn(i)),this._dur||(this._zTime=-we),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-we:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-we,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-we)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Xe(n)?n:a_,l=function(){var h=i.then;i.then=null,r&&r(),Xe(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){tl(this)},s})();di(cl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-we,_prom:0,_ps:!1,_rts:1});var wn=(function(s){Qg(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Qn(n.sortChildren),ke&&as(n.parent||ke,Es(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&h_(Es(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return il(0,arguments,this),this},e.from=function(i,r,o){return il(1,arguments,this),this},e.fromTo=function(i,r,o,a){return il(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,nl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ze(i,r,Ai(this,o),1),this},e.call=function(i,r,o){return as(this,Ze.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Ze(i,o,Ai(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,nl(o).immediateRender=Qn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,u){return a.startAt=o,nl(a).immediateRender=Qn(a.immediateRender),this.staggerTo(i,r,a,l,c,h,u)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:ze(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,x,p,_,S,L,y,w,b,m;if(this!==ke&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,y=this._start,L=this._ts,_=!L,u&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(d=ze(h%p),h===l?(x=this._repeat,d=c):(w=ze(h/p),x=~~w,x&&x===w&&(d=c,x--),d>c&&(d=c)),w=Bo(this._tTime,p),!a&&this._tTime&&w!==x&&this._tTime-w*p-this._dur<=0&&(w=x),b&&x&1&&(d=c-d,m=1),x!==w&&!this._lock){var M=b&&w&1,D=M===(b&&x&1);if(x<w&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(m?0:ze(x*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&ui(this,"onRepeat"),this.vars.repeatRefresh&&!m&&(this.invalidate()._lock=1,w=x),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,D&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!m&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=y1(this,ze(a),ze(d)),S&&(h-=d-(d=S._start))),this._tTime=h,this._time=d,this._act=!!L,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!w&&(ui(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!_){S=0,g&&(h+=this._zTime=-we);break}}f=g}else{f=this._last;for(var v=i<0?i:d;f;){if(g=f._prev,(f._act||v<=f._end)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(v-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(v-f._start)*f._ts,r,o||mn&&Jd(f)),d!==this._time||!this._ts&&!_){S=0,g&&(h+=this._zTime=v?-we:we);break}}f=g}}if(S&&!r&&(this.pause(),S.render(d>=a?0:-we)._zTime=d>=a?1:-1,this._ts))return this._start=y,ou(this),this.render(i,r,o);this._onUpdate&&!r&&ui(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(L)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ar(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(ui(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Cs(r)||(r=Ai(this,r,i)),!(i instanceof cl)){if(Tn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(cn(i))return this.addLabel(i,r);if(Xe(i))i=Ze.delayedCall(0,i);else return this}return this!==i?as(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ze?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return cn(i)?this.removeLabel(i):Xe(i)?this.killTweensOf(i):(i.parent===this&&ru(this,i),i===this._recent&&(this._recent=this._last),Dr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ze(Kn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Ai(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=Ze.delayedCall(0,r||al,o);return a.data="isPause",this._hasPause=1,as(this,a,Ai(this,i))},e.removePause=function(i){var r=this._first;for(i=Ai(this,i);r;)r._start===i&&r.data==="isPause"&&ar(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)sr!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Ri(i),l=this._first,c=Cs(r),h;l;)l instanceof Ze?d1(l._targets,a)&&(c?(!sr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Ai(o,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,g=Ze.to(o,di({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||we,onStart:function(){if(o.pause(),!f){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&zo(g,p,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,u||[])}},r));return d?g.render(0):g},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,di({startAt:{time:Ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Jg(this,Ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Jg(this,Ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+we)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=ze(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Dr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Dr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Ci,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,as(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=ze(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;zo(o,o===ke&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(ke._ts&&(r_(ke,jh(i,ke)),s_=Kn.frame),Kn.frame>=Xg){Xg+=jn.autoSleep||120;var r=ke._first;if((!r||!r._ts)&&jn.autoSleep&&Kn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Kn.sleep()}}},t})(cl);di(wn.prototype,{_lock:0,_hasPause:0,_forcing:0});var F1=function(t,e,n,i,r,o,a){var l=new Bn(this._pt,t,e,0,1,np,null,r),c=0,h=0,u,d,f,g,x,p,_,S;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Vo(i)),o&&(S=[n,i],o(S,t,e),n=S[0],i=S[1]),d=n.match(Td)||[];u=Td.exec(i);)g=u[0],x=i.substring(c,u.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),g!==d[h++]&&(p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:x||h===1?x:",",s:p,c:g.charAt(1)==="="?Fr(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=Td.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Hd.test(i)||_)&&(l.e=0),this._pt=l,l},Qd=function(t,e,n,i,r,o,a,l,c,h){Xe(i)&&(i=i(r||0,t,o));var u=t[e],d=n!=="get"?n:Xe(u)?c?t[e.indexOf("set")||!Xe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Xe(u)?c?G1:T_:ep,g;if(cn(i)&&(~i.indexOf("random(")&&(i=Vo(i)),i.charAt(1)==="="&&(g=Fr(d,i)+(gn(d)||0),(g||g===0)&&(i=g))),!h||d!==i||zd)return!isNaN(d*i)&&i!==""?(g=new Bn(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?W1:E_,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&su(e,i),F1.call(this,t,e,d,i,f,l||jn.stringFilter,c))},B1=function(t,e,n,i,r){if(Xe(t)&&(t=sl(t,r,e,n,i)),!ls(t)||t.style&&t.nodeType||Tn(t)||t_(t))return cn(t)?sl(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=sl(t[a],r,e,n,i);return o},jd=function(t,e,n,i,r,o){var a,l,c,h;if($n[t]&&(a=new $n[t]).init(r,a.rawVars?e[t]:B1(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Bn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Uo))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},sr,zd,tp=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=t._dur,x=t._startAt,p=t._targets,_=t.parent,S=_&&_.data==="nested"?_.vars.targets:p,L=t._overwrite==="auto"&&!kd,y=t.timeline,w=i.easeReverse||u,b,m,M,D,v,R,A,P,I,U,F,N,z;if(y&&(!d||!r)&&(r="none"),t._ease=Nr(r,rl.ease),t._rEase=w&&(Nr(w)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||d&&!i.stagger){if(P=p[0]?or(p[0]).harness:0,N=P&&i[P.prop],b=Qh(i,Xd),x&&(x._zTime<0&&x.progress(1),e<0&&h&&a&&!f?x.render(-1,!0):x.revert(h&&g?Yh:u1),x._lazy=0),o){if(ar(t._startAt=Ze.set(p,di({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!x&&Qn(l),startAt:null,delay:0,onUpdate:c&&function(){return ui(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn||!a&&!f)&&t._startAt.revert(Yh),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!x){if(e&&(a=!1),M=di({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Qn(l),immediateRender:a,stagger:0,parent:_},b),N&&(M[P.prop]=N),ar(t._startAt=Ze.set(p,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn?t._startAt.revert(Yh):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,we,we);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Qn(l)||l&&!g,m=0;m<p.length;m++){if(v=p[m],A=v._gsap||Yd(p)[m]._gsap,t._ptLookup[m]=U={},Nd[A.id]&&rr.length&&Kh(),F=S===p?m:S.indexOf(v),P&&(I=new P).init(v,N||b,t,F,S)!==!1&&(t._pt=D=new Bn(t._pt,v,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(B){U[B]=D}),I.priority&&(R=1)),!P||N)for(M in b)$n[M]&&(I=jd(M,b,t,F,v,S))?I.priority&&(R=1):U[M]=D=Qd.call(t,v,M,"get",b[M],F,S,0,i.stringFilter);t._op&&t._op[m]&&t.kill(v,t._op[m]),L&&t._pt&&(sr=t,ke.killTweensOf(v,U,t.globalTime(e)),z=!t.parent,sr=0),t._pt&&l&&(Nd[A.id]=1)}R&&sp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!z,d&&e<=0&&y.render(Ci,!0,!0)},z1=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return zd=1,t.vars[e]="+=0",tp(t,a),zd=0,l?ol(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=qe(n)+gn(u.e)),u.b&&(u.b=h.s+gn(u.b))},k1=function(t,e){var n=t[0]?or(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=Fo({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},V1=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Tn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},sl=function(t,e,n,i,r){return Xe(t)?t.call(e,n,i,r):cn(t)&&~t.indexOf("random(")?Vo(t):t},eu=qd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",w_={};Fn(eu+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return w_[s]=1});eu=eu.split(",");var Ze=(function(s){Qg(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:nl(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,x=l.defaults,p=l.scrollTrigger,_=i.parent||ke,S=(Tn(n)||t_(n)?Cs(n[0]):"length"in i)?[n]:Ri(n),L,y,w,b,m,M,D,v;if(a._targets=S.length?Yd(S):ol("GSAP target "+n+" not found. https://gsap.com",!jn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||qh(c)||qh(h)){i=a.vars;var R=i.easeReverse||i.yoyoEase;if(L=a.timeline=new wn({data:"nested",defaults:x||{},targets:_&&_.data==="nested"?_.vars.targets:S}),L.kill(),L.parent=L._dp=Es(a),L._start=0,d||qh(c)||qh(h)){if(b=S.length,D=d&&p_(d),ls(d))for(m in d)~eu.indexOf(m)&&(v||(v={}),v[m]=d[m]);for(y=0;y<b;y++)w=Qh(i,w_),w.stagger=0,R&&(w.easeReverse=R),v&&Fo(w,v),M=S[y],w.duration=+sl(c,Es(a),y,M,S),w.delay=(+sl(h,Es(a),y,M,S)||0)-a._delay,!d&&b===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),L.to(M,w,D?D(y,M,S):0),L._ease=_e.none;L.duration()?c=h=0:a.timeline=0}else if(g){nl(di(L.vars.defaults,{ease:"none"})),L._ease=Nr(g.ease||i.ease||"none");var A=0,P,I,U;if(Tn(g))g.forEach(function(F){return L.to(S,F,">")}),L.duration();else{w={};for(m in g)m==="ease"||m==="easeEach"||V1(m,g[m],w,g.easeEach);for(m in w)for(P=w[m].sort(function(F,N){return F.t-N.t}),A=0,y=0;y<P.length;y++)I=P[y],U={ease:I.e,duration:(I.t-(y?P[y-1].t:0))/100*c},U[m]=I.v,L.to(S,U,A),A+=U.duration;L.duration()<c&&L.to({},{duration:c-L.duration()})}}c||a.duration(c=L.duration())}else a.timeline=0;return f===!0&&!kd&&(sr=Es(a),ke.killTweensOf(S),sr=0),as(_,Es(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===ze(_._time)&&Qn(u)&&_1(Es(a))&&_.data!=="nested")&&(a._tTime=-we,a.render(Math.max(0,-h)||0)),p&&h_(Es(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-we&&!h?l:i<we?0:i,d,f,g,x,p,_,S,L;if(!c)v1(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,L=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+i,r,o);if(d=ze(u%x),u===l?(g=this._repeat,d=c):(p=ze(u/x),g=~~p,g&&g===p?(d=c,g--):d>c&&(d=c)),_=this._yoyo&&g&1,_&&(d=c-d),p=Bo(this._tTime,x),d===a&&!o&&this._initted&&g===p)return this._tTime=u,this;g!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==x&&this._initted&&(this._lock=o=1,this.render(ze(x*g),!0).invalidate()._lock=0)}if(!this._initted){if(u_(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var w=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(y?-1:1)/w:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=S=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=S=this._ease(d/c);if(this._from&&(this.ratio=S=1-S),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!p&&(ui(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(S,f.d),f=f._next;L&&L.render(i<0?i:L._dur*L._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Od(this,i,r,o),ui(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&ui(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Od(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&ar(this,1),!r&&!(h&&!a)&&(u||a||_)&&(ui(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){ll||Kn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||tp(this,c),h=this._ease(c/this._dur),z1(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(au(this,0),this.parent||l_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?tl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,sr&&sr.vars.overwrite!==!0)._first||tl(this),this.parent&&o!==this.timeline.totalDuration()&&zo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ri(i):a,c=this._ptLookup,h=this._pt,u,d,f,g,x,p,_;if((!r||r==="all")&&m1(a,l))return r==="all"&&(this._pt=0),tl(this);for(u=this._op=this._op||[],r!=="all"&&(cn(r)&&(x={},Fn(r,function(S){return x[S]=1}),r=x),r=k1(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){d=c[_],r==="all"?(u[_]=r,g=d,f={}):(f=u[_]=u[_]||{},g=r);for(x in g)p=d&&d[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&ru(this,p,"_pt"),delete d[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&h&&tl(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return il(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return il(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return ke.killTweensOf(i,r,o)},t})(cl);di(Ze.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Fn("staggerTo,staggerFrom,staggerFromTo",function(s){Ze[s]=function(){var t=new wn,e=Ud.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var ep=function(t,e,n){return t[e]=n},T_=function(t,e,n){return t[e](n)},G1=function(t,e,n,i){return t[e](i.fp,n)},H1=function(t,e,n){return t.setAttribute(e,n)},lu=function(t,e){return Xe(t[e])?T_:iu(t[e])&&t.setAttribute?H1:ep},E_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},W1=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},np=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},ip=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},X1=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},q1=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?ru(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Y1=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},sp=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Bn=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||E_,this.d=l||this,this.set=c||ep,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Y1,this.m=n,this.mt=r,this.tween=i},s})();Fn(qd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Xd[s]=1});fi.TweenMax=fi.TweenLite=Ze;fi.TimelineLite=fi.TimelineMax=wn;ke=new wn({sortChildren:!1,defaults:rl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});jn.stringFilter=$d;var Or=[],Jh={},Z1=[],Kg=0,J1=0,Pd=function(t){return(Jh[t]||Z1).map(function(e){return e()})},hl=function(){var t=Date.now(),e=[];t-Kg>2&&(Pd("matchMediaInit"),Or.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=os.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Pd("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Kg=t,Pd("matchMedia"))},A_=(function(){function s(e,n){this.selector=n&&Fd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=J1++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Xe(n)&&(r=i,i=n,n=Xe);var o=this,a=function(){var c=Ue,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=Fd(r)),Ue=o,u=i.apply(o,arguments),Xe(u)&&o._r.push(u),Ue=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Xe?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ue;Ue=null,n(this),Ue=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Ze&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof wn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ze)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Or.length;o--;)Or[o].id===this.id&&Or.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(hl):a.removeEventListener("change",hl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),$1=(function(){function s(e){this.contexts=[],this.scope=e,Ue&&Ue.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){ls(n)||(n={matches:n});var o=new A_(0,r||this.scope),a=o.conditions={},l,c,h;Ue&&!o.selector&&(o.selector=Ue.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=os.matchMedia(n[c]),l&&(Or.indexOf(o)<0&&Or.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(hl):l.addEventListener("change",hl),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),nu={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return y_(i)})},timeline:function(t){return new wn(t)},getTweensOf:function(t,e){return ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){cn(t)&&(t=Ri(t)[0]);var r=or(t||{}).get,o=n?a_:o_;return n==="native"&&(n=""),t&&(e?o(($n[e]&&$n[e].get||r)(t,e,n,i)):function(a,l,c){return o(($n[a]&&$n[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ri(t),t.length>1){var i=t.map(function(h){return En.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var o=$n[e],a=or(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Uo._pt=0,u.init(t,n?h+n:h,Uo,0,[t]),u.render(1,u),Uo._pt&&ip(1,Uo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=En.to(t,di((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Nr(t.ease,rl.ease)),qg(rl,t||{})},config:function(t){return qg(jn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!$n[a]&&!fi[a]&&ol(e+" effect requires "+a+" plugin.")}),Ed[e]=function(a,l,c){return n(Ri(a),di(l||{},r),c)},o&&(wn.prototype[e]=function(a,l,c){return this.add(Ed[e](a,ls(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){_e[t]=Nr(e)},parseEase:function(t,e){return arguments.length?Nr(t,e):_e},getById:function(t){return ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new wn(t),i,r;for(n.smoothChildTiming=Qn(t.smoothChildTiming),ke.remove(n),n._dp=0,n._time=n._tTime=ke._time,i=ke._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Ze&&i.vars.onComplete===i._targets[0]))&&as(n,i,i._start-i._delay),i=r;return as(ke,n,0),n},context:function(t,e){return t?new A_(t,e):Ue},matchMedia:function(t){return new $1(t)},matchMediaRefresh:function(){return Or.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||hl()},addEventListener:function(t,e){var n=Jh[t]||(Jh[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Jh[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:A1,wrapYoyo:C1,distribute:p_,random:g_,snap:m_,normalize:E1,getUnit:gn,clamp:M1,splitColor:S_,toArray:Ri,selector:Fd,mapRange:x_,pipe:w1,unitize:T1,interpolate:R1,shuffle:d_},install:n_,effects:Ed,ticker:Kn,updateRoot:wn.updateRoot,plugins:$n,globalTimeline:ke,core:{PropTween:Bn,globals:i_,Tween:Ze,Timeline:wn,Animation:cl,getCache:or,_removeLinkedListItem:ru,reverting:function(){return mn},context:function(t){return t&&Ue&&(Ue.data.push(t),t._ctx=Ue),Ue},suppressOverwrites:function(t){return kd=t}}};Fn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return nu[s]=Ze[s]});Kn.add(wn.updateRoot);Uo=nu.to({},{duration:0});var K1=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Q1=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=K1(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Id=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(cn(r)&&(l={},Fn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Q1(a,r)}}}},En=nu.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Id("roundProps",Bd),Id("modifiers"),Id("snap",m_))||nu;Ze.version=wn.version=En.version="3.15.1";e_=1;Vd()&&ko();var j1=_e.Power0,tw=_e.Power1,ew=_e.Power2,nw=_e.Power3,iw=_e.Power4,sw=_e.Linear,rw=_e.Quad,ow=_e.Cubic,aw=_e.Quart,lw=_e.Quint,cw=_e.Strong,hw=_e.Elastic,uw=_e.Back,fw=_e.SteppedEase,dw=_e.Bounce,pw=_e.Sine,mw=_e.Expo,gw=_e.Circ;var C_,cr,Ho,hp,Gr,_w,R_,up,xw=function(){return typeof window<"u"},Ps={},Vr=180/Math.PI,Wo=Math.PI/180,Go=Math.atan2,P_=1e8,fp=/([A-Z])/g,vw=/(left|right|width|margin|padding|x)/i,yw=/[\s,\(]\S/,cs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},op=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Sw=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Mw=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},bw=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ww=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},B_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},z_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Tw=function(t,e,n){return t.style[e]=n},Ew=function(t,e,n){return t.style.setProperty(e,n)},Aw=function(t,e,n){return t._gsap[e]=n},Cw=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Rw=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Pw=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Ve="transform",ti=Ve+"Origin",Iw=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in Ps&&r){if(this.tfm=this.tfm||{},t!=="transform")t=cs[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Rs(i,a)}):this.tfm[t]=o.x?o[t]:Rs(i,t),t===ti&&(this.tfm.zOrigin=o.zOrigin);else return cs.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Ve)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ti,e,"")),t=Ve}(r||e)&&this.props.push(t,e,r[t])},k_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Lw=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(fp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=up(),(!r||!r.isStart)&&!n[Ve]&&(k_(n),i.zOrigin&&n[ti]&&(n[ti]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},V_=function(t,e){var n={target:t,props:[],revert:Lw,save:Iw};return t._gsap||En.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},G_,ap=function(t,e){var n=cr.createElementNS?cr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):cr.createElement(t);return n&&n.style?n:cr.createElement(t)},pi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(fp,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Xo(e)||e,1)||""},I_="O,Moz,ms,Ms,Webkit".split(","),Xo=function(t,e,n){var i=e||Gr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(I_[o]+t in r););return o<0?null:(o===3?"ms":o>=0?I_[o]:"")+t},lp=function(){xw()&&window.document&&(C_=window,cr=C_.document,Ho=cr.documentElement,Gr=ap("div")||{style:{}},_w=ap("div"),Ve=Xo(Ve),ti=Ve+"Origin",Gr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",G_=!!Xo("perspective"),up=En.core.reverting,hp=1)},L_=function(t){var e=t.ownerSVGElement,n=ap("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ho.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ho.removeChild(n),r},D_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},H_=function(t){var e,n;try{e=t.getBBox()}catch{e=L_(t),n=1}return e&&(e.width||e.height)||n||(e=L_(t)),e&&!e.width&&!e.x&&!e.y?{x:+D_(t,["x","cx","x1"])||0,y:+D_(t,["y","cy","y1"])||0,width:0,height:0}:e},W_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&H_(t))},ur=function(t,e){if(e){var n=t.style,i;e in Ps&&e!==ti&&(e=Ve),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(fp,"-$1").toLowerCase())):n.removeAttribute(e)}},hr=function(t,e,n,i,r,o){var a=new Bn(t._pt,e,n,0,1,o?z_:B_);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},N_={deg:1,rad:1,turn:1},Dw={grid:1,flex:1},fr=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Gr.style,l=vw.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",g,x,p,_;if(i===o||!r||N_[i]||N_[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),_=t.getCTM&&W_(t),(f||o==="%")&&(Ps[e]||~e.indexOf("adius")))return g=_?t.getBBox()[l?"width":"height"]:t[h],qe(f?r/g*u:r/100*g);if(a[l?"width":"height"]=u+(d?o:i),x=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===cr||!x.appendChild)&&(x=cr.body),p=x._gsap,p&&f&&p.width&&l&&p.time===Kn.time&&!p.uncache)return qe(r/p.width*u);if(f&&(e==="height"||e==="width")){var S=t.style[e];t.style[e]=u+i,g=t[h],S?t.style[e]=S:ur(t,e)}else(f||o==="%")&&!Dw[pi(x,"display")]&&(a.position=pi(t,"position")),x===t&&(a.position="static"),x.appendChild(Gr),g=Gr[h],x.removeChild(Gr),a.position="absolute";return l&&f&&(p=or(x),p.time=Kn.time,p.width=x[h]),qe(d?g*r/u:g&&r?u/g*r:0)},Rs=function(t,e,n,i){var r;return hp||lp(),e in cs&&e!=="transform"&&(e=cs[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ps[e]&&e!=="transform"?(r=pl(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:hu(pi(t,ti))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=cu[e]&&cu[e](t,e,n)||pi(t,e)||Zd(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?fr(t,e,r,n)+n:r},Nw=function(t,e,n,i){if(!n||n==="none"){var r=Xo(e,t,1),o=r&&pi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=pi(t,"borderTopColor"))}var a=new Bn(this._pt,t.style,e,0,1,np),l=0,c=0,h,u,d,f,g,x,p,_,S,L,y,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=pi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=t.style[e],t.style[e]=i,i=pi(t,e)||i,x?t.style[e]=x:ur(t,e)),h=[n,i],$d(h),n=h[0],i=h[1],d=n.match(Ur)||[],w=i.match(Ur)||[],w.length){for(;u=Ur.exec(i);)p=u[0],S=i.substring(l,u.index),g?g=(g+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(g=1),p!==(x=d[c++]||"")&&(f=parseFloat(x)||0,y=x.substr((f+"").length),p.charAt(1)==="="&&(p=Fr(f,p)+y),_=parseFloat(p),L=p.substr((_+"").length),l=Ur.lastIndex-L.length,L||(L=L||jn.units[e]||y,l===i.length&&(i+=L,a.e+=L)),y!==L&&(f=fr(t,e,x,L)||0),a._pt={_next:a._pt,p:S||c===1?S:",",s:f,c:_-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?z_:B_;return Hd.test(i)&&(a.e=0),this._pt=a,a},O_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ow=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=O_[n]||n,e[1]=O_[i]||i,e.join(" ")},Uw=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ps[a]&&(l=1,a=a==="transformOrigin"?ti:Ve),ur(n,a);l&&(ur(n,Ve),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",pl(n,1),o.uncache=1,k_(i)))}},cu={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Bn(t._pt,e,n,0,0,Uw);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},dl=[1,0,0,1,0,0],X_={},q_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},U_=function(t){var e=pi(t,Ve);return q_(e)?dl:e.substr(7).match(Gd).map(qe)},dp=function(t,e){var n=t._gsap||or(t),i=t.style,r=U_(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?dl:r):(r===dl&&!t.offsetParent&&t!==Ho&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Ho.appendChild(t)),r=U_(t),l?i.display=l:ur(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Ho.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},cp=function(t,e,n,i,r,o){var a=t._gsap,l=r||dp(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],x=l[2],p=l[3],_=l[4],S=l[5],L=e.split(" "),y=parseFloat(L[0])||0,w=parseFloat(L[1])||0,b,m,M,D;n?l!==dl&&(m=f*p-g*x)&&(M=y*(p/m)+w*(-x/m)+(x*S-p*_)/m,D=y*(-g/m)+w*(f/m)-(f*S-g*_)/m,y=M,w=D):(b=H_(t),y=b.x+(~L[0].indexOf("%")?y/100*b.width:y),w=b.y+(~(L[1]||L[0]).indexOf("%")?w/100*b.height:w)),i||i!==!1&&a.smooth?(_=y-c,S=w-h,a.xOffset=u+(_*f+S*x)-_,a.yOffset=d+(_*g+S*p)-S):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=w,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ti]="0px 0px",o&&(hr(o,a,"xOrigin",c,y),hr(o,a,"yOrigin",h,w),hr(o,a,"xOffset",u,a.xOffset),hr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+w)},pl=function(t,e){var n=t._gsap||new Kd(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=pi(t,ti)||"0",h,u,d,f,g,x,p,_,S,L,y,w,b,m,M,D,v,R,A,P,I,U,F,N,z,B,T,G,X,tt,V,q;return h=u=d=x=p=_=S=L=y=0,f=g=1,n.svg=!!(t.getCTM&&W_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ve]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ve]!=="none"?l[Ve]:"")),i.scale=i.rotate=i.translate="none"),m=dp(t,n.svg),n.svg&&(n.uncache?(z=t.getBBox(),c=n.xOrigin-z.x+"px "+(n.yOrigin-z.y)+"px",N=""):N=!e&&t.getAttribute("data-svg-origin"),cp(t,N||c,!!N||n.originIsAbsolute,n.smooth!==!1,m)),w=n.xOrigin||0,b=n.yOrigin||0,m!==dl&&(R=m[0],A=m[1],P=m[2],I=m[3],h=U=m[4],u=F=m[5],m.length===6?(f=Math.sqrt(R*R+A*A),g=Math.sqrt(I*I+P*P),x=R||A?Go(A,R)*Vr:0,S=P||I?Go(P,I)*Vr+x:0,S&&(g*=Math.abs(Math.cos(S*Wo))),n.svg&&(h-=w-(w*R+b*P),u-=b-(w*A+b*I))):(q=m[6],tt=m[7],T=m[8],G=m[9],X=m[10],V=m[11],h=m[12],u=m[13],d=m[14],M=Go(q,X),p=M*Vr,M&&(D=Math.cos(-M),v=Math.sin(-M),N=U*D+T*v,z=F*D+G*v,B=q*D+X*v,T=U*-v+T*D,G=F*-v+G*D,X=q*-v+X*D,V=tt*-v+V*D,U=N,F=z,q=B),M=Go(-P,X),_=M*Vr,M&&(D=Math.cos(-M),v=Math.sin(-M),N=R*D-T*v,z=A*D-G*v,B=P*D-X*v,V=I*v+V*D,R=N,A=z,P=B),M=Go(A,R),x=M*Vr,M&&(D=Math.cos(M),v=Math.sin(M),N=R*D+A*v,z=U*D+F*v,A=A*D-R*v,F=F*D-U*v,R=N,U=z),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,_=180-_),f=qe(Math.sqrt(R*R+A*A+P*P)),g=qe(Math.sqrt(F*F+q*q)),M=Go(U,F),S=Math.abs(M)>2e-4?M*Vr:0,y=V?1/(V<0?-V:V):0),n.svg&&(N=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!q_(pi(t,Ve)),N&&t.setAttribute("transform",N))),Math.abs(S)>90&&Math.abs(S)<270&&(r?(f*=-1,S+=x<=0?180:-180,x+=x<=0?180:-180):(g*=-1,S+=S<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=qe(f),n.scaleY=qe(g),n.rotation=qe(x)+a,n.rotationX=qe(p)+a,n.rotationY=qe(_)+a,n.skewX=S+a,n.skewY=L+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ti]=hu(c)),n.xOffset=n.yOffset=0,n.force3D=jn.force3D,n.renderTransform=n.svg?Bw:G_?Y_:Fw,n.uncache=0,n},hu=function(t){return(t=t.split(" "))[0]+" "+t[1]},rp=function(t,e,n){var i=gn(e);return qe(parseFloat(e)+parseFloat(fr(t,"x",n+"px",i)))+i},Fw=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Y_(t,e)},zr="0deg",fl="0px",kr=") ",Y_=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,x=n.scaleY,p=n.transformPerspective,_=n.force3D,S=n.target,L=n.zOrigin,y="",w=_==="auto"&&t&&t!==1||_===!0;if(L&&(u!==zr||h!==zr)){var b=parseFloat(h)*Wo,m=Math.sin(b),M=Math.cos(b),D;b=parseFloat(u)*Wo,D=Math.cos(b),o=rp(S,o,m*D*-L),a=rp(S,a,-Math.sin(b)*-L),l=rp(S,l,M*D*-L+L)}p!==fl&&(y+="perspective("+p+kr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(w||o!==fl||a!==fl||l!==fl)&&(y+=l!==fl||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+kr),c!==zr&&(y+="rotate("+c+kr),h!==zr&&(y+="rotateY("+h+kr),u!==zr&&(y+="rotateX("+u+kr),(d!==zr||f!==zr)&&(y+="skew("+d+", "+f+kr),(g!==1||x!==1)&&(y+="scale("+g+", "+x+kr),S.style[Ve]=y||"translate(0, 0)"},Bw=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,x=n.yOrigin,p=n.xOffset,_=n.yOffset,S=n.forceCSS,L=parseFloat(o),y=parseFloat(a),w,b,m,M,D;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Wo,c*=Wo,w=Math.cos(l)*u,b=Math.sin(l)*u,m=Math.sin(l-c)*-d,M=Math.cos(l-c)*d,c&&(h*=Wo,D=Math.tan(c-h),D=Math.sqrt(1+D*D),m*=D,M*=D,h&&(D=Math.tan(h),D=Math.sqrt(1+D*D),w*=D,b*=D)),w=qe(w),b=qe(b),m=qe(m),M=qe(M)):(w=u,M=d,b=m=0),(L&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(L=fr(f,"x",o,"px"),y=fr(f,"y",a,"px")),(g||x||p||_)&&(L=qe(L+g-(g*w+x*m)+p),y=qe(y+x-(g*b+x*M)+_)),(i||r)&&(D=f.getBBox(),L=qe(L+i/100*D.width),y=qe(y+r/100*D.height)),D="matrix("+w+","+b+","+m+","+M+","+L+","+y+")",f.setAttribute("transform",D),S&&(f.style[Ve]=D)},zw=function(t,e,n,i,r){var o=360,a=cn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Vr:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*P_)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*P_)%o-~~(c/o)*o)),t._pt=d=new Bn(t._pt,e,n,i,c,Sw),d.e=h,d.u="deg",t._props.push(n),d},F_=function(t,e){for(var n in e)t[n]=e[n];return t},kw=function(t,e,n){var i=F_({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ve]=e,a=pl(n,1),ur(n,Ve),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ve],o[Ve]=e,a=pl(n,1),o[Ve]=c);for(l in Ps)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=gn(c),g=gn(h),u=f!==g?fr(n,l,c,g):parseFloat(c),d=parseFloat(h),t._pt=new Bn(t._pt,a,l,u,d-u,op),t._pt.u=g||0,t._props.push(l));F_(a,i)};Fn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});cu[t>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(g){return Rs(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(g,x){return f[g]=d[x]=d[x]||d[(x-1)/2|0]}),a.init(l,f,u)}});var pp={name:"css",register:lp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,g,x,p,_,S,L,y,w,b,m,M,D;hp||lp(),this.styles=this.styles||V_(t),M=this.styles.props,this.tween=n;for(x in e)if(x!=="autoRound"&&(h=e[x],!($n[x]&&jd(x,e,n,i,t,r)))){if(f=typeof h,g=cu[x],f==="function"&&(h=h.call(n,i,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Vo(h)),g)g(this,t,x,h,n)&&(m=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(x)+"").trim(),h+="",As.lastIndex=0,As.test(c)||(p=gn(c),_=gn(h),_?p!==_&&(c=fr(t,x,c,_)+_):p&&(h+=p)),this.add(a,"setProperty",c,h,i,r,0,0,x),o.push(x),M.push(x,0,a[x]);else if(f!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,t,r):l[x],cn(c)&&~c.indexOf("random(")&&(c=Vo(c)),gn(c+"")||c==="auto"||(c+=jn.units[x]||gn(Rs(t,x))||""),(c+"").charAt(1)==="="&&(c=Rs(t,x))):c=Rs(t,x),d=parseFloat(c),S=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),S&&(h=h.substr(2)),u=parseFloat(h),x in cs&&(x==="autoAlpha"&&(d===1&&Rs(t,"visibility")==="hidden"&&u&&(d=0),M.push("visibility",0,a.visibility),hr(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),x!=="scale"&&x!=="transform"&&(x=cs[x],~x.indexOf(",")&&(x=x.split(",")[0]))),L=x in Ps,L){if(this.styles.save(x),D=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=pi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var v=t.style.perspective;t.style.perspective=h,h=pi(t,"perspective"),v?t.style.perspective=v:ur(t,"perspective")}u=parseFloat(h)}if(y||(w=t._gsap,w.renderTransform&&!e.parseTransform||pl(t,e.parseTransform),b=e.smoothOrigin!==!1&&w.smooth,y=this._pt=new Bn(this._pt,a,Ve,0,1,w.renderTransform,w,0,-1),y.dep=1),x==="scale")this._pt=new Bn(this._pt,w,"scaleY",w.scaleY,(S?Fr(w.scaleY,S+u):u)-w.scaleY||0,op),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(ti,0,a[ti]),h=Ow(h),w.svg?cp(t,h,0,b,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==w.zOrigin&&hr(this,w,"zOrigin",w.zOrigin,_),hr(this,a,x,hu(c),hu(h)));continue}else if(x==="svgOrigin"){cp(t,h,1,b,0,this);continue}else if(x in X_){zw(this,w,x,d,S?Fr(d,S+h):h);continue}else if(x==="smoothOrigin"){hr(this,w,"smooth",w.smooth,h);continue}else if(x==="force3D"){w[x]=h;continue}else if(x==="transform"){kw(this,h,t);continue}}else x in a||(x=Xo(x)||x);if(L||(u||u===0)&&(d||d===0)&&!yw.test(h)&&x in a)p=(c+"").substr((d+"").length),u||(u=0),_=gn(h)||(x in jn.units?jn.units[x]:p),p!==_&&(d=fr(t,x,c,_)),this._pt=new Bn(this._pt,L?w:a,x,d,(S?Fr(d,S+u):u)-d,!L&&(_==="px"||x==="zIndex")&&e.autoRound!==!1?ww:op),this._pt.u=_||0,L&&D!==h?(this._pt.b=c,this._pt.e=D,this._pt.r=bw):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Mw);else if(x in a)Nw.call(this,t,x,c,S?S+h:h);else if(x in t)this.add(t,x,c||t[x],S?S+h:h,i,r);else if(x!=="parseTransform"){su(x,h);continue}L||(x in a?M.push(x,0,a[x]):typeof t[x]=="function"?M.push(x,2,t[x]()):M.push(x,1,c||t[x])),o.push(x)}}m&&sp(this)},render:function(t,e){if(e.tween._time||!up())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Rs,aliases:cs,getSetter:function(t,e,n){var i=cs[e];return i&&i.indexOf(",")<0&&(e=i),e in Ps&&e!==ti&&(t._gsap.x||Rs(t,"x"))?n&&R_===n?e==="scale"?Cw:Aw:(R_=n||{})&&(e==="scale"?Rw:Pw):t.style&&!iu(t.style[e])?Tw:~e.indexOf("-")?Ew:lu(t,e)},core:{_removeProperty:ur,_getMatrix:dp}};En.utils.checkPrefix=Xo;En.core.getStyleSaver=V_;(function(s,t,e,n){var i=Fn(s+","+t+","+e,function(r){Ps[r]=1});Fn(t,function(r){jn.units[r]="deg",X_[r]=1}),cs[i[13]]=s+","+t,Fn(n,function(r){var o=r.split(":");cs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Fn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){jn.units[s]="px"});En.registerPlugin(pp);var mi=En.registerPlugin(pp)||En,CR=mi.core.Tween;function Z_(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Vw(s,t,e){return t&&Z_(s.prototype,t),e&&Z_(s,e),s}var _n,du,Gw,ei,dr,pr,Yo,$_,Hr,Zo,K_,Is,Wi,Q_,j_=function(){return _n||typeof window<"u"&&(_n=window.gsap)&&_n.registerPlugin&&_n},t0=1,qo=[],se=[],Xi=[],gl=Date.now,mp=function(t,e){return e},Hw=function(){var t=Zo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,se),i.push.apply(i,Xi),se=n,Xi=i,mp=function(o,a){return e[o](a)}},Ds=function(t,e){return~Xi.indexOf(t)&&Xi[Xi.indexOf(t)+1][e]},_l=function(t){return!!~K_.indexOf(t)},kn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},zn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},uu="scrollLeft",fu="scrollTop",gp=function(){return Is&&Is.isPressed||se.cache++},pu=function(t,e){var n=function i(r){if(r||r===0){t0&&ei.history.scrollRestoration!=="manual"&&(ei.history.scrollRestoration="manual");var o=Is&&Is.isPressed;r=i.v=Math.round(r)||(Is&&Is.iOS?1:0),t(r),i.cacheID=se.cache,o&&mp("ss",r)}else(e||se.cache!==i.cacheID||mp("ref"))&&(i.cacheID=se.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},An={s:uu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:pu(function(s){return arguments.length?ei.scrollTo(s,je.sc()):ei.pageXOffset||dr[uu]||pr[uu]||Yo[uu]||0})},je={s:fu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:An,sc:pu(function(s){return arguments.length?ei.scrollTo(An.sc(),s):ei.pageYOffset||dr[fu]||pr[fu]||Yo[fu]||0})},Vn=function(t,e){return(e&&e._ctx&&e._ctx.selector||_n.utils.toArray)(t)[0]||(typeof t=="string"&&_n.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ww=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Ls=function(t,e){var n=e.s,i=e.sc;_l(t)&&(t=dr.scrollingElement||pr);var r=se.indexOf(t),o=i===je.sc?1:2;!~r&&(r=se.push(t)-1),se[r+o]||kn(t,"scroll",gp);var a=se[r+o],l=a||(se[r+o]=pu(Ds(t,n),!0)||(_l(t)?i:pu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=_n.getProperty(t,"scrollBehavior")==="smooth"),l},mu=function(t,e,n){var i=t,r=t,o=gl(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,x){var p=gl();x||p-o>l?(r=i,i=g,a=o,o=p):n?i+=g:i=r+(g-r)/(p-a)*(o-a)},u=function(){r=i=n?0:i,a=o=0},d=function(g){var x=a,p=r,_=gl();return(g||g===0)&&g!==i&&h(g),o===a||_-a>c?0:(i+(n?p:-p))/((n?_:o)-x)*1e3};return{update:h,reset:u,getVelocity:d}},ml=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},J_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},e0=function(){Zo=_n.core.globals().ScrollTrigger,Zo&&Zo.core&&Hw()},n0=function(t){return _n=t||j_(),!du&&_n&&typeof document<"u"&&document.body&&(ei=window,dr=document,pr=dr.documentElement,Yo=dr.body,K_=[ei,dr,pr,Yo],Gw=_n.utils.clamp,Q_=_n.core.context||function(){},Hr="onpointerenter"in Yo?"pointer":"mouse",$_=Ye.isTouch=ei.matchMedia&&ei.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ei||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Wi=Ye.eventTypes=("ontouchstart"in pr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in pr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return t0=0},500),du=1),Zo||e0(),du};An.op=je;se.cache=0;var Ye=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){du||n0(_n)||console.warn("Please gsap.registerPlugin(Observer)"),Zo||e0();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,d=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,x=n.event,p=n.onDragStart,_=n.onDragEnd,S=n.onDrag,L=n.onPress,y=n.onRelease,w=n.onRight,b=n.onLeft,m=n.onUp,M=n.onDown,D=n.onChangeX,v=n.onChangeY,R=n.onChange,A=n.onToggleX,P=n.onToggleY,I=n.onHover,U=n.onHoverEnd,F=n.onMove,N=n.ignoreCheck,z=n.isNormalizer,B=n.onGestureStart,T=n.onGestureEnd,G=n.onWheel,X=n.onEnable,tt=n.onDisable,V=n.onClick,q=n.scrollSpeed,j=n.capture,et=n.allowClicks,Z=n.lockAxis,ut=n.onLockAxis;this.target=a=Vn(a)||pr,this.vars=n,f&&(f=_n.utils.toArray(f)),i=i||1e-9,r=r||0,g=g||1,q=q||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ei.getComputedStyle(Yo).lineHeight)||22);var Mt,at,_t,bt,mt,Ot,Dt,$=this,Vt=0,Qt=0,re=n.passive||!h&&n.passive!==!1,$t=Ls(a,An),fe=Ls(a,je),ge=$t(),W=fe(),te=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Wi[0]==="pointerdown",ee=_l(a),Ht=a.ownerDocument||dr,xt=[0,0,0],ne=[0,0,0],Ft=0,Gt=function(){return Ft=gl()},O=function(St,ot){return($.event=St)&&f&&Ww(St.target,f)||ot&&te&&St.pointerType!=="touch"||N&&N(St,ot)},E=function(){$._vx.reset(),$._vy.reset(),at.pause(),u&&u($)},Y=function(){var St=$.deltaX=J_(xt),ot=$.deltaY=J_(ne),ft=Math.abs(St)>=i,gt=Math.abs(ot)>=i;R&&(ft||gt)&&R($,St,ot,xt,ne),ft&&(w&&$.deltaX>0&&w($),b&&$.deltaX<0&&b($),D&&D($),A&&$.deltaX<0!=Vt<0&&A($),Vt=$.deltaX,xt[0]=xt[1]=xt[2]=0),gt&&(M&&$.deltaY>0&&M($),m&&$.deltaY<0&&m($),v&&v($),P&&$.deltaY<0!=Qt<0&&P($),Qt=$.deltaY,ne[0]=ne[1]=ne[2]=0),(bt||_t)&&(F&&F($),_t&&(p&&_t===1&&p($),S&&S($),_t=0),bt=!1),Ot&&!(Ot=!1)&&ut&&ut($),mt&&(G($),mt=!1),Mt=0},dt=function(St,ot,ft){xt[ft]+=St,ne[ft]+=ot,$._vx.update(St),$._vy.update(ot),c?Mt||(Mt=requestAnimationFrame(Y)):Y()},lt=function(St,ot){Z&&!Dt&&($.axis=Dt=Math.abs(St)>Math.abs(ot)?"x":"y",Ot=!0),Dt!=="y"&&(xt[2]+=St,$._vx.update(St,!0)),Dt!=="x"&&(ne[2]+=ot,$._vy.update(ot,!0)),c?Mt||(Mt=requestAnimationFrame(Y)):Y()},vt=function(St){if(!O(St,1)){St=ml(St,h);var ot=St.clientX,ft=St.clientY,gt=ot-$.x,ct=ft-$.y,At=$.isDragging;$.x=ot,$.y=ft,(At||(gt||ct)&&(Math.abs($.startX-ot)>=r||Math.abs($.startY-ft)>=r))&&(_t||(_t=At?2:1),At||($.isDragging=!0),lt(gt,ct))}},Tt=$.onPress=function(ht){O(ht,1)||ht&&ht.button||($.axis=Dt=null,at.pause(),$.isPressed=!0,ht=ml(ht),Vt=Qt=0,$.startX=$.x=ht.clientX,$.startY=$.y=ht.clientY,$._vx.reset(),$._vy.reset(),kn(z?a:Ht,Wi[1],vt,re,!0),$.deltaX=$.deltaY=0,L&&L($))},K=$.onRelease=function(ht){if(!O(ht,1)){zn(z?a:Ht,Wi[1],vt,!0);var St=!isNaN($.y-$.startY),ot=$.isDragging,ft=ot&&(Math.abs($.x-$.startX)>3||Math.abs($.y-$.startY)>3),gt=ml(ht);!ft&&St&&($._vx.reset(),$._vy.reset(),h&&et&&_n.delayedCall(.08,function(){if(gl()-Ft>300&&!ht.defaultPrevented){if(ht.target.click)ht.target.click();else if(Ht.createEvent){var ct=Ht.createEvent("MouseEvents");ct.initMouseEvent("click",!0,!0,ei,1,gt.screenX,gt.screenY,gt.clientX,gt.clientY,!1,!1,!1,!1,0,null),ht.target.dispatchEvent(ct)}}})),$.isDragging=$.isGesturing=$.isPressed=!1,u&&ot&&!z&&at.restart(!0),_t&&Y(),_&&ot&&_($),y&&y($,ft)}},rt=function(St){return St.touches&&St.touches.length>1&&($.isGesturing=!0)&&B(St,$.isDragging)},wt=function(){return($.isGesturing=!1)||T($)},Pt=function(St){if(!O(St)){var ot=$t(),ft=fe();dt((ot-ge)*q,(ft-W)*q,1),ge=ot,W=ft,u&&at.restart(!0)}},k=function(St){if(!O(St)){St=ml(St,h),G&&(mt=!0);var ot=(St.deltaMode===1?l:St.deltaMode===2?ei.innerHeight:1)*g;dt(St.deltaX*ot,St.deltaY*ot,0),u&&!z&&at.restart(!0)}},st=function(St){if(!O(St)){var ot=St.clientX,ft=St.clientY,gt=ot-$.x,ct=ft-$.y;$.x=ot,$.y=ft,bt=!0,u&&at.restart(!0),(gt||ct)&&lt(gt,ct)}},pt=function(St){$.event=St,I($)},yt=function(St){$.event=St,U($)},Et=function(St){return O(St)||ml(St,h)&&V($)};at=$._dc=_n.delayedCall(d||.25,E).pause(),$.deltaX=$.deltaY=0,$._vx=mu(0,50,!0),$._vy=mu(0,50,!0),$.scrollX=$t,$.scrollY=fe,$.isDragging=$.isGesturing=$.isPressed=!1,Q_(this),$.enable=function(ht){return $.isEnabled||(kn(ee?Ht:a,"scroll",gp),o.indexOf("scroll")>=0&&kn(ee?Ht:a,"scroll",Pt,re,j),o.indexOf("wheel")>=0&&kn(a,"wheel",k,re,j),(o.indexOf("touch")>=0&&$_||o.indexOf("pointer")>=0)&&(kn(a,Wi[0],Tt,re,j),kn(Ht,Wi[2],K),kn(Ht,Wi[3],K),et&&kn(a,"click",Gt,!0,!0),V&&kn(a,"click",Et),B&&kn(Ht,"gesturestart",rt),T&&kn(Ht,"gestureend",wt),I&&kn(a,Hr+"enter",pt),U&&kn(a,Hr+"leave",yt),F&&kn(a,Hr+"move",st)),$.isEnabled=!0,$.isDragging=$.isGesturing=$.isPressed=bt=_t=!1,$._vx.reset(),$._vy.reset(),ge=$t(),W=fe(),ht&&ht.type&&Tt(ht),X&&X($)),$},$.disable=function(){$.isEnabled&&(qo.filter(function(ht){return ht!==$&&_l(ht.target)}).length||zn(ee?Ht:a,"scroll",gp),$.isPressed&&($._vx.reset(),$._vy.reset(),zn(z?a:Ht,Wi[1],vt,!0)),zn(ee?Ht:a,"scroll",Pt,j),zn(a,"wheel",k,j),zn(a,Wi[0],Tt,j),zn(Ht,Wi[2],K),zn(Ht,Wi[3],K),zn(a,"click",Gt,!0),zn(a,"click",Et),zn(Ht,"gesturestart",rt),zn(Ht,"gestureend",wt),zn(a,Hr+"enter",pt),zn(a,Hr+"leave",yt),zn(a,Hr+"move",st),$.isEnabled=$.isPressed=$.isDragging=!1,tt&&tt($))},$.kill=$.revert=function(){$.disable();var ht=qo.indexOf($);ht>=0&&qo.splice(ht,1),Is===$&&(Is=0)},qo.push($),z&&_l(a)&&(Is=$),$.enable(x)},Vw(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Ye.version="3.15.1";Ye.create=function(s){return new Ye(s)};Ye.register=n0;Ye.getAll=function(){return qo.slice()};Ye.getById=function(s){return qo.filter(function(t){return t.vars.id===s})[0]};j_()&&_n.registerPlugin(Ye);var Ut,Qo,ce,be,xi,Me,Pp,Iu,Pl,wl,vl,gu,Cn,Nu,bp,Hn,i0,s0,jo,y0,_p,S0,Gn,wp,M0,b0,mr,Tp,Ip,ta,Lp,gr,Ep,xp,_u=1,Rn=Date.now,vp=Rn(),Li=0,yl=0,r0=function(t,e,n){var i=_i(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},o0=function(t,e){return e&&(!_i(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Xw=function s(){return yl&&requestAnimationFrame(s)},a0=function(){return Nu=1},l0=function(){return Nu=0},hs=function(t){return t},Sl=function(t){return Math.round(t*1e5)/1e5||0},w0=function(){return typeof window<"u"},T0=function(){return Ut||w0()&&(Ut=window.gsap)&&Ut.registerPlugin&&Ut},Jr=function(t){return!!~Pp.indexOf(t)},E0=function(t){return(t==="Height"?Lp:ce["inner"+t])||xi["client"+t]||Me["client"+t]},A0=function(t){return Ds(t,"getBoundingClientRect")||(Jr(t)?function(){return Pu.width=ce.innerWidth,Pu.height=Lp,Pu}:function(){return Ns(t)})},qw=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Ds(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?E0(r):t["client"+r])||0}},Yw=function(t,e){return!e||~Xi.indexOf(t)?A0(t):function(){return Pu}},us=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Ds(t,n))?o()-A0(t)()[r]:Jr(t)?(xi[n]||Me[n])-E0(i):t[n]-t["offset"+i])},xu=function(t,e){for(var n=0;n<jo.length;n+=3)(!e||~e.indexOf(jo[n+1]))&&t(jo[n],jo[n+1],jo[n+2])},_i=function(t){return typeof t=="string"},Pn=function(t){return typeof t=="function"},Ml=function(t){return typeof t=="number"},Wr=function(t){return typeof t=="object"},xl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Jo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},$o=Math.abs,C0="left",R0="top",Dp="right",Np="bottom",qr="width",Yr="height",Tl="Right",El="Left",Al="Top",Cl="Bottom",tn="padding",Pi="margin",na="Width",Op="Height",hn="px",Ii=function(t){return ce.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Zw=function(t){var e=Ii(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},c0=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ns=function(t,e){var n=e&&Ii(t)[bp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ut.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Lu=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},P0=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},Jw=function(t){return function(e){return Ut.utils.snap(P0(t),e)}},Up=function(t){var e=Ut.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},$w=function(t){return function(e,n){return Up(P0(t))(e,n.direction)}},vu=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},pn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},dn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},yu=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},h0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Su={toggleActions:"play",anticipatePin:0},Du={top:0,left:0,center:.5,bottom:1,right:1},Eu=function(t,e){if(_i(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Du?Du[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Mu=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,u=r.fontSize,d=r.indent,f=r.fontWeight,g=be.createElement("div"),x=Jr(n)||Ds(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,_=x?Me:n.tagName==="IFRAME"?n.contentDocument.body:n,S=t.indexOf("start")!==-1,L=S?c:h,y="border-color:"+L+";font-size:"+u+";color:"+L+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(y+=(i===je?Dp:Np)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=S,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=y,g.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+i.op.d2],Au(g,0,i,S),g},Au=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+na]=1,r["border"+a+na]=0,r[n.p]=e+"px",Ut.set(t,r)},le=[],Ap={},Il,u0=function(){return Rn()-Li>34&&(Il||(Il=requestAnimationFrame(Os)))},Ko=function(){(!Gn||!Gn.isPressed||Gn.startX>Me.clientWidth)&&(se.cache++,Gn?Il||(Il=requestAnimationFrame(Os)):Os(),Li||Kr("scrollStart"),Li=Rn())},yp=function(){b0=ce.innerWidth,M0=ce.innerHeight},bl=function(t){se.cache++,(t===!0||!Cn&&!S0&&!be.fullscreenElement&&!be.webkitFullscreenElement&&(!wp||b0!==ce.innerWidth||Math.abs(ce.innerHeight-M0)>ce.innerHeight*.25))&&Iu.restart(!0)},$r={},Kw=[],I0=function s(){return dn(jt,"scrollEnd",s)||Xr(!0)},Kr=function(t){return $r[t]&&$r[t].map(function(e){return e()})||Kw},gi=[],L0=function(t){for(var e=0;e<gi.length;e+=5)(!t||gi[e+4]&&gi[e+4].query===t)&&(gi[e].style.cssText=gi[e+1],gi[e].getBBox&&gi[e].setAttribute("transform",gi[e+2]||""),gi[e+3].uncache=1)},D0=function(){se.cache++,se.forEach(function(t){return Pn(t)&&(t.rec=t())})},Fp=function(t,e){var n;for(Hn=0;Hn<le.length;Hn++)n=le[Hn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));gr=!0,e&&L0(e),e||Kr("revert")},N0=function(t,e){se.cache++,(e||!Wn)&&se.forEach(function(n){return Pn(n)&&n.cacheID++&&(n.rec=0)}),_i(t)&&(Ip=t,ce.history.scrollRestoration!==t&&(ce.history.scrollRestoration=t))},Wn,Zr=0,f0,Qw=function(){if(f0!==Zr){var t=f0=Zr;requestAnimationFrame(function(){return t===Zr&&Xr(!0)})}},O0=function(){Me.appendChild(ta),Lp=!Gn&&ta.offsetHeight||ce.innerHeight,Me.removeChild(ta)},d0=function(t){return Pl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Xr=function(t,e){if(xi=be.documentElement,Me=be.body,Pp=[ce,be,xi,Me],Li&&!t&&!gr){pn(jt,"scrollEnd",I0);return}O0(),Wn=jt.isRefreshing=!0,gr||D0();var n=Kr("refreshInit");y0&&jt.sort(),e||Fp(),se.forEach(function(i){Pn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),le.slice(0).forEach(function(i){return i.refresh()}),gr=!1,le.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Ep=1,d0(!0),le.forEach(function(i){var r=us(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),d0(!1),Ep=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),se.forEach(function(i){Pn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),N0(Ip,1),Iu.pause(),Zr++,Wn=2,Os(2),le.forEach(function(i){return Pn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Wn=jt.isRefreshing=!1,Kr("refresh")},Cp=0,Cu=1,Rl,Os=function(t){if(t===2||!Wn&&!gr){jt.isUpdating=!0,Rl&&Rl.update(0);var e=le.length,n=Rn(),i=n-vp>=50,r=e&&le[0].scroll();if(Cu=Cp>r?-1:1,Wn||(Cp=r),i&&(Li&&!Nu&&n-Li>200&&(Li=0,Kr("scrollEnd")),vl=vp,vp=n),Cu<0){for(Hn=e;Hn-- >0;)le[Hn]&&le[Hn].update(0,i);Cu=1}else for(Hn=0;Hn<e;Hn++)le[Hn]&&le[Hn].update(0,i);jt.isUpdating=!1}Il=0},Rp=[C0,R0,Np,Dp,Pi+Cl,Pi+Tl,Pi+Al,Pi+El,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ru=Rp.concat([qr,Yr,"boxSizing","max"+na,"max"+Op,"position",Pi,tn,tn+Al,tn+Tl,tn+Cl,tn+El]),jw=function(t,e,n){ea(n);var i=t._gsap;if(i.spacerIsNative)ea(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Sp=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=Rp.length,o=e.style,a=t.style,l;r--;)l=Rp[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Np]=a[Dp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[qr]=Lu(t,An)+hn,o[Yr]=Lu(t,je)+hn,o[tn]=a[Pi]=a[R0]=a[C0]="0",ea(i),a[qr]=a["max"+na]=n[qr],a[Yr]=a["max"+Op]=n[Yr],a[tn]=n[tn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},tT=/([A-Z])/g,ea=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Ut.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(tT,"-$1").toLowerCase())}},bu=function(t){for(var e=Ru.length,n=t.style,i=[],r=0;r<e;r++)i.push(Ru[r],n[Ru[r]]);return i.t=t,i},eT=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Pu={left:0,top:0},p0=function(t,e,n,i,r,o,a,l,c,h,u,d,f,g){Pn(t)&&(t=t(l)),_i(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Eu("0"+t.substr(3),n):0));var x=f?f.time():0,p,_,S;if(f&&f.seek(0),isNaN(t)||(t=+t),Ml(t))f&&(t=Ut.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&Au(a,n,i,!0);else{Pn(e)&&(e=e(l));var L=(t||"0").split(" "),y,w,b,m;S=Vn(e,l)||Me,y=Ns(S)||{},(!y||!y.left&&!y.top)&&Ii(S).display==="none"&&(m=S.style.display,S.style.display="block",y=Ns(S),m?S.style.display=m:S.style.removeProperty("display")),w=Eu(L[0],y[i.d]),b=Eu(L[1]||"0",n),t=y[i.p]-c[i.p]-h+w+r-b,a&&Au(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var M=t+n,D=o._isStart;p="scroll"+i.d2,Au(o,M,i,D&&M>20||!D&&(u?Math.max(Me[p],xi[p]):o.parentNode[p])<=M+1),u&&(c=Ns(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+hn))}return f&&S&&(p=Ns(S),f.seek(d),_=Ns(S),f._caScrollDist=p[i.p]-_[i.p],t=t/f._caScrollDist*d),f&&f.seek(x),f?t:Math.round(t)},nT=/(webkit|moz|length|cssText|inset)/i,m0=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===Me){t._stOrig=r.cssText,a=Ii(t);for(o in a)!+o&&!nT.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Ut.core.getCache(t).uncache=1,e.appendChild(t)}},U0=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},wu=function(t,e,n){var i={};i[e.p]="+="+n,Ut.set(t,i)},g0=function(t,e){var n=Ls(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,u){var d=o.tween,f=l.onComplete,g={};c=c||n();var x=U0(n,c,function(){d.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return x(c+h*d.ratio+u*d.ratio*d.ratio)},l.onUpdate=function(){se.cache++,o.tween&&Os()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Ut.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},pn(t,"wheel",n.wheelHandler),jt.isTouch&&pn(t,"touchmove",n.wheelHandler),r},jt=(function(){function s(e,n){Qo||s.register(Ut)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Tp(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!yl){this.update=this.refresh=this.kill=hs;return}n=c0(_i(n)||Ml(n)||n.nodeType?{trigger:n}:n,Su);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,u=r.scrub,d=r.trigger,f=r.pin,g=r.pinSpacing,x=r.invalidateOnRefresh,p=r.anticipatePin,_=r.onScrubComplete,S=r.onSnapComplete,L=r.once,y=r.snap,w=r.pinReparent,b=r.pinSpacer,m=r.containerAnimation,M=r.fastScrollEnd,D=r.preventOverlaps,v=n.horizontal||n.containerAnimation&&n.horizontal!==!1?An:je,R=!u&&u!==0,A=Vn(n.scroller||ce),P=Ut.core.getCache(A),I=Jr(A),U=("pinType"in n?n.pinType:Ds(A,"pinType")||I&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],N=R&&n.toggleActions.split(" "),z="markers"in n?n.markers:Su.markers,B=I?0:parseFloat(Ii(A)["border"+v.p2+na])||0,T=this,G=n.onRefreshInit&&function(){return n.onRefreshInit(T)},X=qw(A,I,v),tt=Yw(A,I),V=0,q=0,j=0,et=Ls(A,v),Z,ut,Mt,at,_t,bt,mt,Ot,Dt,$,Vt,Qt,re,$t,fe,ge,W,te,ee,Ht,xt,ne,Ft,Gt,O,E,Y,dt,lt,vt,Tt,K,rt,wt,Pt,k,st,pt,yt;if(T._startClamp=T._endClamp=!1,T._dir=v,p*=45,T.scroller=A,T.scroll=m?m.time.bind(m):et,at=et(),gr&&et.rec==null&&(et.rec=at),T.vars=n,i=i||n.animation,"refreshPriority"in n&&(y0=1,n.refreshPriority===-9999&&(Rl=T)),P.tweenScroll=P.tweenScroll||{top:g0(A,je),left:g0(A,An)},T.tweenTo=Z=P.tweenScroll[v.p],T.scrubDuration=function(ft){rt=Ml(ft)&&ft,rt?K?K.duration(ft):K=Ut.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:rt,paused:!0,onComplete:function(){return _&&_(T)}}):(K&&K.progress(1).kill(),K=0)},i&&(i.vars.lazy=!1,i._initted&&!T.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),T.animation=i.pause(),i.scrollTrigger=T,T.scrubDuration(u),vt=0,l||(l=i.vars.id)),y&&((!Wr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Me.style&&Ut.set(I?[Me,xi]:A,{scrollBehavior:"auto"}),se.forEach(function(ft){return Pn(ft)&&ft.target===(I?be.scrollingElement||xi:A)&&(ft.smooth=!1)}),Mt=Pn(y.snapTo)?y.snapTo:y.snapTo==="labels"?Jw(i):y.snapTo==="labelsDirectional"?$w(i):y.directional!==!1?function(ft,gt){return Up(y.snapTo)(ft,Rn()-q<500?0:gt.direction)}:Ut.utils.snap(y.snapTo),wt=y.duration||{min:.1,max:2},wt=Wr(wt)?wl(wt.min,wt.max):wl(wt,wt),Pt=Ut.delayedCall(y.delay||rt/2||.1,function(){var ft=et(),gt=Rn()-q<500,ct=Z.tween;if((gt||Math.abs(T.getVelocity())<10)&&!ct&&!Nu&&V!==ft){var At=(ft-bt)/$t,oe=i&&!R?i.totalProgress():At,Jt=gt?0:(oe-Tt)/(Rn()-vl)*1e3||0,Ne=Ut.utils.clamp(-At,1-At,$o(Jt/2)*Jt/.185),$e=At+(y.inertia===!1?0:Ne),Oe,Te,ye=y,nn=ye.onStart,Ee=ye.onInterrupt,xn=ye.onComplete;if(Oe=Mt($e,T),Ml(Oe)||(Oe=$e),Te=Math.max(0,Math.round(bt+Oe*$t)),ft<=mt&&ft>=bt&&Te!==ft){if(ct&&!ct._initted&&ct.data<=$o(Te-ft))return;y.inertia===!1&&(Ne=Oe-At),Z(Te,{duration:wt($o(Math.max($o($e-oe),$o(Oe-oe))*.185/Jt/.05||0)),ease:y.ease||"power3",data:$o(Te-ft),onInterrupt:function(){return Pt.restart(!0)&&Ee&&Jo(T,Ee)},onComplete:function(){T.update(),V=et(),i&&!R&&(K?K.resetTo("totalProgress",Oe,i._tTime/i._tDur):i.progress(Oe)),vt=Tt=i&&!R?i.totalProgress():T.progress,S&&S(T),xn&&Jo(T,xn)}},ft,Ne*$t,Te-ft-Ne*$t),nn&&Jo(T,nn,Z.tween)}}else T.isActive&&V!==ft&&Pt.restart(!0)}).pause()),l&&(Ap[l]=T),d=T.trigger=Vn(d||f!==!0&&f),yt=d&&d._gsap&&d._gsap.stRevert,yt&&(yt=yt(T)),f=f===!0?d:Vn(f),_i(a)&&(a={targets:d,className:a}),f&&(g===!1||g===Pi||(g=!g&&f.parentNode&&f.parentNode.style&&Ii(f.parentNode).display==="flex"?!1:tn),T.pin=f,ut=Ut.core.getCache(f),ut.spacer?fe=ut.pinState:(b&&(b=Vn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),ut.spacerIsNative=!!b,b&&(ut.spacerState=bu(b))),ut.spacer=te=b||be.createElement("div"),te.classList.add("pin-spacer"),l&&te.classList.add("pin-spacer-"+l),ut.pinState=fe=bu(f)),n.force3D!==!1&&Ut.set(f,{force3D:!0}),T.spacer=te=ut.spacer,lt=Ii(f),Gt=lt[g+v.os2],Ht=Ut.getProperty(f),xt=Ut.quickSetter(f,v.a,hn),Sp(f,te,lt),W=bu(f)),z){Qt=Wr(z)?c0(z,h0):h0,$=Mu("scroller-start",l,A,v,Qt,0),Vt=Mu("scroller-end",l,A,v,Qt,0,$),ee=$["offset"+v.op.d2];var Et=Vn(Ds(A,"content")||A);Ot=this.markerStart=Mu("start",l,Et,v,Qt,ee,0,m),Dt=this.markerEnd=Mu("end",l,Et,v,Qt,ee,0,m),m&&(pt=Ut.quickSetter([Ot,Dt],v.a,hn)),!U&&!(Xi.length&&Ds(A,"fixedMarkers")===!0)&&(Zw(I?Me:A),Ut.set([$,Vt],{force3D:!0}),E=Ut.quickSetter($,v.a,hn),dt=Ut.quickSetter(Vt,v.a,hn))}if(m){var ht=m.vars.onUpdate,St=m.vars.onUpdateParams;m.eventCallback("onUpdate",function(){T.update(0,0,1),ht&&ht.apply(m,St||[])})}if(T.previous=function(){return le[le.indexOf(T)-1]},T.next=function(){return le[le.indexOf(T)+1]},T.revert=function(ft,gt){if(!gt)return T.kill(!0);var ct=ft!==!1||!T.enabled,At=Cn;ct!==T.isReverted&&(ct&&(k=Math.max(et(),T.scroll.rec||0),j=T.progress,st=i&&i.progress()),Ot&&[Ot,Dt,$,Vt].forEach(function(oe){return oe.style.display=ct?"none":"block"}),ct&&(Cn=T,T.update(ct)),f&&(!w||!T.isActive)&&(ct?jw(f,te,fe):Sp(f,te,Ii(f),O)),ct||T.update(ct),Cn=At,T.isReverted=ct)},T.refresh=function(ft,gt,ct,At){if(!((Cn||!T.enabled)&&!gt)){if(f&&ft&&Li){pn(s,"scrollEnd",I0);return}!Wn&&G&&G(T),Cn=T,Z.tween&&!ct&&(Z.tween.kill(),Z.tween=0),K&&K.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(J){return J.vars.immediateRender&&J.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var oe=X(),Jt=tt(),Ne=m?m.duration():us(A,v),$e=$t<=.01||!$t,Oe=0,Te=At||0,ye=Wr(ct)?ct.end:n.end,nn=n.endTrigger||d,Ee=Wr(ct)?ct.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),xn=T.pinnedContainer=n.pinnedContainer&&Vn(n.pinnedContainer,T),si=d&&Math.max(0,le.indexOf(T))||0,Ge=si,Ke,sn,ri,ro,rn,He,Mi,fa,Gl,Gs,C,H,nt;for(z&&Wr(ct)&&(H=Ut.getProperty($,v.p),nt=Ut.getProperty(Vt,v.p));Ge-- >0;)He=le[Ge],He.end||He.refresh(0,1)||(Cn=T),Mi=He.pin,Mi&&(Mi===d||Mi===f||Mi===xn)&&!He.isReverted&&(Gs||(Gs=[]),Gs.unshift(He),He.revert(!0,!0)),He!==le[Ge]&&(si--,Ge--);for(Pn(Ee)&&(Ee=Ee(T)),Ee=r0(Ee,"start",T),bt=p0(Ee,d,oe,v,et(),Ot,$,T,Jt,B,U,Ne,m,T._startClamp&&"_startClamp")||(f?-.001:0),Pn(ye)&&(ye=ye(T)),_i(ye)&&!ye.indexOf("+=")&&(~ye.indexOf(" ")?ye=(_i(Ee)?Ee.split(" ")[0]:"")+ye:(Oe=Eu(ye.substr(2),oe),ye=_i(Ee)?Ee:(m?Ut.utils.mapRange(0,m.duration(),m.scrollTrigger.start,m.scrollTrigger.end,bt):bt)+Oe,nn=d)),ye=r0(ye,"end",T),mt=Math.max(bt,p0(ye||(nn?"100% 0":Ne),nn,oe,v,et()+Oe,Dt,Vt,T,Jt,B,U,Ne,m,T._endClamp&&"_endClamp"))||-.001,Oe=0,Ge=si;Ge--;)He=le[Ge]||{},Mi=He.pin,Mi&&He.start-He._pinPush<=bt&&!m&&He.end>0&&(Ke=He.end-(T._startClamp?Math.max(0,He.start):He.start),(Mi===d&&He.start-He._pinPush<bt||Mi===xn)&&isNaN(Ee)&&(Oe+=Ke*(1-He.progress)),Mi===f&&(Te+=Ke));if(bt+=Oe,mt+=Oe,T._startClamp&&(T._startClamp+=Oe),T._endClamp&&!Wn&&(T._endClamp=mt||-.001,mt=Math.min(mt,us(A,v))),$t=mt-bt||(bt-=.01)&&.001,$e&&(j=Ut.utils.clamp(0,1,Ut.utils.normalize(bt,mt,k))),T._pinPush=Te,Ot&&Oe&&(Ke={},Ke[v.a]="+="+Oe,xn&&(Ke[v.p]="-="+et()),Ut.set([Ot,Dt],Ke)),f&&!(Ep&&T.end>=us(A,v)))Ke=Ii(f),ro=v===je,ri=et(),ne=parseFloat(Ht(v.a))+Te,!Ne&&mt>1&&(C=(I?be.scrollingElement||xi:A).style,C={style:C,value:C["overflow"+v.a.toUpperCase()]},I&&Ii(Me)["overflow"+v.a.toUpperCase()]!=="scroll"&&(C.style["overflow"+v.a.toUpperCase()]="scroll")),Sp(f,te,Ke),W=bu(f),sn=Ns(f,!0),fa=U&&Ls(A,ro?An:je)(),g?(O=[g+v.os2,$t+Te+hn],O.t=te,Ge=g===tn?Lu(f,v)+$t+Te:0,Ge&&(O.push(v.d,Ge+hn),te.style.flexBasis!=="auto"&&(te.style.flexBasis=Ge+hn)),ea(O),xn&&le.forEach(function(J){J.pin===xn&&J.vars.pinSpacing!==!1&&(J._subPinOffset=!0)}),U&&et(k)):(Ge=Lu(f,v),Ge&&te.style.flexBasis!=="auto"&&(te.style.flexBasis=Ge+hn)),U&&(rn={top:sn.top+(ro?ri-bt:fa)+hn,left:sn.left+(ro?fa:ri-bt)+hn,boxSizing:"border-box",position:"fixed"},rn[qr]=rn["max"+na]=Math.ceil(sn.width)+hn,rn[Yr]=rn["max"+Op]=Math.ceil(sn.height)+hn,rn[Pi]=rn[Pi+Al]=rn[Pi+Tl]=rn[Pi+Cl]=rn[Pi+El]="0",rn[tn]=Ke[tn],rn[tn+Al]=Ke[tn+Al],rn[tn+Tl]=Ke[tn+Tl],rn[tn+Cl]=Ke[tn+Cl],rn[tn+El]=Ke[tn+El],ge=eT(fe,rn,w),Wn&&et(0)),i?(Gl=i._initted,_p(1),i.render(i.duration(),!0,!0),Ft=Ht(v.a)-ne+$t+Te,Y=Math.abs($t-Ft)>1,U&&Y&&ge.splice(ge.length-2,2),i.render(0,!0,!0),Gl||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),_p(0)):Ft=$t,C&&(C.value?C.style["overflow"+v.a.toUpperCase()]=C.value:C.style.removeProperty("overflow-"+v.a));else if(d&&et()&&!m)for(sn=d.parentNode;sn&&sn!==Me;)sn._pinOffset&&(bt-=sn._pinOffset,mt-=sn._pinOffset),sn=sn.parentNode;Gs&&Gs.forEach(function(J){return J.revert(!1,!0)}),T.start=bt,T.end=mt,at=_t=Wn?k:et(),!m&&!Wn&&!gr&&(at<k&&et(k),T.scroll.rec=0),T.revert(!1,!0),q=Rn(),Pt&&(V=-1,Pt.restart(!0)),Cn=0,i&&R&&(i._initted||st)&&i.progress()!==st&&i.progress(st||0,!0).render(i.time(),!0,!0),($e||j!==T.progress||m||x||i&&!i._initted)&&(i&&!R&&(i._initted||j||i.vars.immediateRender!==!1)&&i.totalProgress(m&&bt<-.001&&!j?Ut.utils.normalize(bt,mt,0):j,!0),T.progress=$e||(at-bt)/$t===j?0:j),f&&g&&(te._pinOffset=Math.round(T.progress*Ft)),K&&K.invalidate(),isNaN(H)||(H-=Ut.getProperty($,v.p),nt-=Ut.getProperty(Vt,v.p),wu($,v,H),wu(Ot,v,H-(At||0)),wu(Vt,v,nt),wu(Dt,v,nt-(At||0))),$e&&!Wn&&T.update(),h&&!Wn&&!re&&(re=!0,h(T),re=!1)}},T.getVelocity=function(){return(et()-_t)/(Rn()-vl)*1e3||0},T.endAnimation=function(){xl(T.callbackAnimation),i&&(K?K.progress(1):i.paused()?R||xl(i,T.direction<0,1):xl(i,i.reversed()))},T.labelToScroll=function(ft){return i&&i.labels&&(bt||T.refresh()||bt)+i.labels[ft]/i.duration()*$t||0},T.getTrailing=function(ft){var gt=le.indexOf(T),ct=T.direction>0?le.slice(0,gt).reverse():le.slice(gt+1);return(_i(ft)?ct.filter(function(At){return At.vars.preventOverlaps===ft}):ct).filter(function(At){return T.direction>0?At.end<=bt:At.start>=mt})},T.update=function(ft,gt,ct){if(!(m&&!ct&&!ft)){var At=Wn===!0?k:T.scroll(),oe=ft?0:(At-bt)/$t,Jt=oe<0?0:oe>1?1:oe||0,Ne=T.progress,$e,Oe,Te,ye,nn,Ee,xn,si;if(gt&&(_t=at,at=m?et():At,y&&(Tt=vt,vt=i&&!R?i.totalProgress():Jt)),p&&f&&!Cn&&!_u&&Li&&(!Jt&&bt<At+(At-_t)/(Rn()-vl)*p?Jt=1e-4:Jt===1&&mt>At+(At-_t)/(Rn()-vl)*p&&(Jt=.9999)),Jt!==Ne&&T.enabled){if($e=T.isActive=!!Jt&&Jt<1,Oe=!!Ne&&Ne<1,Ee=$e!==Oe,nn=Ee||!!Jt!=!!Ne,T.direction=Jt>Ne?1:-1,T.progress=Jt,nn&&!Cn&&(Te=Jt&&!Ne?0:Jt===1?1:Ne===1?2:3,R&&(ye=!Ee&&N[Te+1]!=="none"&&N[Te+1]||N[Te],si=i&&(ye==="complete"||ye==="reset"||ye in i))),D&&(Ee||si)&&(si||u||!i)&&(Pn(D)?D(T):T.getTrailing(D).forEach(function(ri){return ri.endAnimation()})),R||(K&&!Cn&&!_u?(K._dp._time-K._start!==K._time&&K.render(K._dp._time-K._start),K.resetTo?K.resetTo("totalProgress",Jt,i._tTime/i._tDur):(K.vars.totalProgress=Jt,K.invalidate().restart())):i&&i.totalProgress(Jt,!!(Cn&&(q||ft)))),f){if(ft&&g&&(te.style[g+v.os2]=Gt),!U)xt(Sl(ne+Ft*Jt));else if(nn){if(xn=!ft&&Jt>Ne&&mt+1>At&&At+1>=us(A,v),w)if(!ft&&($e||xn)){var Ge=Ns(f,!0),Ke=At-bt;m0(f,Me,Ge.top+(v===je?Ke:0)+hn,Ge.left+(v===je?0:Ke)+hn)}else m0(f,te);ea($e||xn?ge:W),Y&&Jt<1&&$e||xt(ne+(Jt===1&&!xn?Ft:0))}}y&&!Z.tween&&!Cn&&!_u&&Pt.restart(!0),a&&(Ee||L&&Jt&&(Jt<1||!xp))&&Pl(a.targets).forEach(function(ri){return ri.classList[$e||L?"add":"remove"](a.className)}),o&&!R&&!ft&&o(T),nn&&!Cn?(R&&(si&&(ye==="complete"?i.pause().totalProgress(1):ye==="reset"?i.restart(!0).pause():ye==="restart"?i.restart(!0):i[ye]()),o&&o(T)),(Ee||!xp)&&(c&&Ee&&Jo(T,c),F[Te]&&Jo(T,F[Te]),L&&(Jt===1?T.kill(!1,1):F[Te]=0),Ee||(Te=Jt===1?1:3,F[Te]&&Jo(T,F[Te]))),M&&!$e&&Math.abs(T.getVelocity())>(Ml(M)?M:2500)&&(xl(T.callbackAnimation),K?K.progress(1):xl(i,ye==="reverse"?1:!Jt,1))):R&&o&&!Cn&&o(T)}if(dt){var sn=m?At/m.duration()*(m._caScrollDist||0):At;E(sn+($._isFlipped?1:0)),dt(sn)}pt&&pt(-At/m.duration()*(m._caScrollDist||0))}},T.enable=function(ft,gt){T.enabled||(T.enabled=!0,pn(A,"resize",bl),I||pn(A,"scroll",Ko),G&&pn(s,"refreshInit",G),ft!==!1&&(T.progress=j=0,at=_t=V=et()),gt!==!1&&T.refresh())},T.getTween=function(ft){return ft&&Z?Z.tween:K},T.setPositions=function(ft,gt,ct,At){if(m){var oe=m.scrollTrigger,Jt=m.duration(),Ne=oe.end-oe.start;ft=oe.start+Ne*ft/Jt,gt=oe.start+Ne*gt/Jt}T.refresh(!1,!1,{start:o0(ft,ct&&!!T._startClamp),end:o0(gt,ct&&!!T._endClamp)},At),T.update()},T.adjustPinSpacing=function(ft){if(O&&ft){var gt=O.indexOf(v.d)+1;O[gt]=parseFloat(O[gt])+ft+hn,O[1]=parseFloat(O[1])+ft+hn,ea(O)}},T.disable=function(ft,gt){if(ft!==!1&&T.revert(!0,!0),T.enabled&&(T.enabled=T.isActive=!1,gt||K&&K.pause(),k=0,ut&&(ut.uncache=1),G&&dn(s,"refreshInit",G),Pt&&(Pt.pause(),Z.tween&&Z.tween.kill()&&(Z.tween=0)),!I)){for(var ct=le.length;ct--;)if(le[ct].scroller===A&&le[ct]!==T)return;dn(A,"resize",bl),I||dn(A,"scroll",Ko)}},T.kill=function(ft,gt){T.disable(ft,gt),K&&!gt&&K.kill(),l&&delete Ap[l];var ct=le.indexOf(T);ct>=0&&le.splice(ct,1),ct===Hn&&Cu>0&&Hn--,ct=0,le.forEach(function(At){return At.scroller===T.scroller&&(ct=1)}),ct||Wn||gr||(T.scroll.rec=0),i&&(i.scrollTrigger=null,ft&&i.revert({kill:!1}),gt||i.kill()),Ot&&[Ot,Dt,$,Vt].forEach(function(At){return At.parentNode&&At.parentNode.removeChild(At)}),Rl===T&&(Rl=0),f&&(ut&&(ut.uncache=1),ct=0,le.forEach(function(At){return At.pin===f&&ct++}),ct||(ut.spacer=0)),n.onKill&&n.onKill(T)},le.push(T),T.enable(!1,!1),yt&&yt(T),i&&i.add&&!$t){var ot=T.update;T.update=function(){T.update=ot,se.cache++,bt||mt||T.refresh()},Ut.delayedCall(.01,T.update),$t=.01,bt=mt=0}else T.refresh();f&&Qw()},s.register=function(n){return Qo||(Ut=n||T0(),w0()&&window.document&&s.enable(),Qo=yl),Qo},s.defaults=function(n){if(n)for(var i in n)Su[i]=n[i];return Su},s.disable=function(n,i){yl=0,le.forEach(function(o){return o[i?"kill":"disable"](n)}),dn(ce,"wheel",Ko),dn(be,"scroll",Ko),clearInterval(gu),dn(be,"touchcancel",hs),dn(Me,"touchstart",hs),vu(dn,be,"pointerdown,touchstart,mousedown",a0),vu(dn,be,"pointerup,touchend,mouseup",l0),Iu.kill(),xu(dn);for(var r=0;r<se.length;r+=3)yu(dn,se[r],se[r+1]),yu(dn,se[r],se[r+2])},s.enable=function(){if(ce=window,be=document,xi=be.documentElement,Me=be.body,Ut){if(Pl=Ut.utils.toArray,wl=Ut.utils.clamp,Tp=Ut.core.context||hs,_p=Ut.core.suppressOverwrites||hs,Ip=ce.history.scrollRestoration||"auto",Cp=ce.pageYOffset||0,Ut.core.globals("ScrollTrigger",s),Me){yl=1,ta=document.createElement("div"),ta.style.height="100vh",ta.style.position="absolute",O0(),Xw(),Ye.register(Ut),s.isTouch=Ye.isTouch,mr=Ye.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),wp=Ye.isTouch===1,pn(ce,"wheel",Ko),Pp=[ce,be,xi,Me],Ut.matchMedia?(s.matchMedia=function(h){var u=Ut.matchMedia(),d;for(d in h)u.add(d,h[d]);return u},Ut.addEventListener("matchMediaInit",function(){D0(),Fp()}),Ut.addEventListener("matchMediaRevert",function(){return L0()}),Ut.addEventListener("matchMedia",function(){Xr(0,1),Kr("matchMedia")}),Ut.matchMedia().add("(orientation: portrait)",function(){return yp(),yp})):console.warn("Requires GSAP 3.11.0 or later"),yp(),pn(be,"scroll",Ko);var n=Me.hasAttribute("style"),i=Me.style,r=i.borderTopStyle,o=Ut.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ns(Me),je.m=Math.round(a.top+je.sc())||0,An.m=Math.round(a.left+An.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Me.setAttribute("style",""),Me.removeAttribute("style")),gu=setInterval(u0,250),Ut.delayedCall(.5,function(){return _u=0}),pn(be,"touchcancel",hs),pn(Me,"touchstart",hs),vu(pn,be,"pointerdown,touchstart,mousedown",a0),vu(pn,be,"pointerup,touchend,mouseup",l0),bp=Ut.utils.checkPrefix("transform"),Ru.push(bp),Qo=Rn(),Iu=Ut.delayedCall(.2,Xr).pause(),jo=[be,"visibilitychange",function(){var h=ce.innerWidth,u=ce.innerHeight;be.hidden?(i0=h,s0=u):(i0!==h||s0!==u)&&bl()},be,"DOMContentLoaded",Xr,ce,"load",Xr,ce,"resize",bl],xu(pn),le.forEach(function(h){return h.enable(0,1)}),l=0;l<se.length;l+=3)yu(dn,se[l],se[l+1]),yu(dn,se[l],se[l+2])}else if(be){var c=function h(){s.enable(),be.removeEventListener("DOMContentLoaded",h)};be.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(xp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(gu)||(gu=i)&&setInterval(u0,i),"ignoreMobileResize"in n&&(wp=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(xu(dn)||xu(pn,n.autoRefreshEvents||"none"),S0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Vn(n),o=se.indexOf(r),a=Jr(r);~o&&se.splice(o,a?6:2),i&&(a?Xi.unshift(ce,i,Me,i,xi,i):Xi.unshift(r,i))},s.clearMatchMedia=function(n){le.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(_i(n)?Vn(n):n).getBoundingClientRect(),a=o[r?qr:Yr]*i||0;return r?o.right-a>0&&o.left+a<ce.innerWidth:o.bottom-a>0&&o.top+a<ce.innerHeight},s.positionInViewport=function(n,i,r){_i(n)&&(n=Vn(n));var o=n.getBoundingClientRect(),a=o[r?qr:Yr],l=i==null?a/2:i in Du?Du[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ce.innerWidth:(o.top+l)/ce.innerHeight},s.killAll=function(n){if(le.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=$r.killAll||[];$r={},i.forEach(function(r){return r()})}},s})();jt.version="3.15.1";jt.saveStyles=function(s){return s?Pl(s).forEach(function(t){if(t&&t.style){var e=gi.indexOf(t);e>=0&&gi.splice(e,5),gi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ut.core.getCache(t),Tp())}}):gi};jt.revert=function(s,t){return Fp(!s,t)};jt.create=function(s,t){return new jt(s,t)};jt.refresh=function(s){return s?bl(!0):(Qo||jt.register())&&Xr(!0)};jt.update=function(s){return++se.cache&&Os(s===!0?2:0)};jt.clearScrollMemory=N0;jt.maxScroll=function(s,t){return us(s,t?An:je)};jt.getScrollFunc=function(s,t){return Ls(Vn(s),t?An:je)};jt.getById=function(s){return Ap[s]};jt.getAll=function(){return le.filter(function(s){return s.vars.id!=="ScrollSmoother"})};jt.isScrolling=function(){return!!Li};jt.snapDirectional=Up;jt.addEventListener=function(s,t){var e=$r[s]||($r[s]=[]);~e.indexOf(t)||e.push(t)};jt.removeEventListener=function(s,t){var e=$r[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};jt.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var u=[],d=[],f=Ut.delayedCall(i,function(){h(u,d),u=[],d=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),d.push(g),r<=u.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Pn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Pn(r)&&(r=r(),pn(jt,"refresh",function(){return r=t.batchMax()})),Pl(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(jt.create(c))}),e};var _0=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Mp=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ye.isTouch?" pinch-zoom":""):"none",t===xi&&s(Me,e)},Tu={auto:1,scroll:1},iT=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Ut.core.getCache(r),a=Rn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Me&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Tu[(l=Ii(r)).overflowY]||Tu[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Jr(r)&&(Tu[(l=Ii(r)).overflowY]||Tu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},F0=function(t,e,n,i){return Ye.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&iT,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&pn(be,Ye.eventTypes[0],v0,!1,!0)},onDisable:function(){return dn(be,Ye.eventTypes[0],v0,!0)}})},sT=/(input|label|select|textarea)/i,x0,v0=function(t){var e=sT.test(t.target.tagName);(e||x0)&&(t._gsapAllow=!0,x0=e)},rT=function(t){Wr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=Vn(t.target)||xi,h=Ut.core.globals().ScrollSmoother,u=h&&h.get(),d=mr&&(t.content&&Vn(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),f=Ls(c,je),g=Ls(c,An),x=1,p=(Ye.isTouch&&ce.visualViewport?ce.visualViewport.scale*ce.visualViewport.width:ce.outerWidth)/ce.innerWidth,_=0,S=Pn(i)?function(){return i(a)}:function(){return i||2.8},L,y,w=F0(c,t.type,!0,r),b=function(){return y=!1},m=hs,M=hs,D=function(){l=us(c,je),M=wl(mr?1:0,l),n&&(m=wl(0,us(c,An))),L=Zr},v=function(){d._gsap.y=Sl(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},R=function(){if(y){requestAnimationFrame(b);var z=Sl(a.deltaY/2),B=M(f.v-z);if(d&&B!==f.v+f.offset){f.offset=B-f.v;var T=Sl((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",d._gsap.y=T+"px",f.cacheID=se.cache,Os()}return!0}f.offset&&v(),y=!0},A,P,I,U,F=function(){D(),A.isActive()&&A.vars.scrollY>l&&(f()>l?A.progress(1)&&f(l):A.resetTo("scrollY",l))};return d&&Ut.set(d,{y:"+=0"}),t.ignoreCheck=function(N){return mr&&N.type==="touchmove"&&R(N)||x>1.05&&N.type!=="touchstart"||a.isGesturing||N.touches&&N.touches.length>1},t.onPress=function(){y=!1;var N=x;x=Sl((ce.visualViewport&&ce.visualViewport.scale||1)/p),A.pause(),N!==x&&Mp(c,x>1.01?!0:n?!1:"x"),P=g(),I=f(),D(),L=Zr},t.onRelease=t.onGestureStart=function(N,z){if(f.offset&&v(),!z)U.restart(!0);else{se.cache++;var B=S(),T,G;n&&(T=g(),G=T+B*.05*-N.velocityX/.227,B*=_0(g,T,G,us(c,An)),A.vars.scrollX=m(G)),T=f(),G=T+B*.05*-N.velocityY/.227,B*=_0(f,T,G,us(c,je)),A.vars.scrollY=M(G),A.invalidate().duration(B).play(.01),(mr&&A.vars.scrollY>=l||T>=l-1)&&Ut.to({},{onUpdate:F,duration:B})}o&&o(N)},t.onWheel=function(){A._ts&&A.pause(),Rn()-_>1e3&&(L=0,_=Rn())},t.onChange=function(N,z,B,T,G){if(Zr!==L&&D(),z&&n&&g(m(T[2]===z?P+(N.startX-N.x):g()+z-T[1])),B){f.offset&&v();var X=G[2]===B,tt=X?I+N.startY-N.y:f()+B-G[1],V=M(tt);X&&tt!==V&&(I+=V-tt),f(V)}(B||z)&&Os()},t.onEnable=function(){Mp(c,n?!1:"x"),jt.addEventListener("refresh",F),pn(ce,"resize",F),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),w.enable()},t.onDisable=function(){Mp(c,!0),dn(ce,"resize",F),jt.removeEventListener("refresh",F),w.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ye(t),a.iOS=mr,mr&&!f()&&f(1),mr&&Ut.ticker.add(hs),U=a._dc,A=Ut.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:U0(f,f(),function(){return A.pause()})},onUpdate:Os,onComplete:U.vars.onComplete}),a};jt.sort=function(s){if(Pn(s))return le.sort(s);var t=ce.pageYOffset||0;return jt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ce.innerHeight}),le.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};jt.observe=function(s){return new Ye(s)};jt.normalizeScroll=function(s){if(typeof s>"u")return Gn;if(s===!0&&Gn)return Gn.enable();if(s===!1){Gn&&Gn.kill(),Gn=s;return}var t=s instanceof Ye?s:rT(s);return Gn&&Gn.target===t.target&&Gn.kill(),Jr(t.target)&&(Gn=t),t};jt.core={_getVelocityProp:mu,_inputObserver:F0,_scrollers:se,_proxies:Xi,bridge:{ss:function(){Li||Kr("scrollStart"),Li=Rn()},ref:function(){return Cn}}};T0()&&Ut.registerPlugin(jt);var Ll,Dl,B0=typeof Symbol=="function"?Symbol():"_split",zp,oT=()=>zp||Ol.register(window.gsap),z0=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,Nl=s=>s?typeof s=="string"?Nl(document.querySelectorAll(s)):"length"in s?Array.from(s).reduce((t,e)=>(typeof e=="string"?t.push(...Nl(e)):t.push(e),t),[]):[s]:[],k0=s=>Nl(s).filter(t=>t&&t.nodeType===1),Ou=[],Bp=function(){},aT={add:s=>s()},lT=/\s+/g,V0=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),Uu={left:0,top:0,width:0,height:0},cT=(s,t)=>{for(;++t<s.length&&s[t]===Uu;);return s[t]||Uu},G0=({element:s,html:t,ariaL:e,ariaH:n})=>{s.innerHTML=t,e?s.setAttribute("aria-label",e):s.removeAttribute("aria-label"),n?s.setAttribute("aria-hidden",n):s.removeAttribute("aria-hidden")},H0=(s,t)=>{if(t){let e=new Set(s.join("").match(t)||Ou),n=s.length,i,r,o,a;if(e.size)for(;--n>-1;){r=s[n];for(o of e)if(o.startsWith(r)&&o.length>r.length){for(i=0,a=r;o.startsWith(a+=s[n+ ++i])&&a.length<o.length;);if(i&&a.length===o.length){s[n]=o,s.splice(n+1,i);break}}}}return s},W0=s=>window.getComputedStyle(s).display==="inline"&&(s.style.display="inline-block"),ia=(s,t,e)=>t.insertBefore(typeof s=="string"?document.createTextNode(s):s,e),kp=(s,t,e)=>{let n=t[s+"sClass"]||"",{tag:i="div",aria:r="auto",propIndex:o=!1}=t,a=s==="line"?"block":"inline-block",l=n.indexOf("++")>-1,c=h=>{let u=document.createElement(i),d=e.length+1;return n&&(u.className=n+(l?" "+n+d:"")),o&&u.style.setProperty("--"+s,d+""),r!=="none"&&u.setAttribute("aria-hidden","true"),i!=="span"&&(u.style.position="relative",u.style.display=a),u.textContent=h,e.push(u),u};return l&&(n=n.replace("++","")),c.collection=e,c},hT=(s,t,e,n)=>{let i=kp("line",e,n),r=window.getComputedStyle(s).textAlign||"left";return(o,a)=>{let l=i("");for(l.style.textAlign=r,s.insertBefore(l,t[o]);o<a;o++)l.appendChild(t[o]);l.normalize()}},X0=(s,t,e,n,i,r,o,a,l,c)=>{var h;let u=Array.from(s.childNodes),d=0,{wordDelimiter:f,reduceWhiteSpace:g=!0,prepareText:x}=t,p=s.getBoundingClientRect(),_=p,S=!g&&window.getComputedStyle(s).whiteSpace.substring(0,3)==="pre",L=r&&c&&window.getComputedStyle(s).direction==="rtl",y=0,w=e.collection,b,m,M,D,v,R,A,P,I,U,F,N,z,B,T,G,X,tt;for(typeof f=="object"?(M=f.delimiter||f,m=f.replaceWith||""):m=f===""?"":f||" ",b=m!==" ";d<u.length;d++)if(D=u[d],D.nodeType===3){for(T=D.textContent||"",g?T=T.replace(lT," "):S&&(T=T.replace(/\n/g,m+`
`)),x&&(T=x(T,s)),D.textContent=T,v=m||M?T.split(M||m):T.match(a)||Ou,X=v[v.length-1],P=b?X.slice(-1)===" ":!X,X||v.pop(),_=p,A=b?v[0].charAt(0)===" ":!v[0],A&&ia(" ",s,D),v[0]||v.shift(),H0(v,l),r&&c||(D.textContent=""),I=1;I<=v.length;I++)if(G=v[I-1],!g&&S&&G.charAt(0)===`
`&&((h=D.previousSibling)==null||h.remove(),ia(document.createElement("br"),s,D),G=G.slice(1)),!g&&G==="")ia(m,s,D);else if(G===" ")s.insertBefore(document.createTextNode(" "),D);else{if(b&&G.charAt(0)===" "&&ia(" ",s,D),y&&I===1&&!A&&w.indexOf(y.parentNode)>-1?(R=w[w.length-1],R.appendChild(document.createTextNode(n?"":G))):(R=e(n?"":G),ia(R,s,D),y&&I===1&&!A&&R.insertBefore(y,R.firstChild)),n){if(F=z0?H0([...z0.segment(G)].map(V=>V.segment),l):G.match(a)||Ou,l){let V=G.match(l);V&&V.some(q=>F.indexOf(q)<0)&&(F=G.match(a)||Ou)}for(tt=0;tt<F.length;tt++)R.appendChild(F[tt]===" "?document.createTextNode(" "):n(F[tt]))}if(r&&c){if(T=D.textContent=T.substring(G.length+1,T.length),U=R.getBoundingClientRect(),U.top>_.top&&(L?U.left>=_.left:U.left<=_.left)){for(N=s.cloneNode(),z=s.childNodes[0];z&&z!==R;)B=z,z=z.nextSibling,N.appendChild(B);s.parentNode.insertBefore(N,s),i&&W0(N)}_=U}(I<v.length||P)&&ia(I>=v.length?" ":b&&G.slice(-1)===" "?" "+m:m,s,D)}s.removeChild(D),y=0}else D.nodeType===1&&(o&&o.indexOf(D)>-1?(w.indexOf(D.previousSibling)>-1&&w[w.length-1].appendChild(D),y=D):(X0(D,t,e,n,i,r,o,a,l,!0),y=0),i&&W0(D))},q0=class Y0{constructor(t,e){this.isSplit=!1,oT(),this.elements=k0(t),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=e,this.elements.forEach(r=>{var o;e.overwrite!==!1&&((o=r[B0])==null||o._data.orig.filter(({element:a})=>a===r).forEach(G0)),r[B0]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],i=()=>{let r=n.length,o;for(;r--;){o=n[r];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(i,200)})},Bp(this),this.split(e)}split(t){return(this._ctx||aT).add(()=>{this.isSplit&&this.revert(),this.vars=t=t||this.vars||{};let{type:e="chars,words,lines",aria:n="auto",deepSlice:i=!0,smartWrap:r,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,h=e.indexOf("lines")>-1,u=e.indexOf("chars")>-1,d=e.indexOf("words")>-1,f=u&&!d&&!h,g=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),x=g?new RegExp(g.source+"|"+V0.source,"gu"):V0,p=!!t.ignore&&k0(t.ignore),{orig:_,animTime:S,obs:L}=this._data,y;(u||d||h)&&(this.elements.forEach((w,b)=>{_[b]={element:w,html:w.innerHTML,ariaL:w.getAttribute("aria-label"),ariaH:w.getAttribute("aria-hidden")},n==="auto"?w.setAttribute("aria-label",(w.textContent||"").trim()):n==="hidden"&&w.setAttribute("aria-hidden","true");let m=[],M=[],D=[],v=u?kp("char",t,m):null,R=kp("word",t,M),A,P,I,U;if(X0(w,t,R,v,f,i&&(h||f),p,x,g,!1),h){let F=Nl(w.childNodes),N=hT(w,F,t,D),z,B=[],T=0,G=window.getComputedStyle(w).direction==="rtl",X=F.map(q=>q.nodeType===1?q.getBoundingClientRect():Uu),tt=Uu,V;for(A=0;A<F.length;A++)z=F[A],z.nodeType===1&&(z.nodeName==="BR"?((!A||F[A-1].nodeName!=="BR")&&(B.push(z),N(T,A+1)),T=A+1,tt=cT(X,A)):(V=X[A],A&&V.top>tt.top&&(G?V.left+V.width>tt.left+1:V.left<tt.left+tt.width-1)&&(N(T,A),T=A),tt=V));T<A&&N(T,A),B.forEach(q=>{var j;return(j=q.parentNode)==null?void 0:j.removeChild(q)})}if(!d){for(A=0;A<M.length;A++)if(P=M[A],u||!P.nextSibling||P.nextSibling.nodeType!==3)if(r&&!h){for(I=document.createElement("span"),I.style.whiteSpace="nowrap";P.firstChild;)I.appendChild(P.firstChild);P.replaceWith(I)}else P.replaceWith(...P.childNodes);else U=P.nextSibling,U&&U.nodeType===3&&(U.textContent=(P.textContent||"")+(U.textContent||""),P.remove());M.length=0,w.normalize()}this.lines.push(...D),this.words.push(...M),this.chars.push(...m)}),c&&this[c]&&this.masks.push(...this[c].map(w=>{let b=w.cloneNode();return w.replaceWith(b),b.appendChild(w),w.className&&(b.className=w.className.trim().split(" ").map(m=>m+"-mask").join(" ")),b.style.overflow="clip",b.style.verticalAlign="top",b}))),this.isSplit=!0,Dl&&h&&a&&Dl.addEventListener("loadingdone",this._split),(y=o&&o(this))&&y.totalTime&&(this._data.anim=S?y.totalTime(S):y),h&&a&&this.elements.forEach((w,b)=>{_[b].width=w.offsetWidth,L&&L.observe(w)})}),this}kill(){let{obs:t,t:e}=this._data;t&&t.disconnect(),clearTimeout(e),Dl?.removeEventListener("loadingdone",this._split)}revert(){var t,e;if(this.isSplit){let{orig:n,anim:i}=this._data;this.kill(),n.forEach(G0),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,i&&(this._data.animTime=i.totalTime(),i.revert()),(e=(t=this.vars).onRevert)==null||e.call(t,this)}return this}static create(t,e){return new Y0(t,e)}static register(t){Ll=Ll||t||window.gsap,Ll&&(Nl=Ll.utils.toArray,Bp=Ll.core.context||Bp),!zp&&window.innerWidth>0&&(Dl=document.fonts,zp=!0)}};q0.version="3.15.1";var Ol=q0;var Z0="1.3.32";function j0(s,t,e){return Math.max(s,Math.min(t,e))}function uT(s,t,e){return(1-e)*s+e*t}function fT(s,t,e,n){return uT(s,t,1-Math.exp(-e*n))}function J0(s,t){return(s%t+t)%t}var dT=.05,pT=class{constructor(){Nt(this,"isRunning",!1);Nt(this,"value",0);Nt(this,"from",0);Nt(this,"to",0);Nt(this,"currentTime",0);Nt(this,"lerp");Nt(this,"duration");Nt(this,"easing");Nt(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=j0(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=fT(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<dT&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function mT(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}var gT=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Nt(this,"wrapper");Nt(this,"content");Nt(this,"width",0);Nt(this,"height",0);Nt(this,"scrollHeight",0);Nt(this,"scrollWidth",0);Nt(this,"debouncedResize");Nt(this,"wrapperResizeObserver");Nt(this,"contentResizeObserver");Nt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Nt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Nt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=mT(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},tx=class{constructor(){Nt(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},$0=40,_T=.875,xT=new Set(["button","checkbox","image","reset","submit"]);function vT(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&xT.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function yT({key:s,shiftKey:t},e,n,i){if(t&&s!==" ")return;let r=e*_T;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:$0};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:$0,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-n};if(s==="End")return{deltaX:0,deltaY:i-n}}var ST=100/6,_r={passive:!1};function K0(s,t){return s===1?ST:s===2?t:1}var MT=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Nt(this,"element");Nt(this,"options");Nt(this,"touchStart",{x:0,y:0});Nt(this,"lastDelta",{x:0,y:0});Nt(this,"window",{width:0,height:0});Nt(this,"emitter",new tx);Nt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Nt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Nt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Nt(this,"onWheel",s=>{let{deltaMode:t}=s,{deltaX:e,deltaY:n}=s,i=K0(t,this.window.width),r=K0(t,this.window.height);e*=i,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:s})});Nt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,_r),this.element.addEventListener("touchstart",this.onTouchStart,_r),this.element.addEventListener("touchmove",this.onTouchMove,_r),this.element.addEventListener("touchend",this.onTouchEnd,_r)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,_r),this.element.removeEventListener("touchstart",this.onTouchStart,_r),this.element.removeEventListener("touchmove",this.onTouchMove,_r),this.element.removeEventListener("touchend",this.onTouchEnd,_r)}},Q0=s=>Math.min(1,1.001-2**(-10*s)),Ul=new WeakMap,ex=class nx{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:x=1,autoResize:p=!0,prevent:_,virtualScroll:S,overscroll:L=!0,autoRaf:y=!1,anchors:w=!1,autoToggle:b=!1,allowNestedScroll:m=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:D=M,stopInertiaOnNavigate:v=!1,respectReducedMotion:R=!0,smoothKeyboard:A=!1}={}){Nt(this,"_isScrolling",!1);Nt(this,"_isStopped",!1);Nt(this,"_isLocked",!1);Nt(this,"_isManuallyLocked",!1);Nt(this,"_preventNextNativeScrollEvent",!1);Nt(this,"_resetVelocityTimeout",null);Nt(this,"_rafId",null);Nt(this,"_isDraggingSelection",!1);Nt(this,"_pressedNode",null);Nt(this,"nestedInstances",new Set);Nt(this,"_nestedSweepFrame",0);Nt(this,"_adopter",null);Nt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Nt(this,"isTouching");Nt(this,"isIos");Nt(this,"time",0);Nt(this,"userData",{});Nt(this,"lastVelocity",0);Nt(this,"velocity",0);Nt(this,"direction",0);Nt(this,"options");Nt(this,"targetScroll");Nt(this,"animatedScroll");Nt(this,"animate",new pT);Nt(this,"emitter",new tx);Nt(this,"dimensions");Nt(this,"virtualScroll");Nt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Nt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Nt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Nt(this,"onClick",t=>{let e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Nt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Nt(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Nt(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Nt(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(vT(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let i=yT(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?J0(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)});Nt(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:i,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,x=b=>typeof g=="function"&&g?.(b)||b.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||o&&b.hasAttribute?.("data-lenis-prevent-touch")||a&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),p=f.find(b=>b instanceof HTMLElement&&(x(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(p){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(b=>b instanceof HTMLElement&&x(b))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(h)return;let _=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,S=!_&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!S){r.cancelable&&r.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let L=i;this.options.gestureOrientation==="both"?L=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(L=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?L:i)>0||this.animatedScroll===this.limit&&(this._adopter?L:i)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let y=o&&this.options.syncTouch,w=o&&r.type==="touchend";w&&(L=Math.sign(L)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+L,{programmatic:!1,...y?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Nt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Nt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Z0,window.lenis||(window.lenis={}),window.lenis.version=Z0,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Q0:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:g,wheelMultiplier:x,autoResize:p,prevent:_,virtualScroll:S,overscroll:L,autoRaf:y,anchors:w,autoToggle:b,allowNestedScroll:m,naiveDimensions:D,stopInertiaOnNavigate:v,respectReducedMotion:R,smoothKeyboard:A},this.dimensions=new gT(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new MT(n,{touchMultiplier:g,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ul.set(this.rootElement,this)}static get(t){return Ul.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Ul.get(this.rootElement)===this&&Ul.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=t,g=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let x=null;if(typeof f=="string"?(x=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),x||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(x=f),x){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?w.left:w.top}let p=x.getBoundingClientRect(),_=getComputedStyle(x),S=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),L=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(L.scrollPaddingLeft):Number.parseFloat(L.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(S)?0:S)-(Number.isNaN(y)?0:y)}}if(typeof f=="number"){if(f+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let x=f-this.animatedScroll;x>this.limit/2?f-=this.limit:x<-this.limit/2&&(f+=this.limit)}}else f=j0(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=Q0:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(x,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),r&&(this.targetScroll=x),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Ul.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new nx({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,d,f,g,x;if(i-(r.time??0)>2e3){r.time=Date.now();let m=window.getComputedStyle(t);if(r.computedStyle=m,o=["auto","overlay","scroll"].includes(m.overflowX),a=["auto","overlay","scroll"].includes(m.overflowY),h=["auto"].includes(m.overscrollBehaviorX),u=["auto"].includes(m.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,f=t.scrollHeight,g=t.clientWidth,x=t.clientHeight,l=d>g,c=f>x,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=g,r.clientHeight=x,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,g=r.clientWidth,x=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,S,L,y,w,b;if(p==="horizontal")_=Math.round(t.scrollLeft),S=d-g,L=e,y=o,w=l,b=h;else if(p==="vertical")_=Math.round(t.scrollTop),S=f-x,L=n,y=a,w=c,b=u;else return!1;return!b&&(_>=S||_<=0)?!0:(L>0?_<S:_>0)&&y&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?J0(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function ix(s){let{N:t}=s,e=[];{let v=12345,R=()=>(v=v*16807%2147483647)/2147483647;for(let A=0;A<t;A++)e.push([R(),R(),R(),R()])}let n=2.399963,i=Math.PI*2,{sin:r,cos:o,sqrt:a,pow:l,abs:c,PI:h}=Math,u=(v,R,A)=>v+(R-v)*A,d=(v,R=0,A=1)=>v<R?R:v>A?A:v,f=v=>(v=d(v),v*v*(3-2*v)),g=[];for(let v=0;v<13;v++){let R=v/13*i+e[v][0]*.5,A=1.5+e[v][1]*2.1,P=(e[v][2]-.5)*3.4,I=e[v][3];g.push(U=>{let F=l(U,1.1)*A+.06+.16*r(U*9+v)*U,N=R+U*P*.55;return[o(N)*F,2.7-U*(4.2+I*1.9)+.25*r(U*7+v*2)*U,r(N)*F*.8]})}let x={azar:e,capullo(v,R,A){let P=(v+.5)/t,I=v*n+R*.12,U=.07*r(R*.9)+.06,F=u(1.55,-2,P),N=1.42*a(c(r(h*(.05+.86*P)))),z=o(I),B=r(I),T=u(-.62,.34,P)+U*P*2;y(A,z*N,F,B*N,z,.12,B,z*T,1,B*T,u(.8,1.35,P))},flor(v,R,A){let P=(v+.5)/t,I=v*n+R*.1,U=u(.12,1.78,l(P,.62))+.09*r(R*.8-P*5),F=o(I),N=r(I),z=1.75*a(P),B=F*z,T=N*z,G=1.1*(1-P)-.15,X=o(U),tt=r(U),V=.42,q=(ut,Mt,at)=>[ut,Mt*o(V)-at*-r(V)*-1,Mt*r(V)*-1+at*o(V)],j=q(B,T,G),et=q(-F*X,-N*X,tt),Z=q(F*tt,N*tt,X);y(A,...j,...et,...Z,u(.55,1.6,l(P,.8)))},cadena(v,R,A){let P=v%3,I=t/3,U=v/3|0,F=1.42,N=U/I*i+R*(P===1?-.38:.38),z=U*n*1.7,B=o(N),T=r(N),G=o(z),X=r(z),tt=.24+.05*r(N*3+R*2),V=B*(F+tt*G),q=T*(F+tt*G),j=tt*X,et=B*G,Z=T*G,ut=X,Mt=-T+et*.75,at=B+Z*.75,_t=ut*.75;P===1&&([q,j]=[-j*.97,q],[Z,ut]=[-ut,Z],[at,_t]=[-_t,at]),V+=(P-1)*1.82;let bt=-.42,mt=o(bt),Ot=r(bt);y(A,V*mt-q*Ot,V*Ot+q*mt,j,et*mt-Z*Ot,et*Ot+Z*mt,ut,Mt*mt-at*Ot,Mt*Ot+at*mt,_t,.62)},enjambre(v,R,A){let P=e[v],I=v%3,U=(.55+P[0]*.5)*(I===1?-1:1),F=R*U+P[1]*i,N=.75+P[2]*1.15,z=P[3]*h,B=P[0]*i*3,T=o(F),G=r(F),X=o(B),tt=r(B),V=-tt*o(z),q=r(z),j=X*o(z),et=o(R*.23+I*i/3)*1.6,Z=r(R*.31+I*i/3)*1.25,ut=r(R*.2+I*2)*.7,Mt=X*T+V*G,at=q*G,_t=tt*T+j*G,bt=U>0?1:-1,mt=r(R*7+P[1]*40)*.7;y(A,et+Mt*N,Z+at*N,ut+_t*N,Mt+mt*V,at+mt*q+.2,_t+mt*j,(-X*G+V*T)*bt,q*T*bt,(-tt*G+j*T)*bt,.5+P[2]*.2)},adn(v,R,A){let I=1.62*i,U=R*.42,F=1.5;if((v+.5)/t<.36){let W=v%13,te=(v/13|0)+.5,ee=t*.36/13,Ht=te/ee,xt=(W+.5)/13,ne=xt*I+U,Ft=ne+2.75,Gt=o(ne)*F,O=r(ne)*F,E=o(Ft)*F,Y=r(Ft)*F,dt=u(.08,.92,Ht),lt=Ht<.5?1:-1,vt=te*n;y(A,u(Gt,E,dt),(xt-.5)*6.7+o(vt)*.045,u(O,Y,dt)+r(vt)*.05,.1,o(vt),r(vt)+.3,(E-Gt)*lt,.5*o(vt),(Y-O)*lt+.4*r(vt),.4),A[10]=Ht<.5?2:1,M(A,-.3);return}let z=v%2,B=t*.64/2,T=((v-t*.36)/2|0)+.5,G=d(T/B),X=G*I+U+z*2.75,tt=o(X),V=r(X),q=-V*F*I,j=6.7,et=tt*F*I,Z=1/a(q*q+j*j+et*et),ut=q*Z,Mt=j*Z,at=et*Z,_t=T*n,bt=o(_t),mt=r(_t),Ot=-at*0+Mt*V,Dt=at*tt-ut*V,$=-Mt*tt,Vt=tt*bt+Ot*mt,Qt=Dt*mt,re=V*bt+$*mt,$t=.1+.015*r(R*1.7+G*20),fe=u(1,.45,l(c(G*2-1),6));y(A,tt*F+Vt*$t,(G-.5)*6.7+Qt*$t,V*F+re*$t,Vt,Qt,re,ut*.8+Vt*.5,Mt*.8+Qt*.5,at*.8+re*.5,.45*fe*a(1080/t)),A[10]=z?u(.55,1,e[v][0]):u(0,.32,e[v][0]),M(A,-.3)},codigo(v,R,A){if((v+.5)/t<.3){let mt=t*.3;if(v<7){let W=v/6-.5,te=1+.08*r(R*1.4);y(A,.66,1.86,.03*v,-W*.6,.2,1,.32+W*2.1*te,1.1-c(W)*1.1,.25*(v%2?1:-1),1.18-c(W)*.42),A[10]=v%2?2:1.6,D(A,-.1);return}let Ot=(v-7+.5)/(mt-7),Dt=v*n*1.7,$=o(Dt),Vt=r(Dt),Qt=.33,re=.944,$t=.15*(1-.3*Ot)+.015*r(Ot*12-R*2),fe=re*$,ge=-Qt*$;y(A,u(-.7,.66,Ot)+fe*$t,u(-2,1.86,Ot)+ge*$t,Vt*$t,fe,ge,Vt,fe+Qt*1.1,ge+re*1.1,Vt,.46*a(1080/t)),A[10]=2,D(A,-.1);return}let I=v%2?1:-1,U=((v-t*.3)/2|0)+.5,F=U*.61803%1,N=v*n*1.7,z=o(N),B=r(N),T=F>.5,G=T?(F-.5)*2:F*2,X=T?1:-1,tt=u(3.75,1.95,G),V=u(0,1.85,G)*X,q=-.697,j=.717*X,et=.17*(1-.2*G)+.02*r(G*9-R*2+I),Z=-j*z,ut=q*z,Mt=.05*r(R*1.2+I+G*2)*G,at=tt+Z*et,_t=Z,bt=Z+q*.9;at*=I,_t*=I,bt*=I,y(A,at+Mt,V+ut*et,B*et+.1*G,_t,ut,B,bt,ut+j*.9,B,.5*a(1080/t)),D(A,-.1)},red(v,R,A){L(v,R,A,p),D(A,.34*r(R*.35)-.1)},equipo(v,R,A){L(v,R,A,_),D(A,.26*r(R*.4)-.18)},raiz(v,R,A){let P=v%13,I=l(((v/13|0)+.5)/(t/13),.9),U=g[P],F=U(I),N=U(Math.min(I+.03,1.05)),z=v*n+R*.35,B=r(I*7-R*2.1+P*1.3),T=l(w(r(I*5.2-R*1.35+P*.9)),6),G=.13*(1-I*.75)*(1+T*.8),X=I*I*(.42*r(R*.85+P*1.7)+.2*B),tt=I*I*.34*o(R*.7+P*2.1),V=I*.12*r(R*1.1+P);y(A,F[0]+o(z)*G+X,F[1]+V,F[2]+r(z)*G+tt,o(z),.25,r(z),(N[0]-F[0])*16+o(z)*(.35+T*.9)+X*1.1,(N[1]-F[1])*16,(N[2]-F[2])*16+r(z)*(.35+T*.9),u(.72,.2,I)*(1+T*.22)),T>.8&&v%3===0&&(A[10]=2),D(A,.32*r(R*.33))},tallo(v,R,A){let P=(v+.5)/t,I=u(-3.9,3.5,P),U=v*n*1+R*.15,F=r(I*.75+R*.7)*.34,N=u(1.45,.35,l(P,1.3)),z=o(U),B=r(U),T=.5+.5*r(I*2.4-R*1.1),G=.16;y(A,F+z*G,I,B*G,-z*.45,.9,-B*.45,z*(1.05+T*.5),.75-T*.35,B*(1.05+T*.5),N*(.72+.45*T))},copa(v,R,A){let P=(v+.5)/t;if(P<.15){let V=P/.15,q=v*n,j=u(.34,.15,V);y(A,o(q)*j,u(-3.3,-.5,V),r(q)*j,o(q),0,r(q),o(q)*.1,1,r(q)*.1,.62);return}let I=[[0,1.5,0,1.35],[-1.35,.55,.2,1.05],[1.4,.65,-.1,1.1],[.15,.25,.9,.95]],U=I[v%4],F=t*.85/4,N=((v-t*.15)/4|0)+.5,z=1-2*d(N/F,0,1),B=a(1-z*z),T=N*n+R*.05,G=o(T)*B,X=r(T)*B,tt=U[3]*(1+.045*r(R*1.1+v%4*1.7));y(A,U[0]+G*tt,U[1]+z*tt+.05,U[2]+X*tt,G*.3,.9,X*.3+.3,G+.1*r(R*2+v),z*.75-.25,X,.74)},bosque(v,R,A){let I=v%7,U=t/7,F=v/7|0,N=(F+.5)/U,z=[0,-2.5,2.4,-1.3,1.35,-3.4,3.45][I],B=[1,.3,.1,-1.2,-1.4,-1.7,-1.9][I],T=[1.9,1.35,1.55,2.5,2.75,2.1,2.35][I],G=[.95,.78,.85,.7,.74,.66,.7][I],X=r(R*.9+I)*.12;if(N<.22){let Z=N/.22,ut=F*n;y(A,z+o(ut)*.05+X*Z*Z,-2.7+Z*T,B+r(ut)*.05,o(ut),.1,r(ut),o(ut)*.22,1,r(ut)*.22,.44);return}let tt=(N-.22)/.78,V=F*n+R*.14,q=u(.08,1.42,l(tt,.75))+.07*r(R*1.1+I),j=o(V),et=r(V);y(A,z+X+j*G*a(tt)*.45,-2.7+T+.28*(1-tt),B+et*G*a(tt)*.45,-j*o(q),r(q),-et*o(q),j*r(q),o(q),et*r(q),G*u(.5,1.05,tt))},pareja(v,R,A){let P=(v+.5)/t,I=P<.36?0:1,U=I?(P-.36)/.64:P/.36,F=[.95,1.75][I],N=[.78,1.18][I],z=s.chico?.62:1,B=(I-.5)*(s.chico?s.W*.46:s.W*.45)-(s.chico?0:s.W*.135),T=s.chico?.6:-.1,G=r(R*.9+I*2)*.08;if(U<.2){let et=U/.2,Z=v*n;y(A,B+o(Z)*.05+G*et,T+et*F*z,r(Z)*.05,o(Z),.1,r(Z),o(Z)*.3,1,r(Z)*.3,.38*z);return}let X=(U-.2)/.8,tt=v*n+R*.15,V=u(.1,[1,1.45][I],l(X,.7))+.06*r(R+I),q=o(tt),j=r(tt);y(A,B+G+q*N*z*a(X)*.42,T+F*z+.3*(1-X)*N,j*N*a(X)*.42,-q*o(V),r(V),-j*o(V),q*r(V),o(V),j*r(V),N*z*u(.5,1.02,X))},espejo(v,R,A){let P=v%2,I=v>>1,U=t/2,F=(I+.5)/U,N,z,B,T,G,X,tt,V,q,j;if(F<.16){let et=F/.16,Z=I*n;N=o(Z)*.06,z=.12+et*1,B=r(Z)*.06,T=o(Z),G=.1,X=r(Z),tt=o(Z)*.3,V=1,q=r(Z)*.3,j=.4}else{let et=(F-.16)/.84,Z=I*n+R*.13,ut=u(.08,1.32,l(et,.72))+.06*r(R*.9),Mt=o(Z),at=r(Z),_t=1.42;N=Mt*_t*a(et)*.45,z=1.2+.3*(1-et),B=at*_t*a(et)*.45,T=-Mt*o(ut),G=r(ut),X=-at*o(ut),tt=Mt*r(ut),V=o(ut),q=at*r(ut),j=_t*u(.5,1.02,et)}P&&(z=-z*.96,G=-G,V=-V,N+=r(z*4+R*2.2)*.09,j*=.94),y(A,N,z,B,T,G,X,tt,V,q,j)},capas(v,R,A){let P=[.12,.2,.29,.39],I=(v+.5)/t,U=0,F=0;for(;U<3&&I>F+P[U];)F+=P[U++];let N=(I-F)/P[U],z=[.72,1.08,1.45,1.85][U],B=1.95-U*1.33+.1*r(R*1.1-U*.7),T=v*n+R*.16*(U%2?-1:1),G=u(.35,1.55,l(N,.7)),X=o(T),tt=r(T);y(A,X*z*a(N)*.52,B+.22*(1-N),tt*z*a(N)*.52,-X*o(G),r(G),-tt*o(G),X*r(G),o(G),tt*r(G),z*u(.42,.72,N)),A[10]=U===3?0:U%3,m(A,.42)},ondas(v,R,A){let P=(v+.5)/t;if(P<.12){let j=P/.12,et=1-2*j,Z=a(1-et*et),ut=v*n,Mt=o(ut),at=r(ut);y(A,Mt*Z*.42,et*.42-1.75,at*Z*.42,Mt*Z*.2,1,at*Z*.2,Mt*Z,et,at*Z,.42),A[10]=2;return}let I=(P-.12)/.88,U=I<.2?0:I<.53?1:2,F=U===0?I/.2:U===1?(I-.2)/.33:(I-.53)/.47,N=.07*r(R*2.1-U*1.1),z=1.25+U*.92+N,B=u(.1,h-.1,F),T=v*n,G=.17+.03*U,X=o(B),tt=r(B),V=o(T),q=r(T);y(A,X*(z+G*V),tt*(z+G*V)-1.75,G*q,X*V,tt*V,q+.3,X*.9-tt*.35,tt*.9+X*.35,q*.5,.62+U*.06),A[10]=U===1?1:0},faro(v,R,A){let P=(v+.5)/t;if(P<.4){let G=e[v],X=v/(t*.4),tt=(G[0]-.5)*6.4,V=(G[1]-.5)*3.2,q=.28*r(R*1.3+tt*1.2);y(A,tt,-2.75+G[2]*.12,V,0,.25,1,q+(G[3]-.5)*.5,1,(G[2]-.5)*.5,.42+G[2]*.34),A[10]=2;return}let I=r(R*.8)*.16;if(P<.5){let G=(P-.4)/.1,X=v*n;y(A,o(X)*.08+I*G*G,-2.7+G*3.5,r(X)*.08,o(X),.1,r(X),o(X)*.22,1,r(X)*.22,.52);return}let U=(P-.5)/.5,F=v*n+R*.12,N=u(.08,1.62,l(U,.7))+.05*r(R),z=o(F),B=r(F),T=1.75;y(A,I+z*T*a(U)*.46,.95+.35*(1-U),B*T*a(U)*.46,-z*o(N),r(N),-B*o(N),z*r(N),o(N),B*r(N),T*u(.45,.98,U)),A[10]=U<.3?1:0,m(A,.3)},puerta(v,R,A){let P=(v+.5)/t;if(P>.9){let _t=e[v],bt=(R*.09+_t[0])%1,mt=(_t[1]-.5)*1.5,Ot=-1.9+_t[2]*3.1+.3*r(R+_t[3]*9),Dt=u(-5,4.5,bt);y(A,mt*(1+.6*bt),Ot,Dt,r(R*2+_t[1]*9),1,.3,o(R*2+_t[1]*9),.3,1,.5*r(h*bt)),A[10]=1,D(A,-.42);return}let I=P/.9*t*.61803%1,U=3.1,F=1.42,N=h*F,z=U*2+N,B=I*z,T,G,X,tt;if(B<U)T=-F,G=-2.75+B,X=0,tt=1;else if(B<U+N){let _t=h-(B-U)/F;T=o(_t)*F,G=-2.75+U+r(_t)*F,X=r(_t),tt=-o(_t)}else T=F,G=-2.75+U-(B-U-N),X=0,tt=-1;T>.02&&X===0&&(X=0,tt=1);let V=v*n*1.7,q=.36+.04*r(B*2.2-R*1.6),j=-tt,et=X,Z=o(V),ut=r(V),Mt=j*Z,at=et*Z;y(A,T+Mt*q,G+at*q,ut*q,Mt,at+.2,ut,Mt*.95+X*.75,at*.95+tt*.75,ut*.95,.72),D(A,-.42)},bocadillo(v,R,A){let P=(v+.5)/t;if(P<.09){let X=v%3,tt=(v/3|0)+.5,V=t*.03,q=1-2*tt/V,j=a(w(1-q*q)),et=v*n,Z=w(r(R*3-X*.8)),ut=o(et),Mt=r(et);y(A,(X-1)*1+ut*j*.24,.45+q*.24+Z*.3,.75+Mt*j*.24+Z*.1,ut*j*.2,.2,1,ut*j,q,Mt*j+.2,.3),A[10]=2,D(A,-.22);return}if(P<.2){let X=(P-.09)/.11,tt=v*n,V=.42*(1-X);y(A,-1.35-X*.75+o(tt)*V*.7,-1-X*1.35,r(tt)*V*.4,-.3,0,1,-.5,-1,.25*o(tt),.5),D(A,-.22);return}let I=(P-.2)/.8,U=v*n+.05*r(R*.7),F=l(I,.5),N=o(U),z=r(U),B=l(c(N),u(1,.62,I))*Math.sign(N),T=l(c(z),u(1,.62,I))*Math.sign(z),G=u(1.05,1.62,I);y(A,B*F*2.35,.45+T*F*1.5,.28*(1-I*I)+.04*r(R*1.6+F*5),-N*o(G),-z*o(G),r(G),N*r(G),z*r(G),o(G),u(.5,.62,I)),A[10]===2&&(A[10]=0),D(A,-.22)},interrogacion(v,R,A){let P=(v+.5)/t;if(P<.14){let q=P/.14,j=1-2*q,et=a(1-j*j),Z=v*n+R*.3,ut=o(Z),Mt=r(Z),at=.4;y(A,ut*et*at,j*at-2.55+.07*r(R*2),Mt*et*at,ut*et*.3,.9,Mt*et*.3,ut*et,j,Mt*et,.42),A[10]=2,D(A,-.3);return}let I=(P-.14)/.86*t*.61803%1,U=I<.74?(()=>{let q=u(3.25,-1.15,I/.74);return[o(q)*1.28,1.35+r(q)*1.28,r(q),-o(q)]})():(()=>{let q=(I-.74)/.26,j=o(-1.15)*1.28,et=1.35+r(-1.15)*1.28,Z=u(j,0,f(q*1.5)),ut=u(et,-1.55,q);return[Z,ut,q<.6?-.5:0,-1]})(),F=1/a(U[2]*U[2]+U[3]*U[3]),N=U[2]*F,z=U[3]*F,B=v*n*1.7,T=.31*(.8+.3*r(h*I))+.03*r(I*14-R*2),G=o(B),X=r(B),tt=-z*G,V=N*G;y(A,U[0]+tt*T,U[1]+V*T,X*T,tt,V,X,tt+N*.8,V+z*.8,X,.62),D(A,-.3+.12*r(R*.6))},escalones(v,R,A,P){let F=v%10,N=F<1?0:F<3?1:F<6?2:3,z=[1.1,2.2,3.3,4.4][N],B=[1,2,3,4][N]*t/10,T=(v/10|0)*[1,2,3,4][N]+[F,F-1,F-3,F-6][N],G=T*n,X=(T+.5)/B,tt=.4,V=-2.35+X*z,q=o(G),j=r(G),et=.5+.5*r(V*2.2-R*1.7+N),Z=X>.93;y(A,(N-1.5)*1.24+q*tt*(Z?.6:1),V+.05*r(R*1.2+N),j*tt*(Z?.6:1),-q*.4,.9,-j*.4,q*(.72+et*.22),1-et*.2,j*(.72+et*.22),.6);let ut=[0,1,3,6][N]/10+X*[1,2,3,4][N]/10;A[10]=P>0?ut<P?1:0:N===3?1:N%3,D(A,-.38)},ola(v,R,A){let I=v%11,U=t/11,F=(((v/11|0)+.5)/U+R*.018)%1,N=u(-3.7,3.7,F),z=(I/10-.5)*1.75,B=N*1.02+R*.75,T=r(B)*.95,G=.95*r(N*.62+R*.42),X=o(B)*.95*1.02,tt=o(G),V=r(G),q=f(b(F,1-F)*7);y(A,N,T+z*tt*.95,z*V*1.1,-X*.3,-V,tt,1,X,.25*r(I+R),(.78-.12*c(I-5)/5)*q),A[10]=I<3?1:I>8?2:0,D(A,-.28)},helecho(v,R,A){let P=l((v+.5)/t,.72),I=P*i*2.65,U=.16+.36*I/2.65*1*.42*2.6/2.6+P*1.35,F=R*.12+.1*r(R*.7),N=I*-1+F+2.2,z=o(N)*U,B=r(N)*U,T=r(N),G=-o(N),X=v%2?1:-1,tt=v%7===0,V=o(N)*X,q=r(N)*X,j=u(.16,.98,P)*(1+.07*r(R*1.6+I*2));tt?y(A,z,B,.06,o(N),r(N),.4,T,G,.1,u(.25,.6,P)):y(A,z+V*.04,B+q*.04,.05*X,.15*V,.15*q,1,V+T*.45,q+G*.45,.32+.12*r(R+I),j),A[10]=tt?2:v%5===0?1:0,D(A,-.25)},corona(v,R,A){let P=e[v],I=v/t*i+R*.05,U=s.W*(s.chico?.55:.455),F=s.H*.47,N=(P[0]-.5)*(s.chico?.55:1),z=o(I),B=r(I),T=l(c(z),.62)*Math.sign(z),G=l(c(B),.62)*Math.sign(B),X=P[1]*2-1;y(A,T*(U+N),G*(F+N),(P[2]-.5)*.8,z*.3+X*.3,B*.3,1,-B*1+z*X*.9,z*1+B*X*.9+.08*r(R*1.5+v),.25,.7+P[3]*.5)},corazon(v,R,A){let P=(v+.5)/t,I=v*n+R*.06,U=o(I),F=r(I),N=1+.03*r(R*.8-P*7),z=u(s.chico?1.75:4.3,s.W*.72,P)*N,B=u(s.chico?3.1:2.55,s.H*.74,P)*N,T=u(1,1.75,P);y(A,U*z,F*B,u(-1.2,1.6,P),-U*o(T),-F*o(T),r(T),U*r(T),F*r(T),o(T),u(.9,1.9,P)*(s.chico?.62:1))}},p={n:[[0,0,.2,1.05,0],[-2.45,1.5,-.3,.52,1],[-.4,2.6,.1,.42,1],[2.2,1.85,.2,.56,1],[2.95,-.7,-.4,.44,1],[1.05,-2.45,.3,.52,1],[-1.8,-1.95,.1,.58,1],[-3.2,-.35,.4,.36,1]],r:[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,2],[3,4],[5,6]]},_={n:[[0,2.4,0,.86,0],[-2.45,.1,.2,.62,1],[0,-.05,.5,.62,1],[2.45,.1,.2,.62,1],[0,-2.45,0,.72,0]],r:[[0,1],[0,2],[0,3],[1,4],[2,4],[3,4]]};function S(v,R,A){return[v[0]+.09*r(A*.8+R*1.7),v[1]+.11*r(A*.95+R*2.3),v[2]+.12*o(A*.7+R)]}function L(v,R,A,P){let I=(v+.5)/t,U=P.n.reduce((Vt,Qt)=>Vt+Qt[3]*Qt[3],0);if(I<.6){let Vt=I/.6*U,Qt=0;for(;Qt<P.n.length-1&&Vt>P.n[Qt][3]*P.n[Qt][3];)Vt-=P.n[Qt][3]*P.n[Qt][3],Qt++;let re=P.n[Qt],$t=d(Vt/(re[3]*re[3])),fe=1-2*$t,ge=a(w(1-fe*fe)),W=v*n+R*.25*(Qt%2?-1:1),te=o(W),ee=r(W),Ht=S(re,Qt,R),xt=re[3],ne=1+.06*r(R*2-Qt*1.1),Ft=-te*fe,Gt=ge,O=-ee*fe;y(A,Ht[0]+te*ge*xt*.74*ne,Ht[1]+fe*xt*.74*ne,Ht[2]+ee*ge*xt*.74*ne,te*ge,fe,ee*ge,Ft+te*ge*.62,Gt+fe*.62,O+ee*ge*.62,u(.34,.6,xt)*u(.8,1,ge)*a(1080/t)),A[10]=re[4]===0?e[v][3]>.9?2:e[v][0]*.35:u(.75,1,e[v][0]);return}let F=P.r.length,N=v%F,z=v/F|0,B=P.r[N],T=P.n[B[0]],G=P.n[B[1]],X=S(T,B[0],R),tt=S(G,B[1],R),V=t*.4/F,q=I>.92,j=q?(z*.37+R*.32+N*.17)%1:(z%Math.max(1,V*.8|0)+.5)/(V*.8),et=tt[0]-X[0],Z=tt[1]-X[1],ut=tt[2]-X[2],Mt=1/(a(et*et+Z*Z+ut*ut)||1),at=.32*(N%2?1:-1)*r(h*j),_t=X[0]+et*j-Z*Mt*at,bt=X[1]+Z*j+et*Mt*at,mt=X[2]+ut*j,Ot=v*n,Dt=o(Ot),$=r(Ot);if(q){y(A,_t-Z*Mt*.1*Dt,bt+et*Mt*.1*Dt,mt+.16+.06*$,-Z*Mt*Dt,et*Mt*Dt,1,et*Mt,Z*Mt,.35,.52*r(h*d(j))),A[10]=2;return}y(A,_t-Z*Mt*.05*Dt,bt+et*Mt*.05*Dt,mt+.05*$,-Z*Mt*Dt,et*Mt*Dt,$,et*Mt-Z*Mt*.45*Dt,Z*Mt+et*Mt*.45*Dt,ut*Mt+.45*$,.36),A[10]=.5}function y(v,R,A,P,I,U,F,N,z,B,T){v[0]=R,v[1]=A,v[2]=P,v[3]=I,v[4]=U,v[5]=F,v[6]=N,v[7]=z,v[8]=B,v[9]=T}let w=v=>v>0?v:0,b=(v,R)=>v<R?v:R;function m(v,R){let A=o(R),P=r(R);for(let I of[0,3,6]){let U=v[I+1],F=v[I+2];v[I+1]=U*A-F*P,v[I+2]=U*P+F*A}}function M(v,R){let A=o(R),P=r(R);for(let I of[0,3,6]){let U=v[I],F=v[I+1];v[I]=U*A-F*P,v[I+1]=U*P+F*A}}function D(v,R){let A=o(R),P=r(R);for(let I of[0,3,6]){let U=v[I],F=v[I+2];v[I]=U*A+F*P,v[I+2]=-U*P+F*A}}for(let[v,R]of Object.entries({copa:.24,bosque:.2,ondas:.26,faro:.22,interrogacion:.3,escalones:.22,codigo:.16,capas:.18,espejo:.2,bocadillo:.2,pareja:0})){let A=x[v];x[v]=(P,I,U,F)=>{A(P,I,U,F);let N=.075*r(I*1.15+U[1]*.9+U[0]*.3);U[0]+=N,U[6]+=N*1.6,R&&D(U,R*r(I*.62))}}return x}var bT="https://pxxdlqagpzrhpnojtvfb.supabase.co",sx="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB4eGRscWFncHpyaHBub2p0dmZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgzNzU0OTYsImV4cCI6MjEwMzk1MTQ5Nn0.zxEjkb6JGegOiwBECNKg_Ei396MV1iQdsfLP8ZIDCfM",wT=["empresa","sitioWeb","descripcion","problema","publico","presupuesto","urgencia"];function rx(s,{avance:t,enVivo:e,suave:n}){s.querySelectorAll("form[data-form]").forEach(i=>{let r=[...i.querySelectorAll("input,select,textarea")],o=i.querySelector(".error"),a=i.querySelector("button[type=submit]"),l=a.textContent,c=f=>f.type==="checkbox"?f.checked:f.value.trim()!=="",h=[...new Set(r.map(f=>f.type==="checkbox"?f.name:f.id))],u=()=>t(h.filter(f=>r.some(g=>(g.name===f&&g.type==="checkbox"||g.id===f)&&c(g))).length/h.length);i.addEventListener("input",u),u();let d=(f,g)=>{o.textContent=f,o.hidden=!1,g&&(g.setAttribute("aria-invalid","true"),g.focus())};i.addEventListener("submit",async f=>{f.preventDefault(),o.hidden=!0,r.forEach(y=>y.removeAttribute("aria-invalid"));let g=r.find(y=>y.required&&!c(y));if(g)return d(`Falta completar: ${i.querySelector(`label[for="${g.id}"]`).firstChild.textContent.trim()}.`,g);let x=y=>{let w=i.querySelector("#"+y);return w&&w.value.trim()||null},p=x("email");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p||""))return d("Revis\xE1 el correo: parece que le falta algo.",i.querySelector("#email"));let _={nombreCompleto:x("nombre"),email:p,telefono:x("telefono"),modulo:i.dataset.form},S={};r.forEach(y=>{if(["nombre","email","telefono"].includes(y.id)||y.type==="checkbox")return;let w=y.id==="sitio_web"?"sitioWeb":y.id;wT.includes(w)?_[w]=x(y.id):S[y.id]=x(y.id)});let L=r.filter(y=>y.type==="checkbox"&&y.checked).map(y=>y.value);if(i.dataset.form==="landing"&&(_.modulo=L.length===1&&L[0]!=="no_se"?L[0]:"contacto_general",S.necesidades=L,S.fuente="landing_campana",_.descripcion=S.mensaje||null),i.dataset.form==="contacto_general"&&(_.problema=S.necesidad||null,S.fuente="hablar_con_nodriza"),_.respuestas={...S,origen:window.nodrizaOrigen?window.nodrizaOrigen():null},!e)return d("Esta es la vista previa del dise\xF1o: el env\xEDo funciona en el sitio publicado.");a.disabled=!0,a.textContent="Enviando\u2026";try{let y=await fetch(bT+"/rest/v1/PublicLead",{method:"POST",headers:{"Content-Type":"application/json",apikey:sx,Authorization:"Bearer "+sx,Prefer:"return=minimal"},body:JSON.stringify(_)});if(!y.ok)throw new Error("estado "+y.status);window.nodrizaEvento&&window.nodrizaEvento("Lead",{content_name:i.dataset.form==="landing"?"landing_campana":_.modulo});let w=i.parentNode.querySelector(".listo");i.hidden=!0,w.hidden=!1,t(1),w.setAttribute("tabindex","-1"),w.focus({preventScroll:!0}),n(w.closest(".e").getBoundingClientRect().top+scrollY)}catch{d("No pudimos enviarlo. Prob\xE1 de nuevo o escribinos por WhatsApp al +54 11 2378-0857."),a.disabled=!1,a.textContent=l}})})}mi.registerPlugin(jt,Ol);var ni=matchMedia("(prefers-reduced-motion: reduce)").matches,yi=innerWidth<821,mx=yi&&matchMedia("(pointer: coarse)").matches,un=(s,t=document)=>t.querySelector(s),vi=(s,t=document)=>[...t.querySelectorAll(s)],{sin:jr,cos:Fu,sqrt:Qr,PI:aa,min:en,max:Fs}=Math,ox=aa*2,ku=(s,t,e)=>s+(t-s)*e,Us=(s,t=0,e=1)=>s<t?t:s>e?e:s,sa=s=>(s=Us(s),s*s*(3-2*s)),ha=/nodrizaestudio|vercel\.app|localhost|127\.0\.0\.1/.test(location.hostname);document.documentElement.classList.add("js");var eo=mx?760:1080,ii={W:1,H:1,chico:yi,N:eo},Xu=ix(ii),Bs=null;try{Bs=new Hh({canvas:un("#gl"),alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}var Zp=new Ta,Bl=new Dn(32,1,.1,60);Bl.position.z=13;var gx=new Ba(16777215,16777215,2.15),so=new Co(16774370,2.7),_x=new Co(16777215,.9);so.position.set(-4,7,8);_x.position.set(6,-3,-5);so.castShadow=!0;so.shadow.mapSize.set(yi?1024:2048,yi?1024:2048);Object.assign(so.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:1,far:26});so.shadow.normalBias=.035;so.shadow.radius=5;Zp.add(gx,so,_x);Bs&&(Bs.shadowMap.enabled=!0,Bs.shadowMap.type=Kc);var Vu=new Ar(1,1,4,9);{let s=Vu.attributes.position,t=[];for(let e=0;e<s.count;e++){let n=s.getX(e)*2,i=s.getY(e)+.5,r=Math.pow(jr(aa*Math.pow(i,.78)),.8)*.235*(1-.12*i)+.004;s.setXYZ(e,n*r,i,Math.abs(n)**1.6*r*.55-jr(i*aa*.9)*.07+i*i*.13);let o=.62+.42*i-(Math.abs(n)<.1?.1:0);t.push(o,o,o)}Vu.setAttribute("color",new Yn(t,3)),Vu.computeVertexNormals()}function TT(){let s=document.createElement("canvas");s.width=128,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,128,0);e.addColorStop(0,"#cfcfcf"),e.addColorStop(.3,"#f4f4f4"),e.addColorStop(.49,"#e2e2e2"),e.addColorStop(.51,"#fff"),e.addColorStop(.75,"#ececec"),e.addColorStop(1,"#c4c4c4"),t.fillStyle=e,t.fillRect(0,0,128,256),t.lineCap="round";for(let i=0;i<9;i++)for(let r of[-1,1]){let o=246-i*26-(r>0?9:0);t.strokeStyle="rgba(70,70,70,.34)",t.lineWidth=2.6,t.beginPath(),t.moveTo(64,o),t.quadraticCurveTo(64+r*34,o-14,64+r*66,o-46),t.stroke(),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=1.4,t.beginPath(),t.moveTo(64,o-3),t.quadraticCurveTo(64+r*34,o-17,64+r*66,o-49),t.stroke()}t.strokeStyle="rgba(70,70,70,.4)",t.lineWidth=6,t.beginPath(),t.moveTo(66,256),t.lineTo(64,0),t.stroke(),t.strokeStyle="#fff",t.lineWidth=3.4,t.beginPath(),t.moveTo(63,256),t.lineTo(63,0),t.stroke();let n=new La(s);return n.colorSpace=Ln,n.anisotropy=4,n}var ps=new Pa(Vu,new Oa({map:TT(),roughness:.62,side:Ei,vertexColors:!0}),eo);ps.castShadow=ps.receiveShadow=!0;ps.frustumCulled=!1;ps.instanceMatrix.setUsage(ed);ps.instanceColor=new Er(new Float32Array(eo*3),3);var Jp=new ys;Jp.add(ps);Zp.add(Jp);var ra=Xu.azar,zs=s=>new ae(s),Yp=s=>({f:s.f,f2:s.f2,b:s.b,B:zs(s.b),C:zs(s.c),HC:s.h.split(",").map(zs),l:+(s.l||0),z:+(s.z||1),largo:"largo"in s}),ks=[],Fe=[],qn=[],Vs=0,to=0,ds=null,xr=0,zl=0,fs=0,kl=0,qu=0,ua=()=>{qn=ks.map(s=>s.getBoundingClientRect().top+scrollY)},ax=0,ET=()=>{cancelAnimationFrame(ax),ax=requestAnimationFrame(()=>{ua(),$u(),no()})};function no(){let s=scrollY,t=innerHeight,e=0;if(!yi){for(let n=1;n<qn.length;n++)qn[n]<s+t&&(e=n);Vs=e?e-1+Us((s+t-qn[e])/t):0;return}Vs=0;for(let n=1;n<qn.length;n++){let i=en(t*.95,(qn[n]-qn[n-1])*.96),r=t*.14,o=qn[n]-s;if(o<i)Vs=n-1+Us((i-o)/(i-r));else break}}function xx(){let s=innerWidth,t=innerHeight;yi=ii.chico=s<821,Bs&&(Bs.setPixelRatio(en(devicePixelRatio,mx?1.6:1.75)),Bs.setSize(s,t,!1)),Bl.aspect=s/t,Bl.updateProjectionMatrix(),ii.H=26*Math.tan(Bl.fov*aa/360),ii.W=ii.H*s/t,ua(),Fe.length&&$u(),no()}var AT={adn:1.2,codigo:1,red:1,equipo:1,raiz:.94,capullo:1.1,flor:.9,ondas:.82,faro:.9,ola:.84,helecho:.86,interrogacion:.92,bosque:.84,enjambre:.92,bocadillo:.95,cadena:.88,puerta:.98,escalones:.95},Vp={};function CT(s){if(Vp[s])return Vp[s];let t=new Float64Array(11),e=[];for(let n=0;n<eo;n++){let i=[1,4,7.5][en(2,ra[n][3]*3|0)];Xu[s](n,i,t,.5);let r=Qr(t[6]*t[6]+t[7]*t[7]+t[8]*t[8])||1;for(let o of[0,.92])e.push(t[0]+t[6]/r*t[9]*o,t[1]+t[7]/r*t[9]*o,t[2]+t[8]/r*t[9]*o)}return Vp[s]=new Float32Array(e)}function lx(s,t){let e=[1e9,-1e9,1e9,-1e9];for(let n of s.f2?[s.f,s.f2]:[s.f]){let i=CT(n),r=i.length/3,o=new Float32Array(r),a=new Float32Array(r);for(let c=0;c<r;c++){let h=13/(13-i[c*3+2]*t[2]);o[c]=(i[c*3]*t[2]+t[0])*h,a[c]=(i[c*3+1]*t[2]+t[1])*h}o.sort(),a.sort();let l=r*.012|0;e[0]=en(e[0],o[l]),e[1]=Fs(e[1],o[r-1-l]),e[2]=en(e[2],a[l]),e[3]=Fs(e[3],a[r-1-l])}return e}function vx(s,t,e,n,i,r){let o=innerWidth,a=innerHeight,l=ii.H/a,c=(t-o/2)*l,h=(e-o/2)*l,u=(a/2-i)*l,d=(a/2-n)*l,f=[(c+h)/2,(u+d)/2,en(r,.6)];for(let g=0;g<7;g++){let x=lx(s,f);f[2]=en(r,f[2]*en((h-c)/(x[1]-x[0]),(d-u)/(x[3]-x[2])));let p=lx(s,f);f[0]+=(c+h-p[0]-p[1])/2*.9,f[1]+=(u+d-p[2]-p[3])/2*.9}return f}var RT=/\b(bl|btn|dato|campo|tarea|cl|pie)\b/;function PT(s){let t=un(".v",s),e=t.getBoundingClientRect(),n=[],i=(o,a)=>{o.width>3&&o.height>3&&n.push([o.left-e.left,o.top-e.top,o.right-e.left,o.bottom-e.top,a])},r=o=>{for(let a of o.children)if(!(a.hidden||a.matches(".pie"))){if(RT.test(a.className)||a.matches(".items span,.lista dd,.indice span,input,select,textarea")){i(a.getBoundingClientRect(),a);continue}if(a.matches("h1,h2")){let l=document.createRange(),c=document.createTreeWalker(a,4),h=1e9,u=-1e9;for(;c.nextNode();){l.selectNodeContents(c.currentNode);for(let f of l.getClientRects())h=en(h,f.left),u=Fs(u,f.right)}let d=a.getBoundingClientRect();u>h&&i({left:h,right:u,top:d.top,bottom:d.bottom,width:u-h,height:d.height},a);continue}if([...a.childNodes].some(l=>l.nodeType===3&&l.data.trim())){let l=document.createRange();l.selectNodeContents(a),i(l.getBoundingClientRect(),a)}else r(a)}};return r(un(".t",s)),{R:n,alto:e.height}}function $u(){let s=innerWidth,t=innerHeight,e=ii.H/t;ks.forEach((n,i)=>{let r=Fe[i];if(!r)return;let{R:o}=PT(n);if(r.zonas=o,r.v=un(".v",n),r.alto=n.offsetHeight,!r.l||!o.length){r.L=[0,0,1];return}let a=/^(codigo|red|equipo|bocadillo|interrogacion|adn|bosque)$/.test(r.f)?-s*.022:s*.03,l=yi&&getComputedStyle(r.v).alignItems==="center",c,h,u,d;yi&&!l?(c=-a,h=s+a,u=r.hero?64:46,d=en(...o.map(x=>x[1]))-10):(u=l?40:62,d=t+6,r.l>0?(c=Fs(...o.map(x=>x[2]))+(l?14:30),h=s+a):(c=-a,h=en(...o.map(x=>x[0]))-(l?14:30)));let f=yi?2:(AT[r.f]||.9)*r.z*1.45*(.45+.55*en(1,ii.W/13)),g=x=>vx({f:x},c,Fs(c+60,h),u,Fs(u+60,d),f);r.L=g(r.f),r.L2=r.f2?g(r.f2):null})}function cx(s,t){if(t<0||!s.L){if(!s.l)return[0,0,1];let c=s.caja||[innerWidth*.6,innerWidth-30,90,innerHeight-40],h=c.join()+innerWidth+innerHeight;return s.clave!==h&&(s.clave=h,s.P=vx(s,...c,1.05)),s.P}let e=scrollY,n=innerHeight,i=qn[t]-e,r=i+s.alto,o=yi?s.l||i>0?i:r<n?r-n:0:i>0?i:r<n?r-n:0,a=s.L2?sa(xr):0,l=c=>a?ku(s.L[c],s.L2[c],a):s.L[c];return[l(0),l(1)-o*ii.H/n,l(2)]}var Yu=[];function IT(){if(Yu=[],ds)return;let s=innerWidth,t=innerHeight;for(let e=0;e<ks.length;e++){let n=qn[e]-scrollY;if(n>t||n+Fe[e].alto<-200||!Fe[e].zonas)continue;let i=Fe[e].v.getBoundingClientRect();for(let r of Fe[e].zonas){let o=r[1]+i.top,a=r[3]+i.top,l=r[4],c=o<98&&a>0?`linear-gradient(transparent ${(60-o).toFixed(0)}px,#000 ${(98-o).toFixed(0)}px)`:"";l&&l._ve!==c&&(l._ve=c,l.style.webkitMaskImage=l.style.maskImage=c),!(a<-40||o>t+40||Fe[e].op===0)&&Yu.push([r[0]+i.left,o,r[2]+i.left,a])}}}var Zt=new Float64Array(11),Gp=new Float64Array(11),Fl=new Float64Array(11),Di=new Float32Array(eo*13),Bu=zs("#000"),Hp=zs("#000"),Wp=zs("#000"),LT=zs("#fff"),Xp=!1,Xn={x:0,y:0,tx:0,ty:0,on:0},Gu=[];addEventListener("pointermove",s=>{Xn.tx=s.clientX/innerWidth*2-1,Xn.ty=1-s.clientY/innerHeight*2,Xn.on=s.pointerType==="mouse"?1:Xn.on},{passive:!0});var Zu=ni?6:0;addEventListener("pointerdown",s=>{ni||s.target.closest("input,select,textarea")||(Gu.push([(s.clientX/innerWidth-.5)*ii.W,(.5-s.clientY/innerHeight)*ii.H,Zu]),Gu.length>3&&Gu.shift())});function hx(s,t,e){if(e[10]>=0)return;let n=ra[t],i=Us((s==="flor"?1.02-Math.hypot(e[0],e[1])/2.5:s==="corona"||s==="corazon"?n[1]:(e[1]+2.3)/4.4)+(n[0]-.5)*.34);e[10]=s!=="bocadillo"&&s!=="interrogacion"&&n[3]>.965-.13*i*i?2:i*.98}function ux(s,t,e,n,i){if(n[10]=-1,Xu[s.f](t,e,n,xr),hx(s.f,t,n),s.f2&&xr>.001){Fl[10]=-1,Xu[s.f2](t,e,Fl,xr),hx(s.f2,t,Fl);let o=sa(xr*1.5-ra[t][0]*.5),a=jr(aa*o);for(let l=0;l<10;l++)n[l]+=(Fl[l]-n[l])*o;o>.5&&(n[10]=Fl[10]),n[2]+=a*1.6*ra[t][1],n[0]+=a*(ra[t][2]-.5)*1.6}let r=i[2];n[0]=n[0]*r+i[0],n[1]=n[1]*r+i[1],n[2]*=r,n[9]*=r}var DT=zs("#000"),NT=zs("#000"),fx=(s,t,e)=>{let n=t|0,i=t-n;return i<.001?s[n]||s[0]:e.copy(s[n]).lerp(s[n+1],i)},dx=document.documentElement.style,px=un(".tallo i"),Hu=ni?1:0;function yx(s,t=1){if(!Fe.length)return;let e=M=>1-(1-M)**t;to+=(Vs-to)*(ni?1:e(.12)),xr+=(zl-xr)*(ni?1:e(.05)),kl+=((scrollY-qu)/t-kl)*e(.1),qu=scrollY;let n=ni?0:Us(kl*.012,-.9,.9),i=en(Math.floor(to),Fe.length-1),r=en(i+1,Fe.length-1),o=to-i,a=Fe[i],l=Fe[r];ds&&(a=l=ds,i=r=-1,o=0);let c=fs>0?e(.05+.95*(1-fs)**4):1;fs=Fs(0,fs-(ni?1:.0095*t));let h=innerHeight,u=0,d=0;for(let M=0;M<qn.length;M++){let D=(qn[M]-scrollY)/h;M&&D<.6&&(u=M-1,d=sa((.6-D)/.14));let v=M<qn.length-1?(qn[M+1]-scrollY)/h:9,R=Fe[M].fijo?1:en(M?Us((.5-D)/.2):1,Us((v-.54)/.18));R!==Fe[M].op&&Fe[M].v&&(Fe[M].op=R,Fe[M].v.style.opacity=R,Fe[M].v.style.pointerEvents=R<.4?"none":"")}let f=Fe[u],g=Fe[en(u+1,Fe.length-1)];if(ds?(Bu.copy(ds.B),Hp.copy(ds.C)):(Bu.copy(f.B).lerp(g.B,d),Hp.copy(d<.5?f.C:g.C)),Xp||Wp.copy(Bu),Wp.lerp(Bu,ds||fs>0?en(1,c*1.6):1),dx.setProperty("--fondo","#"+Wp.getHexString()),dx.setProperty("--tinta","#"+Hp.getHexString()),px&&(px.style.transform=`scaleY(${(scrollY/Fs(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4)})`),!Bs)return;gx.groundColor.copy(a.B).lerp(l.B,o).lerp(LT,.45),Xn.x+=(Xn.tx-Xn.x)*e(.07),Xn.y+=(Xn.ty-Xn.y)*e(.07),Jp.rotation.set(-Xn.y*.1,Xn.x*.16,0);let x=cx(a,i),p=cx(l,r),_=Xn.x*ii.W/2,S=Xn.y*ii.H/2,L=ps.instanceColor.array,y=ps.instanceMatrix.array;Hu=en(1,Hu+.011*t),IT();let w=innerWidth,b=innerHeight,m=b/ii.H;for(let M=0;M<eo;M++){let D=ra[M];ux(a,M,s,Zt,x);let v=0,R=Zt[10],A=R;if(o>.002){ux(l,M,s,Gp,p),A=Gp[10],v=sa((o-D[0]*.36)/.64);let at=jr(aa*v),_t=D[1]*ox+v*2.4,bt=at*(1+D[2]*1.9);for(let mt=0;mt<10;mt++)Zt[mt]+=(Gp[mt]-Zt[mt])*v;Zt[0]+=Fu(_t)*bt,Zt[1]+=jr(_t)*bt*.8+at*.4,Zt[2]+=(D[3]-.35)*at*2.6,Zt[3]+=Fu(_t*2)*at*1.2,Zt[7]+=jr(_t*3)*at*.9,Zt[6]+=Fu(_t*3)*at*.8}let P=fx(a.HC,R,DT),I=fx(l.HC,A,NT),U=.88+D[1]*.24,F=ku(P.r,I.r,v)*U,N=ku(P.g,I.g,v)*U,z=ku(P.b,I.b,v)*U,B=M*13;if(Xp&&c<1){let at=en(1,c*(.55+D[0]*.9)),_t=fs*fs;for(let mt=0;mt<10;mt++)Zt[mt]=Di[B+mt]+(Zt[mt]-Di[B+mt])*at;let bt=D[1]*ox+s*1.6;Zt[0]+=Fu(bt)*.055*_t,Zt[1]+=jr(bt)*.055*_t,Zt[2]+=(D[2]-.3)*.09*_t,F=Di[B+10]+(F-Di[B+10])*at,N=Di[B+11]+(N-Di[B+11])*at,z=Di[B+12]+(z-Di[B+12])*at}for(let at=0;at<10;at++)Di[B+at]=Zt[at];Di[B+10]=F,Di[B+11]=N,Di[B+12]=z;let T=sa(Hu*2.1-D[0]*.55-M/eo*.55),G=Zt[9]*T;if(T<1&&(Zt[1]-=(1-T)*2.2,Zt[3]+=(1-T)*2),n&&(Zt[7]+=n*(.35+D[1]*.75),Zt[1]+=n*D[2]*.16,Zt[0]+=n*(D[0]-.5)*.12),Xn.on){let at=Zt[0]-_,_t=Zt[1]-S,bt=at*at+_t*_t;if(bt<1.9){let mt=1-bt/1.9,Ot=mt*mt*.68,Dt=Qr(bt)+.05;Zt[0]+=at/Dt*Ot,Zt[1]+=_t/Dt*Ot,Zt[2]+=Ot*.7,Zt[6]+=at/Dt*mt*.8,Zt[7]+=_t/Dt*mt*.8}}for(let at of Gu){let _t=s-at[2];if(_t>1.6)continue;let bt=Zt[0]-at[0],mt=Zt[1]-at[1],Ot=Qr(bt*bt+mt*mt)+.05,Dt=1-Math.abs(Ot-_t*7.5)/1.5;if(Dt>0){let $=Dt*Dt*(1-_t/1.6)*1.25;Zt[0]+=bt/Ot*$,Zt[1]+=mt/Ot*$,Zt[2]+=$*1.1,Zt[6]+=bt/Ot*$*1.6,Zt[7]+=mt/Ot*$*1.6}}let X=Zt[6],tt=Zt[7],V=Zt[8],q=1/(Qr(X*X+tt*tt+V*V)||1);X*=q,tt*=q,V*=q;let j=Zt[3],et=Zt[4],Z=Zt[5],ut=j*X+et*tt+Z*V;if(j-=ut*X,et-=ut*tt,Z-=ut*V,q=Qr(j*j+et*et+Z*Z),q<.001&&(j=0,et=-V,Z=tt,q=Qr(et*et+Z*Z)||1),j/=q,et/=q,Z/=q,Yu.length&&G>0){let at=13/(13-Zt[2]),_t=(Zt[0]+X*G*.45)*at*m+w/2,bt=b/2-(Zt[1]+tt*G*.45)*at*m,mt=G*.42*m+6+D[2]*14,Ot=1;for(let Dt of Yu){let $=_t<Dt[0]?Dt[0]-_t:_t>Dt[2]?_t-Dt[2]:0,Vt=bt<Dt[1]?Dt[1]-bt:bt>Dt[3]?bt-Dt[3]:0;if($>90||Vt>90)continue;let Qt=Us((Qr($*$+Vt*Vt)-mt)/24);Qt<Ot&&(Ot=Qt)}G*=sa(Ot)}let Mt=M*16;y[Mt]=(tt*Z-V*et)*G,y[Mt+1]=(V*j-X*Z)*G,y[Mt+2]=(X*et-tt*j)*G,y[Mt+3]=0,y[Mt+4]=X*G,y[Mt+5]=tt*G,y[Mt+6]=V*G,y[Mt+7]=0,y[Mt+8]=j*G,y[Mt+9]=et*G,y[Mt+10]=Z*G,y[Mt+11]=0,y[Mt+12]=Zt[0],y[Mt+13]=Zt[1],y[Mt+14]=Zt[2],y[Mt+15]=1,L[M*3]=F,L[M*3+1]=N,L[M*3+2]=z}Xp=!0,ps.instanceMatrix.needsUpdate=!0,ps.instanceColor.needsUpdate=!0,Bs.render(Zp,Bl)}var oa=null,la=s=>{ds!==s&&(ds=s,fs=ni?0:1)};function Sx(){document.documentElement.classList.add("vivo"),ks=vi("main .e"),Fe=ks.map(s=>({...Yp(s.dataset),hero:s.classList.contains("hero")})),zl=0,ua(),$u(),no(),rx(un("main"),{avance:s=>zl=s,enVivo:ha,suave:s=>Je?Je.scrollTo(s):scrollTo(0,s)}),vi("main .lista-tareas").forEach(s=>{let t="nodriza_plan_"+UT(),e={};try{e=JSON.parse(localStorage.getItem(t))||{}}catch{}let n=vi("input[type=checkbox]",un("main")),i=()=>{let r=n.filter(o=>o.checked).length;vi(".van").forEach(o=>o.textContent=`${r} de ${n.length} tareas listas`),zl=r/n.length};s===un("main .lista-tareas")&&(n.forEach((r,o)=>{r.checked=!!e[o],r.addEventListener("change",()=>{e[o]=r.checked;try{localStorage.setItem(t,JSON.stringify(e))}catch{}i()})}),i())}),vi("main [data-ver]").forEach(s=>{let t=Yp(s.dataset);t.l=1;let e=()=>{let i=Fe[0]&&Fe[0].zonas;i&&(t.caja=yi?[0,innerWidth,56,innerHeight*.48]:[Fs(...i.map(r=>r[2]))+34,innerWidth-18,90,innerHeight-40]),la(t)},n=()=>la(null);s.addEventListener("pointerenter",i=>i.pointerType==="mouse"&&e()),s.addEventListener("pointerleave",n),s.addEventListener("focus",e),s.addEventListener("blur",n)}),oa&&oa.revert(),!ni&&(oa=mi.context(()=>{ks.forEach((s,t)=>{if(s.dataset.largo!==void 0){vi("h1,h2",s).forEach(r=>OT(r,r,!t&&r.tagName==="H1")),vi(".hj",s).forEach((r,o)=>mi.fromTo(r,{"--br":0},{"--br":1,duration:.9,ease:"power3.out",delay:.12,scrollTrigger:{trigger:r,start:"top 92%",once:!0}})),vi(".f,.lema,.paso,.dupla,.ancl,.fila,h2+.rot,.f+.rot,.lista>div,.dicho,.lleva,.entrega,.tarea,.campo,.dato,.indice b,.indice span",s).forEach(r=>mi.from(r,{y:36,opacity:0,duration:.8,ease:"power3.out",delay:t?0:.25,clearProps:"transform,opacity",scrollTrigger:{trigger:r,start:"top 94%",once:!0}}));return}let e=un("h1,h2",s),n=mi.timeline(t?{scrollTrigger:{trigger:s,start:"top 42%",end:"bottom 74%",toggleActions:"play reverse play reverse"}}:{delay:.3});if(e){let r=Ol.create(e,{type:"lines",mask:"lines",linesClass:"ln"});n.from(r.lines,{yPercent:112,rotate:3,transformOrigin:"0 100%",duration:1.1,ease:"power4.out",stagger:.09},0)}let i=vi(".f,.dupla,.ancl,.lema,.paso,.items li,.cl figure,.pie,.dato",s);i.length&&n.from(i,{y:34,opacity:0,duration:.8,ease:"power3.out",stagger:.045},.18)})},un("main")))}function OT(s,t,e){let n=Ol.create(s,{type:"lines",mask:"lines",linesClass:"ln"});mi.from(n.lines,{yPercent:112,rotate:3,transformOrigin:"0 100%",duration:1.1,ease:"power4.out",stagger:.09,delay:e?.2:0,scrollTrigger:e?null:{trigger:t,start:"top 88%",once:!0}})}var Si=location.pathname.split("/").pop()||"index.html",UT=()=>Si.replace(".html","")||"index",zu={},Ku=new Set((document.body.dataset.paginas||"").split(","));!ha&&!Ku.has(Si)&&(Si="index.html");var Mx=s=>zu[s]||(window.PAGINAS&&window.PAGINAS[s]?zu[s]=Promise.resolve(window.PAGINAS[s]):zu[s]=fetch(s).then(t=>{if(!t.ok)throw t.status;return t.text()}).catch(t=>{throw delete zu[s],t})),qp=0;async function Vl(s,t,e){if(s===Si&&!e)return Ju(),$p(t);let n=++qp,i;try{i=await Mx(s)}catch{location.href=s+(t?"#"+t:"");return}if(n!==qp)return;let r=new DOMParser().parseFromString(i,"text/html"),o=r.querySelector("main");if(!o){location.href=s;return}let a=un("main");if(ni||await mi.to(a,{opacity:0,duration:.32,ease:"power2.in"}),n===qp){if(oa&&oa.revert(),oa=null,jt.getAll().forEach(l=>l.kill()),a.innerHTML=o.innerHTML,document.title=r.title,["meta[name=description]","link[rel=canonical]"].forEach(l=>{let c=un(l),h=r.querySelector(l);if(c&&h)for(let u of["content","href"])h.hasAttribute(u)&&c.setAttribute(u,h.getAttribute(u))}),Si=s,e||FT(s,t),mi.killTweensOf(a),a.style.opacity="",Je&&Je.stop(),scrollTo(0,0),Je&&(Je.start(),Je.scrollTo(0,{immediate:!0,force:!0})),qu=0,kl=0,ds=null,Ju(1),Sx(),Vs=0,no(),to=Vs,fs=ni?0:1,t){Je&&Je.resize(),await new Promise(c=>requestAnimationFrame(c)),ua();let l=qn[ks.findIndex(c=>c.id===t)]||0;scrollTo(0,l),Je&&Je.scrollTo(l,{immediate:!0,force:!0}),no(),to=Vs}vi(".nav [aria-current]").forEach(l=>l.removeAttribute("aria-current")),vi(`.nav a[href="${s}"],.menu a[href="${s}"]`).forEach(l=>l.setAttribute("aria-current","page")),un("main").focus({preventScroll:!0}),jt.refresh(),window.fbq&&window.fbq("track","PageView"),window.nodrizaEvento&&/^(modulo-|metodo-)/.test(s)&&window.nodrizaEvento("ViewContent",{content_name:s.replace(".html","")})}}function FT(s,t){try{ha?history.pushState({u:s},"",(s==="index.html"?"./":s)+(t?"#"+t:"")):location.hash=s==="index.html"?t||"inicio":s.replace(".html","")}catch{}}function $p(s){let t=s&&document.getElementById(s);ua();let e=t?t.getBoundingClientRect().top+scrollY:0;Je?Je.scrollTo(e,{duration:1.4}):scrollTo(0,e)}var bx=s=>{let t=s.getAttribute("href")||"";if(s.target==="_blank"||/^(https?:|mailto:|tel:)/.test(t))return null;let[e,n]=t.split("#"),i=e.replace(/^\.?\//,"")||(t.startsWith("#")?Si:"index.html");return Ku.has(i)?[i,n]:null};document.addEventListener("click",s=>{if(s.metaKey||s.ctrlKey||s.shiftKey||s.button)return;let t=s.target.closest("a[href]");if(!t)return;if(t.classList.contains("saltar")){s.preventDefault(),un("main").focus({preventScroll:!0}),$p(ks[1]&&ks[1].id);return}let e=bx(t);e&&(s.preventDefault(),Vl(e[0],e[1]))});document.addEventListener("pointerover",s=>{let t=s.target.closest&&s.target.closest("a[href]"),e=t&&bx(t);e&&e[0]!==Si&&Mx(e[0]).catch(()=>{})},{passive:!0});addEventListener("popstate",()=>{if(ha){let s=location.pathname.split("/").pop()||"index.html";s!==Si&&Vl(s,location.hash.slice(1),1)}});addEventListener("hashchange",()=>{if(ha)return;let s=location.hash.slice(1),t=Ku.has(s+".html")?s+".html":"index.html";t!==Si&&Vl(t,t==="index.html"?s:"",1)});var wx=un(".menu"),io=un(".abre"),ca=!1,Wu=vi(".menu a[data-f]").map(s=>[s,Yp(s.dataset)]);Wu.forEach(([s,t])=>{t.l=yi?0:1;let e=()=>ca&&la(t);s.addEventListener("pointerenter",e),s.addEventListener("focus",e)});function BT(){ca=!0,document.body.classList.add("con-menu"),io.setAttribute("aria-expanded","true"),io.querySelector("span").textContent="Cerrar",wx.inert=!1,un("main").inert=!0,Je&&Je.stop();let s=Wu.find(([t])=>t.getAttribute("href")===Si)||Wu[0];la(yi?{...Wu[0][1],l:0,f:"corona"}:s[1]),ni||mi.fromTo(".menu li",{y:46,opacity:0},{y:0,opacity:1,duration:.7,ease:"power3.out",stagger:.035,delay:.08,overwrite:!0})}function Ju(s){ca&&(ca=!1,document.body.classList.remove("con-menu"),io.setAttribute("aria-expanded","false"),io.querySelector("span").textContent="Men\xFA",wx.inert=!0,un("main").inert=!1,Je&&Je.start(),s||la(null))}io.addEventListener("click",()=>ca?(Ju(),io.focus()):BT());addEventListener("keydown",s=>{s.key==="Escape"&&ca&&(Ju(),io.focus())});var Je=null;ni||(Je=new ex({lerp:.1}),Je.on("scroll",jt.update),mi.ticker.lagSmoothing(0));addEventListener("scroll",no,{passive:!0});addEventListener("resize",xx);new ResizeObserver(ET).observe(un("main"));xx();mi.ticker.add((s,t)=>{Je&&Je.raf(s*1e3),ni||(Zu+=en(t,60)/1e3),!document.hidden&&!window.__quieto&&yx(Zu,Us(t/16.7,.3,6))});window.__cuadro=(s,t)=>{ua(),$u(),no(),t!=null&&(Vs=t),to=Vs,xr=zl,Hu=1,fs=0,kl=0,qu=scrollY,Zu=s,yx(s)};window.__ir=Vl;document.fonts.ready.then(()=>{let s=location.hash.slice(1);Sx(),jt.refresh(),vi(`.nav a[href="${Si}"],.menu a[href="${Si}"]`).forEach(t=>t.setAttribute("aria-current","page")),!ha&&Ku.has(s+".html")&&s+".html"!==Si?Vl(s+".html","",1):s&&document.getElementById(s)&&setTimeout(()=>$p(s),60)});})();
